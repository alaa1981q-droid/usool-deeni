/* 🎤 صوتي — الطفل يقرأ بصوته والتطبيق يصحّح له.
   - التصحيح بالكلمات: يستعمل التعرّف على الكلام في المتصفح (Chrome/Android مع إنترنت). إذا لم يتوفّر (مثل تطبيق الأندرويد)
     نسمع الصوت فقط ونشجّع الطفل، ولا ندّعي أننا صحّحنا الكلمات.
   - العدّاد الصوتي (الصلاة على النبي، التسبيح): يعدّ كل مرة يتكلم فيها الطفل ثم يسكت، ويعمل بلا إنترنت.
   - Aamal: مخزن الأعمال الصالحة المشترك (salah.js و alqab.js و jannah.js تقرأ منه). */
(function(){
/* ---------- مخزن الأعمال ---------- */
const AKEY='usul5_aamal_v1';
let as={sal:0,tas:0,tilawa:0,surOk:{},pray:{},prayN:0,fiqh:{},akhlaq:0,way:'',deedDay:'',deedDone:{}};
try{const s=JSON.parse(localStorage.getItem(AKEY)||'null');if(s&&typeof s.sal=='number')as=Object.assign(as,s)}catch(e){}
const asave=()=>{try{localStorage.setItem(AKEY,JSON.stringify(as))}catch(e){}};
const today=()=>new Date().toDateString();
const dk=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
/* 🧹 البيت يتّسخ إذا ترك الطفل الأعمال الصالحة (v7.8):
   يومٌ بلا عمل لا يضرّ، بعدها كل يوم يزيد الوسخ درجة (حتى ٤). وكل عملٍ صالح ينظّف درجة. dirt = الدرجة، lastDeed = آخر يوم فيه عمل. */
const dayN=(t=Date.now())=>{const d=new Date(t);return Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/864e5)};
if(!as.lastDeed){as.lastDeed=dayN();asave()}
function dirtNow(){const idle=dayN()-(as.lastDeed||dayN()),want=Math.max(0,Math.min(4,idle-1));if(want>(as.dirt|0)){as.dirt=want;asave()}return as.dirt|0}
function cleanOne(){const before=dirtNow();as.lastDeed=dayN();if(before>0){as.dirt=before-1;asave();setTimeout(()=>cleanBanner(as.dirt),900)}else asave()}
function cleanBanner(left){const d=document.createElement('div');d.className='ctbanner b3';d.style.cssText='font-size:18px;top:24%;white-space:normal;max-width:90vw;text-align:center';
  d.textContent=left?`🧹 نظّفتَ جزءًا من بيتك! باقي ${ar(left)} حتى يلمع ✨`:'✨ بيتك صار نظيفًا ويلمع! أحسنت 🤍';document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
window.Aamal={get d(){return as},save:asave,dirt:dirtNow,cleanOne,cleanAll(){as.dirt=0;as.lastDeed=dayN();asave()},
  add(k,n){as[k]=(as[k]||0)+n;
    if(k=='sal'){as.salLog=as.salLog||{};as.salLog[dk()]=(as.salLog[dk()]||0)+n;const lim=Date.now()-40*864e5;Object.keys(as.salLog).forEach(d=>{const [y,m,dd]=d.split('-');if(new Date(+y,m-1,+dd).getTime()<lim)delete as.salLog[d]})}
    asave();window.Alqab&&Alqab.soon()},
  // مجموع الصلوات على النبي وآله بالصوت في آخر ٣٠ يومًا
  salWin(){const L=as.salLog||{};let s=0;for(let i=0;i<30;i++)s+=L[dk(Date.now()-i*864e5)]||0;return s},
  // عمل يومي واحد يعطي جائزة مرة في اليوم
  firstToday(k){if(as.deedDay!=today()){as.deedDay=today();as.deedDone={}}if(as.deedDone[k])return false;as.deedDone[k]=1;asave();return true},
  doneToday(k){return as.deedDay==today()&&!!as.deedDone[k]},
  /* 🌱 حديقة الأعمال: كل عملٍ صالح يضيف شيئًا جميلًا إلى البيت (يظهر للأصدقاء أيضًا).
     الحرف يُحفظ في gl (آخر ٨٠ عملًا تظهر في البيت)، وgN = مجموع الأعمال، وgc = عدد كل نوع. */
  get GROW(){return GROW},grow(k,n=1){const g=GROW[k];if(!g)return 0;cleanOne();const d=today();if(as.gDay!=d){as.gDay=d;as.gToday={}}as.gToday=as.gToday||{};
    const room=Math.max(0,(g[3]||5)-(as.gToday[k]||0)),m=Math.min(n,room);
    if(m>0){as.gToday[k]=(as.gToday[k]||0)+m;as.gl=((as.gl||'')+g[2].repeat(m)).slice(-80);as.gN=(as.gN||0)+m;as.gc=as.gc||{};as.gc[k]=(as.gc[k]||0)+m;asave();
      setTimeout(()=>{grownBanner(g,m);window.Alqab&&Alqab.soon()},350)}
    // 💎 ماسات دائمة من الذكر بالصوت (حتى بعد إكمال كل شيء): ٥ لكل عشر، حتى ٨ مرات باليوم لكل نوع
    const jw={sal:5,tas:5}[k];if(jw&&window.Deco&&Deco.challenge&&Deco.challenge(jw*n,'g_'+k))setTimeout(()=>jwBanner(jw*n),m>0?2700:350);
    return m}};
// [الرمز، الاسم، حرف الحفظ، الحد اليومي، اسم العمل]
const GROW={sal:['🌹','وردة','a',3,SL('الصلاة على النبي وآله')],tas:['🐦','عصفور','b',3,'التسبيح'],pray:['🌷','زهرة','c',5,'صلاة صلّيتها'],
  ayah:['⭐','نجمة','d',4,'آيات قرأتها بصوتك'],fiqh:['🌳','شجرة','e',3,'تعلّم الوضوء والصلاة'],hifz:['🌴','نخلة','f',2,'سورة حفظتها'],
  akhlaq:['🦋','فراشة','g',2,'خُلقٌ جميل'],wird:['🍎','تفاحة','h',1,'الورد اليومي'],dars:['🌻','دوّار شمس','i',3,'درس نجحت فيه'],win:['🏵️','وردة الأبطال','j',3,'فوز في تحدٍّ'],ctst:['🎈','بالون','k',4,'تحدٍّ لعبته']};
function jwBanner(n){const d=document.createElement('div');d.className='ctbanner b3';d.style.cssText='font-size:18px;top:14%;white-space:normal;max-width:90vw;text-align:center';d.textContent='💎 +'+(typeof ar=='function'?ar(n):n)+' ماسات لبيتك في الجنة! بارك الله فيك';document.body.appendChild(d);setTimeout(()=>d.remove(),2400)}
function grownBanner(g,m){const d=document.createElement('div');d.className='ctbanner b3';d.style.cssText='font-size:18px;top:14%;white-space:normal;max-width:90vw;text-align:center';
  d.textContent=`🏡 أُضيف إلى بيتك في الجنة: ${g[0]} ${g[1]}${m>1?' ×'+ar(m):''}`;document.body.appendChild(d);setTimeout(()=>d.remove(),1500);
  try{[1047,1319].forEach((f,i)=>tone(f,.12,'sine',.1,i*.08))}catch(e){}}

const boy=()=>!window.Cups||Cups.sex!='g';
const B=(m,f)=>boy()?m:f;

/* ---------- توحيد الكتابة للمقارنة: بلا تشكيل، والألفات واحدة، والتاء المربوطة هاء ---------- */
function norm(t){return String(t||'').replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g,'')
  .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
  .replace(/[^ء-ي\s]/g,' ').replace(/\s+/g,' ').trim()}
const words=t=>norm(t).split(' ').filter(Boolean);
function lev(a,b){if(a==b)return 0;const m=a.length,n=b.length;if(!m||!n)return m+n;let p=[...Array(n+1).keys()];
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=c}return p[n]}
// تشابه كلمتين: نفس الكلمة، أو فرق حرف واحد في الكلمات الطويلة (أخطاء التعرّف على الكلام)
function same(a,b){if(a==b)return true;const s=x=>x.replace(/^(و|ف)?(ال)?/,'');if(s(a)==s(b)&&s(a).length>1)return true;
  const L=Math.max(a.length,b.length);return L>=4&&lev(a,b)<=(L>=7?2:1)}
