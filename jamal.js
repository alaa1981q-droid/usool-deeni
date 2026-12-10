/* jamal.js (v31.1) — تجميل جنّتي (طلب الشيخ: «كلهم عجبوني»). نصوص Claude — يراجعها الشيخ.
   ١ 🕊️ حمامة رفيقة على الواجهة: تسلّم على الطفل باسمه وتدلّه على عمله القادم.
   ٢ 🎨 أيقونات مرسومة مجسّمة لبطاقات الواجهة بدل الإيموجي.
   ٣ 🌙 الواجهة تتزيّن بالمناسبة: رمضان فوانيس، العيد بالونات، الفرح أضواء، الحزن هدوء بلا زينة (City3D.occ/fest).
   ٤ 🌳 شجرة أعمالي اليوم: كل عمل صالح (Aamal.d.gToday) يُنبت ثمرته على الشجرة.
   ٥ ✨ انتقال ناعم بين الشاشات.
   ٦ 📖 آية اليوم: من آيات الكتاب نفسها (STAGES، نصّها كما في الكتاب) + تلاوة عبد الباسط من everyayah + قراءة بالصوت.
   ٧ 🏆 شاشة الفرحة: أشعّة ذهبية وميدالية تنزل.
   ٨ 🔤 خط الآيات أكبر وأوضح. */
