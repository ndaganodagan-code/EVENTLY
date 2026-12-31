/* Evently cloud: keeps accounts, listings and activity in Firebase (Firestore and Firebase Authentication).
   The site still works from data.js and the browser if Firebase can't be reached. */
(function(){
"use strict";
// This is public by design: what each visitor may read or change is decided by firestore.rules.
const CONFIG = {apiKey:"AIzaSyC824BL3VBcsgYobLemiHRskeJXWQXcEtM", authDomain:"evently-uganda.firebaseapp.com", projectId:"evently-uganda", appId:"1:1034757110321:web:7d8d84f89b4db6c2de3310"};
// Listings in data.js are the starting point, so a visit only downloads what changed in the database after this moment.
// Leave it alone: moving it later would bring back listings an admin removed or edited before the new date.
const ASOF = new Date("2026-12-31T08:00:00Z");
// Table deposits need the "tableBooking" function, which needs Firebase's Blaze plan. Set to true once it is deployed.
const TABLES_ON = false;
const TABLES_URL = "https://africa-south1-evently-uganda.cloudfunctions.net/tableBooking";
const E = window.EV, S = E.S;
const C = window.EVCLOUD = { on:false, ready:false };
let serverFollows = [], seen = {};
let db = null, auth = null, signingUp = false, uid = null, snap = null, loadTime = Date.now(), serverCounts = {}, mineAtLoad = {saved:new Set(), attend:{}}, syncing = false, again = false;

const R = () => window.EVROUTES;
const clone = o => JSON.parse(JSON.stringify(o ?? null));
const toISO = local => local ? E.parseLocal(local).toISOString() : null;
const toLocal = iso => iso ? E.toLocalInput(new Date(iso)) : "";
const F = () => window.firebase.firestore;
const stamp = () => F().FieldValue.serverTimestamp(), add = n => F().FieldValue.increment(n);
const ts = v => v ? F().Timestamp.fromDate(new Date(v)) : null;
const ms = t => t && t.toMillis ? t.toMillis() : 0;
const docs = q => q.get().then(s => s.docs.map(d => Object.assign({id:d.id}, d.data())));
const mark = slug => `${slug}__${uid}`;
// One member's change to an event's public totals, written in the same batch as the change itself.
const tally = (batch, slug, d) => { const a = []; Object.entries(d).forEach(([k, n]) => { if (n) a.push(new (F().FieldPath)("c", slug, k), add(n)); });
  if (a.length) batch.update(db.doc("stats/all"), "last", slug, ...a); };
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
const isAdmin = () => { const u = E.me(); return !!(u && u.role === "admin"); };

/* ---------- Rows <-> site records ---------- */
function seedFromRow(r){
  const s = {slug:r.slug, title:r.title, cat:r.cat, tags:r.tags||[], artists:r.artists||[], start:toLocal(r.start_at && r.start_at.toDate()), venue:r.venue, city:r.city,
    price:r.price||{}, organizer:r.organizer, desc:r.description, sources:r.sources||[], verify:r.verify, base:r.base_score, added:r.added};
  if (r.end_at) s.end = toLocal(r.end_at.toDate());
  if (r.time_tbc) s.timeTBC = true;
  if (r.recurring) { try { s.recurring = JSON.parse(r.recurring); } catch(e){} }
  if (r.tickets) s.tickets = r.tickets;
  if (r.tickets_note) s.ticketsNote = r.tickets_note;
  if (r.status && r.status !== "scheduled") s.status = r.status;
  if (r.status_note) s.statusNote = r.status_note;
  if (r.community) s.community = true;
  if (r.featured) s.featured = true;
  if (r.booking) s.booking = r.booking;
  if (r.website) s.website = r.website;
  if (r.poster_path && window.EVENTLY_POSTERS) EVENTLY_POSTERS.add(r.slug);
  return s;
}
const STATE = {approved:"published", pending:"pending", rejected:"rejected"};
const REVIEW = {published:"approved", pending:"pending", rejected:"rejected"};
const posters = {};
function subFromRow(r){
  return {slug:r.slug, owner:r.submitted_by, created:ms(r.created_at), state:STATE[r.review]||"pending", feedback:r.review_note||"",
    title:r.title, cat:r.cat, tags:r.tags||[], artists:r.artists||[], start:toLocal(r.start_at && r.start_at.toDate()), end:r.end_at?toLocal(r.end_at.toDate()):"", venue:r.venue, city:r.city,
    desc:r.description, price:r.price||{}, organizer:r.organizer, booking:r.booking||"", tickets:r.tickets||null, website:r.website||"", videoUrl:r.video_url||"",
    contact:r.contact||"", community:r.community, deal:r.deal||null, evStatus:r.status!=="scheduled"?r.status:null, statusNote:r.status_note||"",
    posterUrl:posters[r.slug]||"", posterPath:r.poster_path||"", promo:[], videoIds:[]};
}
function rowFromSub(s){
  return {slug:s.slug, title:s.title, cat:s.cat, tags:s.tags||[], artists:s.artists||[], start_at:toISO(s.start), end_at:s.end?toISO(s.end):null,
    venue:s.venue, city:s.city||"Kampala", price:s.price||{}, organizer:s.organizer||"", description:s.desc||"",
    tickets:s.tickets&&s.tickets.url?{url:s.tickets.url, site:s.tickets.site||E.hostOf(s.tickets.url)}:null,
    booking:s.booking||null, website:s.website||null, video_url:s.videoUrl||null, contact:s.contact||null, community:!!s.community, deal:s.deal||null,
    status:s.evStatus||"scheduled", status_note:s.statusNote||null, review:REVIEW[s.state]||"pending", review_note:s.feedback||null,
    poster_path:s.posterPath||null, submitted_by:s.owner};
}
function userFromProfile(p){
  return {id:p.id, email:p.email||"", name:p.name||"", city:p.city||"", interests:p.interests||[], publicAttendance:!!p.public_attendance,
    role:p.role==="admin"?"admin":"user", suspended:!!p.suspended, created:ms(p.created_at), cloud:true};
}
function notifFromRow(n){
  return {id:"s"+n.id, t:ms(n.created_at) || Date.now(), text:n.text, link:n.link||"#my-events", read:!!n.read};
}
function reportFromRow(r){
  return {id:"s"+r.id, t:ms(r.created_at), slug:r.event_slug, reason:r.reason, text:r.details||"", type:r.kind==="contact"?"contact":"report", from:r.contact||"", state:r.resolved?"resolved":"open"};
}

/* ---------- Changes to approved events, waiting for an admin (event_edits) ---------- */
const editImages = {};
const editRow = e => { const r = eventRow(rowFromSub(e)); ["slug","submitted_by","review","review_note","status","status_note","poster_path","updated_at"].forEach(k => delete r[k]); return r; };
const editKey = s => s.edit ? JSON.stringify([rowFromSub(s.edit), s.edit.state, s.edit.feedback||"", s.edit.posterId||""]) : "";
async function mergeEdits(rows){
  for (const r of rows) {
    const s = S.submissions.find(x => x.slug === r.slug); if (!s || s.state !== "published") continue;
    const e = subFromRow(Object.assign({status:"scheduled"}, r.event)), edit = {state:r.review === "rejected" ? "rejected" : "pending", feedback:r.review_note||"", created:ms(r.created_at), posterUrl:""};
    E.EDIT_KEYS.forEach(k => edit[k] = e[k]);
    editImages[r.slug] = r.image || null;
    if (r.image) try { edit.posterUrl = URL.createObjectURL(await (await fetch(r.image)).blob()); } catch(x) {}
    s.edit = edit;
  }
}
// Returns true when the event itself was written too.
async function pushEdit(s){
  const ref = db.doc("event_edits/" + s.slug), e = s.edit;
  if (e && e.state === "pending") {
    if (s.owner !== uid) return false;
    if (e.posterId) editImages[s.slug] = await posterData(e);
    await ref.set({slug:s.slug, submitted_by:uid, review:"pending", review_note:null, event:editRow(e), image:editImages[s.slug]||null, created_at:stamp()}); return false;
  }
  if (e) { if (isAdmin()) await ref.update({review:"rejected", review_note:e.feedback||""}); return false; }
  const b = db.batch(); b.delete(ref);
  if (s.applied && isAdmin()) {
    if (editImages[s.slug]) { b.set(db.doc("posters/" + s.slug), {image:editImages[s.slug]}); s.posterPath = "posters/" + s.slug; }
    const row = rowFromSub(s); delete row.slug; delete row.submitted_by; b.update(db.doc("events/" + s.slug), eventRow(row));
  }
  await b.commit(); if (s.applied && isAdmin()) await syncTickets(s.slug, (JSON.parse(snap.subs[s.slug]||"{}")).price, s.price); delete editImages[s.slug]; const wrote = !!s.applied; delete s.applied; return wrote;
}

// An organizer who chose "Evently sells the tickets" gets them on sale when an admin approves the event. Choosing something else later takes them off sale.
// Prices and amounts after that change on the Tickets page.
async function syncTickets(slug, was, now){
  const on = (now || {}).sell === "evently", before = (was || {}).sell === "evently"; if (on === before) return;
  const have = await docs(db.collection("ticket_types").where("event_slug", "==", slug)), b = db.batch();
  if (!on || have.length) have.forEach(t => { if (t.active !== on) b.update(db.doc("ticket_types/" + t.id), {active:on}); });
  else E.priceRows({price:now}, "tickets").forEach((r, i) => b.set(db.doc(`ticket_types/${slug}__${i}`), {event_slug:slug, name:r.name, details:"", price:+r.price, quantity:+r.qty, max_per_order:10, active:true, created_at:stamp()}));
  await b.commit();
}

/* ---------- Snapshot of what is already in Firebase ---------- */
function takeSnap(){
  const subs = {}; S.submissions.forEach(s => { subs[s.slug] = JSON.stringify(Object.assign(rowFromSub(s), {_poster:s.posterId||""})); });
  const edits = {}; S.submissions.forEach(s => { if (s.edit) edits[s.slug] = editKey(s); });
  const users = {}; S.users.forEach(u => { users[u.id] = JSON.stringify([u.name,u.city,u.interests,u.publicAttendance,u.role,u.suspended]); });
  const ov = {}; Object.entries(S.overrides).forEach(([k,o]) => ov[k] = JSON.stringify(o));
  snap = {session:S.session, saved:clone(uid?S.saved[uid]||[]:[]), attend:clone(uid?S.attend[uid]||{}:{}), follows:clone(uid?S.follows[uid]||[]:[]),
    prefs:JSON.stringify(uid?S.prefs[uid]||{}:{}), unread:new Set((uid?S.notifs[uid]||[]:[]).filter(n=>!n.read).map(n=>n.id)),
    subs, edits, users, ov, reports:new Map(S.reports.map(r=>[r.id,r.state])), audit:S.audit.length?S.audit[0].t:0};
}

/* ---------- Pull ---------- */
function mergeSubs(rows){
  const mine = rows.map(subFromRow), have = new Set(mine.map(s => s.slug));
  S.submissions = S.submissions.filter(s => !have.has(s.slug)).concat(mine);
  rows.filter(r => r.removed).forEach(r => S.overrides[r.slug] = {removed:true});
}
// Organizers' posters are small images kept in the database.
async function loadPosters(rows){
  const old = Date.now() - 3*E.DAY;
  await Promise.all(rows.filter(r => r.poster_path && !posters[r.slug] && ms(r.end_at || r.start_at) > old).map(async r => {
    try { const d = await db.doc("posters/" + r.slug).get(); if (d.exists) posters[r.slug] = URL.createObjectURL(await (await fetch(d.data().image)).blob()); } catch(e) {} }));
}
async function pullEvents(){
  const ev = db.collection("events").where("review", "==", "approved");
  const since = c => c.where("updated_at", ">", ASOF);
  const [changed, subs, deals, venues, stats] = await Promise.all([
    docs(since(ev.where("house", "==", true))), docs(ev.where("house", "==", false)),
    docs(since(db.collection("deals"))).catch(() => []), docs(since(db.collection("venues"))).catch(() => []), db.doc("stats/all").get()]);
  const newer = new Map(changed.map(r => [r.slug, r]));
  window.EVENTLY_SEED = window.EVENTLY_SEED.filter(e => e.verify === "demo" || (e.start && !newer.has(e.slug))).concat(changed.map(seedFromRow));
  S.submissions = []; S.overrides = {};
  changed.filter(r => r.removed).forEach(r => S.overrides[r.slug] = {removed:true});
  try { await withTimeout(loadPosters(subs), 3000); } catch(e) {}
  mergeSubs(subs);
  const dealIds = new Set(deals.map(d => d.id));
  window.EVENTLY_DEALS = (window.EVENTLY_DEALS||[]).filter(d => !dealIds.has(d.id)).concat(deals.map(d => ({id:d.id, slug:d.event_slug||"", kind:d.kind, title:d.title, desc:d.description,
    until:d.until ? toLocal(d.until.toDate()) : "", untilNote:d.until_note||undefined, source:d.source||undefined, verify:d.verify})));
  venues.forEach(v => { window.EVENTLY_VENUES[v.name] = {area:v.area, lat:v.lat, lng:v.lng}; });
  serverCounts = {}; Object.entries((stats.data()||{}).c||{}).forEach(([slug, c]) => serverCounts[slug] = {views:c.v||0, shares:c.s||0, going:c.g||0, interested:c.i||0, saves:c.f||0});
}
const newProfile = o => Object.assign({name:"New member", email:auth.currentUser.email, role:"member", city:"", interests:[], suspended:false, public_attendance:false,
  prefs:{}, saves:[], follows:[], seen:{}, created_at:stamp()}, o);
async function pullUser(){
  const ref = db.doc("profiles/" + uid);
  let me = await ref.get();
  // Google gives us the person's real name, which Evently never shows, so new members are asked for a party name.
  if (!me.exists) { await ref.set(newProfile({prefs:{needsPartyName:true}})); me = await ref.get(); }
  const p = Object.assign({id:uid}, me.data());
  if (p.suspended) { clearUser(uid); uid = null; await auth.signOut(); E.toast("This account is suspended. Contact Evently support."); return; }
  const prof = userFromProfile(p), admin = prof.role === "admin";
  S.users = [prof]; S.session = uid;
  S.prefs[uid] = p.prefs || {}; seen = p.seen || {};
  const [at, no, subs, edits] = await Promise.all([
    docs(db.collection("attendance").where("uid", "==", uid)),
    docs(ref.collection("notifications").orderBy("created_at", "desc").limit(80)),
    docs(admin ? db.collection("events").where("house", "==", false) : db.collection("events").where("submitted_by", "==", uid)),
    docs(admin ? db.collection("event_edits") : db.collection("event_edits").where("submitted_by", "==", uid)).catch(e => { console.warn("[Evently] edits:", e.message); return []; })]);
  try { await withTimeout(loadPosters(subs), 3000); } catch(e) {}
  mergeSubs(subs); await mergeEdits(edits);
  S.saved[uid] = p.saves || [];
  S.attend[uid] = {}; at.forEach(x => S.attend[uid][x.slug] = x.kind);
  // Places followed before signing in are added to the account.
  const guest = S.follows.guest || [];
  serverFollows = p.follows || [];
  S.follows[uid] = Array.from(new Set(serverFollows.concat(guest)));
  const local = (S.notifs[uid]||[]).filter(n => !String(n.id).startsWith("s"));
  S.notifs[uid] = no.map(notifFromRow).concat(local).sort((a,b) => b.t - a.t).slice(0, 80);
  mineAtLoad = {saved:new Set(S.saved[uid]), attend:Object.assign({}, S.attend[uid])};
  if (admin) {
    const [ps, rp] = await Promise.all([docs(db.collection("profiles").orderBy("created_at")).catch(() => null), docs(db.collection("reports").orderBy("created_at", "desc").limit(200)).catch(() => null)]);
    if (ps) S.users = ps.map(userFromProfile);
    if (rp) S.reports = rp.map(reportFromRow).concat(S.reports.filter(r => !String(r.id).startsWith("s") && !r.synced));
    addNewListings().catch(e => console.warn("[Evently] new listings:", e.message));
  }
  if (guest.length) { S.follows.guest = []; }
  E.invalidate(); await catchUp(admin).catch(e => console.warn("[Evently] updates:", e.message));
}
/* Events added to data.js need a database entry before people can save or rate them. The first admin visit after an update adds them. */
async function addNewListings(){
  const bundled = window.EVENTLY_SEED.filter(e => e.verify !== "demo" && e.start), key = bundled.map(e => e.slug).sort().join();
  if (S.listed === key) return;
  const missing = (await Promise.all(bundled.map(async e => (await db.doc("events/" + e.slug).get()).exists ? null : e))).filter(Boolean);
  for (let i = 0; i < missing.length; i += 200) { const b = db.batch(); missing.slice(i, i + 200).forEach(e => b.set(db.doc("events/" + e.slug), rowFromSeed(e))); await b.commit(); }
  S.listed = key; E.persist();
  await alertNew(missing.map(e => ({slug:e.slug, title:e.title, venue:e.venue, at:toISO(e.start)})));
}
function rowFromSeed(e){
  return {slug:e.slug, house:true, title:e.title, cat:e.cat, tags:e.tags||[], artists:e.artists||[], start_at:ts(toISO(e.start)), end_at:e.end?ts(toISO(e.end)):null, time_tbc:!!e.timeTBC,
    recurring:e.recurring?JSON.stringify(e.recurring):null, venue:e.venue, city:e.city||"Kampala", price:clone(e.price)||{}, organizer:e.organizer||"", description:e.desc||"", sources:clone(e.sources)||[],
    tickets:clone(e.tickets), tickets_note:e.ticketsNote||null, booking:e.booking||null, website:e.website||null, poster_path:window.EVENTLY_POSTERS&&EVENTLY_POSTERS.has(e.slug)?e.slug+".webp":null,
    verify:e.verify||"partial", status:e.status||"scheduled", status_note:e.statusNote||null, community:!!e.community, featured:!!e.featured, base_score:e.base||0, review:"approved", review_note:null,
    submitted_by:null, removed:false, added:e.added||"2026-11-26", contact:null, video_url:null, deal:null, created_at:stamp(), updated_at:ts(ASOF)};
}
/* What changed since this member's last visit: their events, places they follow, and decisions on events they submitted. */
const eventState = e => ({t:e.startD.getTime(), v:e.venue, s:e.status||""});
function seenNow(){
  const now = {ev:{}, sub:{}, fol:[]};
  [...new Set([...(S.saved[uid]||[]), ...Object.keys(S.attend[uid]||{})])].sort().forEach(slug => { const e = E.bySlug(slug); if (e && e.start) now.ev[slug] = eventState(e); });
  S.submissions.filter(s => s.owner === uid).forEach(s => now.sub[s.slug] = s.state + (s.edit ? "+" + s.edit.state : ""));
  now.fol = E.events().filter(e => (S.follows[uid]||[]).includes(e.venue) && E.isActive(e)).map(e => e.slug).sort();
  return now;
}
const sameSeen = (a, b) => { const flat = o => JSON.stringify([Object.keys(o.ev||{}).sort().map(k => [k, o.ev[k].t, o.ev[k].v, o.ev[k].s]), Object.entries(o.sub||{}).sort(), o.fol ? [...o.fol].sort() : null]); return flat(a) === flat(b); };
async function catchUp(admin){
  const news = [], p = E.prefs(uid), was = seen, now = seenNow();
  const say = (kind, text, link) => { if (!kind || p[kind] !== false) news.push({text:text.trim(), link}); };
  const when = e => `${E.fDate(e.startD)}, ${E.fTime(e.startD)}`;
  Object.entries(now.ev).forEach(([slug, cur]) => {
    const e = E.bySlug(slug), old = (was.ev||{})[slug];
    if (!old || !E.isActive(e) && e.status !== "cancelled" && e.status !== "postponed") return;
    const link = "#event-" + slug;
    if (cur.s === "cancelled" && old.s !== "cancelled") say("cancellations", `${e.title} has been cancelled. ${e.statusNote||""}`, link);
    else if (cur.s === "postponed" && old.s !== "postponed") say("changes", `${e.title} has been postponed. ${e.statusNote||""}`, link);
    else if (cur.t !== old.t || cur.v !== old.v) say("changes", `${e.title} has changed: now ${when(e)} at ${e.venue}.`, link);
  });
  const known = new Set([...(was.fol||[]), ...Object.keys((S.seenAt||{})[uid]||{})]);
  now.fol.map(E.bySlug).forEach(e => {
    if (was.fol && !known.has(e.slug) && e.owner !== uid) say("newMatches", `New at ${e.venue}: ${e.title}, ${when(e)}.`, "#event-" + e.slug); });
  S.submissions.filter(s => s.owner === uid).forEach(s => { const old = (was.sub||{})[s.slug], cur = now.sub[s.slug]; if (!old || old === cur || admin) return;
    if (old.startsWith("published")) {
      if (cur === "published" && old === "published+pending") say("", `Your changes to “${s.title}” were approved and are now live.`, "#event-" + s.slug);
      if (cur === "published+rejected") say("", `Your changes to “${s.title}” were not approved: ${s.edit.feedback}`, "#organizers");
      return; }
    if (s.state === "published") say("", `Your event “${s.title}” was approved and is now live.`, "#event-" + s.slug);
    if (s.state === "rejected") say("", `Your event “${s.title}” needs changes: ${s.feedback}`, "#organizers"); });
  if (!news.length && sameSeen(now, was)) return;
  const batch = db.batch(), me = db.doc("profiles/" + uid);
  news.slice(0, 30).forEach(n => { const ref = me.collection("notifications").doc(); batch.set(ref, {text:n.text, link:n.link, read:false, created_at:stamp()});
    S.notifs[uid].unshift({id:"s" + ref.id, t:Date.now(), text:n.text, link:n.link, read:false}); });
  batch.update(me, {seen:now}); await batch.commit(); seen = now;
  S.notifs[uid] = S.notifs[uid].slice(0, 80); E.updateBell();
}
function clearUser(id){
  [S.saved, S.attend, S.follows, S.notifs, S.prefs].forEach(o => delete o[id]);
  S.users = []; S.session = null;
  S.reports = S.reports.filter(r => !String(r.id).startsWith("s"));
}

/* ---------- Push ---------- */
// Shrinks an uploaded poster until it fits comfortably in a database entry.
async function posterData(s){
  const url = E.mediaURL(s.posterId); if (!url) return null;
  const img = new Image(); img.src = url; await img.decode();
  for (const [max, q] of [[900,.8],[800,.7],[700,.6],[600,.5],[480,.4]]) {
    const k = Math.min(1, max/Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    const d = c.toDataURL("image/jpeg", q); if (d.length < 300000) return d;
  }
  throw new Error("That poster is too large");
}
const eventRow = row => Object.assign({}, row, {start_at:ts(row.start_at), end_at:ts(row.end_at), price:clone(row.price), tickets:clone(row.tickets), deal:clone(row.deal), updated_at:stamp()});
// Removes what a member left behind. Totals go down with each entry.
async function wipeMember(id, saves){
  for (const a of await docs(db.collection("attendance").where("uid", "==", id))) { const b = db.batch(); b.delete(db.doc("attendance/" + a.id)); tally(b, a.slug, {[a.kind === "going" ? "g" : "i"]:-1}); await b.commit(); }
  const me = db.doc("profiles/" + id);
  for (const slug of saves) { const b = db.batch(); if (id === uid) b.update(me, {saves:F().FieldValue.arrayRemove(slug)}); tally(b, slug, {f:-1}); await b.commit(); }
  for (const r of await docs(db.collection("reviews").where("uid", "==", id))) await db.doc("reviews/" + r.id).delete();
  for (const n of await docs(me.collection("notifications"))) await me.collection("notifications").doc(n.id).delete();
  for (const e of await docs(db.collection("event_edits").where("submitted_by", "==", id))) await db.doc("event_edits/" + e.id).delete();
  await me.delete();
}
// Keeps the name and visibility shown on a member's public entries in step with their account.
async function refreshPublic(u, shown){
  for (const a of await docs(db.collection("attendance").where("uid", "==", u.id))) await db.doc("attendance/" + a.id).update({public:shown, name:shown ? u.name : ""});
}
async function pushAll(){
  const errs = [];
  const run = async (label, p) => { try { await (typeof p === "function" ? p() : p); return true; } catch(e){ errs.push(label + ": " + (e.message||e)); return false; } };
  const sendReports = async list => { for (const r of list) if (await run("report", db.collection("reports").add(reportRow(r)))) r.synced = true; };

  // Signing out
  if (snap.session && !S.session) { uid = null; await auth.signOut(); clearUser(snap.session); E.persist(); C.push.refresh(); return errs; }
  if (!uid) { await sendReports(S.reports.filter(r => !snap.reports.has(r.id) && !r.synced)); return errs; } // visitors can still send reports and contact messages

  const me = db.doc("profiles/" + uid), list = F().FieldValue;
  const sNow = new Set(S.saved[uid]||[]), sOld = new Set(snap.saved);
  const save = (slug, on) => { const b = db.batch(); b.update(me, {saves:on ? list.arrayUnion(slug) : list.arrayRemove(slug)}); tally(b, slug, {f:on ? 1 : -1}); return b.commit(); };
  for (const slug of sNow) if (!sOld.has(slug)) await run("save", save(slug, true));
  for (const slug of sOld) if (!sNow.has(slug)) await run("unsave", save(slug, false));

  // The profile goes before attendance, which carries the member's name and visibility.
  const meNow = S.users.find(u => u.id === uid), prefsNow = JSON.stringify(S.prefs[uid]||{}), wasAdmin = JSON.parse(snap.users[uid]||"[]")[4] === "admin";
  for (const u of S.users) {
    const key = JSON.stringify([u.name,u.city,u.interests,u.publicAttendance,u.role,u.suspended]), old = JSON.parse(snap.users[u.id]||"[]");
    if (snap.users[u.id] === key && !(u.id === uid && prefsNow !== snap.prefs)) continue;
    if (u.id === uid) {
      if (await run("profile", me.update({name:u.name, city:u.city||"", interests:u.interests||[], public_attendance:!!u.publicAttendance, prefs:clone(S.prefs[uid])||{}})) && (old[0] !== u.name || old[3] !== u.publicAttendance)) {
        await run("name on events", () => refreshPublic(u, !!u.publicAttendance));
        await run("name on reviews", async () => { for (const r of await docs(db.collection("reviews").where("uid", "==", uid))) await db.doc("reviews/" + r.id).update({name:u.name, went:(snap.attend[r.slug]) === "going"}); });
      }
    } else if (isAdmin()) {
      if (await run("user", db.doc("profiles/" + u.id).update({role:u.role==="admin"?"admin":"member", suspended:!!u.suspended})) && !!old[5] !== !!u.suspended) await run("hide member", async () => {
        await refreshPublic(u, !u.suspended && !!u.publicAttendance);
        for (const r of await docs(db.collection("reviews").where("uid", "==", u.id))) await db.doc("reviews/" + r.id).update({hidden:!!u.suspended}); });
    }
  }
  if (isAdmin()) for (const id of Object.keys(snap.users)) if (id !== uid && !S.users.some(u => u.id === id)) await run("delete user", async () => { const d = await db.doc("profiles/" + id).get(); await wipeMember(id, (d.data()||{}).saves||[]); });
  if (!meNow) return errs;

  const aNow = S.attend[uid]||{}, aOld = snap.attend, col = {going:"g", interested:"i"};
  for (const slug of new Set([...Object.keys(aNow), ...Object.keys(aOld)])) {
    const k = aNow[slug], o = aOld[slug]; if (k === o) continue;
    const b = db.batch(), ref = db.doc("attendance/" + mark(slug)), d = {}; if (o) d[col[o]] = -1; if (k) d[col[k]] = 1;
    if (k) b.set(ref, {slug, uid, kind:k, public:!!meNow.publicAttendance, name:meNow.publicAttendance ? meNow.name : "", created_at:stamp()}); else b.delete(ref);
    tally(b, slug, d); await run("attend", b.commit());
  }

  const fNow = S.follows[uid]||[];
  if (JSON.stringify([...fNow].sort()) !== JSON.stringify([...snap.follows].sort())) await run("follow", me.update({follows:fNow}));

  for (const n of (S.notifs[uid]||[]).filter(n => n.read && snap.unread.has(n.id) && String(n.id).startsWith("s"))) await run("notifications", me.collection("notifications").doc(n.id.slice(1)).update({read:true}));

  // Organizer submissions (and admin decisions on them)
  const subSlugs = new Set();
  for (const s of S.submissions) {
    subSlugs.add(s.slug);
    if (s.owner !== uid && !isAdmin()) continue;
    if (editKey(s) !== (snap.edits[s.slug]||"")) { let wrote = false; await run("event changes", async () => { wrote = await pushEdit(s); }); if (wrote) continue; }
    if (snap.subs[s.slug] === JSON.stringify(Object.assign(rowFromSub(s), {_poster:s.posterId||""}))) continue;
    await run(snap.subs[s.slug] ? "update event" : "submit", async () => {
      const b = db.batch(), ref = db.doc("events/" + s.slug), old = snap.subs[s.slug] ? JSON.parse(snap.subs[s.slug]) : null;
      if (s.posterId && s.posterId !== s._posterFor) { const image = await posterData(s); if (image) { b.set(db.doc("posters/" + s.slug), {image}); s.posterPath = "posters/" + s.slug; } }
      const row = rowFromSub(s);
      if (!old) b.set(ref, Object.assign(eventRow(row), {house:false, review:"pending", review_note:null, verify:"organizer", featured:false, removed:false, base_score:0, time_tbc:false,
        recurring:null, sources:[], tickets_note:null, added:E.ymd(new Date()), created_at:stamp()}));
      else {
        // Only an admin decides a review. Editing a rejected event sends it back to the queue.
        if (!isAdmin()) { const again = old.review === "rejected"; row.review = again ? "pending" : old.review; row.review_note = again ? null : old.review_note; }
        delete row.slug; delete row.submitted_by;
        // An approved event's organizer can only change its status directly. Everything else goes through event_edits.
        b.update(ref, !isAdmin() && old.review === "approved" ? {status:row.status, status_note:row.status_note, updated_at:stamp()} : eventRow(row));
      }
      await b.commit(); if (s.posterPath) s._posterFor = s.posterId;
      if (old && isAdmin() && row.review === "approved") await syncTickets(s.slug, old.review === "approved" ? old.price : null, row.price);
      if (old && isAdmin() && old.review !== "approved" && row.review === "approved") alertNew([{slug:s.slug, title:s.title, venue:s.venue, at:row.start_at}]).catch(e => console.warn("[Evently] new event alert:", e.message)); });
  }
  for (const slug of Object.keys(snap.subs)) if (!subSlugs.has(slug)) await run("withdraw", async () => { if (JSON.parse(snap.subs[slug]).poster_path) await db.doc("posters/" + slug).delete(); await db.doc("events/" + slug).delete(); });

  // Remembered so the next visit can tell what changed since.
  E.invalidate(); const now = seenNow();
  if (!sameSeen(now, seen) && await run("last seen", me.update({seen:now}))) seen = now;

  if (isAdmin()) {
    // Admin edits to listings, removals and featuring
    for (const [slug, o] of Object.entries(S.overrides)) {
      const key = JSON.stringify(o); if (snap.ov[slug] === key) continue;
      const f = o.fields || {}, up = {updated_at:stamp()};
      if (f.title) up.title = f.title; if (f.venue) up.venue = f.venue; if (f.desc) up.description = f.desc;
      if ("status" in f) up.status = f.status || "scheduled"; if ("statusNote" in f) up.status_note = f.statusNote || null;
      if (f.start) { up.start_at = ts(toISO(f.start)); up.end_at = f.end ? ts(toISO(f.end)) : null; }
      if (o.featured != null) up.featured = !!o.featured;
      up.removed = !!o.removed;
      await run("admin edit", db.doc("events/" + slug).update(up));
    }
    for (const slug of Object.keys(snap.ov)) if (!S.overrides[slug]) await run("admin restore", db.doc("events/" + slug).update({removed:false, updated_at:stamp()}));
    for (const r of S.reports) if (String(r.id).startsWith("s") && snap.reports.get(r.id) !== r.state) await run("report", db.doc("reports/" + r.id.slice(1)).update({resolved:r.state !== "open"}));
  }
  await sendReports(S.reports.filter(r => !String(r.id).startsWith("s") && !snap.reports.has(r.id) && !r.synced));
  if (isAdmin() || wasAdmin) for (const a of S.audit.filter(a => a.t > snap.audit).reverse()) await run("audit", db.collection("audit_log").add({actor:uid, action:a.action, target:String(a.target||""), created_at:stamp()}));
  return errs;
}
function reportRow(r){
  return {event_slug:r.slug||null, reason:r.reason||"Other", details:r.text||null, kind:r.type==="contact"?"contact":"report", contact:r.from||null, reporter:uid||null, resolved:false, created_at:stamp()};
}

C.sync = async function(){
  if (!C.on || !C.ready) return;
  if (syncing) { again = true; return; }
  syncing = true;
  try {
    const errs = await pushAll();
    if (errs.length) { console.warn("[Evently] Some changes didn't save:", errs); E.toast("Some changes couldn't be saved. Check your connection and try again."); }
    E.invalidate(); takeSnap();
  } finally { syncing = false; if (again) { again = false; C.sync(); } }
};

/* ---------- Counts shown on events ---------- */
C.countsFor = function(slug, local){
  const s = serverCounts[slug] || {going:0, interested:0, saves:0, views:0, shares:0};
  const savedNow = uid && (S.saved[uid]||[]).includes(slug) ? 1 : 0, savedThen = mineAtLoad.saved.has(slug) ? 1 : 0;
  const aNow = uid ? (S.attend[uid]||{})[slug] : null, aThen = mineAtLoad.attend[slug];
  const d = k => (aNow === k ? 1 : 0) - (aThen === k ? 1 : 0);
  const newViews = (S.views[slug]||[]).filter(v => v.t > loadTime).length, newShares = (S.shares[slug]||[]).filter(v => v.t > loadTime).length;
  return {saves:Math.max(0, +s.saves + savedNow - savedThen), interested:Math.max(0, +s.interested + d("interested")), going:Math.max(0, +s.going + d("going")),
    views:+s.views + newViews, shares:+s.shares + newShares, recent:local.recent};
};
C.attendees = async slug => { if (!C.on) return null; try { return (await docs(db.collection("attendance").where("slug", "==", slug).where("public", "==", true).limit(60)))
  .sort((a, b) => a.kind.localeCompare(b.kind) || ms(a.created_at) - ms(b.created_at)).map(a => ({name:a.name, kind:a.kind})); } catch(e) { return null; } };
C.reviews = async slug => { if (!C.on) return null; try { return (await docs(db.collection("reviews").where("slug", "==", slug).limit(100))).filter(r => !r.hidden)
  .map(r => ({id:r.id, name:r.name, stars:r.stars, body:r.body||"", t:ms(r.created_at), went:!!r.went, mine:r.uid === uid})).sort((a, b) => b.mine - a.mine || b.t - a.t); } catch(e) { return null; } };
C.saveReview = async (slug, stars, body) => { if (!C.on || !uid) return false;
  try { const ref = db.doc("reviews/" + mark(slug)), was = await ref.get(), going = await db.doc("attendance/" + mark(slug)).get();
    const row = {name:E.me().name, stars, body:String(body||"").slice(0, 600), went:going.exists && going.data().kind === "going"};
    await (was.exists ? ref.update(row) : ref.set(Object.assign({slug, uid, created_at:stamp()}, row))); return true; }
  catch(e) { E.toast(e.code === "permission-denied" ? "You can rate this event once it has started." : "Your rating was not saved. Check your connection and try again."); return false; } };
C.deleteReview = async id => { if (!C.on) return false; try { await db.doc("reviews/" + id).delete(); return true; } catch(e) { E.toast("That review was not removed. Try again."); return false; } };
C.bump = (slug, field) => { if (!C.on) return; const b = db.batch(); tally(b, slug, {[field === "shares" ? "s" : "v"]:1}); b.commit().catch(() => {}); };

/* ---------- Table bookings: deposits are taken by the "tableBooking" function, which alone can write bookings ---------- */
const TABLES_DOWN = "Table booking isn't available right now. Check your connection and try again.";
async function bookingCall(body){
  try {
    const head = {"Content-Type":"application/json"}; if (auth.currentUser) head.Authorization = "Bearer " + await auth.currentUser.getIdToken(); else if (body.action !== "options") return {error:"Sign in to book a table."};
    const j = await (await fetch(TABLES_URL, {method:"POST", headers:head, body:JSON.stringify(body)})).json(); return j.booking || j.options || j.error ? j : {error:TABLES_DOWN};
  } catch(e) { return {error:TABLES_DOWN}; }
}
const rows = async q => { try { return await docs(q); } catch(e) { console.warn("[Evently] tables:", e.message); return null; } };
const iso = b => Object.assign({}, b, {hold_until:b.hold_until.toDate().toISOString()});
const bookings = async (k, v) => { const l = await rows(db.collection("table_bookings").where(k, "==", v)); return l && l.filter(b => b.status !== "failed").sort((a, b) => ms(b.created_at) - ms(a.created_at)).map(iso); };
C.tables = {
  ready: TABLES_ON,
  options: async slug => { if (!TABLES_ON || !C.on) return null; const any = await rows(db.collection("event_tables").where("event_slug", "==", slug).where("active", "==", true).limit(1));
    return any && any.length ? (await bookingCall({action:"options", event:slug})).options || null : null; },
  start: o => bookingCall(Object.assign({action:"start"}, o)),
  check: id => bookingCall({action:"status", booking:id}),
  mine: () => TABLES_ON && C.on && uid ? bookings("user_id", uid) : null,
  forEvent: async slug => { const l = await rows(db.collection("event_tables").where("event_slug", "==", slug).where("active", "==", true)); return l && l.sort((a, b) => a.price - b.price); },
  bookings: slug => bookings("event_slug", slug),
  save: async (id, row) => { try { await (id ? db.doc("event_tables/" + id).update(row) : db.collection("event_tables").add(Object.assign({active:true, created_at:stamp()}, row))); return ""; } catch(e) { return e.message; } },
  admin: async (id, action) => (await bookingCall({action, booking:id})).error || ""
};

/* ---------- Tickets: sold by api/tickets.js, which alone can write orders and tickets ---------- */
const TICKETS_API = window.EVENTLY_TICKETS_API || "/api/tickets";
let ticketState = null;
const pretty = c => c.slice(0, 5) + "-" + c.slice(5);
async function ticketCall(body){
  try { const head = {"Content-Type":"application/json"}; if (auth.currentUser) head.Authorization = "Bearer " + await auth.currentUser.getIdToken();
    return await (await fetch(TICKETS_API, {method:"POST", headers:head, body:JSON.stringify(body)})).json(); }
  catch(e) { return {error:"We couldn't connect. Check your internet and try again."}; }
}
const orders = async (k, v) => { const l = await rows(db.collection("ticket_orders").where(k, "==", v)); return l && l.filter(o => o.status !== "failed").sort((a, b) => ms(b.created_at) - ms(a.created_at)).map(o => Object.assign({}, o, {codes:o.codes.map(pretty), hold_until:ms(o.hold_until)})); };
const tix = t => Object.assign({}, t, {used_at:ms(t.used_at)});
C.tickets = {
  pretty,
  // {on: payments are connected, live: everyone can buy, not only admins}
  status: async () => { if (ticketState) return ticketState; try { const r = await fetch(TICKETS_API); if (r.ok) return ticketState = await r.json(); } catch(e) {} return {on:false, live:false}; },
  options: async slug => { const s = await C.tickets.status(); if (!s.on || (!s.live && !isAdmin())) return null;
    const any = await rows(db.collection("ticket_types").where("event_slug", "==", slug).where("active", "==", true).limit(1)); return any && any.length ? ticketCall({action:"options", event:slug}) : null; },
  start: o => ticketCall(Object.assign({action:"start"}, o)),
  check: id => ticketCall({action:"status", order:id}),
  email: id => ticketCall({action:"email", order:id}),
  admin: (id, action) => ticketCall({action, order:id}),
  cancelEvent: slug => ticketCall({action:"cancel-event", event:slug}),
  checkIn: (event, code, how) => ticketCall({action:"checkin", event, code, how}),
  pdf: (o, n) => `${TICKETS_API}?order=${o.id}&key=${o.key}${n ? "&n=" + n : ""}`,
  mine: () => uid ? orders("user_id", uid) : null,
  orders: slug => orders("event_slug", slug),
  tickets: async slug => { const l = await rows(db.collection("tickets").where("event_slug", "==", slug)); return l && l.map(tix); },
  one: async code => { try { const d = await db.doc("tickets/" + code).get(); return d.exists ? tix(Object.assign({id:code}, d.data())) : null; } catch(e) { return null; } },
  forEvent: async slug => { const l = await rows(db.collection("ticket_types").where("event_slug", "==", slug)); return l && l.sort((a, b) => a.price - b.price); },
  save: async (id, row) => { try { await (id ? db.doc("ticket_types/" + id).update(row) : db.collection("ticket_types").add(Object.assign({active:true, created_at:stamp()}, row))); return ""; } catch(e) { return e.message; } }
};

/* ---------- Emails and app notifications ---------- */
const API = window.EVENTLY_API || "/api/messages";
const PUSH_KEY = "evently-push";
let apiState = null;
const sha = async s => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))).map(b => b.toString(16).padStart(2, "0")).join("");
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const pushSub = async () => { const r = await navigator.serviceWorker.getRegistration(); return r ? r.pushManager.getSubscription() : null; };
const saveSub = async sub => { const id = await sha(sub.endpoint), who = uid || "";
  await db.doc("push_subs/" + id).set({endpoint:sub.endpoint, p256dh:b64u(sub.getKey("p256dh")), auth:b64u(sub.getKey("auth")), uid:uid || null, created_at:stamp()});
  localStorage.setItem(PUSH_KEY, id + "|" + who); };