/* يقارن النص المطلوب بما سمعناه (عدّة احتمالات)، ويرجع لكل كلمة: هل قيلت؟ */
function compare(target,heards){const T=words(target);let best={ok:T.map(()=>false),score:0};
  (heards||[]).forEach(h=>{const H=words(h);const n=T.length,m=H.length,dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
    for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)dp[i][j]=same(T[i-1],H[j-1])?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
    const ok=T.map(()=>false);let i=n,j=m;while(i>0&&j>0){if(same(T[i-1],H[j-1])&&dp[i][j]==dp[i-1][j-1]+1){ok[i-1]=true;i--;j--}else if(dp[i-1][j]>=dp[i][j-1])i--;else j--}
    const sc=n?ok.filter(Boolean).length/n:0;if(sc>best.score)best={ok,score:sc}});
  return best}

/* ---------- الاستماع ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canCorrect=()=>!!SR&&navigator.onLine!==false;
let cur=null;
function stopAll(){if(cur){try{cur.stop()}catch(e){}cur=null}}
/* استماع واحد مع التصحيح: يرجع وعدًا بـ {texts:[...]} أو {err} */
function hear(onLevel){stopAll();return new Promise(res=>{let rec;try{rec=new SR()}catch(e){return res({err:'nosr'})}
  rec.lang='ar-SA';rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=4;
  let finals=[],interim=[],done=false,silence=0,heard=false,started=false;
  const end=r=>{if(done)return;done=true;clearTimeout(silence);clearTimeout(hard);clearTimeout(wd);try{rec.stop()}catch(e){}cur=null;res(r)};
  const out=()=>{const f=finals.length?finals:[];const all=[];
    // نجمع النص كله مع كل الاحتمالات للمقطع الأخير
    const base=f.map(a=>a[0]).join(' '),lastAlt=interim.length?interim:[''];lastAlt.forEach(x=>all.push((base+' '+x).trim()));
    if(f.length){const k=f.length-1;f[k].forEach(x=>all.push(f.slice(0,k).map(a=>a[0]).concat(x).join(' ')))}
    return {texts:[...new Set(all.filter(Boolean))]}};
  rec.onresult=e=>{heard=true;interim=[];for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i],alts=[...r].map(a=>a.transcript);
      if(r.isFinal)finals.push(alts);else interim=alts}
    onLevel&&onLevel(1,norm(finals.map(a=>a[0]).join(' ')+' '+(interim[0]||'')));
    clearTimeout(silence);silence=setTimeout(()=>end(out()),1600)};
  rec.onspeechstart=()=>{onLevel&&onLevel(1)};
  // بعض متصفحات الحاسوب (Brave/Opera/Chromium…) فيها التعرّف لكنه لا يبدأ أبدًا ولا يعطي خطأ → نتحوّل لكاشف الصوت
  rec.onstart=rec.onaudiostart=()=>{started=true};
  const wd=setTimeout(()=>{if(!started&&!heard)end({err:'nostart'})},3500);
  rec.onerror=e=>end(heard?out():{err:e.error||'err'});
  rec.onend=()=>end(heard?out():{err:'no-speech'});
  const hard=setTimeout(()=>end(heard?out():{err:'no-speech'}),20000);
  cur={stop:()=>end(heard?out():{err:'stopped'})};
  try{rec.start()}catch(e){end({err:'start'})}})}

/* كاشف الصوت (بلا إنترنت): يعدّ المقاطع المنطوقة. يرجع كائنًا فيه stop() */
const IN_APK=location.host=='appassets.androidplatform.net';
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
/* آيباد/آيفون (Safari): AudioContext يجب أن يُنشأ ويُشغَّل داخل لمسة الطفل نفسها، وإلا يبقى صامتًا (المايك يُفتح لكن لا نسمع شيئًا).
   لذلك نُحضّره فورًا عند الضغط على المايك، قبل انتظار إذن المايك. */
