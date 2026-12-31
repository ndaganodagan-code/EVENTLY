// Ticket orders in Firestore. Only this code writes orders and tickets, so nobody can mark one paid from the website.
//   ticket_types/{id}   what an organizer sells (written on the website, checked by firestore.rules)
//   ticket_stock/{id}   sold, and held while someone is paying
//   ticket_orders/{id}  one per payment. The id is also the payment reference
//   ticket_buyers/{uid} stops a double tap starting two payments, and too many attempts
//   tickets/{code}      one per person at the door. The code is what the QR holds
const crypto = require("crypto");
const {server} = require("./firestore");
class TicketError extends Error {}   // messages written for people; anything else is logged, not shown
const refuse = m => { throw new TicketError(m); };
const HOLD = 15*60e3, HOUR = 3600e3, LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const ugx = n => "UGX " + n.toLocaleString("en-US");
const newCode = () => Array.from({length:10}, () => LETTERS[crypto.randomInt(31)]).join("");
const pretty = c => c.slice(0, 5) + "-" + c.slice(5);
const tidy = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const idOk = s => typeof s === "string" && /^[\w-]{1,200}$/.test(s);
const ends = e => e.end_at || e.start_at + 6*HOUR;
const open = e => !!e && e.review === "approved" && !e.removed && e.status === "scheduled" && !e.recurring && ends(e) > Date.now();
const left = (t, s, now = Date.now()) => Math.max(0, t.quantity - s.sold - Object.values(s.held).filter(h => h.until > now).reduce((a, h) => a + h.n, 0));
const stockOf = s => { const held = {}; Object.entries((s || {}).held || {}).forEach(([k, h]) => { if (h.until > Date.now()) held[k] = h; }); return {sold:(s || {}).sold || 0, held}; };
const note = (tx, uid, text, link = "#my-events") => { if (uid) tx.create(`profiles/${uid}/notifications/${crypto.randomUUID()}`, {text, link, read:false, created_at:new Date()}); };

