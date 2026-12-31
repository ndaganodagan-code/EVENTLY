// Run against the Firestore emulator: npx firebase-tools emulators:exec --only firestore "node --test api/_lib/messages.test.js"
const test = require("node:test"), assert = require("node:assert/strict"), crypto = require("crypto"), http = require("http");
if (!process.env.FIRESTORE_EMULATOR_HOST) throw new Error("Run this against the Firestore emulator only.");
const pair = crypto.createECDH("prime256v1"); pair.generateKeys();
Object.assign(process.env, {FIREBASE_PROJECT:"evently-uganda", VAPID_PUBLIC_KEY:pair.getPublicKey("base64url"), VAPID_PRIVATE_KEY:pair.getPrivateKey("base64url"), RESEND_API_KEY:"test"});
const {encrypt} = require("./webpush"), {optOutId} = require("./email"), handler = require("../messages"), unsubscribe = require("../unsubscribe");
const BASE = `http://${process.env.FIRESTORE_EMULATOR_HOST}`, DOCS = "/v1/projects/evently-uganda/databases/(default)/documents";
const {firestore} = require("./firestore"), root = firestore("owner"); // the emulator lets "owner" past the rules

const token = (uid, verified = true) => ["{\"alg\":\"none\"}", JSON.stringify({user_id:uid, sub:uid, email:uid + "@x.ug", email_verified:verified, aud:"evently-uganda", iss:"https://securetoken.google.com/evently-uganda", iat:Math.floor(Date.now()/1000), exp:Math.floor(Date.now()/1000) + 3600})].map(x => Buffer.from(x).toString("base64url")).join(".") + ".";
const run = (h, req) => new Promise(done => { const r = {code:200, setHeader(){}, status(c){ r.code = c; return r; }, json(b){ done({code:r.code, body:b}); }, send(b){ done({code:r.code, body:b}); }}; h(req, r); });
const post = (who, body) => run(handler, {method:"POST", headers:{authorization:"Bearer " + (who ? token(who) : "x.y.z")}, body});
const device = n => { const k = crypto.createECDH("prime256v1"); k.generateKeys(); return {endpoint:"https://fcm.googleapis.com/fcm/send/" + n, p256dh:k.getPublicKey("base64url"), auth:crypto.randomBytes(16).toString("base64url")}; };
const id = d => crypto.createHash("sha256").update(d.endpoint).digest("hex");

const real = globalThis.fetch; let out = [];
globalThis.fetch = async (url, o) => { url = String(url); if (url.startsWith(BASE)) return real(url, o); out.push({url, o});
  if (url.includes("resend")) return new Response(JSON.stringify({data:[]}), {status:200}); return new Response("", {status:url.endsWith("gone") ? 410 : 201}); };
const person = o => Object.assign({email:"a@x.ug", name:"A", role:"member", city:"Kampala", suspended:false, prefs:{}, seen:{fol:[]}}, o);

test.beforeEach(async () => { out = []; await real(`${BASE}/emulator/v1/projects/evently-uganda/databases/(default)/documents`, {method:"DELETE"});
  await root.create("profiles/adm", person({role:"admin", email:"adm@x.ug", city:"Jinja"}));
  await root.create("profiles/a", person({})); await root.create("profiles/off", person({email:"off@x.ug", prefs:{email:false, newMatches:false}}));
  await root.create("profiles/bad", person({email:"bad@x.ug", suspended:true})); await root.create("profiles/new", person({email:"new@x.ug", seen:{}})); });

