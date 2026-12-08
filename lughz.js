/* lughz.js (v38.7) — «🧩 لغز الصورة» (ركن التسلية ٣)، داخل «☰ المزيد ← 🎮 ألعابي» فقط + البحث العام.
   الصور = رسومات «دفتر التلوين» ملوّنة بألوان جاهزة (Talwin.art). الصورة تتقطّع مربعات وتتخلّط؛
   الطفل يلمس قطعة ثم قطعة ثانية فتتبادلان مكانهما، حتى تكتمل الصورة. القطعة الصحيحة تأخذ إطارًا أخضر.
   ٣ مستويات: سهل ٣×٣، متوسط ٤×٤، صعب ٥×٥. زر «👁️ الصورة» يُري الصورة كاملة ما دام مضغوطًا.
   نجوم حسب عدد التبديلات، 💎 ٢/٣/٤ حسب المستوى، ٣ جولات مدفوعة في اليوم. التخزين: usul5_lughz_v1. */
(function(){
const $q=s=>document.querySelector(s);if(!$q('.app'))return;
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const snd=(f=880,d=.05)=>{try{tone(f,d,'sine',.08)}catch(e){}};
const K='usul5_lughz_v1';let Z={};try{Z=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){Z={}}
if(!Z.best)Z.best={};if(!Z.done)Z.done={};
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(Z))}catch(e){}};
function day(){if(Z.day!==tdy()){Z.day=tdy();Z.paid=0;sv()}return Z}

/* ألوان جاهزة لكل رسمة (أرقام ألوان دفتر التلوين، بنفس ترتيب أجزائها) */
const PRE=[
 [6,2,17,3,13,4,14,13,4,14,5,14,13,12,7,7],
 [8,2,2,2,14,14,14,0,13,0,1,14,14,14],
 [6,2,13,12,13,12,13,4,3,4,3,4,1,1,1,3,3],
 [6,2,17,3,0,0,13,7,12,7,7,12,4,15,0,10,2],
 [7,4,3,13,1,1,1,2,0,0,17,16,6,6,6],
 [3,10,10,10,10,10,2,9,9,9,9,9,2,1,1,2,2,8,8,8,8,16,16,16,16],
 [6,4,4,4,3,3,0,0,0,0,0,2,10,10,10,10,10,2,9,9,9,9,9,2,1,12],
 [6,2,15,17,17,17,0,6,6,2,1,16,16,15,15]
];
const LV={e:[3,'سهل','🙂'],m:[4,'متوسط','😃'],h:[5,'صعب','🤩']};
const JW={e:2,m:3,h:4};
const url=i=>{try{return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Talwin.art(i,PRE[i]))}catch(e){return ''}};

const css=document.createElement('style');css.textContent=`
#lzBody{padding:6px 4px 20px}
.lzPics{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;max-width:420px;margin:6px auto}
.lzPics button{border:3px solid #fff;border-radius:12px;padding:0;aspect-ratio:1;background-size:cover;box-shadow:0 3px 0 #c9d6cf,0 5px 8px rgba(0,0,0,.1);position:relative}
.lzPics button.on{outline:3.5px solid #14794f;outline-offset:1px}
.lzPics button i{position:absolute;bottom:-4px;left:-4px;font-style:normal;font-size:15px}
.lzLv{display:grid;gap:9px;margin:10px auto;max-width:420px}
.lzLv button{background:var(--c);border:2.5px solid var(--d);border-radius:18px;padding:12px 10px;font-weight:800;font-size:17px;color:#2a3a33;box-shadow:0 4px 0 var(--d),0 7px 12px rgba(0,0,0,.08),inset 0 2px 0 #fff;display:flex;align-items:center;gap:10px;justify-content:space-between}
.lzLv button:active,.lzEye:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}
.lzLv small{font-size:13px;color:#5a6a62;font-weight:700}
.lzTop{display:flex;justify-content:space-around;align-items:center;max-width:420px;margin:4px auto 6px;font-weight:800;color:#2a3a33;font-size:15px}
.lzEye{--c:#fff7dc;--d:#efd98f;background:var(--c);border:2px solid var(--d);border-radius:12px;padding:6px 10px;font-weight:800;font-size:14px;box-shadow:0 3px 0 var(--d);-webkit-user-select:none;user-select:none;touch-action:none}
.lzW{position:relative;max-width:420px;margin:0 auto;aspect-ratio:1;border-radius:14px;overflow:hidden;box-shadow:0 5px 0 #c9b98a,0 9px 16px rgba(0,0,0,.12);background:#fff}
.lzG{position:absolute;inset:0;display:grid;gap:2px;background:#e9e2cf}
.lzT{border:0;padding:0;background-repeat:no-repeat;transition:transform .15s;outline:2px solid transparent;outline-offset:-2px}
.lzT.sel{outline:4px solid #f0a020;transform:scale(.92);z-index:2}
.lzT.ok{outline:2px solid rgba(46,125,50,.55)}
.lzFull{position:absolute;inset:0;background-size:100% 100%;opacity:0;transition:opacity .2s;pointer-events:none}
.lzW.peek .lzFull,.lzW.won .lzFull{opacity:1}
.lzMsg{text-align:center;font-weight:800;color:#14794f;font-size:16px;margin:10px 0 0}`;
document.head.appendChild(css);
const app=$q('.app'),sc=document.createElement('section');sc.className='screen';sc.id='lughz';
sc.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">🧩 لغز الصورة</div></div><div id="lzBody"></div>`;app.appendChild(sc);
const body=sc.querySelector('#lzBody');let G=null;
sc.querySelector('.back').onclick=()=>{snd();if(G){G=null;return menu()}show('wjGames');scrollTo(0,0)};
const stars=n=>'⭐'.repeat(n)+'☆'.repeat(3-n);

