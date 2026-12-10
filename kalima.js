/* kalima.js (v39.0) — «🔎 ابحث عن الكلمة» (ركن التسلية ٥)، داخل «☰ المزيد ← 🎮 ألعابي» فقط + البحث العام.
   مربع حروف فيه كلمات مخبّأة؛ الطفل يسحب إصبعه على الكلمة من أول حرف لآخره، فتتلوّن ويظهر معناها بسطر.
   ٤ مجموعات: 🤍 الأخلاق، 🌴 الطبيعة، 🕌 عبادتي، 📖 الأنبياء. سهل ٦×٦ (٤ كلمات بالعرض)، متوسط ٨×٨ (٦ بالعرض والطول)،
   صعب ١٠×١٠ (٨ بالعرض والطول والمائل). 💡 تلميح يضيء أول حرف من كلمة. 💎 ٢/٣/٤ حسب المستوى، ٣ مرات في اليوم.
   الكلمات والمعاني من Claude — يراجعها الشيخ. التخزين: usul5_kalima_v1 {th,best,n,day,paid} */
(function(){
const $q=s=>document.querySelector(s);if(!$q('.app'))return;
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const snd=(f=880,d=.05)=>{try{tone(f,d,'sine',.08)}catch(e){}};
const K='usul5_kalima_v1';let Q={};try{Q=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){Q={}}
if(!Q.best)Q.best={};
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(Q))}catch(e){}};
function day(){if(Q.day!==tdy()){Q.day=tdy();Q.paid=0;sv()}return Q}

const TH=[
 ['🤍','الأخلاق',[['صدق','أن أقول الحقيقة دائمًا'],['أمانة','أحفظ ما يُؤتمن عندي وأردّه لصاحبه'],['رحمة','أعطف على الناس والحيوان'],['صبر','أتحمّل ولا أغضب بسرعة'],['تعاون','نساعد بعضنا في الخير'],['نظافة','أنظّف جسمي وبيتي ومكاني'],['احترام','أحترم الكبير وأعطف على الصغير'],['شكر','أقول: الحمد للَّه، وشكرًا لمن ساعدني'],['بر','أطيع والديّ وأُحسن إليهما'],['حياء','خُلقٌ جميل يمنعني من الشيء القبيح']]],
 ['🌴','الطبيعة',[['نخلة','شجرة مباركة تعطينا التمر'],['قمر','يضيء لنا في الليل'],['نهر','ماءٌ عذب نشرب منه ونسقي الزرع'],['شمس','تعطينا الضوء والدفء'],['مطر','رحمةٌ من اللَّه تسقي الأرض'],['جبل','عالٍ وقويّ، خلقه اللَّه'],['بحر','فيه السمك واللؤلؤ'],['زهرة','جميلة ورائحتها طيّبة'],['شجرة','تعطينا الظلّ والثمر'],['نجمة','تلمع في السماء ليلًا']]],
 ['🕌','عبادتي',[['صلاة','أصلّي خمس مرّات في اليوم'],['صوم','نصوم شهر رمضان'],['قرآن','كلام اللَّه، أقرؤه وأحفظه'],['دعاء','أطلب من اللَّه ما أحتاج'],['وضوء','أتوضّأ قبل الصلاة'],['مسجد','بيت اللَّه، نصلّي فيه'],['زكاة','نعطي من مالنا للمحتاجين'],['حج','زيارة بيت اللَّه الحرام في مكة'],['تسبيح','أقول: سبحان اللَّه'],['صدقة','أعطي الفقير ولو شيئًا قليلًا']]],
 ['📖','الأنبياء',[['نوح','صنع السفينة بأمر اللَّه'],['موسى','كلّمه اللَّه، وشقّ له البحر'],['يونس','سبّح اللَّه في بطن الحوت فنجّاه'],['إبراهيم','بنى الكعبة مع ابنه إسماعيل'],['يوسف','صبر في البئر والسجن فأكرمه اللَّه'],['عيسى','كلّم الناس وهو طفلٌ في المهد'],['آدم','أوّل إنسانٍ خلقه اللَّه'],['صالح','أرسله اللَّه إلى قوم ثمود'],['هود','أرسله اللَّه إلى قوم عاد'],['محمد','خاتم الأنبياء صلى الله عليه وآله']]]
];
const LV={e:[6,4,[[0,1]],'سهل','🙂'],m:[8,6,[[0,1],[1,0]],'متوسط','😃'],h:[10,8,[[0,1],[1,0],[1,1]],'صعب','🤩']};
const JW={e:2,m:3,h:4};
const FILL='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
const HC=['#ffd6e0','#cdeefc','#d7f5d0','#fff0b3','#e6dcff','#ffe0c7','#c9f2ec','#f9d4f2'];
const chars=w=>[...w];

