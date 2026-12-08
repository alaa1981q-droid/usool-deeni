/* talwin.js (v38.5) — «🎨 دفتر التلوين»، طلب الشيخ ٢٠٢٦-١٢-٠٨: «أريد الطفل يتسلّى هم، والإضافات ما تغيّر الواجهة».
   داخل «☰ المزيد ← 🎮 ألعابي» فقط (لا زر في الواجهة) + البحث العام.
   ٨ رسومات (جامع، فانوس، نخلة، بيت، سمكة، فراشة، ورد، سيارة)؛ الطفل يختار لونًا ويلمس أي جزء فيتلوّن.
   ↩️ رجوع خطوة، 🧽 ممحاة، 🗑️ امسح الكل، 💾 احفظ الصورة (صورة PNG بالجهاز / مشاركة).
   كل رسمة تبقى ملوّنة كما تركها الطفل (usul5_talwin_v1: أرقام الألوان فقط، صغير).
   جائزة صغيرة: إذا لوّن ٨٠٪ من الرسمة 💎٣، مرّة لكل رسمة في اليوم، وثلاث مرات في اليوم كحدّ أقصى (الحفظ يبقى الأغلى).
   سطر لطيف تحت كل رسمة — نصوص Claude، يراجعها الشيخ. */
(function(){
const $q=s=>document.querySelector(s);if(!$q('.app'))return;
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const snd=(f=880)=>{try{tone(f,.05,'sine',.08)}catch(e){}};
const TK='usul5_talwin_v1';let T={};try{T=JSON.parse(localStorage.getItem(TK)||'{}')||{}}catch(e){T={}}
if(!T.f)T.f={};
const tsv=()=>{try{localStorage.setItem(TK,JSON.stringify(T))}catch(e){}};
function day(){if(T.day!==tdy()){T.day=tdy();T.pd=[];tsv()}return T}

/* الألوان (الأخير أبيض = ممحاة) */
const PAL=['#e53935','#fb8c00','#fdd835','#7cb342','#2e7d32','#26a69a','#4fc3f7','#1e63d6','#283593',
  '#8e24aa','#f06292','#f8bbd0','#8d6e63','#f5deb3','#d4a017','#9e9e9e','#3a3a3a','#ffffff'];
const ER=PAL.length-1;

/* الرسومات: [اسم، أيقونة، سطر لطيف، أجزاء تُلوَّن، تفاصيل خطّية لا تُلوَّن]. viewBox 0 0 300 300 */
const P=(d)=>['path',`d="${d}"`],C=(x,y,r)=>['circle',`cx="${x}" cy="${y}" r="${r}"`],
  RC=(x,y,w,h,rx)=>['rect',`x="${x}" y="${y}" width="${w}" height="${h}"${rx?` rx="${rx}"`:''}`],
  E=(x,y,rx,ry)=>['ellipse',`cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`],L=(a,b,c,d)=>['line',`x1="${a}" y1="${b}" x2="${c}" y2="${d}"`];
function flower(cx,cy,r){const o=[];for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;o.push(C((cx+Math.cos(a)*r*1.05).toFixed(1),(cy+Math.sin(a)*r*1.05).toFixed(1),r))}o.push(C(cx,cy,r*.7));return o}
const PICS=[
 ['الجامع','🕌','الجامع بيتُ اللَّه، نصلّي فيه ونحترمه 🤍',[
   RC(0,0,300,220),C(205,38,16),P('M85 45 a12 12 0 0 1 20 -10 a14 14 0 0 1 25 3 a10 10 0 0 1 -2 17 h-38 a10 10 0 0 1 -5 -10 Z'),RC(0,220,300,80),
   RC(40,70,26,150),P('M36 70 L53 30 L70 70 Z'),RC(34,110,38,10,3),
   RC(234,70,26,150),P('M230 70 L247 30 L264 70 Z'),RC(228,110,38,10,3),
   P('M100 140 Q100 70 150 62 Q200 70 200 140 Z'),P('M150 20 a10 10 0 1 0 9 17 a8 8 0 1 1 -9 -17 Z'),
   RC(80,140,140,80),P('M132 220 L132 185 Q150 165 168 185 L168 220 Z'),
   P('M95 200 L95 172 Q105 158 115 172 L115 200 Z'),P('M185 200 L185 172 Q195 158 205 172 L205 200 Z')],
  [L(150,62,150,40)]],
 ['فانوس رمضان','🏮','فانوس رمضان… شهر الصيام والخير 🌙',[
   RC(0,0,300,300),P('M50 60 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2 Z'),P('M245 90 l5 10 11 2 -8 7 2 11 -10 -6 -10 6 2 -11 -8 -7 11 -2 Z'),
   P('M60 220 l5 10 11 2 -8 7 2 11 -10 -6 -10 6 2 -11 -8 -7 11 -2 Z'),C(150,28,9),
   P('M115 70 L150 40 L185 70 Z'),RC(105,70,90,14,4),
   P('M105 84 L95 210 L128 210 L130 84 Z'),P('M130 84 L128 210 L172 210 L170 84 Z'),P('M170 84 L172 210 L205 210 L195 84 Z'),
   P('M150 122 Q166 148 150 172 Q134 148 150 122 Z'),RC(90,210,120,14,4),P('M105 224 L195 224 L180 250 L120 250 Z'),C(150,260,8)],
  [L(150,37,150,40)]],
 ['النخلة','🌴','النخلة شجرة مباركة، وتمرها طيّب 🌴',[
   RC(0,0,300,240),C(240,55,24),P('M0 230 Q150 205 300 230 L300 300 L0 300 Z'),
   P('M138 230 L162 230 L163 196 L141 196 Z'),P('M141 196 L163 196 L164 162 L144 162 Z'),P('M144 162 L164 162 L165 128 L147 128 Z'),P('M147 128 L165 128 L166 100 L150 100 Z'),
   P('M158 98 Q115 55 62 92 Q112 88 158 98 Z'),P('M158 98 Q200 55 252 90 Q205 86 158 98 Z'),P('M158 98 Q120 90 85 140 Q125 108 158 98 Z'),
   P('M158 98 Q198 92 230 140 Q192 108 158 98 Z'),P('M158 98 Q150 50 175 30 Q162 62 158 98 Z'),
   C(148,110,6),C(158,115,6),C(168,110,6),P('M30 240 l6 -18 6 18 Z'),P('M250 245 l6 -18 6 18 Z')],
  []],
 ['بيتي','🏡','أدخل بيتي وأقول: السلام عليكم 👋',[
   RC(0,0,300,220),C(50,50,20),P('M190 55 a12 12 0 0 1 20 -10 a14 14 0 0 1 25 3 a10 10 0 0 1 -2 17 h-38 a10 10 0 0 1 -5 -10 Z'),RC(0,220,300,80),
   RC(190,78,18,40),P('M55 132 L150 65 L245 132 Z'),RC(70,130,160,90),C(150,108,12),
   P('M135 220 L135 172 Q150 158 165 172 L165 220 Z'),RC(88,150,32,30),RC(180,150,32,30),
   RC(250,170,12,50),C(256,152,24),P('M135 220 L165 220 L182 300 L118 300 Z'),C(40,240,7),C(62,252,7),C(30,262,7)],
  [L(104,150,104,180),L(88,165,120,165),L(196,150,196,180),L(180,165,212,165)]],
 ['السمكة','🐟','سبحان اللَّه الذي خلق البحر وما فيه 🌊',[
   RC(0,0,300,300),P('M40 300 Q30 250 45 220 Q55 250 50 300 Z'),P('M260 300 Q250 240 268 210 Q275 250 272 300 Z'),P('M0 272 Q150 255 300 272 L300 300 L0 300 Z'),
   P('M135 110 Q160 70 192 112 Z'),P('M148 192 Q162 218 180 190 Z'),P('M95 150 L45 110 L55 150 L45 190 Z'),
   E(155,150,68,45),P('M130 109 Q120 150 130 191 L145 194 Q135 150 145 106 Z'),P('M170 107 Q160 150 170 193 L183 189 Q174 150 183 111 Z'),
   C(196,140,9),C(198,140,4),C(235,110,7),C(250,85,5),C(242,62,4)],
  [P('M210 162 Q216 166 220 160')]],
 ['الفراشة','🦋','الفراشة من خلق اللَّه الجميل ✨',[
   RC(0,0,300,300),...flower(60,250,10),...flower(240,255,10),
   P('M150 150 Q90 60 60 110 Q60 160 150 150 Z'),P('M150 150 Q210 60 240 110 Q240 160 150 150 Z'),
   P('M150 155 Q90 160 85 205 Q110 230 150 160 Z'),P('M150 155 Q210 160 215 205 Q190 230 150 160 Z'),
   C(100,118,12),C(200,118,12),C(115,190,8),C(185,190,8),E(150,160,8,38),C(150,116,10),C(135,85,4),C(165,85,4)],
  [P('M146 108 Q140 95 135 85'),P('M154 108 Q160 95 165 85')]],
 ['الورد','🌷','أسقي الورد وأحافظ على الطبيعة 💧',[
   RC(0,0,300,300),RC(147,118,6,90),P('M148 205 Q115 170 95 140 L101 137 Q121 167 154 203 Z'),P('M152 205 Q185 170 205 140 L199 137 Q179 167 146 203 Z'),
   P('M150 178 Q120 160 112 176 Q130 188 150 181 Z'),P('M152 168 Q182 148 190 163 Q172 177 152 171 Z'),
   ...flower(150,95,16),...flower(95,130,12),...flower(205,130,12),
   P('M100 222 L200 222 L188 290 L112 290 Z'),RC(92,205,116,18,4)],
  []],
 ['سيارتي','🚗','أربط الحزام وأقرأ دعاء الركوب 🤲',[
   RC(0,0,300,212),C(250,50,22),RC(0,210,300,90),RC(20,262,44,8),RC(128,262,44,8),RC(236,262,44,8),
   P('M40 200 L40 172 Q42 160 60 158 L95 156 L120 125 Q125 120 135 120 L195 120 Q205 120 212 128 L235 156 L255 160 Q265 162 265 175 L265 200 Z'),
   P('M127 152 L138 130 L165 130 L165 152 Z'),P('M175 152 L175 130 L200 130 L218 152 Z'),RC(252,168,10,12,3),RC(40,172,8,12,2),
   C(85,205,22),C(220,205,22),C(85,205,9),C(220,205,9)],
  [L(150,162,162,162),L(190,162,202,162)]]
];

/* رسم الصورة كـSVG (fills = أرقام ألوان، -1 = أبيض) */
function svg(i,big,FF){const p=PICS[i],F=FF||T.f[i]||[];let s='';
  p[3].forEach((e,k)=>{const c=F[k]>=0?PAL[F[k]]:'#fff';s+=`<${e[0]} ${e[1]} data-r="${k}" fill="${c}"/>`});
  p[4].forEach(e=>{s+=`<${e[0]} ${e[1]} fill="none"/>`});
  return `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" class="${big?'twBig':'twTh'}" stroke="#2b2b2b" stroke-width="${big?3:4}" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`}
const done=i=>{const F=T.f[i]||[],n=PICS[i][3].length;let c=0;for(let k=0;k<n;k++)if(F[k]>=0&&F[k]!==ER)c++;return c/n};

/* الشاشة */
const css=document.createElement('style');css.textContent=`
#twBody{padding:6px 4px 20px}
.twG{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}
.twT{background:var(--c,#fff);border:2.5px solid var(--d,#cde);border-radius:18px;padding:6px;box-shadow:0 4px 0 var(--d,#cde),0 7px 12px rgba(0,0,0,.08),inset 0 2px 0 #fff;color:#2a3a33;font-weight:800;font-size:15px}
.twT:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d,#cde)}
.twTh{width:100%;aspect-ratio:1;background:#fff;border-radius:12px;display:block;margin-bottom:4px}
.twT small{display:block;font-size:12px;color:#5a6a62;font-weight:700}
.twBig{width:100%;max-width:440px;aspect-ratio:1;display:block;margin:4px auto;background:#fff;border-radius:16px;box-shadow:0 4px 0 #d8d2c0,0 8px 16px rgba(0,0,0,.1);touch-action:manipulation}
.twBig [data-r]{cursor:pointer}
.twLine{text-align:center;font-weight:800;color:#14794f;font-size:15px;margin:6px 0 2px}
.twPal{display:grid;grid-template-columns:repeat(9,1fr);gap:6px;margin:8px auto;max-width:380px;padding:0 4px}
.twPal button{width:100%;aspect-ratio:1;max-width:38px;justify-self:center;border-radius:50%;border:3px solid #fff;box-shadow:0 3px 0 rgba(0,0,0,.25),0 0 0 1.5px #bbb;padding:0}
.twPal button.on{transform:scale(1.18);box-shadow:0 3px 0 rgba(0,0,0,.3),0 0 0 3px #222}
.twPal button.er{background:#fff!important;font-size:18px}
.twTools{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;max-width:440px;margin:4px auto}
.twTools button{flex:1;min-width:76px;background:var(--c);border:2px solid var(--d);border-radius:14px;padding:8px 4px;font-weight:800;font-size:14px;color:#2a3a33;box-shadow:0 4px 0 var(--d),inset 0 2px 0 #fff}
.twTools button:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}
.twBar{height:9px;background:#eee;border-radius:9px;max-width:440px;margin:6px auto 0;overflow:hidden}.twBar i{display:block;height:100%;background:linear-gradient(90deg,#7cb342,#2e7d32);border-radius:9px}`;
document.head.appendChild(css);
const app=$q('.app'),sc=document.createElement('section');sc.className='screen';sc.id='talwin';
sc.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">🎨 دفتر التلوين</div></div><div id="twBody"></div>`;app.appendChild(sc);
const body=sc.querySelector('#twBody');let cur=-1,col=0,undo=[];
sc.querySelector('.back').onclick=()=>{snd();if(cur>=0)return menu();show('wjGames');scrollTo(0,0)};
const TC=[['#eaf7ee','#bfe3c8'],['#e8f3ff','#b9d6f2'],['#ffeef4','#f3c3d3'],['#fff7dc','#efd98f'],['#f2ecff','#cfc1f0'],['#e6f7f6','#a9dcd7']];

function menu(){cur=-1;
  body.innerHTML=`<p class="bcap" style="text-align:center;margin:6px 0 2px">${B('اختر','اختاري')} رسمة ${B('ولوّنها','ولوّنيها')} بإصبعك 🖌️</p><div class="twG">${PICS.map((p,i)=>{const t=TC[i%TC.length],pc=Math.round(done(i)*100);
    return `<button class="twT" data-i="${i}" style="--c:${t[0]};--d:${t[1]}">${svg(i)}${p[1]} ${p[0]}<small>${pc>=80?'✅ ملوّنة':pc>0?'🖌️ '+AR(pc)+'٪':'✨ جديدة'}</small></button>`}).join('')}</div>`;
  body.querySelectorAll('.twT').forEach(b=>b.onclick=()=>{snd();open(+b.dataset.i)});scrollTo(0,0)}

function open(i){const MF=window.Miftah,tk=T.tk;if(MF&&!(tk&&tk.i===i&&Date.now()-tk.t<20*60e3)){if(!MF.pay())return;T.tk={i,t:Date.now()};tsv()}cur=i;undo=[];const p=PICS[i];
  body.innerHTML=`<div class="twLine">${p[1]} ${p[0]}</div><div id="twPic">${svg(i,1)}</div>
   <div class="twBar"><i id="twPr"></i></div>
   <div class="twPal">${PAL.map((c,k)=>`<button data-c="${k}" class="${k===ER?'er':''}${k===col?' on':''}" style="background:${c}" aria-label="${k===ER?'ممحاة':'لون'}">${k===ER?'🧽':''}</button>`).join('')}</div>
   <div class="twTools"><button id="twU" style="--c:#e8f3ff;--d:#b9d6f2">↩️ تراجع</button><button id="twC" style="--c:#ffeef4;--d:#f3c3d3">🗑️ امسح الكل</button><button id="twS" style="--c:#eaf7ee;--d:#bfe3c8">💾 احفظ الصورة</button></div>
   <div class="twLine" style="color:#8a5a00;font-size:14px">${p[2]}</div>`;
  body.querySelectorAll('.twPal button').forEach(b=>b.onclick=()=>{col=+b.dataset.c;snd(660);body.querySelectorAll('.twPal button').forEach(x=>x.classList.toggle('on',x===b))});
  $q('#twPic').addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(!r)return;paint(+r.dataset.r,r)});
  $q('#twU').onclick=()=>{const u=undo.pop();if(!u){snd(300);return}snd();setF(u[0],u[1])};
  $q('#twC').onclick=()=>{snd();modal(`<div class="lvup"><div class="big">🗑️</div><h3 style="margin:2px 0">${B('تريد','تريدين')} تمسح كل الألوان؟</h3><div class="nav"><button class="btn" data-close>لا</button><button class="btn gold" id="twCy">نعم، امسح</button></div></div>`,()=>{$q('#twCy').onclick=()=>{closeModal();T.f[i]=[];tsv();undo=[];open(i)}})};
  $q('#twS').onclick=()=>{snd();save(i)};prog();scrollTo(0,0)}

