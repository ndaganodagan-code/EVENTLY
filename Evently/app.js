/* Evently as an app: install button, "Get the app" page, offline notice and the phone tab bar.
   The service worker in sw.js keeps a copy of the site so the app opens without internet. */
(function(){
"use strict";
const E = window.EV, R = window.EVROUTES, {$, I} = E;
const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ua = navigator.userAgent;
const IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const ANDROID = /Android/.test(ua);
// Links opened inside these apps use a built-in browser that can't install anything.
const INAPP = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Snapchat|; wv\)/i.test(ua);
const DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/></svg>';
const SNOOZE = "evently-app-later", SNOOZE_MS = 30*E.DAY;
let done = false;
const root = document.documentElement;
const mark = () => root.classList.toggle("is-app", installed());
mark();

/* ---------- Install ---------- */
async function install(){
  const p = window.EVPROMPT;
  if (!p) { hideBar(); if (location.hash === "#install") E.toast("Follow the steps on this page"); else location.hash = "install"; return; }
  window.EVPROMPT = null; p.prompt();
  const {outcome} = await p.userChoice; hideBar(outcome !== "accepted"); refresh();
}
const refresh = () => { if (location.hash === "#install") R.install($("#app")); };
document.addEventListener("click", e => { if (e.target.closest("[data-install]")) { e.preventDefault(); const d = $(".drawer"); if (d) d.remove(); install(); } });
window.addEventListener("beforeinstallprompt", refresh);
window.addEventListener("appinstalled", () => { done = true; window.EVPROMPT = null; hideBar(); refresh(); E.toast("Evently is installed. Look for the orange icon."); });

const steps = (title, list, on) => `<div class="panel"${on ? ' style="border-color:var(--accent)"' : ""}><h3>${title}</h3><ol class="app-steps">${list.map(s => `<li>${s}</li>`).join("")}</ol></div>`;
R.install = function(app){
  E.setHead("Get the Evently app | Evently", "Install Evently on your phone or computer. It's free and takes a few seconds.");
  const ready = !!window.EVPROMPT;
  const guides = [
    [ANDROID, steps("Android phone", ["Open <b>eventlyug.online</b> in Chrome.", "Tap the three dots at the top right.", "Tap <b>Add to Home screen</b> or <b>Install app</b>, then <b>Install</b>."], ANDROID)],
    [IOS, steps("iPhone or iPad", ["Open <b>eventlyug.online</b> in Safari.", "Tap the Share button. If you don't see it, tap the three dots next to the address first.", "Scroll down and tap <b>Add to Home Screen</b>.", "Keep <b>Open as Web App</b> on if it shows, then tap <b>Add</b>."], IOS)],
    [!ANDROID && !IOS, steps("Computer", ["Open <b>eventlyug.online</b> in Chrome or Edge.", "Click the install icon at the right end of the address bar, or open the browser menu and look for <b>Install</b>.", "Click <b>Install</b>. Evently opens in its own window."], !ANDROID && !IOS)]
  ].sort((a, b) => b[0] - a[0]).map(g => g[1]).join("");
  const top = installed() || done ? `<div class="panel"><h3>Evently is installed on this device</h3><p class="small">Open it from the orange Evently icon.</p></div>`
    : INAPP ? `<div class="panel" style="border-color:var(--accent)"><h3>Open this page in ${IOS ? "Safari" : "Chrome"} first</h3><p>You're viewing Evently inside another app, which can't install it. Tap the menu at the top and choose to open it in your browser.</p><button class="btn btn-ghost" id="appCopy" style="justify-self:start">${I.link}Copy the link</button></div>`
    : ready ? `<div><button class="btn btn-primary" data-install>${DL}Install Evently</button></div>` : "";
  app.innerHTML = `<div class="wrap"><div class="page-head"><span class="eyebrow">App</span><h1 style="font-size:clamp(2rem,4.5vw,3.2rem)">Get the Evently app</h1><p class="muted">Free, small, and no app store needed. It opens full screen from your home screen, and events you've loaded stay available when you have no internet.</p></div>
    <div class="section" style="padding-top:20px;display:grid;gap:16px;max-width:680px">${top}<div id="pushPanel" hidden></div>${installed() || done ? "" : guides}</div></div>`;
  if (R.pushPanel) R.pushPanel($("#pushPanel"));
  const c = $("#appCopy"); if (c) c.onclick = () => E.copyText(E.SITE + "/#install");
};

/* ---------- Invitation at the bottom of the screen ---------- */
function hideBar(later){ const b = $("#appBar"); if (b) b.remove(); if (later) try { localStorage.setItem(SNOOZE, Date.now()); } catch(e) {} }
function showBar(){
  let t = 0; try { t = +localStorage.getItem(SNOOZE) || 0; } catch(e) {}
  if (installed() || done || $("#appBar") || Date.now() - t < SNOOZE_MS || location.hash === "#install" || $("#layer").children.length) return;
  const b = document.createElement("div"); b.id = "appBar"; b.className = "app-bar"; b.setAttribute("role", "region"); b.setAttribute("aria-label", "Get the Evently app");
  b.innerHTML = `<img src="icons/icon-192.png" alt="" width="44" height="44"><div><b>Get the Evently app</b><span>Free, straight from your browser</span></div><button class="btn btn-primary btn-sm" data-install>Install</button><button class="icon-btn" aria-label="Not now">${I.x}</button>`;
  b.lastElementChild.onclick = () => hideBar(true);
  document.body.appendChild(b);
}
setTimeout(showBar, 12000);
window.addEventListener("hashchange", () => { if (location.hash === "#install") hideBar(); tabs(); });

/* ---------- Tab bar, only in the installed app on a phone ---------- */
const TABS = [["#home", "Home", '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'], ["#discover", "Discover", '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],
  ["#weekend", "Weekend", '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'], ["#my-events", "My Events", '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/>']];
const nav = document.createElement("nav"); nav.className = "app-tabs"; nav.setAttribute("aria-label", "App");
nav.innerHTML = TABS.map(([h, l, p]) => `<a href="${h}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${p}</svg>${l}</a>`).join("");
document.body.appendChild(nav);
function tabs(){ const h = location.hash || "#home"; nav.querySelectorAll("a").forEach(a => a.getAttribute("href") === h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); }
tabs();
try { matchMedia("(display-mode: standalone)").addEventListener("change", mark); } catch(e) {}

/* ---------- Offline ---------- */
function netBar(){
  let b = $("#netBar"); const off = navigator.onLine === false;
  if (!off && (!b || E.cloud())) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement("div"); b.id = "netBar"; b.className = "net-bar"; b.setAttribute("role", "status"); $("header.top").after(b); }
  b.innerHTML = off ? "You're offline. Showing the events saved on this device." : `You're back online. <button type="button">Refresh</button>`;
  if (!off) b.lastElementChild.onclick = () => location.reload();
}
window.addEventListener("online", netBar); window.addEventListener("offline", netBar); window.addEventListener("evently-connected", netBar); netBar();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  const reg = () => navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(r => setTimeout(() => {
    const urls = performance.getEntriesByType("resource").map(x => x.name).filter(u => /\/posters\/|fonts\.g|cdnjs/.test(u));
    if (r.active) r.active.postMessage({type:"keep", urls});
  }, 4000)).catch(e => console.warn("[Evently] App support is off:", e && e.message || e));
  if (document.readyState === "complete") reg(); else window.addEventListener("load", reg);
}
})();
