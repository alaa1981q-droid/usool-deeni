/* 🕌 الأذان (v8.0): إذا كان التطبيق مفتوحًا عند دخول وقت الصلاة يُرفع الأذان، ويضيء مسجد الطفل، ويظهر شريطٌ «حان وقت الصلاة».
   - ثلاثة أوقات أذان: الفجر والظهر والمغرب. الحساب على طريقة الشيخ (الفجر ١٦°، المغرب بعد ذهاب الحمرة ٤° تحت الأفق)، بلا ذكر مذهب.
   - الأوقات تُحسب في الجهاز بلا إنترنت، حسب المدينة التي تختارها العائلة (الافتراضي بغداد).
   - الصوت: audio/adhan.mp3 إن وُجد (يضعه الشيخ)، وإلا نغمة هادئة. يمكن للأهل إطفاء الصوت.
   - لا يوقف اللعبة: شريط في أعلى الشاشة يختفي وحده. */
(function(){
const KEY='usul5_adhan_v1';
let st={city:'baghdad',snd:1,fired:{}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)st=Object.assign(st,s)}catch(e){}
const sv=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const CITIES=[['baghdad','بغداد',33.315,44.366],['najaf','النجف الأشرف',31.996,44.315],['karbala','كربلاء المقدّسة',32.616,44.024],['kadhimiya','الكاظمية',33.380,44.338],
  ['samarra','سامراء',34.198,43.874],['basra','البصرة',30.508,47.783],['hilla','الحلّة',32.483,44.433],['diwaniya','الديوانية',31.990,44.925],['kut','الكوت',32.510,45.820],
  ['amara','العمارة',31.836,47.144],['nasiriya','الناصرية',31.044,46.257],['samawa','السماوة',31.318,45.280],['baquba','بعقوبة',33.750,44.640],['kirkuk','كركوك',35.468,44.392],
  ['mosul','الموصل',36.340,43.130],['tikrit','تكريت',34.600,43.680],['ramadi','الرمادي',33.420,43.300],['erbil','أربيل',36.190,44.010],['sulaymaniyah','السليمانية',35.560,45.430],['duhok','دهوك',36.867,42.950]];
// (v17.2) طلب الشيخ: مدن الدول الأخرى (للأذان والطقس) — [المعرّف، الاسم، العرض، الطول، علم الدولة]. مدن العراق بلا علم = 🇮🇶
const MORE={'🇸🇦':[['riyadh','الرياض',24.71,46.68],['makkah','مكّة المكرّمة',21.42,39.83],['madinah','المدينة المنوّرة',24.47,39.61],['jeddah','جدّة',21.49,39.19],['dammam','الدمّام',26.43,50.10],['qatif','القطيف',26.56,50.01],['ahsa','الأحساء',25.38,49.59]],
  '🇰🇼':[['kuwait','الكويت',29.37,47.98],['jahra','الجهراء',29.34,47.66]],'🇧🇭':[['manama','المنامة',26.23,50.59]],'🇶🇦':[['doha','الدوحة',25.29,51.53]],
  '🇦🇪':[['abudhabi','أبوظبي',24.45,54.38],['dubai','دبي',25.20,55.27],['sharjah','الشارقة',25.35,55.42]],'🇴🇲':[['muscat','مسقط',23.59,58.41],['salalah','صلالة',17.02,54.09]],
  '🇾🇪':[['sanaa','صنعاء',15.37,44.19],['aden','عدن',12.79,45.03],['saada','صعدة',16.94,43.76]],'🇯🇴':[['amman','عمّان',31.95,35.93],['irbid','إربد',32.56,35.85]],
  '🇸🇾':[['damascus','دمشق',33.51,36.29],['aleppo','حلب',36.20,37.13],['homs','حمص',34.73,36.71]],'🇱🇧':[['beirut','بيروت',33.89,35.50],['saida','صيدا',33.56,35.37],['tyre','صور',33.27,35.20],['baalbek','بعلبك',34.01,36.21]],
  '🇵🇸':[['quds','القدس',31.78,35.23],['gaza','غزّة',31.50,34.47],['khalil','الخليل',31.53,35.10]],'🇪🇬':[['cairo','القاهرة',30.04,31.24],['alex','الإسكندرية',31.20,29.92]],
  '🇸🇩':[['khartoum','الخرطوم',15.50,32.56]],'🇱🇾':[['tripoli','طرابلس',32.89,13.19],['benghazi','بنغازي',32.12,20.09]],'🇹🇳':[['tunis','تونس',36.81,10.18]],
  '🇩🇿':[['algiers','الجزائر',36.75,3.06],['oran','وهران',35.70,-0.63]],'🇲🇦':[['rabat','الرباط',34.02,-6.84],['casa','الدار البيضاء',33.57,-7.59]],'🇲🇷':[['nouakchott','نواكشوط',18.08,-15.98]],
  '🇸🇴':[['mogadishu','مقديشو',2.05,45.32]],'🇩🇯':[['djibouti','جيبوتي',11.59,43.15]],'🇰🇲':[['moroni','موروني',-11.70,43.26]],
  '🇮🇷':[['tehran','طهران',35.69,51.39],['mashhad','مشهد',36.30,59.61],['qom','قم',34.64,50.88],['isfahan','أصفهان',32.65,51.67],['ahvaz','الأهواز',31.32,48.67],['shiraz','شيراز',29.59,52.58],['tabriz','تبريز',38.08,46.29]],
  '🇹🇷':[['istanbul','إسطنبول',41.01,28.98],['ankara','أنقرة',39.93,32.86]],'🇵🇰':[['islamabad','إسلام آباد',33.68,73.05],['karachi','كراتشي',24.86,67.01],['lahore','لاهور',31.55,74.34]],
  '🇦🇫':[['kabul','كابل',34.56,69.21],['herat','هرات',34.35,62.20]],'🇦🇿':[['baku','باكو',40.41,49.87]],'🇮🇩':[['jakarta','جاكرتا',-6.21,106.85]],'🇲🇾':[['kl','كوالالمبور',3.14,101.69]],
  '🇧🇩':[['dhaka','دكا',23.81,90.41]],'🇧🇳':[['bsb','بندر سري بكاوان',4.90,114.94]],'🇲🇻':[['male','ماليه',4.18,73.51]],'🇰🇿':[['astana','أستانا',51.17,71.45],['almaty','ألماتي',43.24,76.89]],
  '🇺🇿':[['tashkent','طشقند',41.30,69.24]],'🇹🇲':[['ashgabat','عشق آباد',37.96,58.33]],'🇹🇯':[['dushanbe','دوشنبه',38.56,68.79]],'🇰🇬':[['bishkek','بشكيك',42.87,74.59]],
  '🇦🇱':[['tirana','تيرانا',41.33,19.82]],'🇧🇦':[['sarajevo','سراييفو',43.86,18.41]],'🇳🇬':[['abuja','أبوجا',9.08,7.40],['kano','كانو',12.00,8.52],['lagos','لاغوس',6.52,3.38]],
  '🇸🇳':[['dakar','داكار',14.72,-17.47]],'🇲🇱':[['bamako','باماكو',12.64,-8.00]],'🇳🇪':[['niamey','نيامي',13.51,2.11]],'🇹🇩':[['ndjamena','نجامينا',12.13,15.06]],
  '🇬🇳':[['conakry','كوناكري',9.64,-13.58]],'🇬🇲':[['banjul','بانجول',13.45,-16.58]],'🇧🇫':[['ouaga','واغادوغو',12.37,-1.52]],'🇸🇱':[['freetown','فريتاون',8.48,-13.23]],
  '🇨🇲':[['yaounde','ياوندي',3.85,11.50]],'🇺🇬':[['kampala','كمبالا',0.35,32.58]],'🇲🇿':[['maputo','مابوتو',-25.97,32.57]],'🇬🇦':[['libreville','ليبرفيل',0.42,9.47]],
  '🇧🇯':[['portonovo','بورتو نوفو',6.50,2.63]],'🇹🇬':[['lome','لومي',6.13,1.22]],'🇨🇮':[['abidjan','أبيدجان',5.36,-4.01]],'🇬🇼':[['bissau','بيساو',11.86,-15.60]],
  '🇸🇷':[['paramaribo','باراماريبو',5.85,-55.20]],'🇬🇾':[['georgetown','جورج تاون',6.80,-58.16]]};
CITIES.forEach(c=>c[4]='🇮🇶');Object.keys(MORE).forEach(f=>MORE[f].forEach(c=>{c[4]=f;CITIES.push(c)}));
const cityL=()=>CITIES.find(c=>c[0]==st.city)||CITIES[0];
// (v28.0) 📍 GPS: إذا شغّله الأهل تُحسب الأوقات من موقع الجهاز التقريبي (مقرَّب إلى ٠٫١ درجة ≈ ١١ كم، يبقى على الجهاز)
// v32.6 (شروط Google Play للأطفال): نسخة Play لا تطلب الموقع أبدًا، فيُخفى تحديد المدينة التلقائي فيها ويختار الأهل مدينتهم باليد
const NOGPS=(()=>{try{const A=window.JannahApp;return !!(A&&((A.isPlay&&A.isPlay())||(A.noGps&&A.noGps())))}catch(e){return false}})();
if(NOGPS){document.documentElement.classList.add('nogps');const cs=document.createElement('style');cs.textContent='html.nogps [data-gps],html.nogps #pgGps{display:none!important}';document.head.appendChild(cs)}
const gpsOn=()=>!NOGPS&&!!(st.gps&&st.gps.on&&st.gps.lat!=null);
const city=()=>gpsOn()?['gps',st.gps.nm||'موقعي',st.gps.lat,st.gps.lng,st.gps.f||'🇮🇶']:cityL();
const flagNow=()=>window.Flag?Flag.get():'🇮🇶';
// v43.6 (طلب الشيخ): المحافظة/المدينة إجبارية بالتسجيل حتى يصير الأذان صحيحًا. st.pk = اختارها الطفل/الأهل بأيديهم.
// القدماء: مدينة محفوظة غير العاصمة الافتراضية لدولتها = اختاروها من قبل؛ ودولة فيها مدينة واحدة لا تحتاج سؤالًا.
if(!st.pk&&(()=>{try{const raw=JSON.parse(localStorage.getItem(KEY)||'null');return raw&&raw.city&&raw.city!=='baghdad'&&CITIES.find(c=>c[4]===(CITIES.find(x=>x[0]===raw.city)||[])[4])[0]!==raw.city}catch(e){return false}})()){st.pk=1;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
const picked=()=>{if(st.pk||gpsOn())return true;const f=flagNow(),L=CITIES.filter(c=>c[4]===f);return L.length===1&&st.city===L[0][0]};
const byName=nm=>{nm=String(nm||'').trim();const c=nm&&CITIES.find(x=>x[1]===nm&&x[4]===flagNow());if(c){setCity(c[0],1);return true}return false};
const citiesOf=f=>{const L=CITIES.filter(c=>c[4]===(f||flagNow()));return L.length?L:CITIES.filter(c=>c[4]==='🇮🇶')};
function setCity(id,man){if(!CITIES.some(c=>c[0]===id))return;if(man&&st.gps)st.gps.on=0;if(man)st.pk=1;st.city=id;st.fired={};sv();try{line()}catch(e){}try{window.City3D&&City3D.refresh()}catch(e){}}
// إذا تغيّرت الدولة ومدينة الأذان ليست منها: أوّل مدينة (العاصمة) من الدولة الجديدة
function fitCountry(f){if(gpsOn())return;if(city()[4]!==f){const L=citiesOf(f);if(L[0]&&L[0][4]===f){st.pk=0;setCity(L[0][0])}}}
// (v17.2) شاشة اختيار المدينة (من «ملفّي»): مدن دولة الطفل فقط
function pickCity(done){const f=flagNow(),L=citiesOf(f),ov=document.createElement('div');ov.className='flgov';
  ov.innerHTML=`<div class="in"><h4>📍 مدينتك في ${window.Flag?Flag.name(f):'العراق'} ${f}</h4><p>للأذان وأوقات الصلاة وطقس المدينة 🕌🌦️</p><div class="g">${L.map((c,i)=>`<button data-i="${i}" class="${!gpsOn()&&c[0]===st.city?'on':''}" style="--c:${['#dff5e3','#dcecff','#ffe1ec','#fff3c4','#ece3ff','#d9f5f1'][i%6]};--d:${['#9fd3aa','#9dbde6','#e6a9bf','#e3c56e','#b9a6e6','#94d1c8'][i%6]}"><b>🏙️</b>${c[1]}</button>`).join('')}</div><button class="x">✖ إغلاق</button></div>`;
  document.body.appendChild(ov);ov.onclick=e=>{const b=e.target.closest('button');if(e.target===ov||b&&b.classList.contains('x')){ov.remove();done&&done();return}if(!b)return;if(b.dataset.gps!=null){ov.remove();gpsAsk(done);return}setCity(L[+b.dataset.i][0],1);ov.remove();done&&done()}}
const NAMES={fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
// v28.6: لأهل السنة خمسة أذانات (الفجر ١٨°، المغرب عند الغروب، العصر ظلّ المثل وعند الحنفية المثلين، العشاء ١٧°)
const SN=()=>!!(window.Madhhab&&Madhhab.get()!=='j'),PL=()=>SN()?['fajr','dhuhr','asr','maghrib','isha']:['fajr','dhuhr','maghrib'];

/* ---------- حساب الأوقات (خوارزمية فلكية معروفة) ---------- */
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
function sun(jd){const D=jd-2451545,g=(357.529+.98560028*D)%360,q=(280.459+.98564736*D)%360,L=(q+1.915*Math.sin(rad(g))+.02*Math.sin(rad(2*g)))%360,e=23.439-.00000036*D;
  const RA=deg(Math.atan2(Math.cos(rad(e))*Math.sin(rad(L)),Math.cos(rad(L))))/15,dec=deg(Math.asin(Math.sin(rad(e))*Math.sin(rad(L))));
  let eqt=q/15-((RA%24)+24)%24;eqt=((eqt+12)%24+24)%24-12;return {dec,eqt}}
// (v44.2) المنطقة الزمنية لدولة المدينة المختارة: الوقت والتاريخ بتوقيت المدينة نفسها لا بتوقيت الجهاز
// (جهاز خارج العراق اختار بغداد كان يرى الأوقات بفرق ساعات). مع التحديد التلقائي GPS: توقيت الجهاز.
const TZF={'🇮🇶':'Asia/Baghdad','🇸🇦':'Asia/Riyadh','🇰🇼':'Asia/Kuwait','🇧🇭':'Asia/Bahrain','🇶🇦':'Asia/Qatar','🇦🇪':'Asia/Dubai','🇴🇲':'Asia/Muscat','🇾🇪':'Asia/Aden',
 '🇯🇴':'Asia/Amman','🇸🇾':'Asia/Damascus','🇱🇧':'Asia/Beirut','🇵🇸':'Asia/Hebron','🇪🇬':'Africa/Cairo','🇸🇩':'Africa/Khartoum','🇱🇾':'Africa/Tripoli','🇹🇳':'Africa/Tunis',
 '🇩🇿':'Africa/Algiers','🇲🇦':'Africa/Casablanca','🇲🇷':'Africa/Nouakchott','🇸🇴':'Africa/Mogadishu','🇩🇯':'Africa/Djibouti','🇰🇲':'Indian/Comoro','🇮🇷':'Asia/Tehran',
 '🇹🇷':'Europe/Istanbul','🇵🇰':'Asia/Karachi','🇦🇫':'Asia/Kabul','🇦🇿':'Asia/Baku','🇮🇩':'Asia/Jakarta','🇲🇾':'Asia/Kuala_Lumpur','🇧🇩':'Asia/Dhaka','🇧🇳':'Asia/Brunei',
 '🇲🇻':'Indian/Maldives','🇰🇿':'Asia/Almaty','🇺🇿':'Asia/Tashkent','🇹🇲':'Asia/Ashgabat','🇹🇯':'Asia/Dushanbe','🇰🇬':'Asia/Bishkek','🇦🇱':'Europe/Tirane','🇧🇦':'Europe/Sarajevo',
 '🇳🇬':'Africa/Lagos','🇸🇳':'Africa/Dakar','🇲🇱':'Africa/Bamako','🇳🇪':'Africa/Niamey','🇹🇩':'Africa/Ndjamena','🇬🇳':'Africa/Conakry','🇬🇲':'Africa/Banjul','🇧🇫':'Africa/Ouagadougou',
 '🇸🇱':'Africa/Freetown','🇨🇲':'Africa/Douala','🇺🇬':'Africa/Kampala','🇲🇿':'Africa/Maputo','🇬🇦':'Africa/Libreville','🇧🇯':'Africa/Porto-Novo','🇹🇬':'Africa/Lome',
 '🇨🇮':'Africa/Abidjan','🇬🇼':'Africa/Bissau','🇸🇷':'America/Paramaribo','🇬🇾':'America/Guyana'};
function tz(){const c=city();return c[0]==='gps'?'':(TZF[c[4]]||'')}
// تاريخ اليوم (سنة، شهر، يوم) في المدينة المختارة
function cymd(dt){const z=tz();if(z)try{const p={};new Intl.DateTimeFormat('en-US',{timeZone:z,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(dt).forEach(x=>p[x.type]=x.value);if(p.year)return [+p.year,+p.month,+p.day]}catch(e){}
  return [dt.getFullYear(),dt.getMonth()+1,dt.getDate()]}
// يومٌ مبنيٌّ بمنتصف ليل الجهاز (مثل new Date(y,m,d)) = ذلك التاريخ نفسه؛ ولحظةٌ حقيقية (new Date()) = تاريخها في المدينة
function times(day){const lm=!day.getHours()&&!day.getMinutes()&&!day.getSeconds()&&!day.getMilliseconds();
  const [y,m,d]=lm?[day.getFullYear(),day.getMonth()+1,day.getDate()]:cymd(day);return tYMD(y,m,d)}
// أوقات اليوم بتوقيت UTC (ساعات)، ثم تُحوَّل إلى Date
function tYMD(Y,M,D){const [,,lat,lng]=city();const u=new Date(Date.UTC(Y,M-1,D)),y=u.getUTCFullYear(),m=u.getUTCMonth()+1,d=u.getUTCDate();
  const jd=367*y-Math.floor(7*(y+Math.floor((m+9)/12))/4)+Math.floor(275*m/9)+d+1721013.5;
  const s0=sun(jd+.5),noon=12-lng/15-s0.eqt;
  const T=(a,t)=>{const s=sun(jd+t/24);const v=(-Math.sin(rad(a))-Math.sin(rad(s.dec))*Math.sin(rad(lat)))/(Math.cos(rad(s.dec))*Math.cos(rad(lat)));return deg(Math.acos(Math.max(-1,Math.min(1,v))))/15};
  const sn=SN(),hn=sn&&Madhhab.get()==='h';
  const fajr=noon-T(18,noon-6),magh=noon+T(sn?.833:4,noon+6);
  // العصر: ظلّ الشيء مثله (للسجلّ فقط)، والعشاء: ١٤ درجة (للسجلّ فقط)
  const sd=sun(jd+noon/24).dec,asrA=-deg(Math.atan(1/((hn?2:1)+Math.tan(rad(Math.abs(lat-sd)))))),asr=noon+T(asrA,noon+3.5),isha=noon+T(sn?17:14,noon+7.5);
  const at=h=>new Date(Date.UTC(y,m-1,d)+h*3600e3);
  return {fajr:at(fajr),dhuhr:at(noon),asr:at(asr),maghrib:at(sn?magh:magh+.5/60),isha:at(isha)}}
const hm=t=>{const o={hour:'numeric',minute:'2-digit'},z=tz();if(z)o.timeZone=z;try{return new Date(+t).toLocaleTimeString('ar-IQ',o)}catch(e){delete o.timeZone;return new Date(+t).toLocaleTimeString('ar-IQ',o)}};
function next(){const now=new Date(),[Y,M,D]=cymd(now);for(let k=0;k<2;k++){const t=tYMD(Y,M,D+k);
  for(const p of PL())if(t[p]>now)return {p,t:t[p]}}return null}

/* ---------- الشكل ---------- */
const css=document.createElement('style');
css.textContent=`
.adb{position:fixed;top:max(8px,env(safe-area-inset-top));left:50%;transform:translate(-50%,-160%);z-index:30;width:min(94vw,430px);display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:20px;
 background:linear-gradient(160deg,#fff 0%,#e8f6ee 90%);border:2px solid #1fa463;box-shadow:0 5px 0 #8fd1a8,0 12px 26px rgba(10,60,40,.28);transition:transform .5s cubic-bezier(.2,1.4,.4,1)}
.adb.on{transform:translate(-50%,0)}
.adb .e{font-size:40px;line-height:1;animation:adbE 1.6s ease-in-out infinite}@keyframes adbE{50%{transform:scale(1.12)}}
.adb .t{flex:1;min-width:0}.adb b{display:block;font-size:18px;color:#0b5a32}.adb small{display:block;font-size:13.5px;font-weight:700;color:#3d5a4b}
.adb .bt{display:flex;flex-direction:column;gap:5px}.adb button{border:0;border-radius:12px;padding:6px 10px;font:inherit;font-weight:800;font-size:14px;color:#fff;background:#14794f;box-shadow:0 3px 0 #0b4a30}
.adb button.x{background:#e9efeb;color:#3d5a4b;box-shadow:0 3px 0 #c9d6ce}
body.adhan-on .bhouse svg .msq-tw{animation:adGlow .8s ease-in-out infinite}@keyframes adGlow{50%{opacity:.35}}
body.adhan-on .bhouse{box-shadow:0 0 0 4px rgba(255,214,90,.65),0 0 28px rgba(255,214,90,.7)}
.adnext{display:block;margin-top:2px;font-size:12px;font-weight:800;color:#0b5a32}
.adcity{display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:46vh;overflow:auto;margin:8px 0}
.adcity button{border:1.5px solid #bfe3cc;border-radius:12px;padding:7px 4px;background:linear-gradient(160deg,#fff,#e8f6ee);box-shadow:0 3px 0 #bfe3cc;font:inherit;font-weight:700;font-size:14.5px;color:#0b3d27}
.adcity button.on{border-color:#e0a21b;background:linear-gradient(160deg,#fff,#fff1c2);box-shadow:0 3px 0 #e9c14a}
.adtimes{display:flex;gap:6px;justify-content:center;margin:6px 0}.adtimes div{flex:1;border-radius:12px;padding:5px 2px;background:#f6fbf8;border:1.5px solid #e1eee6;font-size:13px;font-weight:700;color:#3d5a4b}.adtimes b{display:block;font-size:16px;color:#0b5a32}
`;
document.head.appendChild(css);
const bar=document.createElement('div');bar.className='adb';document.body.appendChild(bar);

/* ---------- الصوت ---------- */
let au=null;
function chime(){try{const C=window.AudioContext||window.webkitAudioContext,c=new C();[523,659,784,659,523].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,c.currentTime+i*.55);g.gain.linearRampToValueAtTime(.18,c.currentTime+i*.55+.05);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+i*.55+1.4);o.connect(g);g.connect(c.destination);o.start(c.currentTime+i*.55);o.stop(c.currentTime+i*.55+1.5)})}catch(e){}}
function sound(){if(!st.snd)return;stopSound();au=new Audio(window.Madhhab&&Madhhab.get()!=='j'?'audio/adhan-sn.mp3':'audio/adhan.mp3');/* v44.5: أذانان — السنّي (الشيخ محمد، القاهرة، CC BY-NC-ND 3.0) والجعفري (لم يُرفع بعد → نغمة) */au.onerror=()=>{au=null;chime()};au.play().catch(()=>{if(au&&au.error)return;au=null;chime()})}
function stopSound(){if(au){try{au.pause()}catch(e){}au=null}}

/* ---------- الأذان ---------- */
let hideT=0;
function fire(p,test){const boy=!window.Cups||Cups.sex!='g';
  document.body.classList.add('adhan-on');sound();
  bar.innerHTML=`<span class="e">🕌</span><span class="t"><b>حان وقت صلاة ${NAMES[p]}</b><small>الله أكبر 🤍 ${boy?'هيّا إلى الصلاة يا بطل':'هيّا إلى الصلاة يا بطلة'}</small></span>
    <span class="bt"><button id="adPray">🤲 ${boy?'صلّيتُ':'صلّيتُ'}</button><button class="x" id="adX">${au||!st.snd?'🔇 إيقاف':'حسنًا'}</button></span>`;
  bar.classList.add('on');
  $('#adPray').onclick=()=>{off();window.Salah&&Salah.openPray()};
  $('#adX').onclick=off;
  clearTimeout(hideT);hideT=setTimeout(off,test?20000:4*60000)}
function off(){stopSound();bar.classList.remove('on');document.body.classList.remove('adhan-on');clearTimeout(hideT)}
// يُرفع الأذان إذا دخل الوقت قبل أقل من ١٠ دقائق، مرة واحدة لكل صلاة في اليوم
/* v44.6 (طلب الشيخ): لا أذان والتطبيق مو مفتوح قدّام الطفل — ينتظر لحد ما يرجع (ضمن ١٠ دقائق)، ويسكت الصوت إذا طلع منه */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&au)off()});
function check(){if(document.hidden)return;const now=new Date(),t=times(now),day=now.toDateString();if(st.fired.day!==day)st.fired={day};
  for(const p of PL()){const dt=now-t[p];if(dt>=0&&dt<10*60000&&!st.fired[p]){st.fired[p]=1;sv();fire(p);break}}
  line()}
