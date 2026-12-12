/* usra.js (v38.8) — «👨‍👩‍👧 مسابقة العائلة»، طلب الشيخ ٢٠٢٦-١٢-٠٨: «لعبة الأب ويا الأطفال… حتى تصير مشاركة».
   داخل «☰ المزيد ← 🎮 ألعابي» (أول بطاقة) + البحث العام — لا زر في الواجهة.
   الطفل + ١–٣ من أهله على نفس التلفون، كل واحد بدوره (يمرّرون التلفون).
   الكبار (أبي، أمي، جدّي، جدّتي): أسئلة أصعب (اختيار من الكتاب المراحل ٣–٥ وأسئلة عامة) و١٥ ثانية.
   الصغار (الطفل، أخي، أختي): أسئلة أسهل (صح/خطأ واختيار من المراحل ٠–٢) و٣٠ ثانية — حتى يقدر الطفل يغلب.
   الأسئلة من QBANK/QEXTRA كما هي (مفلترة للمذهب كما في باقي التطبيق).
   جائزة الطفل: 💎٥ للّعب (مرّتان في اليوم) و💎٥ زيادة إذا فاز. التخزين: usul5_usra_v1. النصوص من Claude — يراجعها الشيخ. */
(function(){
const $q=s=>document.querySelector(s);if(!$q('.app'))return;
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const snd=(f=880,d=.05)=>{try{tone(f,d,'sine',.08)}catch(e){}};
const K='usul5_usra_v1';let U={};try{U=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){U={}}
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(U))}catch(e){}};
function day(){if(U.day!==tdy()){U.day=tdy();U.paid=0;sv()}return U}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function kidName(){let n='';try{n=(window.OnlineAPI&&OnlineAPI.profile&&OnlineAPI.profile.nick)||(typeof state!='undefined'&&state.nick)||''}catch(e){}return n||B('البطل','البطلة')}
function kidAv(){let a='';try{a=(window.OnlineAPI&&OnlineAPI.profile&&OnlineAPI.profile.av)||(typeof state!='undefined'&&state.av)||''}catch(e){}return a&&a.length<=8?a:(girl()?'👧':'👦')}
const FAM=[['ab','👨','أبي',1],['um','👩','أمي',1],['jd','👴','جدّي',1],['jt','👵','جدّتي',1],['ak','👦','أخي',0],['ut','👧','أختي',0]];

/* بنك الأسئلة */
const sunni=()=>!!(window.Sunna&&Sunna.on);
function pool(adult){const out=[],ok=q=>(q.t==='mcq'&&q.o&&q.o.length>1)||q.t==='tf';
  try{(typeof QBANK!=='undefined'?QBANK:[]).forEach(q=>{if(!ok(q))return;const st=q.st|0;
    if(adult?(q.t==='mcq'&&st>=3):(st<=2))out.push(q)})}catch(e){}
  try{(typeof QEXTRA!=='undefined'?QEXTRA:[]).forEach(q=>{if(!ok(q)||q.gl||(sunni()&&q.sh))return;if(adult?q.t==='mcq':true)out.push(q)})}catch(e){}
  return out}
