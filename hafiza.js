/* hafiza.js (v38.6) — «🃏 لعبة الذاكرة» (ركن التسلية ٢)، داخل «☰ المزيد ← 🎮 ألعابي» فقط + البحث العام.
   كروت مقلوبة، والطفل يقلب كارتين كل مرة ويدوّر على المتشابهين. ٣ مستويات: سهل ٤ أزواج، متوسط ٦، صعب ٨.
   ٣ مجموعات صور (فواكه، حيوانات، أشياء جميلة) تتبدّل. عند كل زوج يظهر اسم الصورة؛ مع الحيوانات «سبحان اللَّه».
   نجوم حسب عدد المحاولات؛ جائزة صغيرة 💎٢/٣/٤ حسب المستوى، ٣ جولات مدفوعة في اليوم (الحفظ يبقى الأغلى).
   التخزين محلي: usul5_hafiza_v1 {best:{e,m,h}, day, paid}. النصوص من Claude — يراجعها الشيخ. */
(function(){
const $q=s=>document.querySelector(s);if(!$q('.app'))return;
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const snd=(f=880,d=.05)=>{try{tone(f,d,'sine',.08)}catch(e){}};
const K='usul5_hafiza_v1';let H={};try{H=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){H={}}
if(!H.best)H.best={};
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(H))}catch(e){}};
function day(){if(H.day!==tdy()){H.day=tdy();H.paid=0;sv()}return H}

const SETS=[
 ['🍎 الفواكه',[['🍎','تفاحة'],['🍇','عنب'],['🍌','موز'],['🍊','برتقالة'],['🍓','فراولة'],['🍉','رقّي'],['🍒','كرز'],['🍐','عرموط']],''],
 ['🐪 الحيوانات',[['🐪','جمل'],['🐑','خروف'],['🐄','بقرة'],['🐓','ديك'],['🐝','نحلة'],['🐟','سمكة'],['🐦','عصفور'],['🦋','فراشة']],'سبحان اللَّه الخالق ✨'],
 ['🌙 أشياء جميلة',[['🌙','هلال'],['⭐','نجمة'],['🌴','نخلة'],['🌷','وردة'],['🕌','جامع'],['🏮','فانوس'],['☀️','شمس'],['🌈','قوس قزح']],'']
];
const LV={e:[4,'سهل','🙂'],m:[6,'متوسط','😃'],h:[8,'صعب','🤩']};
const JW={e:2,m:3,h:4};

const css=document.createElement('style');css.textContent=`
#hfBody{padding:6px 4px 20px}
.hfLv{display:grid;gap:10px;margin:8px auto;max-width:420px}
.hfLv button,.hfSet button{background:var(--c);border:2.5px solid var(--d);border-radius:18px;padding:12px 10px;font-weight:800;font-size:17px;color:#2a3a33;box-shadow:0 4px 0 var(--d),0 7px 12px rgba(0,0,0,.08),inset 0 2px 0 #fff;display:flex;align-items:center;gap:10px;justify-content:space-between}
.hfLv button:active,.hfSet button:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}
.hfLv small{font-size:13px;color:#5a6a62;font-weight:700}
.hfSet{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;max-width:420px;margin:6px auto}
.hfSet button{font-size:14px;padding:8px 4px;justify-content:center}.hfSet button.on{outline:3px solid #2a3a33}
.hfTop{display:flex;justify-content:space-around;max-width:420px;margin:4px auto 6px;font-weight:800;color:#2a3a33;font-size:15px}
.hfG{display:grid;gap:8px;max-width:420px;margin:0 auto;perspective:800px}
.hfC{position:relative;aspect-ratio:3/4;border:0;padding:0;background:none;transform-style:preserve-3d;transition:transform .35s}
.hfC.up,.hfC.ok{transform:rotateY(180deg)}
.hfC>span{position:absolute;inset:0;border-radius:14px;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.hfC .bk{background:linear-gradient(150deg,#2bb673,#14794f);border:3px solid #fff;box-shadow:0 4px 0 #0e5c3b,0 6px 10px rgba(0,0,0,.15);color:#ffe9a8;font-size:26px}
.hfC .fr{transform:rotateY(180deg);background:#fff;border:3px solid #f0c75e;box-shadow:0 4px 0 #e3b33e;font-size:min(11vw,48px)}
.hfC.ok .fr{background:#eaf7ee;border-color:#7cc59a;box-shadow:0 4px 0 #57a97a}
.hfMsg{text-align:center;min-height:26px;font-weight:800;color:#14794f;font-size:16px;margin:8px 0 0}`;
document.head.appendChild(css);
const app=$q('.app'),sc=document.createElement('section');sc.className='screen';sc.id='hafiza';
sc.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">🃏 لعبة الذاكرة</div></div><div id="hfBody"></div>`;app.appendChild(sc);
const body=sc.querySelector('#hfBody');let G=null;
sc.querySelector('.back').onclick=()=>{snd();if(G){G=null;return menu()}show('wjGames');scrollTo(0,0)};
const stars=n=>'⭐'.repeat(n)+'☆'.repeat(3-n);