setInterval(check,20000);setTimeout(check,2500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});

/* ---------- الأذان القادم تحت «وضوئي وصلاتي» + اختيار المدينة ---------- */
function line(){const c=$('#openSalah');if(!c)return;const n=next();if(!n)return;let el=$('#adNext');
  if(!el){el=document.createElement('span');el.className='adnext';el.id='adNext';const sp=c.querySelector('span:nth-child(2)');(sp||c).appendChild(el)}
  el.textContent=`🕌 أذان ${NAMES[n.p]} ${hm(n.t)} · ${city()[1]}`}
function settings(){const t=times(new Date());
  modal(`<div style="font-size:46px">🕌</div><h3 style="margin:2px 0">أوقات الأذان</h3>
    <div class="adtimes">${PL().map(p=>`<div><b>${hm(t[p])}</b>${NAMES[p]}</div>`).join('')}</div>
    <p style="font-size:14px;color:var(--muted);margin:4px 0">📍 <b>${city()[1]}</b> · إذا كان التطبيق مفتوحًا وقت الأذان يضيء مسجدك ويُرفع الأذان 🤍</p>
    <button class="btn gold" id="adQb" style="width:100%;margin:4px 0">🧭 اتجاه القبلة</button>
    <p style="font-size:13px;margin:2px 0">🌍 ${window.Flag?Flag.get()+' '+Flag.name():''} · تُغيَّر الدولة من «🏅 ملفّي»</p><div class="adcity">${citiesOf().map(c=>`<button data-c="${c[0]}" class="${!gpsOn()&&c[0]==st.city?'on':''}">${c[1]}</button>`).join('')}</div>
    <div class="nav"><button class="btn sec" id="adSnd">${st.snd?'🔊 صوت الأذان: يعمل':'🔇 صوت الأذان: مطفأ'}</button><button class="btn sec" id="adTest">▶️ جرّب الأذان</button></div>
    <div class="nav"><button class="btn gold" data-close>تمّ ✓</button></div>`,()=>{
    document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{setCity(b.dataset.c,1);settings()});
    $('#adQb').onclick=()=>{closeModal();qibla()};const g=document.querySelector('#modalIn [data-gps]');if(g)g.onclick=()=>{closeModal();gpsAsk(settings)};
    $('#adSnd').onclick=()=>{st.snd=st.snd?0:1;sv();if(!st.snd)stopSound();$('#adSnd').textContent=st.snd?'🔊 صوت الأذان: يعمل':'🔇 صوت الأذان: مطفأ'};
    $('#adTest').onclick=()=>{closeModal();fire(next()?next().p:'dhuhr',true)}})}