const css=document.createElement('style');css.textContent=`
#kmBody{padding:6px 4px 22px}
.kmTh{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;max-width:440px;margin:6px auto}
.kmTh button,.kmLv button,.kmB{background:var(--c);border:2.5px solid var(--d);border-radius:16px;padding:8px 4px;font-weight:800;font-size:14px;color:#2a3a33;box-shadow:0 4px 0 var(--d),inset 0 2px 0 #fff}
.kmTh button span{display:block;font-size:26px}.kmTh button.on{outline:3px solid #2a3a33}
.kmLv{display:grid;gap:9px;max-width:440px;margin:10px auto}
.kmLv button{display:flex;justify-content:space-between;align-items:center;padding:12px 10px;font-size:17px}.kmLv small{font-size:13px;color:#5a6a62}
.kmTh button:active,.kmLv button:active,.kmB:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}
.kmW{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:440px;margin:4px auto 8px}
.kmW span{background:#fff;border:2px solid #e3dccb;border-radius:12px;padding:3px 10px;font-weight:800;font-size:16px}
.kmW span.ok{text-decoration:line-through;color:#6c7b74;background:var(--h)}
.kmG{display:grid;gap:3px;max-width:440px;width:100%;box-sizing:border-box;margin:0 auto;padding:6px;background:#fff;border-radius:16px;box-shadow:0 5px 0 #d9cfb0,0 8px 14px rgba(0,0,0,.08);touch-action:none;user-select:none;-webkit-user-select:none;direction:rtl}
.kmC{aspect-ratio:1;min-width:0;overflow:hidden;display:flex;align-items:center;justify-content:center;font-weight:800;border-radius:8px;background:#f7f4ea;color:#2a3a33;font-family:Tajawal,sans-serif}
.kmC.sel{background:#ffd75e!important;transform:scale(1.06)}
.kmC.hint{animation:kmH 1s ease 3}@keyframes kmH{50%{background:#ff9f43;color:#fff}}
.kmM{text-align:center;min-height:28px;font-weight:800;color:#14794f;font-size:16px;margin:8px 0 0}
.kmB{display:block;width:100%;max-width:440px;margin:10px auto 0;font-size:17px;padding:11px}`;
document.head.appendChild(css);
const app=$q('.app'),sc=document.createElement('section');sc.className='screen';sc.id='kalima';
sc.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">🔎 ابحث عن الكلمة</div></div><div id="kmBody"></div>`;app.appendChild(sc);
const body=sc.querySelector('#kmBody');let G=null;
sc.querySelector('.back').onclick=()=>{snd();if(G){G=null;return menu()}show('wjGames');scrollTo(0,0)};
const stars=n=>'⭐'.repeat(n)+'☆'.repeat(3-n);

function menu(){G=null;const ti=Q.th|0;
  body.innerHTML=`<p class="bcap" style="text-align:center;margin:6px 0 2px">${B('دوّر','دوّري')} على الكلمات بين الحروف، ${B('واسحب','واسحبي')} إصبعك عليها 👆</p>
   <div class="kmTh">${TH.map((t,i)=>`<button data-t="${i}" class="${i===ti?'on':''}" style="--c:${['#fff','#eaf7ee','#e8f3ff','#fff7dc'][i]};--d:${['#e3c9d3','#bfe3c8','#b9d6f2','#efd98f'][i]}"><span>${t[0]}</span>${t[1]}</button>`).join('')}</div>
   <div class="kmLv">${Object.keys(LV).map((k,i)=>`<button data-l="${k}" style="--c:${['#eaf7ee','#e8f3ff','#f2ecff'][i]};--d:${['#bfe3c8','#b9d6f2','#cfc1f0'][i]}"><span>${LV[k][4]} ${LV[k][3]} <small>· ${AR(LV[k][1])} كلمات</small></span><small>${(k==='h'&&window.Miftah&&!Miftah.hardOK()?'🔒 الطابق ٢':Q.best[k]?stars(Q.best[k]):'✨ جديد')}</small></button>`).join('')}</div>`;
  body.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{snd(660);Q.th=+b.dataset.t;sv();menu()});
  body.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{snd();start(b.dataset.l)});scrollTo(0,0)}

