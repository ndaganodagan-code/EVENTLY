// Table booking deposits, collected by mobile money through Nylon Pay.
//   POST {action:"start", table, name, phone, guests, deposit}   signed-in member: hold a table and send the payment prompt
//   POST {action:"status", booking}                              the member, the organizer or an admin: check a payment
//   POST with an x-nylon-signature header                        Nylon Pay webhook
// Deploy with verify_jwt off (webhooks carry no Supabase token); members are checked here instead.
// Secrets: NYLONPAY_API_KEY, NYLONPAY_API_SECRET, NYLONPAY_WEBHOOK_SECRET.
import { createClient } from "npm:@supabase/supabase-js@2";
import { createNylonPay, parseError, verifyWebhookSignature } from "npm:@nile-squad/nylonpay-ts@2.3.1";

const env = (k: string) => (Deno.env.get(k) ?? "").trim(); // a pasted secret can end in a line break
// Supabase injects its keys as {"default": "..."}.
const keyFrom = (name: string) => JSON.parse(Deno.env.get(name) || "{}").default ?? "";
const db = createClient(env("SUPABASE_URL"), keyFrom("SUPABASE_SECRET_KEYS"), { auth: { persistSession: false } });
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const refuse = (error: string, status = 400) => reply({ error }, status);

// A wrongly pasted key counts as off, so nobody holds a table they can't pay for.
const paymentsOn = () => env("NYLONPAY_API_KEY").startsWith("npk_") && env("NYLONPAY_API_SECRET").startsWith("nps_");
const nylon = () =>
  createNylonPay({
    apiKey: env("NYLONPAY_API_KEY"),
    apiSecret: env("NYLONPAY_API_SECRET"),
    ...(env("NYLONPAY_BASE_URL") ? { baseUrl: env("NYLONPAY_BASE_URL") } : {}),
    timeoutMs: 25000,
    maxRetries: 1,
    maxPollAttempts: 1, // the page and the webhook follow the payment, not this function
  });

type Booking = {
  id: string; code: string; event_slug: string; user_id: string | null; table_name: string; name: string; phone: string;
  guests: number; price: number; deposit: number; status: string; status_note: string | null; test: boolean; created_at: string; hold_until: string;
};
const view = (b: Booking) => ({
  id: b.id, code: b.code, event_slug: b.event_slug, table_name: b.table_name, guests: b.guests, price: b.price,
  deposit: b.deposit, status: b.status, status_note: b.status_note, test: b.test, hold_until: b.hold_until,
});
// Errors we wrote for members start with "BOOK:". Anything else is logged, not shown.
const memberMessage = (m: string) => (m.startsWith("BOOK:") ? m.slice(5) : null);

async function settle(id: string, paid: boolean, amount: number, tid: string | null, note: string | null, test = false): Promise<Booking> {
  const { data, error } = await db.rpc("settle_booking", { p_booking: id, p_paid: paid, p_amount: amount, p_operator_tid: tid, p_note: note, p_test: test });
  if (error) throw error;
  return data as Booking;
}

// Ask Nylon Pay what happened. The webhook body is never trusted for the amount or the outcome.
async function refresh(b: Booking): Promise<Booking> {
  if (b.status !== "pending" && b.status !== "failed") return b;
  const res = await nylon().getStatus({ reference: b.id });
  if (res.isErr) {
    const gone = parseError(res.error).reason === "NOT_FOUND" && Date.now() > Date.parse(b.hold_until);
    return gone && b.status === "pending" ? await settle(b.id, false, 0, null, "The payment was never started") : b;
  }
  const s = res.value;
  if (s.status === "successful" && s.currency === "UGX") {
    // Only the full record says whether this was a sandbox payment. The key's prefix doesn't.
    const tx = await nylon().getTransaction({ reference: b.id });
    if (tx.isErr) return b; // stays pending; the next check tries again
    return await settle(b.id, true, Math.round(Number(s.amount)), s.operatorTid, null, tx.value.mode !== "live");
  }
  if (s.status === "failed" || s.status === "cancelled") return await settle(b.id, false, 0, null, s.failureReason || "The payment was not completed");
  return b;
}

