(function(){
const $=s=>document.querySelector(s);
const flag=cc=>String.fromCodePoint(...[...cc].map(c=>127397+c.charCodeAt(0)));
const CAST=[["Shameik Moore","Miles Morales"],["Hailee Steinfeld","Gwen Stacy"],["Oscar Isaac","Miguel O'Hara"],["Brian Tyree Henry","Jeff Morales"],["Luna Lauren Velez","Rio Morales"],["Jake Johnson","Peter B. Parker"]];
let st={cc:"EG",lang:"ar",cat:"all",page:"shop",cart:{}};
try{const s=JSON.parse(localStorage.getItem("sm_state")||"{}");if(s.cc&&C[s.cc])st.cc=s.cc;if(s.lang)st.lang=s.lang;if(s.cart)st.cart=s.cart}catch(e){}
{const q=new URLSearchParams(location.search);const k=(q.get("cc")||"").toUpperCase();if(C[k]){st.cc=k;st.lang=C[k].langs[0]}if(q.get("lang")&&LANGS[q.get("lang")]&&C[st.cc].langs.includes(q.get("lang")))st.lang=q.get("lang")}
function save(){try{localStorage.setItem("sm_state",JSON.stringify({cc:st.cc,lang:st.lang,cart:st.cart}))}catch(e){}}
const t=k=>(T[st.lang]&&T[st.lang][k])||T.en[k];
const cn=()=>C[st.cc];
const localLang=()=>cn().langs[0];
function regionName(cc,l){try{return new Intl.DisplayNames([l],{type:"region"}).of(cc)}catch(e){return cc}}
function price(usd){const c=cn();const step=c.rate>=1000?100:c.rate>=40?5:c.rate>=2?1:.5;let v=Math.round(usd*c.rate/step)*step;if(v<step)v=step;return v}
function fmt(v){const c=cn();const loc=st.lang===localLang()?c.loc:(st.lang==="en"?"en-US":st.lang);const dec=(c.cur==="KRW")?0:(v%1?2:0);try{return new Intl.NumberFormat(loc,{style:"currency",currency:c.cur,minimumFractionDigits:dec,maximumFractionDigits:dec}).format(v)}catch(e){return v+" "+c.cur}}
function art(p){const a=p.c1,b=p.c2;const web='<g stroke="#000" stroke-opacity=".5" stroke-width="1" fill="none">';
switch(p.type){
case"mask":return`<svg viewBox="0 0 200 170"><ellipse cx="100" cy="88" rx="58" ry="72" fill="${a}"/><g stroke="#000" stroke-opacity=".55" fill="none"><path d="M100 16v144M42 88h116M56 40q44 30 88 0M56 136q44-30 88 0M70 24q-22 64 0 128M130 24q22 64 0 128"/></g><path d="M62 78q16-24 36-6l-4 26q-24 6-32-20zM138 78q-16-24-36-6l4 26q24 6 32-20z" fill="${b}" stroke="#000" stroke-width="4"/></svg>`;
case"figure":return`<svg viewBox="0 0 200 170"><rect x="50" y="152" width="100" height="10" rx="4" fill="#444"/><circle cx="100" cy="28" r="17" fill="${a}"/><path d="M82 48h36l10 52h-14l-4 52h-12l-4-44-4 44H78l-4-52H60z" fill="${a}"/><path d="M82 48h36v26H82z" fill="${b}" opacity=".75"/><path d="M82 48L56 78M118 48l26 30" stroke="${a}" stroke-width="12" stroke-linecap="round"/><path d="M93 24l5 6M107 24l-5 6" stroke="#fff" stroke-width="4"/></svg>`;
case"book":return`<svg viewBox="0 0 200 170"><rect x="52" y="10" width="96" height="150" rx="5" fill="${a}"/><rect x="52" y="10" width="10" height="150" fill="#000" opacity=".35"/><circle cx="108" cy="70" r="26" fill="${b}"/><g stroke="#000" stroke-opacity=".6" fill="none"><path d="M108 44v52M82 70h52M90 52l36 36M126 52L90 88"/></g><rect x="72" y="122" width="64" height="8" rx="3" fill="#fff"/><rect x="82" y="138" width="44" height="6" rx="3" fill="#fff" opacity=".7"/></svg>`;
case"tshirt":return`<svg viewBox="0 0 200 170"><path d="M70 14l-48 28 16 34 22-10v90h80V66l22 10 16-34-48-28q-10 14-30 14T70 14z" fill="${a}"/><circle cx="100" cy="86" r="26" fill="${b}"/><g stroke="#000" stroke-opacity=".6" fill="none"><path d="M100 60v52M74 86h52M82 68l36 36M118 68L82 104"/></g></svg>`;
case"hoodie":return`<svg viewBox="0 0 200 170"><path d="M70 12l-52 30 12 80 24-4 4 40h84l4-40 24 4 12-80-52-30q-4 22-30 22T70 12z" fill="${a}"/><path d="M70 12q30 40 60 0" fill="#000" opacity=".35"/><rect x="78" y="112" width="44" height="28" rx="6" fill="${b}" opacity=".85"/><circle cx="100" cy="76" r="18" fill="${b}"/></svg>`;
case"cap":return`<svg viewBox="0 0 200 170"><path d="M40 112q0-72 66-72t66 72z" fill="${a}"/><path d="M40 112h148q10 0 6 10-10 14-50 14H60q-26 0-20-24z" fill="${b}"/><circle cx="106" cy="82" r="18" fill="${b}"/><g stroke="#000" stroke-opacity=".6" fill="none"><path d="M106 66v32M90 82h32"/></g></svg>`}
return""}
function productName(p){return p.n[st.lang]||p.n.en}
function cartCount(){return Object.values(st.cart).reduce((a,b)=>a+b,0)}
function cartTotal(){return Object.entries(st.cart).reduce((s,[id,q])=>{const p=P.find(x=>x.id==id);return s+(p?price(p.usd)*q:0)},0)}
function toast(m){const e=$("#toast");e.textContent=m;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,3500)}
function renderChrome(){
document.documentElement.lang=st.lang;document.documentElement.dir=RTL.includes(st.lang)?"rtl":"ltr";
$("#brand").textContent=t("brand");
$("#nShop").textContent=t("shop");$("#nCin").textContent=t("cinemas");$("#nFilms").textContent=t("films");
$("#lblCountry").textContent=t("country");$("#lblLang").textContent=t("language");$("#cartLbl").textContent=t("cart");
$("#heroT").textContent=t("heroT");$("#heroS").textContent=t("heroS");$("#footer").textContent=t("footer");
{const f=F.find(x=>x.id===569094);const ft=$("#feature");
if(ft){ft.innerHTML=`<div class="fwrap"><span class="fyear">${t("films")} · ${f.y}${f.up?" · "+t("upcoming"):""}</span><h2 class="ftitle">${f.t[st.lang]||f.t.en}</h2><a class="btn" href="https://www.themoviedb.org/movie/${f.slug}" target="_blank" rel="noopener">${t("details")}</a></div>`}}
$("#dTitle").textContent=t("cart");$("#dTot").textContent=t("total");$("#checkout").textContent=t("checkout");
document.title=t("brand")+" | "+t(st.page==="shop"?"shop":st.page);
document.querySelectorAll("nav a").forEach(a=>{const on=a.dataset.p===st.page;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
$("#dClose").setAttribute("aria-label",t("close"));
const cs=$("#country");cs.innerHTML="";
["arab","asia","west","europe"].forEach(g=>{const og=document.createElement("optgroup");og.label=GROUPS[g][st.lang]||GROUPS[g].en;
Object.keys(C).filter(k=>C[k].g===g).forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=regionName(k,st.lang)+" ("+C[k].cur+")";if(k===st.cc)o.selected=true;og.appendChild(o)});cs.appendChild(og)});
const ls=$("#lang");ls.innerHTML="";cn().langs.forEach(l=>{const o=document.createElement("option");o.value=l;o.textContent=LANGS[l];if(l===st.lang)o.selected=true;ls.appendChild(o)});
$("#langWrap").style.display=cn().langs.length>1?"":"none";
$("#cartCount").textContent=cartCount()}
function renderCart(){const b=$("#dBody");const ids=Object.keys(st.cart);b.innerHTML=ids.length?"":`<p>${t("empty")}</p>`;
ids.forEach(id=>{const p=P.find(x=>x.id==id);if(!p)return;const q=st.cart[id];const d=document.createElement("div");d.className="item";d.innerHTML=`<span>${productName(p)}<br><small>${t("qty")}: ${q} × ${fmt(price(p.usd))}</small></span><span>${fmt(price(p.usd)*q)} <button data-r="${id}">${t("remove")}</button></span>`;b.appendChild(d)});
b.querySelectorAll("[data-r]").forEach(x=>x.onclick=()=>{delete st.cart[x.dataset.r];save();renderCart();renderChrome()});
$("#dSum").textContent=fmt(cartTotal())}
function viewShop(){const cats=["all","books","figures","masks","clothing"];
let h=`<h2>${t("storeT")} · ${regionName(st.cc,st.lang)}</h2><p class="shopnote">${t("shopNote")}</p><p class="shopnote">${t("shopNote2")}</p><div class="chips">`+cats.map(c=>`<button class="chip ${st.cat===c?"on":""}" data-c="${c}">${t(c)}</button>`).join("")+`</div><div class="grid">`;
P.filter(p=>st.cat==="all"||p.cat===st.cat).forEach(p=>{const im=IMG[p.id];
h+=`<div class="card"><div class="img photo">${im?`<img src="${im.f}" alt="${productName(p)}" loading="lazy">`:art(p)}</div><div class="body"><h3>${productName(p)}</h3><div class="price">${fmt(price(p.usd))}</div><button class="btn push" data-a="${p.id}">${t("add")}</button>${im?`<div class="src">${t("photo")}: <a href="${im.u}" target="_blank" rel="noopener">${im.s}</a></div>`:""}</div></div>`});
$("#view").innerHTML=h+"</div>";
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{st.cat=b.dataset.c;viewShop()});
document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{st.cart[b.dataset.a]=(st.cart[b.dataset.a]||0)+1;save();renderChrome();toast("✓ "+productName(P.find(x=>x.id==b.dataset.a)))})}
function viewCinemas(){const c=cn(),loc=localLang()===st.lang;const shows=[F.find(f=>f.id===969681),F.find(f=>f.id===569094),F.find(f=>f.id===634649)];
const times=[["13:15","16:00","19:30","22:15"],["12:00","15:10","18:20","21:30"],["14:30","17:45","20:50","23:30"]];
const xNote=st.lang==="en"||st.lang==="ar"?"":`<p class="note" lang="en">${T.en.cinemaNote}</p>`;
let h=`<h2>${t("cinemaT")} ${regionName(st.cc,st.lang)}</h2><p class="cinemasub">${t("cinemaSub")}</p><p class="note">${t("nowShowing")}</p><p class="note">${t("cinemaNote")}</p>`+xNote;
c.cc.forEach((x,i)=>{h+=`<div class="cin"><h3>${loc?x[1]:x[0]}</h3><div class="sub">${loc?x[3]:x[2]} · ${t("ticket")}: <b>${fmt(x[4])}</b></div>`;
shows.forEach((f,j)=>{const tm=times[(i+j)%3];const fn=f.t[st.lang]||f.t.en;const cnm=loc?x[1]:x[0];h+=`<div class="show"><b>${fn}</b><span>${t("showtimes")}:</span>`+tm.map(z=>`<button class="time" data-t="1" aria-label="${fn} · ${cnm} · ${z}">${z}</button>`).join("")+`</div>`});h+="</div>"});
$("#view").innerHTML=h;document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>toast(t("demoBook")))}
function viewFilms(){const cc=st.cc;
let h=`<h2>${t("filmsT")}</h2><p class="note">${t("filmsS")}</p>`;
h+=`<h3 class="casth">${t("castT")} · ${(F.find(x=>x.id===569094).t[st.lang])||"Spider-Man: Across the Spider-Verse"}</h3><div class="cast">`+CAST.map(x=>`<div class="cst"><b>${x[0]}</b><span>${x[1]} (voice)</span></div>`).join("")+`</div><p class="note">Cast: <a href="https://www.themoviedb.org/movie/569094-spider-man-across-the-spider-verse/cast" target="_blank" rel="noopener">TMDB</a></p><div class="grid">`;
[...F].sort((a,b)=>a.y-b.y).forEach(f=>{const n=f.t[st.lang]||f.t.en;const prov=(W[cc]&&W[cc][f.id])||[];
h+=`<div class="card"><div class="poster" style="background:linear-gradient(160deg,${f.c},#0b0b14)"><span class="yr">${f.y}${f.up?` <b class="up">${t("upcoming")}</b>`:""}</span><h3>${n}</h3></div><div class="body"><a class="btn" target="_blank" rel="noopener" href="https://www.themoviedb.org/movie/${f.slug}">${t("details")}</a><div class="provs">${prov.length?prov.map(p=>`<a class="prov" target="_blank" rel="noopener" href="${p[1]}">${p[0]}</a>`).join(""):`<span class="noprov">${t("noProv")}</span>`}</div></div></div>`});
$("#view").innerHTML=h+"</div>"}
function render(){const p=(location.hash||"#shop").slice(1);st.page=["shop","cinemas","films"].includes(p)?p:"shop";renderChrome();({shop:viewShop,cinemas:viewCinemas,films:viewFilms})[st.page]();renderCart()}
function syncUrl(){try{const q=new URLSearchParams(location.search);q.set("cc",st.cc);q.set("lang",st.lang);history.replaceState(null,"","?"+q.toString()+location.hash)}catch(e){}}
$("#country").onchange=e=>{st.cc=e.target.value;if(!cn().langs.includes(st.lang))st.lang=localLang();else st.lang=localLang();save();syncUrl();render()};
$("#lang").onchange=e=>{st.lang=e.target.value;save();syncUrl();render()};
let lastFocus=null;
const drawerEl=$("#drawer");
function drawerFocusables(){return [...drawerEl.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')]}
function openDrawer(){renderCart();lastFocus=document.activeElement;drawerEl.hidden=false;$("#dClose").focus()}
function closeDrawer(){drawerEl.hidden=true;if(lastFocus&&lastFocus.focus)lastFocus.focus()}
$("#cartBtn").onclick=openDrawer;
$("#dClose").onclick=closeDrawer;
drawerEl.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();closeDrawer();return}if(e.key!=="Tab")return;const f=drawerFocusables();if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
$("#checkout").onclick=()=>{if(!cartCount())return;st.cart={};save();$("#drawer").hidden=true;render();toast(t("demoOrder"))};
window.addEventListener("hashchange",render);
if(!cn().langs.includes(st.lang))st.lang=localLang();
syncUrl();
render();
})();
