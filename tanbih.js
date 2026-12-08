/* 🔔 tanbih.js (v37.5) — طلب الشيخ ٢٠٢٦-١٢-٠٨: «تذكير على الموبايل حتى لو التطبيق مسدود».
   - تطبيق الأندرويد: عنده تذكير يومي من قبل (Reminder.java) — لا نغيّره.
   - الرابط (المتصفح / المثبّت على الشاشة): إشعارات Web Push. الأهل يختارون من «للأهل ← 🔔 تذكير»:
       ساعة التذكير اليومي (يصل فقط إذا لم يفتح الطفل التطبيق ذلك اليوم) + «🕌 تذكير وقت الصلاة» (نعم/لا).
   - الجهاز يحسب أوقات الصلاة لـ١٤ يومًا (Adhan.times — نفس طريقة العائلة) ويحفظها مع الاشتراك في push/$uid.
     الإرسال يقوم به GitHub Actions كل ١٠ دقائق (tools/push.js). لا يُقرأ push/ إلا بحساب الخدمة.
   - آيفون: يعمل فقط إذا ثُبّت التطبيق على الشاشة الرئيسية (iOS 16.4+). */
(function(){
const VAPID='BNEU3_fwEQo-xUfk4ORPLDtBz0yUI-0OMAYbOELL8vjPfuwntZmZjMYpAmhkSzPHy93CRKwWWrlkTTt1nFbQBuo';
const K='usul5_tanbih_v1';
let T={};try{T=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(T))}catch(e){}};
const $=s=>document.querySelector(s);
const can=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const dstr=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))};
function say(t){try{(window.OnlineAPI&&OnlineAPI.toast)?OnlineAPI.toast(t):alert(t)}catch(e){}}

// أوقات الصلاة لـ١٤ يومًا بالدقائق منذ ١٩٧٠ (UTC) — {fajr:[..],dhuhr:[..],...}
function ptimes(){const A=window.Adhan;if(!A||!A.times)return null;const sn=window.Madhhab&&Madhhab.get()!=='j';
  const L=sn?['fajr','dhuhr','asr','maghrib','isha']:['fajr','dhuhr','maghrib'],o={},now=new Date();
  for(let k=0;k<14;k++){const t=A.times(new Date(now.getFullYear(),now.getMonth(),now.getDate()+k));
    L.forEach(p=>{if(t[p]&&!isNaN(t[p]))(o[p]=o[p]||[]).push(Math.round(t[p].getTime()/6e4))})}
  return o}

async function db(){const O=window.OnlineAPI;if(!O)throw new Error('no online');await O.init();if(!O.db||!O.me)throw new Error('no db');return O}
async function sub(){const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();
  if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID)});return s}
// يكتب الاشتراك والإعدادات والأوقات إلى push/$uid
async function save(){const O=await db(),s=await sub();
  const v={s:JSON.stringify(s.toJSON()),h:T.h==null?-1:T.h,pr:T.pr?1:0,tz:-new Date().getTimezoneOffset(),sn:dstr(),ts:Date.now()};
  v.t=null;if(T.pr){const p=ptimes();if(p)v.t=p}
  await O.db.ref('push/'+O.me).update(v);T.on=1;T.up=dstr();sv()}
async function off(){T={};sv();try{const reg=await navigator.serviceWorker.ready,s=await reg.pushManager.getSubscription();if(s)await s.unsubscribe()}catch(e){}
  try{const O=await db();await O.db.ref('push/'+O.me).remove()}catch(e){}}

// عند كل فتح: «الطفل فتح اليوم» + تجديد الأوقات (مرة في اليوم)
async function touch(){if(!T.on||!can()||Notification.permission!=='granted')return;if(T.up===dstr())return;try{await save()}catch(e){}}
setTimeout(touch,6000);

/* (v37.6) طلب الشيخ: رسالة للأهل «مرة وحدة» تعرّفهم بالتذكير.
   تظهر في الرئيسية بعد أن يستعمل الطفل التطبيق في يومين مختلفين، محمية بسؤال الضرب (Parent.gate).
   «لاحقًا» = تعود بعد ٧ أيام (مرة واحدة فقط)، «لا شكرًا» = لا تعود أبدًا. لا تظهر في تطبيق الأندرويد ولا إذا كان التذكير مفعّلًا. */
const IK='usul5_tanbih_inv';let I={};try{I=JSON.parse(localStorage.getItem(IK)||'{}')||{}}catch(e){}
const isv=()=>{try{localStorage.setItem(IK,JSON.stringify(I))}catch(e){}};
(function(){const d=dstr();if(I.last!==d){I.last=d;I.days=(I.days|0)+1;isv()}})();
function invite(){if(window.JannahApp||T.on||I.no||!can()||(ios&&!standalone()))return;
  if((I.days|0)<2||(I.later&&Date.now()<I.later))return;if(typeof Notification!='undefined'&&Notification.permission==='denied')return;
  const h=$('#home');if(!h||!h.classList.contains('on')||$('#modal.on'))return;
  I.shown=(I.shown|0)+1;isv();
  modal(`<div style="font-size:46px">🔔</div><h3 style="margin:2px 0">للأهل الكرام</h3>
    <p>تريدون يوصل لطفلكم <b>تذكير لطيف بوقت الصلاة</b> 🕌 أو بورده اليومي، حتى لو كان التطبيق مسدودًا؟</p>
    <p style="font-size:14px;margin:2px 0">تختارون مرة وحدة فقط، وتگدرون تطفّونه متى ما تريدون من «👨‍👩‍👧 للأهل».</p>
    <div class="nav"><button class="btn gold" id="tnInvY">🔔 فعّل</button><button class="btn sec" id="tnInvL">لاحقًا</button><button class="btn sec" id="tnInvN">لا شكرًا</button></div>`,()=>{
      $('#tnInvY').onclick=()=>{I.no=1;isv();closeModal();const P=window.Parent;P&&P.gate?P.gate(web):web()};
      $('#tnInvL').onclick=()=>{if(I.shown>=2)I.no=1;else I.later=Date.now()+7*864e5;isv();closeModal()};
      $('#tnInvN').onclick=()=>{I.no=1;isv();closeModal()}})}
