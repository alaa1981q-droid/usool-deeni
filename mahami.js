/* mahami.js (v36.3) — طلب الشيخ ٢٠٢٦-١٢-٠٨: «الواجهة أبسط، زغّر الأزرار شوي بشرط ما يأثر على الكتابة، وسوّ مهام اليوم وبعده الحساب».
   ١ 🏠 واجهة أقصر: اللافتة أصغر (بلا السطر الوصفي)، البطاقات أقل ارتفاعًا (الكتابة نفسها بنفس الحجم)،
      «وردي اليومي» و«آية اليوم» دخلتا في بطاقة «🎯 مهام اليوم»، و«شجرة أعمالي» شريط نحيف.
   ٢ 🎯 مهام اليوم: ٣ مهام كل يوم — 🔥 الورد اليومي، 🤲 الصلاة على النبي بالصوت، والثالثة تتبدّل يوميًا
      (📖 آية اليوم / 🧮 الحساب / 📿 التسبيح). إذا أكملها: 🎁 صندوق هدية (جواهر).
   ٣ 🧮 «أنا شاطر بالحساب» (داخل ☰ المزيد، لا زر جديد في الواجهة): جمع وطرح لحد ٢٠، جدول الضرب ١–٥،
      ومسائل قصص قصيرة. ١٠ أسئلة بأربعة اختيارات؛ جائزته أصغر من الحفظ (الحفظ يبقى الأغلى).
   ٤ 📳 اهتزاز خفيف عند لمس الأزرار.
   نصوص Claude — يراجعها الشيخ. التخزين محلي: usul5_mahami_v1 */