let preAC=null;
function warm(){try{if(!preAC||preAC.state=='closed')preAC=new (window.AudioContext||window.webkitAudioContext)();if(preAC.state=='suspended')preAC.resume()}catch(e){preAC=null}}
/* raw=true: بلا «تنظيف الضوضاء» ولا تقليل الصدى. بعض مايكات الحاسوب (Intel Smart Sound، مايك بعدّة قنوات)
   يصلنا صوتها شبه صامت مع هذه المعالجة في Chrome/Edge، فنجرّب الصوت الخام إذا لم نسمع شيئًا. */
async function openMic(raw){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw {name:'NoMedia'};
  const c=raw?{echoCancellation:false,noiseSuppression:false,autoGainControl:false}:{echoCancellation:true,noiseSuppression:true,autoGainControl:true};
  try{return await navigator.mediaDevices.getUserMedia({audio:c})}
  catch(e){if(e&&(e.name=='NotAllowedError'||e.name=='SecurityError'))throw e;
    return await navigator.mediaDevices.getUserMedia({audio:true})}}
/* رسالة واضحة للطفل/الأهل حسب سبب فشل المايك */
function micHelp(e){const n=(e&&e.name)||'err';
  if(n=='NotAllowedError'||n=='SecurityError')return IN_APK
    ?'المايك ممنوع عن التطبيق. افتح إعدادات الهاتف ← التطبيقات ← جنّتي الصغيرة ← الأذونات ← الميكروفون ← سماح'
    :IOS?'الآيباد منع المايك. افتح الإعدادات ← Safari ← الميكروفون ← سماح (أو اضغط «ᴀA» بجانب الرابط ← إعدادات موقع الويب ← الميكروفون ← سماح)، ثم أعد فتح الصفحة'
    :'المتصفح منع المايك. اضغط 🔒 بجانب رابط الموقع ← الأذونات ← الميكروفون ← سماح، ثم أعد فتح الصفحة. وتأكّد أن الحاسوب فيه مايك (أو سمّاعة بمايك) مُشغَّل';
  if(n=='NotFoundError'||n=='OverconstrainedError')return 'لم نجد مايكًا في هذا الجهاز';
  if(n=='NotReadableError'||n=='AbortError')return 'المايك مشغول بتطبيق آخر (مكالمة أو تسجيل). أغلقه وجرّب';
  return 'لم نستطع فتح المايك';}
/* المايك مفتوح لكن لا يصل منه صوت (مكتوم، أو المتصفح اختار مايكًا آخر في الحاسوب) */
const MOB=/Android|iPhone|iPad|Mobile/.test(navigator.userAgent)||IOS,FFX=/Firefox\//.test(navigator.userAgent);
/* بعض لابتوبات HP (مايك Intel Smart Sound بأربع قنوات) يصل صوتها خربانًا إلى Chrome/Edge، ويعمل في Firefox (v25.9) */
const FFTIP=' — وإذا بقي لا يسمعك، افتح التطبيق بمتصفح Firefox فهو يقرأ مايك بعض الحواسيب بشكل صحيح';
function quietMsg(dead){return (!MOB&&!FFX?quietMsg0(dead)+FFTIP:quietMsg0(dead))}
function quietMsg0(dead){return dead
  ?(/Android|iPhone|iPad|Mobile/.test(navigator.userAgent)||IOS)?'🎤 المايك لا يوصل أي صوت. تأكّد أن فتحة المايك غير مغطّاة وأنه غير مشغول بمكالمة أو تطبيق آخر، ثم أعد المحاولة'
  :'🎤 المايك لا يوصل أي صوت. في الحاسوب: اضغط 🔒 بجانب الرابط ← الميكروفون واختر المايك الصحيح، وتأكّد أنه غير مكتوم (زر الكتم في السمّاعة أو الكيبورد)، ثم أعد المحاولة'
  :B('لا أسمعك جيدًا 🎤 اقترب من المايك وارفع صوتك قليلًا','لا أسمعكِ جيدًا 🎤 اقتربي من المايك وارفعي صوتك قليلًا')}
async function vad({onLevel,onUtter,onQuiet,minMs=650}){
  let stream=await openMic();
  let ac=preAC;preAC=null;if(!ac||ac.state=='closed')ac=new (window.AudioContext||window.webkitAudioContext)();
  if(ac.state=='suspended')await Promise.race([ac.resume(),new Promise(r=>setTimeout(r,1500))]);
  const an=ac.createAnalyser();an.fftSize=1024;let src=ac.createMediaStreamSource(stream);src.connect(an);
  const buf=new Float32Array(an.fftSize);
  /* العتبة نسبية لضجيج الغرفة (يُتابَع باستمرار) وليست رقمًا ثابتًا، حتى يعمل المايك الضعيف أيضًا (v25.8) */
  let noise=-1,thr=.02,talking=false,start=0,lastLoud=0,raf=0,stopped=false,quietT=0,peak=0,rawTried=false,t0=performance.now(),tS=t0;
  async function goRaw(){rawTried=true;try{const ns=await openMic(true);if(stopped){ns.getTracks().forEach(x=>x.stop());return}
      try{src.disconnect()}catch(e){}stream.getTracks().forEach(x=>x.stop());stream=ns;src=ac.createMediaStreamSource(ns);src.connect(an);noise=-1;peak=0;tS=performance.now()}catch(e){}}
  function loop(){if(stopped)return;an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;const rms=Math.sqrt(s/buf.length),t=performance.now();
    // (v34.3) ضجيج الغرفة لا يرتفع أثناء كلام الطفل؛ قبلها كان التكرار المتواصل يرفع العتبة فيتوقف العدّ
    if(noise<0)noise=rms;else if(rms<noise)noise+=(rms-noise)*.08;else if(!talking)noise+=(rms-noise)*.0015;else if(t-start>6000)noise+=(rms-noise)*.0004;
    thr=Math.max(.0025,noise*2.3);
    const warm=t-tS<400,loud=!warm&&(rms>thr||(talking&&rms>thr*.65));onLevel&&onLevel(Math.min(1,rms/(thr*3)),loud);
    if(!warm&&rms>peak)peak=rms;
    // ٥ ثوانٍ بلا صوت مع المعالجة → نجرّب الصوت الخام مرة واحدة
    if(!lastLoud&&!rawTried&&t-t0>5000)goRaw();
    // ٩ ثوانٍ بلا أي صوت → غالبًا المايك مكتوم أو غير موصول أو المتصفح اختار مايكًا آخر
    if(!lastLoud&&t-t0>9000&&t-quietT>8000){quietT=t;onQuiet&&onQuiet(peak<.0015)}
    if(loud){lastLoud=t;if(!talking){talking=true;start=t}}
    else if(talking&&t-lastLoud>480){talking=false;const d=lastLoud-start;if(d>=minMs)onUtter&&onUtter(d)}
    raf=requestAnimationFrame(loop)}
  loop();
  return {stop(){stopped=true;cancelAnimationFrame(raf);try{stream.getTracks().forEach(x=>x.stop())}catch(e){}try{ac.close()}catch(e){}}}}