async function runsEvent(me, slug){
  if (me.role === "admin") return true;
  return idOk(slug) && ((await (await server()).get("events/" + slug)) || {}).submitted_by === me.id;
}
async function options(slug){
  const db = await server(); if (!open(await db.get("events/" + slug))) return [];
  const types = (await db.all("ticket_types", "event_slug", slug)).filter(t => t.active), stock = await db.some("ticket_stock", types.map(t => t.id));
  return types.map(t => ({id:t.id, name:t.name, details:t.details, price:t.price, max:t.max_per_order, left:left(t, stockOf(stock.get(t.id)))})).sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
}
// Holds the tickets for 15 minutes while the person approves the payment.
async function reserve(me, {type, quantity, name, email, phone}){
  const db = await server();
  if (!idOk(type)) refuse("This ticket is no longer sold.");
  return db.transaction(async tx => {
    const [t, s, b] = await tx.get("ticket_types/" + type, "ticket_stock/" + type, "ticket_buyers/" + me.id), now = Date.now();
    if (!t || !t.active) refuse("This ticket is no longer sold.");
    const [e] = await tx.get("events/" + t.event_slug);
    if (!open(e)) refuse("Ticket sales for this event have closed.");
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > t.max_per_order) refuse(`You can buy 1 to ${t.max_per_order} of these at a time.`);
    if (b && b.until > now) refuse("You already have a payment waiting. Approve it on your phone, or wait a few minutes and try again.");
    const fails = ((b || {}).fails || []).filter(x => x > now - HOUR); if (fails.length >= 5) refuse("Too many attempts. Please try again in an hour.");   // each attempt sends a prompt to a phone
    const stock = stockOf(s), free = left(t, stock); if (quantity > free) refuse(free ? `Only ${free} left. Choose fewer tickets.` : "Sorry, these just sold out.");
    const id = crypto.randomUUID(), order = {event_slug:t.event_slug, type_id:type, type_name:t.name, quantity, price:t.price, amount:t.price*quantity, user_id:me.id, name, email, phone, status:"pending", status_note:null,
      test:false, operator_tid:null, key:crypto.randomBytes(16).toString("hex"), codes:[], emails:0, email_state:"", hold_until:new Date(now + HOLD), paid_at:null, created_at:new Date(now), updated_at:new Date(now)};
    stock.held[id] = {n:quantity, until:now + HOLD}; tx.set("ticket_stock/" + type, stock);
    tx.set("ticket_buyers/" + me.id, {order:id, until:now + HOLD, fails}); tx.create("ticket_orders/" + id, order);
    return Object.assign({id}, order, {hold_until:now + HOLD, created_at:now});
  });
}
// Records the payment provider's final answer, and makes the tickets in the same step. Safe to call more than once.
async function settle(id, {paid, amount = 0, tid = null, why = "", test = false, testOk = false}){
  return (await server()).transaction(async tx => {
    const [o] = await tx.get("ticket_orders/" + id); if (!o) refuse("Order not found.");
    if (o.status !== "pending" && o.status !== "failed") return o;
    if (!paid && o.status === "failed") return o;
    const [t, s, e, b] = await tx.get("ticket_types/" + o.type_id, "ticket_stock/" + o.type_id, "events/" + o.event_slug, "ticket_buyers/" + o.user_id), stock = stockOf(s), held = !!stock.held[id], now = new Date();
    delete stock.held[id];
    const mine = b && b.order === id, done = up => { tx.update("ticket_orders/" + id, Object.assign({updated_at:now}, up)); tx.set("ticket_stock/" + o.type_id, stock); return Object.assign({}, o, up); };
    if (!paid || (test && !testOk)) {
      if (mine) tx.set("ticket_buyers/" + o.user_id, {order:"", until:0, fails:[...(b.fails || []), Date.now()].slice(-5)});
      return done({status:"failed", status_note:String(paid ? "This was a test payment, so no tickets were made" : why).slice(0, 200) || null});
    }
    if (mine) tx.set("ticket_buyers/" + o.user_id, {order:"", until:0, fails:[]});
    // A payment can land after the hold ran out: keep the order only if there are still enough tickets.
    const ok = amount === o.amount && !!e && e.status !== "cancelled" && !e.removed && (held || (!!t && left(t, stock) >= o.quantity)), title = e ? e.title : "your event";
    const codes = []; while (ok && codes.length < o.quantity) { const c = newCode(); if (!codes.includes(c)) codes.push(c); }
    codes.forEach((code, i) => tx.create("tickets/" + code, {event_slug:o.event_slug, order_id:id, type_name:o.type_name, user_id:o.user_id, name:o.name, number:i + 1, of:o.quantity, test, status:"valid", used_at:null, used_by:null, created_at:now}));
    if (ok) stock.sold += o.quantity;
    note(tx, o.user_id, ok ? `Your ${o.quantity === 1 ? "ticket" : o.quantity + " tickets"} for ${title} ${o.quantity === 1 ? "is" : "are"} ready.` : `We received your payment for ${title} but could not give you the tickets. Evently will refund you.`);
    return done({status:ok ? "paid" : "refund_due", codes, operator_tid:tid, test, paid_at:now, status_note:ok ? null : amount !== o.amount ? `Paid ${ugx(amount)}, expected ${ugx(o.amount)}` : "Payment arrived after the tickets were gone" });
  });
}
// Refunds are sent by hand; this keeps the record and stops the tickets working.
async function admin(me, id, action, why = "Cancelled by Evently"){
  if (me.role !== "admin") refuse("Only admins can do that.");
  return (await server()).transaction(async tx => {
    const [o] = await tx.get("ticket_orders/" + id), cancel = action === "cancel";
    if (!o || o.status !== (cancel ? "paid" : "refund_due")) refuse("That order has already changed. Reload and check it.");
    const [s] = await tx.get("ticket_stock/" + o.type_id), up = Object.assign({updated_at:new Date()}, cancel ? {status:"refund_due", status_note:why} : {status:"refunded"});
    if (cancel) { const stock = stockOf(s); stock.sold = Math.max(0, stock.sold - o.quantity); tx.set("ticket_stock/" + o.type_id, stock); o.codes.forEach(c => tx.update("tickets/" + c, {status:"void"})); }
    tx.update("ticket_orders/" + id, up);
    tx.create("audit_log/" + crypto.randomUUID(), {actor:me.id, action:cancel ? "Cancelled ticket order" : "Marked tickets refunded", target:id, created_at:new Date()});
    note(tx, o.user_id, cancel ? `Your ${o.type_name} ticket order was cancelled. Your payment will be refunded.` : `Your payment for ${o.type_name} tickets has been refunded.`);
    return Object.assign({}, o, up);
  });
}
// At the door. Answers {result:"ok"|"used"|"ready"|"void"|"wrong"|"unknown"|"cancelled", ticket}. "look" only shows the ticket, "undo" takes back a mistake.
async function checkIn(me, slug, raw, how){
  const code = tidy(raw); if (code.length !== 10) return {result:"unknown"};
  return (await server()).transaction(async tx => {
    const [t] = await tx.get("tickets/" + code); if (!t) return {result:"unknown"};
    if (t.event_slug !== slug) return {result:"wrong"};
    const [e] = await tx.get("events/" + slug), show = up => { const x = Object.assign({}, t, up); return {code:pretty(code), name:x.name, type:x.type_name, number:x.number, of:x.of, test:x.test, used_at:x.used_at && +new Date(x.used_at)}; };
    if (t.status === "void") return {result:"void", ticket:show()};
    if (e && e.status === "cancelled") return {result:"cancelled", ticket:show()};
    if (how === "undo") { if (t.status === "used") tx.update("tickets/" + code, {status:"valid", used_at:null, used_by:null}); return {result:"ready", ticket:show({used_at:null})}; }
    if (t.status === "used") return {result:"used", ticket:show()};
    if (how === "look") return {result:"ready", ticket:show()};
    const up = {status:"used", used_at:new Date(), used_by:me.id}; tx.update("tickets/" + code, up); return {result:"ok", ticket:show(up)};
  });
}
module.exports = {TicketError, refuse, runsEvent, options, reserve, settle, admin, checkIn, pretty, tidy, idOk, ugx};
