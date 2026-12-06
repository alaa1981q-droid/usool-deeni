/* 🌹 (v35.1) طلب الشيخ: «ورد أسماء الله لكل المذاهب… يحفظ ٢٠ اسم يرتفع درجة، ٣٠ اسم له مستوى ولقب… ردّد أسماء الله بالورود في البناء»
   و«للشيعة: يحفظ أسماء المعصومين بالتسلسل».
   - أسماء الله الحسنى (رواية الترمذي المشهورة، ٩٩ اسمًا) في مجموعات من ٥: يقرأ الطفل المجموعة بصوته ثم «من حفظه» (الكلمات مخفية).
     كل مجموعة يحفظها تُحسب (Aamal.d.asmN = عدد الأسماء المحفوظة)، ورُتب الأسماء ASR بالجواهر، ووسام 🌹 في «ملفّي» ولقب عند ٣٠ اسمًا (alqab.js).
   - «🌹 وِرد الأسماء اليومي»: يردّد مجموعة بصوته → وردة في بيته (Aamal.grow('asma')، ٣ باليوم) + Aamal.d.asmRep.
   - المعصومون الأربعة عشر (للعائلة الجعفرية فقط): ٣ أجزاء ترتيب باللمس، ثم تسميع الأسماء كلها بالصوت → Aamal.d.masum=1 + لقب.
   ALL TEXTS BY CLAUDE — OWNER MUST REVIEW. */
