/* miftah.js (v39.1) — «🔑 مفاتيح اللعب»، طلب الشيخ ٢٠٢٦-١٢-٠٨: «ما أريده بس يلعب ولا أريد أحرمه من اللعب،
   أريده ينشغل ببناء بيته أكثر، وهذا هدفي الأساسي بالتطبيق».
   - كل جولة في ألعاب التسلية (التلوين، الذاكرة، لغز الصورة، دوّر على الكلمة) تحتاج مفتاحًا 🔑.
     مسابقة العائلة وحيوانات من القرآن والألعاب التعليمية القديمة بلا مفتاح.
   - المفاتيح لا تُشترى بالجواهر: تُكسب بالأعمال الصالحة (لفّ Aamal.grow + أعمال المدينة + البناء).
   - مفتاحان هدية كل يوم. أقصى ما يُكسب في اليوم ١٥، وأقصى رصيد ٢٠. المدير بلا حدود.
   - المستوى الصعب في الذاكرة واللغز والكلمات يُفتح بالطابق الثاني من البيت.
   - بعد كل فوز في لعبة: شريط «🏗️ ابنِ بيتك» يأخذه للبناء.
   التخزين: usul5_miftah_v1 {k,day,gift,earn,snap} */
(function(){
const $q=s=>document.querySelector(s);
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const ADM=()=>{try{return !!(window.isAdm&&isAdm())}catch(e){return false}};
const K='usul5_miftah_v1';let M={};try{M=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){M={}}
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(M))}catch(e){}};
const FREE=2,DAYMAX=15,CAP=20;
function day(){if(M.day!==tdy()){M.day=tdy();M.earn=0;M.k=Math.min(CAP,(M.k|0)+FREE);M.gift=1;sv()}return M}
day();

/* كم مفتاحًا لكل عمل */
const GK={sal:1,tas:1,pray:1,akhlaq:1,fiqh:1,asma:1,ayah:2,wird:2,dars:2,hifz:3};
function add(n,why){if(!n)return;day();const can=Math.max(0,Math.min(n,DAYMAX-(M.earn|0),CAP-(M.k|0)));if(!can)return;
  M.k=(M.k|0)+can;M.earn=(M.earn|0)+can;sv();toast(`🔑 +${AR(can)} ${can===1?'مفتاح':'مفاتيح'} لعب${why?' · '+why:''}`);bar()}
function toast(t){const d=document.createElement('div');d.className='mfT';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}

/* لفّ Aamal.grow (كل عمل صالح في التطبيق يمرّ منه) */
function hook(){if(!window.Aamal||!Aamal.grow||Aamal._mf)return;const g=Aamal.grow;
  Aamal.grow=function(k){const r=g.apply(this,arguments);try{if(GK[k])add(GK[k])}catch(e){}return r};Aamal._mf=1}
hook();setTimeout(hook,0);setTimeout(hook,3000);addEventListener('load',hook);
/* أعمال المدينة (سقي، تنظيف، سلام…) */
addEventListener('m3deed',()=>add(1,'عمل خير في مدينتك'));
/* البناء: أي طابق أو جزء من البيت أو بناية في المدينة = ٣ مفاتيح */
function bScore(){let s=0;const dg=x=>String(x||'').split('').reduce((a,c)=>a+(+c||0),0);
  try{s+=(window.Floors?Floors.n:0)|0}catch(e){}try{s+=dg(window.Binaa&&Binaa.code())}catch(e){}
  try{s+=dg(window.Madina&&Madina.code&&Madina.code())}catch(e){}try{s+=((window.Qasr&&Qasr.done)?1:0)+((window.Qasr&&Qasr.lv)|0)+dg(window.Qasr&&Qasr.sd)}catch(e){}return s}
setInterval(()=>{if(ADM())return;const s=bScore();if(M.snap==null){M.snap=s;sv();return}if(s>M.snap){const d=s-M.snap;M.snap=s;sv();add(3*d,'بنيتَ بيتك 🏗️')}else if(s<M.snap){M.snap=s;sv()}},5000);

