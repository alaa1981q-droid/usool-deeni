/* v30.8 «🧕 حجابي تاجي» — للبنات فقط (طلب الشيخ: «أسئلة للبنات فقط عن الحجاب، ومهمة تلبس حجاب وتحصل هدايا»).
   يُحمَّل بعد sunna.js وقبل السكربت الرئيسي (حتى تدخل أسئلته في مسابقة البنت).
   - أسئلة الحجاب HQ: تُضاف إلى QEXTRA فقط إذا كانت الطفلة بنتًا (usul5_cups_v1.sex=='g')، وتُعلَّم gl:1 فلا تدخل غرف الأونلاين.
   - شاشة «حجابي تاجي» (بطاقة في الرئيسية للبنات فقط): ٥ دروس قصيرة، مهمة اليوم (عمل حقيقي + تلبيس الدمية حجابًا)،
     أسئلة حجابي (٦ أسئلة، ٥ صحيحة = 💎١٥ مرة في اليوم)، ألوان حجاب تُفتح بالأيام، وزينة للبيت عند ٧ أيام، و💎٥٠ عند ١٥ يومًا.
   - لون الحجاب المختار يظهر على البنت في المدينة المجسّمة (mujassam.js يقرأ Hijab.col3()).
   - الحالة usul5_hijab_v1 {c,n,d,qd,g7,g15}. النصوص كتبها Claude — يراجعها الشيخ. لا آيات داخلها. */
