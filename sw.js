const CACHE='usul5-v444';
const FILES=["./", "index.html", "seal.js", "raqib.js", "avatars.js", "questions.js", "sunna.js", "hijab.js", "jamal.js", "mahami.js", "tanbih.js", "jumua.js", "miftah.js", "talwin.js", "hafiza.js", "lughz.js", "usra.js", "haywan.js", "kalima.js", "online.js", "bayt.js", "nafsak.js", "hifz.js", "jannah.js", "baytrace.js", "wird.js", "asma.js", "sawt.js", "salah.js", "adhan.js", "alqab.js", "binaa.js", "madina.js", "watani.js", "mujassam.js", "vendor/three.min.js", "idara.js", "parent.js", "kibar-q.js", "qisas2.js", "qisas.js", "bookdl.js", "sighar.js", "ramz.js", "wajiha.js", "maydan.js", "maydan/index.html", "maydan/img/badr1.jpg", "maydan/img/badr2.jpg", "maydan/img/uhud1.jpg", "maydan/img/uhud2.jpg", "hamas.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "p/01.webp", "p/02.webp", "p/03.webp", "p/04.webp", "p/05.webp", "p/06.webp", "p/07.webp", "p/08.webp", "p/09.webp", "p/10.webp", "p/11.webp", "p/12.webp", "p/13.webp", "p/14.webp", "p/15.webp", "p/16.webp", "p/17.webp", "p/18.webp", "p/19.webp", "p/20.webp", "p/21.webp", "p/22.webp", "p/23.webp", "p/24.webp", "p/25.webp", "p/26.webp", "p/27.webp", "p/28.webp", "p/29.webp", "p/30.webp", "p/31.webp", "p/32.webp", "p/33.webp", "p/34.webp", "p/35.webp", "p/36.webp", "p/37.webp", "p/38.webp", "p/39.webp", "p/40.webp", "p/41.webp", "p/42.webp", "p/43.webp", "p2/01.webp", "p2/02.webp", "p2/03.webp", "p2/04.webp", "p2/05.webp", "p2/06.webp", "p2/07.webp", "p2/08.webp", "p2/09.webp", "p2/10.webp", "p2/11.webp", "p2/12.webp", "p2/13.webp", "p2/14.webp", "p2/15.webp", "p2/16.webp", "p2/17.webp", "p2/18.webp", "p2/19.webp", "p2/20.webp", "p2/21.webp", "p2/22.webp", "p2/23.webp", "p2/24.webp", "audio/001001.mp3", "audio/001002.mp3", "audio/001003.mp3", "audio/001004.mp3", "audio/001005.mp3", "audio/001006.mp3", "audio/001007.mp3", "audio/103001.mp3", "audio/103002.mp3", "audio/103003.mp3", "audio/105001.mp3", "audio/105002.mp3", "audio/105003.mp3", "audio/105004.mp3", "audio/105005.mp3", "audio/106001.mp3", "audio/106002.mp3", "audio/106003.mp3", "audio/106004.mp3", "audio/107001.mp3", "audio/107002.mp3", "audio/107003.mp3", "audio/107004.mp3", "audio/107005.mp3", "audio/107006.mp3", "audio/107007.mp3", "audio/108001.mp3", "audio/108002.mp3", "audio/108003.mp3", "audio/109001.mp3", "audio/109002.mp3", "audio/109003.mp3", "audio/109004.mp3", "audio/109005.mp3", "audio/109006.mp3", "audio/110001.mp3", "audio/110002.mp3", "audio/110003.mp3", "audio/111001.mp3", "audio/111002.mp3", "audio/111003.mp3", "audio/111004.mp3", "audio/111005.mp3", "audio/112001.mp3", "audio/112002.mp3", "audio/112003.mp3", "audio/112004.mp3", "audio/113001.mp3", "audio/113002.mp3", "audio/113003.mp3", "audio/113004.mp3", "audio/113005.mp3", "audio/114001.mp3", "audio/114002.mp3", "audio/114003.mp3", "audio/114004.mp3", "audio/114005.mp3", "audio/114006.mp3", "audio/v/all.mp3", "audio/v/eid.mp3", "audio/v/eid_g.mp3", "audio/v/hifz.mp3", "audio/v/ram.mp3", "audio/v/ram_g.mp3", "audio/v/all_g.mp3", "audio/v/all_s.mp3", "audio/v/all_sg.mp3", "audio/v/hifz_g.mp3", "audio/v/stage.mp3", "audio/v/stage_g.mp3", "audio/v/wel.mp3", "audio/v/wel_g.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(/\.pdf$/i.test(new URL(e.request.url).pathname))return; // never cache/replace pages with the book PDF
  if(/\/(maktaba|mawqi)\//.test(new URL(e.request.url).pathname))return; // (v34.9) مكتبة الشيخ وموقعه: صفحات مستقلة، لا تُخزَّن مع التطبيق
  if(new URL(e.request.url).origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname))return; // never touch Firebase or other services
  const u=new URL(e.request.url);
  if(u.origin===location.origin&&/\.(js|webmanifest)$/.test(u.pathname)){
    e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res})
      .catch(()=>caches.match(e.request,{ignoreSearch:true})));
    return;
  }
  // (v45.5) الشيخ: «بالتطبيق أطلع وأرجع أربع مرات وما يتحدّث» — فحص رقم الإصدار (index.html?chk=) كان يأخذ النسخة القديمة المحفوظة هنا
  // (آخر قاعدة: caches.match مع ignoreSearch) فلا يرى التحديث أبدًا. الآن طلب صفحة التطبيق من الصفحة نفسها يذهب للإنترنت أولًا.
  if(u.origin===location.origin&&e.request.mode!=='navigate'&&/[?&]chk=/.test(u.search)){
    e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match('index.html')));
    return;
  }
  if(e.request.mode==='navigate'){
    // (v26.3) صفحة لعبة «ميادين النصر» (maydan/) تُحفظ باسمها، ولا تحلّ أبدًا محلّ صفحة التطبيق index.html
    const sp=new URL(self.registration.scope).pathname,mz=u.pathname.indexOf(sp+'maydan/')===0,key=mz?'maydan/index.html':'index.html';
    const okP=mz?(u.pathname===sp+'maydan/'||u.pathname===sp+'maydan/index.html'):(u.pathname===sp||u.pathname===sp+'index.html');
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok&&okP){const cp=res.clone();caches.open(CACHE).then(c=>c.put(key,cp))}return res})
      .catch(()=>caches.match(key)));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return res;}).catch(()=>caches.match('index.html'))));
});
// (v37.5) 🔔 إشعارات التذكير (tanbih.js / tools/push.js): نعرض الرسالة، والضغط يفتح التطبيق
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={b:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.t||'جنّتي الصغيرة 🌙',{body:d.b||'🌙 جنّتي الصغيرة تنتظرك',icon:'icon-192.png',badge:'icon-192.png',tag:d.g||'jannah',dir:'rtl',lang:'ar'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=self.registration.scope;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.indexOf(u)===0&&'focus' in c)return c.focus()}return clients.openWindow(u)}))});