(function(){
const $q=s=>document.querySelector(s),AR=n=>typeof ar=='function'?ar(n):n;
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const dk=()=>new Date().toDateString();
const nick=()=>{try{return (window.OnlineAPI&&OnlineAPI.profile&&OnlineAPI.profile.nick)||state.nick||''}catch(e){return ''}};
const JK='usul5_jamal_v1';let J={};try{J=JSON.parse(localStorage.getItem(JK)||'{}')||{}}catch(e){J={}}
const jsv=()=>{try{localStorage.setItem(JK,JSON.stringify(J))}catch(e){}};
const onHome=()=>{const h=$q('#home');return h&&h.classList.contains('on')&&!$q('.modal.on')};

/* ---------- الشكل ---------- */
const css=document.createElement('style');css.textContent=`
@keyframes jmIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.screen.on{animation:jmIn .32s cubic-bezier(.2,.8,.3,1) both}
html.lowfx .screen.on{animation:none}
@media (prefers-reduced-motion:reduce){.screen.on,.jmdove,.jmdove *,.jmocc i,.celebrate .in::before{animation:none!important}}
.ayah{font-size:27px;line-height:2.3}
/* أيقونات */
#home .cup.jmi,#home .fl.jmi{display:flex;align-items:center;justify-content:center}
#home .jmi svg{width:44px;height:44px;filter:drop-shadow(0 3px 0 rgba(0,0,0,.12))}
#home .wjtile .jmi svg{width:48px;height:48px}
/* الصف: شجرة + آية */
#home .jmtile{display:flex;flex-direction:column;align-items:center;gap:2px;border:1.5px solid var(--d);border-radius:18px;padding:6px 6px 8px;font:inherit;text-align:center;
 background:linear-gradient(160deg,#fff,var(--c));box-shadow:0 5px 0 var(--d),0 8px 14px rgba(0,0,0,.07),inset 0 2px 0 #fff;color:#21402f}
#home .jmtile:active{transform:translateY(3px);box-shadow:0 2px 0 var(--d)}
#home .jmtile b{font-size:15.5px;line-height:1.3}#home .jmtile small{font-size:12.5px;font-weight:700;color:#4b5f55;line-height:1.35}
#jmTree{--c:#e9f9e4;--d:#9fd68f}#jmAyah{--c:#fff6dc;--d:#e8c46a}
#jmTree svg{width:96px;height:78px}
#jmAyah .aq{font-family:'Amiri Quran','Amiri',serif;font-size:16px;line-height:1.9;color:#0b3d27;max-height:3.9em;overflow:hidden;padding:0 2px}
#jmAyah .aq b{font-size:inherit}
.jmbig{font-family:'Amiri Quran','Amiri',serif;font-size:28px;line-height:2.3;color:#0b3d27;background:linear-gradient(180deg,#fffdf3,#fff6dc);border:2px solid #e8c46a;border-radius:18px;padding:10px 12px;margin:8px 0;box-shadow:0 4px 0 #e8c46a,inset 0 2px 0 #fff}
.jmbig sup{font-family:Tajawal,sans-serif;font-size:13px;color:var(--green);font-weight:800}
.jmfn{border-top:1px solid #e5dcc0;margin-top:8px;padding-top:4px;font-size:13px;color:#6a5a2a;text-align:right}
.jmrow{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}
.jmchip{display:flex;align-items:center;gap:4px;padding:4px 10px;border-radius:14px;background:#f3fbef;border:1.5px solid #bfe2b2;box-shadow:0 3px 0 #bfe2b2;font-size:14px;font-weight:700}
.jmchip.no{background:#f4f4f4;border-color:#ddd;box-shadow:0 3px 0 #ddd;color:#888}
/* الحمامة */
.jmdove{position:fixed;left:10px;bottom:14px;z-index:30;width:62px;height:62px;border:0;background:none;padding:0;animation:jmFly 3.2s ease-in-out infinite;cursor:pointer}
.jmdove[hidden]{display:none}
/* v44.0 الشيخ: «الحمامة على اليمين بين اسمي وآخر خيار، والصفحة لا تطول» → داخل سطر الإصدار يمينًا، لا تحتاج فراغًا */
#verLine{position:relative;min-height:30px}.jmdove.inl{position:absolute;left:auto;right:2px;bottom:auto;top:-12px;width:52px;height:52px;z-index:2}.jmdove.inl svg{width:52px;height:52px}.jmbub.inl{border-radius:18px 18px 4px 18px}
.jmdove svg{width:62px;height:62px;filter:drop-shadow(0 5px 4px rgba(0,0,0,.18))}
.jmdove .w{transform-origin:30px 30px;animation:jmFlap .5s ease-in-out infinite alternate}
@keyframes jmFly{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes jmFlap{from{transform:rotate(8deg)}to{transform:rotate(-22deg)}}
.jmbub{position:fixed;left:76px;bottom:22px;z-index:30;max-width:calc(100vw - 96px);background:#fff;border:2px solid #a9d8f5;border-radius:18px 18px 18px 4px;padding:8px 12px;
 font-size:13.5px;font-weight:700;color:#1d3e5e;box-shadow:0 4px 0 #a9d8f5,0 8px 18px rgba(0,0,0,.12);text-align:right;line-height:1.45;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer;animation:popin .4s cubic-bezier(.2,1.6,.4,1)}
.jmbub[hidden]{display:none}#modal.on~.jmdove,#modal.on~.jmbub,.celebrate.on~.jmdove,.celebrate.on~.jmbub{display:none}.jmbub .go{display:inline;margin-right:4px;color:#1d7a46;font-weight:900}
/* زينة المناسبات */
.jmocc{position:relative;z-index:2;display:inline-block;margin:2px auto 4px;padding:3px 14px;border-radius:16px;font-weight:900;font-size:14.5px;background:rgba(255,255,255,.88);box-shadow:0 3px 0 rgba(0,0,0,.12);color:#5a3c00}
.jmdeco{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}
.jmdeco i{position:absolute;font-style:normal;top:-4px;animation:jmSw 2.6s ease-in-out infinite alternate;transform-origin:50% 0}
.jmdeco i::before{content:'';position:absolute;left:50%;top:-30px;height:30px;border-left:1.5px solid #b98a2a}
@keyframes jmSw{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.jmdeco .bl{top:auto;bottom:-40px;animation:jmUp 9s linear infinite}.jmdeco .bl::before{display:none}
@keyframes jmUp{from{transform:translateY(0)}to{transform:translateY(-330px)}}
.hero.jm-sad .hsky .hsun,.hero.jm-sad .hsky .rbow,.hero.jm-sad .hsky .fl,.hero.jm-sad .hsky .sp{display:none}
.hero.jm-sad{filter:saturate(.55)}
.hero.jm-sad .jmocc{background:#2b2b2b;color:#fff}
.hero.jm-ram .jmocc{background:#1f3b73;color:#ffe08a}
.jmocc.tap{cursor:pointer}.jmocc.tap::after{content:' ‹';opacity:.6}.hero.jm-next .jmocc{background:#fff7d6;color:#7a5200}.hero.jm-hij .jmocc{font-size:13.5px}
.jmhij{position:relative;z-index:2;display:block;width:max-content;max-width:94%;margin:0 auto 4px;padding:2px 12px;border-radius:12px;font-weight:900;font-size:14px;color:#1d5a36;background:rgba(255,255,255,.8);box-shadow:0 2px 0 rgba(0,0,0,.1)}
.hero.jm-nat .jmocc{background:#e9f8ee;color:#14663a;border:2px solid #1f9d5c}
/* الفرحة */
.celebrate .in{position:relative;overflow:hidden;box-shadow:0 0 0 4px #fff3c4,0 0 40px 10px rgba(255,210,80,.55)}
.celebrate .in>*{position:relative;z-index:1}
.celebrate .in::before{content:'';position:absolute;left:50%;top:70px;width:620px;height:620px;margin:-310px 0 0 -310px;z-index:0;
 background:repeating-conic-gradient(rgba(255,205,70,.28) 0 10deg,transparent 10deg 20deg);border-radius:50%;animation:jmRot 14s linear infinite}
@keyframes jmRot{to{transform:rotate(360deg)}}
.celebrate .medal{display:table;margin:0 auto;animation:jmDrop .9s cubic-bezier(.3,1.5,.5,1) both,swing 1.2s ease-in-out .9s infinite!important;filter:drop-shadow(0 0 14px rgba(255,200,40,.9))}
@keyframes jmDrop{from{transform:translateY(-160px) scale(.4);opacity:0}to{transform:none;opacity:1}}
`;document.head.appendChild(css);

/* ---------- ٢ الأيقونات ---------- */
const G=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const ICO={
 openSalah:`<svg viewBox="0 0 48 48"><defs>${G('jiS1','#7fe0a8','#1f9d5c')}${G('jiS2','#ffe28a','#e0a21a')}</defs>
  <rect x="5" y="16" width="5" height="26" rx="2" fill="url(#jiS1)"/><path d="M5 16l2.5-6 2.5 6z" fill="url(#jiS2)"/>
  <path d="M13 26a11 11 0 0 1 22 0z" fill="url(#jiS2)"/><path d="M24 11v4" stroke="#e0a21a" stroke-width="2"/><circle cx="24" cy="10" r="1.8" fill="#e0a21a"/>
  <rect x="12" y="25" width="24" height="17" rx="2" fill="url(#jiS1)"/><path d="M20 42v-7a4 4 0 0 1 8 0v7z" fill="#0f6b3c"/>
  <rect x="38" y="16" width="5" height="26" rx="2" fill="url(#jiS1)"/><path d="M38 16l2.5-6 2.5 6z" fill="url(#jiS2)"/><rect x="3" y="41" width="42" height="3" rx="1.5" fill="#0f6b3c"/></svg>`,
 openHifz:`<svg viewBox="0 0 48 48"><defs>${G('jiH1','#fff2a6','#f0a81a')}${G('jiH2','#8fd0ff','#2f7fd0')}</defs>
  <path d="M6 30q9-5 18 0q9-5 18 0v12q-9-5-18 0q-9-5-18 0z" fill="url(#jiH2)"/><path d="M24 30v12" stroke="#1d5a9e" stroke-width="1.5"/>
  <path d="M24 3l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3L24 26.6l-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5z" fill="url(#jiH1)" stroke="#d48a10" stroke-width="1.2"/>
  <circle cx="21" cy="14" r="2" fill="#fff" opacity=".8"/></svg>`,
 wjDurBtn:`<svg viewBox="0 0 48 48"><defs>${G('jiD1','#ff9a8a','#e2504a')}${G('jiD2','#8fe0a8','#1f9d5c')}${G('jiD3','#9cc4ff','#2f6fd0')}</defs>
  <rect x="7" y="33" width="34" height="9" rx="2" fill="url(#jiD1)"/><rect x="9" y="24" width="31" height="9" rx="2" fill="url(#jiD2)"/><rect x="6" y="15" width="32" height="9" rx="2" fill="url(#jiD3)"/>
  <path d="M10 36h20M12 27h20M10 18h18" stroke="#fff" stroke-width="1.6" opacity=".75"/><path d="M33 4l4 4-9 9-5 1 1-5z" fill="#f2b632" stroke="#b8871a" stroke-width="1"/></svg>`,
 wjMoreBtn:`<svg viewBox="0 0 48 48"><defs>${G('jiM1','#c7b4ff','#7c4dc4')}</defs>
  <rect x="6" y="6" width="16" height="16" rx="5" fill="url(#jiM1)"/><rect x="26" y="6" width="16" height="16" rx="5" fill="#ffd36b"/>
  <rect x="6" y="26" width="16" height="16" rx="5" fill="#7fd6a8"/><rect x="26" y="26" width="16" height="16" rx="5" fill="#ff9fb8"/>
  <circle cx="14" cy="14" r="3" fill="#fff"/><circle cx="34" cy="14" r="3" fill="#fff"/><circle cx="14" cy="34" r="3" fill="#fff"/><circle cx="34" cy="34" r="3" fill="#fff"/></svg>`,
 openWird:`<svg viewBox="0 0 48 48"><defs>${G('jiW1','#ffe27a','#ff7a1a')}${G('jiW2','#fff7c2','#ffb12a')}</defs>
  <path d="M24 3c3 8 13 12 13 25a13 13 0 0 1-26 0c0-7 4-10 6-15 1 4 3 6 5 7-1-6 0-12 2-17z" fill="url(#jiW1)" stroke="#e2504a" stroke-width="1.5"/>
  <path d="M24 22c2 4 7 6 7 13a7 7 0 0 1-14 0c0-4 3-6 4-9 1 2 2 3 3 3z" fill="url(#jiW2)"/></svg>`,
 openBayt:`<svg viewBox="0 0 48 48"><defs>${G('jiB1','#ffb48a','#e2504a')}${G('jiB2','#fffaf0','#f3e2c0')}</defs>
  <path d="M4 24L24 7l20 17z" fill="url(#jiB1)"/><rect x="9" y="23" width="30" height="20" rx="2" fill="url(#jiB2)" stroke="#d9b98a"/>
  <path d="M20 43V33a4 4 0 0 1 8 0v10z" fill="#1f9d5c"/><rect x="12" y="27" width="6" height="6" rx="1" fill="#8fd0ff"/><rect x="30" y="27" width="6" height="6" rx="1" fill="#8fd0ff"/>
  <path d="M33 10v-5h4v8" fill="#c0663a"/><path d="M41 6a3 3 0 1 1-1 4 2.4 2.4 0 1 0 1-4z" fill="#f2b632"/></svg>`};
function icons(){Object.keys(ICO).forEach(id=>{const b=document.getElementById(id);if(!b)return;const c=b.querySelector(id==='openWird'?'.fl':'.cup');
  if(c&&!c.classList.contains('jmi')){c.classList.add('jmi');c.innerHTML=ICO[id]}})}

/* ---------- ٣ زينة المناسبات ---------- */
function occ(){const C=window.City3D;if(!C||!C.occ)return null;let o=null,f=null;try{o=C.occ();f=C.fest()}catch(e){}
  if(o&&o.k==='sad')return {k:'sad',t:o.b,ti:o.t,msg:o.msg};
  if(f==='eid')return {k:'eid',t:'🎉 عيدٌ مبارك',ti:'🎉 عيدٌ مبارك',msg:'العيد يوم فرح وشكر للَّه: نلبس الجديد، ونصل الأرحام، ونفرّح الصغار والفقراء 🤍'};
  if(f==='ramadan')return {k:'ram',t:'🌙 رمضان كريم',ti:'🌙 شهر رمضان المبارك',msg:'شهر الصيام والقرآن والخير: نصوم، ونقرأ القرآن، ونساعد الفقراء، ونُكثر من الدعاء 🤲'};
  // (v42.0) العطلة الوطنية لدولة الطفل (watani.js)
  let w=null;try{w=window.Watani&&Watani.today()}catch(e){}if(w)return {k:'nat',t:w.t,ti:w.t,msg:'🎒 اليوم عطلة رسمية في '+(window.Flag?Flag.name():'بلدك')+' '+w.f+'، لا دوام في المدرسة.<br>'+w.msg,f:w.f};
  if(o&&o.k==='joy')return {k:'joy',t:o.b,ti:o.t,msg:o.msg};return null}
/* (v32.7، طلب الشيخ: «مناسبات دينية تطلع بالواجهة… مع رسمة جنّتي الصغيرة») إذا ماكو مناسبة اليوم تظهر المناسبة القادمة
   داخل الرسمة نفسها (بلا خانة جديدة): «🔜 بعد ٦ أيام: …»، وإن بعدت أكثر من ٤٥ يومًا يظهر التاريخ الهجري. تنضغط فتظهر قصّتها. */
let HF=null;const hjOf=dt=>{try{if(window.Hijri){const h=Hijri.get(dt);return h&&{m:h.m,d:h.d}}HF=HF||new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'});const p=HF.formatToParts(dt);return {m:+p.find(x=>x.type=='month').value,d:+p.find(x=>x.type=='day').value}}catch(e){return null}};
const HMN=['محرّم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوّال','ذو القعدة','ذو الحجّة'];
function nextOcc(){const C=window.City3D;let L=[];try{L=(C&&C.occList&&C.occList())||[]}catch(e){}
  const X=[[9,1,'🌙 بداية شهر رمضان','🌙 شهر رمضان المبارك','شهر الصيام والقرآن والخير: نستعدّ له بالفرح والنيّة الصالحة 🤲'],[10,1,'🎉 عيد الفطر','🎉 عيد الفطر المبارك','يوم فرح بعد الصيام: نشكر اللَّه، ونزور الأهل، ونفرّح الفقراء 🤍'],[12,10,'🐑 عيد الأضحى','🐑 عيد الأضحى المبارك','عيد الحجّاج والأضاحي: نتذكّر طاعة النبي إبراهيم عليه السلام، ونطعم الفقراء من الأضحية 🤍']];
  const A=L.map(o=>[o[0],o[1],o[4],o[5],o[6]]).concat(X);const t=new Date();
  let nw=null;try{nw=window.Watani&&Watani.next(45)}catch(e){}
  for(let i=1;i<=45;i++){if(nw&&nw.n===i)return nw;const h=hjOf(new Date(t.getTime()+i*864e5));if(!h)return null;const o=A.find(o=>o[0]===h.m&&o[1]===h.d);if(o)return {n:i,t:o[2],ti:o[3],msg:o[4]}}return null}
function occCard(o){if(typeof modal!='function')return;modal(`<div style="font-size:46px">${o.k==='sad'?'🖤':o.k==='nat'?o.f:o.k==='next'?'🗓️':'🌙'}</div><h3 style="margin:2px 0">${o.ti||o.t}</h3>${o.k==='next'?`<p style="margin:2px 0;font-weight:800;color:#1f7a4c">${o.when}</p>`:''}<p style="line-height:1.9">${o.msg||''}</p><div class="nav"><button class="btn gold" data-close>حسنًا 🤍</button></div>`)}
let occK='?';
/* (v42.0) طلب الشيخ: «التاريخ الهجري يطلع لنا فوق أول ما ندخل بالصفحة الأولى» — سطر دائم أعلى رسمة الواجهة */
function hijFull(h){try{h=h||(window.Hijri&&Hijri.get());if(!h)return '';return '🌙 '+AR(h.d)+' '+HMN[h.m-1]+' '+AR(h.y)+' هـ'}catch(e){return ''}}
function hijLine(h){const t=hijFull();let e=h.querySelector('.jmhij');if(!t){e&&e.remove();return}
  if(!e){e=document.createElement('div');e.className='jmhij';h.insertBefore(e,h.firstChild);e.onclick=ev=>{ev.stopPropagation();window.Hijri&&Hijri.edit&&Hijri.edit(hijFull)}}if(e.textContent!==t)e.textContent=t}
function occDraw(){const h=$q('#home .hero');if(!h)return;let o=occ();
  if(!o){const n=nextOcc();if(n)o={k:'next',t:(n.n==1?'🗓️ غدًا: ':'🗓️ بعد '+AR(n.n)+' '+(n.n<=10?'أيام':'يومًا')+': ')+n.t,ti:n.ti,msg:n.msg,when:n.n==1?'غدًا إن شاء اللَّه':'بعد '+AR(n.n)+' '+(n.n<=10?'أيام':'يومًا')+' إن شاء اللَّه'};
  }
  hijLine(h);const k=o?o.k+o.t:'';if(k===occK)return;occK=k;
  h.classList.remove('jm-sad','jm-ram','jm-eid','jm-joy','jm-next','jm-hij');['.jmocc','.jmdeco'].forEach(s=>{const e=h.querySelector(s);e&&e.remove()});if(!o)return;
  h.classList.add('jm-'+o.k);const t=document.createElement('div');t.className='jmocc';t.textContent=o.t;const h1=h.querySelector('h1');h.insertBefore(t,h1);
  if(o.msg){t.classList.add('tap');t.setAttribute('role','button');t.onclick=e=>{e.stopPropagation();occCard(o)}}
  if(o.k==='sad'||o.k==='next'||o.k==='hij')return;const d=document.createElement('div');d.className='jmdeco';
  const L=o.k==='nat'?['✨','⭐','✨','⭐',o.f]:o.k==='ram'?['🏮','🌙','🏮','⭐','🏮']:o.k==='eid'?['🎈','🎀','🎈','✨','🎈']:['✨','🌟','💡','🌟','✨'];
  d.innerHTML=L.map((e,i)=>`<i style="left:${8+i*20}%;font-size:${o.k==='ram'?26:22}px;animation-delay:${-i*.5}s">${e}</i>`).join('')+
   (o.k==='eid'||o.k==='joy'?['🎈','🎈','🎈','🎈'].map((e,i)=>`<i class="bl" style="left:${12+i*24}%;font-size:26px;animation-delay:${-i*2.2}s;filter:hue-rotate(${i*80}deg)">${e}</i>`).join(''):'');
  h.insertBefore(d,h.firstChild.nextSibling)}
/* ---------- ٤ شجرة أعمالي اليوم ---------- */
function todayG(){const a=window.Aamal&&Aamal.d;if(!a||a.gDay!==dk())return {};return a.gToday||{}}
const SLOTS=[[48,14],[36,18],[60,18],[28,27],[44,25],[56,27],[70,28],[22,38],[36,35],[50,35],[64,37],[76,40],[30,46],[44,44],[58,45],[70,48],[40,52],[54,53],[26,52],[66,55],[48,22],[34,42],[62,32],[52,46]];
function treeSVG(big){const g=todayG(),GR=(window.Aamal&&Aamal.GROW)||{},items=[];Object.keys(GR).forEach(k=>{for(let i=0;i<(g[k]|0);i++)items.push(GR[k][0])});
  const n=items.length,green=n?'#3fae4f':'#8fbf7a',lite=n?'#6fd16a':'#b5d7a3';
  const fr=items.slice(0,SLOTS.length).map((e,i)=>`<text x="${SLOTS[i][0]}" y="${SLOTS[i][1]+4}" font-size="${big?9:8.5}" text-anchor="middle">${e}</text>`).join('');
  return {n,svg:`<svg viewBox="0 0 96 78"><ellipse cx="48" cy="74" rx="30" ry="3.5" fill="#000" opacity=".12"/><path d="M44 74c2-10 1-18-2-26h12c-3 8-4 16-2 26z" fill="#9a6a3a"/>
  <path d="M47 56l-9-8M49 54l8-7" stroke="#9a6a3a" stroke-width="3" stroke-linecap="round"/>
  <circle cx="48" cy="30" r="22" fill="${green}"/><circle cx="28" cy="40" r="15" fill="${green}"/><circle cx="68" cy="40" r="15" fill="${green}"/><circle cx="48" cy="44" r="16" fill="${green}"/>
  <circle cx="42" cy="22" r="11" fill="${lite}" opacity=".7"/><circle cx="24" cy="36" r="6" fill="${lite}" opacity=".6"/>${fr}</svg>`}}
function treeOpen(){const t=treeSVG(1),g=todayG(),GR=(window.Aamal&&Aamal.GROW)||{};
  const chips=Object.keys(GR).filter(k=>g[k]).map(k=>`<span class="jmchip">${GR[k][0]} ${GR[k][4]} × ${AR(g[k])}</span>`).join('');
  modal(`<h3 style="margin:2px 0">🌳 شجرة أعمالي اليوم</h3><div style="width:220px;margin:0 auto">${t.svg.replace('<svg ','<svg style="width:220px;height:180px" ')}</div>
   <p style="margin:2px 0;font-weight:800">${t.n?`ما شاء الله! أثمرت شجرتك اليوم ${AR(t.n)} ${t.n>2&&t.n<11?'ثمرات':'ثمرة'} 🌸`:B('شجرتك تنتظر أعمالك اليوم، كلّ عملٍ صالح يُنبت ثمرة 🌱','شجرتكِ تنتظر أعمالكِ اليوم، كلّ عملٍ صالح يُنبت ثمرة 🌱')}</p>
   <div class="jmrow">${chips}</div><p style="font-size:14px;color:var(--muted);margin:2px 0">تبدأ شجرة جديدة كلّ يوم، فلا تتركها بلا ثمر 🤍</p>
   <div class="nav"><button class="btn" id="jmTw">🔥 وردي اليومي</button><button class="btn gold" id="jmTp">🕌 سجّل صلاتي</button><button class="btn ghost" data-close>إغلاق</button></div>`);
  const w=$q('#jmTw'),p=$q('#jmTp');w&&(w.onclick=()=>{closeModal();$q('#openWird')&&$q('#openWird').click()});p&&(p.onclick=()=>{closeModal();window.Salah&&Salah.openPray()})}

/* ---------- ٦ آية اليوم (من آيات الكتاب) ---------- */
const SUR='الفاتحة البقرة آل_عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس'.split(' ');
const nz=s=>String(s).replace(/[ً-ٰٟ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/_/g,' ').replace(/^ال/,'').trim();
const NUM=s=>{const m=String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\d+/);return m?+m[0]:0};
function ref(s){const m=String(s).match(/سورة\s+([^،,]+)[،,]\s*الآي[ةتا]+\s*(.+)/);if(!m)return null;const nm=nz(m[1]);
  let i=SUR.findIndex(x=>nz(x)===nm);if(i<0&&/توحيد|اخلاص/.test(nm))i=111;if(i<0&&/حمد/.test(nm))i=0;const a=NUM(m[2]);return i>=0&&a?[i+1,a]:null}
function verses(){const L=[],seen=new Set();try{(window.STAGES||STAGES).forEach(st=>{[].concat(st.lessons||[],st.memo?[{verses:[st.memo]}]:[]).forEach(p=>(p.verses||[]).forEach(v=>{
  if(v&&v.a&&v.s&&!seen.has(v.a)&&v.a.length<180){seen.add(v.a);L.push(v)}}))})}catch(e){}return L}
function ayahToday(){const L=verses();if(!L.length)return null;const d=new Date(),n=Math.floor((d-new Date(2026,0,1))/864e5);return L[((n%L.length)+L.length)%L.length]}
const f3=n=>String(n).padStart(3,'0');
let au=null;
function play(r,btn){if(!r)return;if(au){au.pause();au=null;btn.textContent='🔊 استمع للآية';return}
  const loc=`audio/${f3(r[0])}${f3(r[1])}.mp3`,web=`https://everyayah.com/data/Abdul_Basit_Murattal_64kbps/${f3(r[0])}${f3(r[1])}.mp3`;
  au=new Audio(loc);btn.textContent='⏹ إيقاف';au.onended=()=>{au=null;btn.textContent='🔊 استمع للآية'};
  au.onerror=()=>{if(au&&au.src.indexOf('everyayah')<0){au.src=web;au.play().catch(()=>{})}else{au=null;btn.textContent='📴 التلاوة تحتاج إنترنت'}};au.play().catch(()=>{})}
function ayahDone(){if(J.ay===dk())return;J.ay=dk();jsv();try{window.Deco&&Deco.addJ(3)}catch(e){}try{window.Aamal&&Aamal.grow('ayah')}catch(e){}
  const d=document.createElement('div');d.className='ctbanner b3';d.style.cssText='font-size:17px;top:16%;white-space:normal;max-width:90vw;text-align:center';d.textContent='💎 +٣ قرأتَ آية اليوم، بارك اللَّه فيك 🌳';document.body.appendChild(d);setTimeout(()=>d.remove(),2600);tiles()}
function ayahOpen(){const v=ayahToday();if(!v)return;const r=ref(v.s),done=J.ay===dk();
  modal(`<h3 style="margin:2px 0">📖 آية اليوم</h3><div class="jmbig">﴿ ${v.a} ﴾<sup>١</sup></div>${v.t?`<p style="margin:4px 0;font-weight:700;color:#3d5a4a">${v.t}</p>`:''}
   <div class="jmrow">${r?'<button class="btn" id="jmAp">🔊 استمع للآية</button>':''}<button class="btn gold" id="jmAr">🎙️ ${B('اقرأها بصوتك','اقرئيها بصوتكِ')}</button></div>
   <div id="jmRc"></div>${done?'<p style="color:var(--green);font-weight:800;margin:4px 0">✔ قرأتَ آية اليوم، ارجع غدًا لآية جديدة 🌙</p>':`<p style="font-size:14px;color:var(--muted);margin:4px 0">${B('اقرأها','اقرئيها')} بصوتك واربح 💎٣ وثمرة لشجرتك</p>`}
   <div class="jmfn"><sup>١</sup> ${v.s}${r?' · التلاوة: الشيخ عبد الباسط عبد الصمد':''}</div><div class="nav"><button class="btn ghost" data-close>إغلاق</button></div>`);
  const p=$q('#jmAp');p&&(p.onclick=()=>play(r,p));
  $q('#jmAr').onclick=()=>{if(au){au.pause();au=null}const el=$q('#jmRc');if(!window.Voice||!Voice.reciteBox){ayahDone();return}
    try{Voice.reciteBox(el,v.a,{quran:1,onResult:(sc,md)=>{if(md==='vad'||sc>=.6)setTimeout(ayahDone,700)}})}catch(e){ayahDone()}}}

/* ---------- صفّ الشجرة والآية على الواجهة ---------- */
function tiles(){const w=$q('#openWird'),h=$q('#home');if(!w||!h)return;
  let t=$q('#jmTree'),a=$q('#jmAyah');
  if(!t){t=document.createElement('button');t.id='jmTree';t.className='jmtile';t.onclick=treeOpen;a=document.createElement('button');a.id='jmAyah';a.className='jmtile';a.onclick=ayahOpen}
  // بعد بطاقة الحجاب إن وُجدت، وإلا بعد الورد
  const hj=$q('#hjTile'),after=hj&&hj.parentNode===h&&(w.compareDocumentPosition(hj)&4)?hj:w;
  if(t.previousElementSibling!==after)after.after(t);if(a.previousElementSibling!==t)t.after(a);
  const tr=treeSVG();t.innerHTML=`${tr.svg}<b>🌳 شجرة أعمالي</b><small>${tr.n?`اليوم: ${AR(tr.n)} ${tr.n>2&&tr.n<11?'ثمرات':'ثمرة'}`:'تنتظر أعمالك اليوم'}</small>`;
  const v=ayahToday();if(!v){a.hidden=true;return}a.hidden=false;
  a.innerHTML=`<b>📖 آية اليوم ${J.ay===dk()?'✔':''}</b><div class="aq">﴿ ${v.a} ﴾</div><small>${J.ay===dk()?'قرأتَها اليوم 🌙':B('اقرأها واربح 💎٣','اقرئيها واربحي 💎٣')}</small>`}

/* ---------- ١ الحمامة الرفيقة ---------- */
const DOVE=`<svg viewBox="0 0 64 64"><ellipse cx="30" cy="38" rx="17" ry="12" fill="#fff" stroke="#b9d4ea" stroke-width="1.5"/>
 <path d="M44 34l14-6-6 12z" fill="#fff" stroke="#b9d4ea" stroke-width="1.5"/><circle cx="17" cy="27" r="9" fill="#fff" stroke="#b9d4ea" stroke-width="1.5"/>
 <circle cx="14.5" cy="25.5" r="1.8" fill="#24324a"/><circle cx="14" cy="25" r=".6" fill="#fff"/><path d="M9 28l-5 1.5 5 1.5z" fill="#f2a23a"/>
 <circle cx="18" cy="31" r="2" fill="#ffb3c4" opacity=".7"/><path d="M6 33q-2 3 0 5" stroke="#3fae4f" stroke-width="2" fill="none"/><path d="M4 35l-2-2m2 2l-1 3" stroke="#3fae4f" stroke-width="1.6"/>
 <g class="w"><path d="M28 32q8-22 26-20q-6 8-10 12q4 0 8-1q-6 9-24 12z" fill="#f4f9ff" stroke="#b9d4ea" stroke-width="1.5"/></g></svg>`;
function nextTip(){const nm=nick(),ya=nm?`يا ${nm}`:B('يا بطل','يا بطلة'),g=todayG(),st=(typeof state!='undefined'&&state.wird)||{};
  const L=[];const h=new Date().getHours();
  // (v34.1) الشيخ: «الحمامة تنبّه أن الجنة اليوم حزينة بسبب عدم إكمال السعادة»
  try{const W=window.Wajiha;if(W&&W.missing){const ms=W.missing(),hp=W.happy();if(ms.length&&hp<100){const m=ms[0];
    L.push([`🥺 الجنة حزينة اليوم (${AR(hp)}٪) — ينقصها: ${ms.map(x=>x.e).join(" ")}`,()=>m.go(),`${m.e} ${m.t.replace(/ \(.*\)/,"")}`])}}}catch(e){}
  if(st.last!==dk())L.push([`السلام عليكم ${ya} 🕊️ ${B('وردك','وردكِ')} اليومي ينتظرك، لا ${B('تقطع','تقطعي')} السلسلة 🔥`,()=>$q('#openWird').click(),'🔥 افتح وردي']);
  // (v31.3) طلب الشيخ: تشجيع بناء الطوابق — تذكير مرّة في اليوم إن لم يكتمل البيت
  try{const F=window.Floors,n=F?F.n:5;if(n<5&&J.fl!==dk()&&!(window.isAdm&&isAdm())){const P=F.perk[n]||[0,''];
    L.push([`${ya}، ${B('بيتك','بيتكِ')} في الجنة ينتظر «${F.name(n)}» 🏗️ العمّال جاهزون! هديته 💎${AR(P[0])}${n===1?' ويفتح لك السيارة 🚗':''}`,()=>F.open(),'🏗️ '+B('ابنِ','ابني')+' بيتك',()=>{J.fl=dk();jsv()}])}}catch(e){}
  if(J.ay!==dk())L.push([`${ya}، اليوم عندنا آية جميلة 📖 ${B('اقرأها','اقرئيها')} معي واربح ثمرة لشجرتك`,ayahOpen,'📖 آية اليوم']);
  if(!g.pray)L.push([`${ya}، هل صلّيت اليوم؟ 🕌 سجّل صلاتك لتنبت زهرة في شجرتك`,()=>window.Salah&&Salah.openPray(),'🕌 سجلّ صلاتي']);
  if(!g.hifz&&h>=15)L.push([`${ya}، ${B('احفظ','احفظي')} اليوم آيةً من سورة قصيرة ⭐ الحفظ أغلى كنز`,()=>$q('#openHifz').click(),'⭐ أنا حافظ صغير']);
  if(!L.length){const n=Object.values(g).reduce((s,x)=>s+(x|0),0);L.push([`ما شاء الله ${ya}! 🌳 شجرتك اليوم فيها ${AR(n)} ${n>2&&n<11?'ثمرات':'ثمرة'}، اللَّه يحفظك ويبارك فيك 🤍`,treeOpen,'🌳 شاهد شجرتي'])}
  return L[0]}
let dove,bub,bubT=0,said='';
function bubble(force){if(!onHome())return;
  // (v36.4) الشيخ: «الرسالة تغطي كل الأزرار وتضايقني» → شريط صغير جنب الحمامة، يطلع وحده مرّة واحدة باليوم فقط، ويختفي بعد ٦ ثوانٍ أو عند التمرير؛ والباقي بلمس الحمامة
  // v43.6: الطفل الجديد لا يرى رسائل قبل رسالة الترحيب في مدينته
  if(!force){try{if(window.Hamas&&Hamas._hs().nw)return;const w=window.Aamal&&Aamal.d&&Aamal.d.welcomed;if(w&&new Date(w).toDateString()===new Date().toDateString())return}catch(e){}if(J.bub===dk())return;J.bub=dk();jsv()}const t=nextTip();said=t[0];
  bub.innerHTML=`${t[0]}<span class="go">${t[2]} ‹</span>`;bub.hidden=false;bubPos();if(t[3])t[3]();bub.onclick=()=>{bub.hidden=true;t[1]()};clearTimeout(bubT);bubT=setTimeout(()=>bub.hidden=true,6000)}
function bubPos(){if(!dove||!dove.classList.contains('inl'))return;const r=dove.getBoundingClientRect(),vis=r.top>40&&r.bottom<innerHeight;bub.classList.toggle('inl',vis);if(vis){bub.style.left='auto';bub.style.right=(innerWidth-r.left+4)+'px';bub.style.bottom=(innerHeight-r.bottom+4)+'px'}else{bub.style.left='auto';bub.style.right='10px';bub.style.bottom='22px'}}
addEventListener("scroll",()=>{if(bub&&!bub.hidden)bub.hidden=true},{passive:true});
function doveInit(){if(dove)return;dove=document.createElement('button');dove.className='jmdove';dove.setAttribute('aria-label','الحمامة الرفيقة');dove.innerHTML=DOVE;
  bub=document.createElement('div');bub.className='jmbub';bub.hidden=true;const vl=$q('#verLine');if(vl){vl.appendChild(dove);dove.classList.add('inl');document.body.append(bub)}else document.body.append(dove,bub);dove.onclick=()=>{if(!bub.hidden){bub.hidden=true;return}bubble(1)};
  setTimeout(()=>bubble(),2500)}
function doveVis(){if(!dove)return;const v=onHome()&&!document.body.classList.contains('m3on');dove.hidden=!v;if(!v)bub.hidden=true}

/* ---------- ٧ الفرحة: صوت ونجوم إضافية (الشكل في CSS) ---------- */

/* ---------- تشغيل ---------- */
function tick(){try{icons()}catch(e){}try{occDraw()}catch(e){}try{tiles()}catch(e){}try{doveInit();doveVis()}catch(e){}}
let wasHome=false;
setInterval(()=>{tick();const h=onHome();if(h&&!wasHome)setTimeout(()=>bubble(),1200);wasHome=h},1500);
setTimeout(tick,600);
try{if(window.Aamal&&Aamal.grow&&!Aamal.grow._jm){const g=Aamal.grow;Aamal.grow=function(){const r=g.apply(this,arguments);setTimeout(()=>{try{tiles()}catch(e){}},400);return r};Aamal.grow._jm=1}}catch(e){}
window.Jamal={tree:treeOpen,ayah:ayahOpen,tip:()=>bubble(1),_ref:ref,_verses:verses};
})();
