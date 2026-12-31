// Web Push without a library: message encryption (RFC 8291, aes128gcm) and the sender's signature (VAPID, RFC 8292).
const crypto = require("crypto");
const b64 = b => Buffer.from(b).toString("base64url"), un = s => Buffer.from(s, "base64url");
const hkdf = (salt, key, info, n) => Buffer.from(crypto.hkdfSync("sha256", key, salt, info, n));

// "test" fixes the random parts so the result can be checked against the example in RFC 8291.
function encrypt(text, p256dh, auth, test = {}){
  const us = crypto.createECDH("prime256v1"), them = un(p256dh);
  if (test.key) us.setPrivateKey(un(test.key)); else us.generateKeys();
  const pub = us.getPublicKey(), salt = test.salt ? un(test.salt) : crypto.randomBytes(16);
  const ikm = hkdf(un(auth), us.computeSecret(them), Buffer.concat([Buffer.from("WebPush: info\0"), them, pub]), 32);
  const c = crypto.createCipheriv("aes-128-gcm", hkdf(salt, ikm, "Content-Encoding: aes128gcm\0", 16), hkdf(salt, ikm, "Content-Encoding: nonce\0", 12));
  const size = Buffer.alloc(5); size.writeUInt32BE(4096); size[4] = pub.length;
  return Buffer.concat([salt, size, pub, c.update(Buffer.concat([Buffer.from(text), Buffer.from([2])])), c.final(), c.getAuthTag()]);
}
function vapid(endpoint, keys, subject){
  const pub = un(keys.publicKey), jwk = {kty:"EC", crv:"P-256", x:b64(pub.subarray(1, 33)), y:b64(pub.subarray(33)), d:keys.privateKey};
  const body = [{typ:"JWT", alg:"ES256"}, {aud:new URL(endpoint).origin, exp:Math.floor(Date.now()/1000) + 12*3600, sub:subject}].map(o => b64(JSON.stringify(o))).join(".");
  return `vapid t=${body}.${b64(crypto.sign("sha256", Buffer.from(body), {key:crypto.createPrivateKey({key:jwk, format:"jwk"}), dsaEncoding:"ieee-p1363"}))}, k=${keys.publicKey}`;
}
// Only the browsers' own push services, so a made-up address can't point the server somewhere else. Keep in step with firestore.rules.
const HOSTS = /^https:\/\/(fcm\.googleapis\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|([a-z0-9-]+\.)*notify\.windows\.com)\//;
// Returns "sent", "gone" (the person turned notifications off or removed the app) or "failed".
async function push(sub, payload, keys, subject){
  if (!HOSTS.test(sub.endpoint)) return "gone";
  try {
    const r = await fetch(sub.endpoint, {method:"POST", redirect:"error", signal:AbortSignal.timeout(10000), body:encrypt(JSON.stringify(payload), sub.p256dh, sub.auth),
      headers:{"Content-Encoding":"aes128gcm", "Content-Type":"application/octet-stream", TTL:"86400", Urgency:"normal", Authorization:vapid(sub.endpoint, keys, subject)}});
    if (!r.ok && r.status !== 404 && r.status !== 410) console.warn("push", r.status, (await r.text()).slice(0, 200));
    return r.ok ? "sent" : r.status === 404 || r.status === 410 ? "gone" : "failed";
  } catch(e) { console.warn("push", e.message); return "failed"; }
}
module.exports = {encrypt, vapid, push, HOSTS};