async function sendMessage(o){
  try { const r = await fetch(API, {method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer " + await auth.currentUser.getIdToken()}, body:JSON.stringify(o)}); return await r.json(); }
  catch(e) { return {error:"We couldn't connect. Check the list below before you try again."}; }
}
C.messages = {
  // {push: public key or "", email: true when the email service is connected}
  status: async () => { if (apiState) return apiState; try { const r = await fetch(API); if (r.ok) return apiState = await r.json(); } catch(e) {} return {push:"", email:false}; },
  send: sendMessage,
  list: async () => { try { return (await docs(db.collection("messages").orderBy("created_at", "desc").limit(50))).map(m => Object.assign(m, {t:ms(m.created_at)})); } catch(e) { return null; } },
  auto: async on => { const ref = db.doc("settings/messages"); if (on === undefined) { try { return ((await ref.get()).data() || {}).auto !== false; } catch(e) { return true; } } await ref.set({auto:on}); return on; }
};
// Tells people with notifications on about new events. The id is made from the events, so two admins can't send the same alert twice.
async function alertNew(list){
  const l = list.filter(e => new Date(e.at) > Date.now()); if (!l.length || !(await C.messages.status()).push) return;
  const one = l[0], more = l.length - 1, cut = (s, n) => s.length > n ? s.slice(0, n - 1).trim() + "…" : s;
  const r = await sendMessage({action:"send", kind:"push", auto:true, id:"new-" + (await sha(l.map(e => e.slug).sort().join())).slice(0, 40), link:more ? "#discover" : "#event-" + one.slug,
    title:more ? `${l.length} new events on Evently` : cut("New: " + one.title, 80),
    body:more ? cut(`${cut(one.title, 90)}, ${cut(l[1].title, 90)}${more > 1 ? ` and ${more - 1} more` : ""}`, 240) : cut(`${E.fDate(new Date(one.at))} at ${one.venue}`, 240)});
  if (r.error) console.warn("[Evently] new event alert:", r.error);
}
/* This device's notifications */
C.push = {
  supported: () => C.on && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window,
  isOn: async () => { try { return C.push.supported() && Notification.permission === "granted" && !!localStorage.getItem(PUSH_KEY) && !!(await pushSub()); } catch(e) { return false; } },
  // Returns "" when it worked, or what to tell the person.
  enable: async () => {
    if (!C.push.supported()) return "This browser doesn't support notifications.";
    const ask = Notification.requestPermission();   // straight from the tap, or iPhones refuse to ask
    const key = (await C.messages.status()).push;
    if (await ask !== "granted") return "Notifications are blocked. Allow them for Evently in your phone or browser settings, then try again.";
    if (!key) return "Notifications aren't available right now. Try again later.";
    try {
      const reg = await withTimeout(navigator.serviceWorker.ready, 10000); let sub = await reg.pushManager.getSubscription();
      if (sub && b64u(sub.options.applicationServerKey) !== key) { await sub.unsubscribe(); sub = null; }
      await saveSub(sub || await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:fromB64u(key)})); return "";
    } catch(e) { console.warn("[Evently] push:", e); return "Notifications didn't turn on. Check your connection and try again."; }
  },
  disable: async () => { try { const s = await pushSub(); if (s) { await db.doc("push_subs/" + await sha(s.endpoint)).delete().catch(() => {}); await s.unsubscribe(); } localStorage.removeItem(PUSH_KEY); return true; } catch(e) { return false; } },
  // Keeps the saved entry right after signing in or out, or when the browser changes the device's address.
  refresh: async () => { try { if (!await C.push.isOn()) return; const s = await pushSub(), was = localStorage.getItem(PUSH_KEY); if (was === await sha(s.endpoint) + "|" + (uid || "")) return; await saveSub(s); } catch(e) { console.warn("[Evently] push:", e.message); } }
};

/* ---------- Sign in, sign up, reset ---------- */
const pwOK = pw => pw.length >= 8 && /[a-z]/i.test(pw) && /\d/.test(pw);
const redirect = () => location.origin + location.pathname;
const friendly = e => ({
  "auth/invalid-credential":"That email and password don't match. Try again or reset your password.", "auth/wrong-password":"That email and password don't match. Try again or reset your password.",
  "auth/user-not-found":"That email and password don't match. Try again or reset your password.", "auth/email-already-in-use":"An account with that email already exists. Sign in instead.",
  "auth/too-many-requests":"Too many attempts. Wait a few minutes and try again.", "auth/invalid-email":"Enter a valid email address.",
  "auth/network-request-failed":"We couldn't connect. Check your connection and try again.", "auth/user-disabled":"This account is suspended. Contact Evently support."
})[e.code] || "That didn't work. Please try again.";
const attempt = async p => { try { return {value:await p}; } catch(e) { console.warn("[Evently]", e.code || e.message); return {error:e}; } };
// Email accounts are used only after the address is confirmed.
const usable = u => !!u && u.emailVerified;
C.authSubmit = async function(mode, m, email){
  const $ = s => m.querySelector(s), err = $("#aErr"), btn = $("button.btn-primary");
  const busy = on => { if (btn) { btn.disabled = on; btn.style.opacity = on ? .6 : 1; } };
  if (mode === "reset") {
    busy(true); const {error} = await attempt(auth.sendPasswordResetEmail(email, {url:redirect()})); busy(false);
    if (error && error.code !== "auth/user-not-found") { err.textContent = friendly(error); return; }
    E.modal(`<div class="modal-head"><h3>Check your email</h3><button class="icon-btn" data-close aria-label="Close">${E.I.x}</button></div><p class="small muted">If ${E.esc(email)} has an Evently account, we've sent a link to set a new password. Open it on this device.</p>`);
    return;
  }
  const pw = $("#aPw").value;
  if (mode === "login") {
    busy(true); signingUp = true;
    const {value, error} = await attempt(auth.signInWithEmailAndPassword(email, pw));
    if (error) { signingUp = false; busy(false); err.textContent = friendly(error); return; }
    if (!usable(value.user)) {
      const sent = await attempt(value.user.sendEmailVerification({url:redirect()})); await auth.signOut(); signingUp = false; busy(false);
      err.textContent = sent.error ? "Confirm your email first. Open the link we sent you." : "Confirm your email first. We've sent you a new link."; return;
    }
    signingUp = false; await afterSignIn(value.user); busy(false); if (!uid) return;
    E.closeModal(); E.toast("Welcome back, " + (E.me()||{}).name); R().afterAuth(); return;
  }
  if ($("#aHp") && $("#aHp").value) return;
  const name = $("#aName").value.trim(); if (name.length < 2) { err.textContent = "Enter a party name."; return; }
  if (!pwOK(pw)) { err.textContent = "Use at least 8 characters with a letter and a number."; return; }
  const interests = Array.from(m.querySelectorAll("[data-int][aria-pressed=true]")).map(b => b.dataset.int);
  busy(true); signingUp = true;
  const {value, error} = await attempt(auth.createUserWithEmailAndPassword(email, pw));
  if (error) { signingUp = false; busy(false); err.textContent = friendly(error); return; }
  const made = await attempt(db.doc("profiles/" + value.user.uid).set(newProfile({name:name.slice(0, 40), city:$("#aCity").value, interests, public_attendance:true})));
  const sent = await attempt(value.user.sendEmailVerification({url:redirect()}));
  await auth.signOut(); signingUp = false; busy(false);
  E.modal(`<div class="modal-head"><h3>Confirm your email</h3><button class="icon-btn" data-close aria-label="Close">${E.I.x}</button></div><p class="small muted">${sent.error ? `Your account was made, but the email to ${E.esc(email)} didn't go out. Sign in and we'll send it again.` : `We've sent a link to ${E.esc(email)}. Open it to finish creating your account, then sign in. If you can't see it, check your spam folder.`}</p>`);
};
async function afterSignIn(user){
  uid = user.uid;
  try { await pullUser(); } catch(e) { console.warn("[Evently]", e); }
  E.invalidate(); takeSnap(); snap.follows = serverFollows.slice(); E.persist(); if (R()) R().header();
  C.push.refresh();
  if (uid) C.sync(); // pushes follows saved before signing in
  setTimeout(partyNameModal, 600);
}
/* ---------- Google sign-in ---------- */
C.googleReady = () => C.on && /^https?:$/.test(location.protocol);
const google = () => { const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({prompt:"select_account"}); return p; };
C.googleSignIn = async function(){
  signingUp = true;
  const {value, error} = await attempt(auth.signInWithPopup(google())); signingUp = false;
  if (error) { if (!/popup-closed|cancelled-popup/.test(error.code)) E.toast(error.code === "auth/popup-blocked" ? "Your browser blocked the Google window. Allow pop-ups for Evently and try again." : "Google sign-in didn't work. Try again or use your email."); return; }
  await afterSignIn(value.user); if (!uid) return;
  E.closeModal(); if (!(S.prefs[uid]||{}).needsPartyName) E.toast("Welcome back, " + (E.me()||{}).name); R().afterAuth();
};

/* ---------- Deleting an account ---------- */
// Firebase asks for a fresh sign-in before it deletes a login. Returns an error message, or "" when the account is gone.
C.deleteAccount = async function(password){
  const u = auth.currentUser, withGoogle = u.providerData.some(p => p.providerId === "google.com");
  const {error} = await attempt(withGoogle ? u.reauthenticateWithPopup(google()) : u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, password)));
  if (error) return withGoogle ? "Confirm it's you in the Google window to delete your account." : friendly(error);
  const id = uid;
  try { await wipeMember(id, [...snap.saved]); uid = null; await u.delete(); } catch(e) { console.warn("[Evently]", e); return "Your account wasn't fully deleted. Try again, or contact us."; }
  clearUser(id); takeSnap(); E.persist(); return "";
};
C.needsPassword = () => !!auth.currentUser && !auth.currentUser.providerData.some(p => p.providerId === "google.com");
function partyNameModal(){
  const u = E.me(); if (!u || !(S.prefs[uid] || {}).needsPartyName || document.getElementById("pnF")) return;
  const m = E.modal(`<div class="modal-head"><h3>Choose your party name</h3></div>
    <form id="pnF" style="display:grid;gap:12px"><p class="small muted">This is the name other people see on events you go to and on your reviews. Use a nickname, not your real name.</p>
    <div class="field"><label for="pnN">Party name</label><input class="input" id="pnN" maxlength="40" autocomplete="nickname" placeholder="e.g. DJ Rolex"></div>
    <span class="err" id="pnE" role="alert"></span><button class="btn btn-primary">Save party name</button></form>`);
  m.querySelector("#pnN").focus();
  m.querySelector("#pnF").onsubmit = e => { e.preventDefault(); const n = m.querySelector("#pnN").value.trim();
    if (n.length < 2) { m.querySelector("#pnE").textContent = "Enter a party name."; return; }
    const me = E.me(); me.name = n; me.publicAttendance = true; delete S.prefs[uid].needsPartyName;
    E.persist(); E.closeModal(); if (R()) R().header(); E.toast("Welcome to Evently, " + n + "!"); };
}

