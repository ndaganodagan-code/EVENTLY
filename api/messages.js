// Emails and app notifications to users, sent by an admin from the dashboard.
// GET  -> what is switched on, and the public key browsers need to subscribe.
// POST -> {action:"count"|"send", kind:"email"|"push", audience, id, title, body, link, test, auto}
const {firestore} = require("./_lib/firestore");
const {push} = require("./_lib/webpush");
const {sendEmails, optOutId} = require("./_lib/email");
const SUBJECT = "mailto:eventlyuganda@gmail.com";
const keys = () => ({publicKey:process.env.VAPID_PUBLIC_KEY, privateKey:process.env.VAPID_PRIVATE_KEY});
const pushOn = () => !!(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY), emailOn = () => !!(process.env.RESEND_API_KEY && process.env.VAPID_PRIVATE_KEY);
const fail = (status, message) => Object.assign(new Error(message), {status});

async function admin(req){
  const token = String(req.headers.authorization || "").replace(/^Bearer /, "");
  let uid; try { uid = JSON.parse(Buffer.from(token.split(".")[1], "base64url")).user_id; } catch(e) {}
  if (!uid || !/^[\w-]+$/.test(uid)) throw fail(401, "Sign in again.");
  // Reading the token above proves nothing. Firestore checks it, and only lets people read their own profile.
  const db = firestore(token); let me;
  try { me = await db.get("profiles/" + uid); } catch(e) { throw fail(401, "Sign in again."); }
  if (!me || me.role !== "admin" || me.suspended) throw fail(403, "Only admins can send messages.");
  return {db, me};
}
// Everyone with an account who hasn't turned these emails off. Addresses that were never confirmed are left out:
// an account's "seen" is filled in at its first visit after confirming, and accounts moved from the old system were confirmed there.
const MOVED = Date.parse("2026-12-31T09:00:00Z");
async function emailPeople(db, audience){
  const [how, which] = [audience.split(":")[0], audience.slice(audience.indexOf(":") + 1)];
  const list = (await db.all("profiles")).filter(p => p.email && !p.suspended && (p.prefs || {}).email !== false && ((p.seen || {}).fol || p.created_at < MOVED)
    && (how === "all" || (how === "city" && p.city === which) || (how === "user" && p.id === which)));
  const out = await db.some("email_optouts", list.map(p => optOutId(p.id)));
  return list.filter(p => { const o = out.get(optOutId(p.id)); return !o || ((p.prefs || {}).emailSince || 0) > o.created_at; });
}
async function pushDevices(db, auto){
  const subs = await db.all("push_subs"); if (!auto) return subs;
  const no = new Set((await db.all("profiles", "prefs.newMatches", false)).map(p => p.id));
  return subs.filter(s => !no.has(s.uid));
}
async function sendPush(db, id, m, subs){
  const gone = []; let sent = 0, failed = 0; const queue = subs.slice(), data = {title:m.title, body:m.body, link:m.link, tag:id};
  await Promise.all(Array.from({length:20}, async () => { for (let s; (s = queue.shift());) { const r = await push(s, data, keys(), SUBJECT); if (r === "sent") sent++; else if (r === "gone") gone.push("push_subs/" + s.id); else failed++; } }));
  for (let i = 0; i < gone.length; i += 200) await db.remove(gone.slice(i, i + 200)).catch(e => console.warn("cleanup", e.message));
  return {sent, failed, error:""};
}
const text = (v, max, what) => { v = String(v || "").trim(); if (!v) throw fail(400, `Add ${what}.`); if (v.length > max) throw fail(400, `Keep ${what} under ${max} characters.`); return v; };

async function handle(req){
  const b = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {}, {db, me} = await admin(req);
  const email = b.kind === "email"; if (!email && b.kind !== "push") throw fail(400, "Choose email or notification.");
  if (!(email ? emailOn() : pushOn())) throw fail(503, email ? "Email isn't connected yet." : "Notifications aren't switched on yet.");
  const audience = String(b.audience || "all"), auto = !email && b.auto === true;
  const targets = async () => {
    if (b.test) return email ? [me] : (await db.all("push_subs", "uid", me.id));
    return email ? emailPeople(db, audience) : pushDevices(db, auto);
  };
  if (b.action === "count") return {count:(await targets()).length};
  if (b.action !== "send") throw fail(400, "Unknown action.");
  const m = {title:text(b.title, email ? 150 : 80, email ? "a subject" : "a title").replace(/\s+/g, " "), body:text(b.body, email ? 10000 : 240, "a message"), link:/^#[\w-]{1,200}$/.test(b.link || "") ? b.link : ""};
  const id = String(b.id || ""); if (!/^[\w-]{8,200}$/.test(id)) throw fail(400, "Reload the page and try again.");
  if (auto && ((await db.get("settings/messages")) || {}).auto === false) return {skipped:true};
  const list = await targets();
  if (!list.length) { if (auto) return {skipped:true}; throw fail(400, b.test ? "Turn on notifications on this device first, then send the test." : "There's nobody to send this to yet."); }
  const send = () => email ? sendEmails(id, m, list) : sendPush(db, id, m, list);
  if (b.test) return send();
  try { await db.create("messages/" + id, Object.assign({kind:b.kind, audience, auto, by:me.id, status:"sending", sent:0, failed:0, error:""}, m)); }
  catch(e) { if (["ALREADY_EXISTS", "FAILED_PRECONDITION"].includes(e.code)) { if (auto) return {skipped:true}; throw fail(409, "This message was already sent."); } throw e; }
  const r = await send();
  await db.update("messages/" + id, Object.assign({status:"done"}, r)).catch(e => console.warn("record", e.message));
  return r;
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") return res.status(200).json({push:pushOn() ? keys().publicKey : "", email:emailOn()});
  if (req.method !== "POST") return res.status(405).json({error:"Not allowed"});
  try { res.status(200).json(await handle(req)); }
  catch(e) { if (!e.status) console.error(e); res.status(e.status || 500).json({error:e.status ? e.message : "Something went wrong. Check the list below before you try again."}); }
};