/* ---------- الشكل ---------- */
const css=document.createElement('style');
css.textContent=`
.vx{background:#fff;border:3px solid #13958c;border-radius:24px;padding:12px 12px 10px;text-align:center}
.vx .tx{font-size:21px;line-height:2.1;color:#0b3d27;font-weight:700}
.vx .tx.q{font-family:'Amiri Quran','Amiri',serif;font-weight:400;font-size:25px}
.vx .tx .w{display:inline-block;margin:0 2px;border-radius:8px;padding:0 3px;transition:background .3s,color .3s}
.vx .tx .w.ok{background:#d9f5e3;color:#0e7a3e}.vx .tx .w.no{background:#fde2e0;color:#c43d38}
.vx .tx.hide .w:not(.ok):not(.no){filter:blur(8px)}
.valt{margin:8px auto 2px;padding:8px;border-radius:16px;background:#fff8e1;box-shadow:0 3px 0 #e3c56e,inset 0 1px 0 #fff}.vat{font-size:13px;font-weight:700;color:#6b5200;margin-bottom:6px;line-height:1.6}
.valt button,.vqo,.vqn{display:inline-block;margin:3px;border:none;border-radius:14px;padding:8px 12px;font-weight:800;font-size:14px;font-family:inherit;background:#dcecff;color:#1d3f6e;box-shadow:0 3px 0 #9dbde6,0 4px 8px rgba(0,0,0,.08),inset 0 1px 0 #fff}
.valt .vj,.valt .vjy{background:#ece3ff;color:#4a2b8a;box-shadow:0 3px 0 #b9a6e6,0 4px 8px rgba(0,0,0,.08),inset 0 1px 0 #fff}
.vqz{padding:4px}.vqh{font-size:13px;font-weight:700;color:#13958c;margin-bottom:6px}.vqq{font-size:17px;font-weight:800;margin:6px 0 10px;line-height:1.7}.vqo{display:block;width:100%;margin:6px 0;font-size:15.5px;padding:10px;background:#dff5e3;color:#14532d;box-shadow:0 3px 0 #9fd3aa,inset 0 1px 0 #fff}
.vqo.ok{background:#1fa463;color:#fff}.vqo.no{background:#fde2e0;color:#c43d38}.vqm{min-height:22px;font-weight:700;margin-top:4px}
.vmic{width:96px;height:96px;border-radius:50%;border:none;background:radial-gradient(circle at 35% 30%,#4fd1c5,#13958c);color:#fff;font-size:44px;margin:8px auto 4px;display:grid;place-items:center;box-shadow:0 6px 0 #0d6b65;position:relative}
.vmic:active{transform:translateY(3px);box-shadow:0 3px 0 #0d6b65}
.vmic.on{background:radial-gradient(circle at 35% 30%,#ff8a80,#e2504a);box-shadow:0 6px 0 #a8332e;animation:pulse 1s infinite}
.vmic .ring{position:absolute;inset:-8px;border-radius:50%;border:4px solid #4fd1c5;opacity:0;transition:transform .08s,opacity .08s;pointer-events:none}
.vmsg{min-height:28px;font-weight:800;font-size:16px;margin:4px 0}
.vmsg.ok{color:#0e7a3e}.vmsg.bad{color:#c43d38}.vmsg.mid{color:#8a5a00}
.vnote{font-size:13px;color:var(--muted);line-height:1.6}
.vnomic{display:block;margin:10px auto 2px;border:none;border-radius:14px;padding:10px 18px;font:inherit;font-size:16px;font-weight:900;color:#2c4a3a;background:#fff3c4;box-shadow:0 4px 0 #e0c35a,0 6px 12px rgba(0,0,0,.08),inset 0 1px 0 #fff}
.vnomic[hidden]{display:none}
.vprog{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;margin:6px 0}.vprog i{width:16px;height:8px;border-radius:6px;background:#dcebe2}.vprog i.ok{background:#1fa463}.vprog i.mid{background:#f2b632}.vprog i.cur{background:#13958c}
.vcount{font-size:64px;font-weight:800;color:#14794f;line-height:1.1;font-variant-numeric:tabular-nums}
.vbeads{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0}
.vbeads i{width:24px;height:24px;border-radius:50%;background:#e6efe9;border:2px solid #cfe2d6;font-style:normal;font-size:14px;display:grid;place-items:center}
.vbeads i.on{background:radial-gradient(circle at 35% 30%,#7bf0a8,#14794f);border-color:#0e5a3a;animation:bpopin .4s}
.vfly{position:fixed;left:50%;top:45%;font-size:42px;pointer-events:none;z-index:60;animation:vfly 1.1s ease-out forwards}
@keyframes vfly{from{transform:translate(-50%,0) scale(.6);opacity:1}to{transform:translate(-50%,-160px) scale(1.4);opacity:0}}
`;
document.head.appendChild(css);
function fly(e){const d=document.createElement('div');d.className='vfly';d.textContent=e;document.body.appendChild(d);setTimeout(()=>d.remove(),1200)}
const chime=()=>{try{[784,988,1319].forEach((f,i)=>tone(f,.14,'triangle',.13,i*.07))}catch(e){}};
const buzz=()=>{try{tone(330,.18,'sine',.1);tone(262,.25,'sine',.1,.15)}catch(e){}};