(function(){
const $q=s=>document.querySelector(s),home=$q('#home');if(!home)return;
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const snd=(f=880)=>{try{tone(f,.05,'sine',.08)}catch(e){}};
const MK='usul5_mahami_v1';let M={};try{M=JSON.parse(localStorage.getItem(MK)||'{}')||{}}catch(e){M={}}
const msv=()=>{try{localStorage.setItem(MK,JSON.stringify(M))}catch(e){}};
function day(){if(M.day!==tdy()){M.day=tdy();M.math=0;M.paid=0;M.gift=0;msv()}return M}

/* ---------- الشكل ---------- */
const css=document.createElement('style');css.textContent=`
/* واجهة أقصر */
#home .hero{padding-bottom:16px!important}#home #heroArt svg{max-height:58px}#home .hero>p{display:none}
#home .hero h1{font-size:29px}
#home #openWird,#home #jmAyah{display:none!important}
#home #jmTree,#home #hsHome{grid-column:auto;flex-direction:row!important;justify-content:center;gap:8px;min-height:62px!important;padding:10px 8px!important}
#home #jmTree svg{width:44px!important;height:38px!important;flex:none}#home #jmTree small{display:none}
#home #hsHome{--c:#e5f1ff;--d:#a7c6ee}#home #hsHome .i{font-size:29px;line-height:1}#home #jmTree b,#home #hsHome b{font-size:15.5px;line-height:1.2;min-width:0;overflow-wrap:anywhere}#home.on>*{min-width:0}
#home #wjDurBtn,#home #openSalah,#home #openHifz,#home #openAsma{min-height:0!important;padding:8px 6px!important}
#home #wjDurBtn .cup,#home #openSalah .cup,#home #openHifz .cup,#home #openAsma .cup{width:34px!important;height:34px!important;font-size:24px!important}
#home #wjDurBtn .cup svg,#home #openSalah .cup svg,#home #openHifz .cup svg,#home #openAsma .cup svg{width:34px!important;height:34px!important}
#home #instCard{padding:8px 12px!important}#home #instCard .ic{font-size:26px!important}
#home #openBayt{padding-top:13px!important;padding-bottom:13px!important} /* (v42.3) الشيخ: «بيتي في الجنة» يكبر شوي */
/* (v37.0) طلب الشيخ: «الواجهة طويلة» → نصغّر الفراغات والصور، والكتابة بحجمها */
#home .hero.kid{padding-top:6px!important;padding-bottom:12px!important}#home #heroArt svg{max-height:40px}#home .hero h1{font-size:27px;margin:2px 0 4px}#home .hero .jmocc{margin:2px auto 2px!important}
#home #mdhNote.sm{padding:5px 11px!important;gap:8px}#home #mdhNote.sm .e{font-size:22px}#home #mdhNote.sm b{line-height:1.45}#home #mdhNote.sm small{line-height:1.4}
#home #openBayt .bt3s,#home #openBayt #baytLine{display:none!important}#home #openBayt .cup{width:96px!important;height:96px!important;flex:0 0 96px!important}#home #openBayt .cup svg{width:96px!important;height:96px!important}#home #openBayt .bt3d{display:none!important} /* (v42.7) الشيخ: «بيتي في الجنة» بلا «المجسّمة»، والبيت أكبر والكتابة أوضح */
#home #openBayt b{font-size:30px!important;line-height:1.3!important}#home #openBayt{align-items:center!important}
#home #gSearch{padding-top:5px!important;padding-bottom:5px!important;min-height:0!important;height:auto!important;border-radius:14px!important}#home #gSearch small{display:none!important}#home #gSearch span{font-size:19px!important;line-height:1.3!important}#home #gSearch b{font-size:14.5px!important;line-height:1.3!important} /* (v42.3) البحث أنحف وعلى طول الصفحة */
#home #slLine{display:none!important}
#home #openHifz small,#home #openAsma small{display:none!important}
#home #wjDurBtn,#home #openSalah,#home #openHifz,#home #openAsma{padding:6px 6px!important}
/* مهام اليوم */
#mhCard{grid-column:1/-1;border-radius:20px;padding:9px 10px 10px;background:linear-gradient(160deg,#fff,#fff4e0);border:2px solid #f0b95a;box-shadow:0 5px 0 #e9a940,0 8px 16px #0001;text-align:right}
#mhCard .hd{display:flex;align-items:center;gap:8px;margin:0 4px 8px}#mhCard .hd b{flex:1;font-size:17px;color:#7a4a00}
#mhCard .dots{display:flex;gap:4px}#mhCard .dots i{width:12px;height:12px;border-radius:50%;background:#f1e2c4;box-shadow:inset 0 1px 2px #0002}#mhCard .dots i.on{background:#1fa463}
#mhCard .st{font-size:13px;font-weight:900;color:#c2410c;background:#ffedd5;border-radius:10px;padding:1px 7px}
#mhCard .tk{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
#mhCard .tk button{border:0;border-radius:15px;padding:7px 3px 6px;font:inherit;font-weight:900;font-size:13px;line-height:1.3;color:#3b3b3b;background:linear-gradient(180deg,#fff,#fdf6e8);box-shadow:0 4px 0 #ecd6a8,inset 0 2px 0 #fff;display:flex;flex-direction:column;align-items:center;gap:1px;cursor:pointer}
#mhCard .tk button span{font-size:24px;line-height:1.15}#mhCard .tk button.ok{background:linear-gradient(180deg,#e9fbef,#c9f0d6);box-shadow:0 4px 0 #8fd3a6;color:#0e6b3f}
#mhCard .tk button:active,#mhCard .gift:active{transform:translateY(3px);box-shadow:none}
#mhCard .gift{display:block;width:100%;margin-top:9px;border:0;border-radius:16px;padding:10px;font:inherit;font-weight:900;font-size:17px;color:#4b3200;background:linear-gradient(180deg,#ffe27a,#f5b82e);box-shadow:0 5px 0 #c98a14;animation:mhPulse 1.2s ease-in-out infinite;cursor:pointer}
#mhCard .done{margin-top:8px;text-align:center;font-weight:900;font-size:14px;color:#0e6b3f}
@keyframes mhPulse{50%{transform:scale(1.03)}}html.lowfx #mhCard .gift{animation:none}
/* الحساب */
#hsBody{flex:1;padding:6px 2px 18px;display:flex;flex-direction:column;gap:10px}
.hsgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hsgrid button,.hsrow button{border:0;border-radius:18px;padding:11px 6px;font:inherit;font-weight:900;font-size:16px;color:#2b3550;background:linear-gradient(180deg,#fff,var(--c,#eef6ff));box-shadow:0 5px 0 var(--d,#a9c4e8),inset 0 2px 0 #fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
.hsgrid button span{font-size:30px;line-height:1.1}.hsgrid button small{font-size:12px;font-weight:700;color:#5a6b80}.hsgrid button i{font-style:normal;font-size:13px;color:#c98a14}
.hsgrid button.wide{grid-column:1/-1;flex-direction:row;justify-content:center;gap:10px}
.hsgrid button:active,.hsrow button:active,.hsop button:active{transform:translateY(4px);box-shadow:none}
.hscap{text-align:center;margin:2px 0;font-weight:800;color:#5a6b62;font-size:14px}
.hsrow{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.hsrow button{font-size:22px;padding:10px 0}
.hsq{background:#fff;border-radius:22px;border:2px solid #cfe0f5;box-shadow:0 5px 0 #cfe0f5;padding:14px 10px;text-align:center}
.hsq .n{font-size:13px;font-weight:800;color:#7a8aa0}.hsq .pr{font-size:40px;font-weight:900;color:#1d3d6e;direction:rtl;margin:6px 0;letter-spacing:1px}
.hsq .st{font-size:19px;font-weight:800;line-height:1.7;color:#2b3550;margin:6px 0}.hsq .em{font-size:26px;line-height:1.35;letter-spacing:2px;direction:rtl;word-break:break-all}
.hsbar{height:9px;border-radius:6px;background:#e6edf7;overflow:hidden;margin-top:8px}.hsbar i{display:block;height:100%;background:#3b82f6;transition:width .3s}
.hsop{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hsop button{border:0;border-radius:18px;padding:14px 0;font:inherit;font-weight:900;font-size:30px;color:#2b3550;background:linear-gradient(180deg,#fff,#f1f6ff);box-shadow:0 5px 0 #b9cbe6,inset 0 2px 0 #fff;cursor:pointer}
.hsop button.ok{background:linear-gradient(180deg,#dcfce7,#86efac);box-shadow:0 5px 0 #22a05a}.hsop button.no{background:linear-gradient(180deg,#fee2e2,#fca5a5);box-shadow:0 5px 0 #dc5050}
.hstab{display:grid;grid-template-columns:1fr 1fr;gap:6px;direction:rtl}.hstab div{background:#fff;border-radius:12px;padding:7px;font-weight:900;font-size:19px;color:#1d3d6e;box-shadow:0 3px 0 #d6e2f2;direction:rtl;text-align:center}
.hsend{text-align:center;background:#fff;border-radius:22px;padding:16px 10px;border:2px solid #f0c75a;box-shadow:0 5px 0 #e9b23f}
.hsend .s{font-size:44px;letter-spacing:4px}.hsend h3{margin:6px 0;color:#7a4a00}.hsend p{margin:4px 0;font-weight:700;color:#5a5a5a}/* (v37.2) طلب الشيخ: «المهام اليومية زغّرها شوية» → الأيقونة بجانب الكلمة، وفراغات أقل */
#mhCard{padding:7px 9px 8px!important}#mhCard .hd{margin:0 4px 6px!important}#mhCard .hd b{font-size:16px!important}
#mhCard .tk button{flex-direction:row!important;justify-content:center;gap:4px!important;padding:6px 3px 5px!important;box-shadow:0 3px 0 #ecd6a8,inset 0 2px 0 #fff}
#mhCard .tk button{--c:#e3f0ff;--d:#8fb6ea;--t:#1d4f91;min-height:50px;font-size:14px!important;color:var(--t)!important;background:linear-gradient(180deg,#fff 0%,var(--c) 70%)!important;border:2px solid var(--d)!important;box-shadow:0 4px 0 var(--d),0 6px 10px #0001,inset 0 2px 0 #fff!important}
#mhCard .tk button:nth-child(2){--c:#ffe6f1;--d:#eea2c4;--t:#8c1d55}#mhCard .tk button:nth-child(3){--c:#efe7ff;--d:#b9a2ea;--t:#4b2a8c}
#mhCard .tk button.ok{--c:#c9f0d6;--d:#5fbf86;--t:#0e6b3f}
#mhCard .tk button span{filter:drop-shadow(0 2px 1px #0002)}#mhCard .tk button span{font-size:18px!important}
#mhCard .done{margin-top:6px!important;font-size:13px!important}#mhCard .gift{margin-top:7px!important;padding:8px!important;font-size:16px!important}
`;
document.head.appendChild(css);

/* ---------- 🎯 مهام اليوم ---------- */
const clk=s=>()=>{const e=$q(s);e&&e.click()};
const G=()=>{const A=window.Aamal&&Aamal.d||{};return A.gDay===tdy()?(A.gToday||{}):{}};
function tasks(){const g=G(),wd=typeof state!='undefined'&&state.wird&&state.wird.last===tdy();
  const L=[{e:'🔥',t:'وردي اليومي',ok:wd,go:clk('#openWird')},
    {e:'🤲',t:'الصلاة على النبي',ok:!!g.sal,go:()=>window.Alqab&&Alqab.count&&Alqab.count('sal',()=>show('home'))}];
  const r=dayN()%3;
  tri(L,r,g);
  // (v37.5) 🌙 بالليل (٧ المساء – ٥ الفجر): إذا لم تُنجز المهمة الثالثة صارت «قصة قبل النوم» (قصص الأنبياء)
  const hr=new Date().getHours(),Q=window.Qisas;
  if(Q&&Q.open&&(hr>=19||hr<5)&&!L[2].ok)L[2]={e:'🌙',t:'قصة قبل النوم',ok:!!Q.tonight,go:()=>Q.open()};
  return L}
function tri(L,r,g){
  if(r===0)L.push({e:'📖',t:'آية اليوم',ok:!!(g.ayah||g.hifz),go:()=>window.Jamal&&Jamal.ayah?Jamal.ayah():clk('#openHifz')()});
  else if(r===1)L.push({e:'🧮',t:'حساب اليوم',ok:day().math>0,go:()=>openHisab()});
  else L.push({e:'📿',t:'التسبيح',ok:!!g.tas,go:()=>window.Alqab&&Alqab.count&&Alqab.count('tas',()=>show('home'))});
  return L}
const card=document.createElement('div');card.id='mhCard';
function streak(){const w=typeof state!='undefined'&&state.wird;if(!w)return 0;const y=new Date(Date.now()-864e5).toDateString();return (w.last===tdy()||w.last===y)?(w.streak|0):0}
function draw(){const L=tasks(),n=L.filter(x=>x.ok).length,d=day(),s=streak();
  card.innerHTML=`<div class="hd"><b>🎯 مهام اليوم</b>${s?`<span class="st">🔥 ${AR(s)}</span>`:''}<span class="dots">${L.map(x=>`<i class="${x.ok?'on':''}"></i>`).join('')}</span></div>
  <div class="tk">${L.map((x,i)=>`<button data-i="${i}" class="${x.ok?'ok':''}"><span>${x.ok?'✅':x.e}</span>${x.t}</button>`).join('')}</div>
  ${n===3?(d.gift?`<div class="done">🌟 أكملتَ مهام اليوم! ${B('ارجع','ارجعي')} غدًا لمهام جديدة</div>`.replace('أكملتَ',B('أكملتَ','أكملتِ')):`<button class="gift">🎁 ${B('افتح','افتحي')} هديتك!</button>`):''}`;
  card.querySelectorAll('.tk button').forEach(b=>b.onclick=()=>{snd();try{L[+b.dataset.i].go()}catch(e){console.error(e)}});
  const gb=card.querySelector('.gift');if(gb)gb.onclick=openGift}
function openGift(){const d=day();if(d.gift)return;d.gift=1;M.gifts=(M.gifts|0)+1;msv();
  const n=8+Math.floor(Math.random()*8);try{window.Deco&&Deco.addJ(n)}catch(e){}
  try{tone(660,.1,'sine',.12);tone(880,.1,'sine',.12,.1);tone(1175,.18,'sine',.12,.2)}catch(e){}
  try{navigator.vibrate&&navigator.vibrate([30,40,30])}catch(e){}
  modal(`<div style="font-size:64px;line-height:1.2">🎁</div><h3 style="margin:4px 0">ما شاء الله! ${B('أكملتَ','أكملتِ')} مهام اليوم</h3>
    <p style="font-size:20px;font-weight:900;color:#1d4e9e">💎 +${AR(n)} جواهر لبيتك في الجنة</p>
    <p>هديتك رقم ${AR(M.gifts)} 🌟 ${B('ارجع','ارجعي')} غدًا لمهام جديدة</p><div class="nav"><button class="btn gold" data-close>الحمد للّٰه</button></div>`);
  draw()}
function hsTile(){const t=$q("#jmTree");if(!t||t.parentNode!==home)return;let h=$q("#hsHome");if(!h){h=document.createElement("button");h.id="hsHome";h.className="jmtile";h.innerHTML=`<span class="i">🧮</span><b>أنا شاطر بالحساب</b>`;h.onclick=()=>{snd();openHisab()}}if(t.nextElementSibling!==h)t.after(h)}
function place(){hsTile();const w=$q('#openWird');if(w&&w.parentNode===home){if(card.nextElementSibling!==w)home.insertBefore(card,w)}else if(!card.parentNode){const b=$q('#openBayt');b?b.after(card):home.prepend(card)}draw()}
place();addEventListener('load',()=>setTimeout(place,50));
try{const rh=window.renderHome;if(typeof rh=='function'&&!rh._mh){window.renderHome=function(){const r=rh.apply(this,arguments);try{place()}catch(e){}return r};window.renderHome._mh=1}}catch(e){}
new MutationObserver(()=>{if(home.classList.contains('on'))draw()}).observe(home,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&home.classList.contains('on'))draw()});
setInterval(()=>{if(home.classList.contains('on'))draw()},30e3);
setInterval(()=>{try{hsTile()}catch(e){}},1500);