(function(){
const K='usul5_hijab_v1';
let hb={c:0,n:0,d:'',qd:'',g7:0,g15:0};
try{const s=JSON.parse(localStorage.getItem(K)||'null');if(s)hb=Object.assign(hb,s)}catch(e){}
const hsave=()=>{try{localStorage.setItem(K,JSON.stringify(hb))}catch(e){}};
const sexNow=()=>{try{if(window.Cups&&Cups.sex)return Cups.sex;const s=JSON.parse(localStorage.getItem('usul5_cups_v1')||'null');return (s&&s.sex)||''}catch(e){return ''}};
const girl=()=>sexNow()==='g'&&!(window.isAdm&&isAdm());
const sunni=()=>{try{return !!(window.Sunna&&Sunna.on)}catch(e){return false}};
const S=s=>typeof window.SL=='function'?SL(s):s;
const $q=s=>document.querySelector(s);
const arn=n=>typeof ar=='function'?ar(n):String(n);
const esc=s=>String(s==null?'':s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'})[c]);
const dk=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const addJ=n=>{try{Deco.addJ(n)}catch(e){}};
const grow=t=>{try{Aamal.grow(t)}catch(e){}};
const party=()=>{try{fanfare();confetti()}catch(e){}};
const M=(h,f)=>{try{modal(h,f)}catch(e){}};

/* ===== الأسئلة (للبنات فقط) ===== */
const ZH=sunni()?'السيدة فاطمة بنت النبي رضي الله عنها':'السيدة فاطمة الزهراء عليها السلام';
const HQ=[
{t:'mcq',q:'الحجاب عبادةٌ تطيع بها البنتُ المؤمنة:',o:['الله تعالى','الموضة','صديقاتها'],a:0},
{t:'tf',q:'الحجاب تاجٌ على رأس البنت المؤمنة يزيدها جمالًا ووقارًا.',a:true},
{t:'mcq',q:'ماذا يستر الحجاب؟',o:['شعر البنت وجسمها','اليدين فقط','لا يستر شيئًا'],a:0},
{t:'mcq',q:'الحجاب الصحيح يكون:',o:['واسعًا ساترًا لا يشفّ','ضيّقًا يُظهر شكل الجسم','شفّافًا يُرى ما تحته'],a:0},
{t:'tf',q:'إذا كان الحجاب شفّافًا يُرى الشعر من تحته فهو حجابٌ كامل.',a:false},
{t:'mcq',q:'جاء ضيوفٌ رجالٌ غرباء إلى البيت، ماذا تفعل البنت المحجّبة؟',o:['تلبس حجابها قبل أن تخرج إليهم','تخرج إليهم كما هي','تترك حجابها في الغرفة'],a:0},
{t:'mcq',q:'أمام مَن تجلس البنتُ بلا حجاب في بيتها؟',o:['أبيها وأمّها وإخوتها','كل الضيوف','الجيران الرجال'],a:0},
{t:'mcq',q:'في أيّ سورةٍ من القرآن جاء أمرُ المؤمنات بالحجاب؟',o:['سورة النور','سورة الفيل','سورة الكوثر'],a:0},
{t:'mcq',q:'السيدة مريم عليها السلام قدوةُ البنات في:',o:['العفاف والطهارة والعبادة','الرياضة فقط','التجارة'],a:0},
{t:'mcq',q:ZH+' قدوةٌ للبنات في:',o:['الحياء والستر والعبادة','كثرة الكلام مع الغرباء','حبّ الظهور أمام الناس'],a:0},
{t:'mcq',q:'البنت تصلّي بلباسٍ:',o:['يستر شعرها وجسمها إلا الوجه والكفّين','بلا غطاءٍ للرأس','أيّ لباسٍ ولو كان قصيرًا'],a:0},
{t:'tf',q:'البنت المحجّبة تلعب وتتعلّم وتفرح، فالحجاب لا يمنعها من الخير.',a:true},
{t:'mcq',q:'إذا سخرت بنتٌ من حجابك، ماذا تفعلين؟',o:['أبتسم وأثبت على حجابي وأقول: أطيع ربّي','أخلع حجابي','أسخر منها أيضًا'],a:0},
{t:'mcq',q:'الحياءُ من:',o:['الإيمان','الضعف','الكسل'],a:0},
sunni()?{t:'mcq',q:'متى يجب الحجاب على البنت؟',o:['إذا بلغت','إذا صار عمرها عشرين سنة','لا يجب أبدًا'],a:0}
       :{t:'mcq',q:'متى يجب الحجاب على البنت؟',o:['إذا أكملت تسع سنين هلالية','إذا صار عمرها عشرين سنة','لا يجب أبدًا'],a:0},
{t:'tf',q:'إذا تعوّدت البنت الحجاب وهي صغيرة صار سهلًا وحبيبًا إليها حين تكبر.',a:true},
{t:'mcq',q:'تريدين الخروج إلى السوق مع ماما، ماذا تفعلين أولًا؟',o:['ألبس حجابي ولباسي الساتر','أخرج بسرعة كما أنا','أنتظر حتى يذهب الناس'],a:0},
{t:'mcq',q:'العفاف معناه:',o:['أن تحفظ البنت نفسها عمّا لا يرضي الله','كثرة الكلام','حبّ الظهور أمام الناس'],a:0},
{t:'mcq',q:'البنت المحجّبة في الشارع:',o:['تمشي بوقارٍ وأدب','ترفع صوتها لتلفت الأنظار','تقف في وسط الطريق'],a:0},
{t:'tf',q:'المرأة المسلمة لا تُظهر شعرها للرجال الغرباء.',a:true},
{t:'mcq',q:'من ثمرات الحجاب:',o:['يحفظ البنت ويُرضي الله عنها','يجعلها حزينة','يمنعها من الدراسة'],a:0},
{t:'order',q:'رتّبي خطوات لبس الحجاب:',items:['أختار حجابًا ساترًا غير شفّاف','أجمع شعري كلّه','ألبس الحجاب وأغطّي الشعر والرقبة','أنظر في المرآة: لا تظهر شعرة']}
].map(q=>{['q'].forEach(k=>q[k]=S(q[k]));if(q.o)q.o=q.o.map(S);q.gl=1;return q});
if(girl()&&typeof QEXTRA!=='undefined')HQ.forEach(q=>QEXTRA.push(Object.assign({},q)));

/* ===== الدروس ===== */
const LS=()=>[
['👑','حجابي تاجي','الحجاب طاعةٌ لله تعالى، أمر به المؤمنات في كتابه الكريم. وحين تلبس البنتُ حجابها فهي تقول بفعلها: أنا أحبّ ربّي وأطيعه. لذلك نسمّيه تاجًا؛ فالتاج يُلبس على الرأس فيزيد صاحبته عزّةً وجمالًا، والحجاب يزيد البنت وقارًا ونورًا.'],
['🧕','ماذا يستر الحجاب؟','الحجاب يستر شعر البنت ورقبتها وجسمها، ويبقى الوجه والكفّان. ويكون اللباس واسعًا لا يُظهر شكل الجسم، وسميكًا لا يشفّ عمّا تحته. وليس الحجاب قطعة قماش فقط، بل معه الحياء والأدب في المشي والكلام.'],
['⏰','متى ألبسه؟',sunni()?'يجب الحجاب على البنت إذا بلغت، ومن الجميل أن تتعوّد عليه وهي صغيرة حتى يصير حبيبًا إليها. تلبسه إذا خرجت من البيت، وإذا جاء ضيوف رجال غرباء، وتلبس لباس الصلاة الساتر كلّما صلّت. وأمام أبيها وأمّها وإخوتها تجلس في بيتها براحتها.':'يجب الحجاب على البنت إذا أكملت تسع سنين هلالية، ومن الجميل أن تتعوّد عليه وهي صغيرة حتى يصير حبيبًا إليها. تلبسه إذا خرجت من البيت، وإذا جاء ضيوف رجال غرباء، وتلبس لباس الصلاة الساتر كلّما صلّت. وأمام أبيها وأمّها وإخوتها تجلس في بيتها براحتها.'],
['🌷','قدوتي',S('السيدة مريم عليها السلام كانت مثالًا في العفاف والعبادة، و'+ZH+' كانت مثالًا في الحياء والستر وطاعة الله. والبنت المسلمة تحبّهما وتقتدي بهما، فتكون في لباسها وكلامها ومشيها مثل الزهرة الجميلة المحفوظة.')],
['💪','أثبت على حجابي','قد تسمع البنتُ المحجّبة كلامًا يضايقها، لكنها لا تحزن ولا تغضب؛ تبتسم وتثبت على حجابها وتقول بأدب: أنا أطيع ربّي. ومن ثبتت على طاعة الله أحبّها الله وأحبّها الناس الطيّبون. والحجاب لا يمنعها من العلم واللعب والفرح، فهي تتعلّم وتلعب وتنجح وهي محجّبة.']];

/* ===== مهمة اليوم ===== */
const TASKS=[
'صلّي صلاةً اليوم وأنتِ لابسة حجاب الصلاة الساتر',
'البسي حجابك قبل أن تخرجي من البيت اليوم',
'ساعدي ماما في طيّ الحجابات وترتيبها',
'علّمي أختك أو صديقتك كيف تلبس حجاب الصلاة',
'إذا جاء ضيوفٌ رجالٌ غرباء، البسي حجابك قبل أن تسلّمي عليهم',
'امشي اليوم بوقارٍ وأدب، وتكلّمي بصوتٍ هادئ',
'رتّبي حجاب صلاتك وسجّادتك في مكانٍ نظيف',
'قولي لماما: شكرًا لأنكِ علّمتني الحجاب، وقبّلي يدها'];
// الألوان: [اسم، لون CSS، لون للمدينة، يُفتح بعد كم يوم]
const COL=[['أبيض','#ffffff',0xffffff,0],['وردي','#f6a6c4',0xf06fa0,0],['سماوي','#9fd0f2',0x6fb6e8,0],['بنفسجي','#c7a6ef',0xa77fe0,2],
 ['أخضر','#9fdcb4',0x5cbf86,4],['أصفر','#f6dc7a',0xeec84a,6],['كحلي','#3f5a96',0x2f4a86,9],['ذهبي','#e8b93b',0xd9a521,12]];
const open_=c=>hb.n>=c[3];
const colI=()=>{const i=hb.c|0;return COL[i]&&open_(COL[i])?i:0};
function doll(ci,big){const c=COL[ci][1],dk2=ci==6?'#2a3d6a':'rgba(0,0,0,.12)';
  return `<svg viewBox="0 0 120 150" width="${big?150:70}" height="${big?188:88}" aria-hidden="true">
  <ellipse cx="60" cy="146" rx="34" ry="4" fill="rgba(0,0,0,.12)"/>
  <path d="M28 146 L38 86 Q60 76 82 86 L92 146 Z" fill="#f2a3bd"/><path d="M28 146 L38 86 Q60 76 82 86 L92 146 Z" fill="${dk2}" opacity=".25"/>
  <path d="M22 70 Q20 22 60 18 Q100 22 98 70 Q96 96 60 104 Q24 96 22 70 Z" fill="${c}" stroke="#d6dde8" stroke-width="1.5"/>
  <ellipse cx="60" cy="58" rx="24" ry="27" fill="#f6cfa6"/>
  <path d="M34 52 Q60 22 86 52" fill="none" stroke="${c}" stroke-width="9"/>
  <circle cx="51" cy="60" r="3.2" fill="#3a2a22"/><circle cx="69" cy="60" r="3.2" fill="#3a2a22"/>
  <circle cx="45" cy="70" r="4" fill="#ff9aa8" opacity=".6"/><circle cx="75" cy="70" r="4" fill="#ff9aa8" opacity=".6"/>
  <path d="M53 72 Q60 78 67 72" fill="none" stroke="#c0343a" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M40 92 Q60 104 80 92 L84 118 Q60 128 36 118 Z" fill="${c}" stroke="#d6dde8" stroke-width="1.2"/>
  ${hb.n>=15?'<text x="60" y="16" font-size="18" text-anchor="middle">👑</text>':''}</svg>`}

const css=document.createElement('style');css.textContent=`
.hmtile.hjb{background:linear-gradient(160deg,#ffe1ec,#f8c6dc);color:#6b2141;box-shadow:0 4px 0 #e6a9bf,0 8px 16px rgba(0,0,0,.1),inset 0 2px 0 #fff}.hmtile.hjb small{color:#8a3a5c}
.hjg{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:8px 0}
.hjg button{font:inherit;font-weight:900;font-size:15px;border:0;border-radius:16px;padding:10px 8px;cursor:pointer;color:#3b2a40;background:var(--c);box-shadow:0 4px 0 var(--d),0 6px 12px rgba(0,0,0,.08),inset 0 2px 0 #fff}
.hjg button small{display:block;font-size:12px;font-weight:700;color:#6b5a70}.hjg button:active{transform:translateY(3px)}
.hjc{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:6px 0}
.hjc button{width:42px;height:42px;border-radius:50%;border:3px solid #fff;box-shadow:0 3px 0 #c9b6c3,0 0 0 2px #e6c9d8;cursor:pointer;font-size:16px}
.hjc button.on{box-shadow:0 3px 0 #b0306a,0 0 0 4px #e0306a}.hjc button[disabled]{opacity:.45;cursor:default}
.hjtx{text-align:right;font-size:16.5px;line-height:1.9;background:#fff7fb;border-radius:14px;padding:10px 12px;box-shadow:inset 0 0 0 2px #f6d3e2}
.hjbar{height:10px;border-radius:8px;background:#f3dbe6;overflow:hidden;margin:4px 0}.hjbar i{display:block;height:100%;background:linear-gradient(90deg,#f06fa0,#e0306a)}`;
document.head.appendChild(css);
const C6=[['#ffe1ec','#e6a9bf'],['#ece3ff','#b9a6e6'],['#dcecff','#9dbde6'],['#fff3c4','#e3c56e'],['#dff5e3','#9fd3aa'],['#d9f5f1','#94d1c8']];
const PAL=i=>`--c:${C6[i%6][0]};--d:${C6[i%6][1]}`;
const nextGift=()=>{const n=hb.n;const c=COL.find(c=>c[3]>n);const L=[];if(c)L.push([c[3],'🎨 لون '+c[0]]);if(n<7)L.push([7,'🌼 زينة لبيتك']);if(n<15)L.push([15,'👑 تاج للدمية و💎٥٠']);L.sort((a,b)=>a[0]-b[0]);return L[0]};

function hub(){const ci=colI(),done=hb.d===dk(),ng=nextGift();
  M(`<div style="display:flex;align-items:center;justify-content:center;gap:10px">${doll(ci)}<div style="text-align:right"><h3 style="margin:0">🧕 حجابي تاجي</h3>
   <p style="margin:2px 0;font-size:14px;font-weight:800">أيام الحجاب: ${arn(hb.n)} 🌸</p>${ng?`<p style="margin:0;font-size:12.5px;color:#8a3a5c;font-weight:800">🎁 بعد ${arn(ng[0]-hb.n)} ${ng[0]-hb.n==1?'يوم':'أيام'}: ${ng[1]}</p>`:'<p style="margin:0;font-size:12.5px;font-weight:800">🌟 فتحتِ كلّ الهدايا!</p>'}</div></div>
   <div class="hjg">
    <button style="${PAL(0)}" id="hjT">${done?'✅':'🧕'} مهمة اليوم<small>${done?'أنجزتِها اليوم، ما شاء الله':'💎٥ وهديّة تقرّبكِ'}</small></button>
    <button style="${PAL(1)}" id="hjQ">❓ أسئلة حجابي<small>${hb.qd===dk()?'ربحتِ جائزتها اليوم ✅':'٥ من ٦ صحيحة = 💎١٥'}</small></button>
    <button style="${PAL(2)}" id="hjL">📖 أتعلّم عن حجابي<small>٥ دروس قصيرة</small></button>
    <button style="${PAL(3)}" id="hjC">🎨 لون حجابي<small>يظهر عليكِ في مدينتك</small></button>
    ${hb.n>=15?`<button style="${PAL(4)};grid-column:1/-1" id="hjCt">📜 شهادة «بطلة العفاف»</button>`:''}
   </div><div class="nav"><button class="btn sec" data-close>رجوع</button></div>`,()=>{
    $q('#hjT').onclick=task;$q('#hjQ').onclick=quiz;$q('#hjL').onclick=()=>lesson(0);$q('#hjC').onclick=()=>colors(hub);const ct=$q('#hjCt');if(ct)ct.onclick=()=>{try{const c=Hamas.certs().find(c=>c.id=='hj15');if(c)Hamas.showCert(c)}catch(e){}}})}

function colors(back){let ci=colI();
  const draw=()=>M(`<h3 style="margin:2px 0">🎨 اختاري لون حجابك</h3><div style="text-align:center">${doll(ci,1)}</div>
   <div class="hjc">${COL.map((c,i)=>`<button data-c="${i}" class="${i==ci?'on':''}" style="background:${c[1]}" ${open_(c)?'':'disabled'} title="${c[0]}">${open_(c)?'':'🔒'}</button>`).join('')}</div>
   <p style="margin:2px 0;font-size:13px">🔒 الألوان المقفلة تُفتح بأيام مهمة الحجاب</p>
   <div class="nav"><button class="btn gold" id="hjCs">💾 هذا لوني</button><button class="btn sec" id="hjCb">رجوع</button></div>`,()=>{
    document.querySelectorAll('#modalIn [data-c]').forEach(b=>b.onclick=()=>{ci=+b.dataset.c;draw()});
    $q('#hjCs').onclick=()=>{hb.c=ci;hsave();back()};$q('#hjCb').onclick=back});
  draw()}

function task(){const d=dk();
  if(hb.d===d){M(`<div style="font-size:50px">🌸</div><h3 style="margin:2px 0">أنجزتِ مهمة اليوم</h3><p>ما شاء الله! تعالي غدًا لمهمةٍ جديدة 🤍</p><div class="nav"><button class="btn sec" id="hjB">رجوع</button></div>`,()=>{$q('#hjB').onclick=hub});return}
  const day=Math.floor(Date.now()/864e5),t=TASKS[day%TASKS.length];let ci=colI();
  const draw=()=>M(`<h3 style="margin:2px 0">🧕 مهمة اليوم</h3><div class="hjtx" style="text-align:center;font-weight:900">${esc(t)}</div>
   <p style="margin:6px 0 0;font-size:14px;font-weight:800">أوّلًا: ألبسي دميتكِ حجابها 👇</p><div style="text-align:center">${doll(ci,1)}</div>
   <div class="hjc">${COL.map((c,i)=>open_(c)?`<button data-c="${i}" class="${i==ci?'on':''}" style="background:${c[1]}" title="${c[0]}"></button>`:'').join('')}</div>
   <p style="margin:2px 0;font-size:13.5px">ثم اعملي المهمة واضغطي «عملتُها». الله يراكِ ويحبّ الصادقين 🤍</p>
   <div class="nav"><button class="btn gold" id="hjDo">✅ عملتُها</button><button class="btn sec" id="hjB">ليس بعد</button></div>`,()=>{
    document.querySelectorAll('#modalIn [data-c]').forEach(b=>b.onclick=()=>{ci=+b.dataset.c;draw()});
    $q('#hjB').onclick=hub;$q('#hjDo').onclick=()=>{hb.c=ci;hb.d=d;hb.n=(hb.n|0)+1;hsave();addJ(5);grow('akhlaq');gifts()}});
  draw()}

function gifts(){const n=hb.n,L=['💎 +٥ لبيتك في الجنة'];
  COL.forEach(c=>{if(c[3]&&c[3]===n)L.push('🎨 لون حجاب جديد: '+c[0])});
  if(n>=7&&!hb.g7){hb.g7=1;let ok=false;try{ok=Deco.grant('d_hijab')}catch(e){}L.push('🌼 زينة جديدة في بيتك: «ياسمينة الحجاب»')}
  let cert=0;if(n>=15&&!hb.g15){hb.g15=1;addJ(50);cert=1;L.push('👑 تاجٌ لدميتك و💎 ٥٠ و📜 شهادة «بطلة العفاف» باسمك!')}
  hsave();party();
  M(`<div style="text-align:center">${doll(colI(),1)}</div><h3 style="margin:2px 0">ما شاء الله! أحسنتِ 🌸</h3><p style="font-size:15px;line-height:1.8">${L.join('<br>')}</p>
   <p style="margin:2px 0;font-size:13px">الحجاب طاعةٌ لله، تقبّل الله منكِ 🤍</p><div class="nav">${cert?'<button class="btn gold" id="hjCt">📜 شهادتي</button>':''}<button class="btn gold" id="hjB">🧕 حجابي تاجي</button><button class="btn sec" data-close>الحمد لله 🤲</button></div>`,()=>{$q('#hjB').onclick=hub;const ct=$q('#hjCt');if(ct)ct.onclick=()=>{try{const c=Hamas.certs().find(c=>c.id=='hj15');if(c)Hamas.showCert(c)}catch(e){}}})}

function lesson(i){const L=LS(),x=L[i];
  M(`<div style="font-size:46px">${x[0]}</div><h3 style="margin:2px 0">${x[1]} <small style="font-size:13px">(${arn(i+1)} من ${arn(L.length)})</small></h3><div class="hjtx">${esc(x[2])}</div>
   <div class="nav">${i<L.length-1?'<button class="btn gold" id="hjN">التالي ⬅️</button>':'<button class="btn gold" id="hjQ2">❓ اختبري نفسك</button>'}${i>0?'<button class="btn sec" id="hjP">➡️ السابق</button>':''}<button class="btn sec" id="hjB">رجوع</button></div>`,()=>{
    const n=$q('#hjN');if(n)n.onclick=()=>lesson(i+1);const p=$q('#hjP');if(p)p.onclick=()=>lesson(i-1);const q=$q('#hjQ2');if(q)q.onclick=quiz;$q('#hjB').onclick=hub})}

function quiz(){const pool=HQ.filter(q=>q.t!=='order').slice().sort(()=>Math.random()-.5).slice(0,6);let i=0,ok=0;
  const step=()=>{if(i>=pool.length)return end();const q=pool[i];
    const opts=q.t==='tf'?[{t:'صح ✓',ok:q.a},{t:'خطأ ✗',ok:!q.a}]:q.o.map((t,k)=>({t,ok:k==q.a})).sort(()=>Math.random()-.5);
    M(`<p style="margin:0;font-size:13px;font-weight:800">سؤال ${arn(i+1)} من ${arn(pool.length)}</p><div class="hjbar"><i style="width:${i/pool.length*100}%"></i></div>
     <div class="hjtx" style="font-weight:900;text-align:center">${esc(q.q)}</div>
     <div class="hjg" style="grid-template-columns:1fr">${opts.map((x,k)=>`<button style="${PAL(k)}" data-o="${k}">${esc(x.t)}</button>`).join('')}</div><div class="fb" id="hjFb"></div>`,()=>{
      document.querySelectorAll('#modalIn [data-o]').forEach(b=>b.onclick=()=>{const x=opts[+b.dataset.o];
        document.querySelectorAll('#modalIn [data-o]').forEach(y=>{y.disabled=true;if(opts[+y.dataset.o].ok)y.style.outline='3px solid #1fa463'});
        const f=$q('#hjFb');if(x.ok){ok++;f.className='fb ok';f.textContent='✅ أحسنتِ!';try{Voice.chime()}catch(e){}}else{f.className='fb bad';f.textContent='🌱 الجواب الصحيح بالأخضر'}
        try{window.onAnswer&&onAnswer(q,x.ok,'hijab')}catch(e){}
        setTimeout(()=>{i++;step()},x.ok?900:1800)})})};
  const end=()=>{const win=ok>=5,first=win&&hb.qd!==dk();if(first){hb.qd=dk();hsave();addJ(15);grow('akhlaq');party()}
    M(`<div style="font-size:50px">${win?'🏅':'🌷'}</div><h3 style="margin:2px 0">${arn(ok)} من ${arn(pool.length)}</h3><p>${win?(first?'رائع! 💎 +١٥ لبيتك':'رائع! (جائزة اليوم أخذتِها، تعالي غدًا)'):'اقرئي دروس حجابي ثم حاولي مرة ثانية 💪'}</p>
     <div class="nav"><button class="btn gold" id="hjR">🔁 مرة ثانية</button><button class="btn sec" id="hjB">رجوع</button></div>`,()=>{$q('#hjR').onclick=quiz;$q('#hjB').onclick=hub})};
  step()}

/* ===== بطاقة الرئيسية (للبنات فقط) ===== */
function tile(){const home=$q('#home');if(!home)return;let t=$q('#hjTile');
  if(!girl()){if(t)t.remove();return}
  if(!t){t=document.createElement('button');t.id='hjTile';t.className='hmtile hjb';t.onclick=hub}
  const done=hb.d===dk(),k=(done?1:0)+'|'+hb.n+'|'+colI();
  if(t.dataset.k!==k){t.dataset.k=k;t.innerHTML=`<span class="e">🧕</span><span><b>حجابي تاجي</b><small>${done?`✅ أنجزتِ مهمة اليوم · أيام الحجاب: ${arn(hb.n)}`:'🎁 مهمة اليوم تنتظرك · دروس وأسئلة وهدايا'}</small></span>`}
  const ref=$q('#openWird');if(ref&&ref.parentNode===home){if(ref.nextElementSibling!==t)ref.after(t)}else if(!t.parentNode)home.appendChild(t)}
const boot=()=>{tile();setInterval(tile,3000)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

window.Hijab={girl,today:()=>dk(),open:hub,HQ,col3:()=>girl()?COL[colI()][2]:null,get st(){return hb}};
})();