/* ---------- صندوق «اقرأ بصوتك» لنص واحد ----------
   el: العنصر، text: النص، opts: {quran, hide, pass:0.8, onResult(score,mode)} */
function reciteBox(el,text,opts={}){const T=words(text),raw=String(text).split(/\s+/).filter(Boolean);
  const pass=opts.pass||.8;let busy=false,ns=0,mode=canCorrect()?'sr':'vad';
  el.innerHTML=`<div class="vx"><div class="tx ${opts.quran?'q':''} ${opts.hide?'hide':''}">${raw.map((w,k)=>`<span class="w" data-k="${k}">${w}</span>`).join(' ')}</div>
    <button class="vmic" aria-label="ابدأ القراءة بصوتك"><span class="ring"></span>🎤</button>
    <div class="vmsg">${B('اضغط','اضغطي')} على المايك و${B('اقرأ','اقرئي')} بصوتٍ واضح</div>
    <div class="vnote">${mode=='sr'?'✅ التطبيق يسمعك ويصحّح كلماتك':'🔈 جهازك لا يدعم تصحيح الكلمات (أو لا يوجد إنترنت)، فانتبه أنت للكلمات'}</div>
    <button class="vnomic" hidden>✋ ${B('أكمل','أكملي')} بدون مايك</button></div>`;
  const mic=el.querySelector('.vmic'),msg=el.querySelector('.vmsg'),ring=el.querySelector('.ring'),spans=[...el.querySelectorAll('.w')];
  // الكلمات المعروضة (مع التشكيل) قد تختلف في العدد عن الكلمات الموحّدة إذا كان فيها رموز وقف فقط
  const map=[];raw.forEach((w,k)=>{if(words(w).length)map.push(k)});
  const say=(t,c)=>{msg.className='vmsg '+(c||'');msg.textContent=t};
  const paint=ok=>{spans.forEach(s=>s.classList.remove('ok','no'));ok.forEach((v,i)=>{const s=spans[map[i]];if(s)s.classList.add(v?'ok':'no')})};
  // (v44.2) لا يوجد مايك يعمل: طريق واضح «أكمل بدون مايك» — يقرأ الطفل بصوته وحده ثم يضغط «قرأتُها» (بدل طريق مسدود)
  const nb=el.querySelector('.vnomic'),note=el.querySelector('.vnote');
  const noMic=t=>{nb.hidden=false;if(t)note.textContent=t};
  nb.onclick=()=>{stopAll();if(vh){vh.stop();vh=null}busy=false;mic.classList.remove('on');ring.style.opacity=0;
    const tx=el.querySelector('.tx');mic.style.display='none';nb.style.display='none';
    // (v44.3) النص المخفي (التسميع من الحفظ) يبقى مخفيًّا وهو يقرأ، ويظهر بعد «قرأتُها» ليتأكّد بنفسه
    if(!opts.hide)tx.classList.remove('hide');
    note.textContent=opts.hide?B('🤍 قلها من حفظك بصوتك، ثم اضغط «قرأتُها» لترى الكلمات وتتأكّد','🤍 قوليها من حفظكِ بصوتكِ، ثم اضغطي «قرأتُها» لتري الكلمات وتتأكّدي')
      :B('🤍 اقرأها بصوتك وحدك قراءةً صحيحة، ثم اضغط «قرأتُها»','🤍 اقرئيها بصوتك وحدكِ قراءةً صحيحة، ثم اضغطي «قرأتُها»');
    say(opts.hide?B('قلها الآن من حفظك 🙈','قوليها الآن من حفظكِ 🙈'):B('اقرأ الآن على مهل 📖','اقرئي الآن على مهل 📖'),'mid');
    const ok=document.createElement('button');ok.className='vnomic';ok.textContent='✔ قرأتُها';nb.after(ok);
    const fin=()=>{chime();say(B('أحسنت 👍','أحسنتِ 👍'),'ok');opts.onResult&&opts.onResult(1,'nomic')};
    ok.onclick=()=>{if(!opts.hide){ok.remove();return fin()}
      tx.classList.remove('hide');ok.style.display='none';say(B('قارن بما قلت: هل قلتها كلها صحيحة؟','قارني بما قلتِ: هل قلتِها كلها صحيحة؟'),'mid');
      const y=document.createElement('button');y.className='vnomic';y.textContent='✔ نعم، صحيحة';
      const a=document.createElement('button');a.className='vnomic';a.textContent=B('🔁 أعيد من حفظي','🔁 أعيد من حفظي');
      ok.after(y,a);y.onclick=()=>{y.remove();a.remove();ok.remove();fin()};
      a.onclick=()=>{y.remove();a.remove();tx.classList.add('hide');ok.style.display='';say(B('قلها الآن من حفظك 🙈','قوليها الآن من حفظكِ 🙈'),'mid')}}};
  const NOM='🎤 لا يوجد مايك يعمل في هذا الجهاز الآن';
  try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)noMic(NOM);
    else if(navigator.mediaDevices.enumerateDevices)navigator.mediaDevices.enumerateDevices().then(d=>{if(d.length&&!d.some(x=>x.kind=='audioinput'))noMic(NOM)}).catch(()=>{})}catch(e){}
  mic.onclick=async()=>{if(busy){stopAll();if(vh){vh.stop();vh=null}return}
    warm();busy=true;mic.classList.add('on');spans.forEach(s=>s.classList.remove('ok','no'));
    if(mode=='sr'){say(B('أسمعك… اقرأ الآن 👂','أسمعكِ… اقرئي الآن 👂'),'mid');
      const r=await hear((lv,partial)=>{ring.style.opacity=.9;ring.style.transform='scale(1.15)';setTimeout(()=>{ring.style.opacity=0;ring.style.transform='none'},180);
        if(partial){const c=compare(text,[partial]);c.ok.forEach((v,i)=>{const s=spans[map[i]];if(s&&v)s.classList.add('ok')})}});
      busy=false;mic.classList.remove('on');
      if(r.err){if(r.err=='no-speech'||r.err=='aborted')ns++;
        if(r.err=='not-allowed'||r.err=='service-not-allowed'||r.err=='audio-capture'||r.err=='network'||r.err=='nosr'||r.err=='start'||r.err=='nostart'||r.err=='language-not-supported'||ns>=2){mode='vad';
          if(nb.hidden)note.textContent='🔈 تصحيح الكلمات لا يعمل على هذا الجهاز الآن.';if(r.err=='audio-capture')noMic(NOM);
          if(r.err=='nostart')return mic.onclick();say(B('اضغط المايك مرة أخرى','اضغطي المايك مرة أخرى'),'mid')}
        else say(B('لم أسمع شيئًا، اقترب من المايك وارفع صوتك قليلًا','لم أسمع شيئًا، اقتربي من المايك وارفعي صوتك قليلًا'),'mid');return}
      ns=0;const c=compare(text,r.texts);paint(c.ok);const miss=c.ok.filter(v=>!v).length;
      if(c.score>=pass){chime();say(c.score==1?B('ممتاز! قرأتَها كلّها صحيحة 🌟','ممتاز! قرأتِها كلّها صحيحة 🌟'):B(`أحسنت! 👍 لكن انتبه ${miss==1?'للكلمة الحمراء':'للكلمات الحمراء'} وأعدها`,`أحسنتِ! 👍 لكن انتبهي ${miss==1?'للكلمة الحمراء':'للكلمات الحمراء'} وأعيديها`),'ok')}
      else{buzz();say(miss<=2?`قريب جدًا! ${B('انتبه','انتبهي')} للكلمات الحمراء ثم ${B('أعد','أعيدي')} 💪`:`${B('حاول','حاولي')} مرة أخرى، ${B('اقرأ','اقرئي')} على مهل 💪`,'bad')}
      opts.onResult&&opts.onResult(c.score,'sr',c)}
    else{say(B('أسمعك… اقرأ الآن، ثم اسكت قليلًا','أسمعكِ… اقرئي الآن، ثم اسكتي قليلًا'),'mid');
      try{vh=await vad({minMs:Math.min(2500,350*T.length),onLevel:(l,loud)=>{ring.style.opacity=loud?.9:0;ring.style.transform=`scale(${1+l*.35})`},
        onQuiet:d=>{say(quietMsg(d),'bad');if(d)noMic()},
        onUtter:()=>{if(!vh)return;vh.stop();vh=null;busy=false;mic.classList.remove('on');ring.style.opacity=0;chime();
          say(B('سمعتك! أحسنت 👍 هل قرأتَ كل الكلمات صحيحة؟','سمعتكِ! أحسنتِ 👍 هل قرأتِ كل الكلمات صحيحة؟'),'ok');
          el.querySelector('.tx').classList.remove('hide');opts.onResult&&opts.onResult(1,'vad')}});
        if(vh&&nb.hidden)note.textContent='🔈 تصحيح الكلمات لا يعمل هنا، سنسمع صوتك فقط، وانتبه أنت للكلمات'}
      catch(e){busy=false;mic.classList.remove('on');say(micHelp(e)+' 🎤','bad');noMic(NOM)}}};
  let vh=null;
  return {stop(){stopAll();if(vh){vh.stop();vh=null}}}}