(function(){
const $=s=>document.querySelector(s);if(!$('#home')||!window.Aamal)return;
const boy=()=>!window.Cups||Cups.sex!='g',B=(m,f)=>boy()?m:f,A=()=>Aamal.d;
const arn=n=>typeof ar=='function'?ar(n):n,snd=()=>{try{tone(880,.05,'sine',.08)}catch(e){}};
const SHIA=()=>{try{return !(window.Sunna&&Sunna.on)&&(!window.Madhhab||Madhhab.get()==='j')}catch(e){return true}};
try{if(Aamal.GROW&&!Aamal.GROW.asma)Aamal.GROW.asma=['🌹','وردة','a',3,'ترديد أسماء الله الحسنى']}catch(e){}

const NAMES=('اللَّه الرحمن الرحيم الملك القدوس السلام المؤمن المهيمن العزيز الجبار المتكبر الخالق البارئ المصور الغفار القهار الوهاب الرزاق الفتاح العليم القابض '+
 'الباسط الخافض الرافع المعز المذل السميع البصير الحكم العدل اللطيف الخبير الحليم العظيم الغفور الشكور العلي الكبير الحفيظ المقيت الحسيب '+
 'الجليل الكريم الرقيب المجيب الواسع الحكيم الودود المجيد الباعث الشهيد الحق الوكيل القوي المتين الولي الحميد المحصي المبدئ المعيد المحيي '+
 'المميت الحي القيوم الواجد الماجد الواحد الصمد القادر المقتدر المقدم المؤخر الأول الآخر الظاهر الباطن الوالي المتعالي البر التواب المنتقم '+
 'العفو الرؤوف مالك_الملك ذو_الجلال_والإكرام المقسط الجامع الغني المغني المانع الضار النافع النور الهادي البديع الباقي الوارث الرشيد الصبور').split(' ').map(x=>x.replace(/_/g,' '));
const GS=5,GROUPS=[];for(let i=0;i<NAMES.length;i+=GS)GROUPS.push(NAMES.slice(i,i+GS));
const ASR=[[5,'🌱','بذرة الأسماء',20],[10,'🌿','محبّ أسماء الله',30],[20,'⭐','نجم الأسماء الحسنى',50],[30,'🌟','حافظ أسماء الله الصغير',80],
  [50,'🏅','فارس الأسماء الحسنى',120],[70,'💎','جوهرة الأسماء الحسنى',160],[99,'👑','حافظ الأسماء الحسنى كلّها',300]];
const rankOf=n=>{let r=null;ASR.forEach(x=>{if(n>=x[0])r=x});return r};
const nextOf=n=>ASR.find(x=>n<x[0]);
const MS=[['النبي محمد','صلى الله عليه وآله','محمد'],['الإمام علي','أمير المؤمنين','علي'],['السيدة فاطمة','الزهراء','فاطمة'],['الإمام الحسن','المجتبى','الحسن'],
  ['الإمام الحسين','سيد الشهداء','الحسين'],['الإمام علي بن الحسين','السجاد','السجاد'],['الإمام محمد','الباقر','الباقر'],['الإمام جعفر','الصادق','الصادق'],
  ['الإمام موسى','الكاظم','الكاظم'],['الإمام علي','الرضا','الرضا'],['الإمام محمد','الجواد','الجواد'],['الإمام علي','الهادي','الهادي'],
  ['الإمام الحسن','العسكري','العسكري'],['الإمام محمد','المهدي المنتظر','المهدي']];
const MPARTS=[[0,5],[5,10],[10,14]];

const css=document.createElement('style');css.textContent=`
.asmcard{border-color:#d9468f;box-shadow:0 5px 0 #f2b6d3}.asmcard:active{box-shadow:0 2px 0 #f2b6d3}.asmcard .cup{font-size:44px;width:62px;text-align:center;flex:none}
#asmBody,#asmGBody{flex:1;display:flex;flex-direction:column;gap:12px;padding:6px 2px 20px}
.asmrk{display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:22px;background:linear-gradient(160deg,#fff,#fff0f7);border:2px solid #f2b6d3;box-shadow:0 5px 0 #f2b6d3,0 10px 16px #0001}
.asmrk .e{font-size:46px;line-height:1}.asmrk b{display:block;font-size:18px;color:#8a1f55}.asmrk small{display:block;font-size:13.5px;font-weight:700;color:#7a5a6a}
.asmbar{height:12px;border-radius:8px;background:#f6dde9;overflow:hidden;margin-top:6px}.asmbar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#f06bab,#d9468f)}
.asmbtn{border:0;border-radius:20px;padding:14px;font:inherit;font-weight:900;font-size:18px;color:#fff;background:linear-gradient(180deg,#f06bab,#d9468f);box-shadow:0 5px 0 #a3296a,0 10px 16px #d9468f44;cursor:pointer}
.asmbtn small{display:block;font-size:13px;font-weight:800;opacity:.95}.asmbtn:active{transform:translateY(4px);box-shadow:0 1px 0 #a3296a}
.asmbtn.gr{background:linear-gradient(180deg,#3cc47c,#1fa463);box-shadow:0 5px 0 #0e6b3f}.asmbtn.gr:active{box-shadow:0 1px 0 #0e6b3f}
.asmbtn.gd{background:linear-gradient(180deg,#ffd76a,#f2b632);color:#4b3200;box-shadow:0 5px 0 #b9851a}
.asmg{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.asmg button{border:2px solid #f2b6d3;border-radius:16px;padding:9px 2px;font:inherit;font-weight:900;font-size:15px;background:#fff;color:#8a1f55;box-shadow:0 4px 0 #f2b6d3;cursor:pointer}
.asmg button.ok{background:linear-gradient(160deg,#e9f8ef,#c9efd8);border-color:#7fd1a3;box-shadow:0 4px 0 #7fd1a3;color:#0e6b3f}
.asmg button.lk{opacity:.45;filter:grayscale(.6)}.asmg button small{display:block;font-size:11px;font-weight:800}
.asmnames{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.asmnames span{padding:8px 14px;border-radius:14px;background:#fff;border:2px solid #f2b6d3;box-shadow:0 4px 0 #f2b6d3;font-size:21px;font-weight:900;color:#8a1f55}
.asmsec{padding:12px;border-radius:20px;background:#fff;border:2px solid #ecdcb8;box-shadow:0 4px 0 #ecdcb8}
.asmsec h3{margin:0 0 8px;font-size:17px;text-align:center;color:#5a4a1a}
.msl{display:flex;flex-direction:column;gap:6px}.msl div{display:flex;gap:10px;align-items:center;padding:7px 10px;border-radius:14px;background:#f4fbf7;border:1.5px solid #bfe6cf}
.msl div i{font-style:normal;width:30px;height:30px;border-radius:50%;background:#1fa463;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;flex:none}
.msl div b{font-size:16px;color:#14583a}.msl div small{font-size:13px;color:#4a7a60;font-weight:800}
.mso{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.mso button{border:2px solid #9fd3aa;border-radius:16px;padding:11px 4px;font:inherit;font-weight:900;font-size:16px;background:#fff;color:#14583a;box-shadow:0 4px 0 #9fd3aa;cursor:pointer}
.mso button.ok{visibility:hidden}.mso button.no{animation:asmShake .35s}
.msdone{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:36px}.msdone span{padding:5px 10px;border-radius:12px;background:#1fa463;color:#fff;font-weight:900;font-size:14px}
@keyframes asmShake{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}`;
document.head.appendChild(css);

function scr(id,title){const s=document.createElement('section');s.className='screen';s.id=id;
  s.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">${title}</div></div><div id="${id}Body"></div>`;$('.app').appendChild(s);return s}
scr('asm','🌹 أسماء الله الحسنى');scr('asmG','🌹 احفظ');
let rb=null;const stopV=()=>{if(rb){try{rb.stop()}catch(e){}rb=null}};
$('#asm .back').onclick=()=>{snd();stopV();try{renderHome()}catch(e){}show('home')};
$('#asmG .back').onclick=()=>{snd();stopV();openMain()};

const card=document.createElement('button');card.className='bookcard asmcard';card.id='openAsma';
card.innerHTML=`<span class="cup">🌹</span><span><b>أسماء الله الحسنى</b><small id="asmLine"></small></span><span class="go">‹</span>`;
{const h=$('#openHifz');if(h)h.after(card);else $('#home').appendChild(card)}
card.onclick=()=>{snd();openMain()};
const nN=()=>Math.min(NAMES.length,A().asmN|0);
function line(){const n=nN(),r=rankOf(n);$('#asmLine').textContent=n?`${r?r[1]+' '+r[2]+' · ':''}${B('حفظتَ','حفظتِ')} ${arn(n)} من ${arn(NAMES.length)} اسمًا`:
  `${B('احفظ','احفظي')} أسماء الله بصوتك${SHIA()?'، وأسماء المعصومين الأربعة عشر':''} 🌹`}
line();

function rankBox(){const n=nN(),r=rankOf(n),nx=nextOf(n),pv=r?r[0]:0,f=nx?(n-pv)/(nx[0]-pv):1;
  return `<div class="asmrk"><span class="e">${r?r[1]:'🤍'}</span><span style="flex:1"><b>${r?r[2]:B('ابدأ رحلتك مع أسماء الله','ابدئي رحلتكِ مع أسماء الله')}</b>
   <small>${B('حفظتَ','حفظتِ')} ${arn(n)} من ${arn(NAMES.length)} اسمًا${nx?` · اللقب القادم ${nx[1]} «${nx[2]}» عند ${arn(nx[0])} اسمًا (💎 ${arn(nx[3])})`:' · ما شاء الله، أكملتها كلّها!'}</small>
   <div class="asmbar"><i style="width:${Math.round(f*100)}%"></i></div></span></div>`}

function openMain(){stopV();const n=nN(),done=Math.floor(n/GS)+(n>=NAMES.length?1:0),todayR=(A().gDay===new Date().toDateString()?((A().gToday||{}).asma|0):0);
  const ms=SHIA()?`<div class="asmsec" style="border-color:#9fd3aa;box-shadow:0 4px 0 #9fd3aa"><h3>✨ المعصومون الأربعة عشر عليهم السلام</h3>
    <p style="margin:0 0 8px;text-align:center;font-size:14px;color:#4a7a60;font-weight:800">${A().masum?`✅ ${B('حفظتَهم','حفظتِهم')} بالترتيب! لقب «محبّ المعصومين» لك 🌟`:`${B('احفظهم','احفظيهم')} بالترتيب، وخذ لقب «محبّ المعصومين» و💎 ١٠٠`}</p>
    <button class="asmbtn gr" id="msGo" style="width:100%">✨ ${A().masum?'راجع أسماء المعصومين':'ابدأ حفظ المعصومين'}<small>${arn(Math.min(3,A().msP|0))} من ٣ أجزاء${A().masum?' + التسميع ✅':''}</small></button></div>`:'';
  $('#asmBody').innerHTML=`${rankBox()}
   <button class="asmbtn" id="asmWird">🌹 ${B('ردّد','ردّدي')} أسماء الله اليوم<small>${todayR>=3?'✅ أضفتَ ٣ ورود لبيتك اليوم، ويمكنك الترديد للأجر 🤍':`كل ترديد بصوتك = وردة 🌹 في بيتك في الجنة (${arn(todayR)} من ٣ اليوم)`}</small></button>
   <div class="asmsec"><h3>📖 ${B('احفظ','احفظي')} الأسماء: ${arn(GROUPS.length)} مجموعة، كل مجموعة ${arn(GS)} أسماء</h3><div class="asmg">${GROUPS.map((g,i)=>{const ok=i<done,lk=i>done;
     return `<button data-g="${i}" class="${ok?'ok':lk?'lk':''}">${ok?'✅':lk?'🔒':'🌹'} ${arn(i+1)}<small>${g[0]}</small></button>`}).join('')}</div></div>
   ${ms}
   <p style="text-align:center;font-size:12.5px;color:var(--muted);margin:0">قال الله تعالى: ﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَى فَادْعُوهُ بِهَا﴾</p>`;
  $('#asmBody').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{snd();const i=+b.dataset.g;if(i>done){tone(220,.15,'square',.06);return}learn(i)});
  $('#asmWird').onclick=()=>{snd();wird()};
  const m=$('#msGo');if(m)m.onclick=()=>{snd();masum()};
  show('asm');scrollTo(0,0);line()}

function gTitle(t){$('#asmG .ttl').textContent=t}
/* حفظ مجموعة: ١) اقرأها بصوتك والكلمات ظاهرة ٢) من حفظك والكلمات مخفية */
function learn(i){stopV();const g=GROUPS[i],txt=g.join(' ');gTitle(`🌹 المجموعة ${arn(i+1)}`);
  const body=$('#asmGBody');
  const step=k=>{stopV();body.innerHTML=`<div class="asmsec"><h3>${k==1?`١) ${B('اقرأ','اقرئي')} الأسماء بصوتك`:`٢) الآن من ${B('حفظك','حفظكِ')}! الأسماء مخفية 🙈`}</h3>
      </div><div id="asmRB"></div>
      ${k==2?`<button class="asmbtn gd" id="asmBack1" style="font-size:15px">👀 أريد أن أراها مرة أخرى</button>`:''}`;
    rb=Voice.reciteBox($('#asmRB'),txt,{hide:k==2,pass:k==1?.7:.8,onResult:(s)=>{if(s<(k==1?.7:.8))return;
      if(k==1)setTimeout(()=>step(2),1300);else setTimeout(()=>passed(i),1100)}});
    const b1=$('#asmBack1');if(b1)b1.onclick=()=>{snd();step(1)}};
  step(1);show('asmG');scrollTo(0,0)}