/* ---------- 🧮 أنا شاطر بالحساب ---------- */
const app=$q('.app'),sc=document.createElement('section');sc.className='screen';sc.id='hisab';
sc.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">🧮 أنا شاطر بالحساب</div></div><div id="hsBody"></div>`;app.appendChild(sc);
const body=sc.querySelector('#hsBody');let back=null;
sc.querySelector('.back').onclick=()=>{snd();if(qz)return menu();const f=back;back=null;if(f)f();else show('home')};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const FR=['🍎','🌴','⭐','🎈','🌷','🐦','📕','🍬'];
/* مسائل القصص: أعداد صغيرة، من حياة الطفل */
function story(){const k=R(0,5);let a,b,t,ans,o='';
  if(k===0){a=R(2,9);b=R(1,9);ans=a+b;t=`عندك ${AR(a)} تمرات 🌴 و${B('أعطاك','أعطاكِ')} أبوك ${AR(b)}. كم تمرة صار عندك؟`}
  else if(k===1){a=R(5,15);b=R(1,a-1);ans=a-b;t=`عندك ${AR(a)} بالونات 🎈 وطار منها ${AR(b)}. كم بالونًا بقي؟`}
  else if(k===2){a=R(2,5);b=R(2,5);ans=a*b;t=`في الجامع ${AR(a)} صفوف 🕌 وفي كل صف ${AR(b)} مصلّين. كم مصلّيًا في الجامع؟`}
  else if(k===3){a=R(3,12);b=R(1,a-1);ans=a-b;t=`عند صديقك ${AR(a)} حلويات 🍬 وأعطى أخاه ${AR(b)} منها. كم بقي عنده؟`}
  else if(k===4){a=R(2,5);b=R(2,5);ans=a*b;t=`${AR(a)} أطفال، وكل طفل معه ${AR(b)} كتب 📕. كم كتابًا معهم كلهم؟`}
  else{a=R(3,10);b=R(2,9);ans=a+b;t=`${B('سبّحتَ','سبّحتِ')} ${AR(a)} مرات 📿 ثم ${AR(b)} مرات. كم مرة ${B('سبّحتَ','سبّحتِ')} كلها؟`}
  return {t,ans}}
