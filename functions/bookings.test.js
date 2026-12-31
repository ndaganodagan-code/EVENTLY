// Run against the Firestore emulator: npx firebase emulators:exec --only firestore "npm test --prefix functions"
import test from "node:test";
import assert from "node:assert/strict";
import { initializeApp } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import { bookings } from "./bookings.js";

if (!process.env.FIRESTORE_EMULATOR_HOST) throw new Error("Run this against the Firestore emulator only.");
initializeApp({ projectId: "evently-test" });
const db = getFirestore(), book = bookings(db);
const later = (h) => Timestamp.fromMillis(Date.now() + h * 3600e3);
const ask = { table: "t", name: "Test", phone: "256772123456", guests: 4, deposit: 1000 };
const notes = async (u) => (await db.collection(`profiles/${u}/notifications`).get()).docs.map((d) => d.data().text);

test.beforeEach(async () => {
  for (const c of await db.listCollections()) await db.recursiveDelete(c);
  for (const [u, role] of [["a", "member"], ["b", "member"], ["org", "member"], ["adm", "admin"]]) await db.doc("profiles/" + u).set({ name: u, role, suspended: false });
  await db.doc("events/e").set({ title: "Party", review: "approved", removed: false, status: "scheduled", recurring: null, start_at: later(24), submitted_by: "org" });
  await db.doc("event_tables/t").set({ event_slug: "e", name: "VIP", details: "", seats: 6, price: 5000, min_deposit: 1000, quantity: 1, active: true });
});

test("two people racing for the last table: one gets it", async () => {
  const r = await Promise.allSettled([book.reserve("a", ask), book.reserve("b", ask)]);
  assert.equal(r.filter((x) => x.status === "fulfilled").length, 1);
  assert.match(r.find((x) => x.status === "rejected").reason.message, /last one was just taken/);
  assert.equal((await book.options("e"))[0].tables_left, 0);
});
test("a double tap starts one payment", async () => {
  await db.doc("event_tables/t").update({ quantity: 5 });
  const r = await Promise.allSettled([book.reserve("a", ask), book.reserve("a", ask)]);
  assert.equal(r.filter((x) => x.status === "fulfilled").length, 1);
});
test("limits are checked on the server", async () => {
  await assert.rejects(book.reserve("a", { ...ask, deposit: 999 }), /minimum deposit/);
  await assert.rejects(book.reserve("a", { ...ask, deposit: 5001 }), /more than the table price/);
  await assert.rejects(book.reserve("a", { ...ask, guests: 7 }), /seats up to 6/);
  await db.doc("events/e").update({ start_at: later(-1) });
  await assert.rejects(book.reserve("a", ask), /closed when the event started/);
});
test("a paid booking is confirmed once, and both sides are told", async () => {
  const b = await book.reserve("a", ask);
  assert.equal((await book.settle(b.id, { paid: true, amount: 1000 })).status, "confirmed");
  assert.equal((await book.settle(b.id, { paid: false })).status, "confirmed");
  assert.equal((await notes("a")).length, 1); assert.equal((await notes("org")).length, 1);
});
test("the wrong amount, or a late payment for a table that's gone, is owed back", async () => {
  const b = await book.reserve("a", ask);
  assert.equal((await book.settle(b.id, { paid: true, amount: 500 })).status, "refund_due");
  const c = await book.reserve("b", ask);
  await book.settle(c.id, { paid: false, note: "timeout" });
  const d = await book.reserve("a", ask); await book.settle(d.id, { paid: true, amount: 1000 });
  assert.equal((await book.settle(c.id, { paid: true, amount: 1000 })).status, "refund_due");
});
test("refund records: admins only, and a cancelled event owes every deposit back", async () => {
  const b = await book.reserve("a", ask); await book.settle(b.id, { paid: true, amount: 1000 });
  await assert.rejects(book.admin("a", b.id, "cancel"), /Only admins/);
  await book.eventCancelled("e", "Party");
  assert.equal((await book.get(b.id)).status, "refund_due");
  assert.equal((await book.admin("adm", b.id, "refunded")).status, "refunded");
});
