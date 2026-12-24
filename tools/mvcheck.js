// (v48.5) فحص «الراس يمشي والجسم ثابت» (للمطوّر فقط): يشغّل حركات المدينة دقيقتين ويكشف أي قطعة تتحرّك
// ولم يعرفها mergeStatic ولا تحتها مجموعة userData.mv → ستُدمج بالأرض وتبقى مكانها.
// التشغيل: python3 -m http.server 8765 &  ثم  node tools/mvcheck.js   (CC_KID=1 = مدينة طفل عادي)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const c=await b.newContext({viewport:{width:140,height:280},serviceWorkers:'block',timezoneId:'Asia/Baghdad'});
 await c.route(/gstatic|googleapis|firebaseio|open-meteo|githubusercontent|everyayah/,r=>r.abort());await c.route(/vendor\/firebase/,r=>r.fulfill({body:'',contentType:'text/javascript'}));
 await c.addInitScript(k=>{if(!k)localStorage.setItem('usul5_adm','1');localStorage.setItem('usul5_m3hint','1');localStorage.setItem('usul5_m3gq','l')},!!process.env.CC_KID);
 const p=await c.newPage();await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(2500);
 await p.evaluate(h=>{City3D.debugHour=h;City3D.noMerge=true;City3D.open()},+process.env.H||10);await p.waitForTimeout(9000);
 const r=await p.evaluate(()=>{const {S,life}=City3D._sc(),an=S.userData.anim,MS=[];
  S.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;for(let a=o;a;a=a.parent)if(a===life.g||a.userData.mv)return;MS.push(o)});
  const key=m=>m.matrixWorld.elements.map(v=>v.toFixed(3)).join(),run=(t,dt)=>an.forEach(f=>{try{f(t,dt)}catch(e){}});S.updateMatrixWorld(true);const s0=MS.map(key),dyn=new Set(),late=new Set();
  [.37,1.13,2.71,5.9,13.3,29.7].forEach(t=>{run(t,.05);S.updateMatrixWorld(true);MS.forEach((m,i)=>{if(key(m)!==s0[i])dyn.add(m)})});
  const s1=MS.map(key);for(let t=30,n=0;t<150;t+=.1,n++){run(t,.1);if(n%20===0){S.updateMatrixWorld(true);MS.forEach((m,i)=>{if(!dyn.has(m)&&key(m)!==s1[i])late.add(m)})}}
  return [...late].map(m=>{let a=m,q=[];while(a&&a!==S){q.push(a.userData.act||a.userData.p||a.userData.fk||a.type);a=a.parent}return q.reverse().join('/')+' @'+m.matrixWorld.elements[12].toFixed(0)+','+m.matrixWorld.elements[14].toFixed(0)})});
 console.log(r.length?r.join('\n'):'','\nالمجموع:',r.length);await b.close();process.exit(r.length?1:0)})();