function setF(k,v){const F=T.f[cur]||(T.f[cur]=[]);F[k]=v;tsv();const el=$q(`#twPic [data-r="${k}"]`);if(el)el.setAttribute('fill',v>=0?PAL[v]:'#fff');prog()}
function paint(k,el){const F=T.f[cur]||[],old=F[k]==null?-1:F[k],nv=col===ER?-1:col;if(old===nv)return;
  undo.push([k,old]);if(undo.length>60)undo.shift();setF(k,nv);snd(520+((k*37)%400));
  try{el.animate([{opacity:.4},{opacity:1}],{duration:220})}catch(e){}
  reward()}
function prog(){const b=$q('#twPr');if(b)b.style.width=Math.round(done(cur)*100)+'%'}
function reward(){const d=day();if(done(cur)<.8||d.pd.includes(cur)||d.pd.length>=3)return;
  d.pd.push(cur);tsv();try{window.Deco&&Deco.addJ(3)}catch(e){}
  try{tone(660,.1);tone(880,.1,'triangle',.16,.1);tone(1175,.16,'triangle',.16,.2)}catch(e){}
  setTimeout(()=>{try{window.Miftah&&Miftah.house()}catch(e){}},2500);modal(`<div class="lvup"><div class="big">🎨</div><h3 style="margin:2px 0;color:#14794f">ما شاء اللَّه! لوحة جميلة</h3><p style="margin:4px 0">💎 +${AR(3)} جواهر لبيتك</p><div class="nav"><button class="btn gold" data-close>${B('أكمل','أكملي')} 🖌️</button></div></div>`)}