const css=document.createElement('style');css.textContent=`
.mfT{position:fixed;left:50%;top:12%;transform:translateX(-50%);z-index:9999;background:linear-gradient(160deg,#fff7dc,#ffe7a0);border:2.5px solid #e0b43a;border-radius:16px;padding:8px 14px;font-weight:800;font-size:16px;color:#6b4a00;box-shadow:0 4px 0 #d9a521,0 8px 16px rgba(0,0,0,.15);animation:mfIn .3s ease}
@keyframes mfIn{from{transform:translate(-50%,-10px);opacity:0}}
#mfBar{display:flex;align-items:center;gap:8px;justify-content:space-between;background:linear-gradient(160deg,#fffaf0,#fff1c4);border:2.5px solid #e0b43a;border-radius:18px;padding:8px 12px;margin:6px 0 2px;box-shadow:0 4px 0 #e9c76a,inset 0 2px 0 #fff}
#mfBar b{font-size:19px;color:#6b4a00}#mfBar small{display:block;font-size:12px;color:#7a6a40;font-weight:700}
#mfBar button,.mfGo{background:#ffd75e;border:2px solid #d9a521;border-radius:12px;padding:7px 10px;font-weight:800;font-size:14px;box-shadow:0 3px 0 #d9a521;color:#3a2a00}
.mfL{display:grid;gap:7px;margin:8px 0}
.mfL button{display:flex;justify-content:space-between;align-items:center;background:var(--c);border:2px solid var(--d);border-radius:14px;padding:9px 10px;font-weight:800;font-size:15px;box-shadow:0 3px 0 var(--d);color:#2a3a33}
.mfL button:active,#mfBar button:active,.mfGo:active{transform:translateY(2px);box-shadow:0 1px 0 var(--d,#d9a521)}
#mfHouse{position:fixed;left:10px;right:10px;bottom:14px;z-index:9998;max-width:460px;margin:0 auto;display:flex;align-items:center;gap:10px;background:linear-gradient(160deg,#eaf7ee,#c9efd6);border:2.5px solid #2e9e63;border-radius:18px;padding:10px 12px;font-weight:800;color:#14532d;box-shadow:0 5px 0 #1f7a4d,0 10px 18px rgba(0,0,0,.18);animation:mfUp .35s ease}
#mfHouse button{margin-inline-start:auto;background:#2e9e63;color:#fff;border:0;border-radius:12px;padding:8px 12px;font-weight:800;font-size:15px;box-shadow:0 3px 0 #1f6e45;white-space:nowrap}
@keyframes mfUp{from{transform:translateY(30px);opacity:0}}`;
document.head.appendChild(css);

/* شريط المفاتيح أعلى «🎮 ألعابي» */
function bar(){const gb=$q('#wjGamesBody');if(!gb)return;let b=$q('#mfBar');
  if(!b){b=document.createElement('div');b.id='mfBar';const cap=gb.querySelector('.bcap');if(cap)cap.after(b);else gb.prepend(b)}
  day();b.innerHTML=ADM()?`<span><b>🔑 مفاتيح اللعب: بلا حدود ∞</b><small>حساب المدير · العب قد ما تريد</small></span>`:
   `<span><b>🔑 مفاتيح اللعب: ${AR(M.k|0)}</b><small>${B('تكسبها','تكسبينها')} بالأعمال الصالحة وبناء بيتك</small></span><button id="mfHow">➕ ${B('اكسب','اكسبي')} مفاتيح</button>`;
  const h=$q('#mfHow');if(h)h.onclick=()=>how()}
setInterval(()=>{if($q('#wjGames.on'))bar()},1500);setTimeout(bar,1200);