// (v28.2) الضغط على أي مكان في «وضوئي وصلاتي» يفتح شاشة الصلاة دائمًا؛ أوقات الأذان صارت مربّعًا داخلها
/* ---------- (v28.0) 📍 تحديد المدينة تلقائيًا (GPS) — طلب الشيخ ----------
   - يشغّله الأهل (سؤال حساب)، ويُفحص الموقع كلّما فُتح التطبيق (مرة كل ١٥ دقيقة على الأكثر)، لا متابعة مستمرّة.
   - الإحداثيات تُقرَّب إلى ٠٫١ درجة (≈ ١١ كم) وتبقى على الجهاز. أقرب مدينة من القائمة تُعطي الاسم.
   - إذا انتقل الطفل إلى مدينة أخرى: تتحدّث الأوقات ويظهر سطر صغير. اختيار مدينة باليد يطفئ التحديد التلقائي. */
const arN=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function km(a,b,c,d){const R=6371,x=rad(c-a),y=rad(d-b),h=Math.sin(x/2)**2+Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function nearest(lat,lng){let best=null,bd=1e9;CITIES.forEach(c=>{const d=km(lat,lng,c[2],c[3]);if(d<bd){bd=d;best=c}});return {c:best,d:bd}}
function gpsBtn(){return `<button data-gps style="display:block;width:100%;margin:6px 0;border:2px solid #1fa463;border-radius:14px;padding:8px;font:inherit;font-weight:800;font-size:15px;color:#0b5a32;background:linear-gradient(160deg,#fff,#dff5e3);box-shadow:0 4px 0 #8fd1a8,0 6px 12px rgba(0,0,0,.08)">${gpsOn()?'📍 يحدّد مدينتي تلقائيًا ✔ <small style="font-weight:700">(GPS)</small>':'📍 حدّد مدينتي تلقائيًا <small style="font-weight:700">(GPS)</small>'}</button>`}
let tst=null;
function toast(t){if(!tst){tst=document.createElement('div');tst.style.cssText='position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:40;max-width:92vw;padding:9px 14px;border-radius:16px;background:#fff;border:2px solid #1fa463;box-shadow:0 4px 0 #8fd1a8,0 10px 22px rgba(0,0,0,.2);font-weight:800;font-size:14.5px;color:#0b5a32;text-align:center;transition:opacity .4s';document.body.appendChild(tst)}
  tst.textContent=t;tst.style.opacity=1;tst.style.display='block';clearTimeout(tst._t);tst._t=setTimeout(()=>{tst.style.opacity=0;setTimeout(()=>tst.style.display='none',450)},5000)}
function gate(title,then){const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);
  modal(`<div style="font-size:42px">👨‍👩‍👧</div><h3 style="margin:2px 0">${title}</h3><p>للكبار فقط، اكتب الجواب:<br><b style="font-size:24px">${arN(a)} × ${arN(b)} = ؟</b></p>
   <input id="adG" inputmode="numeric" autocomplete="off" style="width:120px;text-align:center;font:inherit;font-size:20px;padding:6px;border-radius:12px;border:2px solid #bfe3cc"><div class="fb" id="adGm"></div>
   <div class="nav"><button class="btn gold" id="adGo">تأكيد</button><button class="btn sec" data-close>رجوع</button></div>`,()=>{
    const go=()=>{const v=String($('#adG').value).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).trim();if(+v===a*b){closeModal();then()}else{const m=$('#adGm');m.className='fb bad';m.textContent='جواب غير صحيح'}};
    $('#adGo').onclick=go;$('#adG').onkeydown=e=>{if(e.key=='Enter')go()};setTimeout(()=>$('#adG')&&$('#adG').focus(),80)})}
