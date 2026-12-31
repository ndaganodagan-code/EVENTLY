// The email a buyer gets after paying, with one PDF per ticket so each can be passed on by itself.
const {ticketPDF} = require("./pdf"), {pretty, ugx} = require("./tickets"), {esc, SITE, FROM, REPLY} = require("./email");
const fmt = o => new Intl.DateTimeFormat("en-GB", Object.assign({timeZone:"Africa/Kampala"}, o));
const when = e => `${fmt({weekday:"long", day:"numeric", month:"long", year:"numeric"}).format(e.start_at)}, ${fmt({hour:"2-digit", minute:"2-digit"}).format(e.start_at)}${e.time_tbc ? " (time to be confirmed)" : ""}`;
const place = e => [e.venue, e.city && !String(e.venue).includes(e.city) ? e.city : ""].filter(Boolean).join(", ");
// n = 0 for every ticket in one file.
function ticketFiles(o, e, n = 0){
  const pick = o.codes.map((c, i) => [c, i + 1]).filter(x => !n || x[1] === n); if (!pick.length || !e) return null;
  return {name:`evently-${o.event_slug.slice(0, 50)}-ticket${n ? "-" + n : "s"}.pdf`, data:ticketPDF(pick.map(([c, i]) => ({title:e.title, when:when(e), venue:place(e), type:o.type_name, name:o.name, code:pretty(c), number:i, of:o.quantity, link:`${SITE}/#ticket-${c}`, test:o.test})))};
}
function build(o, e){
  const many = o.quantity > 1, pdf = `${SITE}/api/tickets?order=${o.id}&key=${o.key}`, line = `${o.quantity} x ${o.type_name}, ${ugx(o.amount)}`;
  const tip = many ? `There is one PDF per person. Each code lets one person in once, so send each guest their own.` : `The code lets one person in once, so don't share it.`;
  return {from:FROM, to:[o.email], reply_to:REPLY, subject:`${o.test ? "[Test] " : ""}Your ticket${many ? "s" : ""}: ${e.title}`.slice(0, 200),
    attachments:o.codes.map((_, i) => { const f = ticketFiles(o, e, i + 1); return {filename:f.name, content:f.data.toString("base64")}; }),
    text:`Hi ${o.name},\n\nYour payment arrived. Your ticket${many ? "s are" : " is"} attached.\n\n${e.title}\n${when(e)}\n${place(e)}\n${line}\n\nTicket code${many ? "s" : ""}: ${o.codes.map(pretty).join(", ")}\n\n${tip}\n\nOpen the PDF: ${pdf}\n${o.test ? "\nThis is a test. No money was taken and the ticket is not valid.\n" : ""}`,
    html:`<!doctype html><html><body style="margin:0;background:#f6f3ef;padding:24px 12px;font:16px/1.55 Arial,Helvetica,sans-serif;color:#1c1a19"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden">
<div style="padding:22px 28px 0"><a href="${SITE}"><img src="${SITE}/logo-word-dark.png" alt="Evently" height="30" style="display:block;border:0"></a></div>
<div style="padding:22px 28px 26px"><h1 style="font-size:22px;line-height:1.3;margin:0 0 14px">Your ticket${many ? "s are" : " is"} ready</h1><p style="margin:0 0 16px">Hi ${esc(o.name)}, your payment arrived. Your ticket${many ? "s are" : " is"} attached to this email.</p>
${o.test ? `<p style="margin:0 0 16px;color:#b91c1c"><b>This is a test. No money was taken and the ticket is not valid.</b></p>` : ""}<div style="border:1px solid #eee7e0;border-radius:12px;padding:16px 18px;margin:0 0 16px"><b style="font-size:18px">${esc(e.title)}</b><br>${esc(when(e))}<br>${esc(place(e))}<br>${esc(line)}<br><br>${o.codes.map((c, i) => `${many ? `Ticket ${i + 1}: ` : ""}<b style="font-size:18px;letter-spacing:1px">${pretty(c)}</b>`).join("<br>")}</div>
<p style="margin:0 0 20px">${tip}</p><p style="margin:0"><a href="${esc(pdf)}" style="background:#ff6a1a;color:#111;text-decoration:none;font-weight:bold;padding:13px 22px;border-radius:999px;display:inline-block">Open the PDF</a></p></div></div></body></html>`};
}
// Returns "" when it went out, or why not. The key stops the page and the webhook sending the same tickets twice.
async function sendTickets(o, e, round){
  if (!process.env.RESEND_API_KEY) return "Email isn't connected"; if (!e) return "The event is gone";
  try {
    const r = await fetch((process.env.RESEND_URL || "https://api.resend.com") + "/emails", {method:"POST", signal:AbortSignal.timeout(20000),
      headers:{Authorization:"Bearer " + process.env.RESEND_API_KEY, "Content-Type":"application/json", "Idempotency-Key":`tickets-${o.id}-${round}`}, body:JSON.stringify(build(o, e))});
    if (r.ok || r.status === 409) return ""; const j = await r.json().catch(() => ({})); return j.message || `Email service error ${r.status}`;
  } catch(x) { return "The email service didn't answer."; }
}
module.exports = {sendTickets, ticketFiles, build};
