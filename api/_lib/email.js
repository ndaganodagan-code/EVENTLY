const crypto = require("crypto");
const SITE = "https://eventlyug.online";
const FROM = process.env.EMAIL_FROM || "Evently <hello@eventlyug.online>", REPLY = "eventlyuganda@gmail.com";
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
// The code in a member's unsubscribe link. It can't be guessed, and says nothing about who they are.
const optOutId = uid => crypto.createHmac("sha256", process.env.VAPID_PRIVATE_KEY || "").update("unsubscribe:" + uid).digest("hex");
const linkify = s => esc(s).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)]/g, u => `<a href="${u}" style="color:#c2410c">${u}</a>`);

function build(m, person){
  const stop = `${SITE}/api/unsubscribe?t=${optOutId(person.id)}`, link = m.link ? SITE + "/" + m.link : "";
  const paras = m.body.split(/\n\s*\n/).map(p => `<p style="margin:0 0 16px">${linkify(p.trim()).replace(/\n/g, "<br>")}</p>`).join("");
  return {from:FROM, to:[person.email], reply_to:REPLY, subject:m.title,
    headers:{"List-Unsubscribe":`<${stop}>`, "List-Unsubscribe-Post":"List-Unsubscribe=One-Click"},
    text:`${m.body}\n${link ? `\nSee it on Evently: ${link}\n` : ""}\n--\nYou get this because you have an Evently account.\nStop these emails: ${stop}\n`,
    html:`<!doctype html><html><body style="margin:0;background:#f6f3ef;padding:24px 12px;font:16px/1.55 Arial,Helvetica,sans-serif;color:#1c1a19"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden">
<div style="padding:22px 28px 0"><a href="${SITE}"><img src="${SITE}/logo-word-dark.png" alt="Evently" height="30" style="display:block;border:0"></a></div>
<div style="padding:22px 28px 12px"><h1 style="font-size:22px;line-height:1.3;margin:0 0 16px">${esc(m.title)}</h1>${paras}
${link ? `<p style="margin:24px 0"><a href="${esc(link)}" style="background:#ff6a1a;color:#111;text-decoration:none;font-weight:bold;padding:13px 22px;border-radius:999px;display:inline-block">See it on Evently</a></p>` : ""}</div>
<div style="padding:16px 28px 24px;border-top:1px solid #eee7e0;font-size:13px;color:#6b635c">You get this because you have an Evently account. <a href="${stop}" style="color:#6b635c">Stop these emails</a></div></div></body></html>`};
}
// Sends up to 100 at a time through Resend. Returns {sent, failed, error}.
async function sendEmails(id, m, people){
  let sent = 0, error = "";
  for (let i = 0; i < people.length; i += 100) {
    const part = people.slice(i, i + 100);
    try {
      const r = await fetch((process.env.RESEND_URL || "https://api.resend.com") + "/emails/batch", {method:"POST", signal:AbortSignal.timeout(30000),
        headers:{Authorization:"Bearer " + process.env.RESEND_API_KEY, "Content-Type":"application/json", "Idempotency-Key":`${id}-${i}`}, body:JSON.stringify(part.map(p => build(m, p)))});
      const j = await r.json().catch(() => ({}));
      if (r.ok) sent += part.length; else error = j.message || `Email service error ${r.status}`;
    } catch(e) { error = "The email service didn't answer."; }
    if (error) break;   // over the daily limit or not set up: the rest would fail the same way
  }
  return {sent, failed:people.length - sent, error};
}
module.exports = {build, sendEmails, optOutId, esc, SITE, FROM, REPLY};