function menu(){G=null;const si=H.set|0;
  body.innerHTML=`<p class="bcap" style="text-align:center;margin:6px 0 2px">${B('اقلب','اقلبي')} كارتين ${B('ودوّر','ودوّري')} على الصورتين المتشابهتين 🃏</p>
  <div class="hfSet">${SETS.map((s,i)=>`<button data-s="${i}" class="${i===si?'on':''}" style="--c:${['#ffeef4','#fff7dc','#e8f3ff'][i]};--d:${['#f3c3d3','#efd98f','#b9d6f2'][i]}">${s[0]}</button>`).join('')}</div>
  <div class="hfLv">${Object.keys(LV).map((k,i)=>`<button data-l="${k}" style="--c:${['#eaf7ee','#e8f3ff','#f2ecff'][i]};--d:${['#bfe3c8','#b9d6f2','#cfc1f0'][i]}"><span>${LV[k][2]} ${LV[k][1]} <small>· ${AR(LV[k][0])} أزواج</small></span><small>${(k==='h'&&window.Miftah&&!Miftah.hardOK()?'🔒 الطابق ٢':H.best[k]?stars(H.best[k]):'✨ جديد')}</small></button>`).join('')}</div>`;
  body.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{snd(660);H.set=+b.dataset.s;sv();menu()});
  body.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{snd();start(b.dataset.l)});scrollTo(0,0)}