function gpsAsk(done,ng){if(NOGPS){done&&done();return}const G=ng?(t,f)=>f():gate;
  if(gpsOn()){modal(`<div style="font-size:46px">📍</div><h3 style="margin:2px 0">التحديد التلقائي يعمل ✔</h3>
      <p>مدينتك الآن: <b>${city()[1]}</b><br><small>يتحدّث المكان وحده كلّما فتحت التطبيق.</small></p>
      <div class="nav"><button class="btn gold" id="adGn">🔄 حدّث مكاني الآن</button><button class="btn sec" id="adGf">إطفاء التحديد التلقائي</button></div><div class="nav"><button class="btn sec" data-close>رجوع</button></div>`,()=>{
      $('#adGn').onclick=()=>{closeModal();locate(1,done)};
      $('#adGf').onclick=()=>G('إطفاء التحديد التلقائي',()=>{st.gps.on=0;sv();line();try{window.City3D&&City3D.refresh()}catch(e){}toast('📍 رجعنا إلى المدينة المختارة: '+city()[1]);done&&done()})});return}
  G('تحديد المدينة تلقائيًا',()=>modal(`<div style="font-size:46px">📍</div><h3 style="margin:2px 0">تحديد المدينة تلقائيًا</h3>
      <p style="font-size:14.5px">يعرف التطبيق مدينتكم من موقع الجهاز، فتكون أوقات الصلاة واتجاه القبلة صحيحة أينما سافرتم.<br>🔒 الموقع <b>تقريبي</b> (بحدود المدينة)، ويبقى على الجهاز ولا يُرسل لأحد.</p>
      <p style="font-size:13.5px;color:var(--muted)">سيسألكم الجهاز الآن: اضغطوا «سماح».</p>
      <div class="nav"><button class="btn gold" id="adGy">📍 شغّل التحديد</button><button class="btn sec" data-close>لا، شكرًا</button></div>`,()=>{$('#adGy').onclick=()=>{closeModal();locate(1,done)}}))}
