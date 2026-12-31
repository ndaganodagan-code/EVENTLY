/* Evently tickets: buy with mobile money, show the QR codes, sell and check tickets at the door.
   Payments, tickets and emails are made by api/tickets.js on Vercel. */
(function(){
"use strict";
const E = window.EV, R = window.EVROUTES, {$, esc, I, S} = E;
const T = () => window.EVCLOUD.tickets;
const digits = s => +String(s).replace(/[^\d]/g,"") || 0, many = (n, w) => `${n} ${w}${n===1?"":"s"}`;
const STATUS = {pending:["Waiting for payment","pending"],paid:["Paid","published"],refund_due:["Refund due","rejected"],refunded:["Refunded","neutral"]};
const pill = o => `<span class="pill ${STATUS[o.status][1]}">${STATUS[o.status][0]}</span>${o.test?` <span class="pill neutral">Test</span>`:""}`;
const head = t => `<div class="modal-head"><h3>${t}</h3><button class="icon-btn" data-close aria-label="Close">${I.x}</button></div>`;
const link = code => `${E.SITE}/#ticket-${code.replace("-","")}`;
const clock = t => `${E.fDate(new Date(t))}, ${E.fTime(new Date(t))}`;
function qrSVG(text){
  if(typeof window.qrcode!=="function") return `<p class="small muted">The QR code didn't load. The code below works too.</p>`;
  const q=window.qrcode(0,"M"); q.addData(text); q.make(); const n=q.getModuleCount(); let d="";
  for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) d+=`M${c+4} ${r+4}h1v1h-1z`;
  return `<svg class="tk-qr" viewBox="0 0 ${n+8} ${n+8}" role="img" aria-label="Ticket QR code" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n+8}v${n+8}H0z"/><path d="${d}"/></svg>`;
}
const cards = o => o.codes.map((c,i)=>`<div class="tk-card">${o.codes.length>1?`<b>Ticket ${i+1} of ${o.codes.length}</b>`:""}${qrSVG(link(c))}<span class="bk-code">${esc(c)}</span><a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="${T().pdf(o,i+1)}">Save as PDF</a></div>`).join("");

/* ---------- Event page ---------- */
R.eventTickets = async function(box, ev){
  if(!box || !E.cloud()) return;
  const r = await T().options(ev.slug), list = r && r.options; if(!list || !list.length || !box.isConnected) return;
  const old=$("#ticketPrices"); if(old) old.remove(); // the list on sale replaces the plain prices
  const says=$("#noSell"); if(says) says.textContent="Tickets are sold here on Evently.";
  box.hidden=false;
  box.innerHTML=`<section style="display:grid;gap:12px"><h2>Buy tickets</h2>${r.test?`<p class="notice">${I.info}<span>Test mode. Only admins see this, and no real money moves.</span></p>`:""}<p class="small muted">Pay with MTN or Airtel mobile money. Your tickets arrive by email as soon as the payment goes through.</p>
    ${list.map(t=>`<div class="tbl-opt ${t.left?"":"out"}"><div><b>${esc(t.name)}</b></div>
      <button class="btn btn-primary btn-sm" data-buy="${esc(t.id)}" ${t.left?"":"disabled"}>${t.left?"Buy":"Sold out"}</button>
      <div class="small muted">${esc(E.ugx(t.price))}${t.left&&t.left<=20?` · ${t.left} left`:""}${t.details?`<br>${esc(t.details)}`:""}</div></div>`).join("")}</section>`;
  box.onclick=e=>{ const b=e.target.closest("[data-buy]"); if(b && R.requireLogin("buy tickets")) buyModal(ev, list.find(t=>t.id===b.dataset.buy)); };
  const top=$("#buyTop"); if(top){ top.hidden=false; top.onclick=()=>box.scrollIntoView({behavior:"smooth",block:"center"}); }
};
function buyModal(ev, t){
  const max=Math.min(t.max,t.left); let n=1;
  const m=E.modal(`${head("Buy "+esc(t.name))}
   <p class="small muted">${esc(ev.title)} · ${esc(E.fDate(ev.startD))}, ${esc(E.timeLabel(ev))}</p>
   <form id="tkF" style="display:grid;gap:14px" novalidate>
    <div class="field"><span class="small" style="font-weight:600">How many tickets</span><div class="tk-step"><button type="button" class="btn btn-ghost" data-n="-1" aria-label="One less">−</button><b id="tkQ" aria-live="polite">1</b><button type="button" class="btn btn-ghost" data-n="1" aria-label="One more">+</button><span class="tiny muted">Up to ${max}</span></div></div>
    <div class="field"><label for="tkN">Name on the ticket</label><input class="input" id="tkN" maxlength="60" autocomplete="name"></div>
    <div class="field"><label for="tkM">Email the tickets to</label><input class="input" id="tkM" type="email" maxlength="200" autocomplete="email" value="${esc((E.me()||{}).email||"")}"></div>
    <div class="field"><label for="tkP">MTN or Airtel mobile money number</label><input class="input" id="tkP" type="tel" autocomplete="tel" placeholder="0772 123456"></div>
    <span class="err" id="tkE" role="alert"></span><button class="btn btn-primary" id="tkGo"></button>
    <p class="tiny muted">You're refunded if the event is cancelled. <a class="link" href="#terms">Terms</a></p></form>`);
  const go=$("#tkGo",m), err=$("#tkE",m), sum=()=>{ $("#tkQ",m).textContent=n; go.textContent=`Pay ${E.ugx(t.price*n)}`; m.querySelector('[data-n="-1"]').disabled=n<=1; m.querySelector('[data-n="1"]').disabled=n>=max; }; sum();
  m.addEventListener("click",e=>{ const b=e.target.closest("[data-n]"); if(b){ n=Math.min(max,Math.max(1,n+ +b.dataset.n)); sum(); } });
  $("#tkF",m).onsubmit=async e=>{ e.preventDefault(); err.textContent="";
    const name=$("#tkN",m).value.trim(), email=$("#tkM",m).value.trim(), phone=$("#tkP",m).value.trim();
    const bad = name.length<2?"Enter the name for the ticket." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)?"Enter a valid email, so your tickets reach you."
      : !/^(\+?256|0)7\d{8}$/.test(phone.replace(/[\s()-]/g,""))?"Enter a Ugandan mobile money number, like 0772 123456." : "";
    if(bad){ err.textContent=bad; return; }
    go.disabled=true; go.textContent="Sending the payment request…";
    const r=await T().start({type:t.id,quantity:n,name,email,phone});
    if(!m.isConnected) return;
    if(r.error){ err.textContent=r.error; go.disabled=false; sum(); return; }
    payModal(r.order, phone);
  };
}
function payModal(o, phone){
  const m=E.modal(`${head("Approve the payment")}<div id="tpB" aria-live="polite" style="display:grid;gap:14px"></div>`), box=$("#tpB",m);
  const show=()=>{
    if(o.status==="paid"){ $("h3",m).textContent=o.quantity===1?"Your ticket is ready":"Your tickets are ready";
      box.innerHTML=`<div class="status-banner live">${I.check} Payment of ${esc(E.ugx(o.amount))} received</div>${o.test?`<p class="notice">${I.info}<span>Test payment. No money was taken, and the ticket isn't valid.</span></p>`:""}
       <p class="small">${o.email_state==="sent"?`We emailed ${o.quantity===1?"it":"them"} to <b>${esc(o.email)}</b>. `:"The email didn't go out, so save the PDF now. "}${o.quantity>1?"Each code lets one person in once, so send each guest their own.":"The code lets one person in once."}</p>${cards(o)}<a class="btn btn-primary" href="#my-events" data-close>See them in My Events</a>`; return; }
    if(o.status==="failed"){ $("h3",m).textContent="Payment not completed"; box.innerHTML=`<p class="small">The payment didn't go through, so no tickets were made. You can try again.</p><button class="btn btn-primary" data-close>Close</button>`; return; }
    if(o.status!=="pending"){ $("h3",m).textContent="We couldn't give you these tickets"; box.innerHTML=`<p class="small">Your payment arrived, but the tickets were no longer available. We will refund you.</p><a class="btn btn-primary" href="#contact" data-close>Contact Evently</a>`; return; }
    box.innerHTML=`<p>We sent a request for <b>${esc(E.ugx(o.amount))}</b> to <b>${esc(phone)}</b>. Enter your mobile money PIN on that phone to approve it.</p><p class="small muted">Your tickets are held for 15 minutes. You can close this window; they will show in <a class="link" href="#my-events">My Events</a> and arrive by email.</p>`;
  };
  show(); const until=o.hold_until;
  const poll=async()=>{ if(!m.isConnected) return; const r=await T().check(o.id); if(!m.isConnected) return;
    if(r.order && r.order.status!==o.status){ o=r.order; show(); return; }
    if(Date.now()<until) setTimeout(poll,4000); else box.innerHTML=`<p class="small">We haven't heard back about this payment. If money left your account, your tickets will show in My Events.</p><a class="btn btn-primary" href="#my-events" data-close>My Events</a>`; };
  if(o.status==="pending") setTimeout(poll,4000);
}

/* ---------- My events. Tickets are kept on the phone too, so they open without internet at the gate ---------- */
const KEEP="evently-tickets", kept=()=>{ try{ const k=JSON.parse(localStorage.getItem(KEEP)); return k && k.u===S.session ? k.list : []; }catch(e){ return []; } };
R.myTickets = async function(box){
  if(!box) return; let list=null;
  if(E.cloud()){ list=await T().mine();
    if(list) list=await Promise.all(list.map(async o=>{ if(o.status!=="pending") return o; const r=await T().check(o.id); return r.order?Object.assign({},o,r.order):o; })); }
  if(list){ list=list.filter(o=>o.status!=="failed" && !(o.status==="pending" && o.hold_until<Date.now()));
    list.forEach(o=>{ const ev=E.bySlug(o.event_slug); o.title=ev?ev.title:"Event no longer listed"; o.line=ev?`${E.fDate(ev.startD)}, ${E.timeLabel(ev)} · ${ev.venue}`:""; });
    try{ localStorage.setItem(KEEP,JSON.stringify({u:S.session,list:list.filter(o=>o.status==="paid").slice(0,30)})); }catch(e){} }
  else list=kept();
  if(!list.length || !box.isConnected) return;
  box.innerHTML=`<section class="section"><div class="sec-head"><div><h2>Your tickets</h2></div></div><div style="display:grid;gap:10px">${list.map((o,i)=>`<div class="panel" style="gap:6px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><b><a class="link" style="color:inherit" href="#event-${esc(o.event_slug)}">${esc(o.title)}</a></b><span>${pill(o)}</span></div>
     <span class="small muted">${esc(o.line)}</span><span class="small">${o.quantity} × ${esc(o.type_name)} · <b>${esc(E.ugx(o.amount))}</b></span>
     ${o.status==="paid"?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary btn-sm" data-show="${i}">Show ${o.quantity===1?"ticket":"tickets"}</button><button class="btn btn-ghost btn-sm" data-mail="${i}">Email again</button></div>`:""}</div>`).join("")}</div></section>`;
  box.onclick=async e=>{ const s=e.target.closest("[data-show]"), b=e.target.closest("[data-mail]");
    if(s){ const o=list[s.dataset.show]; E.modal(`${head(esc(o.title))}<p class="small muted">${esc(o.line)}<br>${esc(o.type_name)}</p>${o.test?`<p class="notice">${I.info}<span>Test ticket. Not valid for entry.</span></p>`:""}${cards(o)}`); }
    if(b){ b.disabled=true; const r=await T().email(list[b.dataset.mail].id); b.disabled=false; E.toast(r.error||`Sent to ${r.order.email}`); } };
};

/* ---------- Organizer and admin: what is on sale, and who bought ---------- */
let current="", editing=null;
R.manageTickets = async function(body, events, admin){
  if(!E.cloud()){ body.innerHTML=E.empty("Tickets need a connection","Reconnect to the internet and reload this page."); return; }
  const st=await T().status(); if(!body.isConnected) return;
  if(!st.on || (!st.live && !admin)){ body.innerHTML=E.empty("Ticket sales aren't switched on yet",admin?"Nylon Pay and the database key still have to be connected in Vercel.":"Soon you'll sell tickets here. Buyers pay with mobile money and get a QR ticket by email."); return; }
  const open=events.filter(e=>!e.isRecurring && e.verify!=="demo").sort((a,b)=>E.isActive(b)-E.isActive(a) || a.startD-b.startD);
  if(!open.length){ body.innerHTML=E.empty("No published events yet","Once an event is approved you can sell tickets for it here."); return; }
  const slug=current=open.some(e=>e.slug===current)?current:open[0].slug, ev=open.find(e=>e.slug===slug);
  const again=()=>R.manageTickets(body,events,admin);
  body.innerHTML=`${st.live?"":`<p class="notice">${I.info}<span><b>Test mode.</b> Only admins can see and buy tickets, and test tickets don't let anyone in.</span></p>`}<div class="field"><label for="kE">Event</label><select class="input" id="kE">${open.map(e=>`<option value="${esc(e.slug)}" ${e.slug===slug?"selected":""}>${esc(e.title)} (${esc(E.fDate(e.startD))})</option>`).join("")}</select></div><div id="kB" style="display:grid;gap:16px;min-width:0"><p class="small muted">Loading…</p></div>`;
  $("#kE",body).onchange=e=>{ current=e.target.value; editing=null; again(); };
  const box=$("#kB",body), [types,orders,tix]=await Promise.all([T().forEvent(slug),T().orders(slug),T().tickets(slug)]);
  if(!box.isConnected) return;
  if(!types || !orders || !tix){ box.innerHTML=E.empty("Tickets didn't load","Check your connection and try again."); return; }
  const ed=types.find(t=>t.id===editing), paid=orders.filter(o=>o.status==="paid"), good=tix.filter(t=>t.status!=="void"), sold=t=>paid.filter(o=>o.type_id===t.id).reduce((a,o)=>a+o.quantity,0);
  const v=k=>ed?esc(ed[k]):"", num=k=>ed?ed[k].toLocaleString("en-US"):"", ideas=ed?[]:E.priceRows(ev,"tickets").filter(r=>r.price>=500 && !types.some(t=>t.name===r.name)), off=ev.status==="cancelled" && paid.length;
  box.innerHTML=`<div class="stats"><div class="stat"><b>${good.length}</b><span>Tickets sold</span></div><div class="stat"><b>${good.filter(t=>t.status==="used").length}</b><span>Checked in</span></div><div class="stat"><b style="font-size:1.25rem">${esc(E.ugx(paid.filter(o=>!o.test).reduce((a,o)=>a+o.amount,0)))}</b><span>Paid by buyers</span></div></div>
   ${off?`<div class="panel"><h3>This event is cancelled</h3><p class="small">${many(paid.length,"paid order")} ${admin?"still counted as sold.":"to refund. Evently sends the refunds."}</p>${admin?`<button class="btn btn-danger" data-all style="justify-self:start">Mark all for refund</button>`:""}</div>`:`<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary" href="#scan-${esc(slug)}">Check tickets at the door</a>${good.length?`<button class="btn btn-ghost" data-csv>Save guest list</button>`:""}</div>`}
   ${types.length?`<div class="table-wrap"><table class="cards"><thead><tr><th>Ticket</th><th>Price</th><th>Sold</th><th></th></tr></thead><tbody>${types.map(t=>`<tr><td><b>${esc(t.name)}</b>${t.active?"":` <span class="pill neutral">Not on sale</span>`}<div class="tiny muted">${esc(t.details)}</div></td><td class="mono small" data-l="Price">${esc(E.ugx(t.price))}</td><td class="mono" data-l="Sold">${sold(t)} of ${t.quantity}</td><td><div class="row-actions"><button class="btn btn-ghost btn-sm" data-ked="${esc(t.id)}">Edit</button><button class="btn ${t.active?"btn-danger":"btn-ghost"} btn-sm" data-ksw="${esc(t.id)}">${t.active?"Stop selling":"Sell again"}</button></div></td></tr>`).join("")}</tbody></table></div>`:""}
   <form class="panel" id="kF" novalidate><h3>${ed?"Edit "+esc(ed.name):types.length?"Add another ticket":"Add a ticket to sell"}</h3>${ideas.length?`<div class="chips">${ideas.map(r=>`<button type="button" class="chip" data-idea="${esc(JSON.stringify([r.name,r.price]))}">${esc(r.name)}, ${esc(E.ugx(r.price))}</button>`).join("")}</div>`:""}<div class="form-grid">
    <div class="field"><label for="kN">Ticket name</label><input class="input" id="kN" maxlength="40" placeholder="e.g. VIP" value="${v("name")}"></div>
    <div class="field"><label for="kP">Price (UGX)</label><input class="input" id="kP" inputmode="numeric" placeholder="50,000" value="${num("price")}"></div>
    <div class="field"><label for="kQ">How many to sell in total</label><input class="input" id="kQ" inputmode="numeric" placeholder="200" value="${num("quantity")}"></div>
    <div class="field"><label for="kM">Most one person can buy at a time</label><input class="input" id="kM" inputmode="numeric" value="${ed?ed.max_per_order:10}"></div>
    <div class="field full"><label for="kX">What's included (optional)</label><input class="input" id="kX" maxlength="200" placeholder="e.g. Free drink before 10 pm" value="${v("details")}"></div></div>
    <span class="err" id="kErr" role="alert"></span><div style="display:flex;gap:8px"><button class="btn btn-primary">${ed?"Save ticket":"Start selling"}</button>${ed?`<button type="button" class="btn btn-ghost" data-kno>Cancel</button>`:""}</div></form>
   <h3>Orders</h3>${orders.length?`<div class="table-wrap"><table class="cards"><thead><tr><th>Buyer</th><th>Tickets</th><th>Paid</th><th>Status</th><th></th></tr></thead><tbody>${orders.map(o=>`<tr><td><b>${esc(o.name)}</b><div class="tiny muted" style="overflow-wrap:anywhere">+${esc(o.phone)} · ${esc(o.email)}</div></td><td data-l="Tickets"><div>${o.quantity} × ${esc(o.type_name)}<div class="tiny muted mono">${o.codes.map(esc).join("<br>")}</div></div></td><td class="mono small" data-l="${o.status==="pending"?"To pay":"Paid"}">${esc(E.ugx(o.amount))}</td><td data-l="Status"><div>${pill(o)}${o.status_note?`<div class="tiny muted">${esc(o.status_note)}</div>`:o.email_state==="failed"?`<div class="tiny muted">Email didn't go out</div>`:""}</div></td>
     <td><div class="row-actions">${o.status==="pending"?`<button class="btn btn-ghost btn-sm" data-kchk="${o.id}">Check payment</button>`:""}${o.status==="paid"?`<button class="btn btn-ghost btn-sm" data-kml="${o.id}">Email again</button>`:""}${admin&&o.status==="paid"?`<button class="btn btn-danger btn-sm" data-kadm="cancel" data-id="${o.id}">Cancel</button>`:""}${admin&&o.status==="refund_due"?`<button class="btn btn-ghost btn-sm" data-kadm="refunded" data-id="${o.id}">Mark refunded</button>`:""}</div></td></tr>`).join("")}</tbody></table></div>`:`<p class="small muted">No orders yet.</p>`}
   <p class="tiny muted">${admin?"Evently collects the money. Send refunds and organizer payouts from Nylon Pay, then mark refunds here.":"Evently collects the money and settles it with you. Contact us to cancel an order or arrange a refund."}</p>`;
  $("#kF",box).onsubmit=async e=>{ e.preventDefault(); const err=$("#kErr",box), g=id=>$(id,box).value.trim();
    const row={name:g("#kN"),price:digits(g("#kP")),quantity:digits(g("#kQ")),max_per_order:digits(g("#kM")),details:g("#kX")};
    const bad=row.name.length<2?"Name the ticket.":row.price<500?"The price must be at least UGX 500.":row.price>5e6?"The highest price is UGX 5,000,000.":row.quantity<1||row.quantity>50000?"Enter how many tickets there are, from 1 to 50,000.":row.max_per_order<1||row.max_per_order>10?"One person can buy 1 to 10 at a time.":"";
    if(bad){ err.textContent=bad; return; }
    const fail=await T().save(ed&&ed.id, ed?row:Object.assign({event_slug:slug},row));
    if(fail){ err.textContent="The ticket wasn't saved. Try again."; console.warn("[Evently]",fail); return; }
    editing=null; E.toast(ed?"Ticket saved":"Ticket on sale"); again(); };
  box.onclick=async e=>{ const b=e.target.closest("button"); if(!b) return; const d=b.dataset;
    if(d.idea){ const [n,p]=JSON.parse(d.idea); $("#kN",box).value=n; $("#kP",box).value=(+p).toLocaleString("en-US"); $("#kQ",box).focus(); return; }
    if(d.ked){ editing=d.ked; await again(); const f=$("#kF"); if(f) f.scrollIntoView({behavior:"smooth",block:"center"}); return; }
    if("kno" in d){ editing=null; again(); return; }
    if("csv" in d){ const cell=x=>`"${String(x).replace(/^[=+\-@\t]/,"'$&").replace(/"/g,'""')}"`, by=new Map(orders.map(o=>[o.id,o]));
      const lines=[["Name","Ticket","Code","Phone","Email","Checked in"],...good.map(t=>{ const o=by.get(t.order_id)||{}; return [t.name,t.type_name,T().pretty(t.id),o.phone||"",o.email||"",t.used_at?clock(t.used_at):""]; })];
      E.saveFile(`guests-${slug}.csv`,new Blob(["\ufeff"+lines.map(l=>l.map(cell).join(",")).join("\r\n")],{type:"text/csv"})); return; }
    if((d.kadm==="cancel" || "all" in d) && !d.sure){ d.sure="1"; b.textContent="Tap again to confirm"; return; }
    if(!d.ksw && !d.kchk && !d.kml && !d.kadm && !("all" in d)) return;
    b.disabled=true; let r={}, msg="";
    if(d.ksw){ const t=types.find(x=>x.id===d.ksw); r.error=await T().save(t.id,{active:!t.active})?"That didn't save. Try again.":""; msg=t.active?"No longer on sale. Sold tickets still work.":"On sale again"; }
    else if(d.kchk){ r=await T().check(d.kchk); msg=r.order&&r.order.status==="pending"?"Still waiting for the payment":"Order updated"; }
    else if(d.kml){ r=await T().email(d.kml); msg=r.order?`Sent to ${r.order.email}`:""; }
    else if(d.kadm){ r=await T().admin(d.id,d.kadm); msg=d.kadm==="cancel"?"Cancelled. The tickets no longer work and the money is due for refund.":"Marked as refunded"; }
    else { r=await T().cancelEvent(slug); msg="All orders are marked for refund"; }
    E.toast(r.error||msg); again(); };
};