function passed(i){stopV();const before=nN(),after=Math.max(before,Math.min(NAMES.length,(i+1)*GS));
  if(after>before){A().asmN=after;A().asmXp=(A().asmXp|0)+(after-before)*4;Aamal.save()}
  const r0=rankOf(before),r1=rankOf(after),up=r1&&r1!==r0;
  if(up){try{Deco.addJ(r1[3])}catch(e){}}
  try{[784,988,1175].forEach((f,k)=>tone(f,.15,'triangle',.13,k*.1))}catch(e){}
  modal(`<div style="font-size:56px">${up?r1[1]:'🌹'}</div><h3 style="margin:4px 0">${up?`لقب جديد: «${r1[2]}»!`:B('أحسنت! حفظتَ المجموعة','أحسنتِ! حفظتِ المجموعة')}</h3>
    <p>${B('حفظتَ','حفظتِ')} الآن <b>${arn(after)}</b> من ${arn(NAMES.length)} اسمًا من أسماء الله الحسنى 🤍${up?`<br>💎 +${arn(r1[3])} جوهرة لبيتك في الجنة`:''}</p>
    <div class="nav">${i+1<GROUPS.length?`<button class="btn gold" id="asmNx">التالية 🌹</button>`:''}<button class="btn sec" data-close>حسنًا</button></div>`,
   ()=>{const nx=$('#asmNx');if(nx)nx.onclick=()=>{closeModal();learn(i+1)}});
  openMain();line()}

