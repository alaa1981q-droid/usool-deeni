/* raqib.js (v48.0) — 🛰️ مراقب النشاط المشبوه، للمدير فقط (الشيخ: «سجل كل نشاط مشبوه وراقبو»).
   يفحص حسابات الأطفال عند فتح التطبيق بحساب المدير، وكل نصف ساعة ما دام مفتوحًا، ويكتب كل دليل جديد مرة واحدة.
   السجل في جهاز المدير (usul5_raqib_v1)، ويُضاف إليه ما سجّله الخادم والتطبيق مغلق (v48.1: tools/raqib.js ← priv/_raqib، يقرؤه المدير فقط).
   أدلة فقط، بلا تخمين. الخادم يستعمل hits و dups من هذا الملف نفسه. */
(()=>{
const K='usul5_raqib_v1',R='🚨 نشاط مشبوه',Y='👀 للانتباه',D='🔐 دخول الإدارة';
const isO=x=>x&&typeof x=='object';
const CODE=/<|>|javascript:|onerror\s*=|onload\s*=/i,LINK=/https?:|www\.|\.(com|net|org|me|io)\b|t\.me|@[a-z0-9_]{3}/i;
const en=s=>String(s).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776);
const contact=s=>typeof s=='string'&&(LINK.test(s)||/\d{7}/.test(en(s).replace(/[\s\-().+_]/g,'')));
const hasCode=(v,d=0)=>typeof v=='string'?CODE.test(v):isO(v)&&d<4&&Object.values(v).some(x=>hasCode(x,d+1));
const old=e=>!isO(e)||/^غيّر أرقامه من خارج/.test(e.x); // سطور ظالمة من v48.0–48.1، تُمسح
const nm=(p,id)=>isO(p)&&typeof p.nick=='string'&&p.nick.trim()?p.nick.slice(0,40):'طفل بلا اسم ('+String(id).slice(0,5)+')';
/* حسابات تتشارك اسمًا واحدًا: مفتاح الاسم ← الحسابات */
function dups(P,key){const g={};Object.entries(P).forEach(([id,p])=>{if(isO(p)&&typeof p.nick=='string'&&p.nick.trim()){const k=key(p.nick);if(k)(g[k]=g[k]||[]).push(id)}});
  return Object.fromEntries(Object.entries(g).filter(([,l])=>l.length>1))}
/* o: {me, bad(الاسم)، own:{مفتاح: صاحبه}, L أبطال الأسبوع, S البلاغات, M الرسائل, key} ← [{r,u,n,x}] */
function hits(P,o){const H=[],add=(r,u,n,x)=>H.push({r,u,n,x}),mine=u=>[].concat(o.me).includes(u),L=o.L||{},S=o.S||{},M=o.M||{};
  new Set([...Object.keys(P),...Object.keys(L),...Object.keys(M)]).forEach(u=>{if(mine(u))return;
    const p=isO(P[u])?P[u]:{},n=nm(p,u);
    if(hasCode(P[u])||hasCode(L[u]))add(1,u,n,'بيانات حسابه فيها كود برمجي');
    if(p.adm||isO(L[u])&&L[u].adm)add(1,u,n,'حساب آخر يحمل صفة المدير');
    if([p.nick,p.tt,p.flg,p.av,p.cty].some(contact))add(1,u,n,'رقم هاتف أو رابط في اسمه أو لقبه');
    const tq=isO(p.sm)?+p.sm.tq||0:0;if(tq>0)add(1,u,n,`عدّل نقاطه بيده من خارج التطبيق (${tq} مرة)`); // sm.tp القديم ظلم أبرياء (v48.2)
    if(typeof p.nick=='string'&&o.bad&&o.bad(p.nick))add(0,u,n,'اسم غير لائق: '+p.nick.slice(0,40));
    const rs=isO(S[u])?Object.keys(S[u]).length:0;if(rs>=2)add(0,u,n,`${rs} أطفال بلّغوا عن اسمه`);
    if(isO(M[u]))Object.entries(M[u]).forEach(([w,m])=>{if(!isO(m))return;
      if(hasCode(m))add(1,u,n,`رسالة للإدارة فيها كود برمجي (${w})`);else if(contact(m.m))add(0,u,n,`رسالة للإدارة فيها رقم هاتف أو رابط (${w})`)})});
  if(o.key)Object.entries(dups(P,o.key)).forEach(([k,ids])=>{const w=(o.own||{})[k];if(typeof w=='string')ids.forEach(u=>{if(u!==w&&!mine(u))add(0,u,nm(P[u],u),'اسمه مسجّل لطفل آخر')})});
  return H}
if(typeof window=='undefined'){module.exports={hits,dups,old,R,Y};return}
const load=()=>{try{const s=JSON.parse(localStorage.getItem(K));if(isO(s)&&Array.isArray(s.log)){const n=s.log.length;s.log=s.log.filter(e=>!old(e));if(s.log.length<n)s.nw=0;return s}}catch(e){}return {log:[],seen:{},ids:null,t:0,nw:0}};
const save=s=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}};
let busy=0;
async function scan(){const A=window.OnlineAPI;if(busy||!A||!A.db||!A.me||!(window.isAdm&&isAdm())||!navigator.onLine)return;busy=1;
  try{const g=async p=>(await A.db.ref(p).get()).val()||{},opt=p=>g(p).catch(()=>({}));
    const P=await g('profiles');if(!Object.keys(P).length)return; // القراءة الأساسية فشلت: لا نكتب شيئًا
    const [L,S,M,C]=await Promise.all([opt('leader/'+A.week()),opt('reports'),opt('msgs'),opt('priv/_raqib')]);
    const own={};for(const k of Object.keys(dups(P,A.nickKey)).slice(0,40))own[k]=await opt('nicks/'+k);
    const s=load(),now=Date.now(),ids=Object.keys(P),H=hits(P,{me:A.me,bad:A.rudeNick,key:A.nickKey,own,L,S,M});
    // ما سجّله الخادم والتطبيق مغلق
    const bad=[];let cl={};try{cl=JSON.parse(C.j)||{}}catch(e){}s.ct=+C.t||0;
    (Array.isArray(cl.log)?cl.log:[]).forEach(e=>{if(old(e)||s.seen[e.k])return;s.seen[e.k]=1;s.log.push({a:e.a,n:e.n,x:e.x,t:+e.t||now});s.nw=(s.nw|0)+1;if(e.a===R)bad.push(e)});
    if(now-s.ct>864e5&&s.ids&&now-s.t<864e5){const o=new Set(s.ids),c=ids.filter(i=>!o.has(i)).length;if(c>=25)H.push({r:0,u:'*',n:'حسابات جديدة كثيرة',x:`${c} حسابًا جديدًا خلال أقل من يوم (${new Date(now).toLocaleDateString('en-GB')})`})}
    const put=(a,n,x)=>{s.log.unshift({a,n,x,t:now});s.nw=(s.nw|0)+1};
    H.forEach(h=>{const k=h.u+'|'+h.x;if(s.seen[k])return;s.seen[k]=1;put(h.r?R:Y,h.n,h.x);if(h.r)bad.push(h)});
    if(!s.dv){s.dv=1;put(D,'بدأ المراقب على هذا الجهاز',/Android/.test(navigator.userAgent)?'هاتف أندرويد':/iPhone|iPad/.test(navigator.userAgent)?'آيفون أو آيباد':'حاسوب')}
    s.log=s.log.sort((a,b)=>b.t-a.t).slice(0,200);s.ids=ids;s.t=now;save(s);draw();
    if(bad.length&&window.Idara)Idara.say({em:'🚨',title:`نشاط مشبوه (${bad.length})`,msg:bad.slice(0,5).map(h=>`• ${h.n}: ${h.x}`).join('\n')+(bad.length>5?`\n… و${bad.length-5} غيرها`:'')+'\n\nالتفاصيل: لوحة الإدارة ← 🛰️ النشاط المشبوه'});
  }catch(e){}finally{busy=0}}
