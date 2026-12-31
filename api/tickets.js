// Event tickets, paid with mobile money through Nylon Pay.
//   GET                                                        what is switched on
//   GET  ?order=&key=[&n=]                                     the tickets as a PDF, all or one. The key is only in the buyer's email and account
//   POST {action:"options", event}                             tickets on sale, with how many are left
//   POST {action:"start", type, quantity, name, email, phone}  signed-in member: hold tickets and send the payment prompt
//   POST {action:"status" | "email", order}                    the buyer, the organizer or an admin: check a payment, or send the tickets again
//   POST {action:"checkin", event, code, how}                  the organizer or an admin, at the door
//   POST {action:"cancel" | "refunded", order}                 admin: record a cancellation or a refund
//   POST {action:"cancel-event", event}                        admin: every paid order of a cancelled event becomes due for refund
//   POST with a payload.reference                              Nylon Pay webhook
// Vercel environment variables: NYLONPAY_API_KEY, NYLONPAY_API_SECRET, FIREBASE_SERVICE_ACCOUNT, RESEND_API_KEY.
// Until TICKETS_LIVE is "1" only admins can see and buy tickets, so sandbox keys can never hand out free entry.
const {firestore, server, serverReady} = require("./_lib/firestore");
const pay = require("./_lib/nylonpay"), T = require("./_lib/tickets");
const {sendTickets, ticketFiles} = require("./_lib/ticket-email");
const live = () => (process.env.TICKETS_LIVE || "").trim() === "1", on = () => pay.ready() && serverReady();
const fail = (status, message) => Object.assign(new Error(message), {status});
const uuid = s => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(String(s || ""));

async function who(req){
  const token = String(req.headers.authorization || "").replace(/^Bearer /, ""); let c; try { c = JSON.parse(Buffer.from(token.split(".")[1], "base64url")); } catch(e) {}
  if (!c || !/^[\w-]+$/.test(c.user_id || "")) return null;
  // Reading the token proves nothing. Firestore checks it, and only lets people read their own profile.
  let me; try { me = await firestore(token).get("profiles/" + c.user_id); } catch(e) { return null; }
  return me && !me.suspended && c.email_verified === true ? me : null;
}
const view = o => ({id:o.id, event_slug:o.event_slug, type_name:o.type_name, quantity:o.quantity, amount:o.amount, email:o.email, status:o.status, status_note:o.status_note, test:o.test, codes:(o.codes || []).map(T.pretty), key:o.key, email_state:o.email_state, hold_until:+new Date(o.hold_until)});