/* ---------- عدّاد صوتي: قلها ١٠ مرات ----------
   مع التعرّف على الكلام: لا يُعدّ إلا إذا قال الطفل كلمات الذكر نفسها (أغلبها وبالترتيب).
   حيث لا يتوفّر التعرّف (APK أو بلا إنترنت): كاشف صوت فقط، مع مدة أدنى تناسب طول الذكر، ونقول ذلك بصراحة. */
function alignWin(T,W){const n=T.length,m=W.length,dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)dp[i][j]=same(T[i-1],W[j-1])?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
  let i=n,j=m,last=-1;while(i>0&&j>0){if(same(T[i-1],W[j-1])&&dp[i][j]==dp[i-1][j-1]+1){if(last<0)last=j-1;i--;j--}else if(dp[i-1][j]>=dp[i][j-1])i--;else j--}
  return {k:dp[n][m],last}}
/* كم مرة قيلت العبارة كاملة تقريبًا في النص المسموع */
function countPhrase(phrase,text){const T=words(phrase),H=words(text),n=T.length;if(!n)return 0;
  const need=n<=3?n:n-1;let c=0,i=0;// يُسمح بكلمة واحدة فقط لم يلتقطها التعرّف
  while(i<H.length){if(!T.some(t=>same(t,H[i]))){i++;continue}
    let e=0;for(let L=need;L<=n+2&&i+L<=H.length;L++)if(alignWin(T,H.slice(i,i+L)).k>=need){e=L;break}
    if(e){c++;i+=e}else i++}
  return c}
/* استماع متواصل: جلسة قصيرة بعد جلسة (أسلم من continuous في أندرويد الذي يكرّر النص) */
/* (v34.3) عدّ متسامح للعدّاد: يكفي أن يلتقط التعرّف نصف كلمات الذكر تقريبًا (مثل «صلّ على محمد»)؛
   الذكر بالصوت عبادة الطفل، والتعرّف على الكلام في الهواتف يُسقط كلمات كثيرة. */
function countLoose(phrase,text){const T=words(phrase),H=words(text),n=T.length;if(!n)return 0;
  const need=n<=2?1:Math.ceil(n/2);let c=0,i=0;
  while(i<H.length){if(!T.some(t=>same(t,H[i]))){i++;continue}
    let bk=0,bL=0;for(let L=1;L<=n+2&&i+L<=H.length;L++){const k=alignWin(T,H.slice(i,i+L)).k;if(k>bk){bk=k;bL=L}}
    // عبارة من كلمتين (سبحان الله): كلمة «الله» وحدها لا تكفي، لا بد من «سبحان»
    if(bk>=need&&(n>2||bk>=2||same(T[0],H[i]))){c++;i+=bL}else i++}
  return c}