/* داخل لوحة الإدارة: #rqBox السجل، #rqSum سطر العنوان */
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function draw(open){const b=document.getElementById('rqBox'),m=document.getElementById('rqSum');if(!b)return;const s=load();
  if(open&&s.nw){s.nw=0;save(s)}
  if(m)m.textContent=s.nw?`🔴 ${s.nw} جديد`:s.t?'👍 لا جديد':'⏳ لم يبدأ الفحص';
  b.innerHTML=`<p class="tip" style="margin:0 0 8px">يفحص المراقب كل الحسابات ليلًا ونهارًا، حتى والتطبيق مغلق. 🚨 دليل واضح، 👀 يستحق النظر.${s.t?` آخر فحص: ${new Date(s.t).toLocaleString('ar-IQ',{dateStyle:'short',timeStyle:'short'})}`:''}${s.ct?` والتطبيق مغلق: ${new Date(s.ct).toLocaleString('ar-IQ',{dateStyle:'short',timeStyle:'short'})}`:''}</p>`+
    (s.log.length?s.log.map(x=>`<div class="rqr ${E(x.a).startsWith('🚨')?'r':''}"><b>${E(x.a)}</b> <span>${E(x.n)} — ${E(x.x)}</span><small>${new Date(x.t).toLocaleString('ar-IQ',{dateStyle:'short',timeStyle:'short'})}</small></div>`).join(''):'<p class="tip">لا يوجد شيء 👍</p>')}
const st=document.createElement('style');st.textContent='.rqr{background:#fff;border-radius:12px;padding:8px 10px;margin-bottom:7px;box-shadow:0 3px 0 #e3dccb;font-size:14.5px;line-height:1.7;color:#222;overflow-wrap:anywhere}.rqr b{color:#8a6414}.rqr.r{background:#fff1f0;box-shadow:0 3px 0 #f0c4c0}.rqr.r b{color:#b3261e}.rqr small{display:block;color:#666;font-size:12px}';document.head.appendChild(st);
window.Raqib={hits,dups,scan,draw,_load:load};
setTimeout(scan,12000);setInterval(scan,18e5);
})();