/* ---------- Start ---------- */
/* The page opens with the saved events if connecting takes too long. Connecting carries on behind it, and is tried again after a failure. */
let session = null, connecting = null, opened = false, tries = 0, timer = null;
async function connect(){
  if (!session) {
    if (!firebase.apps.length) firebase.initializeApp(CONFIG);
    db = firebase.firestore(); auth = firebase.auth();
    if (window.EVENTLY_EMULATOR) { db.useEmulator("127.0.0.1", 8080); auth.useEmulator("http://127.0.0.1:9099", {disableWarnings:true}); }
    let first; session = new Promise(res => first = res);
    auth.onAuthStateChanged(u => {
      if (first) { first(u); first = null; return; }
      if (signingUp || !C.ready) return;
      if (usable(u) && u.uid !== uid) afterSignIn(u).then(() => R() && R().render());   // signed in from another tab
      if (!u && uid) { clearUser(uid); uid = null; takeSnap(); E.persist(); if (R()) { R().header(); R().render(); } }
    });
  }
  await pullEvents();
  await session;
  const user = auth.currentUser, local = S.session;
  C.on = true;
  if (local && (!usable(user) || user.uid !== local)) clearUser(local);   // left over from the time before Firebase
  uid = usable(user) ? user.uid : null;
  if (uid) await pullUser();
  loadTime = Date.now(); E.invalidate(); takeSnap(); if (uid) snap.follows = serverFollows.slice(); C.ready = true; E.persist(); C.push.refresh();
  if (uid) setTimeout(partyNameModal, 600);
}
const typing = () => [...document.querySelectorAll("#app input, #app textarea")].some(i => i.type === "checkbox" || i.type === "radio" ? i.checked !== i.defaultChecked : i.value !== i.defaultValue);
function start(){
  clearTimeout(timer);
  if (C.ready || connecting || navigator.onLine === false) return connecting;   // no connection: show the saved events at once
  return connecting = connect().then(() => {
    connecting = null;
    if (opened && R()) { R().header(); if (!typing()) R().render(); }   // the page was already showing saved events
    window.dispatchEvent(new Event("evently-connected"));
  }, e => {
    connecting = null; C.on = false;
    console.warn("[Evently] Working offline from bundled listings:", e && e.message || e);
    timer = setTimeout(start, Math.min(60000, 3000 * 2 ** tries++));
  });
}
C.init = async function(){
  if (!window.firebase || !firebase.firestore || !firebase.auth) return;
  window.addEventListener("online", () => { tries = 0; start(); });
  try { await withTimeout(Promise.resolve(start()), 12000); } catch(e) { console.warn("[Evently] Slow connection, still connecting"); }
  opened = true;
};
})();