// Emails the tickets. Only the first call for an order sends by itself; "again" is someone pressing the button.
async function deliver(o, again){
  if (o.status !== "paid" || (!again && (o.email_state === "sent" || o.emails >= 3))) return o;
  if (again && o.emails >= 8) T.refuse("These tickets were already emailed several times. Use the PDF instead.");
  const db = await server(), r = await sendTickets(o, await db.get("events/" + o.event_slug), again ? o.emails : 0), up = {emails:o.emails + 1, email_state:r ? "failed" : "sent"};
  if (r) console.error("ticket email", o.id, r);
  await db.update("ticket_orders/" + o.id, up).catch(e => console.warn("record", e.message));
  return Object.assign({}, o, up);
}
async function refresh(o){
  if (o.status === "pending" || o.status === "failed") {
    const p = await pay.check(o.id);
    if (p.state === "paid") o = await T.settle(o.id, {paid:true, amount:p.amount, tid:p.tid, test:p.test, testOk:!live()});
    else if (o.status === "pending" && (p.state === "failed" || (p.state === "missing" && Date.now() > o.hold_until))) o = await T.settle(o.id, {paid:false, why:p.why || "The payment was never started"});
  }
  return deliver(o);
}
async function start(me, b){
  const name = String(b.name || "").trim().replace(/\s+/g, " "), email = String(b.email || "").trim(), phone = String(b.phone || "").replace(/[\s+()-]/g, "").replace(/^0/, "256");
  if (name.length < 2 || name.length > 60) T.refuse("Enter the name for the tickets.");
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email) || email.length > 200) T.refuse("Enter a valid email address.");
  if (!/^2567\d{8}$/.test(phone)) T.refuse("Enter a Ugandan mobile money number, like 0772 123456.");
  const o = await T.reserve(me, {type:b.type, quantity:b.quantity, name, email, phone});
  const why = await pay.collect({amount:o.amount, reference:o.id, name, phone, description:`Evently tickets ${o.id.slice(0, 8)}`});
  if (why) { await T.settle(o.id, {paid:false, why}); T.refuse("The payment couldn't be started. Check the number and try again."); }
  return {order:view(o)};
}
async function handle(req){
  let b = req.body || {}; if (typeof b === "string") try { b = JSON.parse(b); } catch(e) { throw fail(400, "Unknown request."); }
  // The webhook is only a hint to go and ask Nylon Pay about one of our own orders, so a made-up one can do nothing.
  if (!b.action && b.payload) { const id = b.payload.reference, o = uuid(id) && on() ? await (await server()).get("ticket_orders/" + id) : null; if (o) await refresh(o); return {ok:true}; }
  if (!on()) throw fail(503, "Ticket sales aren't switched on yet. Please check back soon.");
  const me = req.headers.authorization ? await who(req) : null, test = !live();
  if (b.action === "options") return {options:T.idOk(b.event) && (!test || (me && me.role === "admin")) ? await T.options(b.event) : [], test};
  if (!me) throw fail(401, "Sign in again to use tickets.");
  if (b.action === "start") { if (test && me.role !== "admin") throw fail(503, "Ticket sales aren't switched on yet. Please check back soon."); return start(me, b); }
  if (b.action === "checkin") { if (!T.idOk(b.event) || !(await T.runsEvent(me, b.event))) throw fail(403, "Only this event's organizer can check tickets."); return T.checkIn(me, b.event, b.code, b.how); }
  const db = await server();
  if (b.action === "cancel-event") {
    if (me.role !== "admin") throw fail(403, "Only admins can do that.");
    if (((T.idOk(b.event) && await db.get("events/" + b.event)) || {}).status !== "cancelled") T.refuse("Cancel the event first.");
    let n = 0; for (const o of (await db.all("ticket_orders", "event_slug", b.event)).filter(o => o.status === "paid")) { await T.admin(me, o.id, "cancel", "Event cancelled"); n++; } return {cancelled:n};
  }
  const o = uuid(b.order) ? await db.get("ticket_orders/" + b.order) : null;
  if (!o || !(o.user_id === me.id || await T.runsEvent(me, o.event_slug))) throw fail(404, "Order not found.");
  if (b.action === "status") return {order:view(await refresh(o))};
  if (b.action === "email") { if (o.status !== "paid") T.refuse("These tickets aren't paid for."); const r = await deliver(o, true); if (r.email_state !== "sent") T.refuse("The email didn't go out. Try again later, or save the PDF."); return {order:view(r)}; }
  if (b.action === "cancel" || b.action === "refunded") return {order:view(await T.admin(me, o.id, b.action))};
  throw fail(400, "Unknown action.");
}
async function pdf(q, res){
  const o = uuid(q.order) && serverReady() ? await (await server()).get("ticket_orders/" + q.order) : null;
  if (!o || !q.key || q.key !== o.key || o.status !== "paid") return res.status(404).json({error:"These tickets don't exist or were cancelled."});
  const files = ticketFiles(o, await (await server()).get("events/" + o.event_slug), q.n ? +q.n : 0); if (!files) return res.status(404).json({error:"These tickets don't exist or were cancelled."});
  res.setHeader("Content-Type", "application/pdf"); res.setHeader("Content-Disposition", `inline; filename="${files.name}"`); res.status(200).send(files.data);
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET") { const q = req.query || {}; return q.order ? await pdf(q, res) : res.status(200).json({on:on(), live:live()}); }
    if (req.method !== "POST") return res.status(405).json({error:"Not allowed"});
    res.status(200).json(await handle(req));
  } catch(e) {
    if (e instanceof T.TicketError) return res.status(409).json({error:e.message});
    if (!e.status) console.error(e); res.status(e.status || 500).json({error:e.status ? e.message : "Something went wrong. Please try again."});
  }
};