function shuf(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function build(k){const [n,cnt,dirs]=LV[k],T=TH[Q.th|0];
  for(let tries=0;tries<40;tries++){const g=Array.from({length:n},()=>Array(n).fill('')),W=[];
    const pool=shuf(T[2].filter(w=>chars(w[0]).length<=n&&chars(w[0]).length>=2));
    for(const w of pool){if(W.length>=cnt)break;const L=chars(w[0]);let ok=false;
      for(let a=0;a<200&&!ok;a++){const [dr,dc]=dirs[Math.floor(Math.random()*dirs.length)],r0=Math.floor(Math.random()*n),c0=Math.floor(Math.random()*n),re=r0+dr*(L.length-1),ce=c0+dc*(L.length-1);
        if(re<0||re>=n||ce<0||ce>=n)continue;let fit=true;
        for(let i=0;i<L.length;i++){const x=g[r0+dr*i][c0+dc*i];if(x&&x!==L[i]){fit=false;break}}
        if(!fit)continue;const cells=[];for(let i=0;i<L.length;i++){g[r0+dr*i][c0+dc*i]=L[i];cells.push((r0+dr*i)*n+c0+dc*i)}
        W.push({w:w[0],m:w[1],cells,f:0});ok=true}}
    if(W.length<cnt)continue;
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(!g[r][c])g[r][c]=FILL[Math.floor(Math.random()*FILL.length)];
    return {g,W}}
  return null}

function start(k){const MF=window.Miftah;if(MF&&k==='h'&&!MF.hardOK()){MF.hardMsg();return}if(MF&&!MF.pay())return;const b=build(k);if(!b){menu();return}const n=LV[k][0];G={k,n,g:b.g,W:b.W,got:0,hints:0,t0:Date.now(),sel:null};
  const fs=n<=6?26:n<=8?22:18;
  body.innerHTML=`<div class="kmW" id="kmW">${G.W.map((w,i)=>`<span data-w="${i}" style="--h:${HC[i%HC.length]}">${w.w}</span>`).join('')}</div>
   <div class="kmG" id="kmG" style="grid-template-columns:repeat(${n},minmax(0,1fr));font-size:${fs}px">${G.g.flat().map((ch,i)=>`<div class="kmC" data-i="${i}">${ch}</div>`).join('')}</div>
   <div class="kmM" id="kmM">${B('اسحب','اسحبي')} إصبعك على الكلمة من أول حرف لآخر حرف</div>
   <div style="display:flex;gap:8px;max-width:440px;margin:0 auto"><button class="kmB" id="kmHn" style="--c:#fff7dc;--d:#efd98f">💡 تلميح</button><button class="kmB" id="kmNw" style="--c:#e8f3ff;--d:#b9d6f2">🔄 مربع جديد</button></div>`;
  const grid=$q('#kmG');
  const cellAt=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.classList.contains('kmC')?+el.dataset.i:-1};
  const line=(a,b)=>{const n=G.n,r0=Math.floor(a/n),c0=a%n,r1=Math.floor(b/n),c1=b%n,dr=r1-r0,dc=c1-c0;
    if(!(dr===0||dc===0||Math.abs(dr)===Math.abs(dc)))return [a];const len=Math.max(Math.abs(dr),Math.abs(dc)),sr=Math.sign(dr),sc2=Math.sign(dc),o=[];
    for(let i=0;i<=len;i++)o.push((r0+sr*i)*n+c0+sc2*i);return o};
  const paint=cs=>{grid.querySelectorAll('.kmC.sel').forEach(x=>x.classList.remove('sel'));cs.forEach(i=>grid.children[i].classList.add('sel'))};
  grid.addEventListener('pointerdown',e=>{const i=cellAt(e);if(i<0)return;e.preventDefault();try{grid.setPointerCapture(e.pointerId)}catch(er){}G.sel={a:i,cs:[i]};paint([i]);snd(700,.03)});
  grid.addEventListener('pointermove',e=>{if(!G||!G.sel)return;const i=cellAt(e);if(i<0)return;const cs=line(G.sel.a,i);if(cs.join()!==G.sel.cs.join()){G.sel.cs=cs;paint(cs);snd(600+cs.length*40,.02)}});
  const up=()=>{if(!G||!G.sel)return;const cs=G.sel.cs;G.sel=null;paint([]);check(cs)};
  grid.addEventListener('pointerup',up);grid.addEventListener('pointercancel',up);
  $q('#kmHn').onclick=hint;$q('#kmNw').onclick=()=>{snd();start(k)};scrollTo(0,0)}

