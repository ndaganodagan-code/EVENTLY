// Run against the Firestore emulator: npx firebase-tools emulators:exec --only firestore "node --test api/_lib/tickets.test.js"
const test = require("node:test"), assert = require("node:assert/strict"), crypto = require("crypto");
if (!process.env.FIRESTORE_EMULATOR_HOST) throw new Error("Run this against the Firestore emulator only.");
Object.assign(process.env, {FIREBASE_PROJECT:"evently-uganda", RESEND_API_KEY:"test", TICKETS_LIVE:"1"});
const pay = require("./nylonpay"); let answer = {}, refusal = "", prompts = [];
Object.assign(pay, {ready:() => true, check:async id => answer[id] || {state:"pending"}, collect:async o => { prompts.push(o); return refusal; }});
const handler = require("../tickets"), {firestore} = require("./firestore"), root = firestore("owner");
const BASE = `http://${process.env.FIRESTORE_EMULATOR_HOST}`, HOUR = 3600e3;
const token = (uid, verified = true) => ["{\"alg\":\"none\"}", JSON.stringify({user_id:uid, sub:uid, email:uid + "@x.ug", email_verified:verified, aud:"evently-uganda", iss:"https://securetoken.google.com/evently-uganda", iat:Math.floor(Date.now()/1000), exp:Math.floor(Date.now()/1000) + 3600})].map(x => Buffer.from(x).toString("base64url")).join(".") + ".";
const run = req => new Promise(done => { const r = {code:200, setHeader(){}, status(c){ r.code = c; return r; }, json(b){ done({code:r.code, body:b}); }, send(b){ done({code:r.code, body:b}); }}; handler(req, r); });
const post = (who, body) => run({method:"POST", headers:who ? {authorization:"Bearer " + token(who)} : {}, body});
const real = globalThis.fetch; let mails = [], mailCode = 200;
globalThis.fetch = async (url, o) => { if (String(url).startsWith(BASE)) return real(url, o); mails.push({key:o.headers["Idempotency-Key"], m:JSON.parse(o.body)}); return new Response("{}", {status:mailCode}); };
const ask = o => Object.assign({action:"start", type:"t", quantity:2, name:"Nakato S", email:"n@x.ug", phone:"0772 123456"}, o);
const paid = (id, amount = 40000, o) => { answer[id] = Object.assign({state:"paid", amount, test:false, tid:"M1"}, o); return post("a", {action:"status", order:id}); };

test.beforeEach(async () => { answer = {}; refusal = ""; prompts = []; mails = []; mailCode = 200; process.env.TICKETS_LIVE = "1";
  await real(`${BASE}/emulator/v1/projects/evently-uganda/databases/(default)/documents`, {method:"DELETE"});
  for (const u of ["a", "b", "org", "adm", "bad"]) await root.create("profiles/" + u, {name:u, email:u + "@x.ug", role:u === "adm" ? "admin" : "member", suspended:u === "bad"});
  const e = {title:"Party", venue:"Hall", city:"Kampala", review:"approved", removed:false, status:"scheduled", recurring:null, start_at:new Date(Date.now() + 24*HOUR), end_at:null, submitted_by:"org"};
  await root.create("events/e", e); await root.create("events/other", Object.assign({}, e, {submitted_by:"b"}));
  await root.create("ticket_types/t", {event_slug:"e", name:"VIP", details:"", price:20000, quantity:3, max_per_order:3, active:true}); });