function shuf(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

const css=document.createElement('style');css.textContent=`
#usBody{padding:6px 4px 22px}
.usBox{max-width:440px;margin:8px auto;background:#fff;border:2.5px solid var(--d,#e7d9a8);border-radius:20px;padding:12px;box-shadow:0 5px 0 var(--d,#e7d9a8),0 8px 14px rgba(0,0,0,.07),inset 0 2px 0 #fff}
.usFam{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
.usFam button,.usBtn{background:var(--c,#fff);border:2.5px solid var(--d,#ddd);border-radius:16px;padding:9px 4px;font-weight:800;font-size:15px;color:#2a3a33;box-shadow:0 4px 0 var(--d,#ddd),inset 0 2px 0 #fff}
.usFam button span{display:block;font-size:30px;line-height:1.1}
.usFam button.on{--c:#eaf7ee;--d:#2e9e63;outline:3px solid #2e9e63}
.usFam button:active,.usBtn:active,.usOpt:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d,#ddd)}
.usBtn{display:block;width:100%;max-width:440px;margin:10px auto 0;font-size:18px;padding:12px}
.usBtn.go{--c:#ffd75e;--d:#d9a521}
.usRow{display:flex;gap:8px;justify-content:center;margin-top:8px}.usRow button{flex:1}
.usRow button.on{outline:3px solid #2e9e63}
.usTurn{text-align:center;padding:26px 10px}.usTurn .av{font-size:74px;line-height:1}
.usTurn h2{margin:8px 0 4px;color:#14794f;font-size:26px}
.usQ{font-weight:800;font-size:19px;line-height:1.7;color:#22332b;text-align:center;margin:6px 0 10px}
.usOpt{display:block;width:100%;margin:8px 0;background:var(--c,#f6fbff);border:2.5px solid var(--d,#b9d6f2);border-radius:16px;padding:12px;font-weight:800;font-size:17px;color:#22332b;box-shadow:0 4px 0 var(--d,#b9d6f2),inset 0 2px 0 #fff;text-align:center}
.usOpt.good{--c:#dff5e6;--d:#2e9e63}.usOpt.bad{--c:#ffe3e3;--d:#e05555}
.usTm{height:10px;border-radius:10px;background:#eee;overflow:hidden;margin:4px 0 8px}.usTm i{display:block;height:100%;background:linear-gradient(90deg,#2bb673,#f0a020);transition:width .25s linear}
.usHd{display:flex;justify-content:space-between;font-weight:800;color:#5a6a62;font-size:14px}
.usSc{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}
.usSc span{background:#fff7dc;border:2px solid #efd98f;border-radius:12px;padding:4px 9px;font-weight:800;font-size:14px}
.usPod{display:grid;gap:8px;margin-top:8px}
.usPod div{display:flex;align-items:center;gap:10px;background:var(--c);border:2.5px solid var(--d);border-radius:16px;padding:8px 12px;font-weight:800;font-size:17px;box-shadow:0 4px 0 var(--d)}
.usPod b{margin-inline-start:auto;font-size:19px}`;
document.head.appendChild(css);
const app=$q('.app'),sc=document.createElement('section');sc.className='screen';sc.id='usra';
sc.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">👨‍👩‍👧 مسابقة العائلة</div></div><div id="usBody"></div>`;app.appendChild(sc);
const body=sc.querySelector('#usBody');let G=null,tmr=null;
const stop=()=>{if(tmr){clearInterval(tmr);tmr=null}};
sc.querySelector('.back').onclick=async()=>{snd();stop();if(G&&!G.end){if(!await askYes('تريدون إنهاء المسابقة؟'))return}if(G){G=null;return setup()}show('wjGames');scrollTo(0,0)};

let sel=U.sel||['ab'],rounds=U.r||5;
function setup(){G=null;stop();
  body.innerHTML=`<div class="usBox" style="--d:#f3c3d3;text-align:center">
     <div style="font-size:40px">👨‍👩‍👧‍👦</div>
     <b style="font-size:18px;color:#14794f">${B('العب','العبي')} مع أهلك على الهاتف نفسه!</b>
     <p style="margin:6px 0 0;font-size:14px;color:#5a6a62;font-weight:700">كل واحد يجاوب بدوره ثم يعطي التلفون للذي بعده. الكبار أسئلتهم أصعب ووقتهم أقصر، حتى ${B('يقدر الصغير يفوز','تقدر الصغيرة تفوز')} 😄</p></div>
   <div class="usBox" style="--d:#b9d6f2"><b>🎮 اللاعب الأول: ${kidAv()} ${esc(kidName())}</b>
     <div style="margin-top:8px;font-weight:800">${B('اختر','اختاري')} من يلعب معك (واحد إلى ثلاثة):</div>
     <div class="usFam">${FAM.map(f=>`<button data-f="${f[0]}" class="${sel.includes(f[0])?'on':''}"><span>${f[1]}</span>${f[2]}</button>`).join('')}</div></div>
   <div class="usBox" style="--d:#efd98f"><b>❓ عدد الأسئلة لكل لاعب:</b>
     <div class="usRow">${[3,5,7].map(n=>`<button class="usBtn ${n===rounds?'on':''}" data-r="${n}" style="margin:0;font-size:17px;--c:#fff7dc;--d:#efd98f">${AR(n)}</button>`).join('')}</div></div>
   <button class="usBtn go" id="usGo">▶️ ابدؤوا المسابقة</button>`;
  body.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=b.dataset.f;if(sel.includes(f))sel=sel.filter(x=>x!==f);else{if(sel.length>=3){snd(300);return}sel.push(f)}snd(660);U.sel=sel;sv();b.classList.toggle('on',sel.includes(f))});
  body.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{rounds=+b.dataset.r;U.r=rounds;sv();snd(660);body.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('on',x===b))});
  $q('#usGo').onclick=()=>{if(!sel.length){snd(300);alert('اختر واحدًا من أهلك على الأقل 🙂');return}snd();start()};scrollTo(0,0)}