/* ---------- At the door ---------- */
const runs = slug => { const u=E.me(); return !!u && (u.role==="admin" || S.submissions.some(s=>s.slug===slug && s.owner===u.id)); };
const SAY={ok:["live","Let them in"],ready:["live","Not used yet"],used:["bad","Already used"],void:["bad","Cancelled ticket"],cancelled:["bad","The event is cancelled"],wrong:["bad","Not a ticket for this event"],unknown:["bad","Not an Evently ticket"]};
R.scan = function(app, slug, first){
  E.setHead("Check tickets | Evently","Check tickets at the door."); const ev=E.bySlug(slug);
  if(!ev || !E.cloud() || !runs(slug)){ app.innerHTML=`<div class="wrap section">${E.empty(E.cloud()?"Only the organizer can check tickets":"Checking tickets needs internet",E.cloud()?"Sign in with the account that runs this event.":"This page opens by itself once you're connected.",E.me()?"":`<button class="btn btn-primary" id="sLog">Log in</button>`)}</div>`; const b=$("#sLog"); if(b) b.onclick=()=>R.authModal("login"); return; }
  app.innerHTML=`<div class="wrap scan"><div class="page-head"><a class="small link" href="${E.me().role==="admin"?"#admin-tickets":"#organizers"}">Back to tickets</a><h1 style="font-size:clamp(1.5rem,4.5vw,2.2rem)">${esc(ev.title)}</h1></div>
    <div id="sR" aria-live="assertive"><div class="status-banner done">${I.info} Point the camera at a ticket's QR code.</div></div>
    <div class="scan-cam"><video id="sV" playsinline muted hidden></video><button class="btn btn-primary" id="sGo">Open the camera</button></div>
    <form id="sF" class="scan-type"><label class="sr" for="sC">Ticket code</label><input class="input" id="sC" autocomplete="off" autocapitalize="characters" placeholder="Or type the code" maxlength="14"><button class="btn btn-ghost">Check</button></form></div>`;
  const out=$("#sR"), video=$("#sV"); let last="", busy=false, at=0;
  const show=(r,code)=>{ if(r.error){ last=""; out.innerHTML=`<div class="status-banner warn">${I.info} ${esc(r.error)}</div>`; return; }
    const t=r.ticket, test=t&&t.test&&(r.result==="ok"||r.result==="ready"), [k,say]=test?["warn","Test ticket. Not valid for entry"]:SAY[r.result]||SAY.unknown;
    out.innerHTML=`<div class="status-banner big ${k}">${k==="live"?I.check:I.x}<div>${say}${r.result==="used"?`<div class="small">Checked in ${esc(clock(t.used_at))}</div>`:""}</div></div>${t?`<div class="panel" style="gap:4px"><b style="font-size:1.2rem">${esc(t.name)}</b><span>${esc(t.type)} · ticket ${t.number} of ${t.of}</span><span class="small muted mono">${esc(t.code)}</span>${r.result==="ready"?`<button class="btn btn-primary" data-in="${esc(t.code)}">Let them in</button>`:r.result==="ok"?`<button class="btn btn-ghost btn-sm" data-undo="${esc(t.code)}" style="justify-self:start">Undo</button>`:""}</div>`:""}`;
    if(navigator.vibrate) navigator.vibrate(k==="live"?80:[120,80,120]); };
  const check=async(code,how)=>{ if(busy) return; busy=true; last=code; at=Date.now(); out.innerHTML=`<div class="status-banner done">${I.clock} Checking…</div>`; const r=await T().checkIn(slug,code,how); busy=false; at=Date.now(); if(out.isConnected) show(r,code); };
  out.onclick=e=>{ const a=e.target.closest("[data-in]"), u=e.target.closest("[data-undo]"); if(a) check(a.dataset.in); if(u) check(u.dataset.undo,"undo"); };
  $("#sF").onsubmit=e=>{ e.preventDefault(); const c=$("#sC").value.trim(); if(c){ $("#sC").value=""; check(c); } };
  $("#sGo").onclick=async e=>{ const b=e.target; b.disabled=true; b.textContent="Opening…"; let stream=null;
    try{ if(!window.jsQR) await new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="vendor/jsqr.js"; s.onload=ok; s.onerror=no; document.head.appendChild(s); });
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280}},audio:false}); video.srcObject=stream; await video.play(); }
    catch(x){ if(stream) stream.getTracks().forEach(t=>t.stop()); b.disabled=false; b.textContent="Open the camera"; out.innerHTML=`<div class="status-banner warn">${I.info} ${x && x.name==="NotAllowedError"?"The camera is blocked. Allow it for Evently in your browser settings, or type the code.":"The camera didn't open. Type the code instead."}</div>`; return; }
    if(!video.isConnected){ stream.getTracks().forEach(t=>t.stop()); return; }
    b.hidden=true; video.hidden=false; const c=document.createElement("canvas"), x=c.getContext("2d",{willReadFrequently:true}); let size=640;   // small codes need the larger picture, blurry ones read better in the smaller
    const look=()=>{ if(!video.isConnected){ stream.getTracks().forEach(t=>t.stop()); return; }
      if(!busy && video.videoWidth && !document.hidden){ size=size===960?640:960; const k=Math.min(1,size/video.videoWidth); c.width=video.videoWidth*k; c.height=video.videoHeight*k; x.drawImage(video,0,0,c.width,c.height);
        const q=window.jsQR(x.getImageData(0,0,c.width,c.height).data,c.width,c.height,{inversionAttempts:"dontInvert"});
        // A ticket held in front of the camera is checked once. Showing it again later counts as a new try.
        if(q && q.data){ const hit=/#ticket-([A-Z0-9]{10})$/.exec(q.data), code=hit?hit[1]:q.data.slice(0,40); if(code!==last || Date.now()-at>4000) check(code); else at=Date.now(); } }
      setTimeout(look,160); };
    look(); };
  if(first) check(first,"look");
};
// Where a ticket's QR code leads when someone opens it with an ordinary camera.
R.ticket = async function(app, code){
  E.setHead("Your ticket | Evently","An Evently ticket."); app.innerHTML=`<div class="wrap section"><p class="muted">Loading…</p></div>`; const here=app.firstChild;
  const t=E.cloud() && E.me() && /^[A-Z0-9]{10}$/.test(code) ? await T().one(code) : null; if(!here.isConnected) return;
  if(t && runs(t.event_slug)) return R.scan(app,t.event_slug,code);
  const ev=t && E.bySlug(t.event_slug);
  here.innerHTML=t?`<div class="tk-card"><h2>${esc(ev?ev.title:"Your ticket")}</h2>${ev?`<span class="small muted">${esc(E.fDate(ev.startD))}, ${esc(E.timeLabel(ev))} · ${esc(ev.venue)}</span>`:""}<span>${esc(t.type_name)}</span>${t.status==="valid"?`${qrSVG(link(code))}<span class="bk-code">${esc(T().pretty(code))}</span><span class="small muted">Show this at the entrance.</span>`:`<div class="status-banner bad">${t.status==="used"?"This ticket was already used.":"This ticket was cancelled."}</div>`}</div>`
    :E.empty("This is an Evently ticket","The organizer scans it at the entrance. If it's yours, sign in with the account that bought it.",E.me()?`<a class="btn btn-primary" href="#my-events">My Events</a>`:`<button class="btn btn-primary" id="kLog">Log in</button>`);
  const b=$("#kLog"); if(b) b.onclick=()=>R.authModal("login");
};
})();
