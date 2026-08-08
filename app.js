
const STORE="vasuki_free_subscription_v1";
const PLATFORMS={google:"Google Review",justdial:"Justdial Review",sulekha:"Sulekha Review",facebook:"Facebook Review"};
const ICONS={google:"G",justdial:"JD",sulekha:"S",facebook:"f"};

function seed(){
 const now=Date.now(), month=30*24*60*60*1000;
 return [{
  id:crypto.randomUUID(),
  ownerName:"Rahul Yadav", ownerPhone:"9999999999",
  name:"The Huts Cafe",slug:"the-huts-cafe",logo:"",
  city:"Jaipur",category:"Cafe",services:"Food, beverages, cafe service",
  plan:"monthly",firstMonthFree:true,planStart:now,planExpiry:now+month,status:"active",
  links:{google:"https://www.google.com/",justdial:"https://www.justdial.com/",sulekha:"https://www.sulekha.com/",facebook:"https://www.facebook.com/"},
  clicks:{google:0,justdial:0,sulekha:0,facebook:0},createdAt:now
 }]
}
function load(){try{const x=JSON.parse(localStorage.getItem(STORE));return Array.isArray(x)?x:seed()}catch{return seed()}}
let businesses=load(); if(!localStorage.getItem(STORE))save();
function save(){localStorage.setItem(STORE,JSON.stringify(businesses))}
function esc(s=""){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function slugify(v){return v.toLowerCase().trim().replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-")}
function toast(t){const e=document.createElement("div");e.className="toast";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)}
function cardUrl(b,p){return `${location.origin}${location.pathname}#card/${b.slug}/${p}`}
function planActive(b){if(b.plan==="lifetime")return true;return b.status==="active"&&Date.now()<=Number(b.planExpiry||0)}
function daysLeft(b){if(b.plan==="lifetime")return "Lifetime";return Math.max(0,Math.ceil((b.planExpiry-Date.now())/(864e5)))+" days left"}
function statusBadge(b){
 if(b.plan==="lifetime")return `<span class="status life">LIFETIME</span>`;
 if(!planActive(b))return `<span class="status expired">PLAN EXPIRED · ₹99 PAYMENT REQUIRED</span>`;
 const left=Math.max(0,Math.ceil((b.planExpiry-Date.now())/864e5));
 if(left<=5)return `<span class="status warning">EXPIRES IN ${left} DAY${left===1?"":"S"} · RENEW ₹99</span>`;
 return `<span class="status active">ACTIVE · ${left} DAYS LEFT</span>`;
}
function route(){const h=location.hash||"#admin";h.startsWith("#card/")?renderCard(h):renderAdmin()}

function renderAdmin(){
 const active=businesses.filter(planActive).length;
 document.getElementById("app").innerHTML=`<div class="shell">
 <header class="topbar"><div class="brand"><div class="brand-mark">V</div><div><h1>VASUKI NFC</h1><p>Review Subscription Platform</p></div></div><div class="top-actions"><button id="plansBtn" class="btn-secondary">Plans</button><button id="addBtn" class="btn-primary">+ Add Card Owner</button></div></header>
 <main class="container">
  <section class="hero"><div class="panel"><span class="eyebrow">NO PAID AI API REQUIRED</span><h2>Sell review cards on subscription.</h2><p>Every new card purchase includes the first 30 days FREE. After that, keep Google, Justdial, Sulekha and Facebook review cards active for ₹99/month, or choose ₹2,499 lifetime.</p><div class="actions"><button id="heroAdd" class="btn-primary">Create Customer</button><button id="plansHero" class="btn-secondary">View Plans</button></div></div>
  <div class="metric-grid"><div class="metric"><div class="num">${businesses.length}</div><div class="label">Card Owners</div></div><div class="metric"><div class="num">${active}</div><div class="label">Active Plans</div></div><div class="metric"><div class="num">${businesses.filter(x=>x.plan==="monthly").length}</div><div class="label">₹99 Monthly</div></div><div class="metric"><div class="num">${businesses.filter(x=>x.plan==="lifetime").length}</div><div class="label">₹2,499 Lifetime</div></div></div></section>
  <div class="section-title"><div><h3>Card Owners</h3><p>Subscription controls all review cards of that business.</p></div></div>
  <section class="business-grid">${businesses.map(renderBusiness).join("")}</section>
  <div class="section-title"><div><h3>Subscription Plans</h3><p>All supported review cards included in both plans.</p></div></div>
  ${plansHTML()}
 </main></div>`;
 bindAdmin();
}
function renderBusiness(b){
 const logo=b.logo?`<img src="${esc(b.logo)}">`:esc(b.name.slice(0,2).toUpperCase());
 return `<article class="business-card"><div class="business-head"><div class="logo-box">${logo}</div><div style="flex:1"><h4>${esc(b.name)}</h4><div class="muted">${esc(b.ownerName)} · ${esc(b.ownerPhone)} · ${esc(b.city)}</div></div>${statusBadge(b)}</div>
 <div class="owner-strip"><div><strong>${b.plan==="lifetime"?"Lifetime Plan":"Monthly Plan"}</strong><br><span>${b.plan==="lifetime"?"₹2,499 one-time":(b.firstMonthFree&&Date.now()<=b.planExpiry?"First 30 Days FREE · then ₹99/month":"₹99 / month")}</span></div><div class="row"><button class="btn-secondary edit" data-id="${b.id}">Edit</button>${b.plan==="monthly"?`<button class="btn-primary renew" data-id="${b.id}">₹99 Payment Received · Activate 30 Days</button>`:""}<button class="btn-danger delete" data-id="${b.id}">Delete</button></div></div>
 <div class="platforms">${Object.keys(PLATFORMS).map(p=>`<div class="platform"><div class="platform-top"><strong>${ICONS[p]} · ${PLATFORMS[p]}</strong><span class="muted">${b.clicks?.[p]||0} opens</span></div><small>${esc(b.links[p]||"Not configured")}</small><div class="row"><a class="btn-secondary" href="#card/${encodeURIComponent(b.slug)}/${p}">Open</a><button class="btn-secondary copy" data-url="${esc(cardUrl(b,p))}">Copy URL</button><button class="btn-secondary qr" data-id="${b.id}" data-p="${p}">QR</button></div></div>`).join("")}</div></article>`
}
function plansHTML(){return `<div class="plans"><div class="plan-card"><h4>Monthly</h4><div class="price">₹99 <small>/ month after first 30 days FREE</small></div><ul><li>First 30 days FREE with new card purchase</li><li>Google review card</li><li>Justdial review card</li><li>Sulekha review card</li><li>Facebook review card</li><li>Free smart review generator</li><li>₹99/month starts after free period</li><li>All cards stop after expiry</li></ul></div><div class="plan-card featured"><span class="plan-tag">BEST VALUE</span><h4>Lifetime</h4><div class="price">₹2,499 <small>one-time</small></div><ul><li>All supported review cards</li><li>No monthly renewal</li><li>Free smart review generator</li><li>Permanent access</li><li>Future platform cards can be added</li></ul></div></div>`}

function bindAdmin(){
 document.getElementById("addBtn").onclick=()=>openOwner();
 document.getElementById("heroAdd").onclick=()=>openOwner();
 document.getElementById("plansBtn").onclick=()=>document.querySelector(".plans").scrollIntoView({behavior:"smooth"});
 document.getElementById("plansHero").onclick=()=>document.querySelector(".plans").scrollIntoView({behavior:"smooth"});
 document.querySelectorAll(".edit").forEach(x=>x.onclick=()=>openOwner(businesses.find(b=>b.id===x.dataset.id)));
 document.querySelectorAll(".delete").forEach(x=>x.onclick=()=>{if(confirm("Delete this card owner?")){businesses=businesses.filter(b=>b.id!==x.dataset.id);save();renderAdmin()}});
 document.querySelectorAll(".renew").forEach(x=>x.onclick=()=>{const b=businesses.find(z=>z.id===x.dataset.id);const base=Math.max(Date.now(),Number(b.planExpiry||0));b.planExpiry=base+30*864e5;b.status="active";save();renderAdmin();toast("Payment marked received · plan active for 30 days")});
 document.querySelectorAll(".copy").forEach(x=>x.onclick=async()=>{await navigator.clipboard.writeText(x.dataset.url);toast("URL copied")});
 document.querySelectorAll(".qr").forEach(x=>x.onclick=()=>showQR(x.dataset.id,x.dataset.p));
}
function openOwner(existing=null){
 const b=existing||{ownerName:"",ownerPhone:"",name:"",slug:"",logo:"",city:"",category:"",services:"",plan:"monthly",links:{google:"",justdial:"",sulekha:"",facebook:""}};
 const w=document.createElement("div");w.className="modal-backdrop";w.innerHTML=`<div class="modal"><h3>${existing?"Edit Card Owner":"Add Card Owner"}</h3><div class="form-grid">
 <div class="field"><label>Owner Name</label><input id="ownerName" value="${esc(b.ownerName||"")}"></div><div class="field"><label>Owner Mobile</label><input id="ownerPhone" value="${esc(b.ownerPhone||"")}"></div>
 <div class="field"><label>Business Name</label><input id="name" value="${esc(b.name)}"></div><div class="field"><label>Unique Slug</label><input id="slug" value="${esc(b.slug)}"></div>
 <div class="field"><label>City</label><input id="city" value="${esc(b.city||"")}"></div><div class="field"><label>Category</label><input id="category" value="${esc(b.category||"")}"></div>
 <div class="field full"><label>Services / Products</label><input id="services" value="${esc(b.services||"")}"></div>
 <div class="field full"><label>Logo URL (optional)</label><input id="logo" value="${esc(b.logo||"")}"></div>
 <div class="field"><label>Plan</label><select id="plan"><option value="monthly" ${b.plan==="monthly"?"selected":""}>First 30 Days FREE → ₹99 Monthly</option><option value="lifetime" ${b.plan==="lifetime"?"selected":""}>₹2,499 Lifetime</option></select></div>
 <div class="field"><label>Plan Status</label><select id="status"><option value="active" ${b.status!=="expired"?"selected":""}>Active</option><option value="expired" ${b.status==="expired"?"selected":""}>Expired</option></select></div>
 <div class="field full"><label>Google Review Link</label><input id="google" value="${esc(b.links.google||"")}"></div>
 <div class="field full"><label>Justdial Link</label><input id="justdial" value="${esc(b.links.justdial||"")}"></div>
 <div class="field full"><label>Sulekha Link</label><input id="sulekha" value="${esc(b.links.sulekha||"")}"></div>
 <div class="field full"><label>Facebook Link</label><input id="facebook" value="${esc(b.links.facebook||"")}"></div></div>
 <div class="modal-footer"><button id="cancel" class="btn-secondary">Cancel</button><button id="saveOwner" class="btn-primary">${existing?"Save Changes":"Create Customer"}</button></div></div>`;
 document.body.appendChild(w);
 const name=w.querySelector("#name"),slug=w.querySelector("#slug"); if(!existing)name.oninput=()=>slug.value=slugify(name.value);
 w.querySelector("#cancel").onclick=()=>w.remove();
 w.querySelector("#saveOwner").onclick=()=>{
  const plan=w.querySelector("#plan").value, status=w.querySelector("#status").value, now=Date.now();
  const o={id:existing?.id||crypto.randomUUID(),ownerName:w.querySelector("#ownerName").value.trim(),ownerPhone:w.querySelector("#ownerPhone").value.trim(),name:name.value.trim(),slug:slug.value.trim()||slugify(name.value),logo:w.querySelector("#logo").value.trim(),city:w.querySelector("#city").value.trim(),category:w.querySelector("#category").value.trim(),services:w.querySelector("#services").value.trim(),plan,status,firstMonthFree:existing?.firstMonthFree ?? true,planStart:existing?.planStart||now,planExpiry:plan==="lifetime"?null:(existing?.plan==="monthly"&&existing?.planExpiry?existing.planExpiry:now+30*864e5),links:{google:w.querySelector("#google").value.trim(),justdial:w.querySelector("#justdial").value.trim(),sulekha:w.querySelector("#sulekha").value.trim(),facebook:w.querySelector("#facebook").value.trim()},clicks:existing?.clicks||{google:0,justdial:0,sulekha:0,facebook:0},createdAt:existing?.createdAt||now};
  if(!o.name||!o.ownerName){toast("Owner and business name required");return}
  if(businesses.some(x=>x.slug===o.slug&&x.id!==o.id)){toast("Slug already exists");return}
  if(existing)businesses=businesses.map(x=>x.id===o.id?o:x);else businesses.unshift(o);save();w.remove();renderAdmin();toast("Customer saved")
 }
}

function histKey(b,p){return `vasuki_reviews_${b.slug}_${p}`}
function history(b,p){try{return JSON.parse(localStorage.getItem(histKey(b,p)))||[]}catch{return[]}}
function norm(t){return t.toLowerCase().replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim()}
function overlap(a,b){const A=new Set(norm(a).split(" ").filter(Boolean)),B=new Set(norm(b).split(" ").filter(Boolean));if(!A.size||!B.size)return 0;let i=0;A.forEach(x=>{if(B.has(x))i++});return i/new Set([...A,...B]).size}
function storeReview(b,p,t){const h=history(b,p);h.unshift(t);localStorage.setItem(histKey(b,p),JSON.stringify(h.slice(0,150)))}
function smartReview(exp,b,tone,p){
 const old=history(b,p), cleaned=exp.trim().replace(/\s+/g," ");
 const intro=[
  `I had a positive experience with ${b.name}.`,
  `My experience with ${b.name} was smooth and pleasant.`,
  `I recently used ${b.name} and had a good overall experience.`,
  `${b.name} left a positive impression on me.`,
  `I was satisfied with my experience with ${b.name}.`,
  `My overall experience with ${b.name} was quite good.`,
  `I had a pleasant experience dealing with ${b.name}.`,
  `${b.name} provided a smooth experience based on my visit.`
 ];
 const bridge=[
  "What I appreciated most was",
  "One thing that stood out to me was",
  "I especially liked that",
  "A highlight of the experience was",
  "From my experience,",
  "I was particularly happy that",
  "The part I appreciated was",
  "What worked well for me was"
 ];
 const ending={
 natural:["Overall, I was satisfied and would consider choosing them again.","Overall, the experience was positive and I would be happy to return.","I left with a good impression and was satisfied with the experience.","It was a smooth experience overall and met my expectations."],
 professional:["Overall, the experience was well managed and satisfactory.","The overall experience felt professional and met my expectations.","I appreciated the smooth process and satisfactory experience.","Overall, the service experience was clear and well handled."],
 friendly:["Really happy with the experience and I would gladly come back.","A nice experience overall and I would happily choose them again.","I enjoyed the experience and left with a positive impression.","Happy with how the experience went overall."],
 short:["Good experience overall and I was satisfied.","A smooth and positive experience.","Satisfied with the overall experience.","Good experience and a positive impression."]
 };
 let candidates=[];
 for(const a of intro)for(const m of bridge)for(const z of (ending[tone]||ending.natural)){
   candidates.push(`${a} ${m} ${cleaned.charAt(0).toLowerCase()+cleaned.slice(1)} ${z}`.replace(/\s+/g," "));
 }
 candidates=candidates.sort(()=>Math.random()-.5);
 for(const c of candidates){
   if(!old.some(x=>norm(x)===norm(c)||overlap(x,c)>=.72)){storeReview(b,p,c);return c}
 }
 const fallback=`${intro[Math.floor(Math.random()*intro.length)]} ${cleaned} ${ending[tone]?.[Math.floor(Math.random()*ending[tone].length)]||ending.natural[0]}`;
 storeReview(b,p,fallback);return fallback
}

function renderCard(hash){
 const [slug,p]=hash.replace("#card/","").split("/"),b=businesses.find(x=>x.slug===decodeURIComponent(slug));
 if(!b||!PLATFORMS[p]){document.getElementById("app").innerHTML=`<div class="review-wrap"><div class="review-page"><h1>Card not found</h1></div></div>`;return}
 b.clicks[p]=(b.clicks[p]||0)+1;save();
 const logo=b.logo?`<img src="${esc(b.logo)}">`:esc(b.name.slice(0,2).toUpperCase());
 if(!planActive(b)){
 document.getElementById("app").innerHTML=`<div class="review-wrap"><main class="review-page">
 <div class="powered-strip"><div class="mini-v">V</div><div><strong>Powered by Vasuki NFC</strong><small>Smart Review Technology</small></div></div>
 <div class="review-logo">${logo}</div><h1>${esc(b.name)}</h1>
 <div class="locked">
   <div class="expired-icon">!</div>
   <h2>Plan Expired</h2>
   <p class="locked-main">This review card is currently locked because the 30-day subscription has ended.</p>
   <div class="renew-price">₹99 <small>/ next 30 days</small></div>
   <p>Payment is required to reactivate this business's Google, Justdial, Sulekha and Facebook review cards.</p>
   <div class="locked-note">Review generator and review-platform button will remain disabled until Vasuki NFC confirms payment.</div>
 </div>
 <footer class="vasuki-footer"><div class="mini-v">V</div><div><strong>VASUKI NFC</strong><span>Review Card Subscription Platform</span></div></footer>
 </main></div>`;
 return
}
 const target=b.links[p];
 document.getElementById("app").innerHTML=`<div class="review-wrap"><main class="review-page"><div class="powered-strip"><div class="mini-v">V</div><div><strong>Powered by Vasuki NFC</strong><small>Smart Review Technology</small></div></div><div class="review-logo">${logo}</div><span class="eyebrow">${ICONS[p]} ${PLATFORMS[p]}</span><h1>${esc(b.name)}</h1><p>${esc(b.category||"")} ${b.city?"· "+esc(b.city):""}<br>Tell us about your real experience and our free smart generator will help you write a natural review.</p>
 <section class="ai-box"><div class="ai-head"><div><span class="ai-kicker">VASUKI SMART REVIEW</span><h2>Create a unique draft</h2></div><span class="free-badge">FREE ENGINE</span></div><label class="experience-label">What was your experience?</label><textarea id="exp" class="experience-input" rows="5" placeholder="Example: service fast thi, staff helpful tha aur product quality achi thi."></textarea><div class="ai-options"><select id="tone" class="review-select"><option value="natural">Natural</option><option value="professional">Professional</option><option value="friendly">Friendly</option><option value="short">Short</option></select><button id="gen" class="btn-primary">✦ Generate Review</button></div><div id="generated" class="generated hide"><div class="generated-head"><span>Review draft</span><span>Duplicate checked ✓</span></div><textarea id="out" class="generated-review" rows="7"></textarea><div class="generated-actions"><button id="again" class="btn-secondary">↻ New Version</button><button id="copy" class="btn-primary">Copy Review</button></div><p class="note">Please use only text that correctly reflects your genuine experience.</p></div></section>
 <div class="platform-cta">${target?`<a class="btn-primary review-btn" href="${esc(target)}" target="_blank" rel="noopener">Continue to ${PLATFORMS[p]} →</a>`:`<button class="btn-secondary review-btn" disabled>Review link not configured</button>`}</div><div class="qrbox"><canvas id="qr"></canvas></div><div class="tiny">Permanent NFC / QR URL<br><span class="code">${esc(cardUrl(b,p))}</span></div><footer class="vasuki-footer"><div class="mini-v">V</div><div><strong>VASUKI NFC</strong><span>Smart Review Cards · First Month FREE · then ₹99/month · ₹2,499 Lifetime</span></div></footer></main></div>`;
 setTimeout(()=>QRiousRender("qr",cardUrl(b,p),155),30);
 const exp=document.getElementById("exp"),tone=document.getElementById("tone"),gen=document.getElementById("gen"),wrap=document.getElementById("generated"),out=document.getElementById("out");
 const run=()=>{if(exp.value.trim().length<8){toast("Please write your real experience first");return}out.value=smartReview(exp.value,b,tone.value,p);wrap.classList.remove("hide")};
 gen.onclick=run;document.getElementById("again").onclick=run;document.getElementById("copy").onclick=async()=>{await navigator.clipboard.writeText(out.value);toast("Review copied")}
}
function QRiousRender(id,text,size){
 const c=document.getElementById(id);
 if(!c)return;
 if(window.QRCode && typeof QRCode.toCanvas==="function"){
   QRCode.toCanvas(c,text,{width:size,margin:1,errorCorrectionLevel:"M"},(err)=>{
     if(err) showQRFallback(c,text,size);
   });
 }else{
   showQRFallback(c,text,size);
 }
}
function showQRFallback(canvas,text,size){
 const box=canvas.parentElement;
 if(!box)return;
 canvas.style.display="none";
 let img=box.querySelector(".qr-fallback-img");
 if(!img){
   img=document.createElement("img");
   img.className="qr-fallback-img";
   img.alt="Review card QR code";
   img.width=size;
   img.height=size;
   box.appendChild(img);
 }
 img.src="https://api.qrserver.com/v1/create-qr-code/?size="+size+"x"+size+"&margin=8&data="+encodeURIComponent(text);
}
function showQR(id,p){const b=businesses.find(x=>x.id===id),w=document.createElement("div"),url=cardUrl(b,p);w.className="modal-backdrop";w.innerHTML=`<div class="modal" style="max-width:420px;text-align:center"><h3>${esc(b.name)}</h3><p>${PLATFORMS[p]}</p><div class="qrbox"><canvas id="mqr"></canvas></div><p class="code">${esc(url)}</p><div class="modal-footer"><button id="x" class="btn-secondary">Close</button><button id="dl" class="btn-primary">Download QR</button></div></div>`;document.body.appendChild(w);QRiousRender("mqr",url,245);w.querySelector("#x").onclick=()=>w.remove();w.querySelector("#dl").onclick=()=>{
 const canvas=w.querySelector("#mqr");
 const fallback=w.querySelector(".qr-fallback-img");
 const a=document.createElement("a");
 if(canvas && canvas.style.display!=="none"){
   a.href=canvas.toDataURL("image/png");
   a.download=`${b.slug}-${p}.png`;
   a.click();
 }else if(fallback){
   window.open(fallback.src,"_blank");
   toast("QR opened. Save the image from the new tab.");
 }else{
   toast("QR is still loading");
 }
}}
window.addEventListener("hashchange",route);route();