let busy=0;
function locate(manual,done){
  if(NOGPS){done&&done();return}
  if(!navigator.geolocation){if(manual)modal(`<div style="font-size:44px">📍</div><p>هذا الجهاز لا يدعم تحديد الموقع، فاختاروا مدينتكم من القائمة.</p><div class="nav"><button class="btn gold" data-close>حسنًا</button></div>`);return}
  if(busy)return;busy=1;if(manual)toast('📍 نبحث عن مدينتكم…');
  navigator.geolocation.getCurrentPosition(p=>{busy=0;
    const lat=Math.round(p.coords.latitude*10)/10,lng=Math.round(p.coords.longitude*10)/10,n=nearest(lat,lng);
    const nm=n.d<30?n.c[1]:n.d<90?'قرب '+n.c[1]:'موقعي الحالي',was=gpsOn()?st.gps.nm:cityL()[1],first=!gpsOn();
    st.gps={on:1,lat,lng,nm,f:n.c[4],t:Date.now()};st.fired=st.fired||{};sv();line();
    if(nm!==was){try{window.City3D&&City3D.refresh()}catch(e){}}
    if(manual||nm!==was)toast(first||manual?'📍 مدينتك: '+nm+' · تحدّثت أوقات الصلاة 🕌':'📍 صرت في '+nm+' · تحدّثت أوقات الصلاة 🕌');
    done&&done()},
   e=>{busy=0;if(!manual)return;
    modal(`<div style="font-size:44px">📍</div><h3 style="margin:2px 0">لم نعرف مكانكم</h3><p style="font-size:14.5px">${e&&e.code===1?'لم يُسمح للتطبيق بمعرفة الموقع. للسماح: افتحوا إعدادات الموبايل ← التطبيقات (أو المتصفّح) ← الأذونات ← الموقع ← سماح، ثم جرّبوا مرة ثانية.':'تأكّدوا أنّ الموقع (GPS) مشغَّل في الموبايل، ثم جرّبوا مرة ثانية.'}<br><small>وإلى ذلك الحين تبقى المدينة المختارة: ${city()[1]}</small></p>
      <div class="nav"><button class="btn gold" data-close>حسنًا</button></div>`)},
   {enableHighAccuracy:false,timeout:20000,maximumAge:15*60000})}