function menu(){G=null;if(!window.Talwin){body.innerHTML='<p class="bcap">…</p>';return}
  const P=Talwin.pics,pi=Math.min(Z.pic|0,P.length-1);
  body.innerHTML=`<p class="bcap" style="text-align:center;margin:6px 0 2px">${B('اختر','اختاري')} صورة، ثم ${B('رتّب','رتّبي')} قطعها حتى تكتمل 🧩</p>
   <div class="lzPics">${P.map((p,i)=>`<button data-p="${i}" class="${i===pi?'on':''}" style="background-image:url('${url(i)}')" aria-label="${p[0]}">${Z.done[i]?'<i>✅</i>':''}</button>`).join('')}</div>
   <div style="text-align:center;font-weight:800;color:#14794f;margin-top:4px">${P[pi][1]} ${P[pi][0]}</div>
   <div class="lzLv">${Object.keys(LV).map((k,i)=>`<button data-l="${k}" style="--c:${['#eaf7ee','#e8f3ff','#f2ecff'][i]};--d:${['#bfe3c8','#b9d6f2','#cfc1f0'][i]}"><span>${LV[k][2]} ${LV[k][1]} <small>· ${AR(LV[k][0]*LV[k][0])} ${k==='e'?'قطع':'قطعة'}</small></span><small>${(k==='h'&&window.Miftah&&!Miftah.hardOK()?'🔒 الطابق ٢':Z.best[k]?stars(Z.best[k]):'✨ جديد')}</small></button>`).join('')}</div>`;
  body.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{snd(660);Z.pic=+b.dataset.p;sv();menu()});
  body.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{snd();start(b.dataset.l)});scrollTo(0,0)}

function shuffle(n){const a=[...Array(n).keys()];do{for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}while(a.filter((v,i)=>v===i).length>Math.floor(n/4));return a}
function start(k){const MF=window.Miftah;if(MF&&k==='h'&&!MF.hardOK()){MF.hardMsg();return}if(MF&&!MF.pay())return;const n=LV[k][0],pi=Z.pic|0,u=url(pi);G={k,n,pi,pos:shuffle(n*n),sel:-1,moves:0,t0:Date.now(),sig:[...Array(n*n).keys()]};sigs(G,u);
  body.innerHTML=`<div class="lzTop"><span>${LV[k][2]} ${LV[k][1]}</span><span id="lzM">🔄 ${AR(0)}</span><button class="lzEye" id="lzE">👁️ الصورة</button></div>
   <div class="lzW" id="lzW"><div class="lzG" id="lzG" style="grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr)"></div><div class="lzFull" style="background-image:url('${u}')"></div></div>
   <div class="lzMsg" id="lzMsg">${B('المس','المسي')} قطعة، ثم القطعة التي ${B('تريد','تريدين')} أن تبدّلها معها</div>`;
  const g=$q('#lzG');for(let c=0;c<n*n;c++){const t=document.createElement('button');t.className='lzT';t.dataset.c=c;t.style.backgroundImage=`url('${u}')`;t.style.backgroundSize=`${n*100}% ${n*100}%`;t.onclick=()=>tap(c);g.appendChild(t)}
  const W=$q('#lzW'),E=$q('#lzE'),on=e=>{e.preventDefault();W.classList.add('peek')},off=()=>W.classList.remove('peek');
  E.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(v=>E.addEventListener(v,off));
  draw();scrollTo(0,0)}
/* القطع المتشابهة تمامًا (بحر/سماء فارغة) تُحسب صحيحة في أي مكان منها: بصمة لكل قطعة من رسمها */
function sigs(g,u){const im=new Image();im.onload=()=>{try{const n=g.n,S=n*12,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');x.drawImage(im,0,0,S,S);
  const d=x.getImageData(0,0,S,S).data,m={};g.sig=[];for(let t=0;t<n*n;t++){const tx=(t%n)*12,ty=Math.floor(t/n)*12;let h='';
    for(let yy=1;yy<12;yy+=2)for(let xx=1;xx<12;xx+=2){const o=((ty+yy)*S+tx+xx)*4;h+=(d[o]>>4).toString(16)+(d[o+1]>>4).toString(16)+(d[o+2]>>4).toString(16)}
    if(!(h in m))m[h]=t;g.sig.push(m[h])}if(G===g)draw()}catch(e){}};im.src=u}