function check(cs){if(cs.length<2)return;const t=cs.map(i=>G.g[Math.floor(i/G.n)][i%G.n]).join(''),tr=[...t].reverse().join('');
  const i=G.W.findIndex(w=>!w.f&&(w.w===t||w.w===tr));
  if(i<0){snd(260,.1);return}
  const w=G.W[i];w.f=1;w.cells=cs;G.got++;const col=HC[i%HC.length];
  w.cells.forEach(c=>{const el=$q('#kmG').children[c];el.style.background=col;el.classList.remove('hint')});
  $q(`#kmW [data-w="${i}"]`).classList.add('ok');
  try{tone(880,.08);tone(1175,.12,'triangle',.14,.08)}catch(e){}
  $q('#kmM').innerHTML=`✨ <b>${w.w}</b>: ${w.m}`;
  if(G.got===G.W.length)setTimeout(win,600)}
function hint(){if(!G)return;const w=G.W.find(x=>!x.f);if(!w)return;G.hints++;snd(500);
  const el=$q('#kmG').children[w.cells[0]];el.classList.remove('hint');void el.offsetWidth;el.classList.add('hint');
  $q('#kmM').textContent=`💡 كلمة «${w.w}» تبدأ من الحرف المضيء`}

function win(){if(!G)return;const k=G.k,s=G.hints===0?3:G.hints<=2?2:1;if(s>(Q.best[k]|0))Q.best[k]=s;Q.n=(Q.n|0)+1;
  const d=day();let j=0;if((d.paid|0)<3){j=JW[k];d.paid=(d.paid|0)+1;try{window.Deco&&Deco.addJ(j)}catch(e){}}sv();try{window.Miftah&&Miftah.house()}catch(e){}
  const sec=Math.round((Date.now()-G.t0)/1000);try{tone(660,.1);tone(880,.1,'triangle',.16,.1);tone(1320,.18,'triangle',.16,.2)}catch(e){}
  $q('#kmM').outerHTML=`<div style="text-align:center;margin-top:10px"><div style="font-size:34px">${stars(s)}</div>
    <div style="font-weight:800;font-size:18px;color:#14794f">ما شاء اللَّه! ${B('لقيتَ','لقيتِ')} كل الكلمات 🔎</div>
    <div style="font-weight:700;color:#5a6a62">${AR(sec)} ثانية${G.hints?' · '+AR(G.hints)+' تلميح':''}${j?` · 💎 +${AR(j)}`:''}</div></div>`;
  const hn=$q('#kmHn');hn.textContent='📋 مستوى آخر';hn.onclick=()=>{snd();menu()};G=null}

function openKm(){show('kalima');menu()}
window.Kalima={open:openKm};

/* بطاقته داخل «🎮 ألعابي» بعد حيوانات من القرآن */
function card(){const gb=$q('#wjGamesBody');if(!gb){setTimeout(card,800);return}if($q('#wjKalima'))return;
  const b=document.createElement('button');b.className='bookcard';b.id='wjKalima';b.style.cssText='border-color:#5fb3a8;box-shadow:0 5px 0 #a9dcd7';
  b.innerHTML='<span class="cup">🔎</span><span><b>ابحث عن الكلمة</b><small>كلمات الخير مخبّأة بين الحروف · لمن يعرف القراءة</small></span><span class="go">‹</span>';
  b.onclick=()=>{snd();openKm()};
  const a=$q('#wjHaywan')||$q('#wjLughz');if(a)a.after(b);else{const f=gb.querySelector('.bookcard');gb.insertBefore(b,f||null)}}
card();setTimeout(card,3500);
(window.gExtra=window.gExtra||[]).push(['🔎','ابحث عن الكلمة','كلمات حروف بحث كلمة متقاطعة قراءة املاء تسلية','🎮 الألعاب',()=>openKm()]);
const sm=$q('#wjGm small');if(sm)sm.textContent='مسابقة العائلة، التلوين، الذاكرة، اللغز، الحيوانات، الكلمات';
})();
