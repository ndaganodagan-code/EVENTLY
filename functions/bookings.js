// Table bookings in Firestore. Only this code writes bookings, so nobody can mark one paid from the website.
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { randomInt } from "node:crypto";

export class BookingError extends Error {} // messages written for members; anything else is logged, not shown
const refuse = (m) => { throw new BookingError(m); };
const HOLD = 15 * 60e3;
const ugx = (n) => "UGX " + n.toLocaleString("en-US");
const ms = (t) => (t ? t.toMillis() : 0);
const holds = (b) => b.status === "confirmed" || (b.status === "pending" && ms(b.hold_until) > Date.now());
const newCode = () => "EV-" + Array.from({ length: 6 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[randomInt(31)]).join("");
const open = (e) => e && e.review === "approved" && !e.removed && e.status === "scheduled" && !e.recurring;

export function bookings(db) {
  const events = db.collection("events"), tables = db.collection("event_tables"), all = db.collection("table_bookings"), people = db.collection("profiles");
  const read = (snap) => (snap.exists ? { id: snap.id, ...snap.data() } : null);
  const note = (tx, uid, text, link = "#my-events") => { if (uid) tx.set(people.doc(uid).collection("notifications").doc(), { text, link, read: false, created_at: FieldValue.serverTimestamp() }); };
  const taken = async (tx, table) => (await tx.get(all.where("table_id", "==", table))).docs.map((d) => ({ id: d.id, ...d.data() })).filter(holds);

  async function runsEvent(uid, slug) {
    const me = read(await people.doc(uid).get());
    if (!me || me.suspended) return false;
    return me.role === "admin" || (read(await events.doc(slug).get()) || {}).submitted_by === uid;
  }

  return {
    get: async (id) => read(await all.doc(id).get()),
    runsEvent,

    async options(slug) {
      const e = read(await events.doc(slug).get());
      if (!open(e) || ms(e.start_at) <= Date.now()) return [];
      const list = (await tables.where("event_slug", "==", slug).where("active", "==", true).get()).docs.map(read);
      const busy = (await all.where("event_slug", "==", slug).get()).docs.map((d) => d.data()).filter(holds);
      return list.map((t) => ({ id: t.id, name: t.name, details: t.details, seats: t.seats, price: t.price, min_deposit: t.min_deposit,
        tables_left: Math.max(0, t.quantity - busy.filter((b) => b.table_id === t.id).length) })).sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    },

    // Holds a table for 15 minutes. The member and the table are locked, so a double tap can't start two payments
    // and two people can't take the last table.
    async reserve(uid, { table, name, phone, guests, deposit }) {
      return db.runTransaction(async (tx) => {
        const me = read(await tx.get(people.doc(uid)));
        if (!me || me.suspended) refuse("This account cannot book tables.");
        const t = typeof table === "string" && /^[\w-]{1,64}$/.test(table) ? read(await tx.get(tables.doc(table))) : null;
        if (!t || !t.active) refuse("This table is no longer offered.");
        const e = read(await tx.get(events.doc(t.event_slug)));
        if (!open(e)) refuse("This event is not taking table bookings.");
        if (ms(e.start_at) <= Date.now()) refuse("Bookings closed when the event started.");
        if (!Number.isInteger(guests) || guests < 1 || guests > t.seats) refuse(`This table seats up to ${t.seats} people.`);
        if (!Number.isInteger(deposit) || deposit < t.min_deposit) refuse(`The minimum deposit for this table is ${ugx(t.min_deposit)}.`);
        if (deposit > t.price) refuse("The deposit cannot be more than the table price.");
        const mine = (await tx.get(all.where("user_id", "==", uid))).docs.map((d) => d.data());
        if (mine.some((b) => b.status === "pending" && holds(b))) refuse("You already have a payment waiting. Approve it on your phone, or wait a few minutes and try again.");
        if (mine.filter((b) => b.status === "failed" && ms(b.created_at) > Date.now() - 3600e3).length >= 5) refuse("Too many attempts. Please try again in an hour."); // each attempt sends a prompt to a phone
        if ((await taken(tx, t.id)).length >= t.quantity) refuse("Sorry, the last one was just taken. Choose another table.");
        let code; do code = newCode(); while (!(await tx.get(all.where("code", "==", code).limit(1))).empty);
        const id = crypto.randomUUID(); // also the payment reference
        const b = { code, table_id: t.id, event_slug: t.event_slug, user_id: uid, name, phone, guests, table_name: t.name, price: t.price, deposit, status: "pending", status_note: null,
          test: false, operator_tid: null, hold_until: Timestamp.fromMillis(Date.now() + HOLD), paid_at: null, created_at: Timestamp.now(), updated_at: Timestamp.now() };
        tx.update(tables.doc(t.id), { locked_at: FieldValue.serverTimestamp() }); // makes two bookings of one table wait for each other
        tx.update(people.doc(uid), { booking_at: FieldValue.serverTimestamp() });
        tx.set(all.doc(id), b);
        return { id, ...b };
      });
    },

    // Records the payment provider's final answer. Safe to call more than once.
    async settle(id, { paid, amount = 0, tid = null, note: why = null, test = false }) {
      return db.runTransaction(async (tx) => {
        const ref = all.doc(id), b = read(await tx.get(ref));
        if (!b) refuse("Booking not found.");
        if (b.status !== "pending" && b.status !== "failed") return b;
        if (!paid) {
          if (b.status === "failed") return b;
          const up = { status: "failed", status_note: String(why || "").slice(0, 200) || null, updated_at: Timestamp.now() };
          tx.update(ref, up); return { ...b, ...up };
        }
        const t = read(await tx.get(tables.doc(b.table_id))), e = read(await tx.get(events.doc(b.event_slug)));
        const others = (await taken(tx, b.table_id)).filter((x) => x.id !== id).length;
        // A payment can land after the hold ran out: keep the booking only if a table is still free.
        const ok = amount === b.deposit && !!e && e.status !== "cancelled" && !e.removed && (holds(b) || (!!t && others < t.quantity));
        const up = { status: ok ? "confirmed" : "refund_due", operator_tid: tid, test, paid_at: Timestamp.now(), updated_at: Timestamp.now(),
          status_note: ok ? null : amount !== b.deposit ? `Paid ${ugx(amount)}, expected ${ugx(b.deposit)}` : "Payment arrived after the table was gone" };
        tx.update(ref, up);
        if (t) tx.update(tables.doc(t.id), { locked_at: FieldValue.serverTimestamp() });
        const title = e ? e.title : "your event";
        note(tx, b.user_id, ok ? `Table booked: ${b.table_name} at ${title}. Your booking code is ${b.code}.`
          : `We received your deposit for ${title} but could not keep the table. Evently will refund you. Code ${b.code}.`);
        if (ok && e.submitted_by && e.submitted_by !== b.user_id) note(tx, e.submitted_by, `New table booking: ${b.table_name} at ${title} for ${b.guests}, ${b.name} (${b.code}).`, "#organizers");
        return { ...b, ...up };
      });
    },

    // Refunds are sent by hand; this keeps the record.
    async admin(uid, id, action) {
      return db.runTransaction(async (tx) => {
        const me = read(await tx.get(people.doc(uid)));
        if (!me || me.role !== "admin" || me.suspended) refuse("Only admins can do that.");
        const b = read(await tx.get(all.doc(id))), cancel = action === "cancel";
        if (!b || b.status !== (cancel ? "confirmed" : "refund_due")) refuse("That booking has already changed. Reload and check it.");
        const up = cancel ? { status: "refund_due", status_note: "Cancelled by Evently" } : { status: "refunded" };
        tx.update(all.doc(id), { ...up, updated_at: Timestamp.now() });
        tx.set(db.collection("audit_log").doc(), { actor: uid, action: cancel ? "Cancelled table booking" : "Marked deposit refunded", target: b.code, created_at: FieldValue.serverTimestamp() });
        note(tx, b.user_id, cancel ? `Your table booking ${b.code} was cancelled. Your deposit will be refunded.` : `Your deposit for booking ${b.code} has been refunded.`);
        return { ...b, ...up };
      });
    },

    // A cancelled event means every paid deposit is owed back.
    async eventCancelled(slug, title) {
      const paid = await all.where("event_slug", "==", slug).where("status", "==", "confirmed").get();
      for (const d of paid.docs) await db.runTransaction(async (tx) => {
        const b = read(await tx.get(d.ref)); if (!b || b.status !== "confirmed") return;
        tx.update(d.ref, { status: "refund_due", status_note: "Event cancelled", updated_at: Timestamp.now() });
        note(tx, b.user_id, `${title} was cancelled. Your table deposit will be refunded. Code ${b.code}.`);
      });
    },
  };
}