const okAt=c=>G.sig[G.pos[c]]===G.sig[c];
function draw(){if(!G)return;const n=G.n;document.querySelectorAll('#lzG .lzT').forEach(t=>{const c=+t.dataset.c,v=G.pos[c],x=v%n,y=Math.floor(v/n);
  t.style.backgroundPosition=`${n>1?x*100/(n-1):0}% ${n>1?y*100/(n-1):0}%`;t.classList.toggle('ok',okAt(c));t.classList.toggle('sel',c===G.sel)})}
function tap(c){if(!G||G.won)return;if(G.sel<0){G.sel=c;snd(700);draw();return}
  if(G.sel===c){G.sel=-1;draw();return}
  const a=G.sel;[G.pos[a],G.pos[c]]=[G.pos[c],G.pos[a]];G.sel=-1;G.moves++;$q('#lzM').textContent='🔄 '+AR(G.moves);
  const good=okAt(a)+okAt(c);if(good)try{tone(880,.07);good>1&&tone(1175,.1,'triangle',.14,.07)}catch(e){}else snd(520);
  draw();if(G.pos.every((v,i)=>okAt(i)))setTimeout(win,300)}

function win(){if(!G)return;G.won=1;const k=G.k,N=G.n*G.n,x=G.moves-(N-1);
  const s=x<=Math.ceil(N*.25)?3:x<=N?2:1;if(s>(Z.best[k]|0))Z.best[k]=s;Z.done[G.pi]=1;
  const d=day();let j=0;if((d.paid|0)<3){j=JW[k];d.paid=(d.paid|0)+1;try{window.Deco&&Deco.addJ(j)}catch(e){}}
  sv();try{window.Miftah&&Miftah.house()}catch(e){}$q('#lzW').classList.add('won');const sec=Math.round((Date.now()-G.t0)/1000),P=Talwin.pics[G.pi];
  try{tone(660,.1);tone(880,.1,'triangle',.16,.1);tone(1320,.18,'triangle',.16,.2)}catch(e){}
  const m=G.moves;
  $q('#lzMsg').outerHTML=`<div class="lzLv" style="margin-top:12px;text-align:center">
    <div style="font-size:34px">${stars(s)}</div>
    <div style="font-weight:800;font-size:18px;color:#14794f">ما شاء اللَّه! ${B('رتّبتَ','رتّبتِ')} الصورة 🧩</div>
    <div style="font-weight:700;color:#8a5a00">${P[2]}</div>
    <div style="font-weight:700;color:#5a6a62">${AR(m)} ${m>=3&&m<=10?'تبديلات':'تبديلًا'} · ${AR(sec)} ثانية${j?` · 💎 +${AR(j)}`:''}</div>
    <button id="lzA" style="--c:#eaf7ee;--d:#bfe3c8;justify-content:center">🔁 ${B('العب','العبي')} مرة ثانية</button>
    <button id="lzB" style="--c:#e8f3ff;--d:#b9d6f2;justify-content:center">🖼️ ${B('اختر','اختاري')} صورة أخرى</button></div>`;
  $q('#lzA').onclick=()=>{snd();start(k)};$q('#lzB').onclick=()=>{snd();menu()};
  setTimeout(()=>{const e=$q('#lzA');if(e)e.scrollIntoView({behavior:'smooth',block:'center'})},200)}

function openLz(){show('lughz');menu()}
window.Lughz={open:openLz};

/* بطاقته داخل «🎮 ألعابي» بعد لعبة الذاكرة */
function card(){const gb=$q('#wjGamesBody');if(!gb){setTimeout(card,800);return}if($q('#wjLughz'))return;
  const b=document.createElement('button');b.className='bookcard';b.id='wjLughz';b.style.cssText='border-color:#9b7fd6;box-shadow:0 5px 0 #cfc1f0';
  b.innerHTML='<span class="cup">🧩</span><span><b>لغز الصورة</b><small>رتّب قطع الصورة حتى تكتمل · ٣ مستويات</small></span><span class="go">‹</span>';
  b.onclick=()=>{snd();openLz()};
  const a=$q('#wjHafiza')||$q('#wjTalwin')||$q('#wjMaydan');if(a)a.after(b);else{const f=gb.querySelector('.bookcard');gb.insertBefore(b,f||null)}}
card();setTimeout(card,3200);
(window.gExtra=window.gExtra||[]).push(['🧩','لغز الصورة','لغز بازل قطع صورة ترتيب تسلية','🎮 الألعاب',()=>openLz()]);
const sm=$q('#wjGm small');if(sm)sm.textContent='مسابقة الأبطال، اختبر نفسك، التلوين، الذاكرة، لغز الصورة، الطوابق';
})();