function shuf(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(k){const MF=window.Miftah;if(MF&&k==='h'&&!MF.hardOK()){MF.hardMsg();return}if(MF&&!MF.pay())return;const S=SETS[H.set|0],n=LV[k][0],pick=shuf(S[1].slice()).slice(0,n);
  const cards=shuf(pick.concat(pick).map(x=>x));G={k,S,cards,open:[],got:0,tries:0,lock:0,t0:Date.now()};
  const cols=n<=4?4:4;
  body.innerHTML=`<div class="hfTop"><span>${LV[k][2]} ${LV[k][1]}</span><span id="hfT">🔄 ${AR(0)}</span><span id="hfP">✅ ${AR(0)} / ${AR(n)}</span></div>
   <div class="hfG" style="grid-template-columns:repeat(${cols},1fr)">${cards.map((c,i)=>`<button class="hfC" data-i="${i}" aria-label="كارت"><span class="bk">🌙</span><span class="fr">${c[0]}</span></button>`).join('')}</div>
   <div class="hfMsg" id="hfM"></div>`;
  body.querySelectorAll('.hfC').forEach(b=>b.onclick=()=>flip(b));scrollTo(0,0)}

function flip(b){if(!G||G.lock)return;const i=+b.dataset.i;if(b.classList.contains('up')||b.classList.contains('ok'))return;
  b.classList.add('up');snd(700);G.open.push(b);if(G.open.length<2)return;
  G.tries++;$q('#hfT').textContent='🔄 '+AR(G.tries);
  const [a,c]=G.open,A=G.cards[+a.dataset.i],C=G.cards[+c.dataset.i];G.open=[];
  if(A[0]===C[0]){G.got++;setTimeout(()=>{a.classList.add('ok');c.classList.add('ok')},250);
    try{tone(880,.08);tone(1175,.12,'triangle',.14,.08)}catch(e){}
    const m=$q('#hfM');m.textContent=`${A[0]} ${A[1]}${G.S[2]?' · '+G.S[2]:''}`;
    $q('#hfP').textContent=`✅ ${AR(G.got)} / ${AR(G.cards.length/2)}`;
    if(G.got*2===G.cards.length)setTimeout(win,700)}
  else{G.lock=1;setTimeout(()=>{a.classList.remove('up');c.classList.remove('up');if(G)G.lock=0},850);snd(330,.08)}}

function win(){if(!G)return;const k=G.k,n=G.cards.length/2,x=G.tries-n;
  const s=x<=Math.ceil(n*.5)?3:x<=n*1.5?2:1;if(s>(H.best[k]|0))H.best[k]=s;
  const d=day();let j=0;if((d.paid|0)<3){j=JW[k];d.paid=(d.paid|0)+1;try{window.Deco&&Deco.addJ(j)}catch(e){}}
  sv();try{window.Miftah&&Miftah.house()}catch(e){}const sec=Math.round((Date.now()-G.t0)/1000);
  try{tone(660,.1);tone(880,.1,'triangle',.16,.1);tone(1320,.18,'triangle',.16,.2)}catch(e){}
  body.querySelector('.hfG').insertAdjacentHTML('afterend',`<div class="hfLv" style="margin-top:12px;text-align:center">
    <div style="font-size:34px">${stars(s)}</div>
    <div style="font-weight:800;font-size:18px;color:#14794f">ما شاء اللَّه! ${B('ذاكرتك','ذاكرتكِ')} قويّة 🧠</div>
    <div style="font-weight:700;color:#5a6a62">${AR(G.tries)} ${G.tries>=3&&G.tries<=10?'محاولات':'محاولة'} · ${AR(sec)} ${sec>=3&&sec<=10?'ثوانٍ':'ثانية'}${j?` · 💎 +${AR(j)}`:''}</div>
    <button id="hfA" style="--c:#eaf7ee;--d:#bfe3c8;justify-content:center">🔁 ${B('العب','العبي')} مرة ثانية</button>
    <button id="hfB" style="--c:#e8f3ff;--d:#b9d6f2;justify-content:center">📋 ${B('اختر','اختاري')} مستوى آخر</button></div>`);
  $q('#hfA').onclick=()=>{snd();start(k)};$q('#hfB').onclick=()=>{snd();menu()};G=null;
  setTimeout(()=>{const e=$q('#hfA');if(e)e.scrollIntoView({behavior:'smooth',block:'center'})},200)}

function openHf(){show('hafiza');menu()}
window.Hafiza={open:openHf};

/* بطاقته داخل «🎮 ألعابي» بعد دفتر التلوين */
function card(){const gb=$q('#wjGamesBody');if(!gb){setTimeout(card,800);return}if($q('#wjHafiza'))return;
  const b=document.createElement('button');b.className='bookcard';b.id='wjHafiza';b.style.cssText='border-color:#5fa8e0;box-shadow:0 5px 0 #b9d6f2';
  b.innerHTML='<span class="cup">🃏</span><span><b>لعبة الذاكرة</b><small>اقلب البطاقات وابحث عن الصورتين المتشابهتين · ٣ مستويات</small></span><span class="go">‹</span>';
  b.onclick=()=>{snd();openHf()};
  const a=$q('#wjTalwin')||$q('#wjMaydan');if(a)a.after(b);else{const f=gb.querySelector('.bookcard');gb.insertBefore(b,f||null)}}
card();setTimeout(card,3100);
(window.gExtra=window.gExtra||[]).push(['🃏','لعبة الذاكرة','ذاكرة كروت كارت تشابه صور تسلية','🎮 الألعاب',()=>openHf()]);
const sm=$q('#wjGm small');if(sm&&!/الذاكرة/.test(sm.textContent))sm.textContent='مسابقة الأبطال، اختبر نفسك، التلوين، الذاكرة، الطوابق';
})();
