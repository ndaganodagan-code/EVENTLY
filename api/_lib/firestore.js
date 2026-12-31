// Small Firestore client. Every call uses the signed-in admin's own token, so firestore.rules decide what it may do
// and no Google service key has to be stored on the server.
const PROJECT = process.env.FIREBASE_PROJECT || "evently-uganda";
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const BASE = `${process.env.FIRESTORE_EMULATOR_HOST ? `http://${process.env.FIRESTORE_EMULATOR_HOST}` : "https://firestore.googleapis.com"}/v1/`;

const enc = v => v === null || v === undefined ? {nullValue:null} : typeof v === "string" ? {stringValue:v} : typeof v === "boolean" ? {booleanValue:v}
  : Number.isInteger(v) ? {integerValue:String(v)} : typeof v === "number" ? {doubleValue:v} : Array.isArray(v) ? {arrayValue:{values:v.map(enc)}} : {mapValue:{fields:encAll(v)}};
const encAll = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, enc(v)]));
const dec = v => "integerValue" in v ? +v.integerValue : "timestampValue" in v ? Date.parse(v.timestampValue) : "nullValue" in v ? null
  : "arrayValue" in v ? (v.arrayValue.values || []).map(dec) : "mapValue" in v ? decAll(v.mapValue.fields) : Object.values(v)[0];
const decAll = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, dec(v)]));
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
    // The ones that exist, by id.
    some: async (collection, ids) => { const out = new Map();
      for (let i = 0; i < ids.length; i += 200) (await call(ROOT + ":batchGet", {documents:ids.slice(i, i + 200).map(id => name(`${collection}/${id}`))})).forEach(x => { if (x.found) { const d = row(x.found); out.set(d.id, d); } });
      return out; }
  };
}
module.exports = {firestore};
