// The "Stop these emails" link. Opening it only asks, because mail apps open links to check them. The button, or the mail app's own unsubscribe button, does it.
const {firestore} = require("./_lib/firestore");
const page = (title, body) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${title} | Evently</title>
<body style="margin:0;background:#f6f3ef;color:#1c1a19;font:17px/1.55 Arial,sans-serif;display:grid;place-items:center;min-height:100vh"><main style="max-width:420px;padding:28px"><img src="/logo-word-dark.png" alt="Evently" height="32"><h1 style="font-size:25px">${title}</h1>${body}</main></body></html>`;
module.exports = async (req, res) => {
  const t = String((req.query || {}).t || ""), send = (code, a, b) => { res.setHeader("Content-Type", "text/html; charset=utf-8"); res.setHeader("Cache-Control", "no-store"); res.status(code).send(page(a, b)); };
  if (!/^[0-9a-f]{64}$/.test(t)) return send(400, "This link doesn't work", "<p>Copy the whole link from the email, or turn emails off in your Evently account.</p>");
  if (req.method !== "POST") return send(200, "Stop emails from Evently?", `<p>You'll still get emails you ask for, such as a password reset.</p><form method="post"><button style="border:0;border-radius:999px;background:#ff6a1a;font:bold 16px Arial;padding:13px 22px;cursor:pointer">Stop these emails</button></form>`);
  try { await firestore().touch("email_optouts/" + t); send(200, "Done", `<p>You won't get these emails any more. To get them again, open <a href="/#account">your account</a>, turn email off and save, then turn it on and save.</p>`); }
  catch(e) { console.error(e); send(500, "That didn't work", "<p>Please try again in a minute.</p>"); }
};
