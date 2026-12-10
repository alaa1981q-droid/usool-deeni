/* maydan.js (v31.8: رتب، تحدّي اليوم، الذكر، برج الراية) — ربط لعبة «ميادين النصر» (للأشبال ٩ سنوات فما فوق) ببيت الطفل في الجنة.
   اللعبة على نفس الموقع (alaa1981q-droid.github.io/maydan/) تكتب مفاتيح ما ربحه الطفل في localStorage «maydan_gifts».
   هنا نقرأها ونعطي لكل مفتاح معروف هديته مرة واحدة فقط (المحفوظ في Aamal.d.mdg المختوم بـ seal.js)،
   والجوائز ثابتة في الجدول R، فلا يقدر أحد أن يزيدها بتعديل القائمة. في تطبيق الأندرويد (APK) اللعبة تفتح من الموقع،
   فهداياها لا تصل إلا لمن يستعمل الرابط (الموقع)، لأن ذاكرة التطبيق منفصلة. */
(function(){
const URL='maydan/index.html?from=app',QK='maydan_gifts';
// المفتاح: [جواهر، النص، الرمز، هدية للبيت]
const R={
  badr_shura:[10,['عملتَ بالشورى عند آبار بدر','عملتِ بالشورى عند آبار بدر'],'💧','d_shura'],
  badr_win:[20,'نصرٌ في بدر بالصبر وحسن التدبير','⚔️'],
  badr_quiz:[10,['تعلّمتَ سيرة غزوة بدر','تعلّمتِ سيرة غزوة بدر'],'📖'],
  uhud_arch:[10,['وضعتَ الرماة حيث أمر النبيّ صلى الله عليه وآله','وضعتِ الرماة حيث أمر النبيّ صلى الله عليه وآله'],'🏹'],
  uhud_held:[20,['ثبتَّ مع المؤمنين في أُحُد','ثبتِّ مع المؤمنين في أُحُد'],'🛡️','d_thabat'],
  uhud_quiz:[10,['تعلّمتَ سيرة غزوة أُحُد','تعلّمتِ سيرة غزوة أُحُد'],'📖'],
  khandaq_learn:[10,['تعرّفتَ على ميدان الخندق وأماكنه','تعرّفتِ على ميدان الخندق وأماكنه'],'🗺️'],   // (v40.7) قرأ لافتات الميدان الخمس
  khandaq_dig:[10,['تعاونتَ مع المسلمين في حفر الخندق','تعاونتِ مع المسلمين في حفر الخندق'],'⛏️','d_khandaq'],
  khandaq_win:[20,['صبرتَ وحرستَ الخندق يوم الأحزاب','صبرتِ وحرستِ الخندق يوم الأحزاب'],'🌪️'],
  khandaq_quiz:[10,['تعلّمتَ سيرة غزوة الخندق','تعلّمتِ سيرة غزوة الخندق'],'📖'],
  fath_rahma:[10,['اخترتَ الرحمة يوم فتح مكة','اخترتِ الرحمة يوم فتح مكة'],'🕊️','d_rahma'],
  fath_aman:[20,['أدخلتَ أهل مكة في الأمان','أدخلتِ أهل مكة في الأمان'],'🕋'],
  fath_quiz:[10,['تعلّمتَ سيرة فتح مكة','تعلّمتِ سيرة فتح مكة'],'📖'],
  // (v26.7) خيبر وحُنَين
  khaybar_cut:[10,['قطعتَ طريق المدد عن حصون خيبر كما فعل النبيّ صلى الله عليه وآله','قطعتِ طريق المدد عن حصون خيبر كما فعل النبيّ صلى الله عليه وآله'],'🚧'],
  khaybar_win:[20,['صبرتَ على الحصار حتى فُتحت حصون خيبر','صبرتِ على الحصار حتى فُتحت حصون خيبر'],'🚩'],
  khaybar_quiz:[10,['تعلّمتَ سيرة غزوة خيبر','تعلّمتِ سيرة غزوة خيبر'],'📖'],
  hunayn_back:[10,['جمعتَ المسلمين حول النبيّ صلى الله عليه وآله يوم حُنَين','جمعتِ المسلمين حول النبيّ صلى الله عليه وآله يوم حُنَين'],'📣'],
  hunayn_win:[20,['رجعتَ بعد الهزيمة فجاء النصر يوم حُنَين','رجعتِ بعد الهزيمة فجاء النصر يوم حُنَين'],'🏳️'],
  hunayn_quiz:[10,['تعلّمتَ سيرة غزوة حُنَين','تعلّمتِ سيرة غزوة حُنَين'],'📖'],
  // (v31.8) رتب القائد وإكمال الرحلة
  mrank_1:[15,'رتبة جديدة في ميادين النصر: فارس','🐎'],
  mrank_2:[25,'رتبة جديدة في ميادين النصر: قائد','⚔️','d_khayma'],
  mrank_3:[50,'رتبة جديدة في ميادين النصر: قائد الميادين','🏆'],
  maydan_all:[50,['أكملتَ رحلة الغزوات كلّها، فارتفع «برج الراية» في مدينتك','أكملتِ رحلة الغزوات كلّها، فارتفع «برج الراية» في مدينتك'],'🚩','d_rayah']
};
/* (v31.8) مفاتيح يومية: تحدّي اليوم (١٠) وذكر الله قبل المعركة (٣)، تُقبل فقط إن كان تاريخها اليوم أو أمس أو غدًا */
const RD={mdaily:[10,['أنجزتَ تحدّي اليوم في ميادين النصر','أنجزتِ تحدّي اليوم في ميادين النصر'],'🎯'],mdhikr:[3,['ذكرتَ الله بصوتك قبل المعركة','ذكرتِ الله بصوتك قبل المعركة'],'🤲']};
const dk=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
function rOf(k){if(R[k])return R[k];const m=/^(mdaily|mdhikr)_(\d{8})$/.exec(k);if(!m)return null;
  const n=new Date(),ok=[-1,0,1].some(o=>dk(new Date(n.getFullYear(),n.getMonth(),n.getDate()+o))==+m[2]);return ok?RD[m[1]]:null}
const $q=s=>document.querySelector(s),Bx=(m,g)=>window.Cups&&Cups.sex==='g'?g:m;
let wait=null;
function busy(){const m=$q('#modal'),c=$q('#celebrate');if((m&&m.classList.contains('on'))||(c&&c.classList.contains('on')))return true;
  const on=$q('.screen.on');return !!(on&&['quiz','contest','online','baytrace'].includes(on.id))}
function take(){
  if(!window.Aamal||!window.Deco||typeof modal!=='function')return;
  let q=[];try{q=JSON.parse(localStorage.getItem(QK)||'[]')||[]}catch(e){}
  const d=Aamal.d;d.mdg=d.mdg||{};const t0=dk(new Date(Date.now()-3*864e5));for(const k in d.mdg){const m=/_(\d{8})$/.exec(k);if(m&&/^md(aily|hikr)_/.test(k)&&+m[1]<t0)delete d.mdg[k]} // ننظّف المفاتيح اليومية القديمة
  const fresh=q.filter(k=>rOf(k)&&!d.mdg[k]);if(!fresh.length)return;
  if(busy()){clearTimeout(wait);wait=setTimeout(take,4000);return}
  let j=0;const rows=[];
  fresh.forEach(k=>{const r=rOf(k);d.mdg[k]=1;j+=r[0];rows.push(`<div class="row"><span>${r[2]}</span>${Array.isArray(r[1])?Bx(r[1][0],r[1][1]):r[1]} · 💎 ${r[0]}</div>`);
    if(r[3]&&Deco.grant(r[3])){const it=Deco.item(r[3]);rows.push(`<div class="row" style="background:#e3f7ea"><span>${it.e}</span>جائزة لبيتك: ${it.name} 🏡</div>`)}});
  Aamal.save();Deco.addJ(j);
  try{Aamal.grow('dars',Math.min(3,fresh.length))}catch(e){}   // 🌻 «درس نجحت فيه» في حديقة الأعمال + النقاط
  modal(`<div class="lvup"><div class="big">🏡</div><h3 style="margin:2px 0;color:#14794f">هدايا من «ميادين النصر»!</h3>
    <p style="margin:0 0 6px;color:#8a5a00">${Bx("تعلّمتَ","تعلّمتِ")} سيرة نبيّك صلى الله عليه وآله فكبر بيتك في الجنة 💎 +${j}</p>${rows.join('')}
    <p style="margin:8px 0 0;font-size:13px;color:#5a4a2a">🌱 طلب العلم عملٌ صالح، والجنة الحقيقية بالصلاة والصدق وبرّ الوالدين.</p>
    <div class="nav"><button class="btn gold" data-close>الحمد لله 🤲</button></div></div>`);
}
function card(){const body=$q('#wjGamesBody');if(!body||$q('#wjMaydan'))return;
  const b=document.createElement('button');b.className='bookcard';b.id='wjMaydan';b.style.cssText='border-color:#c9962b;box-shadow:0 5px 0 #e0bb6a';
  b.innerHTML='<span class="cup">⚔️</span><span><b>ميادين النصر</b><small>عِش غزوات النبيّ صلى الله عليه وآله، وتعلّم الشورى والطاعة والثبات، وابنِ بيتك في الجنة · للأشبال من ٩ سنوات فما فوق</small></span><span class="go">‹</span>';
  b.onclick=()=>{location.href=URL};
  const first=body.querySelector('.bookcard');body.insertBefore(b,first||null)}
/* v26.4: ملخّص «ميادين النصر» للإدارة في profiles/$uid (مفاتيح صغيرة، لا تحتاج تغيير القواعد):
   ms = نجوم كل محطة «badr:3,uhud:2,...»، mn = مجموع النجوم، mh = بطاقات الأبطال، mt = آخر لعب */
const BIDS=['badr','uhud','khandaq','khaybar','hunayn','fath'];
function summary(){let PL=null;try{PL=JSON.parse(localStorage.getItem('maydan_players_v1')||'null')}catch(e){}
  const L=(PL&&PL.list)||[],p=L.find(x=>x.id==='app')||L.find(x=>x.id===PL.cur)||L[0];if(!p)return null;
  const s=p.s||{},ms=BIDS.filter(k=>s[k]>0).map(k=>k+':'+Math.min(3,s[k]|0)).join(',');
  return {ms,mn:BIDS.reduce((a,k)=>a+Math.min(3,s[k]|0),0),mh:Object.keys(p.c||{}).length,mt:+p.t||0}}
let pubTry=0;
function publish(){const S=summary();if(!S||(!S.mt&&!S.mn))return;
  const A=window.OnlineAPI;if(!A||!A.db||!A.profile||!A.me){if(++pubTry<6)setTimeout(publish,10000);return}
  const k=JSON.stringify(S);let last='';try{last=localStorage.getItem('maydan_pub')||''}catch(e){}
  if(k===last&&A.profile.mt===S.mt)return;
  Object.assign(A.profile,S);A.db.ref('profiles/'+A.me).update(S).then(()=>{try{localStorage.setItem('maydan_pub',k)}catch(e){}}).catch(()=>{})}
function boot(){card();setTimeout(take,2500);setTimeout(publish,6000)}
if(document.readyState==='complete')boot();else addEventListener('load',boot);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){setTimeout(take,800);pubTry=0;setTimeout(publish,3000)}});
window.Maydan={take,URL,summary,publish};
})();
