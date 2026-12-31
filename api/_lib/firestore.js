// Small Firestore client. firestore(token) uses the signed-in person's own token, so firestore.rules decide what it may do.
// server() uses the FIREBASE_SERVICE_ACCOUNT key and skips the rules. Only api/tickets.js needs it, because a payment is confirmed with nobody signed in.
const crypto = require("crypto");
const PROJECT = process.env.FIREBASE_PROJECT || "evently-uganda";
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const BASE = `${process.env.FIRESTORE_EMULATOR_HOST ? `http://${process.env.FIRESTORE_EMULATOR_HOST}` : "https://firestore.googleapis.com"}/v1/`;

const enc = v => v === null || v === undefined ? {nullValue:null} : v instanceof Date ? {timestampValue:v.toISOString()} : typeof v === "string" ? {stringValue:v} : typeof v === "boolean" ? {booleanValue:v}
  : Number.isInteger(v) ? {integerValue:String(v)} : typeof v === "number" ? {doubleValue:v} : Array.isArray(v) ? {arrayValue:{values:v.map(enc)}} : {mapValue:{fields:encAll(v)}};
const encAll = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, enc(v)]));
const dec = v => "integerValue" in v ? +v.integerValue : "timestampValue" in v ? Date.parse(v.timestampValue) : "nullValue" in v ? null
  : "arrayValue" in v ? (v.arrayValue.values || []).map(dec) : "mapValue" in v ? decAll(v.mapValue.fields) : Object.values(v)[0];
const decAll = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, dec(v)]));
const b64 = o => Buffer.from(JSON.stringify(o)).toString("base64url");
const row = d => Object.assign({id:d.name.split("/").pop()}, decAll(d.fields));

function firestore(token){
  async function call(path, body, method){
    const r = await fetch(BASE + path, {method:method || (body ? "POST" : "GET"), headers:Object.assign({"Content-Type":"application/json"}, token ? {Authorization:"Bearer " + token} : {}), body:body && JSON.stringify(body)});
    const j = await r.json().catch(() => null);
    if (!r.ok) { const e = (Array.isArray(j) ? j[0] : j || {}).error || {}; throw Object.assign(new Error(e.message || "Firestore error"), {code:e.status || r.status}); }
    return j;
  }
  const commit = writes => call(ROOT + ":commit", {writes});
  const name = path => `${ROOT}/${path}`;
  const stamp = [{fieldPath:"created_at", setToServerValue:"REQUEST_TIME"}];
  return {
    get: async path => { try { return row(await call(name(path))); } catch(e) { if (e.code === "NOT_FOUND") return null; throw e; } },
    // Fails when the document is already there, which is what stops a message going out twice.
    create: (path, data) => commit([{update:{name:name(path), fields:encAll(data)}, updateTransforms:stamp, currentDocument:{exists:false}}]),
    touch: path => commit([{update:{name:name(path), fields:{}}, updateTransforms:stamp}]),
    update: (path, data) => commit([{update:{name:name(path), fields:encAll(data)}, updateMask:{fieldPaths:Object.keys(data)}, currentDocument:{exists:true}}]),
    remove: paths => commit(paths.map(p => ({delete:name(p)}))),
    all: async (collection, field, value) => (await call(ROOT + ":runQuery", {structuredQuery:Object.assign({from:[{collectionId:collection}]},
      field ? {where:{fieldFilter:{field:{fieldPath:field}, op:"EQUAL", value:enc(value)}}} : {})})).filter(x => x.document).map(x => row(x.document)),
    // Reads first, then writes, all or nothing. Runs again when someone else changed the same documents.
    transaction: async fn => { for (let n = 0; ; n++) {
      const {transaction} = await call(ROOT + ":beginTransaction", {options:{readWrite:{}}}), writes = [];
      const set = (path, data, exists) => writes.push(Object.assign({update:{name:name(path), fields:encAll(data)}}, exists === undefined ? {} : {currentDocument:{exists}}));
      const tx = {get: async (...paths) => { const got = new Map((await call(ROOT + ":batchGet", {documents:paths.map(name), transaction})).filter(x => x.found).map(x => [x.found.name, row(x.found)])); return paths.map(p => got.get(name(p)) || null); },
        set, create: (path, data) => set(path, data, false), update: (path, data) => { set(path, data, true); writes[writes.length - 1].updateMask = {fieldPaths:Object.keys(data)}; }};
      let out; try { out = await fn(tx); } catch(e) { await call(ROOT + ":rollback", {transaction}).catch(() => {}); throw e; }
      try { await call(ROOT + ":commit", {writes, transaction}); return out; }
      catch(e) { if (e.code !== "ABORTED" || n > 5) throw e; await new Promise(r => setTimeout(r, 50 * 2 ** n * (1 + Math.random()))); } } },
    // The ones that exist, by id.
    some: async (collection, ids) => { const out = new Map();
      for (let i = 0; i < ids.length; i += 200) (await call(ROOT + ":batchGet", {documents:ids.slice(i, i + 200).map(id => name(`${collection}/${id}`))})).forEach(x => { if (x.found) { const d = row(x.found); out.set(d.id, d); } });
      return out; }
  };
}
let pass = null;
const account = () => { try { const a = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || ""); return a.client_email && a.private_key && a.project_id === PROJECT ? a : null; } catch(e) { return null; } };
const serverReady = () => !!process.env.FIRESTORE_EMULATOR_HOST || !!account();
async function server(){
  if (process.env.FIRESTORE_EMULATOR_HOST) return firestore("owner");
  if (!pass || pass.until < Date.now()) {
    const a = account(), now = Math.floor(Date.now()/1000); if (!a) throw new Error("FIREBASE_SERVICE_ACCOUNT is missing or belongs to another project");
    const body = b64({alg:"RS256", typ:"JWT"}) + "." + b64({iss:a.client_email, scope:"https://www.googleapis.com/auth/datastore", aud:"https://oauth2.googleapis.com/token", iat:now, exp:now + 3600});
    const r = await fetch("https://oauth2.googleapis.com/token", {method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, signal:AbortSignal.timeout(10000),
      body:new URLSearchParams({grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer", assertion:`${body}.${crypto.sign("sha256", Buffer.from(body), a.private_key).toString("base64url")}`})});
    const j = await r.json(); if (!r.ok) throw new Error("Google refused the service account: " + (j.error_description || j.error || r.status));
    pass = {token:j.access_token, until:Date.now() + (j.expires_in - 300)*1000};
  }
  return firestore(pass.token);
}
module.exports = {firestore, server, serverReady};