function start(){const P=[{n:kidName(),av:kidAv(),ad:0,kid:1,s:0}];
  FAM.filter(f=>sel.includes(f[0])).forEach(f=>P.push({n:f[2],av:f[1],ad:f[3],s:0}));
  const used=new Set(),take=ad=>{const L=shuf(pool(ad).filter(q=>!used.has(q.q)));const q=L[0];if(q)used.add(q.q);return q};
  G={P,i:0,q:0,R:rounds,take};turn()}
function turn(){stop();if(G.q>=G.R)return end();const p=G.P[G.i];
  body.innerHTML=`<div class="usBox usTurn" style="--d:#bfe3c8"><div class="av">${p.av}</div><h2>دور ${esc(p.n)}</h2>
    <p style="margin:0;font-weight:700;color:#5a6a62">السؤال ${AR(G.q+1)} من ${AR(G.R)}${p.ad?' · ⏱️ ١٥ ثانية':' · ⏱️ ٣٠ ثانية'}</p>
    <p style="margin:8px 0 0;font-weight:800;color:#8a5a00">📱 ${p.kid?'خذ التلفون':'أعطوا التلفون لـ'+esc(p.n)}</p></div>
    ${score()}<button class="usBtn go" id="usRd">✋ أنا جاهز</button>`;
  $q('#usRd').onclick=()=>{snd();ask()};scrollTo(0,0)}
function score(){return `<div class="usSc">${G.P.map(p=>`<span>${p.av} ${esc(p.n)}: ${AR(p.s)}</span>`).join('')}</div>`}
function ask(){const p=G.P[G.i],q=G.take(p.ad);if(!q){G.q=G.R;return end()}
  let opts,ai;if(q.t==='tf'){opts=['✅ صح','❌ خطأ'];ai=q.a?0:1}
  else{const o=q.o.map((t,k)=>[t,k===q.a]);shuf(o);opts=o.map(x=>x[0]);ai=o.findIndex(x=>x[1])}
  const T=p.ad?15:30;let left=T;
  body.innerHTML=`<div class="usBox" style="--d:#b9d6f2"><div class="usHd"><span>${p.av} ${esc(p.n)}</span><span id="usL">⏱️ ${AR(left)}</span></div>
    <div class="usTm"><i id="usTi" style="width:100%"></i></div><div class="usQ">${esc(q.q)}</div>
    ${opts.map((t,k)=>`<button class="usOpt" data-k="${k}">${esc(t)}</button>`).join('')}<div id="usF"></div></div>`;
  const fin=k=>{stop();const right=k===ai;body.querySelectorAll('.usOpt').forEach((b,j)=>{b.disabled=true;if(j===ai)b.classList.add('good');else if(j===k)b.classList.add('bad')});
    if(right){p.s++;try{tone(880,.08);tone(1175,.12,'triangle',.14,.08)}catch(e){}}else snd(260,.15);
    $q('#usF').innerHTML=`<div style="text-align:center;font-weight:800;font-size:18px;margin-top:6px;color:${right?'#14794f':'#b23b3b'}">${right?'👏 أحسنت!':k<0?'⏰ انتهى الوقت':'💡 الجواب الصحيح بالأخضر'}</div><button class="usBtn go" id="usNx">التالي ⬅️</button>`;
    $q('#usNx').onclick=()=>{snd();G.i++;if(G.i>=G.P.length){G.i=0;G.q++}turn()}};
  body.querySelectorAll('.usOpt').forEach(b=>b.onclick=()=>fin(+b.dataset.k));
  tmr=setInterval(()=>{left--;const l=$q('#usL'),ti=$q('#usTi');if(!l){stop();return}l.textContent='⏱️ '+AR(Math.max(0,left));ti.style.width=Math.max(0,left/T*100)+'%';if(left<=0)fin(-1)},1000);scrollTo(0,0)}