test("a payment makes one unique ticket per person, one email with a PDF each, once", async () => {
  const s = await post("a", ask()), id = s.body.order.id; assert.equal(s.code, 200); assert.deepEqual([prompts[0].amount, prompts[0].phone, prompts[0].reference], [40000, "256772123456", id]);
  assert.equal((await post("a", {action:"status", order:id})).body.order.status, "pending"); assert.equal((await root.all("tickets")).length, 0);
  answer[id] = {state:"paid", amount:40000, test:false}; await Promise.all([post("a", {action:"status", order:id}), post("", {event:"x", payload:{reference:id}})]);
  const t = await root.all("tickets"), o = (await post("a", {action:"status", order:id})).body.order;
  assert.equal(t.length, 2); assert.equal(new Set(t.map(x => x.id)).size, 2); assert.equal(o.status, "paid"); assert.equal((await root.get("ticket_stock/t")).sold, 2);
  assert.equal(new Set(mails.map(x => x.key)).size, 1); assert.equal(new Set(mails.map(x => JSON.stringify(x.m))).size, 1);   // Resend sends one key once
  const m = mails[0].m; assert.deepEqual(m.to, ["n@x.ug"]); assert.equal(m.attachments.length, 2); assert.notEqual(m.attachments[0].content, m.attachments[1].content); assert.ok(Buffer.from(m.attachments[0].content, "base64").toString("latin1").startsWith("%PDF"));
  const get = q => run({method:"GET", headers:{}, query:q}); assert.equal((await get({order:id, key:o.key})).body.toString("latin1").match(/\/Type\/Page\//g).length, 2); assert.equal((await get({order:id, key:"x"})).code, 404); assert.equal((await get({order:id})).code, 404);
  assert.equal((await real(`${BASE}/v1/projects/evently-uganda/databases/(default)/documents/profiles/a/notifications`, {headers:{Authorization:"Bearer owner"}}).then(r => r.json())).documents.length, 1);
});
test("two people can't buy the last tickets, and a double tap starts one payment", async () => {
  const r = await Promise.all([post("a", ask()), post("b", ask())]); assert.deepEqual(r.map(x => x.code).sort(), [200, 409]);
  await root.update("ticket_types/t", {quantity:50}); const d = await Promise.all([post("org", ask()), post("org", ask())]); assert.deepEqual(d.map(x => x.code).sort(), [200, 409]); assert.equal(prompts.length, 2);
});
test("bad orders are refused", async () => {
  for (const o of [{quantity:4}, {quantity:0}, {quantity:1.5}, {phone:"123"}, {email:"x"}, {email:"a@x.ug,b@x.ug"}, {name:""}, {type:"no"}, {type:"../x"}]) assert.equal((await post("a", ask(o))).code, 409, JSON.stringify(o));
  assert.equal((await post("", ask())).code, 401); assert.equal((await post("bad", ask())).code, 401); assert.equal((await run({method:"POST", headers:{authorization:"Bearer " + token("a", false)}, body:ask()})).code, 401);
  await root.update("events/e", {status:"cancelled"}); assert.equal((await post("a", ask())).code, 409); assert.equal(prompts.length, 0);
});
test("a refused payment gives the tickets back, and five in an hour is the limit", async () => {
  refusal = "no"; for (let i = 0; i < 5; i++) assert.match((await post("a", ask())).body.error, /couldn't be started/); assert.match((await post("a", ask())).body.error, /Too many/);
  assert.equal((await post("b", {action:"options", event:"e"})).body.options[0].left, 3);
});
test("the wrong amount, or paying after they sold out, is owed back without tickets", async () => {
  const x = (await post("a", ask())).body.order.id; assert.equal((await paid(x, 500)).body.order.status, "refund_due");
  const y = (await post("a", ask())).body.order.id; answer[y] = {state:"failed", why:"timeout"}; await post("a", {action:"status", order:y});
  const z = (await post("b", ask())).body.order.id; answer[z] = {state:"paid", amount:40000, test:false}; await post("b", {action:"status", order:z});
  assert.equal((await paid(y)).body.order.status, "refund_due"); assert.equal((await root.all("tickets")).length, 2);
});
test("test payments: admins only while not live, never tickets once live", async () => {
  const id = (await post("a", ask())).body.order.id; assert.equal((await paid(id, 40000, {test:true})).body.order.status, "failed"); assert.equal((await root.all("tickets")).length, 0);
  process.env.TICKETS_LIVE = ""; assert.equal((await post("a", ask())).code, 503); assert.deepEqual((await post("a", {action:"options", event:"e"})).body.options, []); assert.equal((await post("adm", {action:"options", event:"e"})).body.options.length, 1);
  const t = (await post("adm", ask())).body.order.id; answer[t] = {state:"paid", amount:40000, test:true}; const o = (await post("adm", {action:"status", order:t})).body.order; assert.equal(o.status, "paid"); assert.ok(o.test); assert.match(mails[0].m.subject, /^\[Test\]/);
});
test("at the door: a code works once, for its own event, checked by its organizer", async () => {
  const id = (await post("a", ask())).body.order.id, code = (await paid(id)).body.order.codes[0], door = (who, event, c, how) => post(who, {action:"checkin", event, code:c, how});
  assert.equal((await door("a", "e", code)).code, 403); assert.equal((await door("b", "e", code)).code, 403); assert.deepEqual((await door("b", "other", code)).body, {result:"wrong"});
  assert.equal((await door("org", "e", code, "look")).body.result, "ready");
  const r = await Promise.all([door("org", "e", code), door("adm", "e", code.toLowerCase().replace("-", " "))]); assert.deepEqual(r.map(x => x.body.result).sort(), ["ok", "used"]);
  assert.ok((await door("org", "e", code)).body.ticket.used_at > Date.now() - 60000); assert.equal((await door("org", "e", code, "undo")).body.result, "ready"); assert.equal((await door("org", "e", code)).body.result, "ok"); assert.equal((await door("org", "e", "AAAAAAAAAA")).body.result, "unknown");
});
test("cancelling voids the tickets and frees the places; a cancelled event does it for all", async () => {
  const id = (await post("a", ask())).body.order.id, o = (await paid(id)).body.order; assert.equal((await post("a", {action:"cancel", order:id})).code, 409); assert.equal((await post("b", {action:"status", order:id})).code, 404);
  assert.equal((await post("adm", {action:"cancel", order:id})).body.order.status, "refund_due"); assert.equal((await post("org", {action:"checkin", event:"e", code:o.codes[0]})).body.result, "void"); assert.equal((await run({method:"GET", query:{order:id, key:o.key}})).code, 404);
  assert.equal((await post("adm", {action:"refunded", order:id})).body.order.status, "refunded"); assert.equal((await post("b", {action:"options", event:"e"})).body.options[0].left, 3);
  const n = (await post("a", ask())).body.order.id; await paid(n); assert.equal((await post("adm", {action:"cancel-event", event:"e"})).code, 409); await root.update("events/e", {status:"cancelled"}); assert.equal((await post("adm", {action:"cancel-event", event:"e"})).body.cancelled, 1);
});
test("a failed email keeps the tickets, and can be sent again", async () => {
  mailCode = 429; const id = (await post("a", ask())).body.order.id, o = (await paid(id)).body.order; assert.equal(o.status, "paid"); assert.equal(o.email_state, "failed");
  assert.equal((await post("a", {action:"email", order:id})).code, 409); mailCode = 200; assert.equal((await post("a", {action:"email", order:id})).body.order.email_state, "sent");
});
test("rules: nobody writes orders or tickets, and only the buyer and organizer read them", async () => {
  const id = (await post("a", ask())).body.order.id; await paid(id); const db = u => firestore(u && token(u)), row = {event_slug:"e", name:"Regular", details:"", price:5000, quantity:10, max_per_order:5, active:true};
  for (const u of ["a", "org"]) { await assert.rejects(db(u).create("tickets/AAAAAAAAAA", {event_slug:"e", status:"valid"})); await assert.rejects(db(u).update("ticket_orders/" + id, {status:"paid"})); await assert.rejects(db(u).get("ticket_stock/t")); await assert.rejects(db(u).get("ticket_buyers/a")); }
  assert.equal((await db("a").all("tickets", "user_id", "a")).length, 2); assert.equal((await db("org").all("ticket_orders", "event_slug", "e")).length, 1); assert.equal((await db("adm").all("tickets", "event_slug", "e")).length, 2);
  await assert.rejects(db("b").all("tickets", "event_slug", "e")); await assert.rejects(db("b").all("tickets", "user_id", "a")); await assert.rejects(db("").all("tickets")); await assert.rejects(db("b").get("ticket_orders/" + id));
  await db("org").create("ticket_types/n", row); await db("org").update("ticket_types/n", {active:false}); await assert.rejects(db("a").create("ticket_types/z", row)); await assert.rejects(db("org").create("ticket_types/z", Object.assign({}, row, {price:100}))); await assert.rejects(db("org").update("ticket_types/n", {event_slug:"other"}));
});