setTimeout(invite,9000);

function web(){const H=[[-1,'بلا'],[16,'٤ العصر'],[17,'٥ العصر'],[18,'٦ المساء'],[19,'٧ المساء'],[20,'٨ المساء']];
  if(!can()||(ios&&!standalone())){modal(`<div style="font-size:44px">🔔</div><h3 style="margin:2px 0">تذكير على الموبايل</h3>
    <p>${ios?'في الآيفون يعمل التذكير بعد <b>تثبيت التطبيق على الشاشة الرئيسية</b>: اضغط زر المشاركة <b>⬆️</b> في سفاري ثم «إضافة إلى الشاشة الرئيسية»، وافتح التطبيق من أيقونته وارجع هنا.':'هذا المتصفّح لا يدعم الإشعارات. جرّبوا متصفّح <b>Chrome</b>.'}</p>
    <div class="nav"><button class="btn sec" data-close>إغلاق</button></div>`);return}
  const cur=T.on?T:null;let h=cur?cur.h:17,pr=cur?!!cur.pr:true;
  const draw=()=>modal(`<div style="font-size:44px">🔔</div><h3 style="margin:2px 0">تذكير لطفلي</h3>
    <p style="margin:2px 0">إشعار لطيف يصل حتى لو كان التطبيق مسدودًا</p>
    <p class="hscap" style="margin:8px 0 2px;font-weight:900">📖 تذكير يومي (يصل فقط إذا لم يفتح التطبيق ذلك اليوم)</p>
    <div class="hmsel">${H.map(([x,n])=>`<button data-h="${x}" class="${h==x?'on':''}">${n}</button>`).join('')}</div>
    <p class="hscap" style="margin:10px 0 2px;font-weight:900">🕌 تذكير عند دخول وقت الصلاة</p>
    <div class="hmsel"><button data-p="1" class="${pr?'on':''}">نعم</button><button data-p="0" class="${pr?'':'on'}">لا</button></div>
    <p style="font-size:14px;margin:6px 0">${cur?'✅ التذكير مفعّل':'التذكير مطفأ'}</p>
    <div class="nav"><button class="btn" id="tnSave">💾 فعّل</button>${cur?'<button class="btn sec" id="tnOff">🔕 أطفئ</button>':''}<button class="btn sec" data-close>إغلاق</button></div>`,()=>{
      document.querySelectorAll('#modalIn [data-h]').forEach(b=>b.onclick=()=>{h=+b.dataset.h;draw()});
      document.querySelectorAll('#modalIn [data-p]').forEach(b=>b.onclick=()=>{pr=b.dataset.p==='1';draw()});
      const o=$('#tnOff');if(o)o.onclick=async()=>{await off();closeModal();say('🔕 أُطفئ التذكير')};
      $('#tnSave').onclick=async()=>{const b=$('#tnSave');if(h<0&&!pr){await off();closeModal();say('🔕 أُطفئ التذكير');return}
        b.disabled=true;b.textContent='⏳ لحظة…';
        try{const p=await Notification.requestPermission();if(p!=='granted'){b.disabled=false;b.textContent='💾 فعّل';
            modal(`<div style="font-size:44px">🔕</div><p>لم يُسمح بالإشعارات. اسمحوا بها من إعدادات المتصفّح لهذا الموقع ثم حاولوا مرة ثانية.</p><div class="nav"><button class="btn sec" data-close>إغلاق</button></div>`);return}
          T.h=h;T.pr=pr?1:0;T.up='';await save();closeModal();say('🔔 فُعّل التذكير')}
        catch(e){b.disabled=false;b.textContent='💾 فعّل';say('⚠️ تحتاج إنترنت حتى نفعّل التذكير، حاول مرة ثانية')}}})
  draw()}

// نربطه بزر «🔔 تذكير» في «للأهل»: الأندرويد يبقى كما هو، والمتصفّح يأخذ هذه النافذة
function hook(){const H=window.Hamas;if(!H||H._tn)return false;const old=H.reminder;H._tn=1;
  H.reminder=function(){if(window.JannahApp)return old.apply(this,arguments);return web()};return true}
if(!hook()){let n=0;const iv=setInterval(()=>{if(hook()||++n>40)clearInterval(iv)},250)}
window.Tanbih={open:web,_invite:invite,_inv:()=>I,_ptimes:ptimes,_st:()=>T};
})();