function end(){stop();G.end=1;const P=G.P.slice().sort((a,b)=>b.s-a.s),top=P[0].s,win=P.filter(p=>p.s===top),kid=G.P[0];
  const d=day();let j=0;if((d.paid|0)<2){j=5;d.paid=(d.paid|0)+1}
  const kidWon=win.includes(kid)&&win.length===1;if(kidWon&&j)j+=5;if(j)try{window.Deco&&Deco.addJ(j)}catch(e){}
  U.n=(U.n|0)+1;if(kidWon)U.w=(U.w|0)+1;sv();
  try{tone(660,.1);tone(880,.1,'triangle',.16,.1);tone(1320,.2,'triangle',.16,.2)}catch(e){}
  const M=['🥇','🥈','🥉','🎖️'],RK=[...new Set(P.map(p=>p.s))],C=[['#fff7dc','#efd98f'],['#f1f4f7','#c6cfd8'],['#fdeee4','#e9bf9f'],['#eef6ff','#b9d6f2']];
  body.innerHTML=`<div class="usBox" style="--d:#efd98f;text-align:center"><div style="font-size:46px">🏆</div>
    <h2 style="margin:2px 0;color:#14794f;font-size:24px">${win.length>1?'تعادل! كلكم أبطال 🤝':'الفائز: '+win[0].av+' '+esc(win[0].n)}</h2>
    <div class="usPod">${P.map((p,k)=>`<div style="--c:${C[Math.min(RK.indexOf(p.s),3)][0]};--d:${C[Math.min(RK.indexOf(p.s),3)][1]}"><span style="font-size:26px">${M[Math.min(RK.indexOf(p.s),3)]}</span>${p.av} ${esc(p.n)}<b>${AR(p.s)}</b></div>`).join('')}</div>
    ${j?`<p style="font-weight:800;color:#1d4e9e;margin:10px 0 0">💎 +${AR(j)} ${B('لك','لكِ')}${kidWon?' (لأنك فزت!)':''}</p>`:''}
    <p style="font-weight:800;color:#8a5a00;margin:8px 0 0">🤍 اللعب مع الأهل فرحةٌ وبِرّ، والعلم يكبر حين نتعلّمه معًا</p></div>
    <button class="usBtn go" id="usAg">🔁 مسابقة جديدة</button><button class="usBtn" id="usBk" style="--c:#e8f3ff;--d:#b9d6f2">🎮 رجوع للألعاب</button>`;
  $q('#usAg').onclick=()=>{snd();G=null;start()};$q('#usBk').onclick=()=>{snd();G=null;show('wjGames');scrollTo(0,0)};scrollTo(0,0)}

function openUs(){show('usra');setup()}
window.Usra={open:openUs};

/* بطاقته أول بطاقة في «🎮 ألعابي» */
function card(){const gb=$q('#wjGamesBody');if(!gb){setTimeout(card,800);return}let b=$q('#wjUsra');
  if(!b){b=document.createElement('button');b.className='bookcard';b.id='wjUsra';b.style.cssText='border-color:#e58fb0;box-shadow:0 5px 0 #f3c3d3;background:linear-gradient(160deg,#fff,#fff3f7)';
    b.innerHTML='<span class="cup">👨‍👩‍👧</span><span><b>مسابقة العائلة</b><small>العب مع أبيك وأمك وإخوتك على الهاتف نفسه · من يفوز؟</small></span><span class="go">‹</span>';
    b.onclick=()=>{snd();openUs()}}
  const f=gb.querySelector('.bookcard');if(f!==b)gb.insertBefore(b,f||null)}
card();setTimeout(card,3300);
(window.gExtra=window.gExtra||[]).push(['👨‍👩‍👧','مسابقة العائلة','عائلة اهل ابي امي اخي مسابقة تحدي مشاركة','🎮 الألعاب',()=>openUs()]);
const sm=$q('#wjGm small');if(sm)sm.textContent='مسابقة العائلة، مسابقة الأبطال، التلوين، الذاكرة، لغز الصورة، الطوابق';
})();