/* الورد اليومي: يردّد مجموعة (التي يحفظها بالتناوب، أو الأولى) بصوته والأسماء ظاهرة → وردة */
function wird(){stopV();const n=nN(),have=Math.max(1,Math.ceil(n/GS)),k=(A().asmRep|0)%have,g=GROUPS[Math.min(k,GROUPS.length-1)];
  gTitle('🌹 وِرد الأسماء');
  $('#asmGBody').innerHTML=`<div class="asmsec"><h3>${B('ردّد','ردّدي')} أسماء الله بصوتك 🌹</h3><div class="asmnames">${g.map(x=>`<span>${x}</span>`).join('')}</div></div><div id="asmRB"></div>`;
  rb=Voice.reciteBox($('#asmRB'),g.join(' '),{pass:.6,onResult:s=>{if(s<.6)return;A().asmRep=(A().asmRep|0)+1;A().asmXp=(A().asmXp|0)+2;Aamal.save();
    let m=0;try{m=Aamal.grow('asma')}catch(e){}
    setTimeout(()=>modal(`<div style="font-size:56px">🌹</div><h3 style="margin:4px 0">${B('بارك الله فيك','بارك الله فيكِ')}!</h3><p>${m?'أُضيفت وردة إلى بيتك في الجنة 🏡':B('ردّدتَها','ردّدتِها')+' للأجر، والورود اليوم اكتملت 🤍'}<br>${B('ردّدتَ','ردّدتِ')} أسماء الله ${arn(A().asmRep)} مرة</p>
      <div class="nav"><button class="btn gold" id="asmAg">🌹 مرة أخرى</button><button class="btn sec" data-close>حسنًا</button></div>`,()=>{$('#asmAg').onclick=()=>{closeModal();wird()}}),1200)}});
  show('asmG');scrollTo(0,0)}