const GO={
 sal:()=>window.Alqab&&Alqab.count&&Alqab.count('sal',()=>show('wjGames')),
 tas:()=>window.Alqab&&Alqab.count&&Alqab.count('tas',()=>show('wjGames')),
 pray:()=>{try{Salah.openPray()}catch(e){}},
 wird:()=>{const b=$q('#openWird');if(b)b.click()},
 hifz:()=>{const b=$q('#openHifz');if(b)b.click()},
 city:()=>{try{City3D.open()}catch(e){}},
 build:()=>{try{if(window.Floors&&Floors.n<Floors.max)Floors.open();else City3D.open()}catch(e){}}
};
function how(why){const R=[['sal','🤲',SLs('صلاة على النبي ×١٠ بالصوت'),1,'#eaf7ee','#bfe3c8'],['tas','📿','تسبيح ×١٠ بالصوت',1,'#e8f3ff','#b9d6f2'],
  ['pray','🕌','سجّل صلاتك بوقتها',1,'#fff7dc','#efd98f'],['city','💧','عمل خير في مدينتك',1,'#e6f7f6','#a9dcd7'],
  ['wird','🔥','الورد اليومي',2,'#fdeee4','#e9bf9f'],['hifz','📖','احفظ آية أو سورة',3,'#f2ecff','#cfc1f0'],['build','🏗️','ابنِ طابقًا أو جزءًا من بيتك',3,'#ffeef4','#f3c3d3']];
  modal(`<div class="lvup"><div class="big">🔑</div><h3 style="margin:2px 0;color:#6b4a00">${why||'مفاتيح اللعب'}</h3>
    <p style="margin:2px 0 4px;font-size:14px;color:#5a4a2a;font-weight:700">المفاتيح لا تُشترى بالجواهر… ${B('تكسبها','تكسبينها')} بالأعمال الصالحة 🤍 وكل يوم مفتاحان هدية.</p>
    <div class="mfL">${R.map(r=>`<button data-g="${r[0]}" style="--c:${r[4]};--d:${r[5]}"><span>${r[1]} ${r[2]}</span><span>🔑 +${AR(r[3])}</span></button>`).join('')}</div>
    <div class="nav"><button class="btn" data-close>لاحقًا</button></div></div>`,()=>{
    document.querySelectorAll('#modalIn [data-g]').forEach(b=>b.onclick=()=>{closeModal();setTimeout(()=>{try{GO[b.dataset.g]()}catch(e){}},120)})})}
function SLs(t){try{return typeof SL=='function'?SL(t):t}catch(e){return t}}

/* الألعاب تنادي هذه */
function pay(again){if(ADM())return true;day();if((M.k|0)>0){M.k--;sv();bar();toast(`🔑 −١ · ${B('بقي عندك','بقي عندكِ')} ${AR(M.k)}`);return true}
  how(`🔑 خلصت مفاتيحك!`);return false}
function hardOK(){if(ADM())return true;try{return (window.Floors?Floors.n:0)>=2}catch(e){return true}}
function hardMsg(){modal(`<div class="lvup"><div class="big">🏠🔒</div><h3 style="margin:2px 0">المستوى الصعب يُفتح بالطابق الثاني</h3>
  <p style="margin:4px 0;font-weight:700">${B('ابنِ','ابني')} الطابق الثاني من بيتك، فينفتح لك المستوى الصعب في كل الألعاب 🏗️</p>
  <div class="nav"><button class="btn" data-close>لاحقًا</button><button class="btn gold" id="mfB2">🏗️ ${B('ابنِ','ابني')} بيتك</button></div></div>`,()=>{$q('#mfB2').onclick=()=>{closeModal();setTimeout(GO.build,120)}})}
function house(){if(ADM())return;try{const fl=window.Floors?Floors.n:5,jw=window.Deco?Deco.jewels:0;let t;
    if(fl<5)t=`🏗️ بيتك ينتظر الطابق ${AR(fl+1)}!`;else if(window.Qasr&&!Qasr.done)t='👑 حوّل بيتك إلى قصر!';else t=`💎 عندك ${AR(jw)} جوهرة… ${B('زيّن','زيّني')} بيتك وطوّر مدينتك`;
    let d=$q('#mfHouse');if(d)d.remove();d=document.createElement('div');d.id='mfHouse';d.innerHTML=`<span>${t}</span><button>${B('ابنِ','ابني')} الآن</button>`;
    document.body.appendChild(d);d.querySelector('button').onclick=()=>{d.remove();GO.build()};setTimeout(()=>{if(d.parentNode)d.remove()},7000)}catch(e){}}
window.Miftah={get n(){day();return ADM()?Infinity:(M.k|0)},add,pay,hardOK,hardMsg,house,how,bar};
})();