async function webhook(req: Request, signature: string) {
  const raw = await req.text();
  const secret = env("NYLONPAY_WEBHOOK_SECRET");
  if (!secret || !verifyWebhookSignature({ payload: raw, signature, secret })) return refuse("Invalid signature", 401);
  const reference = JSON.parse(raw)?.payload?.reference;
  if (!/^[0-9a-f-]{36}$/i.test(String(reference))) return reply({ ok: true });
  const { data, error } = await db.from("table_bookings").select("*").eq("id", reference).maybeSingle();
  if (error) throw error;
  if (data) await refresh(data as Booking); // other payments on the same Nylon Pay account are ignored
  return reply({ ok: true });
}

async function member(req: Request) {
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data } = await db.auth.getUser(token);
  return data.user ? { id: data.user.id, token } : null;
}

async function start(userId: string, body: Record<string, unknown>) {
  if (!paymentsOn()) return refuse("Online deposits aren't switched on yet. Please check back soon.", 503);
  const name = String(body.name ?? "").trim();
  if (name.length < 2 || name.length > 60) return refuse("Enter the name for the booking.");
  const digits = String(body.phone ?? "").replace(/[\s+()-]/g, "").replace(/^0/, "256");
  if (!/^2567\d{8}$/.test(digits)) return refuse("Enter a Ugandan mobile money number, like 0772 123456.");
  const { data, error } = await db.rpc("reserve_table", {
    p_user: userId, p_table: body.table, p_name: name, p_phone: digits, p_guests: body.guests, p_deposit: body.deposit,
  });
  if (error) {
    const msg = memberMessage(error.message);
    if (!msg) console.error("reserve_table", error);
    return refuse(msg ?? "The booking didn't go through. Please try again.", msg ? 409 : 500);
  }
  const b = data as Booking;

  let failure: { message: string; category: string } | null = null;
  try {
    const payment = await nylon().collectPayment({
      amount: b.deposit, currency: "UGX", reference: b.id, method: "mobileMoney",
      customer: { name: b.name, phoneNumber: "+" + b.phone },
      description: `Evently table deposit ${b.code}`,
    });
    failure = await new Promise((resolve) => {
      const t = setTimeout(() => resolve(null), 400); // a refused payment reports its error straight away
      payment.once("error", (e) => { clearTimeout(t); resolve({ message: String(e.error ?? "Payment refused"), category: e.category ?? "" }); });
    });
  } catch (e) {
    const p = parseError(e instanceof Error ? e.message : String(e));
    failure = { message: p.message, category: p.category };
  }
  if (failure) {
    console.error("collectPayment", b.code, failure.category, failure.message);
    // After a timeout or a dropped connection the prompt may still have gone out, so ask before giving the table back.
    // If a payment we gave up on does go through, settle_booking() still picks it up.
    const refused = ["auth", "validation", "limit", "rate_limit", "account", "provider"].includes(failure.category);
    const check = refused ? null : await nylon().getStatus({ reference: b.id });
    if (refused || (check?.isErr && parseError(check.error).reason === "NOT_FOUND")) {
      await settle(b.id, false, 0, null, failure.message);
      return refuse("The payment couldn't be started. Check the number and try again.", 502);
    }
  }
  return reply({ booking: view(b) });
}

async function status(token: string, id: unknown) {
  // Read as the member, so the database rules decide who may see this booking.
  const asMember = createClient(env("SUPABASE_URL"), keyFrom("SUPABASE_PUBLISHABLE_KEYS"), {
    auth: { persistSession: false }, global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data } = await asMember.from("table_bookings").select("*").eq("id", String(id)).maybeSingle();
  if (!data) return refuse("Booking not found.", 404);
  return reply({ booking: view(paymentsOn() ? await refresh(data as Booking) : (data as Booking)) });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return refuse("Use POST", 405);
  try {
    const signature = req.headers.get("x-nylon-signature");
    if (signature) return await webhook(req, signature);
    const who = await member(req);
    if (!who) return refuse("Sign in to book a table.", 401);
    const body = await req.json().catch(() => ({}));
    if (body.action === "start") return await start(who.id, body);
    if (body.action === "status") return await status(who.token, body.booking);
    return refuse("Unknown action");
  } catch (e) {
    console.error(e);
    return refuse("Something went wrong. Please try again.", 500);
  }
});