/* المعصومون: الأجزاء بالترتيب باللمس، ثم التسميع كله بالصوت */
function masum(){stopV();gTitle('✨ المعصومون الأربعة عشر');const p=Math.min(3,A().msP|0);
  $('#asmGBody').innerHTML=`<div class="asmsec" style="border-color:#9fd3aa;box-shadow:0 4px 0 #9fd3aa"><h3>✨ المعصومون الأربعة عشر عليهم السلام بالترتيب</h3>
    <div class="msl">${MS.map((m,i)=>`<div><i>${arn(i+1)}</i><span><b>${m[0]}</b> <small>${m[1]}</small></span></div>`).join('')}</div></div>
    ${MPARTS.map((x,k)=>`<button class="asmbtn ${k<p?'gr':k==p?'':'gd'}" data-p="${k}" ${k>p?'style="opacity:.55"':''}>${k<p?'✅':k==p?'👆':'🔒'} الجزء ${arn(k+1)}: رتّب من ${arn(x[0]+1)} إلى ${arn(x[1])}</button>`).join('')}
    <button class="asmbtn ${A().masum?'gr':''}" id="msV" ${p<3?'style="opacity:.55"':''}>${p<3?'🔒':'🎤'} التسميع: ${B('قل','قولي')} الأربعة عشر بصوتك من ${B('حفظك','حفظكِ')}</button>`;
  $('#asmGBody').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{snd();const k=+b.dataset.p;if(k>p){tone(220,.15,'square',.06);return}order(k)});
  $('#msV').onclick=()=>{snd();if(p<3){tone(220,.15,'square',.06);return}msVoice()};
  show('asmG');scrollTo(0,0)}
