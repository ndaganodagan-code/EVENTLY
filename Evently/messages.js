/* Emails and notifications: the admin page that sends them, and the offer to turn notifications on in the app.
   Sending happens in api/messages.js on Vercel. */
(function(){
"use strict";
const E = window.EV, R = window.EVROUTES, {$, I, S, esc} = E;
const M = () => window.EVCLOUD.messages, P = () => window.EVCLOUD.push;
const newId = () => "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
const blank = () => ({id:newId(), title:"", body:"", link:"", audience:"all"});
const drafts = {email:blank(), push:blank()};
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/* ---------- Admin ---------- */
R.admMessages = async function(body){
  if (!E.cloud()) { body.innerHTML = navigator.onLine === false ? E.empty("You're offline", "This page opens by itself when your internet is back.") : E.empty("Still connecting", "Your internet seems slow. This page opens by itself once it connects.", `<button class="btn btn-ghost" onclick="location.reload()">Try again</button>`); return; }
  body.innerHTML = `<p class="muted">Loading…</p>`;
  const [st, auto, sent] = await Promise.all([M().status(), M().auto(), M().list()]);
  if (R.adminTab !== "messages" || !body.isConnected) return;
  const events = E.events().filter(E.isActive).sort((a, b) => a.startD - b.startD);
  const cities = [...new Set(S.users.map(u => u.city).filter(Boolean))].sort();
  const form = (kind, title, hint, ready, off) => { const d = drafts[kind], mail = kind === "email"; return `<form class="panel" data-msg="${kind}"><h3>${title}</h3><p class="small muted">${hint}</p>${ready ? "" : `<p class="notice">${I.info}<span>${off}</span></p>`}
    ${mail ? `<div class="field"><label for="mTo">Send to</label><select class="input" id="mTo" data-f="audience"><option value="all">Everyone with an account</option>${cities.map(c => `<option value="city:${esc(c)}">People in ${esc(c)}</option>`).join("")}${S.users.filter(u => !u.suspended && u.email).map(u => `<option value="user:${esc(u.id)}">Only ${esc(u.name)} (${esc(u.email)})</option>`).join("")}</select></div>` : ""}
    <div class="field"><label for="${kind}Ev">About an event <span class="muted">(optional)</span></label><select class="input" id="${kind}Ev" data-f="link"><option value="">No event</option>${events.map(e => `<option value="#event-${esc(e.slug)}">${esc(E.fDate(e.startD))}: ${esc(e.title)}</option>`).join("")}</select><span class="tiny muted">${mail ? "Adds a button that opens the event." : "Tapping the notification opens the event."}</span></div>
    <div class="field"><label for="${kind}T">${mail ? "Subject" : "Title"}</label><input class="input" id="${kind}T" data-f="title" maxlength="${mail ? 150 : 80}" required></div>
    <div class="field"><label for="${kind}B">Message</label><textarea class="input" id="${kind}B" data-f="body" maxlength="${mail ? 10000 : 240}" style="min-height:${mail ? 200 : 80}px" required></textarea>${mail ? `<span class="tiny muted">Leave an empty line between paragraphs. Links become clickable.</span>` : ""}</div>
    <span class="err" role="alert"></span><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" ${ready ? "" : "disabled"}>${mail ? "Send email" : "Send notification"}</button><button type="button" class="btn btn-ghost" data-test ${ready ? "" : "disabled"}>Send a test to me</button></div></form>`; };
  body.innerHTML = form("email", "Write an email", "It goes to each person separately, so nobody sees anyone else's address. People who turned Evently emails off are skipped.", st.email, "Email isn't connected yet. You can write here, but sending is off.")
    + form("push", "Send an app notification", "It shows on every phone and computer where someone turned Evently notifications on.", !!st.push, "Notifications aren't switched on yet.")
    + `<div class="panel"><h3>New events</h3><label class="check"><input type="checkbox" id="mAuto" ${auto ? "checked" : ""}> Send a notification by itself when new events go live</label><p class="tiny muted">Several events added together make one notification.</p></div>
    <div class="panel" style="min-width:0"><h3>Sent</h3>${!sent ? `<p class="small muted">The list didn't load. Open this page again.</p>` : !sent.length ? `<p class="small muted">Nothing sent yet.</p>` : `<div class="table-wrap"><table class="cards"><thead><tr><th>When</th><th>What</th><th>Message</th><th>Result</th></tr></thead><tbody>${sent.map(m => `<tr><td class="mono small" data-l="When">${esc(E.fDate(new Date(m.t)))} ${esc(E.fTime(new Date(m.t)))}</td><td class="small" data-l="What">${m.kind === "email" ? "Email" : m.auto ? "New event alert" : "Notification"}</td><td><b class="small">${esc(m.title)}</b><div class="tiny muted" style="overflow-wrap:anywhere">${esc(m.body.length > 160 ? m.body.slice(0, 160) + "…" : m.body)}</div></td><td class="small" data-l="Result"><div>${m.status === "done" ? `${m.sent} sent${m.failed ? `, ${m.failed} failed` : ""}${m.error ? `<div class="tiny muted">${esc(m.error)}</div>` : ""}` : Date.now() - m.t < 300000 ? "Sending…" : "Didn't finish"}</div></td></tr>`).join("")}</tbody></table></div>`}</div>`;
  $("#mAuto").onchange = async e => { try { await M().auto(e.target.checked); E.toast(e.target.checked ? "New event alerts are on" : "New event alerts are off"); } catch(x) { e.target.checked = !e.target.checked; E.toast("That didn't save. Try again."); } };
  body.querySelectorAll("[data-msg]").forEach(f => {
    const kind = f.dataset.msg, mail = kind === "email", d = drafts[kind], err = f.querySelector(".err"), btns = f.querySelectorAll("button");
    f.querySelectorAll("[data-f]").forEach(i => { i.value = d[i.dataset.f]; if (i.value !== d[i.dataset.f]) i.value = d[i.dataset.f] = i.dataset.f === "audience" ? "all" : ""; i.oninput = () => { d[i.dataset.f] = i.value; }; });
    f.querySelector("[data-f=link]").onchange = e => { d.link = e.target.value; const ev = E.bySlug(d.link.slice(7)); if (!ev) return;
      const when = `${E.fDate(ev.startD)}${ev.timeTBC ? "" : ", " + E.fTime(ev.startD)}`;
      if (!d.title) d.title = f.querySelector("[data-f=title]").value = ev.title.slice(0, 80);
      if (!d.body) d.body = f.querySelector("[data-f=body]").value = mail ? `${ev.title} is happening on ${when} at ${ev.venue}.` : `${when} at ${ev.venue}`.slice(0, 240); };
    const go = async (o, done) => { err.textContent = ""; btns.forEach(b => b.disabled = true); const r = await M().send(Object.assign({kind}, d, o)); btns.forEach(b => b.disabled = false); if (r.error && !r.sent) { err.textContent = r.error; return; } await done(r); };
    f.querySelector("[data-test]").onclick = () => { if (f.reportValidity()) go({action:"send", test:true, id:newId()}, r => E.toast(r.sent ? (mail ? "Test sent to your email" : "Test sent to your devices") : "The test didn't arrive. Turn notifications off and on, then try again.")); };
    f.onsubmit = e => { e.preventDefault(); go({action:"count"}, r => {
      if (!r.count) { err.textContent = mail ? "Nobody matches. They may have turned emails off." : "Nobody has turned notifications on yet."; return; }
      const to = mail ? plural(r.count, "person", "people") : plural(r.count, "device", "devices");
      const m = E.modal(`<div class="modal-head"><h3>Send to ${to}?</h3><button class="icon-btn" data-close aria-label="Close">${I.x}</button></div><p><b>${esc(d.title)}</b></p><p class="small muted" style="white-space:pre-wrap;overflow-wrap:anywhere;max-height:40vh;overflow:auto">${esc(d.body)}</p><p class="small">You can't take it back once it's sent.</p><div style="display:flex;gap:8px"><button class="btn btn-primary" id="mGo">Send now</button><button class="btn btn-ghost" data-close>Not yet</button></div>`);
      $("#mGo", m).onclick = () => { E.closeModal(); go({action:"send"}, r2 => { E.audit(mail ? "Sent email" : "Sent notification", d.title); drafts[kind] = blank(); E.toast(`Sent to ${mail ? plural(r2.sent, "person", "people") : plural(r2.sent, "device", "devices")}${r2.failed ? `, ${r2.failed} failed` : ""}`); if (R.adminTab === "messages") R.admMessages(body); }); };
    }); };
  });
};

/* ---------- Turning notifications on ---------- */
async function turnOn(done){ const bad = await P().enable(); E.toast(bad || "Notifications are on. We'll tell you about new events."); if (!bad && E.me()) { const id = E.me().id; S.prefs[id] = Object.assign({}, S.prefs[id], {push:true}); E.persist(); } done(!bad); }
// On the "Get the app" page.
R.pushPanel = async function(el){
  if (!el || !E.cloud() || !P().supported() || !(await M().status()).push) return;
  const on = await P().isOn(); if (!el.isConnected) return;
  el.hidden = false; el.innerHTML = `<div class="panel"><h3>Notifications</h3><p class="small">${on ? "On for this device. You'll hear about new events and news from Evently." : "Get told about new events and news from Evently, even when the app is closed."}</p><button class="btn ${on ? "btn-ghost" : "btn-primary"}" style="justify-self:start">${on ? "Turn off" : "Turn on notifications"}</button></div>`;
  el.querySelector("button").onclick = async e => { e.target.disabled = true; if (on) { await P().disable(); R.pushPanel(el); } else turnOn(() => R.pushPanel(el)); };
};
// People who installed the app are asked once, and again a month after "Not now". The phone's own question only comes after they tap.
const LATER = "evently-push-later", app = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
async function offer(tries){
  let t = 0; try { t = +localStorage.getItem(LATER) || 0; } catch(e) {}
  if (!app() || Date.now() - t < 30*E.DAY || $("#pushBar")) return;
  if (!E.cloud() || $("#appBar") || $("#layer").children.length) { if (tries) setTimeout(offer, 6000, tries - 1); return; }   // still loading, or something else is open
  if (!P().supported() || Notification.permission === "denied") return;
  if (await P().isOn() || !(await M().status()).push) return;
  const b = document.createElement("div"); b.id = "pushBar"; b.className = "app-bar push-bar"; b.setAttribute("role", "region"); b.setAttribute("aria-label", "Turn on notifications");
  b.innerHTML = `<img src="icons/icon-192.png" alt="" width="44" height="44"><div><b>Hear about new events first</b><span>Turn on notifications</span></div><button class="btn btn-primary btn-sm">Turn on</button><button class="icon-btn" aria-label="Not now">${I.x}</button>`;
  const later = () => { b.remove(); try { localStorage.setItem(LATER, Date.now()); } catch(e) {} };
  b.children[2].onclick = () => turnOn(ok => ok ? b.remove() : later()); b.children[3].onclick = later;
  document.body.appendChild(b);
}
setTimeout(offer, 6000, 10);
})();