function mk(kind,n){let a,b,ans,sym,em='';
  if(kind==='a10'){a=R(1,9);b=R(1,10-a);ans=a+b;sym='+'}
  else if(kind==='a20'){a=R(3,15);b=R(2,20-a);ans=a+b;sym='+'}
  else if(kind==='s10'){a=R(2,10);b=R(1,a-1);ans=a-b;sym='−'}
  else if(kind==='s20'){a=R(8,20);b=R(2,a-1);ans=a-b;sym='−'}
  else if(kind==='mx'||kind==='mx2'){a=n||(kind==='mx2'?R(6,10):R(1,5));b=R(1,10);if(Math.random()<.5&&!n)[a,b]=[b,a];ans=a*b;sym='×'}
  else{const s=story();return {st:s.t,ans:s.ans,opts:opts(s.ans)}}
  if((kind==='a10'||kind==='s10')){const f=FR[R(0,FR.length-1)];em=sym==='+'?f.repeat(a)+' + '+f.repeat(b):f.repeat(a)}
  return {pr:`${AR(a)} ${sym} ${AR(b)} = ؟`,em,ans,opts:opts(ans)}}
function opts(ans){const S=new Set([ans]);let g=0;while(S.size<4&&g++<50){const d=R(-4,4);const v=ans+(d||5);if(v>=0)S.add(v)}
  return [...S].sort(()=>Math.random()-.5)}