function order(k){stopV();const [a,b]=MPARTS[k],seq=MS.slice(a,b).map((m,i)=>({m,i:a+i}));let at=0,miss=0;
  const sh=seq.slice().sort(()=>Math.random()-.5);
  $('#asmGBody').innerHTML=`<div class="asmsec"><h3>👆 ${B('المس','المسي')} الأسماء بالترتيب (من ${arn(a+1)} إلى ${arn(b)})</h3><div class="msdone" id="msD"></div></div>
    <div class="mso">${sh.map(x=>`<button data-i="${x.i}">${x.m[0].replace('الإمام ','')}<br><small>${x.m[1]}</small></button>`).join('')}</div>
    <p id="msM" style="text-align:center;font-weight:800;color:#4a7a60;min-height:22px"></p>`;
  $('#asmGBody').querySelectorAll('[data-i]').forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.i;
    if(i===a+at){at++;btn.classList.add('ok');try{tone(523+at*60,.12,'triangle',.13)}catch(e){}
      $('#msD').insertAdjacentHTML('beforeend',`<span>${arn(i+1)}. ${MS[i][2]}</span>`);
      if(at===seq.length){const p=A().msP|0;if(k+1>p){A().msP=k+1;A().asmXp=(A().asmXp|0)+10;Aamal.save()}
        setTimeout(()=>modal(`<div style="font-size:52px">✨</div><h3 style="margin:4px 0">${B('أحسنت','أحسنتِ')}! ${miss?'':'بلا أي خطأ 🌟'}</h3><p>${k<2?`انتقل إلى الجزء ${arn(k+2)}`:'الآن التسميع بصوتك 🎤'}</p><div class="nav"><button class="btn gold" id="msNx">التالي ⬅️</button></div>`,
          ()=>{$('#msNx').onclick=()=>{closeModal();if(k<2)order(k+1);else msVoice()}}),500)}}
    else{miss++;btn.classList.remove('no');void btn.offsetWidth;btn.classList.add('no');try{tone(220,.15,'square',.06)}catch(e){}
      $('#msM').textContent=`${B('فكّر','فكّري')}: من رقم ${arn(a+at+1)}؟`}});
  show('asmG');scrollTo(0,0)}
function msVoice(){stopV();const txt=MS.map(m=>m[2]).join(' ');
  $('#asmGBody').innerHTML=`<div class="asmsec"><h3>🎤 ${B('قل','قولي')} أسماء المعصومين الأربعة عشر بالترتيب</h3>
    <p style="margin:0;text-align:center;font-size:14px;color:#4a7a60;font-weight:800">محمد، علي، فاطمة، الحسن، الحسين، ثم الأئمة بألقابهم: السجاد… حتى المهدي</p></div><div id="asmRB"></div>
    <button class="asmbtn gd" id="msSee" style="font-size:15px">👀 أريد أن أراهم مرة أخرى</button>`;
  rb=Voice.reciteBox($('#asmRB'),txt,{hide:true,pass:.8,onResult:s=>{if(s<.8)return;const first=!A().masum;
    A().masum=1;if(first){A().asmXp=(A().asmXp|0)+60;try{Deco.addJ(100)}catch(e){}}Aamal.save();
    setTimeout(()=>{modal(`<div style="font-size:56px">✨</div><h3 style="margin:4px 0">${first?'لقب جديد: «محبّ المعصومين» 🌟':B('أحسنت','أحسنتِ')+'!'}</h3><p>${B('حفظتَ','حفظتِ')} المعصومين الأربعة عشر عليهم السلام بالترتيب 🤍${first?'<br>💎 +١٠٠ جوهرة لبيتك في الجنة':''}</p><div class="nav"><button class="btn gold" data-close>الحمد لله</button></div>`);masum()},1200)}});
  $('#msSee').onclick=()=>{snd();masum()};show('asmG');scrollTo(0,0)}

window.Asma={open:openMain,masum:()=>{openMain();if(SHIA())masum()},count:nN,names:NAMES,line};
})();