/* 💾 حفظ: SVG ← صورة PNG (مشاركة إن أمكن، وإلا تنزيل) */
function save(i){const s=svg(i,1).replace('class="twBig"','width="900" height="900"');
  const img=new Image(),url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
  img.onload=()=>{const cv=document.createElement('canvas');cv.width=cv.height=900;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,900,900);g.drawImage(img,0,0,900,900);
    g.font='bold 30px sans-serif';g.fillStyle='rgba(20,121,79,.8)';g.textAlign='center';g.fillText('🎨 جنّتي الصغيرة',450,885);
    cv.toBlob(bl=>{if(!bl)return;const name='talwin-'+(i+1)+'.png';
      try{const f=new File([bl],name,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'رسمتي'}).catch(()=>{});return}}catch(e){}
      const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
      modal(`<div class="lvup"><div class="big">💾</div><h3 style="margin:2px 0">حُفظت رسمتك</h3><p style="margin:4px 0;font-size:14px">تجدها في «التنزيلات» بالجهاز.</p><div class="nav"><button class="btn gold" data-close>حسنًا</button></div></div>`)},'image/png')};
  img.src=url}

function openTw(){show('talwin');menu()}
window.Talwin={open:openTw,pics:PICS,art:(i,F)=>svg(i,1,F).replace('class="twBig" ','')};