const KINDS=[['a10','➕','جمع','لحد ١٠','#e8f8ee','#9fd8b2'],['s10','➖','طرح','لحد ١٠','#fff1e0','#f0c58a'],['a20','➕','جمع','لحد ٢٠','#e5f1ff','#a7c6ee'],['s20','➖','طرح','لحد ٢٠','#fdeaf3','#e8afc8'],['st','📖','مسائل قصص','تمر، بالونات، الجامع…','#f3ecff','#c3b0ec']];
let qz=null;
function stars(k){return (M.best&&M.best[k])|0}
function menu(){qz=null;const st=k=>{const s=stars(k);return `<i>${s?'⭐'.repeat(s):'ㅤ'}</i>`};
  body.innerHTML=`<p class="hscap">${B('اختر','اختاري')} تمرينًا · ١٠ أسئلة 👇</p>
  <div class="hsgrid">${KINDS.map(k=>`<button data-k="${k[0]}" class="${k[0]==='st'?'wide':''}" style="--c:${k[4]};--d:${k[5]}"><span>${k[1]}</span><b>${k[2]}</b><small>${k[3]}</small>${st(k[0])}</button>`).join('')}</div>
  <p class="hscap" style="margin-top:6px">✖️ جدول الضرب</p>
  <div class="hsrow">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button data-m="${n}" style="--c:#fff7d6;--d:#e9c75a">${AR(n)}</button>`).join('')}</div>
  <div class="hsgrid"><button data-k="mx" class="wide" style="--c:#fff7d6;--d:#e9c75a"><span>✖️</span><b>الجدول كله (١–٥)</b>${st('mx')}</button><button data-k="mx2" class="wide" style="--c:#ffefd9;--d:#eab26a"><span>✖️</span><b>الجدول الكبير (٦–١٠)</b>${st('mx2')}</button></div>`;
  body.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{snd();start(b.dataset.k)});
  body.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{snd();table(+b.dataset.m)});scrollTo(0,0)}
function table(n){body.innerHTML=`<div class="hsq"><div class="pr" style="font-size:30px">جدول ${AR(n)}</div><div class="hstab">${[...Array(10)].map((_,i)=>`<div>${AR(n)} × ${AR(i+1)} = ${AR(n*(i+1))}</div>`).join('')}</div></div>
  <div class="hsgrid"><button class="wide" id="hsGo" style="--c:#e8f8ee;--d:#9fd8b2"><span>🚀</span><b>${B('اختبر','اختبري')} نفسك بجدول ${AR(n)}</b></button></div>`;
  $q('#hsGo').onclick=()=>{snd();start('m'+n)};scrollTo(0,0)}
function start(k){const n=/^m\d+$/.test(k)?+k.slice(1):0,kind=n?'mx':k;
  const qs=[];const seen=new Set();for(let g=0;qs.length<10&&g<80;g++){const q=n?mk("mx",n):mk(kind);const key=q.pr||q.st;if(seen.has(key))continue;seen.add(key);qs.push(q)}
  qz={k,qs,i:0,ok:0,lock:false};ask()}
function ask(){const q=qz.qs[qz.i];
  body.innerHTML=`<div class="hsq"><div class="n">السؤال ${AR(qz.i+1)} من ${AR(qz.qs.length)} · ✅ ${AR(qz.ok)}</div>
    ${q.st?`<div class="st">${q.st}</div>`:`<div class="pr">${q.pr}</div>`}${q.em?`<div class="em">${q.em}</div>`:''}
    <div class="hsbar"><i style="width:${qz.i*10}%"></i></div></div>
  <div class="hsop">${q.opts.map(v=>`<button data-v="${v}">${AR(v)}</button>`).join('')}</div>`;
  body.querySelectorAll('.hsop button').forEach(b=>b.onclick=()=>pick(b,+b.dataset.v))}
function pick(b,v){if(qz.lock)return;qz.lock=true;const q=qz.qs[qz.i],good=v===q.ans;
  if(good){qz.ok++;b.classList.add('ok');try{tone(784,.08,'sine',.12);tone(1047,.12,'sine',.12,.08)}catch(e){}}
  else{b.classList.add('no');body.querySelectorAll('.hsop button').forEach(x=>{if(+x.dataset.v===q.ans)x.classList.add('ok')});try{tone(220,.15,'triangle',.1)}catch(e){};try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}}
  setTimeout(()=>{qz.lock=false;qz.i++;if(qz.i<qz.qs.length)ask();else end()},good?650:1500)}
function end(){const k=qz.k,n=qz.ok,s=n>=9?3:n>=7?2:n>=5?1:0,d=day();
  M.best=M.best||{};const bk=/^m\d+$/.test(k)?(+k.slice(1)>5?'mx2':'mx'):k;if(s>(M.best[bk]|0))M.best[bk]=s;
  let j=0;if(n>=5){d.math=(d.math|0)+1;if((d.paid|0)<3){j=s===3?5:s===2?3:2;d.paid=(d.paid|0)+1;try{window.Deco&&Deco.addJ(j)}catch(e){}}}
  msv();if(s>=2)try{tone(660,.1,'sine',.12);tone(880,.1,'sine',.12,.1);tone(1175,.18,'sine',.12,.2)}catch(e){}
  const msg=s===3?'ممتاز! ما شاء الله 🌟':s===2?`أحسنت${B('','ِ')}! 👏`:s===1?`جيد، ${B('تدرّب','تدرّبي')} أكثر 💪`:`لا بأس، ${B('حاول','حاولي')} مرة ثانية 🤍`;
  body.innerHTML=`<div class="hsend"><div class="s">${s?'⭐'.repeat(s):'🌱'}</div><h3>${msg}</h3><p>${B('جاوبتَ','جاوبتِ')} صح ${AR(n)} من ${AR(qz.qs.length)}</p>
    ${j?`<p style="color:#1d4e9e;font-weight:900">💎 +${AR(j)} جواهر لبيتك</p>`:''}
    ${n>=5&&tasks().some(x=>x.e==='🧮')?`<p style="color:#0e6b3f;font-weight:900">✅ مهمة «حساب اليوم» تمّت</p>`:''}</div>
  <div class="hsgrid"><button id="hsAgain" style="--c:#e8f8ee;--d:#9fd8b2"><span>🔁</span><b>مرة ثانية</b></button><button id="hsMenu" style="--c:#e5f1ff;--d:#a7c6ee"><span>🧮</span><b>تمرين آخر</b></button></div>`;
  $q('#hsAgain').onclick=()=>{snd();start(k)};$q('#hsMenu').onclick=()=>{snd();menu()};qz=null}
function openHisab(ret){back=ret||null;show('hisab');menu()}
window.Hisab={open:openHisab};

/* زرّه على الواجهة فقط (v36.6: شِيل من «☰ المزيد») + في البحث */
(window.gExtra=window.gExtra||[]).push(['🧮','أنا شاطر بالحساب','حساب رياضيات جمع طرح ضرب جدول الضرب ارقام','🎮 الألعاب',()=>openHisab()],
  ['🎯','مهام اليوم','مهام اليوم هدية صندوق','🤲 أعمالي',()=>{show('home');setTimeout(()=>card.scrollIntoView({behavior:'smooth',block:'center'}),80)}]);

/* ---------- 📳 اهتزاز خفيف عند لمس الأزرار ---------- */
document.addEventListener('pointerdown',e=>{if(typeof state!='undefined'&&state.mute)return;if(e.target.closest&&e.target.closest('button'))try{navigator.vibrate&&navigator.vibrate(8)}catch(er){}},{passive:true});
})();
