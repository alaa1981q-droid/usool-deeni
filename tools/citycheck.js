// فحص المدينة المجسّمة (للمطوّر فقط، لا يُحمَّل في التطبيق): يشغّل المدينة في عدة أوقات ويكشف من «يخترق» بناية أو سور القصر.
// CC_KID=1 = مدينة طفل عادي (بلا قصر ولا مبانٍ كاملة) بدل مدينة المدير الكاملة.
// التشغيل: من مجلد المستودع: python3 -m http.server 8765 &  ثم  node tools/citycheck.js [ثواني_لكل_حالة]
// «اختراق» = شخص (أو الطفل) دخل صندوق بناية صلبة ثم خرج منه خلال ثوانٍ (مرّ من خلالها)، أو وُجد داخل أرض القصر وليس من حرّاسه/والديه.
const {chromium}=require('playwright');
const NOADM=!!process.env.CC_KID;const SEC=+(process.argv[2]||45),URL=process.env.CC_URL||'http://localhost:8765/index.html';
const SOLID=/^(m|k|q|s|police|power|hospital|yatim|sd_.|house|showroom|poolG|drvs|any)$/;
const CASES=[['سبت ١٠ صباحًا (عطلة، مدينة الألعاب)',10,6],['أحد ٧:٥٠ (المدرسة والزحمة)',7.83,0],['جمعة ١٢:١٥ (المصلّون قادمون)',12.25,5],['جمعة ١٢:٥٠ (خروج المصلّين)',12.83,5],['خميس ٤:٣٠ عصرًا (الملعب)',16.5,4]];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let total=0;
 for(const [name,H,WD] of CASES){
  const c=await b.newContext({viewport:{width:420,height:860},serviceWorkers:'block',timezoneId:'Asia/Baghdad'});
  await c.route(/gstatic|googleapis|firebaseio|open-meteo|githubusercontent|everyayah/,r=>r.abort());
  await c.route(/vendor\/firebase/,r=>r.fulfill({body:'',contentType:'text/javascript'}));
  await c.addInitScript((NOADM)=>{if(!NOADM)localStorage.setItem('usul5_adm','1');localStorage.setItem('usul5_m3hint','1');localStorage.setItem('usul5_m3lite','1');localStorage.removeItem('usul5_m3d_v1')},NOADM);
  const p=await c.newPage();p.on('pageerror',e=>console.log('  ⚠️ خطأ:',e.message));
  await p.goto(URL);await p.waitForTimeout(2500);
  await p.evaluate(([H,WD])=>{City3D.debugHour=H;City3D.debugWd=WD;City3D.open()},[H,WD]);await p.waitForTimeout(8000);
  const info=await p.evaluate(()=>{City3D.debugSpeed=3;const S={};
    window.__cc=[];const V=new THREE.Vector3();let t=0;
    setInterval(()=>{t+=.25;const {life}=City3D._sc(),W=new Map();life.walkers.forEach(w=>W.set(w.P,w));const peds=new Set(life.peds);
      life.g.traverse(o=>{if(!o.userData||!o.userData.head)return;for(let a=o;a;a=a.parent)if(!a.visible)return;o.getWorldPosition(V);const w=W.get(o);
        const k=w?'walker'+(w.pk?':park':'')+(w.wor?':worshipper':'')+(w.cross?':crosser':'')+(w.bus?':bus':'')+(w.end?':'+w.end:''):peds.has(o)?'ped':(o.userData.act||(o.parent&&o.parent.userData.act)||'person');
        window.__cc.push([o.uuid.slice(0,6),k,t,+V.x.toFixed(2),+V.z.toFixed(2),City3D._wAt?City3D._wAt(V.x,V.z):0])});
      const st=City3D._st2();if(!st.drv)window.__cc.push(['kid','kid',t,st.kid[0],st.kid[1],City3D._wAt?City3D._wAt(st.kid[0],st.kid[1]):0])},250);
    // الطفل يقوم بمهامّه (سقي/تنظيف) طوال الوقت
    setInterval(()=>{try{const st=City3D._st();if(!st.path.length){const bt=document.querySelector('.m3card.on button');if(bt)bt.click();else City3D._A[Math.random()<.5?'water':'clean']()}}catch(e){}},1500);
    // (v35.0) فحص ثابت: شجرة (من أشجار المدينة) تاج‌ها داخل جدار بناية (مثل شجرة حائط المدرسة). يقيس الرسم الحقيقي:
    // جدار = قطعة تبدأ من الأرض وأعلى من ٢٫٥ وعرضها أقل من ١٤؛ الشجرة = مربع ±١ حول جذعها
    const SC=City3D._sc().S,LG=City3D._sc().life.g,TR=[],WL=[];SC.children.forEach(o=>{if(o.userData&&o.userData.t!=null)TR.push(o)});
    const inT=o=>{for(let a=o;a;a=a.parent){if(a===LG||(a.userData&&a.userData.t!=null))return true}return false};
    SC.traverse(o=>{if(!o.isMesh||!o.visible||inT(o))return;const B=new THREE.Box3().setFromObject(o);if(B.isEmpty()||B.min.y>.5||B.max.y<2.5)return;
      if(B.max.x-B.min.x>14||B.max.z-B.min.z>14)return;WL.push([B.min.x,B.max.x,B.min.z,B.max.z])});
    const treeBad=[];TR.forEach(o=>{const x=o.position.x,z=o.position.z;if(WL.some(b=>b[0]<x+1&&b[1]>x-1&&b[2]<z+1&&b[3]>z-1))treeBad.push(`شجرة ${o.userData.t} عند (${x.toFixed(1)},${z.toFixed(1)}) داخلة في جدار بناية`)});
    // (v37.9) 🧱 فحص الإضافات (مثل كلاش: لا تُوضع بناية في مكان غلط):
    // ١) الرصيفان مفتوحان: يُمشى على خطّ وسط كل رصيف من z −60 إلى 60؛ أي سدّ أطول من ١٫٢ متر = شيء موضوع على الرصيف
    // ٢) كل بناية يُوصَل إليها: من وسط الرصيف (−2.5,0) طريقٌ على المربعات إلى نقطة ما حولها (بُعد متر من صندوقها)
    const addBad=[],B=City3D._wBad;
    [-2.5,2.5].forEach(sx=>{let r0=null;for(let z=-60;z<=60.01;z+=.25){const bad=B(sx,z);if(bad&&r0==null)r0=z;if((!bad||z>59.9)&&r0!=null){if(z-r0>1.2)addBad.push(`الرصيف ${sx<0?'الأيسر':'الأيمن'} مسدود من z ${r0.toFixed(1)} إلى ${z.toFixed(1)}`);r0=null}}});
    const OBx=City3D._st().OB;OBx.forEach(b=>{const n=String(b[4]);if(!/^(m|k|q|h|s|sc|police|power|hospital|yatim|showroom|poolG|poolB|drvs|park|market|mk_.*|plaza|farm|bstop|football)$/.test(n))return;
      const C=[];for(let x=b[0];x<=b[1];x+=1)C.push([x,b[2]-1],[x,b[3]+1]);for(let z=b[2];z<=b[3];z+=1)C.push([b[0]-1,z],[b[1]+1,z]);
      const ok=C.filter(c=>!B(c[0],c[1])).sort((p,q)=>Math.hypot(p[0]+2.5,p[1])-Math.hypot(q[0]+2.5,q[1])).slice(0,40).some(c=>City3D._reach([-2.5,0],c));
      if(!ok)addBad.push(`لا طريق يوصل إلى «${n}» (صندوقها ${b.slice(0,4).join(',')})`)});
    const lv=(window.Madina&&Madina.st&&Madina.st.lv)||{};return {OB:City3D._st().OB.filter(b=>!(/^[mkqs]$/.test(String(b[4]))&&!lv[b[4]])),pal:City3D._pal(),treeBad,addBad}}); // (v42.0) قطعة أرض فارغة (مستوى ٠) ليست بناية صلبة: المربعات تقول إنها مفتوحة
  if(info.addBad.length){total+=info.addBad.length;info.addBad.forEach(l=>console.log('  ✗ 🧱 '+l))}else console.log('  🧱 فحص الإضافات: الرصيفان مفتوحان وكل البنايات يُوصَل إليها');
  if(info.treeBad.length){total+=info.treeBad.length;info.treeBad.forEach(l=>console.log('  ✗ '+l))}
  await p.waitForTimeout(SEC*1000);
  const D=await p.evaluate(()=>window.__cc),G=await p.evaluate(()=>City3D._grd&&City3D._grd()),WK=await p.evaluate(()=>City3D._walk&&City3D._walk());await c.close();if(G)console.log(`  🛡️ الحارس: ${G.boxes} بناية (بناؤه ${G.bt} ملي ثانية مرة واحدة) · صحّح ${G.n} خطوة للناس و${G.kn} للطفل · كلفته ${G.usPerFrame} ميكروثانية للإطار`);if(process.env.CC_LOG)console.log(JSON.stringify(G.log));
  const tr={};D.forEach(r=>{(tr[r[0]]=tr[r[0]]||{k:r[1],s:[]}).s.push([r[2],r[3],r[4]])});
  // (v35.3) 👀 «فتح العيون» الخطوة ١: خريطة المربعات (City3D._wAt) — من وقف على مربع مسدود/شارع/ماء/السيارة ٣ لقطات أو أكثر (للمعلومة فقط، لا تُحسب في المجموع بعد)
  const WN=['','مسدود','الشارع','الماء','السيارة'],WB={};D.forEach(r=>{if(!r[5])return;const q=WB[r[0]]=WB[r[0]]||{k:r[1],n:0,c:{},ex:null};q.n++;q.c[r[5]]=(q.c[r[5]]||0)+1;if(!q.ex)q.ex=[r[3],r[4],WN[r[5]]]});
  const WL=Object.values(WB).filter(q=>q.n>=3).sort((a,b)=>b.n-a.n);if(WK)console.log(`  👀 خريطة المربعات: بُنيت في ${WK.bt} ملي ثانية مرة واحدة (${WK.tris} وجهًا) · مسدود ${WK.cnt[1]} · شارع ${WK.cnt[2]} · ماء ${WK.cnt[3]}`);if(WL.length){console.log(`  👀 المربعات: ${WL.length} شخصًا وقفوا على مربع لا يُمشى عليه`);WL.slice(0,15).forEach(q=>console.log(`    · ${q.k} عند (${q.ex[0]},${q.ex[1]}) على ${q.ex[2]} — ${q.n} لقطة`))}
  const boxes=info.OB.filter(q=>SOLID.test(String(q[4])));const out=[];
  const inB=(b,x,z)=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3];
  for(const id in tr){const {k,s}=tr[id];
    for(const b of boxes){let i=0;while(i<s.length){if(!inB(b,s[i][1],s[i][2])){i++;continue}let j=i;while(j+1<s.length&&inB(b,s[j+1][1],s[j+1][2]))j++;
      if(i>0&&j<s.length-1&&s[j][0]-s[i][0]<8)out.push(`${k} مرّ خلال «${b[4]}» من (${s[i-1][1]},${s[i-1][2]}) إلى (${s[j+1][1]},${s[j+1][2]})`);i=j+1}}
    if(info.pal&&!/guards|parents/.test(k)){const [x0,x1,z0,z1]=info.pal;const q=s.find(v=>v[1]>x0+.1&&v[1]<x1-.15&&v[2]>z0+.1&&v[2]<z1-.1&&!(v[1]>-4.3&&v[2]>2.6&&v[2]<6.6));if(q)out.push(`${k} داخل أرض القصر عند (${q[1]},${q[2]})`)}}
  const u=[...new Set(out)];total+=u.length;console.log(`\n■ ${name}: ${Object.keys(tr).length} شخصًا تحت المراقبة · ${u.length} اختراق`);u.slice(0,25).forEach(l=>console.log('  ✗ '+l))}
 console.log(`\nالمجموع: ${total}`);await b.close();process.exit(total?1:0)})();