/* بطاقته داخل «🎮 ألعابي» (لا زر في الواجهة) */
function card(){const gb=$q('#wjGamesBody');if(!gb){setTimeout(card,800);return}if($q('#wjTalwin'))return;
  const b=document.createElement('button');b.className='bookcard';b.id='wjTalwin';b.style.cssText='border-color:#e58fb0;box-shadow:0 5px 0 #f3c3d3';
  b.innerHTML='<span class="cup">🎨</span><span><b>دفتر التلوين</b><small>لوّن الجامع والفانوس والنخلة والسيارة… بإصبعك، واحفظ رسمتك</small></span><span class="go">‹</span>';
  b.onclick=()=>{snd();openTw()};
  const m=$q('#wjMaydan');if(m)m.after(b);else{const f=gb.querySelector('.bookcard');gb.insertBefore(b,f||null)}}
card();setTimeout(card,3000);
(window.gExtra=window.gExtra||[]).push(['🎨','دفتر التلوين','تلوين رسم الوان رسمة تسلية','🎮 الألعاب',()=>openTw()]);
const sm=$q('#wjGm small');if(sm&&!/التلوين/.test(sm.textContent))sm.textContent='مسابقة الأبطال، اختبر نفسك، دفتر التلوين، لعبة الطوابق';
})();