// الفحص التلقائي: عند فتح التطبيق وعند الرجوع إليه (مرة كل ١٥ دقيقة على الأكثر)
const autoLoc=()=>{if(gpsOn()&&Date.now()-(st.gps.t||0)>15*60000)locate(0)};
setTimeout(autoLoc,4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(autoLoc,800)});

/* ---------- 🧭 اتجاه القبلة ---------- */
const KAABA=[21.4225,39.8262];
function qiblaDeg(lat,lng){if(lat==null){const c=city();lat=c[2];lng=c[3]}const f=rad(lat),fk=rad(KAABA[0]),dl=rad(KAABA[1]-lng);
  return (deg(Math.atan2(Math.sin(dl)*Math.cos(fk),Math.cos(f)*Math.sin(fk)-Math.sin(f)*Math.cos(fk)*Math.cos(dl)))+360)%360}
const qcss=document.createElement('style');qcss.textContent=`
.qbw{position:relative;width:min(70vw,250px);aspect-ratio:1;margin:8px auto 4px}
.qbd{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 50% 40%,#fff,#e8f6ee 70%,#cfe9d8);border:4px solid #1fa463;box-shadow:0 5px 0 #8fd1a8,0 12px 24px rgba(0,0,0,.15);transition:transform .25s linear}
.qbd i{position:absolute;left:50%;top:50%;font-style:normal;font-weight:900;font-size:17px;color:#3d5a4b}
.qbd .kb{font-size:34px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}
.qbd .ln{position:absolute;left:calc(50% - 2px);top:12%;width:4px;height:38%;border-radius:3px;background:linear-gradient(#e0a21b,#f5d36b);transform-origin:50% 100%}
.qbp{position:absolute;left:50%;top:-14px;transform:translateX(-50%);font-size:30px;z-index:2;color:#0b5a32}
.qbw.ok .qbd{border-color:#e0a21b;box-shadow:0 5px 0 #e9c14a,0 0 30px rgba(255,200,60,.9)}
.qbmsg{font-weight:800;font-size:16px;color:#0b5a32;min-height:44px}
`;document.head.appendChild(qcss);
let qOff=null;
function qibla(){const c=city(),q=qiblaDeg(c[2],c[3]),boy=!window.Cups||Cups.sex!='g';
  const P=(a,r)=>`left:${(50+r*Math.sin(rad(a))).toFixed(2)}%;top:${(50-r*Math.cos(rad(a))).toFixed(2)}%;transform:translate(-50%,-50%)`;
  const SEC=['الشمال','الشمال الشرقي','الشرق','الجنوب الشرقي','الجنوب','الجنوب الغربي','الغرب','الشمال الغربي'],sec=SEC[Math.round(q/45)%8];
  modal(`<h3 style="margin:2px 0">🧭 اتجاه القبلة</h3><p style="margin:2px 0;font-size:13.5px">📍 ${c[1]} · القبلة نحو <b>${sec}</b> (${arN(Math.round(q))}° من الشمال)</p>
    <div class="qbw" id="qbW"><span class="qbp">▲</span><div class="qbd" id="qbD">
      <span class="ln" style="transform:rotate(${q}deg)"></span>
      <i style="${P(0,40)};color:#d33">ش</i><i style="${P(90,40)}">ق</i><i style="${P(180,40)}">ج</i><i style="${P(270,40)}">غ</i>
      <i class="kb" style="${P(q,30)}">🕋</i></div></div>
    <div class="qbmsg" id="qbM">…</div>
    <div class="nav"><button class="btn sec" id="qbS" hidden>🧭 شغّل البوصلة</button><button class="btn gold" data-close>تمّ ✓</button></div>`,()=>{
    const D=$('#qbD'),W=$('#qbW'),M=$('#qbM'),S=$('#qbS');let got=0,was=0;
    const still=()=>{M.innerHTML=`ضع الموبايل مستويًا، ثم ${boy?'لُفّ':'لُفّي'} حتى يصير السهم ▲ فوق الكعبة 🕋<br><small style="font-weight:700">إذا البوصلة غلط: ${boy?'حرّك':'حرّكي'} الموبايل بالهواء على شكل رقم ٨</small>`};
    const head=h=>{got=1;D.style.transform=`rotate(${-h}deg)`;let d=((q-h)%360+540)%360-180,ok=Math.abs(d)<6;W.classList.toggle('ok',ok);
      if(ok){M.innerHTML=`✅ ${boy?'أنت':'أنتِ'} الآن باتجاه القبلة 🤍`;if(!was&&navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}else still();was=ok};
    const ang=()=>(screen.orientation&&screen.orientation.angle)||window.orientation||0;
    const onAbs=e=>{if(e.alpha==null)return;head(((360-e.alpha)+ang())%360)};
    const onRel=e=>{if(e.webkitCompassHeading!=null)head((e.webkitCompassHeading+ang())%360);else if(e.absolute&&e.alpha!=null)head(((360-e.alpha)+ang())%360)};
    const start=()=>{window.addEventListener('deviceorientationabsolute',onAbs);window.addEventListener('deviceorientation',onRel)};
    qOff&&qOff();qOff=()=>{window.removeEventListener('deviceorientationabsolute',onAbs);window.removeEventListener('deviceorientation',onRel);qOff=null};
    const noCmp=()=>{if(got)return;M.innerHTML=`هذا الجهاز بلا بوصلة 🧭<br><small style="font-weight:700">القبلة من ${c[1]} نحو <b>${sec}</b>. اسأل أهلك عن جهة الشمال، والقبلة على ${arN(Math.round(q))}° منها مع عقارب الساعة.</small>`};
    if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){M.textContent='اضغط «شغّل البوصلة» واسمح لها 🧭';S.hidden=false;
      start();S.onclick=()=>{const g=()=>{S.hidden=true;if(!got)still();setTimeout(noCmp,3000)};DeviceOrientationEvent.requestPermission().then(g,g)}}
    else if(window.DeviceOrientationEvent){start();still();setTimeout(noCmp,3000)}else noCmp();
    const mo=new MutationObserver(()=>{if(!$('#modal').classList.contains('on')||!$('#qbD')){qOff&&qOff();mo.disconnect()}});mo.observe($('#modal'),{attributes:true,subtree:true,childList:true})})}

window.Adhan={get picked(){return picked()},byName,times,next,hm,get tz(){return tz()},settings,fire,off,setCity,pickCity,fitCountry,citiesOf,qibla,qiblaDeg,gpsAsk,locate,get gps(){return gpsOn()},get city(){return city()}};
})();
