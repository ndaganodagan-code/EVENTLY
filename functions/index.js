// Table booking deposits, collected by mobile money through Nylon Pay.
//   POST {action:"options", event}                               anyone: tables offered on an event, with how many are left
//   POST {action:"start", table, name, phone, guests, deposit}   signed-in member: hold a table and send the payment prompt
//   POST {action:"status", booking}                              the member, the organizer or an admin: check a payment
//   POST {action:"cancel" | "refunded", booking}                 admin: record a cancellation or a refund
//   POST with an x-nylon-signature header                        Nylon Pay webhook
// Needs the Blaze plan. Secrets: NYLONPAY_API_KEY, NYLONPAY_API_SECRET, NYLONPAY_WEBHOOK_SECRET.
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { onRequest } from "firebase-functions/v2/https";
import { onDocumentUpdated } from "firebase-functions/v2/firestore";
import { defineSecret } from "firebase-functions/params";
import { createNylonPay, parseError, verifyWebhookSignature } from "@nile-squad/nylonpay-ts";
import { bookings, BookingError } from "./bookings.js";

initializeApp();
const region = "africa-south1", book = bookings(getFirestore());
const KEY = defineSecret("NYLONPAY_API_KEY"), SECRET = defineSecret("NYLONPAY_API_SECRET"), HOOK = defineSecret("NYLONPAY_WEBHOOK_SECRET");
const val = (s) => (s.value() || "").trim(); // a pasted secret can end in a line break

// A wrongly pasted key counts as off, so nobody holds a table they can't pay for.
const paymentsOn = () => val(KEY).startsWith("npk_") && val(SECRET).startsWith("nps_");
const nylon = () => createNylonPay({ apiKey: val(KEY), apiSecret: val(SECRET), timeoutMs: 25000, maxRetries: 1, maxPollAttempts: 1 }); // the page and the webhook follow the payment
const view = (b) => ({ id: b.id, code: b.code, event_slug: b.event_slug, table_name: b.table_name, guests: b.guests, price: b.price, deposit: b.deposit,
  status: b.status, status_note: b.status_note, test: b.test, hold_until: b.hold_until.toDate().toISOString() });

// Ask Nylon Pay what happened. The webhook body is never trusted for the amount or the outcome.
async function refresh(b) {
  if (b.status !== "pending" && b.status !== "failed") return b;
  const res = await nylon().getStatus({ reference: b.id });
  if (res.isErr) {
    const gone = parseError(res.error).reason === "NOT_FOUND" && Date.now() > b.hold_until.toMillis();
    return gone && b.status === "pending" ? book.settle(b.id, { paid: false, note: "The payment was never started" }) : b;
  }
  const s = res.value;
  if (s.status === "successful" && s.currency === "UGX") {
    // Only the full record says whether this was a sandbox payment. The key's prefix doesn't.
    const tx = await nylon().getTransaction({ reference: b.id });
    if (tx.isErr) return b; // stays pending; the next check tries again
    return book.settle(b.id, { paid: true, amount: Math.round(Number(s.amount)), tid: s.operatorTid || null, test: tx.value.mode !== "live" });
  }
  if (s.status === "failed" || s.status === "cancelled") return book.settle(b.id, { paid: false, note: s.failureReason || "The payment was not completed" });
  return b;
}

async function start(uid, body) {
  if (!paymentsOn()) throw new BookingError("Online deposits aren't switched on yet. Please check back soon.");
  const name = String(body.name ?? "").trim(), phone = String(body.phone ?? "").replace(/[\s+()-]/g, "").replace(/^0/, "256");
  if (name.length < 2 || name.length > 60) throw new BookingError("Enter the name for the booking.");
  if (!/^2567\d{8}$/.test(phone)) throw new BookingError("Enter a Ugandan mobile money number, like 0772 123456.");
  const b = await book.reserve(uid, { table: body.table, name, phone, guests: body.guests, deposit: body.deposit });
  let failure = null;
  try {
    const payment = await nylon().collectPayment({ amount: b.deposit, currency: "UGX", reference: b.id, method: "mobileMoney",
      customer: { name, phoneNumber: "+" + phone }, description: `Evently table deposit ${b.code}` });
    failure = await new Promise((resolve) => {
      const t = setTimeout(() => resolve(null), 400); // a refused payment reports its error straight away
      payment.once("error", (e) => { clearTimeout(t); resolve({ message: String(e.error ?? "Payment refused"), category: e.category ?? "" }); });
    });
  } catch (e) { const p = parseError(e instanceof Error ? e.message : String(e)); failure = { message: p.message, category: p.category }; }
  if (failure) {
    console.error("collectPayment", b.code, failure.category, failure.message);
    // After a timeout or a dropped connection the prompt may still have gone out, so ask before giving the table back.
    // If a payment we gave up on does go through, settle() still picks it up.
    const refused = ["auth", "validation", "limit", "rate_limit", "account", "provider"].includes(failure.category);
    const check = refused ? null : await nylon().getStatus({ reference: b.id });
    if (refused || (check.isErr && parseError(check.error).reason === "NOT_FOUND")) {
      await book.settle(b.id, { paid: false, note: failure.message });
      throw new BookingError("The payment couldn't be started. Check the number and try again.");
    }
  }
  return b;
}

export const tableBooking = onRequest({ region, cors: true, secrets: [KEY, SECRET, HOOK], maxInstances: 5 }, async (req, res) => {
  const refuse = (error, code = 400) => res.status(code).json({ error });
  if (req.method !== "POST") return refuse("Use POST", 405);
  try {
    const signature = req.get("x-nylon-signature");
    if (signature) {
      const payload = req.rawBody.toString("utf8");
      if (!val(HOOK) || !verifyWebhookSignature({ payload, signature, secret: val(HOOK) })) return refuse("Invalid signature", 401);
      const id = String(JSON.parse(payload)?.payload?.reference);
      const b = /^[0-9a-f-]{36}$/i.test(id) ? await book.get(id) : null;
      if (b) await refresh(b); // other payments on the same Nylon Pay account are ignored
      return res.json({ ok: true });
    }
    const body = req.body || {};
    if (body.action === "options") return res.json({ options: /^[\w-]{1,200}$/.test(String(body.event)) ? await book.options(body.event) : [] });
    const token = (req.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const who = token ? await getAuth().verifyIdToken(token).catch(() => null) : null;
    if (!who || !who.email_verified) return refuse("Sign in to book a table.", 401);
    if (body.action === "start") return res.json({ booking: view(await start(who.uid, body)) });
    const id = String(body.booking), b = /^[0-9a-f-]{36}$/i.test(id) ? await book.get(id) : null;
    if (!b || !(b.user_id === who.uid || (await book.runsEvent(who.uid, b.event_slug)))) return refuse("Booking not found.", 404);
    if (body.action === "status") return res.json({ booking: view(paymentsOn() ? await refresh(b) : b) });
    if (body.action === "cancel" || body.action === "refunded") return res.json({ booking: view(await book.admin(who.uid, id, body.action)) });
    return refuse("Unknown action");
  } catch (e) {
    if (e instanceof BookingError) return refuse(e.message, 409);
    console.error(e); return refuse("Something went wrong. Please try again.", 500);
  }
});

export const refundCancelledEvent = onDocumentUpdated({ region, document: "events/{slug}" }, async (event) => {
  const was = event.data.before.data(), now = event.data.after.data();
  if (now.status === "cancelled" && was.status !== "cancelled") await book.eventCancelled(event.params.slug, now.title);
});
