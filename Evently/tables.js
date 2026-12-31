/* Evently table bookings: reserve a table with a minimum deposit, see your bookings, and manage tables. */
(function(){
"use strict";
const E = window.EV; const {$,esc,I} = E; const R = window.EVROUTES;
const T = () => window.EVCLOUD && window.EVCLOUD.tables;
const digits = s => +String(s).replace(/[^\d]/g,"") || 0;
const STATUS = {pending:["Waiting for payment","pending"],confirmed:["Booked","published"],refund_due:["Refund due","rejected"],refunded:["Refunded","neutral"]};
const pill = b => `<span class="pill ${STATUS[b.status][1]}">${STATUS[b.status][0]}</span>${b.test?` <span class="pill neutral">Test</span>`:""}`;
const head = t => `<div class="modal-head"><h3>${t}</h3><button class="icon-btn" data-close aria-label="Close">${I.x}</button></div>`;

/* ---------- Event page ---------- */
R.eventTables = async function(box, ev){
  if(!box || !E.cloud()) return;
  const list = await T().options(ev.slug); if(!list || !list.length || !box.isConnected) return;
  box.hidden=false; const info=$("#tablePrices"); if(info) info.remove(); // the bookable list replaces the plain prices
  box.innerHTML=`<section style="display:grid;gap:12px"><h2>Book a table</h2><p class="small muted">Pay a deposit with mobile money to reserve your table. It counts towards the price, and you pay the balance at the venue.</p>
    ${list.map(t=>`<div class="tbl-opt ${t.tables_left?"":"out"}"><div><b>${esc(t.name)}</b> <span class="small muted">· seats ${t.seats}</span></div>
      <button class="btn btn-primary btn-sm" data-book="${t.id}" ${t.tables_left?"":"disabled"}>${t.tables_left?"Book":"Fully booked"}</button>
      <div class="small muted">${esc(E.ugx(t.price))} · deposit from <b>${esc(E.ugx(t.min_deposit))}</b>${t.tables_left&&t.tables_left<=3?` · ${t.tables_left} left`:""}${t.details?`<br>${esc(t.details)}`:""}</div></div>`).join("")}</section>`;
  box.onclick=e=>{ const b=e.target.closest("[data-book]"); if(b && R.requireLogin("book a table")) bookModal(ev, list.find(t=>t.id===b.dataset.book)); };
};
function bookModal(ev, t){
  const m=E.modal(`${head("Book "+esc(t.name))}
   <p class="small muted">${esc(ev.title)} · ${esc(E.fDate(ev.startD))}, ${esc(E.timeLabel(ev))}</p>
   <form id="tbF" style="display:grid;gap:14px" novalidate>
    <div class="field"><label for="tbN">Name for the booking</label><input class="input" id="tbN" maxlength="60" autocomplete="name"></div>
    <div class="field"><label for="tbG">Number of guests</label><input class="input" id="tbG" type="number" inputmode="numeric" min="1" max="${t.seats}" value="${t.seats}"><span class="tiny muted">This table seats up to ${t.seats}.</span></div>
    <div class="field"><label for="tbP">MTN or Airtel mobile money number</label><input class="input" id="tbP" type="tel" autocomplete="tel" placeholder="0772 123456"></div>
    <div class="field"><label for="tbD">Deposit to pay now (UGX)</label><input class="input" id="tbD" inputmode="numeric" value="${t.min_deposit.toLocaleString("en-US")}">
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-ghost btn-sm" data-dep="${t.min_deposit}">Minimum deposit</button>${t.price>t.min_deposit?`<button type="button" class="btn btn-ghost btn-sm" data-dep="${t.price}">Pay in full</button>`:""}</div></div>
    <dl class="dep-sum"><div><dt>Table price</dt><dd>${esc(E.ugx(t.price))}</dd></div><div><dt>Minimum deposit</dt><dd>${esc(E.ugx(t.min_deposit))}</dd></div><div><dt>Balance at the venue</dt><dd id="tbB"></dd></div></dl>
    <span class="err" id="tbE" role="alert"></span><button class="btn btn-primary" id="tbGo"></button>
    <p class="tiny muted">Your deposit is refunded if the event is cancelled. <a class="link" href="#terms">Terms</a></p></form>`);
  const dep=$("#tbD",m), go=$("#tbGo",m), err=$("#tbE",m);
  const sum=()=>{ const d=digits(dep.value); $("#tbB",m).textContent=d>=t.min_deposit&&d<=t.price?E.ugx(t.price-d):"–"; go.textContent=d?`Pay ${E.ugx(d)} deposit`:"Pay deposit"; };
  dep.oninput=()=>{ err.textContent=""; sum(); }; dep.onblur=()=>{ const d=digits(dep.value); if(d) dep.value=d.toLocaleString("en-US"); }; sum();
  m.addEventListener("click",e=>{ const b=e.target.closest("[data-dep]"); if(b){ dep.value=(+b.dataset.dep).toLocaleString("en-US"); err.textContent=""; sum(); } });
  $("#tbF",m).onsubmit=async e=>{ e.preventDefault(); err.textContent="";
    const name=$("#tbN",m).value.trim(), guests=digits($("#tbG",m).value), phone=$("#tbP",m).value.trim(), deposit=digits(dep.value);
    const bad = name.length<2?"Enter the name for the booking." : guests<1||guests>t.seats?`This table seats 1 to ${t.seats} people.`
      : !/^(\+?256|0)7\d{8}$/.test(phone.replace(/[\s()-]/g,""))?"Enter a Ugandan mobile money number, like 0772 123456."
      : deposit<t.min_deposit?`The minimum deposit is ${E.ugx(t.min_deposit)}.` : deposit>t.price?`The full price is ${E.ugx(t.price)}. Enter that or less.` : "";
    if(bad){ err.textContent=bad; return; }
    go.disabled=true; go.textContent="Sending the payment request…";
    const r=await T().start({table:t.id,name,guests,phone,deposit});
    if(!m.isConnected) return;
    if(r.error){ err.textContent=r.error; go.disabled=false; sum(); return; }
    payModal(r.booking, phone);
  };
}
function payModal(b, phone){
  const m=E.modal(`${head("Approve the payment")}<div id="pyB" aria-live="polite" style="display:grid;gap:14px"></div>`), box=$("#pyB",m);
  const show=()=>{
    if(b.status==="confirmed"){ $("h3",m).textContent="Your table is booked";
      box.innerHTML=`<div class="status-banner live">${I.check} Deposit of ${esc(E.ugx(b.deposit))} received</div><div><div class="small muted">Booking code</div><div class="bk-code">${esc(b.code)}</div></div>
       <p class="small">Show this code at the venue. ${b.price>b.deposit?`Balance to pay there: <b>${esc(E.ugx(b.price-b.deposit))}</b>.`:"Your table is paid in full."}</p>${b.test?`<p class="notice">${I.info}<span>Test payment. No money was taken.</span></p>`:""}<a class="btn btn-primary" href="#my-events" data-close>See my bookings</a>`; return; }
    if(b.status==="failed"){ $("h3",m).textContent="Payment not completed"; box.innerHTML=`<p class="small">The deposit wasn't paid, so the table isn't reserved. You can try again.</p><button class="btn btn-primary" data-close>Close</button>`; return; }
    if(b.status!=="pending"){ $("h3",m).textContent="We couldn't keep this table"; box.innerHTML=`<p class="small">Your payment arrived, but the table was no longer available. We will refund your deposit. Your code is <b>${esc(b.code)}</b>.</p><a class="btn btn-primary" href="#contact" data-close>Contact Evently</a>`; return; }
    box.innerHTML=`<p>We sent a request for <b>${esc(E.ugx(b.deposit))}</b> to <b>${esc(phone)}</b>. Enter your mobile money PIN on that phone to approve it.</p><p class="small muted">Your table is held for 15 minutes. You can close this window; the booking will show in <a class="link" href="#my-events">My Events</a>.</p>`;
  };
  show();
  const until=Date.parse(b.hold_until);
  const poll=async()=>{ if(!m.isConnected) return; const r=await T().check(b.id); if(!m.isConnected) return;
    if(r.booking && r.booking.status!==b.status){ b=r.booking; show(); return; }
    if(Date.now()<until) setTimeout(poll,4000); else box.innerHTML=`<p class="small">We haven't heard back about this payment. If money left your account, the booking will update in My Events.</p><a class="btn btn-primary" href="#my-events" data-close>My Events</a>`; };
  setTimeout(poll,4000);
}

/* ---------- My events ---------- */
R.myTables = async function(box){
  if(!box || !E.cloud()) return;
  let list=await T().mine(); if(!list || !list.length) return;
  // Payments that finished while the page was closed are picked up here.
  list=await Promise.all(list.map(async b=>{ if(b.status!=="pending") return b; const r=await T().check(b.id); return r.booking?Object.assign({},b,r.booking):b; }));
  list=list.filter(b=>b.status!=="failed" && !(b.status==="pending" && Date.parse(b.hold_until)<Date.now())); if(!list.length || !box.isConnected) return;
  box.innerHTML=`<section class="section"><div class="sec-head"><div><h2>Table bookings</h2></div></div><div style="display:grid;gap:10px">${list.map(b=>{ const ev=E.bySlug(b.event_slug); return `<div class="panel" style="gap:6px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><b>${ev?`<a class="link" style="color:inherit" href="#event-${esc(b.event_slug)}">${esc(ev.title)}</a>`:"Event no longer listed"}</b><span>${pill(b)}</span></div>
     <span class="small muted">${ev?`${esc(E.fDate(ev.startD))} · ${esc(ev.venue)} · `:""}${esc(b.table_name)} · ${b.guests} guest${b.guests===1?"":"s"}</span>
     ${b.status==="confirmed"?`<span class="bk-code" style="font-size:1.2rem">${esc(b.code)}</span>`:`<span class="small">Code ${esc(b.code)}</span>`}
     <span class="small">Deposit ${b.status==="pending"?"due":"paid"}: <b>${esc(E.ugx(b.deposit))}</b>${b.status==="confirmed"?` · Balance at the venue: <b>${esc(E.ugx(b.price-b.deposit))}</b>`:""}</span></div>`; }).join("")}</div></section>`;
};

/* ---------- Organizer and admin ---------- */
let current="", editing=null;
R.manageTables = async function(body, events, admin){
  if(!E.cloud()){ body.innerHTML=E.empty("Table bookings need a connection","Reconnect to the internet and reload this page."); return; }
  if(!T().ready){ body.innerHTML=E.empty("Table booking is switched off for now","Table deposits will be back once online payments are set up."); return; }
  const open=events.filter(e=>!e.isRecurring && e.verify!=="demo").sort((a,b)=>E.isActive(b)-E.isActive(a) || a.startD-b.startD);
  if(!open.length){ body.innerHTML=E.empty("No published events yet","Once an event is approved you can add tables that people reserve with a deposit."); return; }
  const slug=current=open.some(e=>e.slug===current)?current:open[0].slug;
  const again=()=>R.manageTables(body,events,admin);
  body.innerHTML=`<div class="field"><label for="mtE">Event</label><select class="input" id="mtE">${open.map(e=>`<option value="${esc(e.slug)}" ${e.slug===slug?"selected":""}>${esc(e.title)} (${esc(E.fDate(e.startD))})</option>`).join("")}</select></div><div id="mtB" style="display:grid;gap:16px"><p class="small muted">Loading…</p></div>`;
  $("#mtE",body).onchange=e=>{ current=e.target.value; editing=null; again(); };
  const box=$("#mtB",body);
  const [tables,books]=await Promise.all([T().forEvent(slug),T().bookings(slug)]);
  if(!box.isConnected) return;
  if(!tables || !books){ box.innerHTML=E.empty("Tables didn't load","Check your connection and try again."); return; }
  const ed=tables.find(t=>t.id===editing), v=k=>ed?esc(ed[k]):"", n=k=>ed?ed[k].toLocaleString("en-US"):"";
  const paid=books.filter(b=>b.status==="confirmed");
  const taken=t=>books.filter(b=>b.table_id===t.id && (b.status==="confirmed" || (b.status==="pending" && Date.parse(b.hold_until)>Date.now()))).length;
  box.innerHTML=`<div class="stats"><div class="stat"><b>${paid.length}</b><span>Tables booked</span></div><div class="stat"><b>${paid.reduce((a,b)=>a+b.guests,0)}</b><span>Guests</span></div><div class="stat"><b style="font-size:1.25rem">${esc(E.ugx(paid.filter(b=>!b.test).reduce((a,b)=>a+b.deposit,0)))}</b><span>Deposits held</span></div></div>
   ${tables.length?`<div class="table-wrap"><table class="cards"><thead><tr><th>Table</th><th>Price</th><th>Minimum deposit</th><th>Booked</th><th></th></tr></thead><tbody>${tables.map(t=>`<tr><td><b>${esc(t.name)}</b><div class="tiny muted">Seats ${t.seats}</div></td><td class="mono small" data-l="Price">${esc(E.ugx(t.price))}</td><td class="mono small" data-l="Min. deposit">${esc(E.ugx(t.min_deposit))}</td><td class="mono" data-l="Booked">${taken(t)} of ${t.quantity}</td><td><div class="row-actions"><button class="btn btn-ghost btn-sm" data-ted="${t.id}">Edit</button><button class="btn btn-danger btn-sm" data-toff="${t.id}">Stop offering</button></div></td></tr>`).join("")}</tbody></table></div>`:""}
   <form class="panel" id="mtF" novalidate><h3>${ed?"Edit "+esc(ed.name):"Add a table"}</h3><div class="form-grid">
    <div class="field"><label for="mtN">Table name</label><input class="input" id="mtN" maxlength="60" placeholder="e.g. VIP table" value="${v("name")}"></div>
    <div class="field"><label for="mtS">Seats per table</label><input class="input" id="mtS" inputmode="numeric" placeholder="8" value="${v("seats")}"></div>
    <div class="field"><label for="mtP">Price per table (UGX)</label><input class="input" id="mtP" inputmode="numeric" placeholder="1,000,000" value="${n("price")}"></div>
    <div class="field"><label for="mtD">Minimum deposit (UGX)</label><input class="input" id="mtD" inputmode="numeric" placeholder="300,000" value="${n("min_deposit")}"></div>
    <div class="field"><label for="mtQ">How many of these tables</label><input class="input" id="mtQ" inputmode="numeric" placeholder="10" value="${v("quantity")}"></div>
    <div class="field"><label for="mtX">What's included (optional)</label><input class="input" id="mtX" maxlength="200" placeholder="e.g. 2 bottles and entry for 8" value="${v("details")}"></div></div>
    <span class="err" id="mtErr" role="alert"></span><div style="display:flex;gap:8px"><button class="btn btn-primary">${ed?"Save table":"Add table"}</button>${ed?`<button type="button" class="btn btn-ghost" data-tno>Cancel</button>`:""}</div></form>
   <h3>Bookings</h3>${books.length?`<div class="table-wrap"><table class="cards"><thead><tr><th>Code</th><th>Guest</th><th>Table</th><th>Deposit</th><th>Balance</th><th>Status</th><th></th></tr></thead><tbody>${books.map(b=>`<tr><td class="mono" data-l="Code">${esc(b.code)}</td><td><b>${esc(b.name)}</b><div class="tiny muted">+${esc(b.phone)} · ${b.guests} guest${b.guests===1?"":"s"}</div></td><td data-l="Table">${esc(b.table_name)}</td><td class="mono small" data-l="Deposit">${esc(E.ugx(b.deposit))}</td><td class="mono small" data-l="Balance">${esc(E.ugx(b.price-b.deposit))}</td><td data-l="Status"><div>${pill(b)}${b.status_note?`<div class="tiny muted">${esc(b.status_note)}</div>`:""}</div></td>
     <td><div class="row-actions">${b.status==="pending"?`<button class="btn btn-ghost btn-sm" data-bchk="${b.id}">Check payment</button>`:""}${admin&&b.status==="confirmed"?`<button class="btn btn-danger btn-sm" data-badm="cancel" data-id="${b.id}">Cancel</button>`:""}${admin&&b.status==="refund_due"?`<button class="btn btn-ghost btn-sm" data-badm="refunded" data-id="${b.id}">Mark refunded</button>`:""}</div></td></tr>`).join("")}</tbody></table></div>`:`<p class="small muted">No bookings yet.</p>`}
   ${admin?`<p class="tiny muted">Evently collects the deposits. Send refunds and organizer payouts from your payment account, then mark refunds here.</p>`:`<p class="tiny muted">Evently collects the deposits and settles them with you. Contact us to cancel a booking or arrange a refund.</p>`}`;
  $("#mtF",box).onsubmit=async e=>{ e.preventDefault(); const err=$("#mtErr",box), g=id=>$(id,box).value.trim();
    const row={name:g("#mtN"),seats:digits(g("#mtS")),price:digits(g("#mtP")),min_deposit:digits(g("#mtD")),quantity:digits(g("#mtQ")),details:g("#mtX")};
    const bad=row.name.length<2?"Name the table.":row.seats<1||row.seats>100?"Enter 1 to 100 seats.":row.price<500?"Enter the table price.":row.price>1e8?"The highest price is UGX 100,000,000.":row.min_deposit<500?"The minimum deposit must be at least UGX 500.":row.min_deposit>row.price?"The minimum deposit can't be more than the price.":row.quantity<1||row.quantity>500?"Enter how many tables there are, from 1 to 500.":"";
    if(bad){ err.textContent=bad; return; }
    const fail=await T().save(ed&&ed.id, ed?row:Object.assign({event_slug:slug},row));
    if(fail){ err.textContent="The table wasn't saved. Try again."; console.warn("[Evently]",fail); return; }
    editing=null; E.toast(ed?"Table saved":"Table added"); again(); };
  box.onclick=async e=>{ const b=e.target.closest("button"); if(!b) return; const d=b.dataset;
    if(d.ted){ editing=d.ted; again(); return; }
    if("tno" in d){ editing=null; again(); return; }
    if(!d.toff && !d.bchk && !d.badm) return;
    if((d.toff || d.badm==="cancel") && !d.sure){ d.sure="1"; b.textContent=d.toff?"Tap again to stop":"Tap again to cancel"; return; }
    b.disabled=true; let msg="", fail="";
    if(d.toff){ fail=await T().save(d.toff,{active:false}); msg="No longer offered. Existing bookings stay."; }
    else if(d.bchk){ const r=await T().check(d.bchk); fail=r.error||""; msg=r.booking&&r.booking.status==="pending"?"Still waiting for the payment":"Booking updated"; }
    else { fail=await T().admin(d.id,d.badm); msg=d.badm==="cancel"?"Cancelled. The deposit is now due for refund.":"Marked as refunded"; }
    E.toast(fail||msg); again(); };
};
})();