test("encryption matches the example in RFC 8291", () => {
  assert.equal(encrypt("When I grow up, I want to be a watermelon", "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4", "BTBZMqHH6r4Tts7J_aSIgg", {key:"yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw", salt:"DGv6ra1nlYgDCS1FRnbzlw"}).toString("base64url"),
    "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN");
});
test("only an admin can send", async () => {
  const m = {action:"send", kind:"email", id:"12345678", title:"Hi", body:"There"};
  assert.equal((await post("a", m)).code, 403); assert.equal((await post("nobody", m)).code, 403); assert.equal((await post("", m)).code, 401); assert.equal((await post("bad", m)).code, 403); assert.equal(out.length, 0);
});
test("emails skip people who opted out, were suspended or never confirmed, and go once", async () => {
  const m = {action:"send", kind:"email", id:"12345678", title:"Hi", body:"One <b>\n\nTwo https://x.ug/a?b=1&c=2.", link:"#event-x"};
  assert.equal((await post("adm", {action:"count", kind:"email"})).body.count, 2);
  assert.equal((await post("adm", {action:"count", kind:"email", audience:"city:Jinja"})).body.count, 1);
  assert.equal((await post("adm", {action:"count", kind:"email", audience:"user:a"})).body.count, 1);
  assert.deepEqual((await post("adm", m)).body, {sent:2, failed:0, error:""});
  const mails = JSON.parse(out[0].o.body); assert.deepEqual(mails.map(x => x.to[0]).sort(), ["a@x.ug", "adm@x.ug"]); assert.ok(mails[0].html.includes("One &lt;b&gt;") && mails[0].html.includes('href="https://x.ug/a?b=1&amp;c=2"'));
  assert.equal((await post("adm", m)).code, 409); assert.equal(out.length, 1);
  assert.equal((await root.get("messages/12345678")).sent, 2);
});
test("the unsubscribe link works once pressed, and turning email on again beats it", async () => {
  const t = optOutId("a"), count = async () => (await post("adm", {action:"count", kind:"email"})).body.count;
  assert.equal((await run(unsubscribe, {method:"GET", query:{t}})).code, 200); assert.equal(await count(), 2);
  assert.equal((await run(unsubscribe, {method:"POST", query:{t}})).code, 200); assert.equal(await count(), 1);
  await root.update("profiles/a", {prefs:{emailSince:Date.now() + 1000}}); assert.equal(await count(), 2);
  assert.equal((await run(unsubscribe, {method:"POST", query:{t}})).code, 200);
});
test("notifications reach devices, drop dead ones, and new event alerts can be off", async () => {
  const good = device("good"), gone = device("gone"), off = device("off"); await root.create("push_subs/" + id(good), good); await root.create("push_subs/" + id(gone), gone); await root.create("push_subs/" + id(off), Object.assign({uid:"off"}, off));
  const m = {action:"send", kind:"push", id:"new-12345", title:"Hi", body:"There", auto:true};
  assert.deepEqual((await post("adm", m)).body, {sent:1, failed:0, error:""}); assert.equal(await root.get("push_subs/" + id(gone)), null);
  assert.match(out[0].o.headers.Authorization, /^vapid t=.+, k=/); assert.deepEqual((await post("adm", m)).body, {skipped:true});
  await root.create("settings/messages", {auto:false}); assert.deepEqual((await post("adm", Object.assign({}, m, {id:"new-67890"}))).body, {skipped:true});
  assert.equal((await post("adm", {action:"send", kind:"push", id:"manual-1", title:"Hi", body:"There"})).body.sent, 2);
});
test("rules: a device can only save itself, and nobody else can read the lists", async () => {
  const d = device("mine"), save = (db, path, data) => db.create(path, data), guest = firestore(), a = firestore(token("a"));
  await save(guest, "push_subs/" + id(d), Object.assign({uid:null}, d)); await guest.remove(["push_subs/" + id(d)]); await save(a, "push_subs/" + id(d), Object.assign({uid:"a"}, d));
  const e = device("other"); await assert.rejects(save(guest, "push_subs/" + id(d).replace(/^./, "z"), Object.assign({uid:null}, e))); await assert.rejects(save(guest, "push_subs/" + id(e), Object.assign({uid:"adm"}, e)));
  const evil = Object.assign(device("x"), {endpoint:"https://evil.ug/fcm.googleapis.com/"}); await assert.rejects(save(guest, "push_subs/" + id(evil), Object.assign({uid:null}, evil)));
  for (const c of ["push_subs", "email_optouts", "messages"]) { await assert.rejects(a.all(c)); await assert.rejects(guest.all(c)); }
  await assert.rejects(save(a, "messages/abcdefgh", {by:"a"})); await assert.rejects(save(a, "settings/messages", {auto:false})); await assert.rejects(save(a, "email_optouts/short", {}));
});