function listenLoop({onText,onFail}){let stopped=false,rec=null,finals=[],quick=0,ever=false,wd=0;const T0=Date.now();
  const fail=er=>{if(stopped)return;stopped=true;clearTimeout(wd);if(rec){try{rec.abort()}catch(e){}rec=null}onFail(er)};
  const go=()=>{if(stopped)return;let fatal=null,t0=Date.now(),interim='',got=false,started=false;
    try{rec=new SR()}catch(e){stopped=true;return onFail('nosr')}
    rec.onstart=rec.onaudiostart=()=>{started=true};
    // لا يبدأ أبدًا (بعض متصفحات الحاسوب)، أو لم يلتقط كلمة واحدة في ١٢ ثانية → كاشف الصوت
    clearTimeout(wd);wd=setTimeout(()=>{if(!started&&!got)fail('nostart');else if(!ever&&Date.now()-T0>12000)fail('silent')},3500);
    rec.lang='ar-SA';rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
    rec.onresult=e=>{got=true;ever=true;interim='';let fin=false;for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];
        if(r.isFinal){finals.push(r[0].transcript);fin=true}else interim+=' '+r[0].transcript}
      onText(finals.join(' ')+' '+interim,fin,finals,interim)};
    rec.onerror=e=>{const er=e.error||'err';if(/not-allowed|service-not-allowed|network|audio-capture|language-not-supported/.test(er))fatal=er};
    rec.onend=()=>{rec=null;if(stopped)return;if(fatal){stopped=true;return onFail(fatal)}
      quick=(!got&&Date.now()-t0<400)?quick+1:0;if(quick>=6){stopped=true;return onFail('loop')}
      if(!ever&&Date.now()-T0>12000){stopped=true;return onFail('silent')}
      setTimeout(go,120)};
    try{rec.start()}catch(e){stopped=true;onFail('start')}};
  go();
  return {stop(){stopped=true;clearTimeout(wd);if(rec){try{rec.abort()}catch(e){}rec=null}}}}
const altQ=t=>Math.min(8,3+Math.floor(t/15)),altJ=t=>t*5; // (v32.1) بديل المايك: عدد الأسئلة وثمن الجواهر
function counter(el,{phrase,target=10,emoji='💚',onDone,alt:ALT=true}){let n=0,vh=null,doneF=false,useSR=canCorrect(),fails=0;
  const nw=words(phrase).length;
  el.innerHTML=`<div class="vx"><div class="tx" style="font-size:24px">${phrase}</div>
    <div class="vcount" id="vcN">${ar(0)}</div><div class="vbeads">${Array.from({length:target},(_,k)=>`<i data-b="${k}"></i>`).join('')}</div>
    <button class="vmic" aria-label="ابدأ"><span class="ring"></span>🎤</button>
    ${ALT?`<div class="valt"><div class="vat">${B('المايك لا يعمل عندك؟','المايك لا يعمل عندكِ؟')}</div><button class="vq">📝 ${B('أجب','أجيبي')} ${ar(altQ(target))} أسئلة بدلها</button><button class="vj">💎 بالجواهر (${ar(altJ(target))})</button></div>`:''}
    <div class="vmsg">${B('اضغط المايك وقلها بصوتك، ثم اسكت لحظة بين كل مرة','اضغطي المايك وقوليها بصوتك، ثم اسكتي لحظة بين كل مرة')}</div>
    <div class="vheard" style="min-height:20px;font-size:13px;color:#6b7c72"></div></div>`;
  const mic=el.querySelector('.vmic'),ring=el.querySelector('.ring'),msg=el.querySelector('.vmsg'),hd=el.querySelector('.vheard');
  const say=(t,c)=>{msg.className='vmsg '+(c||'');msg.textContent=t};
  const halt=()=>{if(vh){vh.stop();vh=null}mic.classList.remove('on');ring.style.opacity=0};
  const bump=k=>{for(let i=0;i<k&&n<target;i++){n++;const b=el.querySelector(`[data-b="${n-1}"]`);if(b){b.classList.add('on');b.textContent=emoji}}
    el.querySelector('#vcN').textContent=ar(n);tone(523+n*60,.12,'triangle',.14);if(n%5==0)fly(emoji);
    if(n>=target&&!doneF){doneF=true;halt();say(B('ما شاء الله! أكملتَ العدد 🌟','ما شاء الله! أكملتِ العدد 🌟'),'ok');hd.textContent='';onDone&&onDone(n)}};
  const startVad=async()=>{hd.textContent=B('ملاحظة: هنا نسمع صوتك فقط ولا نستطيع التأكد من الكلمات، فقلها صحيحة 🤍','ملاحظة: هنا نسمع صوتكِ فقط ولا نستطيع التأكد من الكلمات، فقوليها صحيحة 🤍');
    vh=await vad({minMs:Math.max(450,nw*140),onLevel:(l,loud)=>{ring.style.opacity=loud?.9:0;ring.style.transform=`scale(${1+l*.35})`},onQuiet:d=>{if(!n)say(quietMsg(d),'bad')},onUtter:()=>{if(!n||msg.classList.contains('bad'))say(B('أسمعك… أكمل 👂','أسمعكِ… أكملي 👂'),'mid');bump(1)}})};
  let base=0;// ما عُدّ قبل هذه الجلسة
  const startSR=()=>{base=n;let atFin=0;// atFin: العدد عند آخر مقطع نهائي
    const segC=[];// عدد كل مقطع نهائي: مقطع فيه كلمة من الذكر ولم يُعدّ يُحسب مرة واحدة (التعرّف أخطأ في الكلمات لكن الطفل قالها)
    const segN=x=>{const c=countLoose(phrase,x);if(c)return c;const W=words(x);return W.length>=2&&W.some(w=>words(phrase).some(t=>same(t,w)&&t.length>2))?1:0};
    vh=listenLoop({onText:(t,fin,F,I)=>{ring.style.opacity=.9;ring.style.transform='scale(1.15)';setTimeout(()=>{ring.style.opacity=0},400);
        for(let k=segC.length;k<F.length;k++)segC.push(segN(F[k]));
        const c=segC.reduce((a,b)=>a+b,0)+countLoose(phrase,I);if(base+c>n)bump(base+c-n);
        const tail=words(t).slice(-8).join(' ');hd.textContent=tail?'سمعتُ: «'+tail+'»':'';
        if(fin&&!doneF){if(c>atFin)say(B('أحسنت! قلها مرة أخرى 👂','أحسنتِ! قوليها مرة أخرى 👂'),'mid');
          else say(B('لم تُحسب 🙂 قل: ','لم تُحسب 🙂 قولي: ')+phrase,'bad');atFin=c}},
      onFail:async er=>{vh=null;if(doneF)return;
        if(er=='not-allowed'||er=='service-not-allowed'||er=='audio-capture'||er=='network'||er=='nosr'||er=='start'||er=='loop'||er=='nostart'||er=='silent'||er=='language-not-supported'){useSR=false;
          try{await startVad()}catch(e){halt();say(micHelp(e),'bad')}}
        else{halt();say(micHelp({name:'NotFoundError'}),'bad')}}})};
  mic.onclick=async()=>{if(doneF)return;if(vh){halt();say(B('توقّف المايك. اضغط لتكمل','توقّف المايك. اضغطي لتكملي'));return}
    warm();try{mic.classList.add('on');say(B('أسمعك… قلها الآن 👂','أسمعكِ… قوليها الآن 👂'),'mid');
      if(useSR&&canCorrect())startSR();else await startVad()}
    catch(e){mic.classList.remove('on');vh=null;say(micHelp(e),'bad')}};
  // (v32.1) طلب الشيخ: «بعض الأجهزة المايك ما يشتغل… دائمًا خيار آخر ويا الصوت» — لكن ليس زرًّا يُضغط وخلاص:
  //  📝 أسئلة من بنك الأسئلة (لازم يجيب عددًا منها صحيحًا) أو 💎 جواهر غالية (٥ لكل مرّة) حتى يفضّل الأسئلة أو الصلاة على النبي بصوته
  // (v33.7) الشيخ: «الورد لازم كلّه صوت» — الأذكار اليومية تمرّر alt:false فلا بديل؛ البديل للبناء والتطوير فقط
  if(ALT){  const alt=el.querySelector('.valt'),altDone=()=>{if(doneF)return;doneF=true;halt();try{tone(784,.15,'triangle',.14);fly(emoji)}catch(e){}onDone&&onDone(0)};
  el.querySelector('.vq').onclick=()=>{if(doneF)return;halt();const need=altQ(target);let L=[];try{L=QBANK.filter(q=>(q.t==='mcq'&&q.o&&q.o.length>1&&q.o.length<=4||q.t==='tf')&&String(q.q).length<160)}catch(e){}
    if(L.length<need){altDone();return}for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}let i=0,ok=0;
    const box=el.querySelector('.vx');const ask=()=>{if(ok>=need){box.innerHTML=`<div class="vqz"><b style="color:#1fa463;font-size:19px">🎉 ${B('أحسنت! أجبتَ','أحسنتِ! أجبتِ')} ${ar(need)} أسئلة صحيحة</b></div>`;altDone();return}
      const q=L[i++%L.length],op=q.t==='tf'?[['✔ صحيح',q.a===true],['✖ خطأ',q.a===false]]:q.o.map((o,k)=>[o,k===q.a]).sort(()=>Math.random()-.5);
      box.innerHTML=`<div class="vqz"><div class="vqh">📝 ${B('أجب','أجيبي')} ${ar(need)} أسئلة صحيحة · ✔ ${ar(ok)} من ${ar(need)}</div><div class="vqq">${q.q}${q.t==='tf'?'<br><small>(صحيح أم خطأ؟)</small>':''}</div>${op.map((o,k)=>`<button class="vqo" data-k="${k}">${o[0]}</button>`).join('')}<div class="vqm"></div></div>`;
      box.querySelectorAll('.vqo').forEach(b=>b.onclick=()=>{box.querySelectorAll('.vqo').forEach(x=>x.disabled=true);const r=op[+b.dataset.k][1],m=box.querySelector('.vqm');
        if(r){ok++;b.classList.add('ok');try{tone(660,.1,'triangle',.12)}catch(e){}m.innerHTML='✔ صحيح!';setTimeout(ask,900)}
        else{b.classList.add('no');const c=op.find(x=>x[1]);m.innerHTML=`✖ الجواب الصحيح: <b>${c?c[0]:''}</b><br><button class="vqn">التالي ⬅️</button>`;m.querySelector('.vqn').onclick=ask}})};ask()};
  el.querySelector('.vj').onclick=()=>{if(doneF)return;const c=altJ(target),have=window.Deco?Deco.j|0:0;
    if(have<c){alt.querySelector('.vat').innerHTML=`💎 ${B('جواهرك','جواهركِ')} ${ar(have)} ولا تكفي (تحتاج ${ar(c)}) — ${B('أجب','أجيبي')} الأسئلة بدلها 📝`;return}
    alt.innerHTML=`<div class="vat">${B('متأكّد؟','متأكّدة؟')} ستدفع 💎 ${ar(c)} جوهرة<br><small>الصلاة على النبي بصوتك أو الأسئلة بلا جواهر 🤍</small></div><button class="vjy">💎 نعم، ادفع ${ar(c)}</button><button class="vjn">لا، رجوع</button>`;
    alt.querySelector('.vjn').onclick=()=>{alt.innerHTML=`<div class="vat">${B('المايك لا يعمل عندك؟','المايك لا يعمل عندكِ؟')}</div><button class="vq">📝 ${B('أجب','أجيبي')} ${ar(altQ(target))} أسئلة بدلها</button>`;alt.querySelector('.vq').onclick=el.__vq};
    alt.querySelector('.vjy').onclick=()=>{try{Deco.takeJ(c)}catch(e){}alt.innerHTML=`<div class="vat">💎 −${ar(c)} ✔</div>`;altDone()}};
  el.__vq=el.querySelector('.vq').onclick;}
  return {stop(){halt()}}}

window.Voice={norm,compare,hear,vad,reciteBox,counter,canCorrect,countPhrase,stop:stopAll,fly,chime};
})();
