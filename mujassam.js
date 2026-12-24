/* مجسّم ثلاثي الأبعاد للمدينة كلها (v11.1)
   - البيت + الجامع + المكتبة + مدرسة القرآن + السبيل + الحديقة، كلٌّ حسب مستواه في Madina.st.lv (والورشة 👷 / الجاهز ✔ من Madina.st.job).
   - لمس البناية يفتح نافذة البناء/التطوير نفسها التي في الرسم العادي (Madina.part)، وبعد أي تغيير يُعاد رسم المشهد (City3D.refresh).
   - شخصية الطفل (ولد/بنت) تمشي في الطرق:
       🕌 وقت الأذان (من adhan.js) تذهب للجامع: 💎10 مرة لكل صلاة في اليوم، وتدعو الطفل ليصلّي فعلًا ويسجّل صلاته (Salah.openPray).
       💧 تسقي الأشجار العطشى (٥ كل يوم): 💎2 لكل شجرة.  🧹 تلتقط النفايات (٣ كل يوم): 💎1.  🐱 تسقي القطة العطشى عند السبيل (إذا بُني): 💎3 مرة يوميًا.
       🏫 تذهب لمدرسة القرآن ← «أنا حافظ صغير».  📚 تذهب للمكتبة ← «وِردي اليومي». (الجوائز هناك من العمل الحقيقي نفسه)
   - الحالة اليومية محلية: usul5_m3d_v1. Three.js r128 يُحمَّل عند الطلب فقط. */
(function(){
let loading=null;
function loadThree(){if(window.THREE)return Promise.resolve();if(loading)return loading;
  loading=new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/three.min.js';s.onload=ok;s.onerror=()=>{loading=null;no()};document.head.appendChild(s)});return loading}
function webgl(){try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}}
const css=document.createElement('style');
css.textContent=`body.m3on .modal{z-index:9100}body.m3on #confetti{z-index:9150}body.m3on .ctbanner{z-index:9200}
#m3d .m3bar{position:absolute;left:8px;right:8px;bottom:max(10px,env(safe-area-inset-bottom));z-index:2;display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
#m3d .m3bar button{border:0;border-radius:16px;padding:7px 2px 6px;font:inherit;font-weight:800;font-size:11px;line-height:1.2;background:#fff;color:#1d4e9e;box-shadow:0 4px 0 #9fb7d8}
#m3d .m3bar.vone{left:50%;right:auto;transform:translateX(-50%);display:block}#m3d .m3bar.vone button{display:flex;align-items:center;gap:6px;padding:7px 16px;font-size:13.5px;border-radius:20px}#m3d .m3bar.vone button b{display:inline;font-size:18px}
#m3d .m3vt{position:absolute;z-index:3;left:50%;top:150px;max-width:90%;text-align:center;transform:translateX(-50%);background:#fff;border-radius:16px;padding:6px 14px;font-size:13px;font-weight:800;color:#1d7a4a;box-shadow:0 3px 0 #bfe3cc,0 6px 14px #0002;pointer-events:none;transition:opacity .6s}
#m3d .m3bar button b{display:block;font-size:22px}#m3d .m3bar button:active{transform:translateY(3px);box-shadow:0 1px 0 #9fb7d8}
#m3d .m3bar button.hot{background:linear-gradient(135deg,#ffe48a,#ffc53a);color:#6a4300;box-shadow:0 4px 0 #c98a12;animation:m3hot 1s ease-in-out infinite alternate}
@keyframes m3hot{to{transform:scale(1.06)}}
#m3d .m3card{position:absolute;left:12px;right:12px;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 84px);z-index:2;background:#fffffff2;border-radius:18px;padding:10px 12px;text-align:center;font-weight:800;font-size:15px;box-shadow:0 4px 14px #0003;display:none}
#m3d .m3card.on{display:block;animation:m3in .3s ease}@keyframes m3in{from{transform:translateY(20px);opacity:0}}
#m3d .m3card .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}#m3d .m3card .row button{border:0;border-radius:14px;padding:8px 14px;font:inherit;font-weight:800;background:#1fa463;color:#fff}
#m3d .m3card .row button.sec{background:#e3ecf7;color:#1d4e9e}
#m3d .m3j{position:absolute;top:66px;left:12px;z-index:2;background:#fff;border-radius:14px;padding:4px 10px;font-weight:900;color:#1d4e9e;box-shadow:0 3px 0 #c9d6e3,0 3px 10px #0002}
#m3d .m3fly{position:absolute;z-index:3;left:50%;top:45%;transform:translateX(-50%);font-size:30px;font-weight:900;color:#1d7ad0;text-shadow:0 2px 0 #fff;pointer-events:none;animation:m3fly 1.4s ease forwards}
@keyframes m3fly{to{transform:translate(-50%,-90px);opacity:0}}
#m3d .m3hp{position:absolute;top:12px;right:12px;z-index:2;display:flex;align-items:center;gap:6px;background:#fffffff2;border-radius:22px;padding:4px 12px 4px 8px;box-shadow:0 3px 0 #c9d6e3,0 3px 10px #0002;min-height:40px}#m3d .m3hp>b{font-size:18px!important;color:#1d4e9e!important}#m3d .m3hp>.e{font-size:24px!important}
#m3d .m3wx{position:absolute;top:60px;right:12px;z-index:2;display:flex;align-items:center;gap:4px;border:0;background:#fffffff2;border-radius:18px;padding:3px 10px;font:inherit;font-weight:900;color:#1d4e9e;box-shadow:0 3px 0 #c9d6e3,0 3px 10px #0002}#m3d .m3wx[hidden]{display:none}#m3d .m3wx span{font-size:20px}#m3d .m3wx b{font-size:15px}
#m3d .m3hos{position:absolute;left:12px;z-index:2;display:flex;align-items:center;gap:4px;border:0;border-radius:22px;padding:5px 12px 5px 9px;font:inherit;font-weight:900;font-size:14px;color:#b0262c;background:linear-gradient(160deg,#fff,#ffe9ea);box-shadow:0 3px 0 #e8b8bb,0 3px 10px #0002}#m3d .m3hos b{font-size:22px;line-height:1}#m3d .m3hos.go{font-size:17px;padding:8px 16px 8px 12px;color:#6a4300;background:linear-gradient(160deg,#fff3b8,#ffc53a);box-shadow:0 4px 0 #c98a12,0 4px 12px #0003;animation:m3gob 1.6s ease-in-out infinite}#m3d .m3hos.go b{font-size:26px}@keyframes m3gob{50%{transform:scale(1.07)}}#m3d .m3go{position:absolute;inset:0;z-index:5;background:#0006;display:flex;align-items:center;justify-content:center;padding:14px}#m3d .m3go[hidden]{display:none}#m3d .m3go .in{background:#fffdf5;border-radius:22px;padding:12px 10px 10px;width:100%;max-width:440px;max-height:92%;overflow:auto;box-shadow:0 6px 0 #d9c58a,0 10px 30px #0005;animation:m3in .25s ease}#m3d .m3go h4{margin:0 0 10px;text-align:center;font-size:19px;color:#5a3d00}#m3d .m3go .g{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}#m3d .m3go .g button{border:0;border-radius:16px;padding:9px 2px 8px;font:inherit;font-weight:900;font-size:13.5px;line-height:1.25;color:#2b3550;background:var(--c);box-shadow:0 4px 0 var(--d),0 4px 8px #0002,inset 0 2px 0 #fff9}#m3d .m3go .g button b{display:block;font-size:30px;line-height:1.15;margin-bottom:2px}#m3d .m3go .g button:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}#m3d .m3go h5{margin:2px 0 8px;font-size:15px;color:#1f7a4a;text-align:center}#m3d .m3go .tk{display:grid;gap:8px;margin-bottom:12px}#m3d .m3go .tk button{display:flex;align-items:center;gap:10px;border:0;border-radius:16px;padding:9px 12px;font:inherit;font-weight:900;font-size:15.5px;text-align:right;color:#24402f;background:var(--c);box-shadow:0 4px 0 var(--d),0 4px 8px #0002,inset 0 2px 0 #fff9}#m3d .m3go .tk button b{font-size:30px}#m3d .m3go .tk button small{display:block;font-size:12.5px;color:#4b5b52}#m3d .m3go .tk button i{margin-inline-start:auto;font-style:normal;font-size:20px}#m3d .m3go .tk button.ok{opacity:.6}#m3d .m3sal{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(max(10px,env(safe-area-inset-bottom)) + 88px);z-index:3;border:0;border-radius:24px;padding:10px 18px;font:inherit;font-weight:900;font-size:17px;color:#fff;background:linear-gradient(160deg,#3cc47c,#1f9a5b);box-shadow:0 5px 0 #157244,0 6px 16px #0004;white-space:nowrap;animation:m3sb 1s ease-in-out infinite alternate}#m3d .m3sal[hidden]{display:none}#m3d .m3dbar{grid-template-columns:1fr 1fr!important}#m3d .m3dbar button{font-size:14px}#m3d .m3dbar button[data-d=park]{background:linear-gradient(160deg,#5aa8ff,#2f6fd0);color:#fff;box-shadow:0 4px 0 #1d4e9e}#m3d .m3ck{position:absolute;left:0;right:0;bottom:0;height:calc(max(10px,env(safe-area-inset-bottom)) + 190px);z-index:1;pointer-events:none}#m3d .m3ck[hidden]{display:none}#m3d .m3mir{position:absolute;left:50%;top:112px;transform:translateX(-50%);z-index:1;pointer-events:none;text-align:center}#m3d .m3mir[hidden]{display:none}#m3d .m3mir b{display:block;width:min(62vw,320px);height:min(18vw,92px);border-radius:16px;border:7px solid #1d1e22;box-shadow:0 0 0 2px #5b5d66,0 5px 12px #0008,inset 0 0 8px #0006}#m3d .m3mir b:before{content:'';position:absolute;left:50%;top:-24px;width:10px;height:20px;margin-left:-5px;background:#1d1e22;border-radius:4px}#m3d .m3mir i{display:inline-block;margin-top:6px;padding:3px 12px;border-radius:12px;background:#000a;color:#ffe27a;font-style:normal;font-weight:900;font-size:13.5px}#m3d .m3ck .dash{position:absolute;left:-10%;right:-10%;bottom:0;height:100%;border-radius:50% 50% 0 0/38% 38% 0 0;background:linear-gradient(#3b3d45,#1f2026 40%);box-shadow:0 -4px 0 #55575f inset,0 -6px 18px #0006}#m3d .m3ck .whl{position:absolute;left:30%;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 52px);width:150px;height:150px;transform:translateX(-50%);filter:drop-shadow(0 4px 4px #0008)}#m3d .m3ck .spd{position:absolute;right:16%;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 96px);padding:6px 12px;border-radius:14px;background:#0b2a1a;color:#7dffb0;font-weight:900;font-size:16px;box-shadow:0 0 10px #2ecc7166 inset}#m3d .m3fade{position:absolute;inset:0;z-index:6;background:#0b1a2e;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:20px;text-align:center;padding:20px;transition:opacity .6s}#m3d .m3fade[hidden]{display:none}@keyframes m3sb{to{transform:translateX(-50%) scale(1.08)}}#m3d .m3go .st{margin:-4px 0 10px;text-align:center;font-weight:900;font-size:14px;color:#8a5a00;background:#fff3c4;border-radius:12px;padding:6px 8px;box-shadow:0 3px 0 #e3c56e}#m3d .m3cam{position:absolute;top:108px;right:12px;z-index:2;width:46px;height:46px;border-radius:50%;border:0;font-size:22px;background:#fff;box-shadow:0 3px 0 #c9d6e8,0 3px 8px #0002}#m3d .m3flash{position:absolute;inset:0;z-index:6;background:#fff;opacity:.9;pointer-events:none;animation:m3fl .5s ease forwards}@keyframes m3fl{to{opacity:0}}#m3d .m3alb .g{grid-template-columns:repeat(2,1fr)!important}#m3d .m3alb .g button{padding:5px!important;font-size:12px!important}#m3d .m3alb .g img{display:block;width:100%;border-radius:10px;margin-bottom:3px}#m3d .m3big{position:absolute;inset:0;z-index:7;background:#000d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px}#m3d .m3big img{max-width:100%;max-height:72%;border-radius:14px;box-shadow:0 6px 20px #0008}#m3d .m3big .r{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#m3d .m3big .r>*{border:0;border-radius:14px;padding:9px 16px;font:inherit;font-weight:900;font-size:15px;background:#fff;color:#1d4e9e;text-decoration:none;box-shadow:0 3px 0 #a9bcd6}#m3d .m3go .x{display:block;margin:12px auto 0;border:0;border-radius:14px;padding:9px 26px;font:inherit;font-weight:900;font-size:15px;background:#e3ecf7;color:#1d4e9e;box-shadow:0 3px 0 #a9bcd6}#m3d .m3hos[hidden]{display:none}#m3d .m3near{background:linear-gradient(160deg,#5aa8ff,#2f6fd0)!important;box-shadow:0 5px 0 #1d4e9e,0 6px 16px #0004!important}#m3d .m3r2 .m3run{width:38px;height:38px;border-radius:50%;border:0;font-size:19px;background:#fff;box-shadow:0 3px 0 #c9d6e3,0 3px 8px #0002}#m3d .m3r2 .m3run.on{background:#ffd84a;box-shadow:0 3px 0 #c98a12,0 3px 8px #0002}#m3d .m3run[hidden]{display:none!important}#m3d .m3go .srch{display:block;width:100%;box-sizing:border-box;border:2px solid #e3c56e;border-radius:16px;padding:10px 14px;margin:0 0 10px;font:inherit;font-weight:800;font-size:16px;background:#fff;box-shadow:inset 0 2px 4px #0001;direction:rtl}#m3d .m3go .nores{text-align:center;font-weight:800;color:#8a5a00;margin:6px 0 10px}#m3d .m3go [hidden]{display:none!important}#m3d .m3gt .tabs{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin:0 0 10px}#m3d .m3gt .tabs button{border:0;border-radius:13px;padding:5px 0 4px;font:inherit;font-weight:900;font-size:11.5px;line-height:1.2;color:#5a4a20;background:#f5eed6;box-shadow:0 3px 0 #d9c58a,inset 0 2px 0 #fff9}#m3d .m3gt .tabs button b{display:block;font-size:20px;line-height:1.2}#m3d .m3gt .tabs button.on{background:linear-gradient(160deg,#fff3b8,#ffc53a);color:#6a4300;box-shadow:0 3px 0 #c98a12,inset 0 2px 0 #fff9}#m3d .m3gt .g{gap:8px}#m3d .m3gt .g button{padding:7px 2px 6px;font-size:13px}#m3d .m3gt .g button b{font-size:25px}#m3d .m3gt .tk{grid-template-columns:1fr 1fr;gap:8px;margin-bottom:4px}#m3d .m3gt .tk button{position:relative;flex-direction:column;justify-content:center;gap:1px;padding:7px 5px 6px;font-size:12.5px;line-height:1.3;text-align:center}#m3d .m3gt .tk button b{font-size:24px}#m3d .m3gt .tk button small{font-size:11px;margin-top:2px}#m3d .m3gt .tk button i{display:none}#m3d .m3gt .tk button.ok:after{content:'✔';position:absolute;top:4px;left:7px;font-size:14px;color:#1f9a5b}#m3d .m3gt .st{font-size:13px;padding:5px 8px;margin:0 0 8px}#m3d .m3gt .srch{padding:8px 12px;margin-bottom:8px}#m3d .m3gt .bot{display:flex;gap:8px;justify-content:center;margin-top:10px}#m3d .m3gt .bot button{margin:0!important}#m3d .m3hint{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;background:#0009;color:#fff;border-radius:20px;padding:14px 18px;font-weight:900;font-size:15.5px;line-height:1.9;text-align:center;pointer-events:none;transition:opacity .6s;white-space:nowrap}#m3d .m3go .gqr{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:12px auto 0}#m3d .m3go .gqr b{grid-column:1/-1;text-align:center;font-size:14px;color:#3a5a1a}#m3d .m3go .gqr button{border:0;border-radius:13px;padding:7px 2px;line-height:1.25;font:inherit;font-weight:900;font-size:13.5px;background:#eef6e4;color:#3a5a1a;box-shadow:0 3px 0 #b9cc9a}#m3d .m3go .gqr button.on{background:linear-gradient(160deg,#8fe08a,#3fae4f);color:#fff;box-shadow:0 3px 0 #2a7d36}#m3d .m3go .lite{display:block;margin:12px auto 0;border:0;border-radius:14px;padding:8px 16px;font:inherit;font-weight:900;font-size:14px;background:#eef6e4;color:#3a5a1a;box-shadow:0 3px 0 #b9cc9a}
#m3d .m3snd{position:absolute;top:108px;left:12px;z-index:2;width:42px;height:42px;border-radius:50%;border:0;background:#fffd;font-size:20px;box-shadow:0 2px 6px #0003}
#m3d .m3msg:empty{display:none}#m3d .m3hp:empty{display:none}#m3d .m3hp .e{font-size:30px;line-height:1}#m3d .m3hp .t{flex:1;min-width:0}#m3d .m3hp b{display:block;font-size:14.5px;color:#5a4a1a}#m3d .m3hp small{display:block;font-size:12px;font-weight:700;color:#7a6a3a}
#m3d .m3hp .hb{height:9px;border-radius:6px;background:#efe6d2;overflow:hidden;margin-top:3px}#m3d .m3hp .hb i{display:block;height:100%;border-radius:6px;transition:width .6s}
/* (v16.8) أزرار الأعلى في صفّين صغيرين مرتّبين؛ زر الصوت يختفي ليلًا (كان يُظهر هلالًا ثانيًا) */
#m3d .m3tl,#m3d .m3tr,#m3d .m3r2{position:absolute;z-index:2;display:flex;align-items:center;gap:6px}
#m3d .m3tl{top:10px;left:10px}#m3d .m3tr{top:10px;right:10px}#m3d .m3r2{top:56px;right:10px}
#m3d .m3tl>*,#m3d .m3tr>*,#m3d .m3r2>*{position:static!important;margin:0}
#m3d .m3x{width:38px;height:38px;border-radius:50%;border:0;background:#fff;font-size:18px;box-shadow:0 3px 0 #c9d6e3,0 3px 8px #0003}
#m3d .m3tl .m3j{height:38px;box-sizing:border-box;display:flex;align-items:center;padding:0 10px;font-size:15px;border-radius:19px}
#m3d .m3tr .m3hp{min-height:38px;box-sizing:border-box;padding:2px 10px 2px 7px;gap:4px}#m3d .m3tr .m3hp>.e{font-size:20px!important}#m3d .m3tr .m3hp>b{font-size:15px!important}
#m3d .m3tr .m3wx{height:38px;box-sizing:border-box;padding:0 9px}#m3d .m3tr .m3wx span{font-size:17px}#m3d .m3tr .m3wx b{font-size:14px}
#m3d .m3r2 .m3cam,#m3d .m3r2 .m3snd{width:38px;height:38px;font-size:18px;background:#fff;box-shadow:0 3px 0 #c9d6e3,0 3px 8px #0002}
#m3d .m3hos{top:56px}#m3d .m3hos.go{padding:6px 13px 6px 10px;font-size:15px}#m3d .m3hos.go b{font-size:21px}
#m3d .m3x[hidden],#m3d .m3snd[hidden],#m3d .m3cam[hidden]{display:none!important}`;
document.head.appendChild(css);
const cam0={th:.35,ph:.62,dist:0};let cur=null;
const boy=()=>!window.Cups||Cups.sex!='g',B=(m,f)=>boy()?m:f;
const arn=n=>typeof ar=='function'?ar(n):n;

/* ---------- الحالة اليومية ---------- */
const DKEY='usul5_m3d_v1',today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let ds={};try{ds=JSON.parse(localStorage.getItem(DKEY)||'{}')||{}}catch(e){}
function day(){if(ds.d!==today())ds={d:today(),pr:{},tr:{},lt:{},cat:0};return ds}
const dsv=()=>{try{localStorage.setItem(DKEY,JSON.stringify(ds))}catch(e){}};
// (v15.9) اختيارات الطفل في مدينته: أسماء الشوارع وألوان بيوت الجيران
const CKEY='usul5_city_v1';let CITY={};try{CITY=JSON.parse(localStorage.getItem(CKEY)||'{}')||{}}catch(e){}
const csv=()=>{try{localStorage.setItem(CKEY,JSON.stringify(CITY))}catch(e){}};
const HCOL=[0xf3e3c3,0xe6efe0,0xffd6dc,0xd6eaff,0xfff0b3,0xe6dcff,0xffdfc4,0xffffff];
const HCN=['رملي','نعناعي','وردي','سماوي','أصفر','بنفسجي','مشمشي','أبيض'];
// (v15.9) ٦ اسم الطفل: الجيران ينادونه باسمه
const kidN=()=>{try{const p=window.OnlineAPI&&OnlineAPI.profile,st=typeof state!=='undefined'?state:null,n=(p&&p.nick)||(st&&(st.nick||st.name))||'';return String(n).replace(/[👑\s]+$/,'').replace(/^[👑\s]+/,'').slice(0,16)}catch(e){return ''}};
const yaN=()=>kidN()?' يا '+kidN():'';
// (v15.9) ٩ المدينة تزهر بالأعمال الصالحة: كل عمل = وردة، وكل ١٠ أعمال = شجرة جديدة (usul5_bloom_v1)
const BLK='usul5_bloom_v1';let BLOOM={n:0};try{BLOOM=JSON.parse(localStorage.getItem(BLK)||'{"n":0}')||{n:0}}catch(e){}
function bloomAdd(){BLOOM.n=(BLOOM.n|0)+1;try{localStorage.setItem(BLK,JSON.stringify(BLOOM))}catch(e){}}
// (v15.9) ٧ الحيوان الأليف (usul5_pet_v1): {k,f: عدد مرات الإطعام, d: آخر يوم}
const PTK='usul5_pet_v1';let PET={};try{PET=JSON.parse(localStorage.getItem(PTK)||'{}')||{}}catch(e){}
const ptsv=()=>{try{localStorage.setItem(PTK,JSON.stringify(PET))}catch(e){}};
const PETS={cat:['🐱','بسبوسة','قطّتي','🐟','she'],bird:['🐦','زقزوق','عصفوري','🌾','he'],rab:['🐰','أرنوب','أرنبي','🥕','he']};
// (v15.9) ٨ هدية اليوم المخفية: مكان يتغيّر كل يوم، مع تلميح
const GIFTS=[[-23.6,7.6,'قرب المرعى حيث ترعى الأغنام 🐑'],[-10.6,17.1,'عند طرف الجسر الخشبي فوق النهر 🌉'],[21.6,-5.4,'على الشاطئ قرب برج الساعة 🕰️'],[-4.4,-30.5,'قرب بوّابة مدينة الألعاب 🎡'],
  [-22,-6.6,'خلف المزرعة قرب الدجاج 🐔'],[17.2,-13.4,'قرب ملعب كرة القدم ⚽'],[-19.9,35.4,'في آخر الدربونة القديمة 🏮'],[6.4,31,'أمام المستشفى 🏥'],[18.4,3.8,'قرب ساحة النافورة ⛲'],[-14.4,13.6,'تحت شجرة كبيرة قرب المكتبة 📚']];
// (v15.9) ١٢ ألبوم الصور: خارج نسخة «رمز الحفظ» لأن الصور كبيرة (مفتاح لا يبدأ بـ usul5_)
const ALK='jannah_album_v1';const albGet=()=>{try{return JSON.parse(localStorage.getItem(ALK)||'[]')||[]}catch(e){return []}};
function albPut(a){for(let i=0;i<6;i++){try{localStorage.setItem(ALK,JSON.stringify(a));return true}catch(e){if(a.length<=2)return false;a.splice(1,1)}}return false}
const seed=()=>{let h=0;for(const c of today())h=(h*31+c.charCodeAt(0))>>>0;return h};
// (v12.1) ثلاث أشجار يسار البيت أُبعدت قليلًا لتتّسع المزرعة (FARM)
const TREES=[[-23.4,-3],[-23.4,6.2],[12,-3],[12,4],[-2.8,-25.6],[3.6,12.9],[-13,12],[13,-12],[-13,-12],[13,12],[-23.6,0],[16.5,-8]];TREES[3]=[17.6,9.2];TREES[2]=[17.3,-12.2];/* (v48.5) كانتا داخل مقاعد ساحة النافورة */TREES[4]=[-17.8,-23.6];TREES[9]=[15.5,12]; // (v35.0) شجرة ٩ كانت عند 13 فتاجها داخل جدار مدرسة القرآن (المستوى ٣) — كشفه فحص الأشجار الجديد
 // (v30.7) كانت على طريق السيارة في الشارع الفرعي؛ (v35.0) الشيخ: «شجرة بحائط المدرسة» (كانت عند -3.3 ملاصقة لجدارها الشرقي) → صارت خلف المدرسة في الساحة الخضراء
// (v15.0) المزرعة أُبعدت يسارًا لتتّسع حديقة البيت وسوره
const FARM=[-17.8,0],FARM_IN={x:-17.8,z:2.2,via:4.6};
// (v18.9) أرض القصر أوسع: تمتدّ خلفًا إلى XLP، والمزرعة تنتقل خلفها (farmAt يُستدعى أول makeScene)
// (v19.0) طلب الشيخ: «غيّر مكان المكتبة حتى يكبر القصر» — مع القصر: المكتبة تنتقل شمالًا [-7,14] والشيخ معها، الشارع الفرعي الأيسر z=4.6 يُزال،
// وأرض القصر تمتدّ شمالًا إلى HZNc (10.3) والبوابة في وسطها عند z=4.6 (مقابل ممرّ المشاة). الطرق اليسرى تمرّ من z=-4.6 (VN).
// (v39.3) 👑 مدينة المدير: حديقة الأبطال + مضيف الشيخ + شجرة المشتركين في أرض فارغة غرب مدينة الألعاب (المنطق: x −39…−17, z −58…−30)
let ADMZ=false;const inAdmZ=(x,z)=>ADMZ&&x>-39&&x<-17&&z>-58&&z<-30;
const SHK_K='usul5_shk_v1';let SHK_D={};try{SHK_D=JSON.parse(localStorage.getItem(SHK_K)||'{}')||{}}catch(e){}
// voices/st = {u: uid المدير, n: المشتركون, hz: من حفظ سورًا} يكتبه المدير حين يفتح لوحة الإدارة؛ voices/hk = حكمة المضيف (يكتبها المدير)
function shkLoad(f){const A=window.OnlineAPI;if(!A||!A.db||!f&&Date.now()-(SHK_D.t||0)<36e5)return Promise.resolve();SHK_D.t=Date.now();
  return Promise.all([A.db.ref('voices/st').get(),A.db.ref('voices/hk').get()]).then(([a,b])=>{try{const v=a.val();if(v&&v.a)SHK_D.st=JSON.parse(v.a)}catch(e){}const h=b.val();SHK_D.hk=h&&typeof h.a=='string'?h.a.slice(0,300):'';try{localStorage.setItem(SHK_K,JSON.stringify(SHK_D))}catch(e){}}).catch(()=>{})}
function heroTop(){try{const c=JSON.parse(localStorage.getItem('usul5_social_v1')||'{}');return (c.h||[]).filter(r=>r&&!r.adm).slice(0,3)}catch(e){return []}}
const HKM=['مَن جدّ وجد، ومَن زرع حصد 🌱','الصلاة نورٌ في القلب وفي الوجه 🤍','الكلمة الطيّبة صدقة 🌷','برّ الوالدين طريقٌ إلى الجنة 🏡','العلم في الصغر كالنقش على الحجر 📖','ابتسامتك في وجه أخيك صدقة 😊','الصدق ينجّي، والكذب يُهلك ⭐','النظافة من الإيمان 🧹','احفظ لسانك تَسلَم 🤐','مَن عمل خيرًا وجد خيرًا 🌟'];
const XLP=-21.8;let XLc=-14.4,HZNc=3.55,PALZ=false;const VN=()=>PALZ?-4.6:4.6,PZC=()=>PALZ?(HZNc-3.55)/2:0;
// (v31.2) أقصى يسار يمشي فيه الناس على الرصيف بمحاذاة سور البيت/القصر (مرسوم ≈5.85، ووجه السور 6.44): لا أحد يلامس الجدار
const WLX=-2.64,wallX=q=>q[0]<WLX&&q[0]>XF-.4&&q[1]>-HZ-.6&&q[1]<HZNc+.6?[WLX,q[1],q[2]].slice(0,q.length):q;
const inPal=pts=>PALZ&&pts.some(q=>q[0]<-3.1&&q[0]>-22.3&&q[1]>-4.1&&q[1]<HZNc+.5);
function farmAt(pal){PALZ=!!pal;FARM[0]=pal?-29:-17.8;FARM[1]=pal?-1.5:0;FARM_IN.x=pal?-24.4:FARM[0];FARM_IN.z=pal?-1.5:FARM[1]+2.2;FARM_IN.via=pal?-4.6:4.6;XLc=pal?XLP:-14.4;HZNc=pal?10.3:3.55;
  SPOT.k[0]=pal?-8.7:-6;SPOT.k[1]=pal?14:9;SHK[1]=pal?13.3:8.3;LITTER[0][0]=pal?-2.5:-16.3;LITTER[0][1]=pal?11:4.6}
// (v15.0) أرض البيت: من السور الأمامي XF إلى الخلفي XL، وعرضها ±HZ
const XF=-2.95,XL=-14.4,HZ=3.55;
// (v16.2) طلب الشيخ: «كبّر الشارع، والرصيف صغير، واجعل الشارع أربع سايدات». كل إحداثيات المدينة والمنطق بقيت كما هي (القديمة)،
// وتُرسم عبر خريطة fX: داخل الشارع (|x|≤R0) يتّسع ×R1/R0 (حارتان لكل اتجاه)، والرصيف (R0..S0) يتّسع إلى (R1..S1)، وكل ما بعده يُزاح DX للخارج.
// المشهد يُزاح مرة عند البناء (shiftScene)، والناس والسيارات والطفل عند كل رسم (viewMap في run)، والسرعة تُعدَّل في منطقة الشارع (spF) فلا يسرعون.
const R0=2.1,S0=2.9,R1=4.1,S1=6.6,DX=S1-S0,LI=R1*.25,LO=R1*.75;
// (v42.5) الشيخ: «الخط المزدوج مستمر = ممنوع العبور… لازم أماكن متقطّعة مسموح بيها». فتحات الاستدارة في خط الوسط (غير التقاطعين z=±4.6)
const UTZ=[-250,-170,-110,-62,-38,32,62,110,170,250];
// (v42.6) علامة مرور دائرية زرقاء بسهم استدارة أبيض (رسمة واحدة تُشارك)
let USM_=null;function uSM(){if(USM_)return USM_;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  x.fillStyle='#ffffff';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.fillStyle='#1d5fc4';x.beginPath();x.arc(128,128,114,0,7);x.fill();
  x.strokeStyle='#ffffff';x.lineWidth=24;x.lineCap='round';x.beginPath();x.moveTo(160,205);x.lineTo(160,115);x.arc(118,115,42,0,Math.PI,true);x.lineTo(76,150);x.stroke();
  x.fillStyle='#ffffff';x.beginPath();x.moveTo(42,140);x.lineTo(110,140);x.lineTo(76,192);x.closePath();x.fill();
  const t=new THREE.CanvasTexture(c);USM_=new THREE.MeshBasicMaterial({map:t,transparent:true});return USM_}
const MW=.32,UTH=3.6,MBR=8.2; // (v42.6) نصف عرض الجزرة الوسطية، نصف طول فتحة الاستدارة، حدّ فتحة التقاطعين |z|∈[1.2,MBR]
function fX(x){const a=Math.abs(x),s=x<0?-1:1;return a<=R0?x*R1/R0:a<=S0?s*(R1+(a-R0)*(S1-R1)/(S0-R0)):s*(a+DX)}
// (v17.0) عكس fX: من إحداثيات الرسم إلى إحداثيات المنطق القديمة (للمس الأرض وصناديق البنايات)
function fXi(x){const a=Math.abs(x),s=x<0?-1:1;return a<=R1?x*R0/R1:a<=S1?s*(R0+(a-R1)*(S0-R0)/(S1-R1)):s*(a-DX)}
const fXd=x=>{const a=Math.abs(x);return a<R0?R1/R0:a<S0?(S1-R1)/(S0-R0):1};
// (v16.3) 🚦 إشارات مرور حقيقية عند ممرّي المشاة (z=±4.6): دورة ٢٤ ثانية — أخضر للسيارات ١٢، أصفر ٢، ثم أحمر ١٠ (والمشاة: الرجل الأخضر)
const SIGC=24;
// (v31.5) فكرة الشيخ: «إشارة فيها حسّاس، تشوف الزحام فتؤخّر السيارات حتى يعبر الناس» — الإشارة تعدّ الناس عند الممرّين كل لحظة (sigTick من makeLife):
//  ٤ أو أكثر ينتظرون على الرصيف → أخضر السيارات ينتهي أسرع (يبقى منه ٣ ثوانٍ)؛ والأحمر للسيارات يطول ما دام أحد على الممرّ أو ٣ ينتظرون
//  (حتى ٢٦ ثانية إضافية، وبعد صلاة الجمعة حتى ٤٥). بلا المدينة تبقى الدورة بالوقت كما كانت.
const SG={u:0,on:0,x:0};
function sigTick(dt,wait,onZ,big){if(!SG.on){SG.on=1;SG.u=(Date.now()/1000)%SIGC}let u=SG.u;
  if(u<12&&wait>=4&&u<9)u=9;
  if(u>=14&&(onZ>0||wait>=3)&&SG.x<(big?45:26)){SG.x+=dt;SG.u=u;return}
  u+=dt;if(u>=SIGC){u-=SIGC;SG.x=0}SG.u=u}
function sig(){const d=window.City3D&&City3D.debugSig;const u=d!=null?d:SG.on?SG.u:(Date.now()/1000)%SIGC;return u<12?'g':u<14?'y':'r'}
const pedGo=()=>sig()==='r';const nearZeb=(x,z)=>Math.abs(Math.abs(z)-4.9)<1&&Math.abs(x)>1.6&&Math.abs(x)<3.4;
const spF=(x,ux,uz)=>1/Math.max(.3,Math.hypot(ux*fXd(x),uz));
// (v13.7) أماكن جديدة: النهر (RVZ) والجسر الخشبي (FBX)، السوق (MKX/MKT)، ساحة النافورة (PLZ)، بيوت الجيران (NBZ)
// (v14.3) قرى قريبة: [x,z,الاسم]
const VIL=[[-24,-82,'قرية النخيل'],[-25,64,'قرية الرمّان'],[-28,-150,'قرية البساتين']];
// (v23.7) 🤲 حيّ الخير: ممشى z=36 يكمل الدربونة من x=-19.2 إلى -44، وأربع أراضٍ (الباب نحو الممشى: ١ = جهة +z، -١ = جهة -z)
const SDZ=36,SDX0=-19.2,SDX1=-44,SDP={w:[-25,31.2,1],y:[-25,40.8,-1],b:[-36.6,31.2,1],f:[-36.6,40.8,-1]},inSD=(x,z)=>x<-18.6&&x>-45&&z>27&&z<45;
const sdDoor=k=>({x:SDP[k][0],z:SDZ-SDP[k][2]*.9,via:SDZ});
const nearVil=(x,z)=>inSD(x,z)||VIL.some(v=>Math.abs(x-v[0])<12&&Math.abs(z-v[1])<12);
const RVZ=20,RVW=3.2,FBX=-9,MKX=4.6,PLZ=[14.6,0],NBZ=27;
const FLK=[-27,10]; // (v13.8) مرعى الأغنام
const MKT=[["bak",-16.5,"#c0392b","#ffffff","🍞 الخبّاز"],["fru",-20.5,"#1fa463","#ffffff","🍊 الفاكهة"],["swe",-24.5,"#2f6fd0","#ffffff","🍬 الحلويات"]];
const FB=[13.6,-19.5];
const HSP=[10.5,36];
// (v32.0) طلب الشيخ: 🏠 دار الأيتام يمين الطريق بعد المستشفى (مكان بيتين من الصفّ)، بابها نحو الطريق — ٥ طوابق تُبنى بالأعمال الصالحة
const YTP=[10.5,52],nearYt=(x,z)=>Math.abs(x-YTP[0])<6.6&&Math.abs(z-YTP[1])<6;
const PKC=[-12.5,-37]; // (v15.4) 🎡 مدينة الألعاب يسار الطريق بعد المدرسة، بوابتها على الرصيف (x≈-5) // (v15.2) 🏥 مستشفى المدينة: يمين الطريق بعد النهر وبيوت الجيران، بابه نحو الطريق
// (v14.7) 🚌 موقفا باص المدينة على جانبي الشارع الرئيسي (قبل الجسر): [اتجاه الحارة، z، رصيف الانتظار x، مكان الوقوف داخل المظلّة x]
const BSTOP=[[1,16.6,2.85,3.45],[-1,16.6,-2.6,-3.45]]; // (v14.5) ملعب كرة القدم
// (v16.9) طلب الشيخ: 👮 مركز الشرطة يمين الطريق مقابل مدينة الألعاب، و⚡ محطة الكهرباء (شمس ورياح) في السهل الغربي
const POL=[10.5,-34],PWR=[-34,-17],TAPP=[3.25,-6.6],IFT=[9.6,3.7],SHK=[-2.95,8.3];
const WALLETS=[[-2.5,-9.5],[2.6,-12.5],[-2.5,14.5],[2.6,10.5],[-2.5,-27],[2.6,-27.5]];
const LKEY='usul5_m3lite',GQK='usul5_m3gq',GQA='usul5_m3gqa';
// (v47.5) طلب الشيخ: ٣ دقات (ضعيفة/متوسطة/عالية) + «تلقائي» يختار حسب قوة التلفون
function gqDetect(){try{const c=JSON.parse(localStorage.getItem('usul5_m3gpu')||'null');if(c&&c.v)return c.v}catch(e){}
  let v='m';try{const mem=navigator.deviceMemory||0,cor=navigator.hardwareConcurrency||4,mob=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);let g='';
    try{const cv=document.createElement('canvas'),gl=cv.getContext('webgl');const ex=gl&&gl.getExtension('WEBGL_debug_renderer_info');g=ex?String(gl.getParameter(ex.UNMASKED_RENDERER_WEBGL)):'';const lc=gl&&gl.getExtension('WEBGL_lose_context');lc&&lc.loseContext()}catch(e){}
    const hi=/Adreno \(TM\) (6[4-9]\d|7\d\d|8\d\d)|Adreno (6[4-9]\d|7\d\d|8\d\d)|Mali-G(7[1-9]|[6-9]\d\d)|Immortalis|Xclipse|Apple/i.test(g),lo=/Adreno \(TM\) ([1-4]\d\d|50\d|51\d)|Adreno ([1-4]\d\d|50\d|51\d)|Mali-(T|4|G5[0-2])|PowerVR|SGX/i.test(g);
    if(!mob)v='h';else if((window.isLow&&isLow())||lo||(mem&&mem<=3)||cor<=4)v='l';else if(hi&&(!mem||mem>=6))v='h';else v='m';
    localStorage.setItem('usul5_m3gpu',JSON.stringify({v,g:g.slice(0,60)}))}catch(e){}return v}
function gqSet(){try{return localStorage.getItem(GQK)||'a'}catch(e){return 'a'}}
function gqAuto(){try{const o=JSON.parse(localStorage.getItem(GQA)||'null');if(o&&Date.now()-o.t<3*864e5)return o.v}catch(e){}return gqDetect()}
function gqTier(){const v=gqSet();if(v!=='a')return v;try{if(localStorage.getItem(GQK)===null&&localStorage.getItem(LKEY)==='1')return 'l'}catch(e){}return gqAuto()}
function liteOn(){return gqTier()==='l'} // (v21.5) التلفونات البسيطة تبدأ بالوضع الخفيف ما لم يختر الطفل غيره
// حكايات جدّو (يوم الجمعة) — كتبها Claude، والشيخ يراجعها
const GST=['رأى رجلٌ شيخًا كبيرًا يغرس نخلة، فقال له: لماذا تغرسها وأنت لن تأكل منها؟ فقال: غرس مَن قبلنا فأكلنا، ونغرس ليأكل مَن بعدنا 🌴',
  'قالت أمٌّ لابنتها: اخلطي الحليب بالماء، فلا أحد يرانا. فقالت البنت: إن لم يرنا أحد، فاللَّهُ يرانا 🥛',
  'كسر صبيٌّ زجاج جاره بالكرة، فذهب إليه وقال: أنا كسرته وسأصلحه. فابتسم الجار وسامحه وأحبّه لصدقه ⚽',
  'رأى رجلٌ في طريقه كلبًا يلهث من العطش، فنزل البئر وملأ خفّه ماءً وسقاه، فشكر اللَّهُ له وغفر له 🐕',
  'كان ولدٌ يحمل الماء لجارته العجوز كلّ صباح ولا يخبر أحدًا، فلمّا مرض جاء أهل الحيّ كلّهم يزورونه ويدعون له 🤍'];
// (v17.1) طلب الشيخ: «مدينة معقولة» — أحياء سكنية فيها بيوت للناس، ومسبحان للأطفال (الأولاد مكشوف / البنات مسقّف ومستور)،
// ومدرسة تعليم السياقة (دروس + اختبار عملي ← رخصة ← سيارة بشرط عمل صالح بالصوت)، ومعرض سيارات تُشترى بالأعمال الصالحة الصوتية.
const POOLB=[-9.5,-51],POOLG=[-9,-59.5],DRV=[11.5,-51],SHOW=[10.5,-65.5];
// (v33.2) فحص المدينة: كل من يذهب إلى «قرية النخيل» أو يعود منها كان يمرّ من خلال بيت في صفّ البيوت (على طريقها الترابي z=-82) → لا يُبنى بيت على طريق قرية
const HOUSES=(()=>{const L=[];const row=(x,za,zb)=>{const n=Math.floor(Math.abs(zb-za)/6.6+1e-6);for(let i=0;i<=n;i++){const z=za+Math.sign(zb-za)*i*6.6;if(nearVil(x,z)||nearYt(x,z)||VIL.some(v=>Math.sign(x)===Math.sign(v[0])&&Math.abs(x)<Math.abs(v[0])&&Math.abs(z-v[1])<3.4))continue;const h=Math.abs(Math.round(x*13+z*7));L.push([x,z,1+h%3,h%8,x>0?-1:1])}};
  row(8.6,-74,-114);row(15.2,-74,-114);row(-8.6,-67,-114);row(-15.2,-67,-114);row(8.6,48,88);row(15.2,48,88);row(-8.6,47,88);row(-15.2,47,88);return L})();
const nearHs=(x,z)=>HOUSES.some(h=>Math.abs(x-h[0])<3.6&&Math.abs(z-h[1])<3.6)||nearYt(x,z)||x<-3&&x>-16&&z<-45&&z>-64||x>4&&x<18.5&&z<-43.5&&z>-71;
const CRK='usul5_cars_v1';let CARS={};try{CARS=JSON.parse(localStorage.getItem(CRK)||'{}')||{}}catch(e){}
const crsv=()=>{try{localStorage.setItem(CRK,JSON.stringify(CARS))}catch(e){}};
const VSAL={k:'sal',p:SL('اللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ'),e:'💚',n:SL('الصلاة على محمد وآل محمد')},VTAS={k:'tas',p:'سُبْحَانَ اللَّهِ',e:'📿',n:'التسبيح'};
// [id، رمز، الاسم، الشكل، العمل الصوتي، العدد] — الأولى جائزة الرخصة
// (v31.3) فكرة الشيخ: «السيارة مع الطابق الثاني، والسيارة الأعلى تحتاج بيتًا أكبر» — كم طابقًا يحتاج كل شيء (من يملكه من قبل يبقى له)
const CFL={c1:2,c2:3,c3:3,c4:4,c5:5},GFL={rim:3,stripe:3,glow:4,roof:4},FLW=['','طابق واحد','طابقين','٣ طوابق','٤ طوابق','٥ طوابق'];
const CARL=[['c1','🚙','سيارتي الصغيرة','mini',VSAL,10],['c2','🚗','سيارة العائلة','sedan',VTAS,33],['c3','🏎️','السيارة الرياضية','sport',VSAL,33],['c4','🚙','الجيب الكبير','suv',VTAS,50],['c5','✨','السيارة الذهبية','gold',VSAL,100]];
// (v20.4) 🔧 كراج السيارة: كل قطعة تُفتح مرة واحدة بعمل صالح بصوتك، ثم يبدّل الطفل خياراتها مجّانًا
const GUP=[['rim','🛞','العجلات',[['s','فضية'],['g','ذهبية'],['b','سوداء']],VTAS,10],['glow','💡','نيون تحت السيارة',[[0,'مطفأ'],[1,'سماوي'],[2,'وردي'],[3,'أخضر'],[4,'ذهبي'],[5,'بنفسجي']],VSAL,10],
  ['stripe','🏁','خطوط رياضية',[[0,'بلا'],[1,'خطوط']],VTAS,10],['roof','🧳','فوق السقف',[['','لا شيء'],['rack','حامل أمتعة'],['wing','جناح رياضي']],VSAL,10]];
// (v31.8) برج الراية: ١ = أكمل محطات ميادين النصر الست، ٢ = قائد الميادين (١٢ نجمة فأكثر)
const myMR=()=>{try{const PL=JSON.parse(localStorage.getItem('maydan_players_v1')||'null'),L=(PL&&PL.list)||[],p=L.find(x=>x.id==='app');if(!p)return 0;const s=p.s||{},B=['badr','uhud','khandaq','khaybar','hunayn','fath'];
  if(!B.every(k=>s[k]>=1))return 0;return B.reduce((a,k)=>a+Math.min(3,s[k]|0),0)>=12?2:1}catch(e){return 0}};
const carMud=()=>!ADMF()&&dirtLv()>=1&&CARS.wash!==today();
const carOpt=()=>{const u=CARS.up||{};return {rim:u.rim||'s',glow:u.glow|0,stripe:!!u.stripe,roof:u.roof||'',mud:carMud()}};
const CCOL=[[0xe2504a,'أحمر'],[0x2f6fd0,'أزرق'],[0x1fa463,'أخضر'],[0xffc21a,'أصفر'],[0xf4f4f4,'أبيض'],[0x26282c,'أسود'],[0xff8fb8,'وردي'],[0x8f6bff,'بنفسجي']];
function poolOpen(){const d=window.City3D&&City3D.debugPool;if(d!=null)return !!d;const h=hourNow();return h>=9&&h<19&&!rainNow()}
const NOFL=(x,z)=>onPad(x,z)||inAdmZ(x,z)||nearHs(x,z)||inSD(x,z)||Math.abs(x-POL[0])<5.5&&Math.abs(z-POL[1])<5||x<-24&&z>-36&&z<-3||x>9.6&&x<17.6&&z<-14&&z>-25||Math.abs(z-RVZ)<2.6||x>3&&x<11&&z<-13&&z>-28||Math.hypot(x-PLZ[0],z-PLZ[1])<3.9||Math.abs(z-NBZ)<2.6&&Math.abs(Math.abs(x)-7)<2.6;
const CPADS=[[-4.75,-13],[4.75,-27.75],[-4.75,-28.85],[4.75,43.7]]; // مواقف 🅿️ السيارة (x,z) — نفسها PADS في المدينة
const onPad=(x,z)=>CPADS.some(p=>Math.sign(p[0])===Math.sign(x)&&Math.abs(x)<7.8&&Math.abs(z-p[1])<2.8); // (v34.2) أرض الموقف ومدخله: لا ورد ولا شجر ولا عشب (كانت السيارة تدوسها)
const LITTER=[[-16.3,4.6],[16.3,-4.6],[-16.3,-4.6],[16.3,4.6],[-2.5,-15],[2.75,15]]; // (v13.9) آخر اثنتين على الرصيف لا في الشارع
const thirsty=()=>{const s=seed(),r=[];for(let i=0;i<5;i++)r.push((s+i*7)%TREES.length);return r};
// (v41.8) 🗑️ سلّة مهملات قرب كل مكان نفايات، على الرصيف نفسه
const binP=i=>{const [x,z]=LITTER[i],g=Math.sign(z)||1;return Math.abs(x)>3?[x,z+g*2.3]:[x,z-g*2.3]};
const litter=()=>{const s=seed(),r=[];for(let i=0;i<3;i++)r.push((s+i*5)%LITTER.length);return r};
const PNAME={fajr:'الفجر',dhuhr:'الظهر',maghrib:'المغرب'};
function prayerNow(){try{const t=Adhan.times(new Date()),n=Date.now();for(const p of ['fajr','dhuhr','maghrib']){const a=+t[p];if(n>=a&&n<a+90*60e3)return p}}catch(e){}return null}
function nextPrayer(){try{return Adhan.next()}catch(e){return null}}
const pHM=d=>{try{if(window.Adhan&&Adhan.hm)return Adhan.hm(d)}catch(e){}return hm(d)};// (v44.2) وقت الصلاة بتوقيت المدينة المختارة
const hm=d=>{let h=d.getHours(),m=d.getMinutes();return arn(h)+':'+arn(String(m).padStart(2,'0'))};

/* ---------- لافتات ---------- */
function textSprite(T,t,bg,fg){const c=document.createElement('canvas');c.width=512;c.height=112;const x=c.getContext('2d');
  x.fillStyle=bg;x.strokeStyle='#d8c58a';x.lineWidth=6;const r=50;x.beginPath();x.moveTo(r+4,4);x.lineTo(508-r,4);x.arc(508-r,56,r-2,-Math.PI/2,Math.PI/2);x.lineTo(r+4,108);x.arc(r+4,56,r-2,Math.PI/2,Math.PI*1.5);x.closePath();x.fill();x.stroke();
  x.fillStyle=fg;x.font='800 50px system-ui,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';try{x.direction='rtl'}catch(e){}x.fillText(t,256,60,468);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.scale.set(4.4,.96,1);s.renderOrder=10;return s}
function markSprite(T,e,col,sc){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.fillStyle=col;x.strokeStyle='#fff';x.lineWidth=9;x.beginPath();x.arc(64,64,54,0,Math.PI*2);x.fill();x.stroke();
  x.fillStyle='#fff';x.font='900 64px system-ui,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.scale.set(sc||1.2,sc||1.2,1);s.renderOrder=11;return s}
// (v12.1) فقاعة كلام (السلام عليكم…) بعرض يناسب النص
function speech(T,t){const c=document.createElement('canvas'),x=c.getContext('2d'),f='800 44px system-ui,"Segoe UI",sans-serif';x.font=f;
  const w=Math.ceil(x.measureText(t).width)+90,h=92,r=h/2;c.width=w;c.height=122;x.font=f;
  x.fillStyle='rgba(255,255,255,.97)';x.strokeStyle='#1fa463';x.lineWidth=6;x.beginPath();x.moveTo(r+4,4);x.lineTo(w-r-4,4);x.arc(w-r-4,4+r,r,-Math.PI/2,Math.PI/2);
  x.lineTo(w/2+16,4+h);x.lineTo(w/2,118);x.lineTo(w/2-16,4+h);x.lineTo(r+4,4+h);x.arc(r+4,4+r,r,Math.PI/2,Math.PI*1.5);x.closePath();x.fill();x.stroke();
  x.fillStyle='#14794f';x.textAlign='center';x.textBaseline='middle';try{x.direction='rtl'}catch(e){}x.fillText(t,w/2,52);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.scale.set(w/122*.8,.8,1);s.renderOrder=12;return s}

/* ---------- المشهد ---------- */
const SPOT={home:[-6,0],m:[6,0],k:[-6,9],q:[6,9],h:[-6,-9],s:[6,-9],sc:[-7,-22]};
const CAT=[3.4,-10.6];
// (v12.2) المقياس: الولد أصغر (طوله أقل من نصف باب المدرسة) والناس معه، والجامع والمدرسة أكبر.
// الجامع محصور بين طريقين (z=±4.6) فعمقه لا يتجاوز 7.2 (mScale).
const KS=.85,PS=.7,BS={m:1.85,sc:1.45,home:1.25,k:1.3,q:1.3,s:1.25,h:1.15};
const mScale=l=>Math.min(BS.m,7.2/(3*(l===2?1.25:l>=3?1.5:1)));
// (v27.7) طلب الشيخ: «بعض الناس يدخلون بالجدار» — الجامع الكبير (المستوى ٢ و٣) كان جداره يغطّي الرصيف الأيمن (x=2.8) فيمشي الناس فيه.
// نُبعده عن الشارع بقدر ما يلزم (MDX) حتى يبقى جداره بعد حافة الرصيف، ونقاط بابه تتبعه.
let MDX=0,MDZ=3.95;const mHW=l=>3*(l===2?1.25:l>=3?1.5:1)*mScale(l)/2,mDX=l=>Math.max(0,+(S1+.7+(l>0?mHW(l):2.3*BS.m)-fX(6)).toFixed(2)); // (v30.7) وأرض الجامع الفارغة أيضًا (كان سياجها على الرصيف)
// (v17.1) صورة علم من رمزه (emoji): يُرسم كبيرًا ثم يُقصّ على حدود الألوان ويُمدّ ليملأ القماش
function flagTex(e){const T=THREE,a=document.createElement('canvas');a.width=a.height=320;const x=a.getContext('2d');x.font='260px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,160,170);
  let X0=320,Y0=320,X1=0,Y1=0;try{const d=x.getImageData(0,0,320,320).data;for(let y=0;y<320;y+=2)for(let k=0;k<320;k+=2)if(d[(y*320+k)*4+3]>200){if(k<X0)X0=k;if(k>X1)X1=k;if(y<Y0)Y0=y;if(y>Y1)Y1=y}}catch(er){}
  const c=document.createElement('canvas');c.width=256;c.height=160;const y=c.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,256,160);
  if(X1-X0>40&&Y1-Y0>20)y.drawImage(a,X0+3,Y0+3,X1-X0-6,Y1-Y0-6,0,0,256,160);else{y.font='120px sans-serif';y.textAlign='center';y.textBaseline='middle';y.fillText(e,128,84)}
  const t=new T.CanvasTexture(c);return t}
// (v24.6) عشب أجمل: نسيج مرسوم مرّة واحدة (بقع بدرجات الأخضر + أعواد صغيرة، متّصل الأطراف ليتكرّر بلا خطوط)
let GTX=null;
function grassTex(T){if(GTX)return GTX;const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle='#63b552';x.fillRect(0,0,N,N);
  let sd=11;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  const wrap=(f,px,py,m)=>{for(const ox of [0,-N,N])for(const oy of [0,-N,N]){if(px+ox<-m||px+ox>N+m||py+oy<-m||py+oy>N+m)continue;f(px+ox,py+oy)}};
  const BL=['#4f9e42','#72c45c','#5aab4a','#86cf68','#46903c','#6bbb55'];
  for(let i=0;i<160;i++){const px=r()*N,py=r()*N,rd=6+r()*22;x.fillStyle=BL[i%BL.length];x.globalAlpha=.18;wrap((a,b)=>{x.beginPath();x.arc(a,b,rd,0,7);x.fill()},px,py,rd)}
  x.lineCap='round';x.lineWidth=1.3;
  for(let i=0;i<2600;i++){const px=r()*N,py=r()*N,l=3+r()*5,d=(r()-.5)*3;x.strokeStyle=i%3?(i%2?'#4a963e':'#3f8a36'):'#8fd870';x.globalAlpha=.55;wrap((a,b)=>{x.beginPath();x.moveTo(a,b);x.lineTo(a+d,b-l);x.stroke()},px,py,9)}
  x.globalAlpha=1;const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(240,240);t.anisotropy=4;GTX=t;return t}
// خصلة عشب = ٥ أعواد مائلة للخارج، تُرسم كلّها بـ InstancedMesh واحدة
let TFG=null;
function tuftGeo(T){if(TFG)return TFG;const ps=[],o=new T.Object3D();for(let b=0;b<5;b++){const g=new T.ConeGeometry(.032,.3+(b%3)*.06,3,1,true);g.translate(0,.15,0);const a=b/5*Math.PI*2+.4;
    o.position.set(Math.cos(a)*.05,0,Math.sin(a)*.05);o.rotation.set(Math.sin(a)*.42,a,-Math.cos(a)*.42);o.updateMatrix();g.applyMatrix4(o.matrix);ps.push(...g.toNonIndexed().attributes.position.array)}
  TFG=new T.BufferGeometry();TFG.setAttribute('position',new T.Float32BufferAttribute(ps,3));TFG.computeVertexNormals();return TFG}
function tufts(T,S,L,night){if(!L.length)return;const G=['#4f9e42','#5fae4b','#3f8a36','#6cbc55','#56a446'],im=new T.InstancedMesh(tuftGeo(T),new T.MeshStandardMaterial({roughness:1,side:T.DoubleSide,flatShading:true}),L.length),o=new T.Object3D(),col=new T.Color();
  L.forEach(([x,z,s],i)=>{o.position.set(x,0,z);o.rotation.set(0,(i*2.39)%6.28,0);o.scale.set(s,s*(.8+(i%4)*.12),s);o.updateMatrix();im.setMatrixAt(i,o.matrix);col.set(G[i%G.length]);if(night)col.multiplyScalar(.7);im.setColorAt(i,col)});
  im.frustumCulled=false;S.add(im);return im}
// زهرة: ساق، بتلات مفلطحة ملوّنة، وسط أصفر، وخصلة أوراق عند قاعدتها — [x,z,لون,حجم]
let FWG=null;
function flowers(T,S,L){if(!L.length)return;if(!FWG){const p=new T.SphereGeometry(.12,10,4);p.scale(1,.38,1);FWG={st:new T.CylinderGeometry(.013,.016,.28,4),p,c:new T.SphereGeometry(.045,8,4)}}
  const n=L.length,st=new T.InstancedMesh(FWG.st,new T.MeshStandardMaterial({color:0x3f8f37,roughness:.9}),n),pe=new T.InstancedMesh(FWG.p,new T.MeshStandardMaterial({roughness:.55}),n),
    ce=new T.InstancedMesh(FWG.c,new T.MeshStandardMaterial({roughness:.6}),n),o=new T.Object3D(),col=new T.Color(),TF=[];
  L.forEach(([x,z,c,s],i)=>{const tl=Math.sin(i*1.7)*.12;o.rotation.set(tl,0,Math.cos(i*1.3)*.12);o.scale.setScalar(s);
    o.position.set(x,.14*s,z);o.updateMatrix();st.setMatrixAt(i,o.matrix);
    o.position.set(x+tl*.28*s,.29*s,z);o.updateMatrix();pe.setMatrixAt(i,o.matrix);pe.setColorAt(i,col.setHex(c));
    o.position.y=.31*s;o.updateMatrix();ce.setMatrixAt(i,o.matrix);ce.setColorAt(i,col.setHex(c===0xffd23f?0xff8a1f:0xffd93a));TF.push([x,z,.55*s])});
  [st,pe,ce].forEach(m=>{m.frustumCulled=false;S.add(m)});if(season()==='sp')tufts(T,S,TF)}
function makeScene(night,V){const T=THREE,S=new T.Scene(),D=day();farmAt(V?!!V.pq:palaceMe());const ADC=V?!!V.am:ADMF();ADMZ=ADC;
  const Md=window.Madina,lv=V?V.lv:mLvs(),job=V||ADMF()?null:(Md?Md.st.job:null),need=(p,l)=>Md&&Md.need?Md.need(p,l):'';
  const LV=p=>Math.max(0,Math.min(3,lv[p]|0));MDX=mDX(LV('m'));MDZ=Math.max(3.95,mHW(LV('m')||1)+.3);
  const floors=Math.max(1,Math.min(4,(V?V.f:bFl())|0||1));
  const RN=rainNow(),RBW=rainbowNow(),OC=occNow(),FEST=OC&&OC.k==='sad'?null:festNow(),JOY=!FEST&&OC&&OC.k==='joy'?OC:null;
  // (v11.4) ألوان أزهى: أرض خضراء حتى الأفق، تلال، زهور، فراشات وطيور بالنهار، يراعات بالليل
  const WN=winter();S.background=new T.Color(night?0x1a2a5e:WN?0xb7c4d0:0x9fdcff);S.fog=new T.Fog(night?0x1a2a5e:WN?0xc9d3dc:0xc8ecff,night?110:130,night?480:560);
  // (v44.8) طلب الشيخ «التجسيم يقوى وتبقى خفيفة» الخطوة ١: ضوء الظلّ أزرق سماوي خافت والشمس أدفأ وأقوى ← وجه البناية المضيء والمظلّل يختلفان فتظهر الأحجام (بلا أي كلفة)
  S.add(new T.HemisphereLight(night?0x9aa8e0:0xcfe0ff,night?0x335533:0x5f6e45,night?.8:RN?.4:.46));
  const sun=new T.DirectionalLight(night?0xb8c6ff:0xffe6c4,night?.5:1);sun.position.set(14,24,12);sun.castShadow=true;
  sun.shadow.mapSize.set(gqTier()==='h'?2048:1024,gqTier()==='h'?2048:1024);Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20});sun.shadow.bias=-.0006;sun.shadow.normalBias=.045; // (v46.9) بلا انحياز كانت ظلال الأشجار تطلع خطوطًا مخطّطة على العشب (shadow acne) تتبدّل مع كل تحريك للكاميرا ← «الشاشة ترتعش» بتلفون الشيخ
  S.add(sun);
  const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o||{}));
  const add=(geo,mat,x,y,z,p)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(p||S).add(m);return m};
  const box=(w,h,d,mat,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
  const prism=(w,h,d,mat,x,y,z,p)=>{const sh=new T.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(0,h);sh.lineTo(-w/2,0);
    const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return add(g,mat,x,y,z,p)};
  const winM=M(night?0xffd86b:0x9fd8ff,night?{emissive:0xffc940,emissiveIntensity:.9}:{roughness:.3});
  const wood=M(0x8b5a2b),stone=M(0xf4efe4),green=M(0x2fa36b),tr=M(0x7a4b25),lf=M(0x3fbf5a);
  const water=M(0x5fb0e6,{roughness:.15,metalness:.1,emissive:night?0x1d4e7e:0x000000});
  // (v13.6) أشجار أكثر واقعية (طلب الشيخ): جذع متدرّج بلحاء وأغصان، وتاج من كتل أوراق متعرّجة بدرجات أخضر طبيعية.
  // ثلاثة أنواع حسب المكان: شجرة مستديرة، شجرة طويلة (كالكالبتوس)، وشجرة برتقال بثمارها. وقليل منها مزهر بالوردي.
  const tgMk=dt=>[1,2.7,4.3].map(sd=>{const g=new T.IcosahedronGeometry(1,dt),p=g.attributes.position,v=new T.Vector3();
    const nr=[],cl=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.normalize();nr.push(v.x,v.y*.8+.2,v.z);
      // (v24.8) كتلة أوراق: سطح متكتّل (عناقيد صغيرة) + ظلّ داخلي أسفلها وضوء أعلاها + تبرقش ورق
      const sp=Math.sin(v.x*17+sd*3)*Math.sin(v.y*15+sd)*Math.sin(v.z*16+sd*2);
      cl.push(...[0,0,0].map(()=>Math.max(.5,Math.min(1.15,.8+.24*v.y+.13*sp+.05*Math.sin(v.x*31+v.z*27)))));
      v.multiplyScalar(1+.13*Math.sin(v.x*5.3+sd)*Math.cos(v.y*4.1+sd*2)+.07*Math.sin(v.z*9+sd)+.07*sp);p.setXYZ(i,v.x,v.y,v.z)}
    g.setAttribute('normal',new T.Float32BufferAttribute(nr,3));g.normalizeNormals();g.setAttribute('color',new T.Float32BufferAttribute(cl,3));return g}); // (v24.7) أعمدة ناعمة (اتجاه الكرة) فتبدو كتلة أوراق لا صخرة مضلّعة
  // (v17.8) فحص التعليق: أوراق الشجر كانت أثقل شيء في المدينة (٣٢٠ مثلثًا لكل كتلة، ×٢ للظل) ← الأشجار البعيدة والسياج بكتل أخفّ (٨٠)
  const TG=tgMk(2),TGL=tgMk(1);
  const TRK=new T.CylinderGeometry(.13,.22,1,8),BRG=new T.CylinderGeometry(.045,.085,1,6),FRG=new T.SphereGeometry(.075,8,6);
  const bark=M(night?0x4a3626:0x6b4a2f,{roughness:1});
  const LVm=n=>({color:n,roughness:.9,vertexColors:true}); // (v24.7) تظليل ناعم: الأوراق كانت مضلّعة كالصخر
  // (v14.5) ألوان الأوراق حسب الفصل الحقيقي: خريف أصفر وبرتقالي، شتاء أخضر هادئ، ربيع وصيف أخضر زاهٍ (وأزهار أكثر في الربيع)
  // (v24.7) كل شجرة بلون واحد (درجة غامقة وأخرى فاتحة منه) بدل خليط الأصفر والبرتقالي والأخضر في الشجرة نفسها
  const SEA=season(),SCL={au:[[0xd49a2c,0xd0702a,0x8f9a3a,0x5f8f38],[0xf0c04a,0xec9446,0xb2b452,0x7aaa48]],wi:[[0x4a7d42,0x557f3e,0x3d6e3d,0x5f8a48],[0x5f8f4e,0x6a9450,0x4f8048,0x76a058]]}[SEA]||[[0x3f8f3a,0x4f9e3c,0x2f7d3a,0x5aa845],[0x5aa848,0x66b34a,0x449545,0x74bd52]];
  const nC=c=>night?new T.Color(c).multiplyScalar(.66).getHex():c;
  const LF=SCL[0].map(c=>new T.MeshStandardMaterial(LVm(nC(c)))),LF2=SCL[1].map(c=>new T.MeshStandardMaterial(LVm(nC(c))));
  const BLS=new T.MeshStandardMaterial(LVm(night?0xc0789a:0xf590b8)),FRT=M(0xff9a1f,{roughness:.5});
  // (v41.1) طلب الشيخ «شويه نضيف للأشجار»: شجرة أكمل بثلاث كتل على أغصان غليظة ظاهرة + كتلة بالقمة (NL().tree)؛ البعيدة والوضع الخفيف بتفاصيل أقل
  const barkV=M(night?0x4a3626:0x6b4a2f,{roughness:1,vertexColors:true}),TLITE=liteOn();
  const tree=(x,z,p,s=1)=>{const h=Math.abs(Math.round(x*7+z*13)),kind=h%3,bl=SEA==='sp'&&h%3===0,G=new T.Group();G.position.set(x,0,z);G.scale.setScalar(s);G.rotation.y=h*.7;(p||S).add(G);
    NL().tree(G,h,LF[h%4],bl?BLS:LF2[h%4],barkV,TLITE||Math.hypot(x,z)>26);
    if(kind===2&&!bl)for(let i=0;i<10;i++){const a=i*2.4+h,y=1.7+(i*37%10)/10*1.05,r=Math.sqrt(Math.max(.05,1-((y-2.2)/.95)**2))*1.22;add(FRG,FRT,Math.cos(a)*r,y,Math.sin(a)*r,G)}};
  const anim=[];S.userData.anim=anim;
  // (v41.1) نخلة أكمل: جذع أعرض وأطول بقشور، سعف حقيقي بخوص (١٦ سعفة، رسمة واحدة)، عذوق تمر — مادّتان مشتركتان لكل النخيل
  const palm=(x,z,p)=>{const h=Math.abs(Math.round(x*11+z*5)),G=new T.Group();G.position.set(x,0,z);G.rotation.y=h*.9;(p||S).add(G);NL().palm(G,h,TLITE||Math.hypot(x,z)>30,night)};
  // الأرض والطرق
  // (v24.7) الشيخ فضّل الأخضر الواحد الأوّل: لا نسيج للأرض، وخصل العشب في الربيع فقط؛ وبقيت الزهور بساق وبتلات
  const g=add(new T.CircleGeometry(900,64),M(night?0x3f9149:0x5cc455),0,-.06,0); // (v17.6) أخفض قليلًا: من مقعد السائق كان العشب يظهر فوق الإسفلت (دقّة العمق)
 g.rotation.x=-Math.PI/2;
  // بقع عشب بدرجات مختلفة
  const pM=[M(night?0x4aa052:0x72d460),M(night?0x37853f:0x4fb44c)];
  for(let i=0;i<26;i++){const a=i*2.4,r=8+(i*37%22);if(Math.abs(Math.cos(a)*r)<S0+2+i%3+.3)continue;const p=add(new T.CircleGeometry(2+i%3,20),pM[i%2],Math.cos(a)*r,.004,Math.sin(a)*r);p.rotation.x=-Math.PI/2;p.receiveShadow=true;p.castShadow=false}
  // (v12.4) سهل أخضر ممتد بلا نهاية: سلسلة جبال واقعية غربًا (عشب ← صخر ← ثلج)، وبحر متدرّج شرقًا، والطريق يغيب في الأفق
  const WIN=winter();
  const NS=(x,z)=>{const h=(i,j)=>{const t=Math.sin(i*127.1+j*311.7)*43758.5453;return t-Math.floor(t)},xi=Math.floor(x),zi=Math.floor(z),fx=x-xi,fz=z-zi,
    u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz),a=h(xi,zi),b=h(xi+1,zi),c=h(xi,zi+1),d=h(xi+1,zi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
  const FBM=(x,z,o)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*NS(x*f,z*f);a*=.5;f*=2.03}return s};
  {const X0=-46,W=260,L=1200,g=new T.PlaneGeometry(W,L,60,160);g.rotateX(-Math.PI/2);g.translate(X0-W/2,0,-200);
    const P=g.attributes.position,col=[],C=new T.Color(),cG=new T.Color(night?0x2f6a3a:0x5f9e4c),cG2=new T.Color(night?0x3a5a3a:0x8a9a5a),
      cR=new T.Color(night?0x55606e:0x8d8478),cR2=new T.Color(night?0x6a7280:0xa9a196),cS=new T.Color(night?0xdfe8f5:0xffffff),cH=new T.Color(night?0x2a3a6e:0xb8d8f0);
    for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),d=X0-x,rise=Math.min(1,Math.max(0,d/55));
      const r=1-Math.abs(2*FBM(x*.012+7,z*.012,4)-1),n=FBM(x*.035,z*.035,4),far=Math.min(1,Math.max(0,(d-18)/90));
      const y=d<=0?0:rise*rise*(5+far*(26+66*r*r)+14*n)-.4;P.setY(i,y);
      const SL=WIN?14:0,sn=y>46-SL+12*n?1:y>36-SL+12*n?(y-36+SL-12*n)/10:0,rk=Math.min(1,Math.max(0,(y-7-6*n)/14));
      C.copy(cG).lerp(cG2,n);C.lerp(n>.5?cR2:cR,rk);C.lerp(cS,sn);C.lerp(cH,Math.min(.5,Math.max(0,(d-30)/260)));col.push(C.r,C.g,C.b)}
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
    const mt=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:false,fog:false,emissive:night?0x1c2a40:0x000000});
    const m=new T.Mesh(g,mt);m.receiveShadow=false;S.add(m);
    // صنوبر على سفوح الجبال وصفّ أشجار بين السهل والجبل
    const pine=M(night?0x1f5a34:0x2e7d45,{flatShading:true}),pine2=M(night?0x24653a:0x37904f,{flatShading:true}),ptr=M(0x6b4423);
    for(let i=0;i<70;i++){const z=-420+i*9+(i*37%7),x=X0-5-(i*53%14),d=X0-x,y=Math.min(1,d/55)**2*(5+16*FBM(x*.035,z*.035,4))-.4,s=1.4+(i%4)*.35;
      add(new T.CylinderGeometry(.18*s,.24*s,1*s,6),ptr,x,y+.5*s,z).castShadow=false;
      // (v13.6) صنوبر بطبقات (ثلاث مخاريط متدرّجة) بدل مخروط واحد
      [[1.2,1.5,1.45],[.95,1.3,2.25],[.65,1.1,3]].forEach(([r,hh,yy],k)=>{const c=add(new T.ConeGeometry(r*s,hh*s,9),k===1?pine2:pine,x,y+yy*s,z);c.castShadow=false;c.rotation.y=i+k})}
    for(let i=0;i<14;i++){const z=-120+i*12,x=-28-(i%3)*2;if(Math.abs(z+22)<9||z>-31&&z<-5||nearVil(x,z)||inAdmZ(x,z)||Math.abs(x-FARM[0])<5.2&&Math.abs(z-FARM[1])<5.6)continue;/* (v48.5) لا شجرة وسط المزرعة */tree(x,z,null,1.3+(i%3)*.2)}}
  // البحر والشاطئ (لون متدرّج: فيروزي قرب الشاطئ ← أزرق عميق)
  {const SX=22,LL=1600,sand=M(night?0xb8a675:0xf2dca0);
    const b=add(new T.PlaneGeometry(6,LL),sand,SX-1,.012,0);b.rotation.x=-Math.PI/2;b.castShadow=false;
    const sg=new T.PlaneGeometry(700,LL,40,1);sg.rotateX(-Math.PI/2);sg.translate(SX+350,.03,0);
    const sc=[],c1=new T.Color(night?0x1f4f6e:0x5fd0e0),c2=new T.Color(night?0x0c2440:0x1e6fc0),c3=new T.Color(night?0x081a30:0x15529a),C=new T.Color(),SP=sg.attributes.position;
    for(let i=0;i<SP.count;i++){const u=Math.min(1,(SP.getX(i)-SX)/60);C.copy(c1).lerp(c2,u);if(u>=1)C.lerp(c3,Math.min(1,(SP.getX(i)-SX-60)/200));sc.push(C.r,C.g,C.b)}
    sg.setAttribute('color',new T.Float32BufferAttribute(sc,3));
    const w=new T.Mesh(sg,new T.MeshStandardMaterial({vertexColors:true,roughness:.25,metalness:.1}));S.add(w);
    const foam=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75});
    for(let k=0;k<3;k++){const f=new T.Mesh(new T.PlaneGeometry(.35,LL),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));f.rotation.x=-Math.PI/2;S.add(f);anim.push(t=>{const u=(t*.25+k/3)%1;f.position.set(fX(SX+2.2+u*5),.04,0);f.material.opacity=(night?.4:.75)*(1-u)})}
    // قوارب شراعية تتهادى
    [[34,-20,0xff6b6b],[46,6,0xffd23f],[30,22,0x4fc3ff],[70,-70,0xffffff],[90,30,0xff9f43]].forEach(([x,z,c],k)=>{const B=new T.Group();B.position.set(x,0,z);S.add(B);
      add(new T.BoxGeometry(1.2,.5,3),M(0x8b5a2b),0,.25,0,B);add(new T.CylinderGeometry(.06,.06,3,6),M(0xeeeeee),0,1.8,0,B);
      const sl=add(new T.ConeGeometry(1,2.4,3),M(c,{side:T.DoubleSide}),0,1.9,.4,B);sl.scale.set(.1,1,1);if(x>60)B.scale.setScalar(1.6);
      anim.push(t=>{B.position.y=Math.sin(t*1.2+k)*.15;B.rotation.z=Math.sin(t*.9+k)*.06;B.position.z=z+Math.sin(t*.05+k)*6})});
    // نخيل على الشاطئ
    for(let z=-150;z<=80;z+=11)if(Math.abs(z+4.6)>3)palm(SX-2.2,z,null)}
  // (v12.4) ثلج يتساقط في أيام الشتاء (كانون الأول، كانون الثاني، شباط) — City3D.debugSnow للتجربة
  if(WIN){const N=2000,pos=new Float32Array(N*3),sp=new Float32Array(N),cv=document.createElement('canvas');cv.width=cv.height=32;
    const cx=cv.getContext('2d'),gr=cx.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,32,32);
    for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*110;pos[i*3+1]=Math.random()*40;pos[i*3+2]=(Math.random()-.5)*110-8;sp[i]=1.2+Math.random()*1.6}
    const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(pos,3));
    const pm=new T.PointsMaterial({size:.95,map:new T.CanvasTexture(cv),transparent:true,depthWrite:false,color:0xffffff});
    const flakes=new T.Points(sg,pm);flakes.frustumCulled=false;S.add(flakes);let last=0;
    anim.push(t=>{const dt=Math.min(.1,last?t-last:0);last=t;for(let i=0;i<N;i++){let y=pos[i*3+1]-sp[i]*dt;if(y<0)y+=40;pos[i*3+1]=y;pos[i*3]+=Math.sin(t*.8+i)*dt*.35}sg.attributes.position.needsUpdate=true});
    // طبقة ثلج خفيفة على العشب
    for(let i=0;i<30;i++){const a=i*2.1,r=6+(i*41%40),p=add(new T.CircleGeometry(1.5+i%4,18),M(0xf4f8ff,{transparent:true,opacity:.75}),Math.cos(a)*r,.008,Math.sin(a)*r-6);p.rotation.x=-Math.PI/2;p.castShadow=false}}
  // أشجار متفرقة على طول السهل
  [[-23,-36],[16.5,-41],[-16,-48],[12,-52],[-6,-62],[10,-72],[-14,-80],[6,-92],[-12,24.5],[16,27.5],[17,45]].forEach(([x,z])=>nearVil(x,z)||nearHs(x,z)||inAdmZ(x,z)||tree(x,z,null,1.3));
  for(let i=0;i<40;i++){const z=-110-i*8,x=(i%2?1:-1)*(6+(i*29%12));if(!nearVil(x,z)&&!nearHs(x,z))tree(x,z,null,1.2+(i%3)*.2)}
  // (v14.8) أشجار على جانبي الشارع جنوبًا أيضًا حتى يمتدّ المنظر
  for(let i=0;i<34;i++){const z=48+i*9,x=(i%2?1:-1)*(6+(i*23%11));if(!nearVil(x,z)&&!nearHs(x,z)&&Math.abs(z-NBZ)>4&&Math.abs(z-RVZ)>4)tree(x,z,null,1.2+(i%3)*.2)}
  // الطرق بلون دافئ وأرصفة بيضاء — الطريق الرئيسي طويل جدًا يغيب في الضباب
  // (v14.9) طلب الشيخ: الشارع أسود (إسفلت)، والخطوط بيضاء، والرصيف مخطّط أسود وأبيض
  const road=M(night?0x2a2c31:0x3b3e44,{roughness:.95}),curb=M(0xffffff),line=M(night?0xe8e8e8:0xffffff);
  // (v14.8) طلب الشيخ: شارع ممتد لا تُرى نهايته — يمتد ١٢٠٠ في كل اتجاه فيغيب في الضباب من الجهتين
  const RL=2400,RZ=0;
  const RDf=m=>{m.userData.rd=1;return m};const rd=RDf(add(new T.PlaneGeometry(2*R1,RL),road,0,.01,RZ));rd.rotation.x=-Math.PI/2;rd.castShadow=false;
  {const cg=new T.BoxGeometry(.2,.14,1),n=1400,o=new T.Object3D(),cB=new T.Color(0x1c1c1c),cW=new T.Color(night?0xcfcfcf:0xffffff);
    [-R1,R1].forEach(x=>{const im=RDf(new T.InstancedMesh(cg,M(0xffffff),n));for(let i=0;i<n;i++){const z=RZ-n/2+.5+i;o.position.set(x,.07,z);
      // (v30.7) حافّة الرصيف تنفتح عند مداخل السيارات: الشارعان الفرعيان ومواقف 🅿️
      const gap=Math.abs(Math.abs(z)-4.9)<1.3&&!(PALZ&&x<0&&z>0)||CPADS.some(p=>Math.sign(p[0])===Math.sign(x)&&Math.abs(z-p[1])<1.35);o.scale.setScalar(gap?.001:1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,i%2?cB:cW)}
      im.instanceColor.needsUpdate=true;im.receiveShadow=true;im.frustumCulled=false;S.add(im)})}
  [-4.6,4.6].forEach(z=>{const half=PALZ&&z>0,r=RDf(add(new T.PlaneGeometry(half?14+DX+R1:28+2*DX,2.4),road,half?(14+DX-R1)/2:0,.012,z+Math.sign(z)*.3));r.rotation.x=-Math.PI/2;
    // (v30.7) مدخل الشارع الفرعي يعبر الرصيف بإسفلت منخفض (الرصيف «منفتح» للسيارة) بدل أن تنزل من حافّته العالية
    [-1,1].forEach(k=>{if(half&&k<0)return;const d=RDf(add(new T.PlaneGeometry(S1-R1+.06,2.4),road,k*(R1+S1)/2,.018,z+Math.sign(z)*.3));d.rotation.x=-Math.PI/2})});
  // (v16.2) أربع حارات: خط متقطّع بين حارتي كل اتجاه، وخطّان متصلان في الوسط
  {const lg=new T.PlaneGeometry(.16,1.4);lg.rotateX(-Math.PI/2);const n=Math.floor(RL/3);[-R1/2,R1/2].forEach(x=>{const im=RDf(new T.InstancedMesh(lg,line,n)),o=new T.Object3D();
    for(let i=0;i<n;i++){o.position.set(x,.02,RZ+RL/2-1-i*3);o.updateMatrix();im.setMatrixAt(i,o.matrix)}S.add(im)});
    // (v42.6) الشيخ: «ماكو بالعالم خطوط مقطّعة بين ٤ سايدات… لازم جزرة (رصيف بالنص) مجسّمة، بيها فتحة للاستدارة وعلامة مرورية».
    // جزرة وسطية مرتفعة على طول الشارع (حافّتاها بلوكات أسود/أبيض مثل الرصيف)، تنفتح فقط عند التقاطعين وعند فتحات الاستدارة UTZ،
    // وعلى رأس الجزرة قبل كل فتحة (من جهة كل اتجاه) عمود بعلامة «↩️ يجوز الاستدارة». السيارات لا تعبرها إلا من الفتحات.
    {const BR=[[-MBR,-1.2],[1.2,MBR]].concat(UTZ.map(z=>[z-UTH,z+UTH])).sort((a,b)=>a[0]-b[0]);let z0=RZ-RL/2;const segs=[];BR.forEach(([a,b])=>{if(a>z0)segs.push([z0,a]);z0=Math.max(z0,b)});segs.push([z0,RZ+RL/2]);
      const mt=M(night?0x7c7a73:0xaeaaa0),mh=.17;segs.forEach(([a,b])=>{const m=RDf(add(new T.BoxGeometry(MW*2-.1,mh,b-a),mt,0,mh/2,(a+b)/2));m.castShadow=false});
      const cg=new T.BoxGeometry(.09,mh+.03,.98),cB=new T.Color(0x1c1c1c),cW=new T.Color(night?0xcfcfcf:0xffffff),o=new T.Object3D(),P=[];
      segs.forEach(([a,b])=>{const A=Math.max(a,-320),B=Math.min(b,320);for(let z=A+.5;z<=B-.49;z+=1)P.push(z)});
      [-MW,MW].forEach(x=>{const im=RDf(new T.InstancedMesh(cg,M(0xffffff),P.length));P.forEach((z,i)=>{o.position.set(x,(mh+.03)/2,z);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,i%2?cB:cW)});
        im.instanceColor.needsUpdate=true;im.frustumCulled=false;S.add(im)});
      const pm=M(0x4a4f5a),pg=new T.CylinderGeometry(.05,.06,1.9,6),uSG=new T.CircleGeometry(.48,28),uSB=new T.MeshLambertMaterial({color:0x9aa0a8});UTZ.forEach(z=>[1,-1].forEach(d=>{const zz=z-d*(UTH+.35);const p=RDf(new T.Mesh(pg,pm));p.position.set(0,.95+mh,zz);S.add(p);
        const sf=RDf(new T.Mesh(uSG,uSM()));sf.position.set(0,1.95+mh,zz-d*.04);sf.rotation.y=d>0?Math.PI:0;S.add(sf);
        const sb=RDf(new T.Mesh(uSG,uSB));sb.position.set(0,1.95+mh,zz+d*.01);sb.rotation.y=d>0?0:Math.PI;S.add(sb)}))}}
  // زهور ملوّنة كثيرة على العشب
  {const fl=[0xff5c8a,0xffd23f,0xb07cff,0xff8c42,0xffffff,0x4fc3ff,0xff4f4f],FL=[];let n=0,k=0;
    const bad=(x,z)=>x<-2.6&&x>XLc-.4&&z>-HZ-.35&&z<HZNc+.35||Math.abs(x)<2.8||x<-2.4&&x>-11.2&&z<-14.8&&z>-25||Math.abs(Math.abs(z)-4.9)<1.6&&Math.abs(x)<19||Object.values(SPOT).some(([a,b])=>Math.hypot(x-a,z-b)<3.9)||x>17||NOFL(x,z)||Math.abs(x-FARM[0])<3.6&&Math.abs(z-FARM[1])<3.8;
    const SN=season();if(SN==='sp'||SN==='su')while(n<240&&k<4000){k++;const a=Math.random()*Math.PI*2,r=3+Math.random()*31,x=Math.cos(a)*r,z=Math.sin(a)*r;if(bad(x,z))continue;FL.push([x,z,fl[n%fl.length],1+Math.random()*.5]);n++}
    flowers(T,S,FL);
    // خصل عشب بارزة متفرّقة على السهل (رسمة واحدة)
    const TF=[];k=0;if(season()==='sp')while(TF.length<(liteOn()?700:1500)&&k<9000){k++;const a=Math.random()*Math.PI*2,r=3+Math.random()*44,x=Math.cos(a)*r,z=Math.sin(a)*r;if(bad(x,z)||Math.hypot(x-PWR[0],z-PWR[1])<9||Math.hypot(x-PKC[0],z-PKC[1])<9.5||Math.hypot(x-HSP[0],z-HSP[1])<6||Math.hypot(x-FLK[0],z-FLK[1])<6||x<-3&&x>-21&&z>32&&z<41||Math.abs(z-NBZ)<3&&Math.abs(Math.abs(x)-7)<3)continue;TF.push([x,z,.7+Math.random()*.7])}
    tufts(T,S,TF,night)}
  // شجيرات صغيرة على أطراف الطرق
  // (v35.0) الشيخ: «شجيرة بزاوية جدار القصر» → مع القصر: شجيرة الزاوية تُزاح شمالًا خارج السور، وما يقع داخل أرض القصر لا يُرسم
  const bush=M(0x4cc35e);[[-3,PALZ?11.45:10.5],[3,-10.5],[-3,-9.4],[3,11.5],[-12,7.2],[12,-7.2],[-7,7.2],[7,-7.2],[7,7.2],[-7,-7.2]].forEach(([x,z])=>{if(x<XF+.8&&x>XLc-.8&&z>-HZ-.8&&z<HZNc+.8||Object.values(SPOT).some(([a,b])=>Math.abs(x-a)<3.7&&Math.abs(z-b)<3.7))return;/* (v48.5) لا شجيرة وسط قطعة أرض أو بناية */const b=add(new T.SphereGeometry(.55,12,8),bush,x,.35,z);b.scale.set(1.3,.8,1)});
  if(!night){
    // غيوم تتحرك
    // (v13.8) غيوم أكثر واقعية: كتل منتفخة كثيرة بأحجام مختلفة وقاعدة أغمق قليلًا؛ يوم المطر غيوم رمادية أكثر وأكبر
    // (v14.0) طلب الشيخ: غيوم بيضاء جميلة. كتل ناعمة مستديرة (قاعدة عريضة مسطّحة وقمّة منتفخة) بمادة تكاد تضيء بنفسها فلا يظهر عليها رمادي الظل.
    // عددها من طقس المدينة الحقيقي: صافٍ ٤، عادي ٨، غائم ١٣؛ ويوم المطر رمادية أكبر.
    // (v16.0) طلب الشيخ: غيوم أقرب للواقع. بدل الكرات صارت غيومًا ركامية ناعمة مرسومة (قمّة بيضاء مضيئة، قاعدة مسطّحة رمادية قليلًا،
    // حواف ضبابية)، كل غيمة من ٣–٥ طبقات متداخلة تتحرّك ببطء عالية في السماء؛ يوم المطر رمادية داكنة وأكثر، وفي الليل خافتة زرقاء
    const CLV=cloudLv(),CN=Math.round((RN?16:CLV===2?16:CLV===0?5:10)*(liteOn()?.5:1));
    const ctex=(seed,dark)=>{const W=256,H=160,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let sd=seed*9301+49297;const r=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
      const blobs=[];for(let k=0;k<22;k++){const u=r(),cx=W*(.15+.7*u),top=1-Math.abs(u-.5)*1.6,rad=18+r()*26+top*20,cy=H*.66-r()*top*H*.32;blobs.push([cx,cy,rad])}
      for(let k=0;k<10;k++)blobs.push([W*(.12+.76*r()),H*.68+r()*6,14+r()*14]);
      blobs.forEach(([cx,cy,rad])=>{const g=x.createRadialGradient(cx,cy-rad*.25,rad*.1,cx,cy,rad);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.92)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,rad,0,7);x.fill()});
      // تظليل: القاعدة أغمق (رمادي مزرق) والقمّة بيضاء
      x.globalCompositeOperation='source-atop';const sh=x.createLinearGradient(0,H*.25,0,H*.82);
      sh.addColorStop(0,'rgba(255,255,255,0)');sh.addColorStop(.6,dark?'rgba(90,98,112,.55)':'rgba(170,184,204,.35)');sh.addColorStop(1,dark?'rgba(70,76,88,.8)':'rgba(140,155,180,.55)');x.fillStyle=sh;x.fillRect(0,0,W,H);
      // قاعدة مسطّحة: نمحو ما تحت خط القاعدة بنعومة
      x.globalCompositeOperation='destination-out';const cut=x.createLinearGradient(0,H*.72,0,H*.84);cut.addColorStop(0,'rgba(0,0,0,0)');cut.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=cut;x.fillRect(0,H*.72,W,H*.28);
      const t=new T.CanvasTexture(c);return t};
    const TX=[0,1,2,3].map(k=>ctex(k+1,RN)),tint=night?0x6d7896:RN?0xc3c9d2:0xffffff,op=night?.55:RN?.95:.97;
    for(let i=0;i<CN;i++){const c=new T.Group(),rs=k=>{const x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)},n=3+(i%3),W0=(RN?46:30)+rs(1)*22;
      for(let j=0;j<n;j++){const m=new T.SpriteMaterial({map:TX[(i+j)%4],color:tint,transparent:true,opacity:op*(j?.85:1),depthWrite:false,fog:false}),sp=new T.Sprite(m),w=W0*(j?.55+rs(j+5)*.35:1);
        sp.scale.set(w,w*.625,1);sp.position.set(j?(rs(j+10)-.5)*W0*.7:0,j?(rs(j+20)-.3)*W0*.12:0,j?(rs(j+30)-.5)*8:0);c.add(sp)}
      const ca=i/CN*Math.PI*2+rs(40),cr=70+rs(41)*90,cy=(RN?30:38)+rs(42)*14,spd=.004+rs(43)*.003;S.add(c);
      anim.push(t=>{const a=ca+t*spd;c.position.set(Math.cos(a)*cr,cy,Math.sin(a)*cr)})}
    // طيور تحلّق
    const bm=M(0x445566);for(let i=0;i<4;i++){const b=new T.Group();const w1=add(new T.BoxGeometry(.7,.05,.25),bm,-.35,0,0,b),w2=add(new T.BoxGeometry(.7,.05,.25),bm,.35,0,0,b);
      S.add(b);const r=14+i*4,sp=.25+i*.05,ph=i*1.7;anim.push(t=>{const a=t*sp+ph;b.position.set(Math.cos(a)*r,10+i,Math.sin(a)*r);b.rotation.y=-a;const f=Math.sin(t*8+i)*.5;w1.rotation.z=f;w2.rotation.z=-f})}
    // فراشات ملوّنة
    // (v13.8) في الربيع (آذار–أيار) فراشات أكثر، وفي المطر تختبئ
    const SPR=[2,3,4].includes(new Date().getMonth());
    (RN?[]:SPR?[0xff6fb5,0xffd23f,0x8f6bff,0x4fc3ff,0xff8c42,0x6fe38a,0xff6fb5,0xffd23f,0x8f6bff,0x4fc3ff,0xff8c42,0x6fe38a]:[0xff6fb5,0xffd23f,0x8f6bff,0x4fc3ff,0xff8c42,0x6fe38a]).forEach((c,i)=>{const b=new T.Group(),wm=new T.MeshStandardMaterial({color:c,side:T.DoubleSide});
      const w1=new T.Mesh(new T.CircleGeometry(.22,8),wm),w2=new T.Mesh(new T.CircleGeometry(.22,8),wm);w1.position.x=-.2;w2.position.x=.2;b.add(w1,w2);S.add(b);
      const cx=[-9,9,-9,9,-12,12][i%6]+(i>5?3:0),cz=[-2,-2,4,3,-12,12][i%6]+(i>5?-6:0);anim.push(t=>{const a=t*.7+i;b.position.set(fX(cx+Math.cos(a)*2.2),1.2+Math.sin(t*2+i)*.4,cz+Math.sin(a*1.3)*2.2);b.rotation.y=-a;const f=Math.sin(t*14+i)*1.1;w1.rotation.y=f;w2.rotation.y=-f})})}
  else{
    // يراعات مضيئة بالليل
    const ff=new T.MeshBasicMaterial({color:0xfff27a});for(let i=0;i<40;i++){const f=new T.Mesh(new T.SphereGeometry(.08,6,4),ff);const a=Math.random()*6.28,r=4+Math.random()*26,y0=.6+Math.random()*1.8;
      f.position.set(Math.cos(a)*r,y0,Math.sin(a)*r);S.add(f);const ph=Math.random()*6;anim.push(t=>{f.position.y=y0+Math.sin(t*1.5+ph)*.3;f.visible=Math.sin(t*2.2+ph)>-.4})}
    // قمر
    // (v14.5) 🌙 القمر حسب الشهر الهجري: هلال في أوله، بدر في منتصفه، ثم يصغر. المسه لتعرف الشهر
    const hj=hijri();if(hj&&hj.d>=2&&hj.d<=28){const mc=document.createElement('canvas');mc.width=mc.height=128;const cx=mc.getContext('2d'),im=cx.createImageData(128,128),pp=Math.min(.985,(hj.d-.5)/29.5);
      for(let j=0;j<128;j++)for(let i=0;i<128;i++){const X=(i-64)/58,Y=(j-64)/58,r2=X*X+Y*Y;if(r2>1)continue;const o=(j*128+i)*4,sy=Math.sqrt(1-Y*Y),e=Math.min(1,(1-Math.sqrt(r2))*25);
        const lit=pp<=.5?X>Math.cos(2*Math.PI*pp)*sy:-X>Math.cos(2*Math.PI*(1-pp))*sy;if(lit){im.data[o]=255;im.data[o+1]=244;im.data[o+2]=196;im.data[o+3]=255*e}else{im.data[o]=70;im.data[o+1]=82;im.data[o+2]=120;im.data[o+3]=55*e}}
      cx.putImageData(im,0,0);const ms=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(mc),fog:false,transparent:true,depthWrite:false}));ms.scale.set(34,34,1);ms.position.set(-150,135,-260);ms.userData.act='moon';S.add(ms)}}
  // مصابيح الشوارع: بالليل تضيء وتنير الطريق حولها
  const pole=M(0x4a4f5a),bulb=M(night?0xfff1b0:0xf1efe6,night?{emissive:0xffd860,emissiveIntensity:1.6}:{});
  const pool=new T.MeshBasicMaterial({color:0xffd870,transparent:true,opacity:.28,depthWrite:false});
  const LAMPS=[[-2.8,-15.4],[2.82,-13],[-2.8,-7.5],[2.82,-7.5],[-2.8,-1.8],[2.82,-1.8],[-2.8,7.5],[2.82,7.5],[-2.8,13],[2.82,13],[-10,6.75],[10,6.75],[-10,-6.75],[10,-6.75]]; // (v30.7) أعمدة الشارعين الفرعيين ومدخل موقف المدرسة أُبعدت عن طريق السيارة
  // (v13.5) رصيف حجري على جانبي الطريق الرئيسي داخل المدينة (الطفل يمشي على الأيسر)، وممرّات مشاة مخطّطة عند التقاطعين
  {const sw=M(night?0x9a958c:0xd8d3c8);[-1,1].forEach(k=>{const r=RDf(add(new T.PlaneGeometry(S1-R1,140),sw,k*(R1+S1)/2,.015,-2));r.rotation.x=-Math.PI/2;r.castShadow=false});
    const zb=M(0xffffff);[-4.6,4.6].forEach(z=>{for(let x=-R1+.45;x<=R1-.44;x+=.55){const s=RDf(add(new T.PlaneGeometry(.3,1.3),zb,x,.022,z));s.rotation.x=-Math.PI/2;s.castShadow=false}})
    // (v13.9) إشارة «🚸 عبور المشاة» على جانبي كل ممرّ
    const sp=M(0x4a4f5a);[-4.6,4.6].forEach(z=>[-1,1].forEach(k=>{const x=k*2.95,zz=z+k*(z*k>0?1.85:1.6);add(new T.CylinderGeometry(.04,.05,2,6),sp,x,1,zz);
      const s=textSprite(T,'🚸 عبور','rgba(30,90,200,.95)','#ffffff');s.scale.set(1.5,.33,1);s.position.set(x,2.15,zz);S.add(s)}))}
  LAMPS.forEach(([x,z])=>{const s=x<0?1:-1,LG=new T.Group();LG.position.set(x,0,z);S.add(LG);add(new T.CylinderGeometry(.07,.1,3.2,8),pole,0,1.6,0,LG);add(new T.BoxGeometry(.9,.07,.07),pole,s*.43,3.18,0,LG);
    const b=add(new T.SphereGeometry(.19,12,8),bulb,s*.85,3.06,0,LG);b.castShadow=false;
    if(night){const p=new T.Mesh(new T.CircleGeometry(2.3,24),pool);p.rotation.x=-Math.PI/2;p.position.set(s*.85,.03,0);LG.add(p)}});
  if(night)[[0,-10],[0,-1.8],[0,7.5],[-9,0],[9,0]].forEach(([x,z])=>{const l=new T.PointLight(0xffd27a,1.1,15,1.6);l.position.set(x,2.8,z);S.add(l)});
  const marks=[];const mark=(G,e,col,y,x,sc)=>{const s=markSprite(T,e,col,sc);s.position.set(x||0,y,0);s.userData.y=y;G.add(s);marks.push(s)};

  // ---- البنايات ----
  function plot(G){box(4.6,.1,4.6,M(0xc9a774),0,.05,0,G);const fm=M(0xa0703c);
    for(let i=-2.3;i<=2.31;i+=.575){box(.1,.7,.1,fm,i,.35,2.3,G);box(.1,.7,.1,fm,i,.35,-2.3,G);box(.1,.7,.1,fm,2.3,.35,i,G);box(.1,.7,.1,fm,-2.3,.35,i,G)}
    [2.3,-2.3].forEach(z=>box(4.6,.08,.08,fm,0,.55,z,G));[2.3,-2.3].forEach(x=>box(.08,.08,4.6,fm,x,.55,0,G));return 1.4}
  function scaffold(G){const m=add(new T.BoxGeometry(3.2,2.2,3.2),M(0xe9dcc3,{transparent:true,opacity:.75}),0,1.1,0,G);m.castShadow=false;
    const w=M(0xb07a3a);[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(([x,z])=>box(.12,3,.12,w,x,1.5,z,G));
    [1,2].forEach(y=>{box(3.5,.1,.1,w,0,y,1.7,G);box(3.5,.1,.1,w,0,y,-1.7,G);box(.1,.1,3.5,w,1.7,y,0,G);box(.1,.1,3.5,w,-1.7,y,0,G)});
    box(.15,4,.15,M(0xf0b429),2.2,2,-1.2,G);box(2.4,.15,.15,M(0xf0b429),1.2,4,-1.2,G);return 4.3}
  const DRAW={
    m(G,l){const dome=M(l>=3?0xffc53a:0x3aa39a,l>=3?{metalness:.6,roughness:.3}:{});
      const s=l===1?1:l===2?1.25:1.5,bw=3*s,bh=1.8*s;
      box(bw,bh,bw,stone,0,bh/2,0,G);
      const BIG=ADC&&l>=3; // (v39.3) جامع مدينة المدير: قبّتان (كبيرة على رقبة بنوافذ + صغيرة فوق المدخل) ومنارتان أعلى بشرفتين
      if(BIG){const dz=-bw*.12,R=bw*.34;add(new T.CylinderGeometry(R*1.02,R*1.06,.55,24),stone,0,bh+.27,dz,G);add(new T.CylinderGeometry(R*1.08,R*1.08,.1,24),dome,0,bh+.56,dz,G);
        for(let k=0;k<12;k++){const a=k/12*Math.PI*2,w=add(new T.BoxGeometry(.07,.3,.22),winM,Math.cos(a)*R*1.03,bh+.28,dz+Math.sin(a)*R*1.03,G);w.rotation.y=-a}
        add(new T.SphereGeometry(R,24,16,0,Math.PI*2,0,Math.PI/2),dome,0,bh+.55,dz,G);add(new T.ConeGeometry(.09,.6,8),M(0xffd34d),0,bh+.55+R+.3,dz,G);
        const r2=bw*.17,z2=bw*.3;add(new T.CylinderGeometry(r2*1.05,r2*1.1,.3,18),stone,0,bh+.15,z2,G);add(new T.SphereGeometry(r2,18,12,0,Math.PI*2,0,Math.PI/2),dome,0,bh+.3,z2,G);add(new T.ConeGeometry(.06,.35,8),M(0xffd34d),0,bh+.3+r2+.17,z2,G)}
      else{add(new T.SphereGeometry(bw*.38,24,16,0,Math.PI*2,0,Math.PI/2),dome,0,bh,0,G);
      add(new T.ConeGeometry(.08,.5,8),M(0xffd34d),0,bh+bw*.38+.25,0,G)}
      box(.9,1.3,.06,M(0x2f7d5a),0,.65,bw/2+.04,G);
      for(let k=-1;k<=1;k+=2)box(.5,.7,.06,winM,k*bw*.3,bh*.6,bw/2+.03,G);
      let top=bh+bw*.38+.6+(BIG?.55:0);
      (l===2?[1]:l===3?[1,-1]:[]).forEach(k=>{const x=k*(bw/2-.35),z=bw/2-.35,mh=bh*(BIG?2.8:2.2);if(BIG)add(new T.CylinderGeometry(.5,.5,.16,16),stone,x,mh*.55,z,G); // (v16.3) المآذن على زوايا الجامع نفسه (كانت إحداها على الرصيف)
        add(new T.CylinderGeometry(.32,.4,mh,16),stone,x,mh/2,z,G);
        add(new T.CylinderGeometry(.5,.5,.18,16),stone,x,mh*.82,z,G);
        add(new T.ConeGeometry(.36,.9,16),dome,x,mh+.45,z,G)});
      return top},
    k(G,l){if(l===1){box(3,1.6,2.6,M(0xf7e9d4),0,.8,0,G);prism(3.4,1.1,2.9,M(0xc0563b),0,1.6,0,G);
        box(.7,1,.06,wood,0,.5,1.33,G);box(.6,.5,.06,winM,-.95,.95,1.33,G);box(.6,.5,.06,winM,.95,.95,1.33,G);return 2.7}
      const s=l===3?1.2:1,w=4*s,h=2.2*s,d=3*s,wall=M(0xf3efe6),col=M(0xffffff);
      box(w,h,d,wall,0,h/2,0,G);
      for(let i=0;i<5;i++)add(new T.CylinderGeometry(.14,.16,h,10),col,-w/2+.35+i*(w-.7)/4,h/2,d/2+.45,G);
      box(w+.3,.25,d+1.1,M(0xd9cfb8),0,h+.12,.25,G);prism(w+.3,.9*s,d+1.1,M(0xd9cfb8),0,h+.25,.25,G);
      box(.8,1.2,.06,M(0x7a5230),0,.6,d/2+.03,G);[-1,1].forEach(k=>box(.55,.8,.06,winM,k*w*.3,h*.55,d/2+.03,G));
      if(l===3){add(new T.SphereGeometry(1.1,20,12,0,Math.PI*2,0,Math.PI/2),M(0x9fd3f0,{transparent:true,opacity:.65,roughness:.1,metalness:.3}),0,h+.25,-.4,G);return h+1.6}
      return h+1.3},
    q(G,l){if(l===1){add(new T.CylinderGeometry(1.7,1.7,.06,24),M(0x2fa36b),0,.03,0,G);
        [[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]].forEach(([x,z])=>add(new T.CylinderGeometry(.06,.06,1.6,6),wood,x,.8,z,G));
        const c=add(new T.ConeGeometry(2,1,4),M(0xf0d98a),0,2.1,0,G);c.rotation.y=Math.PI/4;
        box(.5,.35,.35,wood,0,.2,0,G);prism(.6,.25,.4,M(0xfff3d0),0,.38,0,G);return 3}
      const s=l===3?1.2:1,w=4*s,h=2*s,d=3*s;
      box(w,h,d,M(0xe9f5ec),0,h/2,0,G);box(w+.2,.35,d+.2,green,0,h+.17,0,G);
      box(1.1,1.4,.08,green,0,.7,d/2+.04,G);box(.75,1.2,.1,wood,0,.6,d/2+.06,G);
      [-1,1].forEach(k=>box(.7,.6,.06,winM,k*w*.3,h*.6,d/2+.03,G));
      if(l===3){palm(-w/2+.2,d/2+1,G);palm(w/2-.2,d/2+1,G);box(w*.6,h*.6,d*.7,M(0xe9f5ec),0,h+.35+h*.3,0,G);box(w*.6+.2,.25,d*.7+.2,green,0,h+.35+h*.6+.12,0,G);return h*1.65+1.2}
      return h+1.3},
    s(G,l){if(l===1){add(new T.CylinderGeometry(1.2,1.3,.2,20),M(0xa98a5e),0,.1,0,G);
        const pts=[[0,0],[.35,0],[.55,.3],[.6,.65],[.45,1],[.25,1.15],[.28,1.35],[0,1.35]].map(([a,b])=>new T.Vector2(a,b));
        add(new T.LatheGeometry(pts,20),M(0xc9874a),0,.2,0,G);add(new T.CylinderGeometry(.12,.1,.22,10),M(0xffffff),.75,.31,.2,G);return 2.1}
      const deco=l===3,wall=M(deco?0xeaf4fb:0xe2d6c0);
      box(3,2.4,1.6,wall,0,1.2,0,G);box(1.5,1.7,.1,M(deco?0x1d5f9a:0x8f7650),0,1.15,.81,G);
      box(.12,.3,.25,M(0xc0c7cc),0,1.5,.9,G);const st=box(.06,.7,.06,water,0,1.05,.95,G);st.castShadow=false;
      box(2.4,.45,.8,M(deco?0x5fb0e6:0xa98a5e),0,.22,1.3,G);const wt=add(new T.PlaneGeometry(2.2,.6),water,0,.46,1.3,G);wt.rotation.x=-Math.PI/2;
      if(deco)for(let i=0;i<6;i++)box(.5,.3,.08,M(i%2?0x2f7fc0:0x5fb0e6),-1.25+i*.5,2.25,.82,G);
      return 3.2},
    h(G,l){add(new T.CylinderGeometry(3,3,.08,32),M(night?0x3a8a3a:0x8fdc72),0,.04,0,G);tree(-1.6,-1.1,G);tree(1.6,-1.1,G);
      if(l>=2){tree(0,-1.9,G,1.2);box(1.4,.1,.45,wood,0,.45,.6,G);box(1.4,.4,.08,wood,0,.7,.4,G);[-.6,.6].forEach(x=>box(.08,.4,.4,wood,x,.2,.6,G));
        const fc=[0xff6b8a,0xffd23f,0xb07cff,0xff9f43,0xffffff];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;add(new T.SphereGeometry(.14,8,6),M(fc[i%5]),Math.cos(a)*2.6,.15,Math.sin(a)*2.6,G)}}
      if(l>=3){add(new T.CylinderGeometry(.9,1,.35,24),stone,-1.2,.2,1.5,G);const w=add(new T.CylinderGeometry(.8,.8,.04,24),water,-1.2,.37,1.5,G);w.castShadow=false;
        add(new T.CylinderGeometry(.1,.14,.8,10),stone,-1.2,.6,1.5,G);add(new T.SphereGeometry(.28,12,8),water,-1.2,1.05,1.5,G);
        const rm=M(0xc0563b);[1.4,2.6].forEach(x=>{const a=box(.08,1.8,.08,rm,x,.9,1.3,G),b=box(.08,1.8,.08,rm,x,.9,1.9,G);a.rotation.x=.18;b.rotation.x=-.18});
        box(1.3,.08,.08,rm,2,1.75,1.6,G);box(.5,.06,.25,wood,2,.5,1.6,G);[1.85,2.15].forEach(x=>box(.02,1.2,.02,M(0x666666),x,1.1,1.6,G))}
      return l>=2?3.6:3}};
  // (v11.9) 🎒 مدرستي كبيرة (هكذا يراها الطفل): طابقان، ساعة كبيرة، برج جرس، علم، وساحة مسوّرة أمامها (الساحة خارج المجموعة لأنها أمام البناية)
  function school(G){const wall=M(0xffd166),wall2=M(0xffe39a),roofM=M(0xff6b6b),blue=M(0x4f8fe0),white=M(0xffffff),dk=M(0x222222);
    const W=7.4,H=4.4,D=4.6;box(W,H,D,wall,0,H/2,0,G);box(W+.1,.25,D+.1,white,0,H/2,0,G);box(W+.3,.3,D+.3,white,0,H+.15,0,G);
    prism(W+.6,1.8,D+.6,roofM,0,H+.3,0,G);
    // (v15.0) طلب الشيخ: مدرسة أكثر واقعية — قاعدة حجرية، نوافذ بإطارات بيضاء على كل الجهات، أعمدة عند المدخل، مكيّفات، وحزام أخضر
    box(W+.16,.32,D+.16,M(night?0x8a8070:0xb7a990),0,.16,0,G);box(W+.04,.14,D+.04,M(0x1fa463),0,H-.35,0,G);
    for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=-W/2+.75+i*(W-1.5)/5;[1,-1].forEach(sd=>{if(sd>0&&r===0&&Math.abs(x)<1)return;const zz=sd*(D/2+.03);
        box(.84,.99,.05,white,x,1.05+r*2.2,zz,G);box(.7,.85,.06,winM,x,1.05+r*2.2,zz+sd*.01,G);box(.03,.85,.07,white,x,1.05+r*2.2,zz+sd*.015,G);box(.9,.08,.14,white,x,.56+r*2.2,zz+sd*.05,G)})}
    for(let r=0;r<2;r++)[-1,0,1].forEach(k=>[1,-1].forEach(sd=>{const z=k*1.3,xx=sd*(W/2+.03);box(.05,.99,.84,white,xx,1.05+r*2.2,z,G);box(.06,.85,.7,winM,xx+sd*.01,1.05+r*2.2,z,G)}));
    [-.95,.95].forEach(x=>add(new T.CylinderGeometry(.11,.13,2.0,12),white,x,1.0,D/2+.52,G));
    [[-W/2-.18,2.9],[-W/2-.18,.9]].forEach(([x,y])=>{box(.32,.38,.75,white,x,y,-.6,G);box(.03,.26,.55,M(0x9aa3ab),x-.17,y,-.6,G)});
    box(1.7,2,.1,blue,0,1,D/2+.05,G);box(.05,2,.12,white,0,1,D/2+.08,G);box(2.2,.35,.6,white,0,2.15,D/2+.3,G);
    const ck=add(new T.CylinderGeometry(.6,.6,.12,24),white,0,H+.9,D/2+.32,G);ck.rotation.x=Math.PI/2;
    const rim=add(new T.TorusGeometry(.6,.06,8,24),blue,0,H+.9,D/2+.38,G);
    box(.06,.4,.05,dk,0,H+1.05,D/2+.4,G);box(.3,.06,.05,dk,.12,H+.9,D/2+.4,G);
    box(1.4,1.4,1.4,wall2,0,H+2.2,-.6,G);const bt=add(new T.ConeGeometry(1.15,1.1,4),roofM,0,H+3.45,-.6,G);bt.rotation.y=Math.PI/4;
    add(new T.SphereGeometry(.32,12,10),M(0xffc53a,{metalness:.5,roughness:.3}),0,H+2.15,.12,G);
    add(new T.CylinderGeometry(.07,.07,6,8),M(0xdddddd),W/2+.8,3,D/2+.6,G);
    // (v17.1) علم دولة الطفل (Flag من alqab.js) يرفرف على سارية المدرسة
    {const fe=V?(V.flg||'🇮🇶'):(window.Flag?Flag.get():'🇮🇶'),fg=new T.PlaneGeometry(1.5,.95,10,1),fm=new T.MeshStandardMaterial({map:flagTex(fe),side:T.DoubleSide,roughness:.7});
      if(night)fm.emissive=new T.Color(0x333333);const F=new T.Mesh(fg,fm);F.position.set(W/2+1.57,5.35,D/2+.6);G.add(F);const pa=fg.attributes.position,bx=[];for(let i=0;i<pa.count;i++)bx.push(pa.getX(i));
      anim.push(t=>{for(let i=0;i<pa.count;i++){const u=(bx[i]+.75)/1.5;pa.setZ(i,Math.sin(t*2.2-u*4)*.09*u)}pa.needsUpdate=true})}
    // الساحة أمام المدرسة: أرضية ملوّنة، سياج، بوابة نحو الطريق، زحليقة وأرجوحة
    const yz=D/2,yd=4.4;const yard=add(new T.PlaneGeometry(W+.6,yd),M(0xf3e2b3),0,.02,yz+yd/2,G);yard.rotation.x=-Math.PI/2;yard.castShadow=false;
    const c=add(new T.CircleGeometry(.9,24),M(0xff9f43),-1.6,.03,yz+2.2,G);c.rotation.x=-Math.PI/2;c.castShadow=false;
    const fc=[0xff6b6b,0xffd23f,0x4fc3ff,0x7be37b];let k=0;
    for(let x=-W/2-.3;x<=W/2+.31;x+=.55)box(.12,.6,.12,M(fc[k++%4]),x,.3,yz+yd,G);box(W+.6,.07,.07,white,0,.55,yz+yd,G);
    for(let z=yz;z<=yz+yd;z+=.55){if(z>yz+1.2&&z<yz+3)continue;box(.12,.6,.12,M(fc[k++%4]),W/2+.3,.3,z,G);box(.12,.6,.12,M(fc[k++%4]),-W/2-.3,.3,z,G)}
    const sl=box(.55,.07,2.2,M(0xff9f43),-2.6,.7,yz+2.3,G);sl.rotation.x=-.5;box(.1,1.4,.1,blue,-2.85,.7,yz+1.25,G);box(.1,1.4,.1,blue,-2.35,.7,yz+1.25,G);
    const rm=M(0xc0563b);[1.6,2.8].forEach(x=>{const a=box(.08,1.8,.08,rm,x,.9,yz+2.1,G),b=box(.08,1.8,.08,rm,x,.9,yz+2.7,G);a.rotation.x=.18;b.rotation.x=-.18});
    box(1.3,.08,.08,rm,2.2,1.75,yz+2.4,G);box(.5,.06,.25,wood,2.2,.5,yz+2.4,G);
    return H+3.6}
  // (v36.7) طلب الشيخ (صورة بيت الحكايات): بيت الطفل يبدأ بيتًا صغيرًا ملوّنًا — باب قوس قزح، برج مدوّر بقبّعة مخروطية
  // (وردية للبنت، زرقاء للولد؛ القبّة الذهبية للجامع والقصر فقط)، سقف قرميد وردي برتقالي، شبابيك بصناديق ورد، ورد متسلّق، قاعدة حجر.
  // ويكبر مع الطوابق: ٢ شرفة بورد · ٣ برج ثانٍ ونافورة صغيرة · ٤ ممرّ حجر وفوانيس · ٥ برج ثالث. الواجهة نحو الشارع (+x)، الباب عند z=.8.
  function home(G){const n=Math.max(1,Math.min(5,(V?V.f:bFl())|0||1)),fh=1.42,P0=.32,girl=V?V.sx==='g':!boy(),MC={},m=(c,o)=>{const k=c+(o?JSON.stringify(o):'');return MC[k]||(MC[k]=M(c,o))};
    const WALL=m(girl?0xffc8e0:0xb4e4fa),WING=m(0xfbe49a),TWR=m(0xf8c9b0),WOOD=m(0xd9955a),DOOR=m(0xb8773e),CONE=m(girl?(night?0xb0507a:0xf27aa8):(night?0x2f5f9e:0x4a8fe6),{roughness:.5}),
      GLD=m(0xf2c230,{metalness:.6,roughness:.3,emissive:0x5a3c00,emissiveIntensity:.3}),TL=[m(0xf28a7c),m(0xf6a0aa),m(0xf5a866)],ST=[m(night?0x8a8070:0xc9bca4),m(night?0x7a7468:0xa9a196)],
      LF=m(0x5fae3e),LF2=m(0x7cc84f),FLW=[m(0xff7aa8),m(0xfff2f6),m(0xffd23f),m(0xc79bf2),m(0xff6b6b)],FR=[m(0xf6a0c8),m(0x9fb6f2),m(0xffd27a),m(0xf28a7c)];
    const grp=(x,y,z,ry,p)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(p||G).add(g);return g};
    // نافذة (في إحداثيات محلية تواجه +z): مدوّرة أو مقوّسة، بإطار ملوّن وصليب خشبي وصندوق ورد
    const win=(x,y,z,ry,fc,round,fb)=>{const g=grp(x,y,z,ry),F=FR[fc%4];
      if(round){add(new T.TorusGeometry(.28,.07,8,20),F,0,0,.03,g);add(new T.CircleGeometry(.28,20),winM,0,0,.02,g)}
      else{add(new T.CircleGeometry(.24,16,0,Math.PI),winM,0,.18,.02,g);box(.48,.36,.03,winM,0,0,.02,g);const a=add(new T.TorusGeometry(.24,.06,6,14,Math.PI),F,0,.18,.03,g);
        box(.08,.42,.08,F,-.27,0,.03,g);box(.08,.42,.08,F,.27,0,.03,g);box(.62,.08,.08,F,0,-.22,.03,g)}
      box(.04,round?.56:.7,.04,WOOD,0,round?0:.06,.05,g);box(round?.56:.48,.04,.04,WOOD,0,round?0:.08,.05,g);
      if(fb!==0){box(.66,.14,.2,WOOD,0,-.36,.12,g);for(let i=0;i<5;i++){add(new T.SphereGeometry(.07,6,5),i%2?LF:LF2,-.24+i*.12,-.26,.12,g);add(new T.SphereGeometry(.055,6,5),FLW[(i+fc)%5],-.24+i*.12,-.2,.16,g)}}};
    // سقف جملوني بقرميد على صفوف ملوّنة: الحافّة على طول x، يميل نحو ±z
    const roof=(x0,x1,zc,W,y,RH,GM,p)=>{const L=x1-x0+.5,xc=(x0+x1)/2,a=Math.atan2(RH,W/2),s=Math.hypot(W/2,RH)+.28;
      [-1,1].forEach(k=>{const g=grp(xc,y+RH/2,zc+k*W/4,0,p);g.rotation.x=k*a;box(L,.1,s,WOOD,0,0,0,g);
        const rows=Math.round(s/.27);for(let r=0;r<rows;r++){const tz=k*(-s/2+.14+r*.27),tm=TL[r%3];for(let c=0;c<Math.round(L/.34);c++){const t=box(.32,.07,.3,tm,-L/2+.17+c*.34+(r%2)*.08,.08,tz,g);t.rotation.x=k*.16}}});
      const sh=new T.Shape();sh.moveTo(-W/2,0);sh.lineTo(W/2,0);sh.lineTo(0,RH);sh.lineTo(-W/2,0);
      [x1+.02,x0-.07].forEach(xx=>{const tr=add(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false}),GM,xx,y,zc,p||G);tr.rotation.y=Math.PI/2});
      const rb=add(new T.CylinderGeometry(.09,.09,L+.1,8),WOOD,xc,y+RH+.06,zc,p||G);rb.rotation.z=Math.PI/2;
      [-1,1].forEach(k=>{const b=box(.16,.14,s+.05,WOOD,x1+.26,y+RH/2+.05,zc+k*W/4,p||G);b.rotation.x=k*a})};
    // برج مدوّر بقبّعة مخروطية وكرة ذهبية
    const tower=(x,z,r,h,y0)=>{add(new T.CylinderGeometry(r,r*1.04,h,22),TWR,x,y0+h/2,z,G);for(let i=0;i<5;i++){const an=i*1.3+.4,b=box(.18,.11,.05,FR[i%4],x+Math.sin(an)*(r+.01),y0+.4+((i*.53)%(h-.8)),z+Math.cos(an)*(r+.01),G);b.rotation.y=an}
      add(new T.CylinderGeometry(r+.14,r+.14,.16,22),WOOD,x,y0+h+.08,z,G);add(new T.ConeGeometry(r+.2,r*2.1,22),CONE,x,y0+h+.16+r*1.05,z,G);
      add(new T.SphereGeometry(.12,12,10),GLD,x,y0+h+.2+r*2.1,z,G);add(new T.CylinderGeometry(.025,.025,.3,6),GLD,x,y0+h+.4+r*2.1,z,G);return y0+h+.55+r*2.1};
    // قاعدة حجر وممرّ
    const plinth=(x0,x1,z0,z1)=>{box(x1-x0,P0,z1-z0,ST[1],(x0+x1)/2,P0/2,(z0+z1)/2,G);let k=0;
      for(let z=z0+.22;z<z1-.1;z+=.46)box(.07,.24,.4,ST[k++%2],x1+.02,P0/2,z,G)};
    // البيت الرئيسي (الجملون نحو الشارع)
    const MZ=.8,MW=2.6,mh=n*fh,mt=P0+mh;plinth(-2.1,2.1,MZ-MW/2,MZ+MW/2);box(4.2,mh,MW,WALL,0,P0+mh/2,MZ,G);
    for(let i=1;i<n;i++)box(4.3,.1,MW+.1,WOOD,0,P0+i*fh,MZ,G);
    // باب قوس قزح: ٤ أقواس + أعمدتها حتى الأرض، باب خشبي مقوّس بألواح ومقبض ذهبي
    const dg=grp(2.11,0,MZ,Math.PI/2),RC=[0xff5f5f,0xffc93c,0x5fcf6a,0x4fa3f0],ay=P0+.78;
    RC.forEach((c,i)=>{const r=.74-i*.13,mt2=m(c,{roughness:.45});add(new T.TorusGeometry(r,.07,8,24,Math.PI),mt2,0,ay,.06,dg);box(.14,ay-P0,.14,mt2,-r,(ay+P0)/2,.06,dg);box(.14,ay-P0,.14,mt2,r,(ay+P0)/2,.06,dg)});
    box(.56,ay-P0,.05,DOOR,0,(ay+P0)/2,.03,dg);add(new T.CircleGeometry(.28,16,0,Math.PI),DOOR,0,ay,.035,dg);for(let i=-1;i<=1;i++)box(.025,ay-P0+.2,.02,m(0x8a5228),i*.14,(ay+P0)/2+.08,.06,dg);
    add(new T.SphereGeometry(.04,8,6),GLD,.17,P0+.38,.08,dg);
    // درجات ومصباح وممرّ حجري قصير
    box(.32,.1,.9,ST[0],2.27,.05,MZ,G);[[2.6,.55],[2.62,1.1]].forEach(([x,z],i)=>{const s=add(new T.CylinderGeometry(.18,.2,.05,7),ST[i%2],x,.03,z,G);s.rotation.y=i});
    add(new T.SphereGeometry(.08,10,8),m(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?1.6:.2}),2.18,ay+.95,MZ-.95,G);
    // نوافذ البيت الرئيسي
    for(let i=0;i<n;i++){const yc=P0+i*fh+fh*.55;
      if(i>0)win(2.12,yc,MZ,Math.PI/2,i,i%2===1);
      win(-.6,yc,MZ+MW/2+.02,0,i+1,false);win(1.2,yc,MZ+MW/2+.02,0,i+2,i%2===0);win(-1.6,yc,MZ-MW/2-.02,Math.PI,i+3,false)}
    win(2.15,mt+.55,MZ,Math.PI/2,0,true,0); // الشبّاك المدوّر في الجملون
    // ورد متسلّق على جانبي الباب
    [-1,1].forEach(k=>{for(let j=0;j<7;j++){const y=P0+.2+j*.24,z=MZ+k*(.95+Math.sin(j*1.7)*.06);add(new T.SphereGeometry(.07,6,5),j%2?LF:LF2,2.13,y,z,G);if(j%2===0)add(new T.SphereGeometry(.05,6,5),FLW[(j+(k>0?1:3))%5],2.17,y+.06,z+k*.05,G)}});
    roof(-2.1,2.1,MZ,MW+.1,mt,1.25,WALL);
    // الجناح الأصفر الجانبي (أقصر) بحجارة زوايا ملوّنة
    const wn=Math.max(1,n-1),wh2=wn*fh*.92,WZ=-1.3,WW=1.55;plinth(-.3,2.1,WZ-WW/2,WZ+WW/2);box(2.4,wh2,WW,WING,.9,P0+wh2/2,WZ,G);
    for(let y=P0+.12;y<P0+wh2;y+=.3){const k=Math.round(y/.3);box(.2,.26,.16,FR[k%4],2.05,y+.1,WZ-WW/2+.05,G)}
    for(let i=0;i<wn;i++)win(2.12,P0+i*fh*.92+fh*.5,WZ,Math.PI/2,i+2,false);
    roof(-.3,2.1,WZ,WW+.1,P0+wh2,.9,WING);
    // البرج المدوّر خلف البيت
    let top=tower(-1.25,-1.3,.72,mt+1.9-P0,P0);win(-1.25+.5,P0+fh*.6,-1.3+.5,Math.PI/4,1,false);win(-1.25+.52,mt+1.25,-1.3+.5,Math.PI/4,2,true);
    // شجيرات وورد وخزامى عند القاعدة
    [[2.35,-.85],[2.35,2.45],[2.3,-2.05],[-2.25,1.6]].forEach(([x,z],i)=>{add(new T.SphereGeometry(.26,8,6),i%2?LF:LF2,x,.22,z,G);for(let q=0;q<3;q++)add(new T.SphereGeometry(.07,6,5),FLW[(i+q)%5],x+.12,.36+q*.04,z-.15+q*.15,G)});
    [-.2,0,.2].forEach((d,i)=>{add(new T.CylinderGeometry(.03,.03,.5,5),m(0xa98be0),2.36,.3,-2.45+d,G);add(new T.CylinderGeometry(.015,.015,.3,4),LF,2.36,.12,-2.45+d+.04,G)});
    // ٢: شرفة بورد فوق الباب
    if(n>=2){const y=P0+fh;box(.5,.08,1.5,WOOD,2.35,y,MZ,G);for(let k=-3;k<=3;k++)box(.04,.38,.04,WOOD,2.58,y+.2,MZ+k*.24,G);box(.05,.05,1.5,WOOD,2.58,y+.4,MZ,G);
      for(let k=-1;k<=1;k+=2){add(new T.CylinderGeometry(.1,.08,.16,8),m(0xc0562f),2.4,y+.12,MZ+k*.55,G);add(new T.SphereGeometry(.12,7,6),LF2,2.4,y+.27,MZ+k*.55,G);add(new T.SphereGeometry(.05,6,5),FLW[k>0?0:3],2.42,y+.34,MZ+k*.55,G)}}
    // ٣: برج ثانٍ صغير على زاوية الواجهة + نافورة صغيرة بجانب البيت
    if(n>=3){top=Math.max(top,tower(1.72,MZ+MW/2-.15,.4,mt-P0-fh+.7,P0+fh));
      add(new T.CylinderGeometry(.34,.38,.18,16),ST[0],1.2,.09,-2.5,G);add(new T.CylinderGeometry(.28,.28,.02,16),m(0x7fd0ff,{roughness:.2}),1.2,.19,-2.5,G);add(new T.CylinderGeometry(.04,.05,.36,8),ST[1],1.2,.32,-2.5,G);
      const jet=add(new T.SphereGeometry(.07,8,6),m(0xbfe9ff,{transparent:true,opacity:.8}),1.2,.55,-2.5,G);jet.castShadow=false;anim.push(t=>{jet.scale.setScalar(1+Math.sin(t*5)*.25)})}
    // ٤: ممرّ حجر وفانوسان على جانبي الدرجات
    if(n>=4){[-1,1].forEach(k=>{const z=MZ+k*.62;add(new T.CylinderGeometry(.025,.03,.75,6),m(0x3d3d3d),2.45,.38,z,G);add(new T.SphereGeometry(.09,10,8),m(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?1.8:.25}),2.45,.82,z,G);box(.2,.04,.2,m(0x3d3d3d),2.45,.92,z,G)});
      for(let i=0;i<4;i++){const s=add(new T.CylinderGeometry(.15,.17,.04,7),ST[i%2],-2.45,.03,-.6+i*.5,G);s.rotation.y=i}}
    // ٥: برج ثالث أطول خلف البيت
    if(n>=5)top=Math.max(top,tower(-1.6,1.55,.55,mt+1.6-P0,P0));
    return Math.max(top,mt+1.4)}
  // (v18.4) 🧹 وسخ البيت يظهر في المدينة: أكياس نفايات وعلب وأوراق وبقع وذباب حسب الدرجة (١–٤)،
  // للطفل في مدينته، وللمدير حين يدخل مدينة أي طفل (V.dt). الأصدقاء لا يرونه.
  const DL=Math.max(0,Math.min(4,V?(V.dt|0):ADMF()?0:dirtLv())),PAL=V?!!V.pq:palaceMe();
  const PLV=V?(V.pl|0||(V.pq?1:0)):palLv(),JN=V?!!V.pj:jannahMe(),SDC=V?String(V.sd||'0000'):sdCode(),NX={};S.__nx=NX; // (v23.7)
  function dirtHome(G,n,top){const bag=M(0x2b2b2b,{roughness:.6}),bag2=M(0x3d4a3a,{roughness:.6}),tie=M(0xd9c24a),can=M(0xb33a2a,{metalness:.4,roughness:.4}),can2=M(0x2f6fd0,{metalness:.4,roughness:.4}),pap=M(0xf2efe6),brn=M(0x6b5536,{roughness:1}),fly=new T.MeshBasicMaterial({color:0x111111});
    const SP=[[2.32,1.6],[2.32,-1.7],[1.2,2.6],[-1,-2.6],[2.32,-.95],[-2.6,1.4],[.3,2.62],[1.6,-2.6],[-2.6,-1.5],[2.32,1],[-1.8,2.6],[-.2,-2.62]],k=Math.min(SP.length,n*3),fl=[];
    for(let i=0;i<k;i++){const [x,z]=SP[i],t=i%4;
      if(t===0){const b=add(new T.SphereGeometry(.28,8,6),i%8?bag:bag2,x,.22,z,G);b.scale.set(1,.85,1);add(new T.ConeGeometry(.08,.16,6),tie,x,.48,z,G);fl.push([x,z])}
      else if(t===1){const c=add(new T.CylinderGeometry(.07,.07,.22,8),i%2?can:can2,x,.07,z,G);c.rotation.z=Math.PI/2;c.rotation.y=i}
      else if(t===2){const q=add(new T.BoxGeometry(.32,.02,.24),pap,x,.02,z,G);q.rotation.y=i*.7}
      else{const q=add(new T.CircleGeometry(.5,10),brn,x,.015,z,G);q.rotation.x=-Math.PI/2;q.castShadow=false}}
    if(n>=3){const st=M(0x5a4630,{transparent:true,opacity:.35,depthWrite:false});[[2.11,.9,1.3],[2.11,1.2,-1.5],[2.11,2.4,.2]].slice(0,n-1).forEach(([x,y,z])=>{const q=add(new T.CircleGeometry(.45,9),st,x,y,z,G);q.rotation.y=Math.PI/2;q.castShadow=false})}
    fl.slice(0,3).forEach(([x,z],j)=>{for(let q=0;q<2;q++){const f=add(new T.SphereGeometry(.035,4,3),fly,x,.7,z,G),ph=j*2.1+q*3.3;f.castShadow=false;anim.push(t=>{f.position.set(x+Math.cos(t*4+ph)*.3,.62+Math.sin(t*6+ph)*.1,z+Math.sin(t*4+ph)*.3)})}});
    mark(G,'🧹','#8a6dd6',top+1.3,0,1)}
  // (v18.7) 👑 القصر: بناء أبيض بطابقين وأشرطة ذهبية، قبّة ذهبية كبيرة، ٤ أبراج بقباب خضراء، رواق بأعمدة،
  // وأمامه حديقة كبيرة بنافورة وممرّ وأحواض ورد ونخيل، وعلى جانبيه بستان أشجار مثمرة. الحرّاس في makeLife (palG).
  // الإحداثيات محلية لمجموعة البيت (x=-6، بلا تكبير): القصر من -7.6 إلى -2.2، والحديقة من -2.2 إلى البوابة (3).
  function palace(G0){const G=new T.Group();G.position.z=PZC();G0.add(G);const SW2=(HZNc+3.55)/2,GC0=PALZ?4.6-PZC():1.05;
    // (v19.5) طلب الشيخ: قصر مثل قصور الحكايات مع القبّة الذهبية — أبراج بقبّعات مدبّبة وأعلام، وممشى ورود. البنت: وردي وكريمي، الولد: أزرق وذهبي
    const girl=V?V.sx==='g':!boy();let RF=M(girl?(night?0xb0507a:0xf06fa0):(night?0x2f5f9e:0x3f86e0),{roughness:.5}),AC=M(girl?(night?0xc98aa4:0xffb3cf):(night?0x7f9fc4:0xa9d0f7),{roughness:.6}),FLC=girl?0xff4f8f:0x2f6fd0;
    // (v39.3) 🎨 قصر المدير يتغيّر مع المواسم: الشتاء أبيض وفضّي، رمضان أخضر وفوانيس، المحرّم والأحزان أسود، الأعياد والأفراح ذهبي
    const PTH=ADC?(OC&&OC.k==='sad'?'sad':FEST==='ramadan'?'ram':FEST==='eid'||JOY?'eid':WN?'win':''):'';
    if(PTH){const C={sad:[0x2a2a2e,0x5a5a62,0x111111],ram:[0x1f8a6a,0xbfe8d6,0x1f8a4a],eid:[0xe8b020,0xffe9a8,0xe8b020],win:[0xdfe8f2,0xb9cde0,0xffffff]}[PTH];
      RF=M(night?new T.Color(C[0]).multiplyScalar(.7).getHex():C[0],{roughness:.45,metalness:PTH==='eid'||PTH==='win'?.3:0});AC=M(night?new T.Color(C[1]).multiplyScalar(.7).getHex():C[1],{roughness:.6});FLC=C[2]}
    const wh=M(night?0xd6c9b4:0xfdf1dd,{roughness:.45}),cr=M(night?0xbfa97f:0xf6e3c2),gd=M(0xf0bf2a,{metalness:.25,roughness:.35,emissive:0x6a4a00,emissiveIntensity:.35}),
      gl=M(0x7fb7d9,{metalness:.3,roughness:.15,emissive:night?0xffcf6a:0x000000,emissiveIntensity:night?.9:0}),stn=M(night?0x8a8070:0xc8bca2),gdm=M(0x2fa37a,{metalness:.35,roughness:.35}),wd=M(0x6b3f1f);
    // (v18.8) طلب الشيخ: القصر أكبر مبنى في المدينة — ٣ طوابق بعرض الأرض كلها، قبّة ذهبية ضخمة، ٤ أبراج و٢ منارتان عاليتان
    const BX=-8,BW=7.2,BD=5.6,fh=1.75,NF=3,top=.35+fh*NF,FX=BX+BW/2;
    box(BW+.5,.35,BD+.4,AC,BX,.17,0,G);box(BW,fh*NF,BD,wh,BX,.35+fh*NF/2,0,G);
    for(let i=1;i<=NF;i++){box(BW+.12,.14,BD+.12,AC,BX,.35+fh*i,0,G);box(BW+.14,.04,BD+.14,gd,BX,.35+fh*i+.08,0,G)}
    for(let f=0;f<NF;f++){const y=.35+fh*f+.85;
      [-2.5,-1.75,-1.0,1.0,1.75,2.5].concat(f?[-.3,.3]:[]).forEach(z=>{box(.05,.8,.45,gl,FX+.02,y,z,G);box(.06,.07,.54,gd,FX+.03,y-.43,z,G);const a=add(new T.CircleGeometry(.225,12,0,Math.PI),gl,FX+.03,y+.4,z,G);a.rotation.y=Math.PI/2});
      [-2.7,-1.8,-.9,0,.9,1.8,2.7].forEach(x=>[-1,1].forEach(k=>{box(.45,.8,.05,gl,BX+x,y,k*(BD/2+.02),G);const a=add(new T.CircleGeometry(.225,12,0,Math.PI),gl,BX+x,y+.4,k*(BD/2+.03),G);if(k<0)a.rotation.y=Math.PI}))}
    // المدخل الكبير: باب بقوس ذهبي، رواق بستة أعمدة بارتفاع طابقين، درج عريض
    box(.08,1.6,1.1,wd,FX+.03,.35+.8,0,G);const ar=new T.Mesh(new T.TorusGeometry(.6,.07,8,18,Math.PI),gd);ar.position.set(FX+.06,1.55,0);ar.rotation.y=Math.PI/2;G.add(ar);
    [-1.9,-1.15,-.4,.4,1.15,1.9].forEach(z=>{add(new T.CylinderGeometry(.13,.16,fh*2,12),cr,FX+.95,.35+fh,z,G);box(.36,.1,.36,gd,FX+.95,.4+fh*2,z,G)});
    box(1.3,.18,4.5,cr,FX+.7,.45+fh*2,0,G);box(1.34,.08,4.54,gd,FX+.7,.58+fh*2,0,G);
    const ped=add(new T.ConeGeometry(1.6,.8,3),RF,FX+.7,.95+fh*2,0,G);ped.rotation.set(0,0,0);ped.scale.set(.5,1,1.4);
    [0,1,2].forEach(i=>box(.35,.12,2.4,stn,FX+1.25+i*.33,.3-i*.1,0,G));
    // السطح: أرضية، شرفات، قبّة ذهبية ضخمة على رقبة بنوافذ، وهلال
    box(BW-.05,.06,BD-.05,M(night?0xb8ad98:0xece2cc),BX,top+.03,0,G);
    for(let x=-BW/2+.2;x<=BW/2-.2;x+=.45)[-1,1].forEach(k=>box(.24,.26,.13,cr,BX+x,top+.13,k*(BD/2-.07),G));
    for(let z=-BD/2+.2;z<=BD/2-.2;z+=.45)[-1,1].forEach(k=>box(.13,.26,.24,cr,BX+k*(BW/2-.07),top+.13,z,G));
    add(new T.CylinderGeometry(1.9,1.95,1.0,28),wh,BX,top+.5,0,G);add(new T.CylinderGeometry(1.96,1.96,.14,28),AC,BX,top+.12,0,G);box(.01,.01,.01,gd,BX,top,0,G);add(new T.CylinderGeometry(1.97,1.97,.1,28),gd,BX,top+1.0,0,G);
    for(let k=0;k<10;k++){const a=k/10*Math.PI*2,w=add(new T.BoxGeometry(.08,.5,.3),gl,BX+Math.cos(a)*1.92,top+.5,Math.sin(a)*1.92,G);w.rotation.y=-a}
    add(new T.SphereGeometry(2.05,32,18,0,Math.PI*2,0,Math.PI/2),gd,BX,top+1.05,0,G);add(new T.SphereGeometry(.22,12,8),gd,BX,top+3.15,0,G);add(new T.ConeGeometry(.12,1.3,8),gd,BX,top+3.9,0,G); // (v18.9) رأس ذهبي مدبّب بدل الهلال (القصر ليس جامعًا)
    if(PTH==='ram'||PTH==='eid'){const LC=PTH==='ram'?[0xffc94a,0x5fe0a0,0xff8a3a]:[0xff4f7a,0xffd23f,0x5fb0ff,0x8cdb5a];let i=0; // فوانيس رمضان / أضواء العيد حول سطح القصر
      for(let x=-BW/2+.4;x<=BW/2-.3;x+=.9)[-1,1].forEach(k=>{const c=LC[i++%LC.length],m=new T.MeshBasicMaterial({color:c});add(new T.CylinderGeometry(.006,.006,.3,4),M(0x555555),BX+x,top-.15,k*(BD/2+.12),G);
        const f=add(PTH==='ram'?new T.CylinderGeometry(.08,.11,.22,6):new T.SphereGeometry(.09,8,6),m,BX+x,top-.38,k*(BD/2+.12),G);f.castShadow=false;anim.push(t=>{f.rotation.z=Math.sin(t*1.6+x)*.18})})}
    const flag=(x,y,z,k)=>{add(new T.CylinderGeometry(.02,.02,.75,5),M(0x8a8a8a),x,y+.37,z,G);const F=new T.Group();F.position.set(x,y+.6,z);G.add(F);
      const fg=new T.Mesh(new T.PlaneGeometry(.55*k,.3*k),new T.MeshStandardMaterial({color:FLC,side:T.DoubleSide,roughness:.7}));fg.position.x=.28*k;F.add(fg);anim.push(t=>{F.rotation.y=Math.sin(t*2.2+x+z)*.5;fg.rotation.y=Math.sin(t*5+x)*.25})};
    // ٤ أبراج على الزوايا بقبّعات مدبّبة وأعلام
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>{const x=BX+a*BW/2,z=b*BD/2,H=top+3.0;add(new T.CylinderGeometry(.6,.66,H,16),wh,x,H/2,z,G);
      [top*.5,top+.25,top+1.6].forEach(y=>add(new T.CylinderGeometry(.68,.68,.1,16),gd,x,y,z,G));
      for(let k=0;k<8;k++){const a2=k/8*Math.PI*2;box(.18,.24,.18,cr,x+Math.cos(a2)*.62,H+.12,z+Math.sin(a2)*.62,G)}
      add(new T.CylinderGeometry(.76,.76,.1,16),gd,x,H+.3,z,G);add(new T.ConeGeometry(.8,2.3,16),RF,x,H+1.45,z,G);add(new T.SphereGeometry(.1,8,6),gd,x,H+2.6,z,G);flag(x,H+2.6,z,1);
      [0,1,2,3].forEach(k=>{const w=add(new T.BoxGeometry(.06,.55,.26),gl,x+Math.cos(k*Math.PI/2)*.61,top+1.0,z+Math.sin(k*Math.PI/2)*.61,G);w.rotation.y=-k*Math.PI/2;const w2=add(new T.BoxGeometry(.06,.5,.24),gl,x+Math.cos(k*Math.PI/2)*.61,top+2.3,z+Math.sin(k*Math.PI/2)*.61,G);w2.rotation.y=-k*Math.PI/2})});
    // أبراج صغيرة على السطح بين القبّة والأبراج الكبيرة
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>{const x=BX+a*BW/4,z=b*(BD/2-.25),H=1.5;add(new T.CylinderGeometry(.3,.32,H,12),wh,x,top+H/2,z,G);add(new T.CylinderGeometry(.34,.34,.08,12),AC,x,top+H-.1,z,G);
      const w=add(new T.BoxGeometry(.05,.4,.18),gl,x+.3,top+.85,z,G);add(new T.ConeGeometry(.4,1.2,12),RF,x,top+H+.6,z,G);flag(x,top+H+1.2,z,.75)});
    // ممشى الورود من درج القصر إلى البوابة
    {const rb=M(night?0x2a5a2c:0x2f8a3a,{flatShading:true}),RC=[0xff4f8f,0xe0234e,0xff8fb8,0xff4f8f];let j=0;
      for(let x=-3.2;x<=2.6;x+=.5){if(Math.abs(x)<1.45)continue;[-1,1].forEach(k=>{const z=k*1.0;const b=add(TGL[0],rb,x,.2,z,G);b.scale.set(.24,.2,.2);
        for(let q=0;q<3;q++){const a=q*2.1+j;add(new T.SphereGeometry(.075,7,5),M(RC[(j+q)%4],{roughness:.6}),x+Math.cos(a)*.13,.36+(q%2)*.05,z+Math.sin(a)*.12,G)}j++})}}
    // الحديقة الأمامية الكبيرة (من درج القصر إلى البوابة)
    const grass=M(night?0x3f7d3a:0x5cbf4f,{roughness:1}),lawn=new T.Mesh(new T.PlaneGeometry(18.6,SW2*2-.15),grass);lawn.rotation.x=-Math.PI/2;lawn.position.set(-6.45,.022,0);lawn.receiveShadow=true;G.add(lawn);
    const pv=M(night?0xa08a6c:0xe6c99c);[[-1.6,0,1.6,1.4],[2.1,GC0/2,1.9,Math.abs(GC0)+1.4],[-14.6,0,2.4,1.0]].forEach(([x,z,w,d])=>{const q=new T.Mesh(new T.PlaneGeometry(w,d),pv);q.rotation.x=-Math.PI/2;q.position.set(x,.035,z);G.add(q)});
    const ring=new T.Mesh(new T.CircleGeometry(1.25,28),pv);ring.rotation.x=-Math.PI/2;ring.position.set(0,.034,0);G.add(ring);
    const wtr=new T.MeshStandardMaterial({color:0x5fb8ee,roughness:.1,metalness:.2,transparent:true,opacity:.85}),mb=M(0xf3efe6);
    const fountain=(fx,fz,k)=>{add(new T.CylinderGeometry(.9*k,1.0*k,.38,24),mb,fx,.19,fz,G);const wv=add(new T.CircleGeometry(.8*k,24),wtr,fx,.39,fz,G);wv.rotation.x=-Math.PI/2;
      add(new T.CylinderGeometry(.12,.17,.8,10),mb,fx,.6,fz,G);add(new T.CylinderGeometry(.38*k,.27*k,.12,14),gd,fx,1.0,fz,G);
      const jet=add(new T.ConeGeometry(.09,.55,8),wtr,fx,1.32,fz,G);anim.push(t=>{jet.scale.y=.8+Math.sin(t*6+fx)*.2;wv.material.opacity=.75+Math.sin(t*2)*.1})};
    fountain(0,0,1);fountain(-14.2,0,.75);
    const FC=[0xff5c8a,0xffd23f,0xff8c42,0xb07cff,0xffffff,0xe2504a],hg=M(night?0x2f6a32:0x3f9a3e,{flatShading:true});
    const bed=(x,z,j)=>{add(new T.CylinderGeometry(.55,.6,.16,16),M(0x8a6a44),x,.08,z,G);for(let k=0;k<8;k++){const a=k*.8+j,r=.14+(k%3)*.14;add(new T.SphereGeometry(.09,6,5),M(FC[(k+j)%6]),x+Math.cos(a)*r,.22,z+Math.sin(a)*r,G)}};
    [[-1.0,-2.2],[-1.0,2.2],[2.1,-2.5],[1.0,2.2]].forEach(([x,z],j)=>bed(x,z,j));
    // سياج أخضر وورود على جانبي القصر
    for(let x=-15.7;x<2.9;x+=.55)[-1,1].forEach(k=>{if(x>-2.3&&x<-.2)return;const b=add(TGL[0],hg,x,.22,k*(SW2-.13),G);b.scale.set(.3,.24,.16)});
    // (v19.0) بستانان على جانبي القصر: صفّان من الأشجار المثمرة، ممرّ حجري، مقاعد، ونافورة صغيرة في كلٍّ منهما
    if(SW2>5){const FR2=[0xd8282d,0xff9a1f,0x9e1b32,0xffd23f];[-1,1].forEach(k=>{const zc=k*(SW2+3.2)/2;
      const pth=new T.Mesh(new T.PlaneGeometry(13,.9),pv);pth.rotation.x=-Math.PI/2;pth.position.set(-8.4,.036,zc);G.add(pth);fountain(-8.4,zc,.6);
      // (v32.4) طلب الشيخ: الأشجار كثيرة وتضيّع القصر → شجرتان مثمرتان مرتّبتان فقط في كل بستان، عند الطرف البعيد عن القصر
      [-13.6,-3.2].forEach((x,i)=>{const r=k,tg=new T.Group();tg.position.set(x,0,zc+r*1.15);G.add(tg);tree(0,0,tg,.46);
        for(let q=0;q<7;q++){const a=q*.9+i;add(new T.SphereGeometry(.085,7,5),M(FR2[(i+(r>0?1:0))%4],{roughness:.4}),Math.cos(a)*.4,.8+(q%2)*.16,Math.sin(a)*.4,tg)}});
      [-10.2,-6.6].forEach(x=>{box(.9,.08,.3,wd,x,.36,zc+k*.75,G);box(.9,.3,.06,wd,x,.52,zc+k*.9,G);[-.38,.38].forEach(d=>box(.06,.34,.25,M(0x333333),x+d,.17,zc+k*.75,G))});
      [-15.4,-1.4].forEach(x=>bed(x,zc,k>0?3:5))})}
    [-1,1].forEach(k=>palm(.7,k*(SW2>5?3.4:2.95),G)); // (v32.4) نخلتان بدل أربع أمام القصر
    // البستان الخلفي: صفوف أشجار مثمرة ونخلتان
    const FR=[0xd8282d,0xff9a1f,0x9e1b32];[[-14.2,-2.75],[-14.2,2.75]].forEach(([x,z],i)=>{const tg=new T.Group();tg.position.set(x,0,z);G.add(tg);tree(0,0,tg,.42);
      for(let q=0;q<6;q++){const a=q*1.05+i;add(new T.SphereGeometry(.08,7,5),M(FR[i%3],{roughness:.4}),Math.cos(a)*.37,.74+(q%2)*.14,Math.sin(a)*.37,tg)}});
    palm(-15.4,SW2-.55,G); // (v48.5) النخلة الثانية كانت داخل البرج
    const lmp=M(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?1.8:.3});[[-1.9,-.9],[-1.9,.9],[1.3,-.5],[2.6,.5],[-15.5,-.75],[-15.5,.75]].forEach(([x,z])=>{add(new T.CylinderGeometry(.04,.05,1.1,6),gd,x,.55,z,G);add(new T.SphereGeometry(.12,10,8),lmp,x,1.17,z,G)});
    // (v23.7) درجات القصر وقصر الجنة: تُبنى ظاهرة إن وصلها الطفل، أو مخفيّة إن كانت هي التالية فتظهر في لحظتها بلا إعادة بناء المدينة (nxShow)
    const canNx=!V&&!ADMF(),mkX=(on,nx,key,act,f)=>{if(!on&&!nx)return;const E=new T.Group();E.userData.act=act;G.add(E);f(E);if(!on){E.visible=false;NX[key]=E}};
    mkX(PLV>=2,canNx&&PLV===1,'p2','palace',E=>{ // 👑 القصر الذهبي: بوابة ذهبية كبيرة، مسلّتان ذهبيتان عند الدرج، ونافورة بطبقة ذهبية ثانية
      const gx=3.0,gw=1.95;[-1,1].forEach(k=>{box(.5,3.3,.5,gd,gx,1.65,GC0+k*gw,E);add(new T.SphereGeometry(.3,12,8),gd,gx,3.5,GC0+k*gw,E);add(new T.ConeGeometry(.12,.5,8),gd,gx,3.95,GC0+k*gw,E)});
      const a=add(new T.TorusGeometry(gw,.16,8,24,Math.PI),gd,gx,3.3,GC0,E);a.rotation.y=Math.PI/2;add(new T.SphereGeometry(.26,12,8),gd,gx,3.3+gw+.1,GC0,E);
      add(new T.SphereGeometry(.2,10,8),M(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?2:.5}),gx,4.2,GC0,E);
      [-1,1].forEach(k=>{box(.5,.3,.5,mb,-2.45,.15,k*2.25,E);add(new T.ConeGeometry(.2,2.3,4),gd,-2.45,1.45,k*2.25,E)});
      add(new T.CylinderGeometry(.5,.28,.14,16),gd,0,1.38,0,E);const j2=add(new T.ConeGeometry(.07,.6,8),wtr,0,1.72,0,E);anim.push(t=>{j2.scale.y=.85+Math.sin(t*5)*.2})});
    mkX(PLV>=3,canNx&&PLV===2,'p3','palace',E=>{ // ✨ قصر الأنوار: مصابيح على السطح والقبّة والأبراج (رسمة واحدة)، ورايتان على الأبراج الأمامية، وعلمان على البوابة
      const P=[];for(let x=-BW/2;x<=BW/2+.01;x+=.32)[-1,1].forEach(k=>P.push([BX+x,top+.34,k*(BD/2+.02)]));for(let z=-BD/2+.32;z<BD/2;z+=.32)[-1,1].forEach(k=>P.push([BX+k*(BW/2+.02),top+.34,z]));
      for(let i=0;i<28;i++){const a=i/28*Math.PI*2;P.push([BX+Math.cos(a)*2.08,top+1.1,Math.sin(a)*2.08])}
      [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>{const H=top+3.0;for(let i=0;i<12;i++){const q=i/12*Math.PI*2;P.push([BX+a*BW/2+Math.cos(q)*.82,H+.38,b*BD/2+Math.sin(q)*.82])}});
      const bm=new T.MeshBasicMaterial({color:night?0xfff0a8:0xffe58a}),IM=new T.InstancedMesh(new T.SphereGeometry(.06,6,4),bm,P.length),m4=new T.Matrix4();P.forEach((p,i)=>{m4.makeTranslation(p[0],p[1],p[2]);IM.setMatrixAt(i,m4)});IM.castShadow=false;E.add(IM);
      [-1,1].forEach(k=>{const bn=new T.Mesh(new T.PlaneGeometry(.55,2.1),M(FLC,{side:T.DoubleSide}));bn.position.set(BX+BW/2+.68,top+.9,k*BD/2);bn.rotation.y=Math.PI/2;E.add(bn);box(.04,.08,.62,gd,BX+BW/2+.69,top+1.96,k*BD/2,E);
        add(new T.CylinderGeometry(.035,.035,3.6,6),M(0x9a9a9a),3.25,1.8,GC0+k*2.55,E);const F=new T.Group();F.position.set(3.25,3.3,GC0+k*2.55);E.add(F);const fg=new T.Mesh(new T.PlaneGeometry(.9,.5),new T.MeshStandardMaterial({color:FLC,side:T.DoubleSide}));fg.position.x=-.46;F.add(fg);anim.push(t=>{F.rotation.y=Math.sin(t*2+k)*.45})})});
    mkX(JN,canNx&&PLV>=3&&!JN&&SDC==='3333','pj','jannah',E=>{ // 🌿 قصر في الجنة: أنهار من ماء ولبن وعسل تجري بين الأشجار، جسور ذهبية، وأنوار تطفو
      const riv=(c1,c2)=>{const cv=document.createElement('canvas');cv.width=64;cv.height=16;const x=cv.getContext('2d');x.fillStyle=c1;x.fillRect(0,0,64,16);x.strokeStyle=c2;x.lineWidth=2.5;for(let i=0;i<4;i++){x.beginPath();for(let q=0;q<=64;q+=4)x.lineTo(q,3+i*4+Math.sin(q/64*Math.PI*4+i)*1.2);x.stroke()}
        const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;const m=new T.MeshStandardMaterial({map:tx,roughness:.2,metalness:.1,emissive:new T.Color(c1),emissiveIntensity:night?.35:.12});anim.push(t=>{tx.offset.x=-(t*.35)%1});return m};
      const stn2=M(0xd9b06a,{roughness:.6}),RV=[];const strip=(m,x,z,len,along,rep)=>{const p=new T.Mesh(new T.PlaneGeometry(len,.8),m);p.rotation.set(-Math.PI/2,0,along==='x'?0:Math.PI/2);p.position.set(x,.055,z);p.receiveShadow=true;E.add(p);m.map.repeat.set(rep,1);
        [-1,1].forEach(k=>box(along==='x'?len:.1,.1,along==='x'?.1:len,stn2,x+(along==='x'?0:k*.45),.05,z+(along==='x'?k*.45:0),E))};
      if(SW2>5){const zc=(SW2+3.2)/2;strip(riv('#5fb8ee','#b9e3ff'),-8.4,-zc,12.4,'x',6);strip(riv('#fffaf0','#e6d3ad'),-8.4,zc,12.4,'x',6)}
      strip(riv('#e8a62a','#ffd77a'),-16.4,0,7.4,'z',4);
      const br=(x,z,rz)=>{const B=new T.Group();B.position.set(x,0,z);B.rotation.y=rz;E.add(B);const d=add(new T.TorusGeometry(.75,.09,6,14,Math.PI),gd,0,0,0,B);d.scale.set(1,.45,1);box(1.5,.06,.6,gd,0,.32,0,B);[-1,1].forEach(k=>{const r=add(new T.TorusGeometry(.75,.03,5,14,Math.PI),gd,0,.2,k*.28,B);r.scale.set(1,.55,1)})};
      if(SW2>5){const zc=(SW2+3.2)/2;br(-12.4,-zc,Math.PI/2);br(-12.4,zc,Math.PI/2)}br(-16.4,0,0);
      const N=36,OM=new T.InstancedMesh(new T.SphereGeometry(.08,6,4),new T.MeshBasicMaterial({color:0xfff3b0,transparent:true,opacity:.85}),N),m4=new T.Matrix4(),O=[];
      for(let i=0;i<N;i++){O.push([-16+((i*37)%180)/10,1+((i*13)%25)/10,(((i*29)%100)/100*2-1)*(SW2-.6),i*.7])}OM.frustumCulled=false;OM.castShadow=false;E.add(OM);
      anim.push(t=>{if(!E.visible)return;for(let i=0;i<N;i++){const o=O[i];m4.makeTranslation(o[0]+Math.sin(t*.4+o[3])*.3,o[1]+Math.sin(t*.9+o[3])*.35,o[2]);OM.setMatrixAt(i,m4)}OM.instanceMatrix.needsUpdate=true});
      const hc=document.createElement('canvas');hc.width=hc.height=64;const hx=hc.getContext('2d'),gr=hx.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,240,170,.75)');gr.addColorStop(1,'rgba(255,240,170,0)');hx.fillStyle=gr;hx.fillRect(0,0,64,64);
      const hs=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(hc),transparent:true,depthWrite:false}));hs.position.set(BX,top+2.4,0);hs.scale.set(8,8,1);E.add(hs)});
    return top+5.0}
  const P=Md&&Md.PARTS||{};
  Object.keys(SPOT).forEach(p=>{const G=new T.Group();G.position.set(SPOT[p][0],0,SPOT[p][1]);G.userData.p=p;S.add(G);let top,lb;
    if(p==='sc'){top=school(G);lb=textSprite(T,V?'🎒 المدرسة':'🎒 مدرستي','rgba(255,255,255,.92)','#5a4a1a')}
    else if(p==='home'){top=PAL?palace(G):home(G);if(DL)dirtHome(G,DL,top);lb=textSprite(T,PAL?(V?'👑 قصر '+V.nick:'👑 قصري'):(V?'🏡 بيت '+V.nick:'🏡 بيتي'),'rgba(255,255,255,.92)','#5a4a1a');
      if(!V&&!PAL&&bFl()>=5)mark(G,'👑','#d4a520',top+1.3,DL?1.6:0,1);
      // (v31.3) طلب الشيخ: يشجّع الطفل على بناء الطوابق → عامل بخوذة يطرق بجانب البيت وكومة طابوق، وعلامة 👷 فوقه. لمسه = الطابق التالي مباشرة
      if(!V&&!PAL&&!ADMF()&&bFl()<5){mark(G,'👷','#e88a1a',top+1.3,DL?1.6:0,1);const wk=new T.Group();wk.position.set(.55,0,-2.45);wk.userData.act='floorUp';G.add(wk);
        add(new T.CylinderGeometry(.16,.2,.6,10),M(0xff8c1a),0,.5,0,wk);add(new T.SphereGeometry(.14,10,8),M(0xe8b48a),0,.95,0,wk);add(new T.SphereGeometry(.15,10,6,0,Math.PI*2,0,Math.PI/2),M(0xffd23f),0,1.0,0,wk);
        const hm=new T.Group();hm.position.set(.2,.7,0);wk.add(hm);add(new T.CylinderGeometry(.02,.02,.35,5),M(0x6b4423),0,.17,0,hm);box(.12,.07,.07,M(0x555555),0,.35,0,hm);
        const br=M(0xc0562f);[[0,0],[.22,0],[.11,1]].forEach(([dx,k])=>box(.2,.1,.12,br,-.55+dx,.05+k*.1,0,wk));
        anim.push(t=>{hm.rotation.z=-.4+Math.sin(t*9)*.7;wk.position.y=Math.abs(Math.sin(t*4.5))*.04})}}
    else{const l=LV(p);let mk=null;
      if(job&&job.p===p){if(job.ready){top=DRAW[p](G,job.to);mk=['✔','#1fa463']}else{top=scaffold(G);mk=['👷','#2f6fd0']}}
      else if(l>0){top=DRAW[p](G,l);if(l<3&&!job&&!need(p,l))mk=['⬆','#f0a020']}
      else{top=plot(G);mk=need(p,0)?['🔒','#9aa8b0']:['+','#f0a020']}
      const pr=P[p]||{};lb=textSprite(T,`${pr.e||''} ${pr.n||''}`,'rgba(255,255,255,.92)','#5a4a1a');
      if(mk&&!V)mark(G,mk[0],mk[1],top+.4,1.9)}
    // (v14.5) 🕌 نور أخضر هادئ يخرج من قمّة الجامع وقت الأذان (٢٠ دقيقة)
    if(p==='m'&&LV('m')>0){const gc=document.createElement('canvas');gc.width=gc.height=64;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(200,255,220,1)');gr.addColorStop(.4,'rgba(80,230,150,.6)');gr.addColorStop(1,'rgba(40,200,120,0)');gx.fillStyle=gr;gx.fillRect(0,0,64,64);
      const hs=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),transparent:true,depthWrite:false}));hs.scale.set(5,5,1);hs.position.set(0,top-.2,0);G.add(hs);
      const gl=new T.PointLight(0x7dffb0,1.6,16,1.5);gl.position.set(0,top,0);G.add(gl);hs.visible=gl.visible=false;let ck=-9,on=false;
      anim.push(t=>{if(t-ck>4){ck=t;on=adhanGlow()}hs.visible=gl.visible=on;if(on){const k=.75+Math.sin(t*2.2)*.25;hs.scale.set(5*k+1,5*k+1,1);gl.intensity=1.2+k}})}
    lb.position.set(0,top+.7,0);if(V||!(p==='home'||p==='m'&&LV('m')>0||p==='sc'))G.add(lb); // (v15.5) طلب الشيخ: لا نكتب أسماء الأشياء الواضحة (بيتي، الجامع، مدرستي)
   if(p==='m')G.position.x+=MDX;G.scale.setScalar(p==='m'?mScale(LV('m')||1):p==='home'&&PAL?1:(BS[p]||1));if(p==='sc'){const k=BS.sc-1;G.position.x-=k*4.6;G.position.z-=k*4.4}if(p==='home'&&PAL)G.scale.set(1,1.2,1);
    // (v27.8) طلب الشيخ: «جدار المكتبة يخترقه الناس» — مدرسة القرآن والمكتبة والحديقة والسبيل في مستواها الكبير كانت تصل إلى الرصيف.
    // نقيس عرضها الحقيقي (بلا الأشياء المسطّحة) ونبعدها عن الشارع حتى يبدأ جدارها بعد حافة الرصيف.
    if(/^[kqhs]$/.test(p)&&Math.abs(G.position.x)>S0){const sg=Math.sign(G.position.x),b=new T.Box3();let e=0;G.updateMatrixWorld(true);
      G.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);if(b.max.y-b.min.y<.3)return;e=Math.max(e,sg>0?G.position.x-b.min.x:b.max.x-G.position.x)});
      const d=Math.max(0,S1+.7+e-(Math.abs(G.position.x)+DX));if(d>0)G.position.x+=sg*d}});
  // (v39.3) 👑 مدينة المدير وحدها (ويراها كلّ من يزورها): حديقة الأبطال، مضيف الشيخ، شجرة المشتركين
  if(ADC){const lbl=(G,t,y,c)=>{const l=textSprite(T,t,'rgba(255,250,235,.95)',c||'#5a3d00');l.position.set(0,y,0);G.add(l)};
    const board=(lines,bg,fg)=>{const c=document.createElement('canvas');c.width=256;c.height=192;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,256,192);x.strokeStyle='#c9962c';x.lineWidth=10;x.strokeRect(5,5,246,182);
      x.textAlign='center';x.textBaseline='middle';try{x.direction='rtl'}catch(e){}x.fillStyle=fg;lines.forEach((l,i)=>{x.font=l[1];x.fillText(l[0],128,l[2],230)});const t=new T.CanvasTexture(c);return new T.MeshStandardMaterial({map:t,roughness:.7,emissive:night?0x664400:0,emissiveMap:night?t:null,emissiveIntensity:night?.5:0})};
    const wd=M(0x8a5a2b),gd=M(0xf0bf2a,{metalness:.3,roughness:.35}),hedge=M(night?0x24602a:0x3f9a3e,{flatShading:true});
    // 🏅 حديقة الأبطال: عشب، سياج شجيرات، منصّة تتويج ولوحات بأسماء أبطال الأسبوع (تتبدّل وحدها كل أسبوع)
    {const G=new T.Group();G.position.set(-30,0,-38);G.userData.act='heroG';S.add(G);
      box(9,.08,7,M(night?0x3f7d3a:0x86d66e),0,.04,0,G);box(.9,.1,7,M(night?0x9a8a70:0xe8d6aa),3.6,.06,0,G);
      [[-4.5,0,.5,7],[0,-3.5,9,.5],[0,3.5,9,.5]].forEach(([x,z,w,d])=>box(w,.6,d,hedge,x,.3,z,G));
      const H=heroTop(),MD=['🥇','🥈','🥉'],PC=[0xffd23f,0xd9dde4,0xe0995a];
      // (v39.6) لوحات المنصّة أنيقة ومتدرّجة: الأول ذهبي أكبر بتاج، الثاني فضي، الثالث برونزي أصغر (لا لوحة طائرة فوقها)
      const RK=[{w:2.9,h:2.15,L:1.7,g:['#fff6d0','#ffd45a'],f:'#b8860b',f2:'#fff1a8',n:'#5a3a00',s:'⭐ بطل الأسبوع الأول ⭐',fs:64},
                {w:2.3,h:1.7,L:1.3,g:['#ffffff','#d5dbe4'],f:'#8a94a3',f2:'#f4f6f9',n:'#2f3640',s:'بطل الأسبوع الثاني',fs:56},
                {w:2.1,h:1.55,L:1.1,g:['#fff1e4','#e8b183'],f:'#a0582a',f2:'#ffe2c8',n:'#4a2508',s:'بطل الأسبوع الثالث',fs:54}];
      const rkMat=(i,r)=>{const o=RK[i],c=document.createElement('canvas');c.width=512;c.height=Math.round(512*o.h/o.w);const W=512,Hh=c.height,x=c.getContext('2d');
        const rr=(p,q,w,h,rd)=>{x.beginPath();if(x.roundRect)x.roundRect(p,q,w,h,rd);else x.rect(p,q,w,h)};
        x.fillStyle=o.f;rr(0,0,W,Hh,46);x.fill();const gr=x.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,o.g[0]);gr.addColorStop(1,o.g[1]);x.fillStyle=gr;rr(14,14,W-28,Hh-28,34);x.fill();
        x.strokeStyle=o.f2;x.lineWidth=5;rr(26,26,W-52,Hh-52,26);x.stroke();
        x.textAlign='center';x.textBaseline='middle';try{x.direction='rtl'}catch(e){}
        // (v39.8) صورة البطل (التي اختارها) في دائرة، والميدالية بالزاوية، والاسم بخطّ أكبر
        const cy=Hh*.29,cr=Hh*.2,EF='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",system-ui,sans-serif';
        x.beginPath();x.arc(W/2,cy,cr+8,0,Math.PI*2);x.fillStyle=o.f;x.fill();x.beginPath();x.arc(W/2,cy,cr,0,Math.PI*2);x.fillStyle='#ffffff';x.fill();
        const avc=r&&r.av?String(r.av):'';if(!(window.Avatar&&Avatar.isCode(avc))){x.font=Math.round(cr*1.3)+'px '+EF;x.fillText(avc?avc.slice(0,12):'🌟',W/2,cy+cr*.06)}
        x.font=(i?62:72)+'px '+EF;x.fillText(MD[i],W/2-cr-48,cy+4);x.fillText(MD[i],W/2+cr+48,cy+4);
        x.fillStyle=o.n;x.shadowColor='rgba(255,255,255,.9)';x.shadowBlur=6;x.font='900 '+(o.fs+18)+'px system-ui,"Segoe UI",sans-serif';x.fillText(r?String(r.nick||'').slice(0,14):'مكانك هنا!',W/2,Hh*.67,W-56);
        x.shadowBlur=0;x.globalAlpha=.85;x.font='800 '+(i?32:36)+'px system-ui,"Segoe UI",sans-serif';x.fillText(r?o.s:'اعمل الخير ✨',W/2,Hh*.87,W-70);x.globalAlpha=1;
        const t=new T.CanvasTexture(c);if(window.Avatar&&Avatar.isCode(r&&r.av))Avatar.img(r.av,im=>{x.save();x.beginPath();x.arc(W/2,cy,cr,0,Math.PI*2);x.clip();x.drawImage(im,W/2-cr,cy-cr,cr*2,cr*2);x.restore();t.needsUpdate=true});
        return new T.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:night?.55:.22})};
      [[0,0],[1,-2.5],[2,2.5]].forEach(([i,z])=>{const h=[.9,.6,.4][i],r=H[i],o=RK[i];box(1.7,h,1.7,M(PC[i],{metalness:.35,roughness:.35}),-1.2,h/2,z,G);
        // (v39.7) اللوحة مرفوعة أعلى ومائلة للخلف (مثل حامل الرسم) حتى تُقرأ من فوق ومن بعيد
        const Gb=new T.Group();Gb.position.set(i?-1.2:-1.05,h,z);Gb.rotation.order='YXZ';Gb.rotation.set(-.42,Math.PI/2,0);G.add(Gb);
        const po=i?wd:gd,ph=o.L+o.h+.1;[-1,1].forEach(k=>{add(new T.CylinderGeometry(.07,.07,ph,8),po,k*(o.w/2+.04),ph/2,-.06,Gb);add(new T.SphereGeometry(.12,10,8),i?M(PC[i],{metalness:.4,roughness:.3}):gd,k*(o.w/2+.04),ph+.08,-.06,Gb)});
        const pl=new T.Mesh(new T.PlaneGeometry(o.w,o.h),rkMat(i,r));pl.position.set(0,o.L+o.h/2,0);Gb.add(pl);
        if(!i){const cr=new T.Group();cr.position.set(0,o.L+o.h+.3,-.04);Gb.add(cr);add(new T.CylinderGeometry(.38,.42,.24,14,1,true),M(0xf0bf2a,{metalness:.3,roughness:.35,side:T.DoubleSide}),0,0,0,cr);
          for(let k=0;k<5;k++){const a=k/5*Math.PI*2;add(new T.ConeGeometry(.09,.28,6),gd,Math.cos(a)*.38,.24,Math.sin(a)*.38,cr);add(new T.SphereGeometry(.055,8,6),M(0xff3b5c,{metalness:.2,roughness:.3}),Math.cos(a)*.41,.04,Math.sin(a)*.41,cr)}}});
      [[2.6,-3],[2.6,3]].forEach(([x,z])=>{add(new T.CylinderGeometry(.06,.06,1.6,6),M(0x333333),x,.8,z,G);const b=add(new T.SphereGeometry(.17,10,8),new T.MeshBasicMaterial({color:night?0xffe08a:0xfff6d8}),x,1.65,z,G);b.castShadow=false});
      for(let k=0;k<10;k++){const a=k*1.7,x=-3.6+(k%5)*.15,z=-3+k*.65;add(new T.SphereGeometry(.12,8,6),M([0xff4f7a,0xffd23f,0xc58bff,0xff8c42][k%4]),x+.2,.18,z,G)}
      lbl(G,'🏅 حديقة الأبطال',7.3,'#8a5a00')}
    // 🏛️ مضيف الشيخ: ديوان بقناطر وقبّة خضراء، بابه نحو الشارع، سجّادة ومقاعد
    {const G=new T.Group();G.position.set(-30,0,-51);G.userData.act='shkM';S.add(G);
      const wall=M(night?0xcdbf9e:0xf4e7c8),arch=M(night?0x2a2a2a:0x5b3a1e),grn=M(0x1f8a5a,{metalness:.3,roughness:.4});
      box(6.4,.3,5,M(night?0x8a806a:0xcbb991),0,.15,0,G);box(6,2.6,4.6,wall,0,1.6,0,G);box(6.2,.18,4.8,gd,0,2.95,0,G);
      for(let x=-2.3;x<=2.31;x+=.9)[-1,1].forEach(k=>{box(.5,.9,.06,arch,x,1.4,k*2.32,G);const a=add(new T.CircleGeometry(.25,12,0,Math.PI),arch,x,1.85,k*2.33,G);if(k<0)a.rotation.y=Math.PI});
      [-1.2,1.2].forEach(z=>{box(.06,.9,.5,arch,3.02,1.4,z,G);const a=add(new T.CircleGeometry(.25,12,0,Math.PI),arch,3.03,1.85,z,G);a.rotation.y=Math.PI/2});
      box(.08,1.6,1,M(0x6b3f1f),3.02,1.1,0,G);{const a=add(new T.CircleGeometry(.5,16,0,Math.PI),M(0x6b3f1f),3.03,1.9,0,G);a.rotation.y=Math.PI/2}
      add(new T.CylinderGeometry(1.1,1.15,.5,20),wall,0,3.3,0,G);add(new T.SphereGeometry(1.1,20,14,0,Math.PI*2,0,Math.PI/2),grn,0,3.55,0,G);add(new T.ConeGeometry(.07,.45,8),gd,0,4.85,0,G);
      box(1.8,.03,1.4,M(0xb3262b),3.9,.04,0,G);box(1.6,.035,1.2,M(0xe8b84a),3.9,.05,0,G);
      [-1.6,1.6].forEach(z=>{box(1.4,.12,.45,wd,3.9,.45,z,G);[-.55,.55].forEach(x=>box(.08,.4,.4,wd,3.9+x,.2,z,G))});
      [-1.9,1.9].forEach(z=>{const l=add(new T.CylinderGeometry(.12,.12,.3,6),new T.MeshBasicMaterial({color:0xffcf6a}),3.2,2.2,z,G);l.castShadow=false});
      lbl(G,'🏛️ مضيف الشيخ',5.6,'#0b4d30')}
    // 🌳 شجرة المشتركين: ورقة لكل طفل، ثمرة لكل من حفظ سورة (من voices/st)
    {const G=new T.Group();G.position.set(-35.6,0,-45.8);G.userData.act='shkT';S.add(G);const st=SHK_D.st||{},n=Math.max(0,st.n|0),hz=Math.max(0,st.hz|0);
      add(new T.CylinderGeometry(.45,.75,3.6,10),M(0x6b4423,{flatShading:true}),0,1.8,0,G);
      [[0,4.6,0,2.2],[1.4,4,.6,1.5],[-1.3,4.1,-.4,1.6],[.3,4.2,-1.4,1.5],[-.4,4.3,1.4,1.5],[0,5.7,0,1.4]].forEach(([x,y,z,r],i)=>add(new T.IcosahedronGeometry(r,1),M(i%2?(night?0x2f6f34:0x4caf50):(night?0x285f2c:0x3d9a40),{flatShading:true}),x,y,z,G));
      box(3.2,.25,3.2,M(night?0x7a6a50:0xc9b48a),0,.12,0,G);
      const NL=Math.min(500,n),NF=Math.min(150,hz);let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
      const pt=()=>{const a=rnd()*Math.PI*2,u=rnd()*.9+.05,r=2.4,y=4.6+(u*2-1)*1.7,q=Math.sqrt(Math.max(0,1-((y-4.6)/2.4)**2))*r;return [Math.cos(a)*q,y,Math.sin(a)*q]},dm=new T.Object3D();
      if(NL){const L=new T.InstancedMesh(new T.IcosahedronGeometry(.16,0),M(night?0x5fbf5a:0x8ee86a,{flatShading:true}),NL);for(let i=0;i<NL;i++){const [x,y,z]=pt();dm.position.set(x,y,z);dm.rotation.set(rnd()*3,rnd()*3,0);dm.updateMatrix();L.setMatrixAt(i,dm.matrix)}G.add(L)}
      if(NF){const F=new T.InstancedMesh(new T.SphereGeometry(.17,8,6),M(0xe8322c,{roughness:.4}),NF);for(let i=0;i<NF;i++){const [x,y,z]=pt();dm.position.set(x*1.04,y,z*1.04);dm.rotation.set(0,0,0);dm.updateMatrix();F.setMatrixAt(i,dm.matrix)}G.add(F)}
      lbl(G,n?`🌳 ${arn(n)} طفل · 🍎 ${arn(hz)} حافظ`:'🌳 شجرة المشتركين',7.6,'#1f5a22')}}
  // أشجار المدينة (العطشى عليها 💧)
  const th=thirsty(),trees=[];
  TREES.forEach(([x,z],i)=>{const G=new T.Group();G.position.set(x,0,z);G.userData.t=i;S.add(G);tree(0,0,G);trees[i]=G;
    if(!V&&th.includes(i)&&!D.tr[i])mark(G,'💧','#3b9be0',3.3,0,.9)});
  // نفايات اليوم
  const lit=[];(V?[]:litter()).forEach(i=>{if(D.lt[i])return;const [x,z]=LITTER[i],G=new T.Group();G.position.set(x,0,z);G.userData.l=i;S.add(G);
    add(new T.SphereGeometry(.18,6,5),M(0xf4f4f4),-.15,.16,0,G);add(new T.CylinderGeometry(.1,.1,.3,8),M(0xd94040),.2,.1,.1,G).rotation.z=Math.PI/2;
    add(new T.BoxGeometry(.3,.04,.22),M(0xc9a774),0,.03,-.2,G);mark(G,'🧹','#8a6dd6',1.2,0,.8);lit[i]=G});
  if(!V)LITTER.forEach((q,i)=>{const [x,z]=binP(i),B0=new T.Group();B0.position.set(x,0,z);S.add(B0);const gm=M(0x2f8f5b),dm=M(0x23704a);
    add(new T.CylinderGeometry(.22,.18,.62,12),gm,0,.31,0,B0);add(new T.CylinderGeometry(.245,.245,.07,12),dm,0,.65,0,B0);add(new T.BoxGeometry(.12,.04,.04),dm,0,.71,0,B0);add(new T.BoxGeometry(.2,.2,.01),M(0xffffff),0,.36,.2,B0)});
  // القطة العطشى (إذا بُني السبيل)
  let cat=null,fmW=null,cfG=null,gfG=null;if(!V&&LV('s')>=1&&!D.cat){cat=new T.Group();cat.position.set(CAT[0],0,CAT[1]);cat.userData.cat=1;S.add(cat);const fur=M(0xf2a65a),dk=M(0x333333);
    const b=add(new T.SphereGeometry(.28,10,8),fur,0,.3,0,cat);b.scale.set(1,.85,1.4);add(new T.SphereGeometry(.2,10,8),fur,0,.55,.35,cat);
    [-.1,.1].forEach(x=>{add(new T.ConeGeometry(.07,.15,4),fur,x,.75,.35,cat);add(new T.SphereGeometry(.03,6,4),dk,x,.58,.53,cat)});
    const tl=add(new T.CylinderGeometry(.04,.04,.5,6),fur,0,.5,-.45,cat);tl.rotation.x=-.6;
    add(new T.CylinderGeometry(.18,.14,.08,12),M(0x9aa8b0),0,.04,.75,cat);mark(cat,'🐱','#f08a3a',1.4,0,.9)}
  // (v12.1) 🐄 مزرعة بجانب البيت: بقرتان ودجاجات وحوض ماء وحظيرة. الطفل يطعم البقر والدجاج ويسقيها كل يوم (💎2 لكل عمل)
  {const FM=V?{}:(D.fm||{}),F=new T.Group();F.position.set(FARM[0],0,FARM[1]);F.userData.fk='any';S.add(F);
    const dirt=add(new T.PlaneGeometry(6,6.4),M(night?0x9c8a5c:0xd9c28a),0,.02,0,F);dirt.rotation.x=-Math.PI/2;dirt.castShadow=false;
    const fw=M(0xf4efe4);
    for(let x=-3;x<=3.01;x+=.6){box(.1,.75,.1,fw,x,.37,-3.2,F);if(Math.abs(x)>.75)box(.1,.75,.1,fw,x,.37,3.2,F)}
    for(let z=-3.2;z<=3.21;z+=.64){box(.1,.75,.1,fw,-3,.37,z,F);box(.1,.75,.1,fw,3,.37,z,F)}
    [.3,.6].forEach(y=>{box(6,.07,.07,fw,0,y,-3.2,F);box(.07,.07,6.4,fw,-3,y,0,F);box(.07,.07,6.4,fw,3,y,0,F);[-1,1].forEach(k=>box(2.25,.07,.07,fw,k*1.875,y,3.2,F))});
    // الحظيرة الحمراء
    const red=M(0xc0392b);box(2.4,1.7,1.6,red,1.3,.85,-2.2,F);prism(2.7,.9,1.8,M(0x8e2b22),1.3,1.7,-2.2,F);
    box(.9,1.1,.06,fw,1.3,.55,-1.38,F);[.9,-.9].forEach(r=>{const b=box(1.3,.08,.04,red,1.3,.55,-1.34,F);b.rotation.z=r});
    // قنّ الدجاج
    [[-2.4,-2.6],[-1.5,-2.6],[-2.4,-2],[-1.5,-2]].forEach(([x,z])=>box(.08,.45,.08,wood,x,.22,z,F));
    box(1.1,.6,.8,M(0xe0b070),-1.95,.75,-2.3,F);prism(1.3,.45,1,M(0xb5652b),-1.95,1.05,-2.3,F);
    const rp=box(.3,.04,.8,wood,-1.95,.25,-1.6,F);rp.rotation.x=.6;
    // قشّ
    [[2.4,-.3],[2.4,.45]].forEach(([x,z])=>{const h=add(new T.CylinderGeometry(.35,.35,.7,14),M(0xe8c25a),x,.35,z,F);h.rotation.x=Math.PI/2});
    // حوض الماء
    const WT=new T.Group();WT.position.set(.2,0,-.9);WT.userData.fk='wat';F.add(WT);box(1.5,.32,.5,wood,0,.16,0,WT);
    const wl=add(new T.PlaneGeometry(1.3,.32),FM.wat?water:M(0x6b4a2a),0,FM.wat?.3:.2,0,WT);wl.rotation.x=-Math.PI/2;wl.castShadow=false;fmW={wl,y:.3,m:water};
    if(!V&&!FM.wat){mark(WT,'💧','#3b9be0',1.5,0,.85);fmW.mk=marks[marks.length-1]}
    // (v13.5) حيوانات أكثر واقعية (طلب الشيخ): أجسام مستديرة، بقرة هولشتاين بيضاء ببقع سوداء وضرع، وبقرة بنية بغرّة بيضاء، تَرعيان العشب وتحرّكان الذيل والأذنين
    const ell=(r,sx,sy,sz,mat,x,y,z,p)=>{const m=add(new T.SphereGeometry(r,18,14),mat,x,y,z,p);m.scale.set(sx,sy,sz);return m};
    const CW=new T.Group();CW.position.set(1.4,0,.9);CW.userData.fk='cow';F.add(CW);
    function cow(x,z,ry,brown,ph){const C=new T.Group();C.position.set(x,0,z);C.rotation.y=ry;C.scale.setScalar(.85);CW.add(C);
      const base=M(brown?0x8a4b25:0xf7f4ee,{roughness:.92}),spot=M(brown?0xf4eee2:0x1e1e1e,{roughness:.92}),pk=M(0xf1a7b0,{roughness:.7}),
        hoof=M(0x2a2018),horn=M(0xe8dcc0,{roughness:.5}),dk=M(0x111111,{roughness:.3});
      // الجسم: برميل + صدر + ورك
      ell(.5,.84,.82,1.55,base,0,1,0,C);ell(.36,.98,.95,1.1,base,0,.99,.42,C);ell(.36,1.02,.95,1.1,base,0,.99,-.45,C);
      if(!brown)[[.3,1.12,.25,.24,1],[-.3,1.05,-.3,.26,1],[-.31,1.2,.42,.18,1],[.31,.98,-.56,.17,1],[0,1.38,-.3,.22,0]].forEach(([a,b,c,r,side])=>{const s=ell(r,side?.55:1.3,side?1:.45,1.3,spot,a,b,c,C);s.castShadow=false});
      else{const s=ell(.3,.9,.45,1.4,spot,0,.68,0,C);s.castShadow=false}
      // الرقبة والرأس
      const nk=ell(.25,1,1,1.4,base,0,1.22,.82,C);nk.rotation.x=-.5;
      const H=new T.Group();H.position.set(0,1.32,1.02);C.add(H);
      const sk=ell(.2,1,1.05,1.3,base,0,0,.05,H);sk.rotation.x=.45;
      if(brown){const bl=ell(.1,.8,1.2,1.1,spot,0,.06,.2,H);bl.rotation.x=.45}
      ell(.15,1.15,.85,.9,pk,0,-.17,.28,H);
      [-.06,.06].forEach(a=>ell(.026,1,1,1,dk,a,-.16,.41,H));
      [-1,1].forEach(k=>{ell(.042,1,1,1,dk,k*.14,.06,.13,H);const e=ell(.08,1.6,.4,1,base,k*.25,.1,-.04,H);e.rotation.z=k*.3;e.userData.k=k;H.userData['e'+k]=e;
        const hr=add(new T.ConeGeometry(.03,.15,8),horn,k*.12,.2,-.04,H);hr.rotation.z=-k*.55});
      // الأرجل والحوافر
      [[-.22,.45],[.22,.45],[-.22,-.48],[.22,-.48]].forEach(([a,b])=>{ell(.13,1,1.6,1,base,a,.78,b,C);
        add(new T.CylinderGeometry(.075,.065,.62,10),base,a,.38,b,C);add(new T.CylinderGeometry(.08,.085,.1,10),hoof,a,.05,b,C)});
      if(!brown){ell(.15,1.2,.8,1,pk,0,.62,-.35,C);[[-.06,-.29],[.06,-.29],[-.06,-.41],[.06,-.41]].forEach(([a,b])=>add(new T.CylinderGeometry(.022,.018,.1,6),pk,a,.49,b,C))}
      // الذيل
      const TL=new T.Group();TL.position.set(0,1.22,-.78);C.add(TL);add(new T.CylinderGeometry(.022,.018,.75,6),base,0,-.37,0,TL);ell(.055,1,2.2,1,brown?dk:spot,0,-.78,0,TL);
      anim.push(t=>{const g=Math.max(0,Math.sin(t*.18+ph));H.rotation.x=.1+g*.95;H.position.y=1.32-g*.25;nk.rotation.x=-.5+g*.35;
        TL.rotation.z=Math.sin(t*1.2+ph)*.28;TL.rotation.x=.12;const f=Math.max(0,Math.sin(t*2.3+ph*2))**8*.5;H.userData.e1.rotation.x=f;H.userData['e-1'].rotation.x=-f})}
    cow(-.5,-.25,-2.5,false,0);cow(.35,1.2,-1.4,true,2.2); /* (v48.5) كان رأس البنّية داخل رقبة البيضاء */
    if(FM.cow){const hy=add(new T.SphereGeometry(.5,12,8),M(0xe8c25a),-.85,.12,1.35,CW);hy.scale.set(1.3,.35,.9)}
    if(!V&&!FM.cow)mark(CW,'🌾','#d9961e',2.5,0,.95);
    // الدجاج والديك: أجنحة وذيل مروحي وعرف ودلّاية حمراء، تتجوّل وتنقر الأرض
    const HN=new T.Group();HN.position.set(-1.6,0,.4);HN.userData.fk='hen';F.add(HN);
    [[0xa0522d,0x7a3b1c,0],[0xf5f2ea,0xe6e1d4,0],[0xc0642c,0x8c3f1a,0],[0xd9772b,0x9c3d12,1]].forEach(([c,wc,roo],i)=>{
      const Hn=new T.Group(),b=M(c,{roughness:.95}),wg=M(wc,{roughness:.95}),red=M(0xd8262b,{roughness:.6}),yl=M(0xf2a516,{roughness:.6}),dk=M(0x111111,{roughness:.3});
      Hn.position.set(-.6+i*.45,0,-.8+(i%2)*1.1);Hn.userData.mv=1;Hn.userData.sh=.26;HN.add(Hn);
      const Bd=new T.Group();Bd.userData.mv=1;Bd.position.y=.32;Bd.rotation.x=-.15;Hn.add(Bd);
      ell(.2,.85,.85,1.15,b,0,0,0,Bd);ell(.15,.9,1,1,b,0,.02,.14,Bd);
      [-1,1].forEach(k=>{const w=ell(.15,.35,.7,1.15,wg,k*.15,.02,-.03,Bd);w.rotation.y=k*.08});
      const n=roo?5:3,tc=roo?M(0x1d3b2a,{roughness:.4,metalness:.2}):wg;
      for(let j=0;j<n;j++){const f=ell(.12,.25,roo?1.7:1,.5,tc,(j-(n-1)/2)*.04,.15,-.22,Bd);f.rotation.x=-.55;f.rotation.z=(j-(n-1)/2)*.28}
      const nk=ell(.085,1,1.5,1,b,0,.47,.15,Hn);nk.userData.mv=1;
      const hd=new T.Group();hd.userData.mv=1;hd.position.set(0,.6,.2);Hn.add(hd);ell(.1,.9,1,1,b,0,0,0,hd);
      const cn=roo?4:3,cr=roo?.045:.032;for(let j=0;j<cn;j++)ell(cr,.6,1,1,red,0,.1+(j%2?.01:0),-.04+j*.035,hd);
      ell(roo?.045:.032,.8,1.5,.8,red,0,-.09,.08,hd);
      const bk=add(new T.ConeGeometry(.03,.08,8),yl,0,-.01,.12,hd);bk.rotation.x=Math.PI/2;
      [-.07,.07].forEach(a=>ell(.018,1,1,1,dk,a,.03,.05,hd));
      [-.06,.06].forEach(a=>{add(new T.CylinderGeometry(.015,.015,.2,5),yl,a,.1,0,Hn);[-.45,0,.45].forEach(r=>{const t=add(new T.BoxGeometry(.015,.01,.09),yl,a+Math.sin(r)*.04,.01,.04,Hn);t.rotation.y=r})});
      Hn.scale.setScalar(roo?1.3:1.1);
      let tx=Hn.position.x,tz=Hn.position.z,w=Math.random()*2;
      const pose=p=>{hd.position.y=.6-p*.3;hd.position.z=.2+p*.14;hd.rotation.x=p*1.1;nk.position.y=.47-p*.15;nk.position.z=.15+p*.07;Bd.rotation.x=-.15+p*.2};
      anim.push((t,dt)=>{if(w>0){w-=dt;pose(Math.max(0,Math.sin(t*2.5+i))**2);return}pose(0);
        const dx=tx-Hn.position.x,dz=tz-Hn.position.z,d=Math.hypot(dx,dz);
        if(d<.05){w=1+Math.random()*2.5;tx=-1+Math.random()*1.9;tz=-1.9+Math.random()*3;return}
        const sp=Math.min(d,dt*.7);Hn.position.x+=dx/d*sp;Hn.position.z+=dz/d*sp;Hn.rotation.y=Math.atan2(dx,dz);hd.position.z=.2+Math.sin(t*7+i)*.03;Hn.position.y=Math.abs(Math.sin(t*5+i))*.02})});
    if(FM.hen)for(let i=0;i<18;i++){const s=add(new T.SphereGeometry(.04,5,4),M(0xffd23f),(Math.random()-.5)*1.6,.05,(Math.random()-.5)*2,HN);s.castShadow=false}
    if(!V&&!FM.hen)mark(HN,'🌽','#e0a020',1.7,0,.9);
    const fl=textSprite(T,V?'🐄 المزرعة':'🐄 مزرعتي','rgba(255,255,255,.92)','#5a4a1a');fl.scale.set(3.4,.74,1);fl.position.set(1.3,3.2,-2.2);if(V)F.add(fl)}
  // ================= (v13.7) اقتراحات تجميل المدينة (وافق عليها الشيخ) =================
  const ell=(r,sx,sy,sz,mat,x,y,z,p)=>{const m=add(new T.SphereGeometry(r,14,10),mat,x,y,z,p);m.scale.set(sx,sy,sz);return m};
  const flat=(m)=>{m.rotation.x=-Math.PI/2;m.castShadow=false;return m};
  const stripes=(c1,c2)=>{const cv=document.createElement('canvas');cv.width=64;cv.height=8;const x=cv.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=i%2?c2:c1;x.fillRect(i*8,0,8,8)}return new T.CanvasTexture(cv)};
  const label=(t,x,y,z,sc,p)=>{const l=textSprite(T,t,'rgba(255,255,255,.92)','#5a4a1a');l.scale.set(4.4*(sc||.7),.96*(sc||.7),1);l.position.set(x,y,z);(p||S).add(l);return l};
  // ---- 🌊 النهر: من الجبال غربًا إلى البحر شرقًا، يمرّ تحت جسر الطريق، وعليه جسر خشبي للمشاة ----
  {const wm=M(night?0x24507a:0x4aa8dc,{roughness:.1,metalness:.2,emissive:night?0x0d2a44:0x0b3550,emissiveIntensity:.35});
    [[-62,-3],[3,23]].forEach(([a,b])=>flat(add(new T.PlaneGeometry(b-a,RVW),wm,(a+b)/2,.035,RVZ)));
    const bank=M(night?0x8f8463:0xcdbb8a),stn=M(0x9aa0a6,{roughness:.95});
    [-1,1].forEach(k=>[[-62,-3.1],[3.1,21]].forEach(([a,b])=>{const e=box(b-a,.12,.32,bank,(a+b)/2,.06,RVZ+k*(RVW/2+.12));e.castShadow=false}));
    for(let i=0;i<26;i++){const x=-58+i*3.1+(i*7%3),k=i%2?1:-1;if(Math.abs(x)<4||Math.abs(x+9)<1.4)continue;const s=ell(.22+(i%3)*.06,1.3,.55,1,stn,x,.08,RVZ+k*(RVW/2+.3));s.castShadow=false}
    // قصب وبردي على الضفّتين
    const reed=M(0x5d8f3a),cat=M(0x6b4423);
    for(let i=0;i<22;i++){const x=-50+i*3.3+(i*13%4)*.4,k=i%3?1:-1;if(Math.abs(x)<4.5||Math.abs(x+9)<2||x>17||k<0&&x>-24.4&&x<-17.6)continue; /* (v48.5) لا قصب داخل المشحوف الراسي */
      for(let j=0;j<4;j++){const h=.8+((i+j)%3)*.25,dx=(j-1.5)*.13,r=add(new T.CylinderGeometry(.018,.025,h,4),reed,x+dx,h/2,RVZ+k*(RVW/2-.05)+(j%2)*.1);r.rotation.z=(j-1.5)*.08;
        if(j%2===0){const c=add(new T.CylinderGeometry(.045,.045,.22,6),cat,x+dx+Math.sin((j-1.5)*.08)*-h/2,h,RVZ+k*(RVW/2-.05));c.castShadow=false}}}
    // أوراق زنبق على الماء
    const lily=M(0x3f9a3c,{side:T.DoubleSide}),lp=M(0xff9ec7);
    [[-20,.6],[-16,-.8],[-13.5,.9],[-4.8,-.7],[7,.8],[11,-.6],[15,.7]].forEach(([x,dz],i)=>{flat(add(new T.CircleGeometry(.32,12,.3,5.7),lily,x,.045,RVZ+dz));if(i%2===0)ell(.08,1,.6,1,lp,x+.08,.08,RVZ+dz)});
    // تموّجات الماء تتحرّك مع التيار
    for(let i=0;i<10;i++){const r=new T.Mesh(new T.PlaneGeometry(.9,.05),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));flat(r);S.add(r);
      const z=RVZ+((i*37)%10/10-.5)*2.4,x0=-40+i*6;anim.push(t=>{let x=x0+(t*.6)%60;if(Math.abs(x)<3.2)x+=6.4;r.position.set(fX(x>22?x-62:x),.05,z);r.material.opacity=.25+.25*Math.sin(t*1.5+i)})}
    // جسر الطريق: حاجزان حجريان وأعمدة إنارة صغيرة
    // (v13.9) الحاجزان على جانبي الطريق بطول الجسر (لا يقطعان الشارع)، مع أعمدة في الأطراف والوسط وواجهة حجرية فوق الماء
    const brg=M(night?0xbfb6a2:0xe6dcc6),BL=RVW+1.4;[-1,1].forEach(k=>{const x=k*3.05;box(.2,.5,BL,brg,x,.25,RVZ);[-1,0,1].forEach(j=>box(.34,.72,.34,brg,x,.36,RVZ+j*BL/2));
      const f=box(.12,.4,RVW+.2,M(0x8f8a80),k*3.2,-.02,RVZ);f.castShadow=false});
    // الجسر الخشبي المقوّس للمشاة
    const wd=M(0xa0703c),wd2=M(0x7a5230);for(let i=0;i<=12;i++){const z=RVZ-2.3+i*4.6/12,y=.15+.6*Math.sin(Math.PI*i/12),pk=box(1.5,.08,.42,i%2?wd:wd2,FBX,y,z);pk.rotation.x=-Math.atan(.6*Math.PI/4.6*Math.cos(Math.PI*i/12))}
    [-1,1].forEach(k=>{for(let i=0;i<=6;i++){const z=RVZ-2.3+i*4.6/6,y=.15+.6*Math.sin(Math.PI*i/6);box(.07,.6,.07,wd2,FBX+k*.72,y+.3,z)}
      for(let i=0;i<6;i++){const z1=RVZ-2.3+i*4.6/6,z2=z1+4.6/6,y1=.75+.6*Math.sin(Math.PI*i/6),y2=.75+.6*Math.sin(Math.PI*(i+1)/6),r=box(.06,.06,Math.hypot(z2-z1,y2-y1),wd,FBX+k*.72,(y1+y2)/2,(z1+z2)/2);r.rotation.x=-Math.atan2(y2-y1,z2-z1)}});
    // قارب تجديف صغير
    const BT=new T.Group();BT.userData.mv=1;S.add(BT);box(.8,.3,1.8,M(0xc0563b),0,.15,0,BT);box(.66,.06,1.6,M(0xe9d8b4),0,.28,0,BT);box(.7,.05,.2,wd,0,.32,.2,BT);
    [-1,1].forEach(k=>{const o=box(.05,.05,1.4,wd2,k*.55,.3,.2,BT);o.rotation.y=k*.5});
    anim.push(t=>{BT.position.set(fX(15+Math.sin(t*.05)*2.8),Math.sin(t*1.1)*.04,RVZ+.4);BT.rotation.z=Math.sin(t*.9)*.05;BT.rotation.y=Math.PI/2+Math.cos(t*.05)*.15})}
  // ---- 🦆 البطّ: أمّ وصغارها وبطّتان؛ عند الإطعام تسبح نحو الطفل ----
  {const DK=new T.Group();DK.userData.act='ducks';S.add(DK);const call=S.userData.duckCall={on:0,x:FBX+1.8,z:RVZ-1};
    const mk=(c,head,s,i)=>{const G=new T.Group();G.scale.setScalar(s);G.userData.mv=1;DK.add(G);const b=M(c,{roughness:.8}),h=M(head,{roughness:.6}),yl=M(0xf2a516);
      ell(.24,.85,.6,1.25,b,0,.14,0,G);const tl=ell(.1,.6,.5,1,b,0,.24,-.28,G);tl.rotation.x=-.6;ell(.13,1,1,1,h,0,.42,.2,G);
      const bk=ell(.07,1.1,.4,1.4,yl,0,.39,.36,G);[-.07,.07].forEach(a=>ell(.022,1,1,1,M(0x111111),a,.46,.29,G));
      [-1,1].forEach(k=>{const w=ell(.14,.3,.5,1.1,M(new T.Color(c).multiplyScalar(.82).getHex()),k*.17,.18,-.02,G);w.rotation.y=k*.1});
      const st={G,a:i*1.3,ox:(i%3-1)*.5,oz:((i>>1)%2-.5)*.6,k:i};return st};
    const ds=[mk(0x8a6a4a,0x1f6b3a,1.1,0),mk(0xffe066,0xffe066,.55,1),mk(0xffe066,0xffe066,.55,2),mk(0xffe066,0xffe066,.55,3),mk(0xf5f2ea,0xf5f2ea,1,4),mk(0x8a6a4a,0x6b4a2a,1,5)];
    if(!V&&!D.duck){mark(DK,'🦆','#2f9fd0',1.4,0,.9);const dm=marks[marks.length-1];dm.position.set(FBX+2.2,1.4,RVZ-.6);S.userData.duckMark=dm}
    anim.push((t,dt)=>{ds.forEach((d,i)=>{const G=d.G;let x,z;
      if(call.on>0&&i<5){x=call.x+d.ox*1.4;z=call.z+.55+d.oz*.8;}
      else{const a=t*.12+d.a*(i<4?.15:1),cx=i<4?-13:i===4?8:-24,rx=i<4?4:3;x=cx+Math.cos(a)*rx+(i<4&&i>0?-Math.cos(a)*.0:0)-(i>0&&i<4?Math.sin(a)*(.5+i*.45):0);z=RVZ+Math.sin(a*1.7)*.6+(i>0&&i<4?(i%2?.25:-.25):0)}
      x=fX(x);const dx=x-G.position.x,dz=z-G.position.z,dd=Math.hypot(dx,dz);if(dd>.02){const sp=Math.min(dd,dt*(call.on>0?1.6:.8));G.position.x+=dx/dd*sp;G.position.z+=dz/dd*sp;const ta=Math.atan2(dx,dz);let da=ta-G.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));G.rotation.y+=da*Math.min(1,dt*4)}
      G.position.y=.04+Math.sin(t*2+i)*.02;G.rotation.z=Math.sin(t*1.7+i)*.05});if(call.on>0)call.on-=dt});
    ds.forEach((d,i)=>{d.G.position.set(i<4?-13-i*.6:i===4?8:-24,0,RVZ)})}
  // ---- 🏪 سوق المدينة: ثلاثة دكاكين بمظلّات مخطّطة (خبّاز، فاكهة، حلويات) ----
  {const pav=M(night?0xa49c8c:0xe8dcc4);flat(add(new T.PlaneGeometry(7,14),pav,MKX+2.4,.016,-20.5));
    MKT.forEach(([k,z,c1,c2,nm])=>{const G=new T.Group();G.position.set(MKX+1.4,0,z);G.userData.act='mk_'+k;S.add(G);
      const wd=M(0x9a6a3a),wd2=M(0x7a4f2a);box(1.1,.9,3,wd,0,.45,0,G);box(1.2,.08,3.1,wd2,0,.92,0,G);
      [[-.55,-1.45],[-.55,1.45],[1.4,-1.45],[1.4,1.45]].forEach(([x,zz])=>box(.1,2.4,.1,wd2,x,1.2,zz,G));
      const aw=new T.Mesh(new T.BoxGeometry(2.4,.06,3.4),new T.MeshStandardMaterial({map:stripes(c1,c2),roughness:.8}));aw.position.set(.4,2.45,0);aw.rotation.z=.22;aw.castShadow=true;G.add(aw);
      const vl=new T.Mesh(new T.BoxGeometry(.04,.3,3.4),new T.MeshStandardMaterial({map:stripes(c1,c2),roughness:.8}));vl.position.set(-.78,2.12,0);G.add(vl);
      box(.08,1.4,3,wd2,1.45,1.6,0,G);
      if(k==='bak'){const br=M(0xd9a05b),br2=M(0xc98a45);for(let i=0;i<7;i++){const l=ell(.17,1,.55,1.8,i%2?br:br2,-.25+(i%2)*.3,1.05,-1.1+i*.36,G);l.rotation.y=.3}
        for(let i=0;i<4;i++){const f=add(new T.CylinderGeometry(.26,.26,.05,16),M(0xe8c27a),.25,1.0+i*.055,.95,G)}
        const ov=ell(.8,1,.8,1,M(0xb5652b),1.0,.35,-.9,G);ov.material.color.setHex(0xc9744a);box(.5,.45,.1,M(0x2a1a10),.2,.35,-.9,G)}
      if(k==='fru'){const crt=(x,zz,col,r,n)=>{box(.5,.22,.6,wd,x,1.07,zz,G);for(let i=0;i<n;i++)ell(r,1,1,1,M(col,{roughness:.5}),x-.15+(i%3)*.15,1.22+Math.floor(i/6)*.08,zz-.2+(Math.floor(i/3)%2)*.4,G)};
        crt(-.2,-1.05,0xff9a1f,.08,9);crt(-.2,-.35,0xd62828,.08,9);crt(-.2,.35,0xffd23f,.07,9);crt(-.2,1.05,0x7cc242,.08,9);
        [[.8,-.9],[1.05,-.5],[.85,-.1]].forEach(([x,zz])=>ell(.3,1,.85,1.25,M(0x2f7d32),x,.27,zz,G));
        for(let i=0;i<8;i++)ell(.05,1,1,1,M(0x6a2a8a),.95+(i%3)*.06,1.0-Math.floor(i/3)*.07,1,G)}
      if(k==='swe'){const cols=[0xff6b8a,0xffd23f,0x8f6bff,0x4fc3ff,0x7be37b,0xff9f43];for(let j=0;j<3;j++){add(new T.CylinderGeometry(.42,.42,.05,20),M(0xd8d8d8,{metalness:.6,roughness:.3}),-.15,.97,-1+j,G);
          for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=.25,b=box(.12,.08,.12,M(j===1?0xd9a05b:cols[(i+j)%6]),-.15+Math.cos(a)*r*(i%2?.5:1),1.04,-1+j+Math.sin(a)*r*(i%2?.5:1),G);b.rotation.y=a}}
        [-.9,.9].forEach(zz=>{add(new T.CylinderGeometry(.14,.14,.4,12),M(0xbfe6ff,{transparent:true,opacity:.6,roughness:.1}),1.2,1.3,zz,G);for(let i=0;i<6;i++)ell(.05,1,1,1,M(cols[i]),1.2+(i%2-.5)*.1,1.18+Math.floor(i/2)*.1,zz,G)})}
      label(nm,.4,3.3,0,.62,G);if(!V&&!(D.mk&&D.mk[k])){mark(G,'⭐','#f0a020',4,0,.8);(S.userData.mkMark=S.userData.mkMark||{})[k]=marks[marks.length-1]}});
    }
  // ---- ⛲ ساحة النافورة قرب الجامع: نافورة ومقاعد وحمام ----
  {const P=new T.Group();P.position.set(PLZ[0],0,PLZ[1]);P.userData.act='plaza';S.add(P);const st=M(night?0xb4ab98:0xeae0cb),st2=M(night?0x9a917e:0xd4c7a8);
    flat(add(new T.CircleGeometry(3.4,40),st,0,.018,0,P));const rg=flat(add(new T.RingGeometry(2.2,2.45,40),st2,0,.022,0,P));
    add(new T.CylinderGeometry(1.45,1.55,.42,28),st2,0,.21,0,P);const w=flat(add(new T.CircleGeometry(1.32,28),M(0x5fb8e8,{roughness:.1,metalness:.2,emissive:night?0x1d4e7e:0x0b3550,emissiveIntensity:.4}),0,.38,0,P));
    add(new T.CylinderGeometry(.16,.22,1.2,12),st,0,.9,0,P);add(new T.CylinderGeometry(.62,.2,.22,20),st,0,1.45,0,P);add(new T.CylinderGeometry(.08,.12,.5,10),st,0,1.75,0,P);add(new T.CylinderGeometry(.28,.08,.12,14),st,0,2.02,0,P);
    // نوافير الماء: قطرات تتطاير وتسقط في الحوض
    const N=60,dm=new T.InstancedMesh(new T.SphereGeometry(.045,5,4),new T.MeshBasicMaterial({color:night?0x9fd0ff:0xd8f2ff}),N),o=new T.Object3D();dm.position.y=0;P.add(dm);
    anim.push(t=>{for(let i=0;i<N;i++){const top=i<20,u=((t*.55+i/N*3.1)%1),a=i*2.39,r=(top?.05+u*.55:.6+u*.75),y=top?2.08+u*.9-u*u*1.35:1.52+u*.25-u*u*1.35;
      o.position.set(Math.cos(a)*r,Math.max(.4,y),Math.sin(a)*r);o.updateMatrix();dm.setMatrixAt(i,o.matrix)}dm.instanceMatrix.needsUpdate=true});
    // (v15.9) 🌈 في الليل تضيء النافورة بألوان تتبدّل بهدوء
    if(night){const pl=new T.PointLight(0xff66aa,1.6,10,1.5);pl.position.set(0,1.3,0);P.add(pl);const cc=new T.Color(),wh=new T.Color(0xffffff);
      const bulbs=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;bulbs.push(add(new T.SphereGeometry(.09,8,6),new T.MeshBasicMaterial({color:0xffffff}),Math.cos(a)*1.45,.44,Math.sin(a)*1.45,P))}
      w.material.emissiveIntensity=.9;anim.push(t=>{cc.setHSL((t*.06)%1,.85,.58);pl.color.copy(cc);w.material.emissive.copy(cc);dm.material.color.copy(cc).lerp(wh,.45);bulbs.forEach((b,i)=>b.material.color.setHSL((t*.06+i/8)%1,.9,.62))})}
    // مقاعد
    const bw=M(0x8b5a2b),bm=M(0x3a3f45);[0,1,2,3].forEach(k=>{const a=k*Math.PI/2+Math.PI/4,G=new T.Group();G.position.set(Math.cos(a)*2.85,0,Math.sin(a)*2.85);G.rotation.y=-a-Math.PI/2;P.add(G);
      box(1.3,.07,.4,bw,0,.45,0,G);box(1.3,.35,.06,bw,0,.7,-.2,G);[-.55,.55].forEach(x=>box(.06,.45,.4,bm,x,.22,0,G))});
    // أحواض زهور
    [[-3,0],[3,0],[0,-3],[0,3]].forEach(([x,z],k)=>{if(k===3||k===0)return;/* (v48.5) الأيسر كان داخل أرض الجامع */add(new T.CylinderGeometry(.45,.5,.3,14),st2,x*1.08,.15,z*1.08,P);for(let i=0;i<7;i++)ell(.09,1,1,1,M([0xff5c8a,0xffd23f,0xffffff,0xb07cff][i%4]),x*1.08+Math.cos(i)*.25,.38,z*1.08+Math.sin(i)*.25,P)});
    // الحمام: يلتقط الحبّ على الأرض، ويطير إذا اقترب أحد ثم يعود
    const PG=S.userData.pigeons={fly:0};const pm=M(0x8e96a3),pm2=M(0x5d6470),pn=M(0x4f8a7a);const birds=[];
    for(let i=0;i<8;i++){const G=new T.Group();G.userData.mv=1;G.userData.sh=.17;P.add(G);ell(.14,.8,.75,1.3,pm,0,.16,0,G);ell(.09,1,1,1,pn,0,.3,.14,G);ell(.08,1,1,1,pm2,0,.38,.18,G);
      const bk=add(new T.ConeGeometry(.02,.06,5),M(0xdddddd),0,.37,.27,G);bk.rotation.x=Math.PI/2;const tl=ell(.07,.7,.25,1.2,pm2,0,.18,-.2,G);
      const w1=ell(.1,.25,.6,1.2,pm2,-.1,.2,-.02,G),w2=ell(.1,.25,.6,1.2,pm2,.1,.2,-.02,G);
      w1.userData.mv=w2.userData.mv=1;const s={G,w1,w2,hx:Math.cos(i*.8)*(1.9+(i%3)*.25),hz:Math.sin(i*.8)*(1.9+(i%3)*.25),ph:i};G.position.set(s.hx,0,s.hz);G.rotation.y=i;birds.push(s)}
    anim.push((t,dt)=>{if(PG.fly>0)PG.fly-=dt;birds.forEach((b,i)=>{const G=b.G;
      if(PG.fly>0){const k=Math.min(1,(6-PG.fly)/1.2),land=Math.min(1,PG.fly/1.2),h=Math.min(k,land),a=t*.6+i*.8;
        G.position.set(b.hx*(1-h)+Math.cos(a)*5*h,h*(6+i%3),b.hz*(1-h)+Math.sin(a)*5*h);G.rotation.y=-a;const f=Math.sin(t*14+i)*.9*h;b.w1.rotation.z=f+h*.3;b.w2.rotation.z=-f-h*.3}
      else{G.position.y=0;b.w1.rotation.z=b.w2.rotation.z=0;const p=Math.max(0,Math.sin(t*2+b.ph))**4;G.rotation.x=p*.5;if(Math.random()<dt*.3){b.hx+= (Math.random()-.5)*.6;b.hz+=(Math.random()-.5)*.6;const r=Math.hypot(b.hx,b.hz);if(r>2.6||r<1.7){b.hx*=2.1/r;b.hz*=2.1/r}}
        G.position.x+=(b.hx-G.position.x)*Math.min(1,dt*2);G.position.z+=(b.hz-G.position.z)*Math.min(1,dt*2)}})});
    }
  // ---- 🏠 بيوت الجيران خلف النهر (سقف مستوٍ بسياج وخزّان ماء)، والأيسر بيت جدّو ----
  // (v15.9) طلب الشيخ: شناشيل بغدادية — صار بيتا الجيران بطابقين، وفي الطابق العلوي شنشول خشبي بارز بزجاج ملوّن،
  // وأصص ورد على الشبابيك وستائر. لون البيت يختاره الطفل (CITY.hc)
  {[[-1,0xf3e3c3,'🏠 بيت جدّو','l'],[1,0xe6efe0,null,'r']].forEach(([k,c,nm,id])=>{const G=new T.Group();G.position.set(k*7,0,NBZ);G.rotation.y=k<0?Math.PI/2:-Math.PI/2;G.userData.act='nbh_'+id;S.add(G);
      const hc=!V&&CITY.hc&&CITY.hc[id]!=null?HCOL[CITY.hc[id]]:c;const wl=M(hc),tr2=M(0xd8c39a);box(3,2.3,3.2,wl,0,1.15,0,G);box(3.1,.12,3.3,tr2,0,2.36,0,G);
      box(3,1.9,3.2,wl,0,3.37,0,G);box(3.12,.12,3.32,tr2,0,4.38,0,G);
      [[0,1.6],[0,-1.6]].forEach(([x,z])=>box(3.1,.35,.08,tr2,x,4.6,z,G));[-1.5,1.5].forEach(x=>box(.08,.35,3.2,tr2,x,4.6,0,G));
      add(new T.CylinderGeometry(.35,.35,.6,14),M(0x2f6fd0),.8,4.77,-.8,G);
      box(.8,1.4,.08,M(0x7a4f2a),0,.7,1.62,G);ell(.05,1,1,1,M(0xffd23f),.28,.7,1.68,G);
      const cur=M(k<0?0xd94f6a:0x3f7fd0),pot=M(0xb5652b),fl=[0xff4f7a,0xffd23f,0xffffff,0xff8a3d].map(x=>M(x));
      [-1,1].forEach(j=>{box(.6,.55,.06,winM,j*1.05,1.5,1.62,G);box(.08,.6,.08,M(0x2f7d5a),j*1.05-.36,1.5,1.64,G);box(.08,.6,.08,M(0x2f7d5a),j*1.05+.36,1.5,1.64,G);
        box(.2,.5,.02,cur,j*1.05-.18,1.52,1.66,G);box(.7,.06,.2,tr2,j*1.05,1.2,1.72,G);box(.5,.16,.14,pot,j*1.05,1.31,1.74,G);
        for(let i=0;i<4;i++)ell(.07,1,1,1,fl[(i+j+2)%4],j*1.05-.18+i*.12,1.45,1.75,G)});
      // الشنشول: صندوق خشبي بارز بشبّاك مشبّك وزجاج ملوّن، تحته كوابيل وفوقه طنف
      const wd=M(0x8a5a2e),wd2=M(0x6b4423),SZ=1.6+.3;box(2.3,1.3,.6,wd,0,3.35,SZ,G);box(2.5,.12,.78,wd2,0,4.06,SZ+.02,G);box(2.1,.16,.5,wd2,0,2.64,SZ-.02,G);
      [-.85,0,.85].forEach(x=>{const b=box(.12,.35,.3,wd2,x,2.45,1.75,G);b.rotation.x=.5});
      const gl=[0x3f8fd0,0x2fa36b,0xd94f4f,0xffc53a].map(x=>M(x,{emissive:x,emissiveIntensity:night?.9:.15,roughness:.3}));
      for(let i=0;i<4;i++)box(.42,.5,.02,gl[i],-.78+i*.52,3.5,SZ+.31,G);
      for(let i=0;i<=10;i++)box(.04,1.05,.04,wd2,-1.1+i*.22,3.35,SZ+.33,G);[3.05,3.65].forEach(y=>box(2.2,.04,.04,wd2,0,y,SZ+.33,G));
      [-1,1].forEach(x=>{for(let i=0;i<3;i++)box(.02,.9,.04,wd2,x*1.16,3.35,SZ-.15+i*.17,G)});
      add(new T.CylinderGeometry(.06,.06,.05,8),M(0x777777),0,.03,1.9,G);palm(1.9,1.3,G);if(nm)label(nm,0,5.4,0,.62,G)})}
  // ---- 🏘️ (v14.3) طلب الشيخ: قرى قريبة تُرى من بعيد، ومنها يأتي الناس لصلاة الجمعة. بيوت ريفية بسقوف مستوية وخزّانات ماء ونخيل،
  // ودرب ترابي من كل قرية إلى الطريق الرئيسي. (VIL مشترك مع makeLife لطرق المصلّين)
  {const dirt=M(0xd9bf8c,{roughness:1}),HC=[0xf3e3c3,0xe9d8b4,0xf6efe2,0xe2cfa6,0xefe0cc,0xdcc9a3],tank=M(0x2f6fd0),dr=M(0x7a4f2a),tr2=M(0xcdb68c);
    VIL.forEach(([cx,cz,nm],vi)=>{const G=new T.Group();G.position.set(cx,0,cz);S.add(G);let k=0;
      for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++){if(r===0&&c===1)continue;const hh=((vi*13+k*7)%5),w=3+hh*.25,h=2.1+(hh%3)*.55,d=3+((k*3)%4)*.25,x=c*6.2+((k*5)%3-1)*.6,z=r*6.4+((k*7)%3-1)*.6;k++;
        const H=new T.Group();H.position.set(x,0,z);H.rotation.y=(k%4)*Math.PI/2;G.add(H);
        box(w,h,d,M(HC[(k+vi)%HC.length]),0,h/2,0,H);box(w+.1,.12,d+.1,tr2,0,h+.06,0,H);
        if(k%3!==1)add(new T.CylinderGeometry(.3,.3,.55,12),tank,w/4,h+.4,-d/4,H);
        box(.75,1.3,.08,dr,0,.65,d/2+.02,H);[-1,1].forEach(j=>box(.55,.5,.06,winM,j*w*.3,h*.62,d/2+.03,H))}
      [[-9,-7],[9,8],[-8,9],[10,-6],[0,10.5]].forEach(([x,z])=>palm(cx+x,cz+z,null));
      // درب ترابي إلى رصيف الطريق الرئيسي
      const L=Math.abs(cx)-3.2,pth=add(new T.PlaneGeometry(L,1.6),dirt,(cx+(cx<0?-3:3))/2,.025,cz);pth.rotation.x=-Math.PI/2;pth.castShadow=false;
      label('🏘️ '+nm,cx,9.5,cz,2.2)})}
  // ================= (v14.5) إضافات: الفصول، الطيور عند الغروب، الملعب، التنّور، الجار المريض، العصافير، صندوق الصدقات =================
  {const D2=V?{}:day();
    // 🍂 الخريف: أوراق تتساقط حول الأشجار وأوراق على الأرض
    if(SEA==='au'){const lg=new T.PlaneGeometry(.2,.13),lm=[0xe0802c,0xf0c445,0xc9582a,0xd9a23a].map(c=>new T.MeshLambertMaterial({color:nC(c),side:T.DoubleSide}));
      // (v17.5) الأوراق المتساقطة: ٤ قطع مكرّرة (InstancedMesh) بدل ورقة منفصلة لكل واحدة (كانت ≈٤٠ رسمة)
      const FL=[[],[],[],[]];TREES.forEach(([x,z],ti)=>{for(let i=0;i<7;i++)FL[(ti+i)%4].push({x,z,ox:(Math.random()-.5)*2.4,oz:(Math.random()-.5)*2.4,y0:Math.random()*2.6,sp:.35+Math.random()*.3,ph:Math.random()*6})});
      {const dm=new T.Object3D();FL.forEach((L,k)=>{if(!L.length)return;const IM=new T.InstancedMesh(lg,lm[k],L.length);IM.frustumCulled=false;IM.userData.rd=1;S.add(IM);
        anim.push(t=>{L.forEach((q,i)=>{const y=2.6-((t*q.sp+q.y0)%2.6);dm.position.set(fX(q.x+q.ox+Math.sin(t*1.3+q.ph)*.35),y+.05,q.z+q.oz+Math.cos(t*1.1+q.ph)*.25);dm.rotation.set(t*2+q.ph,t*1.5,q.ph);dm.updateMatrix();IM.setMatrixAt(i,dm.matrix)});IM.instanceMatrix.needsUpdate=true})})}
      TREES.forEach(([x,z],ti)=>{
        for(let i=0;i<9;i++){const a=i*.7+ti,r=.6+(i%3)*.55,g=new T.Mesh(lg,lm[(i+ti)%4]);g.rotation.set(-Math.PI/2,0,a);g.position.set(x+Math.cos(a)*r,.03+i*.001,z+Math.sin(a)*r);g.scale.setScalar(1.3);S.add(g)}})}
    // ☀️ الصيف: سراب يلمع على الشارع البعيد وقت الظهيرة
    if(SEA==='su'&&!night&&!RN){[-34,-52,-75,30,48].forEach((z,i)=>{const m=new T.Mesh(new T.PlaneGeometry(2.6,9),new T.MeshBasicMaterial({color:0xe8f4ff,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(0,.06,z);S.add(m);
        anim.push(t=>{const h=hourNow();m.visible=h>=11&&h<17;m.material.opacity=.18+Math.sin(t*3+i*1.7)*.12})})}
    // 🐦 أسراب الطيور عند الغروب: تطير بشكل V نحو الجبال
    if(!night&&!RN){const fl=new T.Group(),bm2=M(0x2b2b33);S.add(fl);const ws=[];for(let i=0;i<13;i++){const b=new T.Group(),k=Math.ceil(i/2)*(i%2?1:-1);b.position.set(Math.abs(k)*1.6,0,k*1.4);
        const w1=add(new T.BoxGeometry(.6,.04,.2),bm2,-.3,0,0,b),w2=add(new T.BoxGeometry(.6,.04,.2),bm2,.3,0,0,b);fl.add(b);ws.push([w1,w2,i])}
      fl.visible=false;let ck=-9,on=false;anim.push(t=>{if(t-ck>5){ck=t;on=sunsetBirds()}fl.visible=on;if(!on)return;const u=(t%45)/45;fl.position.set(70-u*170,24+Math.sin(t*.5)*1.5,-30+u*10);fl.rotation.y=Math.PI/2;
        ws.forEach(([a,b,i])=>{const f=Math.sin(t*7+i)*.6;a.rotation.z=f;b.rotation.z=-f})})}
    // ⚽ ملعب كرة القدم خلف السوق (الأطفال يلعبون العصر — makeLife)
    {const F=new T.Group();F.position.set(FB[0],0,FB[1]);F.userData.act='football';S.add(F);const gm=M(night?0x2f6a32:0x4fb94a),gm2=M(night?0x2a6030:0x47ad44),wl=M(0xffffff);
      for(let i=0;i<6;i++){const st=new T.Mesh(new T.PlaneGeometry(6.2,1.5),i%2?gm:gm2);st.rotation.x=-Math.PI/2;st.position.set(0,.035,-3.75+i*1.5);st.receiveShadow=true;F.add(st)}
      [[6.2,.06,0,-4.5],[6.2,.06,0,4.5],[.06,9,-3.1,0],[.06,9,3.1,0],[6.2,.06,0,0]].forEach(([w,d,x,z])=>{const l=new T.Mesh(new T.PlaneGeometry(w,d),wl);l.rotation.x=-Math.PI/2;l.position.set(x,.045,z);F.add(l)});
      const cc=new T.Mesh(new T.RingGeometry(.9,.96,32),wl);cc.rotation.x=-Math.PI/2;cc.position.y=.045;F.add(cc);
      [-1,1].forEach(k=>{const z=k*4.5;[-1,1].forEach(j=>add(new T.CylinderGeometry(.05,.05,1,8),wl,j*1,.5,z,F));const cb=add(new T.CylinderGeometry(.05,.05,2,8),wl,0,1,z,F);cb.rotation.z=Math.PI/2;
        const net=new T.Mesh(new T.PlaneGeometry(2,1),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,side:T.DoubleSide,wireframe:true}));net.position.set(0,.5,z+k*.45);net.rotation.x=k*.4;F.add(net)});
      }
    // 🔥 تنّور الجارة بجانب البيت الأيمن خلف النهر، وجارٌ مريض في البيت نفسه في بعض الأيام
    {const TN=new T.Group();TN.position.set(10.2,0,24.8);TN.userData.act='tannour';S.add(TN);const clay=M(0xc9784a,{roughness:1}),clay2=M(0xa85f38,{roughness:1});
      add(new T.CylinderGeometry(.5,.72,1,18,1,true),clay,0,.5,0,TN).material.side=T.DoubleSide;add(new T.TorusGeometry(.5,.08,8,18),clay2,0,1,0,TN).rotation.x=Math.PI/2;
      const fire=new T.Mesh(new T.CircleGeometry(.42,16),new T.MeshBasicMaterial({color:night?0x803010:0xff7a1a}));fire.rotation.x=-Math.PI/2;fire.position.y=.25;TN.add(fire);
      box(.9,.08,.6,M(0x8b5a2b),1,.55,0,TN);[[.8,.05],[1.1,-.12],[1.2,.14]].forEach(([x,z])=>{const b=add(new T.CylinderGeometry(.2,.2,.04,14),M(0xe9b46a),x,.62,z,TN)});
      if(!night){const sm=new T.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,depthWrite:false});for(let i=0;i<6;i++){const p=new T.Mesh(new T.SphereGeometry(.28,8,6),sm.clone());TN.add(p);const o=i/6;anim.push(t=>{const u=(t*.25+o)%1;p.position.set(Math.sin(t+i)*.25*u,1.1+u*3.2,u*.4);p.scale.setScalar(.6+u*1.8);p.material.opacity=.4*(1-u)})}}
      if(!V&&!night&&!D2.tn)mark(TN,'🍞','#e0802c',2.3,0,.85);label('🔥 تنّور الجارة',0,3.4,0,.55,TN)}
    // 🏘️ دخان تنانير في القرى البعيدة
    if(!night)VIL.forEach(([cx,cz],vi)=>{const sm=new T.MeshBasicMaterial({color:0xe6e6e6,transparent:true,opacity:.3,depthWrite:false});for(let i=0;i<5;i++){const p=new T.Mesh(new T.SphereGeometry(.5,8,6),sm.clone());S.add(p);const o=i/5;
        anim.push(t=>{const u=(t*.12+o)%1;p.position.set(fX(cx+4+Math.sin(t*.5+i)*.6),1.5+u*7,cz-4+u*2);p.scale.setScalar(.7+u*2.2);p.material.opacity=.32*(1-u)})}});
    {const SK=new T.Group();SK.position.set(7,0,NBZ);SK.userData.act='sick';S.add(SK);if(!V&&sickDay()&&!D2.sick)mark(SK,'🤒','#8f6bff',5.4,0,.95)}
    // 🐦 مُطعِم العصافير أمام البيت (الشتاء) + عصافير تنزل لتأكل
    {const FD=new T.Group();FD.position.set(-4.3,0,-3.1);FD.userData.act='birds';S.add(FD);add(new T.CylinderGeometry(.05,.05,1.1,8),M(0x6b4423),0,.55,0,FD);box(.6,.05,.6,M(0x8b5a2b),0,1.12,0,FD);
      [[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b])=>box(a?0.05:.6,.1,b?.05:.6,M(0x8b5a2b),a*.28,1.18,b*.28,FD));prism(.8,.3,.8,M(0xc0563b),0,1.5,0,FD);
      if(!V&&birdMonths()&&!D2.bf)mark(FD,'🐦','#3b9be0',2.3,0,.8);
      const SP=S.userData.sparrows={on:0,x:fX(-3.6),z:-3.2,b:[]};const brown=M(0x8a5a3a),cream=M(0xf0e0c0);
      for(let i=0;i<7;i++){const b=new T.Group();ell(.1,1,.9,1.4,brown,0,.1,0,b);ell(.07,1,1,1,brown,0,.18,.12,b);ell(.07,1,.6,1,cream,0,.06,.04,b);add(new T.ConeGeometry(.025,.06,6),M(0xe0a020),0,.17,.2,b).rotation.x=Math.PI/2;
        b.visible=false;S.add(b);SP.b.push({b,a:i/7*Math.PI*2,r:.4+(i%3)*.3,ph:i})}
      anim.push((t,dt)=>{if(SP.on<=0){SP.b.forEach(o=>o.b.visible=false);return}SP.on-=dt;const k=Math.min(1,Math.min(SP.on,24-SP.on)/2.5);
        SP.b.forEach(o=>{o.b.visible=true;const y=(1-k)*7;o.b.position.set(SP.x+Math.cos(o.a)*o.r*(1+(1-k)*6),y+Math.max(0,Math.sin(t*9+o.ph))*.05,SP.z+Math.sin(o.a)*o.r);o.b.rotation.y=o.a+Math.PI;o.b.rotation.x=k>.99?Math.max(0,Math.sin(t*5+o.ph))*.6:0})})}
    // 💝 صندوق الصدقات عند باب الجامع
    if(LV('m')>0){const SB=new T.Group();SB.position.set(7.6+MDX,0,Math.max(3.3,mHW(LV('m'))+.32));SB.userData.act='sadaqa';S.add(SB);box(.12,.6,.12,M(0x777777),0,.3,0,SB);box(.55,.45,.4,M(0x1f8a5a),0,.82,0,SB);box(.3,.03,.06,M(0x151515),0,1.055,0,SB);box(.57,.08,.42,M(0xc9a227,{metalness:.6,roughness:.35}),0,1.06,0,SB);
      if(!V&&!D2.sdq)mark(SB,'💝','#d94f8a',1.9,0,.75)}
    // ❤️ علامة فوق الوالدين عند باب البيت حتى يبرّهما الطفل اليوم
    if(!V&&!night){const br=D2.br||{};if(!(br.s&&br.b&&br.h)){const PM=new T.Group();PM.position.set(PALZ?-3.08:-3.1,0,PALZ?4.6:1);PM.userData.act='parents';S.add(PM);mark(PM,'❤️','#e2504a',2.9,0,.85)}}}
  // ---- (v16.9) طلب الشيخ: 👮 مركز الشرطة، ⚡ محطة الكهرباء، وأماكن الأعمال الجديدة ----
  {const D3=V?{}:day();
    // 👮 مركز الشرطة: مبنى أبيض بطابقين وأشرطة زرقاء، واجهته (محليًا +z) نحو الطريق، وسيارة شرطة بأضواء تومض
    {const G=new T.Group();G.position.set(POL[0],0,POL[1]);G.rotation.y=-Math.PI/2;G.userData.act='police';S.add(G);
      const wh=M(0xf4f6fa),bl=M(0x1f4e9e),gl=M(night?0xffe08a:0x9fd8ff,night?{emissive:0xffc940,emissiveIntensity:.8}:{roughness:.2,metalness:.2});
      box(7.6,.12,6,M(night?0x7d828a:0xb9bec6),0,.06,.2,G);box(6,3.4,3.6,wh,0,1.82,-.2,G);box(6.06,.26,3.66,bl,0,1.82,-.2,G);box(6.12,.34,3.72,bl,0,3.6,-.2,G);
      [-2.2,-1.2,1.2,2.2].forEach(x=>[1.05,2.75].forEach(y=>box(.72,.75,.06,gl,x,y+.12,1.62,G)));
      [-1,1].forEach(k=>[1.05,2.75].forEach(y=>[-1.1,.6].forEach(z=>box(.06,.75,.7,gl,k*3.02,y+.12,z,G))));
      box(1.3,1.5,.08,M(0x7fb8e0,{roughness:.15,metalness:.3}),0,.87,1.62,G);box(2.4,.1,1.1,bl,0,1.85,2.1,G);
      [-1.1,1.1].forEach(x=>add(new T.CylinderGeometry(.05,.05,1.7,8),M(0xdddddd),x,.97,2.55,G));box(1.7,.16,1.1,M(0xd8dce2),0,.2,2.1,G);
      {const c=document.createElement('canvas');c.width=512;c.height=112;const x=c.getContext('2d');x.fillStyle='#1f4e9e';x.fillRect(0,0,512,112);x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(8,8,496,96);
        x.fillStyle='#fff';x.font='900 58px system-ui,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🚓 مركز الشرطة',256,60);
        const sg=new T.Mesh(new T.PlaneGeometry(3.4,.74),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));sg.position.set(0,2.42,1.64);G.add(sg)}
      const rOn=new T.MeshBasicMaterial({color:0xff3030}),bOn=new T.MeshBasicMaterial({color:0x2f7bff}),off=M(0x555a66);
      box(.5,.4,.5,M(0xe8eaef),1.8,3.97,-.9,G);const rl=add(new T.SphereGeometry(.2,10,8),bOn,1.8,4.32,-.9,G);
      const C=new T.Group();C.position.set(-4.7,0,.6);G.add(C);const cw=M(0xffffff,{roughness:.3,metalness:.3}),cb=M(0x1f4e9e,{roughness:.3,metalness:.3});
      box(1.3,.5,2.7,cw,0,.55,0,C);box(1.32,.16,2.72,cb,0,.62,0,C);box(1.14,.34,1.3,M(0x1d2b3a,{roughness:.1,metalness:.5}),0,.97,-.1,C);box(1.16,.08,1.34,cw,0,1.18,-.1,C);
      [[-.62,.85],[.62,.85],[-.62,-.85],[.62,-.85]].forEach(([x,z])=>{const w=add(new T.CylinderGeometry(.27,.27,.2,14),M(0x1a1a1a),x,.27,z,C);w.rotation.z=Math.PI/2});
      box(.9,.08,.26,M(0x222222),0,1.26,-.1,C);const L1=add(new T.BoxGeometry(.4,.12,.22),rOn,-.22,1.36,-.1,C),L2=add(new T.BoxGeometry(.4,.12,.22),bOn,.22,1.36,-.1,C);
      anim.push(t=>{const k=(t*1.6|0)%2;L1.material=k?rOn:off;L2.material=k?off:bOn;rl.material=(t*.9|0)%2?bOn:rOn});
      palm(3.6,2.6,G);palm(-3.4,-2.4,G);
      if(!V&&!D3.pol)mark(G,'👮','#1f4e9e',5.2,0,.9)}
    // ⚡ محطة الكهرباء: ألواح شمسية، ثلاث مراوح رياح تدور، محوّلات، غرفة تحكّم، وأبراج أسلاك نحو المدينة. البوابة نحو الطريق (+x)
    {const G=new T.Group();G.position.set(PWR[0],0,PWR[1]);G.userData.act='power';S.add(G);
      box(14,.08,14,M(night?0x8d887a:0xc9c2ae,{roughness:1}),0,.04,0,G);
      const fm=M(0x9aa3ad,{metalness:.6,roughness:.4});
      const fence=(x0,z0,x1,z1)=>{const len=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(len/1.6));for(let i=0;i<=n;i++)add(new T.CylinderGeometry(.04,.04,1.3,6),fm,x0+(x1-x0)*i/n,.65,z0+(z1-z0)*i/n,G);
        [.45,1.15].forEach(y=>{const r=box(x0===x1?.04:len,.04,x0===x1?len:.04,fm,(x0+x1)/2,y,(z0+z1)/2,G);r.castShadow=false})};
      fence(-7,-7,7,-7);fence(-7,7,7,7);fence(-7,-7,-7,7);fence(7,-7,7,2.3);fence(7,5.3,7,7);
      [2.3,5.3].forEach(z=>box(.22,1.6,.22,M(0xf0c419),7,.8,z,G));
      // ألواح شمسية بنقوش خلايا
      {const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#1b3a8f';x.fillRect(0,0,64,64);x.strokeStyle='#8fb4ff';x.lineWidth=2;for(let i=0;i<=64;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i,64);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(64,i);x.stroke()}
        const pm=new T.MeshStandardMaterial({map:new T.CanvasTexture(c),roughness:.25,metalness:.4,emissive:night?0x0a1430:0x000000});
        [-5.6,-3.4,-1.2,1].forEach(z=>[-5.6,-3.8,-2,-.2].forEach(x=>{const P=add(new T.BoxGeometry(1.6,.05,1.3),pm,x,.75,z,G);P.rotation.x=.5;add(new T.CylinderGeometry(.04,.04,.7,5),fm,x,.36,z-.3,G)}))}
      // غرفة التحكّم وبابها نحو البوابة
      {const wl=M(0xece7dc),ro=M(0xe0802c);box(3.4,2.3,2.6,wl,3.4,1.15,4.4,G);box(3.6,.22,2.8,ro,3.4,2.4,4.4,G);box(.08,1.3,.9,M(0x6b7b8c),5.12,.65,4.4,G);
        [3.3,5.5].forEach(z=>box(.06,.6,.7,winM,5.12,1.45,z,G));box(.06,.6,1.4,winM,1.68,1.45,4.4,G);
        const lp=add(new T.SphereGeometry(.12,8,6),M(0xfff1b0,night?{emissive:0xffd860,emissiveIntensity:1.6}:{}),5.25,1.75,4.4,G);label('⚡ محطة الكهرباء',3.4,3.6,4.4,.62,G)}
      // محوّلات
      [-2.4,-4.8].forEach(z=>{box(1.5,1.3,1,M(0x7d8792),3.6,.75,z,G);for(let i=0;i<5;i++)box(.04,1.1,1.05,M(0x5f6872),2.9+i*.36,.75,z,G);
        [-.45,0,.45].forEach(x=>{add(new T.CylinderGeometry(.07,.09,.5,8),M(0xc9784a),3.6+x,1.65,z,G)})});
      // مراوح الرياح
      const tw=M(0xf4f6f8,{roughness:.5}),bladeG=new T.BoxGeometry(.06,3.3,.32);bladeG.translate(0,1.65,0);
      [[-9.5,-10],[-10.5,0],[-9.5,10]].forEach(([x,z],i)=>{add(new T.CylinderGeometry(.16,.32,9,10),tw,x,4.5,z,G);box(.55,.55,1.2,tw,x,9.1,z,G);
        const R2=new T.Group();R2.position.set(x+.75,9.1,z);G.add(R2);add(new T.SphereGeometry(.24,10,8),tw,0,0,0,R2);for(let b=0;b<3;b++){const B2=new T.Mesh(bladeG,tw);B2.castShadow=true;B2.rotation.x=b*Math.PI*2/3;R2.add(B2)}
        const rd=add(new T.SphereGeometry(.1,8,6),new T.MeshBasicMaterial({color:0xff2020}),x,9.45,z,G);
        anim.push((t,dt)=>{R2.rotation.x+=dt*(1.1+i*.15);rd.visible=night&&(t*.8+i*.3)%2<1})});
      // (v24.5) أُزيلت أبراج الأسلاك: من فوق كانت تبدو خطوطًا سوداء على العشب
      if(!V&&!D3.pw)mark(G,'⚡','#f0a020',4.6,3.4,.9)}
    // 🚰 حنفية عامّة على الرصيف الأيمن قرب السبيل: في بعض الأيام تبقى مفتوحة والماء يضيع
    {const G=new T.Group();G.position.set(TAPP[0],0,TAPP[1]);G.userData.act='leak';S.add(G);const mt=M(0x9aa3ad,{metalness:.7,roughness:.3});
      add(new T.CylinderGeometry(.06,.06,.95,8),mt,0,.47,0,G);const sp=add(new T.CylinderGeometry(.04,.04,.32,8),mt,-.15,.88,0,G);sp.rotation.z=Math.PI/2;
      add(new T.CylinderGeometry(.09,.09,.05,10),M(0xc0392b),0,.98,0,G);box(.5,.08,.5,M(0x9a9a9a),-.3,.04,0,G);
      if(!V&&leakDay()&&!D3.lk){mark(G,'🚰','#3b9be0',1.9,0,.75);const pd=new T.Mesh(new T.CircleGeometry(.5,16),new T.MeshStandardMaterial({color:0x5fb0e6,transparent:true,opacity:.6,roughness:.1}));pd.rotation.x=-Math.PI/2;pd.position.set(-.35,.09,.15);G.add(pd);
        const dm=new T.MeshBasicMaterial({color:0x7cc8ff});for(let i=0;i<3;i++){const d=new T.Mesh(new T.SphereGeometry(.04,6,5),dm);G.add(d);anim.push(t=>{const u=(t*.9+i/3)%1;d.position.set(-.31,.84-u*.76,0)})}}}
    // 🔭 منظار أمام البيت في الليل: ينظر الطفل إلى النجوم ويتفكّر في خلق اللَّه
    if(night&&!V){const G=new T.Group();G.position.set(-3.6,0,3.15);G.userData.act='stars';S.add(G);const dk=M(0x30343c),wt=M(0xf4f6fa);
      [0,2.1,4.2].forEach(a=>{const l=add(new T.CylinderGeometry(.025,.025,.95,6),dk,Math.sin(a)*.16,.44,Math.cos(a)*.16,G);l.rotation.set(Math.cos(a)*.33,0,-Math.sin(a)*.33)});
      const tb=add(new T.CylinderGeometry(.1,.07,.85,12),wt,0,1.02,0,G);tb.rotation.z=-.95;add(new T.CylinderGeometry(.11,.11,.06,12),dk,.36,1.27,0,G).rotation.z=-.95;
      if(!D3.stg)mark(G,'🔭','#6b5bd6',2,0,.75)}
    // 🌴 مائدة إفطار الصائم قرب الجامع في رمضان قبل المغرب
    if(!V&&iftarNow()){const G=new T.Group();G.position.set(IFT[0],0,IFT[1]);G.userData.act='iftar';S.add(G);const br=M(0x5a2e12);
      box(2.2,.08,.8,M(0xffffff),0,.72,0,G);[[-1,-.3],[1,-.3],[-1,.3],[1,.3]].forEach(([x,z])=>add(new T.CylinderGeometry(.04,.04,.7,6),M(0x8b5a2b),x,.35,z,G));
      [-.7,0,.7].forEach(x=>{add(new T.CylinderGeometry(.22,.18,.05,14),M(0xe9d8b4),x,.78,-.12,G);for(let i=0;i<5;i++)ell(.05,1,.7,1.6,br,x+(i%3-1)*.08,.82,-.12+(i>2?.07:-.03),G)});
      [-.9,-.35,.35,.9].forEach(x=>add(new T.CylinderGeometry(.06,.05,.15,10),M(0xbfe6ff,{transparent:true,opacity:.75,roughness:.1}),x,.83,.2,G));
      if(!D3.ift)mark(G,'🌙','#c98a12',2,0,.8)}
    // 📖 حلقة القرآن في الجامع بعد المغرب
    if(!V&&LV('m')>0&&halaqaNow()&&!D3.hq){const G=new T.Group();G.position.set(4.7,0,3.5);G.userData.act='halaqa';S.add(G);mark(G,'📖','#1f8a5a',3.4,0,.9)}
    // 👴 بيت جدّو: زيارة الجمعة (صلة الرحم)، وفي العيد العيدية
    if(!V){const ed=festNow()==='eid'&&!D3.eid,fr=wDay()===5&&!D3.gp;if(ed||fr){const G=new T.Group();G.position.set(-4.7,0,NBZ-.2);G.userData.act='grandpa';S.add(G);mark(G,ed?'🎁':'👴',ed?'#e2504a':'#8a5a00',3.2,0,.9)}}
    // ---- (v17.1) 🏘️ أحياء سكنية: بيوت بطابق إلى ثلاثة، بألوان مختلفة، نوافذ تضيء ليلًا، خزّان ماء ومكيّف — مرسومة بـ InstancedMesh (خفيفة)
    {const n=HOUSES.length,HC=[0xf3e3c3,0xe6efe0,0xffe2d6,0xd6eaff,0xfff0b3,0xeadcf5,0xf6d7b0,0xffffff],o=new T.Object3D(),col=new T.Color(),fh=1.45,hw=4,hd=4.4;
      let nw=0;HOUSES.forEach(h=>nw+=h[2]*4);
      const mk=(geo,mat,cnt)=>{const m=new T.InstancedMesh(geo,mat,cnt);m.castShadow=m.receiveShadow=!liteOn();m.userData.act='house';S.add(m);return m};
      const BX=new T.BoxGeometry(1,1,1),wI=mk(BX,new T.MeshStandardMaterial({roughness:.85}),n),pI=mk(BX,M(0xffffff),n),dI=mk(BX,M(0x6b4a2f),n),aI=mk(BX,M(0xe8eaee),n),
        tI=mk(new T.CylinderGeometry(.42,.42,.8,12),M(0x2f6fd0),n),gI=mk(BX,winM,nw),sI=mk(BX,M(night?0x8a8070:0xb7a990),n);let gi=0;
      const put=(I,i,x,y,z,sx,sy,sz)=>{o.position.set(x,y,z);o.rotation.set(0,0,0);o.scale.set(sx,sy,sz);o.updateMatrix();I.setMatrixAt(i,o.matrix)};
      HOUSES.forEach(([x,z,f,c,fc],i)=>{const H=f*fh;put(wI,i,x,H/2+.25,z,hw,H,hd);col.setHex(HC[c]);if(night)col.multiplyScalar(.8);wI.setColorAt(i,col);
        put(sI,i,x,.13,z,hw+.18,.26,hd+.18);put(pI,i,x,H+.36,z,hw+.14,.24,hd+.14);put(dI,i,x+fc*(hw/2+.02),.85,z+.9,.06,1.2,.75);
        put(aI,i,x-fc*(hw/2+.18),1.2,z-1.2,.32,.38,.7);put(tI,i,x-fc*.8,H+.78,z-1,1,1,1);
        for(let k=0;k<f;k++){const y=.25+fh*k+.85;[-1.1,1.1].forEach(dz=>{if(k===0&&dz>0)return;put(gI,gi++,x+fc*(hw/2+.03),y,z+dz,.05,.62,.7)});put(gI,gi++,x,y,z+hd/2+.03,.8,.62,.05);put(gI,gi++,x,y,z-hd/2-.03,.8,.62,.05)}});
      gI.count=gi;wI.instanceColor.needsUpdate=true}
    // ---- 🏊 مسبح الأولاد (مكشوف): ماء أزرق، حافة بيضاء، سلّم، كرسي المنقذ، مظلّات، زحليقة، وسبّاحون صغار حين يكون مفتوحًا
    {const G=new T.Group();G.position.set(POOLB[0],0,POOLB[1]);G.userData.act='poolB';S.add(G);const wh=M(0xffffff),tl=M(night?0x9aa6b0:0xd8e6ee);
      box(9.4,.1,7.6,tl,0,.05,0,G);box(6.6,.14,4.4,wh,-.6,.12,0,G);const wt=new T.Mesh(new T.BoxGeometry(6,.06,3.8),new T.MeshStandardMaterial({color:0x3fb6ff,roughness:.08,metalness:.1,emissive:night?0x0a3a6a:0x0a4a7a,emissiveIntensity:.5,transparent:true,opacity:.92}));wt.position.set(-.6,.2,0);G.add(wt);
      [[-1.8,0],[.6,0]].forEach(([x])=>{});for(let i=0;i<5;i++)box(.04,.03,3.7,M(0xffffff),-3.2+i*1.3,.24,0,G); // حبال الممرّات
      [-1,1].forEach(k=>add(new T.TorusGeometry(.18,.03,6,12,Math.PI),M(0xc0c8d0,{metalness:.7,roughness:.3}),2.5,.4,k*.35,G).rotation.y=Math.PI/2);
      {const ch=new T.Group();ch.position.set(3.6,0,-2.6);G.add(ch);[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]].forEach(([a,b])=>box(.06,1.6,.06,M(0xffffff),a,.8,b,ch));box(.6,.06,.6,M(0xe2504a),0,1.6,0,ch);box(.6,.6,.06,M(0xe2504a),0,1.9,-.28,ch)}
      [[3.5,2.4,0xff6b6b],[-4.2,2.9,0xffd23f]].forEach(([x,z,c])=>{add(new T.CylinderGeometry(.04,.04,2,6),M(0xdddddd),x,1,z,G);add(new T.ConeGeometry(1.1,.5,10),M(c),x,2.1,z,G);box(.5,.08,1.2,M(0xffffff),x+.7,.35,z,G)});
      {const sl=box(.6,.08,2.4,M(0x4fc3ff),-3.6,.85,-2.6,G);sl.rotation.x=.45;box(.12,1.7,.12,M(0xffd23f),-3.85,.85,-3.7,G);box(.12,1.7,.12,M(0xffd23f),-3.35,.85,-3.7,G)}
      for(let x=-4.6;x<=4.61;x+=.6)[-3.75,3.75].forEach(z=>box(.07,.8,.07,M(0xffffff),x,.4,z,G));for(let z=-3.75;z<=3.76;z+=.6){if(Math.abs(z)<.9)continue;[-4.65,4.65].forEach(x=>box(.07,.8,.07,M(0xffffff),x,.4,z,G))}
      [-3.75,3.75].forEach(z=>box(9.3,.05,.05,M(0xffffff),0,.78,z,G));label('🏊 مسبح الأولاد',3,2.6,0,.6,G);
      if(!night&&poolOpen()){const cap=[0xe2504a,0x2f6fd0,0xffd23f,0x1fa463],sk=M(0xf2c9a0);for(let i=0;i<4;i++){const K=new T.Group();G.add(K);add(new T.SphereGeometry(.17,12,10),sk,0,0,0,K);add(new T.SphereGeometry(.175,12,8,0,Math.PI*2,0,Math.PI/2),M(cap[i]),0,.02,0,K);
          const ring=add(new T.TorusGeometry(.26,.08,8,16),M(i%2?0xff6b6b:0xffd23f),0,-.12,0,K);ring.rotation.x=Math.PI/2;anim.push(t=>{const a=t*.25+i*1.6;K.position.set(-.6+Math.cos(a)*2.2,.36+Math.sin(t*2+i)*.04,Math.sin(a)*1.3)})}}
      if(!V&&!(day().pool))mark(G,'🏊','#2f8fe0',3.4,0,.85)}
    // ---- 🧕 مسبح البنات: بناية مسقّفة ومستورة بنوافذ عالية، وقبّة زجاجية للضوء، ولافتة
    {const G=new T.Group();G.position.set(POOLG[0],0,POOLG[1]);G.userData.act='poolG';S.add(G);const wl=M(0xf6e0ec),tr=M(0xd94f8a);
      box(8,3,5.6,wl,0,1.5,0,G);box(8.1,.3,5.7,tr,0,3.1,0,G);box(8.1,.22,5.7,M(0xffffff),0,.11,0,G);
      const dm=add(new T.SphereGeometry(1.4,20,12,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.75,roughness:.1,emissive:night?0x335577:0x000000}),0,3.2,0,G);
      for(let i=0;i<5;i++)[-1,1].forEach(k=>box(.9,.35,.05,winM,-3.2+i*1.6,2.45,k*2.83,G));
      box(.06,1.6,1.2,M(0xb83a72),4.02,.8,0,G);box(.5,.08,1.8,tr,4.25,1.75,0,G);label('🧕 مسبح البنات',0,4.9,0,.6,G);
      if(!V&&!(day().pool))mark(G,'🏊','#d94f8a',5.6,0,.85)}
    // ---- 🚦 مدرسة تعليم السياقة: ساحة بمسار، أقماع، علامة «قف»، إشارة ضوئية صغيرة، ومكتب على الطريق
    {const G=new T.Group();G.position.set(DRV[0],0,DRV[1]);G.userData.act='drvs';S.add(G);
      box(13,.08,12,M(night?0x8f8f86:0xcfcbbd),0,.04,0,G);const tr=new T.Mesh(new T.RingGeometry(3.2,5.0,40),M(night?0x2a2c31:0x3b3e44));tr.rotation.x=-Math.PI/2;tr.scale.set(1.12,1,1);tr.position.y=.09;G.add(tr);
      const dl=new T.Mesh(new T.RingGeometry(4.05,4.15,40),new T.MeshBasicMaterial({color:0xffffff}));dl.rotation.x=-Math.PI/2;dl.scale.set(1.12,1,1);dl.position.y=.1;G.add(dl);
      const cone=M(0xff7a1a);for(let i=0;i<14;i++){const a=i/14*Math.PI*2;[5.25,2.95].forEach(r=>{add(new T.ConeGeometry(.16,.42,10),cone,Math.cos(a)*r*1.12,.29,Math.sin(a)*r,G)})}
      {const sp=new T.Group();sp.position.set(-5.4*1.12*0+0,0,-5.4);G.add(sp);add(new T.CylinderGeometry(.04,.04,1.6,6),M(0x9a9a9a),0,.8,0,sp);
        const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#d32020';x.beginPath();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;x.lineTo(64+60*Math.cos(a),64+60*Math.sin(a))}x.fill();x.fillStyle='#fff';x.font='900 46px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('قف',64,68);
        const st=new T.Mesh(new T.CircleGeometry(.4,8),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide}));st.position.set(0,1.7,0);st.rotation.y=Math.PI/2;sp.add(st)}
      {const L=new T.Group();L.position.set(5.9,0,0);G.add(L);add(new T.CylinderGeometry(.05,.05,1.8,6),M(0x333333),0,.9,0,L);box(.3,.8,.3,M(0x222222),0,2,0,L);
        const lm=[0xff3030,0xffc21a,0x30d060].map((c,i)=>add(new T.SphereGeometry(.09,8,6),new T.MeshBasicMaterial({color:c}),-.16,2.25-i*.25,0,L));anim.push(()=>{const q=sig();lm[0].visible=q==='r';lm[1].visible=q==='y';lm[2].visible=q==='g'})}
      {const wl=M(0xfff3c4),rf=M(0xe2504a);box(3,2.2,2.6,wl,-5.2,1.1,4.2,G);box(3.2,.2,2.8,rf,-5.2,2.3,4.2,G);box(.06,1.3,.8,M(0x6b4a2f),-6.72,.65,4.2,G);[3.3,5.1].forEach(z=>box(.06,.6,.6,winM,-6.72,1.4,z,G));
        label('🚦 مدرسة تعليم السياقة',-5.2,3.4,4.2,.62,G)}
      if(!V&&!CARS.lic)mark(G,'🪪','#2f6fd0',4.2,-5.2,.9)}
    // ---- 🚗 معرض السيارات: قاعة زجاجية، أرضية لامعة، منصّات دوّارة (السيارات نفسها في makeLife/run)، ولافتة
    {const G=new T.Group();G.position.set(SHOW[0],0,SHOW[1]);G.userData.act='showroom';S.add(G);const fr=M(0xf4f6f8,{metalness:.3,roughness:.4});
      box(9.2,.16,7,M(night?0x6f7680:0xe9ecef,{roughness:.2,metalness:.2}),0,.08,0,G);
      const gm=new T.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.28,roughness:.05,metalness:.3,side:T.DoubleSide,depthWrite:false});
      [[0,3.5,9.2,0],[0,-3.5,9.2,0]].forEach(([x,z,w])=>{const m=new T.Mesh(new T.PlaneGeometry(w,2.8),gm);m.position.set(x,1.55,z);G.add(m)});[[-4.6],[4.6]].forEach(([x])=>{const m=new T.Mesh(new T.PlaneGeometry(7,2.8),gm);m.rotation.y=Math.PI/2;m.position.set(x,1.55,0);G.add(m)});
      [[-4.6,-3.5],[4.6,-3.5],[-4.6,3.5],[4.6,3.5],[-4.6,0],[0,-3.5],[0,3.5]].forEach(([x,z])=>box(.14,2.9,.14,fr,x,1.5,z,G));[[0,3.55,9.5,.2],[0,-3.55,9.5,.2],[-4.65,0,.2,7.3],[4.65,0,.2,7.3]].forEach(([x,z,w,d])=>box(w,.3,d,fr,x,3.05,z,G));{const rf=new T.Mesh(new T.PlaneGeometry(9.2,7),gm);rf.rotation.x=-Math.PI/2;rf.position.y=3.02;G.add(rf)}
      [[-2.6,-1.5],[0,-1.5],[2.6,-1.5],[-1.3,1.6],[1.3,1.6]].forEach(([x,z])=>{const d=add(new T.CylinderGeometry(1.05,1.05,.08,24),M(0xd4af37,{metalness:.7,roughness:.3}),x,.2,z,G);d.castShadow=false});
      {const c=document.createElement('canvas');c.width=512;c.height=112;const x=c.getContext('2d');x.fillStyle='#1d2b3a';x.fillRect(0,0,512,112);x.fillStyle='#ffd84a';x.font='900 56px system-ui,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🚗 معرض السيارات',256,60);
        const sg=new T.Mesh(new T.PlaneGeometry(4,.85),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide}));sg.position.set(-4.68,3.6,0);sg.rotation.y=Math.PI/2;G.add(sg)}
      if(!V&&CARS.lic&&(CARS.own||[]).length<CARL.length)mark(G,'🚗','#c98a12',4.6,0,.85)}
    // 👛 محفظة ضائعة على الرصيف (مرة في اليوم): يسلّمها الطفل لمركز الشرطة
    if(!V&&!night&&!D3.wl&&!D3.wlc){const [x,z]=WALLETS[seed()%WALLETS.length],G=new T.Group();G.position.set(x,0,z);G.userData.act='wallet';S.add(G);S.userData.wallet=G;
      box(.34,.07,.24,M(0x7a4a22),0,.05,0,G);box(.1,.075,.1,M(0xc9a227,{metalness:.6}),.11,.055,0,G);mark(G,'👛','#c98a12',1.3,0,.7)}}
  // ---- 🚌 (v14.7) مظلّتا موقف الباص: سقف، أعمدة، لوح زجاجي خلفي، مقعد، ولافتة ----
  BSTOP.forEach(([dir,z,sx,wx])=>{const G=new T.Group(),k=sx>0?1:-1;G.position.set(wx+k*.35,0,z);G.userData.act='busStop';S.add(G);const pm=M(0x5d6670,{metalness:.4,roughness:.5});
    [[-1.3,-.4],[1.3,-.4],[-1.3,.4],[1.3,.4]].forEach(([a,b])=>add(new T.CylinderGeometry(.05,.05,2.2,8),pm,k*b,1.1,a,G));
    box(1.15,.08,3,M(0x2f7d5a),0,2.24,0,G);const gl=new T.Mesh(new T.PlaneGeometry(2.6,1.5),new T.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.35,side:T.DoubleSide,roughness:.1}));gl.rotation.y=Math.PI/2;gl.position.set(k*.42,1.3,0);G.add(gl);
    box(.38,.06,2.2,M(0x8b5a2b),k*.15,.48,0,G);[-.9,.9].forEach(a=>box(.06,.45,.06,pm,k*.15,.24,a,G));
    add(new T.CylinderGeometry(.04,.04,2.6,8),pm,-k*.55,1.3,-1.75,G);const sg=markSprite(T,'🚌','#2f6fd0',.9);sg.position.set(-k*.55,2.85,-1.75);G.add(sg);
    });
  // ---- 🏥 (v15.2) طلب الشيخ: مستشفى المدينة. يُبنى بثلاث مراحل من binaa.js (الجزء hp): ٠ أرض فارغة بلوحة «هنا يُبنى» ← ١ مستوصف ← ٢ مستشفى بطابقين ← ٣ مستشفى كبير بسيارة إسعاف.
  // واجهته (محليًا +z) تُدار نحو الطريق (−x). المس الأرض الفارغة لتبنيه، والمستشفى المبني لتزور المرضى (A.hospital).
  const hpL=(()=>{const uc=V?String(V.u||''):bCode();return Math.max(0,Math.min(3,+uc[5]||0))})(),hpJob=!V&&!!bJob()&&bJob().p==='hp';
  const HG=new T.Group();HG.position.set(HSP[0],0,HSP[1]);HG.rotation.y=-Math.PI/2;HG.userData.act=hpL&&!hpJob?'hospital':'bn_hp';S.add(HG);let hpTop=2.4;
  {const G=HG,wh=M(night?0xd9dde2:0xf7f8fa,{roughness:.6}),bl=M(0x7fc4e8),gr=M(0x1fa463),rd=M(0xd8282d),dk=M(0x2b3440),
      gl=new T.MeshStandardMaterial({color:night?0xffe6a0:0x9ccbe6,roughness:.15,metalness:.3,emissive:night?0xffd27a:0x000000,emissiveIntensity:night?.9:0});
    const lot=add(new T.PlaneGeometry(11,12),M(hpL?(night?0x8f8a80:0xd9d3c4):0xb08a5c,{roughness:1,polygonOffset:true,polygonOffsetFactor:-2}),0,.05,0,G);lot.rotation.x=-Math.PI/2;lot.receiveShadow=true;
    const cres=(x,y,z,r,p)=>{const a=add(new T.CircleGeometry(r,24),rd,x,y,z,p);const b=add(new T.CircleGeometry(r*.82,24),wh,x+r*.38,y+r*.08,z+.005,p);[a,b].forEach(m=>m.castShadow=false)};
    if(!hpL){ // أرض فارغة بأوتاد ولوحة
      [[-5,-4],[5,-4],[-5,4],[5,4],[0,-4],[0,4],[-5,0],[5,0]].forEach(([x,z])=>box(.12,.6,.12,M(0xc98a3a),x,.3,z,G));
      [[-5,-4,-5,4],[5,-4,5,4],[-5,-4,5,-4],[-5,4,5,4]].forEach(([x1,z1,x2,z2])=>box(Math.abs(x2-x1)||.03,.04,Math.abs(z2-z1)||.03,M(0xff6b3a),(x1+x2)/2,.5,(z1+z2)/2,G));
      box(.12,1.6,.12,M(0x8f6238),-1,.8,4.3,G);box(.12,1.6,.12,M(0x8f6238),1,.8,4.3,G);box(2.6,1.2,.08,wh,0,1.8,4.32,G);cres(0,1.8,4.37,.36,G);hpTop=3.2;
      label(V?'🏥 أرض المستشفى':'🏥 هنا يُبنى مستشفى المدينة',0,2.9,4.3,.62,G)}
    else{const W=hpL>=3?8.4:hpL>=2?7.4:6,D=hpL>=3?5.2:4.6,FH=2.1,fl=hpL,H=fl*FH;
      box(W,.3,D,M(0xbfb6a6),0,.15,0,G);box(W-.1,H,D-.1,wh,0,.3+H/2,0,G);
      for(let f=0;f<fl;f++){const y=.3+f*FH;box(W,.12,D,bl,0,y+FH-.06,0,G); // شريط أزرق بين الطوابق
        for(let x=-W/2+.8;x<W/2-.5;x+=1.15){if(f===0&&Math.abs(x)<1)continue;[1,-1].forEach(k=>{const w=box(.75,.9,.05,gl,x,y+1.05,k*(D/2-.03),G);w.castShadow=false})}
        for(let z=-D/2+.9;z<D/2-.6;z+=1.2)[1,-1].forEach(k=>{const w=box(.05,.9,.75,gl,k*(W/2-.03),y+1.05,z,G);w.castShadow=false})}
      box(W+.2,.25,D+.2,M(0xe8ecef),0,.3+H+.12,0,G); // حافة السطح
      // المدخل: باب زجاجي، مظلّة، درجات، لوحة بالهلال الأحمر
      box(1.6,1.6,.06,gl,0,1.1,D/2+.01,G);box(.08,1.6,.08,dk,0,1.1,D/2+.04,G);box(2.4,.12,1.3,wh,0,2.0,D/2+.6,G);[-1.1,1.1].forEach(x=>box(.1,1.7,.1,wh,x,1.15,D/2+1.15,G));
      box(2.2,.12,.5,M(0xd9d3c4),0,.06,D/2+.4,G);box(2.6,.7,.08,wh,0,2.55,D/2+.02,G);cres(-.8,2.55,D/2+.07,.25,G);
      const nm=hpL>=3?'مستشفى المدينة':hpL>=2?'مستشفى المدينة':'مستوصف المدينة';const sg=new T.Mesh(new T.PlaneGeometry(2.1,.46),new T.MeshBasicMaterial({map:textSprite(T,nm,'rgba(255,255,255,0)','#c0392b').material.map,transparent:true}));sg.position.set(.3,2.55,D/2+.07);G.add(sg);
      cres(0,.3+H-.75,-D/2-.03,.45,G);G.children[G.children.length-1].rotation.y=Math.PI;G.children[G.children.length-2].rotation.y=Math.PI; // هلال على الظهر
      // أصص ومقاعد انتظار
      [-2,2].forEach(x=>{add(new T.CylinderGeometry(.25,.2,.4,10),M(0xc9784a),x,.2,D/2+.6,G);const b=add(TG[0],LF[1],x,.6,D/2+.6,G);b.scale.setScalar(.3)});
      box(1.2,.08,.35,M(0x8f6238),-3,.45,D/2+.9,G);[-3.5,-2.5].forEach(x=>box(.06,.45,.3,dk,x,.22,D/2+.9,G));
      if(hpL>=2){box(1.6,.9,1,wh,W/2+.75,.75,-D/2+.8,G);cres(W/2+1.56,1,-D/2+.8,.2,G);G.children[G.children.length-1].rotation.y=Math.PI/2;G.children[G.children.length-2].rotation.y=Math.PI/2}
      if(hpL>=3){ // مهبط على السطح وسيارة إسعاف بضوء يومض
        const hp=add(new T.CylinderGeometry(1.3,1.3,.05,28),M(0x2f8f5a),0,.3+H+.27,0,G);hp.castShadow=false;const hr=add(new T.TorusGeometry(1.05,.06,6,28),M(0xffffff),0,.3+H+.31,0,G);hr.rotation.x=Math.PI/2;
        const A=new T.Group();A.position.set(3,0,D/2+2.3);G.add(A);
        box(2.6,1.3,1.3,wh,-.2,.95,0,A);box(.9,.95,1.25,wh,1.4,.78,0,A);box(.05,.5,1.1,gl,1.86,1.0,0,A);box(3.4,.16,1.32,rd,.1,.65,0,A);
        cres(-.2,1.1,.66,.22,A);[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,k])=>{const w=add(new T.CylinderGeometry(.27,.27,.2,14),M(0x1e1e1e),x*.95,.27,k*.6,A);w.rotation.x=Math.PI/2});
        const lr=add(new T.BoxGeometry(.25,.14,.35),new T.MeshStandardMaterial({color:0xff2a2a,emissive:0xff0000,emissiveIntensity:1}),.3,1.67,-.25,A),lb=add(new T.BoxGeometry(.25,.14,.35),new T.MeshStandardMaterial({color:0x2a6aff,emissive:0x0040ff,emissiveIntensity:1}),.3,1.67,.25,A);
        anim.push(t=>{const on=Math.sin(t*5)>0;lr.material.emissiveIntensity=on?1.6:.1;lb.material.emissiveIntensity=on?.1:1.6})}
      hpTop=.3+H+1.2}}
  // ---- 🧱🌳 (v15.0) سور البيت وبستانه وأشجاره الثلاث، كلٌّ بثلاث مراحل (binaa.js: نفس مستويات البيت القديم) ----
  // السور: ١ خشبي ← ٢ حجر ← ٣ رخام أبيض بحافة ذهبية وفوانيس. البستان خلف البيت: ١ عشب وسياج شجيرات ← ٢ ورود وممرّ حجري ← ٣ نافورة وفوانيس.
  // الأشجار: ١ شتلة ← ٢ شجرة ← ٣ شجرة مثمرة (تفّاح، رمّان، برتقال). المس أيّ جزء لتبنيه أو تطوّره (Binaa.open).
  {const uc=V?String(V.u||''):bCode(),BL=k=>Math.max(0,Math.min(3,+uc[k]||0)),wL=BL(0),gL=BL(1),tL=[BL(2),BL(3),BL(4)];
    const job=V?null:bJob();
    const WG=new T.Group();WG.userData.act='bn_w';S.add(WG);
    const HN=HZNc,GZ0=PALZ?2.8:-.8,GZ1=PALZ?6.4:2.9,GC=(GZ0+GZ1)/2;
    const segs=[[XF,-HZ,XF,GZ0],[XF,GZ1,XF,HN],[XF,HN,XLc,HN],[XF,-HZ,XLc,-HZ],[XLc,-HZ,XLc,HN]],pil=[[XF,-HZ],[XF,GZ0],[XF,GZ1],[XF,HN],[XLc,HN],[XLc,-HZ],[XLc,(HN-HZ)/2]].concat(PALZ?[[-8.7,HN],[-8.7,-HZ],[-15.2,HN],[-15.2,-HZ]]:[[-8.7,HZ],[-8.7,-HZ]]);
    const along=(a,b,f)=>{const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);f((a[0]+b[0])/2,(a[1]+b[1])/2,L,Math.abs(dx)>Math.abs(dz)?'x':'z',dx,dz)};
    if(wL===1){const wd=M(0xb98552),wd2=M(0x8f6238);segs.forEach(([x1,z1,x2,z2])=>along([x1,z1],[x2,z2],(cx,cz,L,ax,dx,dz)=>{
        const n=Math.max(1,Math.round(L/.26));for(let i=0;i<=n;i++){const u=i/n,x=x1+dx*u,z=z1+dz*u;box(.08,.72,.08,wd,x,.36,z,WG);const tp=add(new T.ConeGeometry(.06,.1,4),wd,x,.77,z,WG)}
        [.25,.55].forEach(y=>box(ax==='x'?L:.05,.07,ax==='x'?.05:L,wd2,cx,y,cz,WG))}));pil.forEach(([x,z])=>box(.16,.9,.16,M(0x8f6238),x,.45,z,WG))}
    if(wL===2){const sm=M(night?0x9a9282:0xcfc3a8),cap=M(night?0x7f7768:0xa89a7c);segs.forEach(([x1,z1,x2,z2])=>along([x1,z1],[x2,z2],(cx,cz,L,ax)=>{
        box(ax==='x'?L:.24,.85,ax==='x'?.24:L,sm,cx,.425,cz,WG);box(ax==='x'?L+.06:.32,.08,ax==='x'?.32:L+.06,cap,cx,.89,cz,WG)}));
      pil.forEach(([x,z])=>{box(.38,1.1,.38,sm,x,.55,z,WG);box(.46,.1,.46,cap,x,1.13,z,WG)})}
    if(wL>=3){const mb=M(0xf7f5f0,{roughness:.35}),gd=M(0xd4a520,{metalness:.7,roughness:.3}),lmp=M(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?1.8:.35});
      segs.forEach(([x1,z1,x2,z2])=>along([x1,z1],[x2,z2],(cx,cz,L,ax)=>{box(ax==='x'?L:.26,.95,ax==='x'?.26:L,mb,cx,.475,cz,WG);box(ax==='x'?L+.04:.32,.06,ax==='x'?.32:L+.04,gd,cx,.98,cz,WG);box(ax==='x'?L:.28,.05,ax==='x'?.28:L,gd,cx,.15,cz,WG)}));
      pil.forEach(([x,z])=>{box(.42,1.25,.42,mb,x,.625,z,WG);box(.5,.06,.5,gd,x,1.28,z,WG);add(new T.SphereGeometry(.13,12,10),lmp,x,1.43,z,WG)});
      const ar=new T.Mesh(new T.TorusGeometry(1.85,.09,8,28,Math.PI),gd);ar.position.set(XF,1.25,GC);ar.rotation.y=Math.PI/2;WG.add(ar)}
    if(wL===0){[[XF,GZ0],[XF,GZ1]].forEach(([x,z])=>box(.14,.5,.14,M(0xb98552),x,.25,z,WG));const pg=add(new T.PlaneGeometry(.04,.04),M(0xffffff),XF,.01,1,WG)}
    // البستان خلف البيت
    const GG=new T.Group();GG.userData.act='bn_g';if(!PAL)S.add(GG);const GX0=XL+.3,GX1=-8.75,GCX=(GX0+GX1)/2,GW=GX1-GX0,GD=HZ*2-.4;
    const soil=new T.Mesh(new T.PlaneGeometry(GW,GD),M(gL?(night?0x3f7d3a:0x5cbf4f):0xb08a5c,{roughness:1}));soil.rotation.x=-Math.PI/2;soil.position.set(GCX,.03,0);soil.receiveShadow=true;GG.add(soil);
    if(gL>=1){const hg=M(night?0x2f6a32:0x3f9a3e,{flatShading:true});for(let x=GX0+.3;x<GX1-.2;x+=.62)[-1,1].forEach(k=>{const b=add(TGL[0],hg,x,.32,k*(HZ-.42),GG);b.scale.set(.36,.34,.3)});
      for(let z=-HZ+.8;z<HZ-.7;z+=.62){const b=add(TGL[1],hg,GX0+.15,.32,z,GG);b.scale.set(.3,.34,.36)}}
    if(gL>=2){const pv=M(night?0xa69c88:0xe2d6bd);for(let x=GX1-.4;x>GX0+1.4;x-=.55){const st=add(new T.CylinderGeometry(.24,.24,.05,10),pv,x,.05,0,GG);st.receiveShadow=true}
      const FC=[0xff5c8a,0xffd23f,0xff8c42,0xb07cff,0xffffff,0xe2504a];let k=0;[-1,1].forEach(s2=>{for(let x=GX0+.9;x<GX1-.5;x+=.32){for(let r=0;r<2;r++){const f=add(new T.SphereGeometry(.09,6,5),M(FC[k++%6]),x+(r?.16:0),.2,s2*(HZ-.95-r*.25),GG);f.castShadow=false;
            const st=add(new T.CylinderGeometry(.015,.015,.16,4),M(0x2f7d3a),x+(r?.16:0),.1,s2*(HZ-.95-r*.25),GG);st.castShadow=false}}})}
    if(gL>=3){const FX=GX0+2.1,stn=M(0xe9e2d4),wtr=new T.MeshStandardMaterial({color:0x5fb8ee,roughness:.1,metalness:.2,transparent:true,opacity:.85});
      add(new T.CylinderGeometry(.85,.95,.4,24),stn,FX,.2,0,GG);const wv=add(new T.CircleGeometry(.75,24),wtr,FX,.41,0,GG);wv.rotation.x=-Math.PI/2;
      add(new T.CylinderGeometry(.12,.16,.8,10),stn,FX,.6,0,GG);add(new T.CylinderGeometry(.35,.25,.12,14),stn,FX,1.0,0,GG);
      const jet=add(new T.ConeGeometry(.08,.5,8),wtr,FX,1.3,0,GG);anim.push(t=>{jet.scale.y=.8+Math.sin(t*6)*.2;wv.material.opacity=.75+Math.sin(t*2)*.1});
      const lmp=M(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?1.8:.3});[[GX0+.7,-HZ+.7],[GX0+.7,HZ-.7],[GX1-.6,-HZ+.7],[GX1-.6,HZ-.7]].forEach(([x,z])=>{add(new T.CylinderGeometry(.04,.05,1.1,8),M(0x2b2b2b),x,.55,z,GG);add(new T.SphereGeometry(.12,10,8),lmp,x,1.15,z,GG)})}
    // الأشجار الثلاث
    const TZ=[-2.1,0,2.1],FRC=[0xd8282d,0x9e1b32,0xff9a1f],TGs=[];
    tL.forEach((L,i)=>{const G=new T.Group();G.position.set(XL+1.15,0,TZ[i]);G.userData.act='bn_t'+i;if(!PAL)S.add(G);TGs.push(G);
      if(!gL||!L){const m=add(new T.CircleGeometry(.4,14),M(0x8a6a44),0,.04,0,G);m.rotation.x=-Math.PI/2;return}
      if(L===1){add(new T.CylinderGeometry(.03,.04,.7,6),bark,0,.35,0,G);const b=add(TG[i%3],LF2[i%4],0,.8,0,G);b.scale.setScalar(.28);add(new T.CylinderGeometry(.015,.015,.8,4),M(0xc9a26a),.12,.4,0,G)}
      else{tree(0,0,G,L===2?.8:1);if(L>=3)for(let k=0;k<12;k++){const a=k*2.4+i,y=1.55+(k%4)*.18,r=.88;const f=add(new T.SphereGeometry(.09,8,6),M(FRC[i],{roughness:.4}),Math.cos(a)*r,y,Math.sin(a)*r,G);f.castShadow=false}}});
    // علامات الورشة: 👷 أثناء البناء، ✔ عند الاستلام، و⬆/+ على الجزء المقترح التالي
    if(!V&&window.Binaa){const gp={w:[WG,XF,1.6,1],g:[GG,GCX,1.4,0],t0:[TGs[0],0,2.6,0],t1:[TGs[1],0,2.6,0],t2:[TGs[2],0,2.6,0],hp:[HG,0,hpTop,0]},mk=(p,e,c)=>{if(PAL&&/^[gt]/.test(p))return;const [G2,x,y,z]=gp[p];const sp=markSprite(T,e,c,1.1);
        if(G2===WG||G2===GG){const H=new T.Group();H.position.set(x,0,p==='w'?GC:0);G2.add(H);sp.position.set(0,y,0);sp.userData.y=y;H.add(sp)}else{sp.position.set(0,y,0);sp.userData.y=y;G2.add(sp)}marks.push(sp)};
      if(job){mk(job.p,job.ready?'✔':'👷',job.ready?'#1fa463':'#2f6fd0');
        const [G2,x]=gp[job.p];if(!job.ready&&!(PAL&&/^[gt]/.test(job.p))){const wk=new T.Group();wk.position.set(G2===HG?HSP[0]-6:G2===WG?XF-.7:G2===GG?GCX:G2.position.x+.8,0,G2===HG?HSP[1]+2.2:G2===WG?-1.8:G2===GG?1.2:G2.position.z+.6);S.add(wk);
          add(new T.CylinderGeometry(.16,.2,.6,10),M(0xff8c1a),0,.5,0,wk);add(new T.SphereGeometry(.14,10,8),M(0xe8b48a),0,.95,0,wk);add(new T.SphereGeometry(.15,10,6,0,Math.PI*2,0,Math.PI/2),M(0xffd23f),0,1.0,0,wk);
          const hm=new T.Group();hm.position.set(.2,.7,0);wk.add(hm);add(new T.CylinderGeometry(.02,.02,.35,5),M(0x6b4423),0,.17,0,hm);box(.12,.07,.07,M(0x555555),0,.35,0,hm);anim.push(t=>{hm.rotation.z=-.4+Math.sin(t*9)*.7;wk.position.y=Math.abs(Math.sin(t*4.5))*.04})}}
      else{const L={w:wL,g:gL,t0:tL[0],t1:tL[1],t2:tL[2]},ok=p=>L[p]<3&&(p==='w'||(p==='g'?wL>=1:gL>=1));const cand=['w','g','t0','t1','t2'].filter(ok).sort((a,b)=>L[a]-L[b]);
        if(cand.length)mk(cand[0],L[cand[0]]?'⬆':'+','#f0a020')}
      if(!job||job.p!=='hp'){if(!hpL)mk('hp','+','#f0a020');else if(!day().hv&&!night)mk('hp','💐','#e2504a')}}}
  // ================= (v13.8) الدفعة الثانية: السماء، المطر وقوس قزح، الأغنام والراعي، زينة رمضان والعيد =================
  // ---- 🌅 قبّة سماء متدرّجة (تتلوّن عند الشروق والغروب — City3D.applySky في run) وقرص شمس قرب الأفق ----
  {const g=new T.SphereGeometry(700,32,20),n=g.attributes.position.count;g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3),3));
    const sky=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-10;S.add(sky);
    const tc=new T.Color(),set=(top,hor)=>{const P=g.attributes.position,C=g.attributes.color;for(let i=0;i<n;i++){const f=Math.pow(Math.max(0,P.getY(i))/700,.5);tc.copy(hor).lerp(top,f);C.setXYZ(i,tc.r,tc.g,tc.b)}C.needsUpdate=true};
    S.userData.sky={set};set(new T.Color(night?0x0b1530:0x4aa3e6),new T.Color(night?0x223868:0xcdeeff));
    const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);
    gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.25,'rgba(255,200,120,.95)');gr.addColorStop(.5,'rgba(255,150,80,.35)');gr.addColorStop(1,'rgba(255,120,60,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
    const sd=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),fog:false,depthWrite:false,transparent:true}));sd.scale.set(110,110,1);sd.visible=false;sd.renderOrder=-9;S.add(sd);S.userData.sunDisc=sd;S.userData.sun=sun}
  // ---- 🌧️ المطر: قطرات تتساقط، برك صغيرة بتموّجات، وغيوم رمادية (City3D.debugRain للتجربة) ----
  if(RN){const N=1400,pos=new Float32Array(N*6),sp=[];for(let i=0;i<N;i++){const x=(Math.random()-.5)*110,y=Math.random()*35,z=(Math.random()-.5)*110-8;pos.set([x,y,z,x+.05,y+.75,z],i*6);sp.push(26+Math.random()*10)}
    const rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(pos,3));const rl=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xc6dbee,transparent:true,opacity:.55}));rl.frustumCulled=false;S.add(rl);
    anim.push((t,dt)=>{for(let i=0;i<N;i++){let y=pos[i*6+1]-sp[i]*dt;if(y<0)y+=35;pos[i*6+1]=y;pos[i*6+4]=y+.75}rg.attributes.position.needsUpdate=true});
    const pd=new T.MeshBasicMaterial({color:0x6f8faa,transparent:true,opacity:.35,depthWrite:false});
    [[-1,-9],[1.2,3],[-.8,12],[6,4.6],[-8,-4.6],[10,-4.6],[-2.4,-3],[.5,-20]].forEach(([x,z],i)=>{flat(add(new T.CircleGeometry(.55+(i%3)*.2,18),pd,x,.03,z));
      const rr=new T.Mesh(new T.RingGeometry(.1,.14,18),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));flat(rr);rr.position.set(x,.04,z);S.add(rr);
      anim.push(t=>{const u=(t*.5+i*.37)%1;rr.scale.setScalar(1+u*4);rr.material.opacity=.6*(1-u)})})}
  // ---- 🌈 قوس قزح بعد المطر ----
  if(RBW&&!night){const RB=new T.Group();RB.position.set(20,-8,-210);S.add(RB);[0xff3b30,0xff9500,0xffcc00,0x34c759,0x30b0ff,0x3f51b5,0x9c27b0].forEach((c,i)=>{
      const a=new T.Mesh(new T.TorusGeometry(95-i*2.2,1.15,6,72,Math.PI),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.42,fog:false,depthWrite:false}));RB.add(a)})}
  // ---- 🐑 قطيع أغنام مع حَمَل صغير وكلب حراسة يرعى في المرج (يسار المزرعة) ----
  {const FL=new T.Group();FL.userData.act='sheep';S.add(FL);const wool=new T.MeshStandardMaterial({color:night?0xc9c4b8:0xf3efe6,roughness:1,flatShading:true}),blk=M(0x26221e),wg=new T.IcosahedronGeometry(1,1);
    const sheep=[];for(let i=0;i<11;i++){const lamb=i>=9,G=new T.Group();G.scale.setScalar(lamb?.45:.62);G.userData.mv=1;G.userData.sh=lamb?.32:.5;FL.add(G);
      [[0,.95,0,.55,.48,.75],[0,1.02,.35,.42,.4,.4],[0,1.02,-.35,.45,.42,.42],[.2,1.12,0,.35,.3,.45],[-.2,1.12,0,.35,.3,.45]].forEach(([x,y,z,a,b,c])=>{const m=add(wg,wool,x,y,z,G);m.scale.set(a,b,c);m.rotation.set(i,x,z)});
      const H=new T.Group();H.userData.mv=1;H.position.set(0,1.05,.72);G.add(H);ell(.17,.85,.95,1.3,blk,0,0,.08,H);[-1,1].forEach(k=>{const e=ell(.08,1.6,.45,.8,blk,k*.19,.06,-.02,H);e.rotation.z=k*-.4});
      add(wg,wool,0,.13,-.02,H).scale.set(.15,.1,.15);[-.06,.06].forEach(a=>ell(.022,1,1,1,M(0xf2f2f2),a,.05,.2,H));
      const s={G,H,x:FLK[0]+Math.cos(i*2.3)*(1+i%4),z:FLK[1]+Math.sin(i*2.3)*(1+i%4)*.7,tx:0,tz:0,w:Math.random()*4,ph:i};s.tx=s.x;s.tz=s.z;G.position.set(s.x,0,s.z);G.rotation.y=i;sheep.push(s)}
    // الكلب
    const DG=new T.Group();DG.userData.mv=1;DG.userData.sh=.42;DG.scale.setScalar(.75);FL.add(DG);const br=M(0x8a5a2b),wh=M(0xf2ece0);
    ell(.3,.8,.7,1.45,br,0,.62,0,DG);ell(.2,.9,.8,1,wh,0,.6,.32,DG);const DH=new T.Group();DH.position.set(0,.92,.45);DG.add(DH);ell(.17,.95,.95,1.1,br,0,0,0,DH);
    ell(.09,.9,.75,1.3,wh,0,-.05,.17,DH);ell(.04,1,1,1,blk,0,-.02,.29,DH);[-1,1].forEach(k=>{const e=ell(.08,.6,1.3,.5,br,k*.12,.17,-.03,DH);e.rotation.z=k*.35});
    // (v48.5) أرجل الأغنام والكلب تمشي (رسمة واحدة لـ٤٨ رِجلًا): قبلها كانت ثابتة والخروف ينزلق
    const lgG=new T.CylinderGeometry(.05,.045,1,6);lgG.translate(0,-.5,0);lgG.boundingBox=new T.Box3(new T.Vector3(FLK[0]-1,0,FLK[1]-1),new T.Vector3(FLK[0]+1,1,FLK[1]+1));
    const LGI=new T.InstancedMesh(lgG,M(0xffffff),48),lgM=new T.Matrix4(),lgE=new T.Euler(),lgQ=new T.Quaternion(),lgP=new T.Vector3(),lgS=new T.Vector3();LGI.frustumCulled=false;LGI.castShadow=false;FL.add(LGI);
    for(let i=0;i<48;i++)LGI.setColorAt(i,i<44?blk.color:i%2?br.color:wh.color);
    const legs=(G,k,w,z0,h,sw)=>{G.updateMatrix();for(let j=0;j<4;j++){const a=(j===0||j===3?1:-1)*sw;lgE.set(a,0,0);lgM.compose(lgP.set(j%2?w:-w,h,j<2?z0:-z0),lgQ.setFromEuler(lgE),lgS.set(1,h,1));lgM.premultiply(G.matrix);LGI.setMatrixAt(k*4+j,lgM)}};
    // لا يدخل خروف في خروف: من تقارب يبتعد بهدوء
    const apart=dt=>{for(let i=0;i<sheep.length;i++)for(let j=i+1;j<sheep.length;j++){const a=sheep[i].G.position,b=sheep[j].G.position,dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01,m=j>=9?(i>=9?.75:.95):1.2;if(d>=m)continue;
        const p=Math.min((m-d)/2,dt*1.1),ux=d>.02?dx/d:Math.cos(i),uz=d>.02?dz/d:Math.sin(i);[[a,-1],[b,1]].forEach(([q,k])=>{const nx=q.x+ux*p*k,nz=q.z+uz*p*k;if(!WALK||!wBad(nx,nz)||wBad(q.x,q.z)){q.x=nx;q.z=nz}})}};
    for(let i=0;i<60;i++)apart(1);sheep.forEach(s=>{s.tx=s.G.position.x;s.tz=s.G.position.z});
    const DT=new T.Group();DT.userData.mv=1;DT.position.set(0,.72,-.4);DG.add(DT);const tl=add(new T.CylinderGeometry(.04,.025,.42,6),br,0,.2,0,DT);DT.rotation.x=-.7;
    let dogA=0;
    anim.push((t,dt)=>{apart(dt);sheep.forEach((s,i)=>{const G=s.G;s.am=(s.am||0)+((s.w>0?0:1)-(s.am||0))*Math.min(1,dt*6);legs(G,i,.2,.3,.62,Math.sin(t*(i>=9?4.2:3)+i)*.5*s.am);if(s.w>0){s.w-=dt;const g=Math.max(0,Math.sin(t*.4+s.ph));s.H.rotation.x=g*.9;s.H.position.y=1.05-g*.35;
        if(s.w<=0){for(let q=0;q<8;q++){const a=Math.random()*6.28,r=Math.random()*4.2;s.tx=FLK[0]+Math.cos(a)*r;s.tz=FLK[1]+Math.sin(a)*r*.7;if(!WALK||!wBad(s.tx,s.tz)&&wSegOK(G.position.x,G.position.z,s.tx,s.tz))break} // (v35.7) «عيون» للأغنام: مكان رعي فارغ وطريق سالم إليه
          if(i>=9){const m=sheep[i-9];s.tx=m.G.position.x+.85;s.tz=m.G.position.z+.6;if(WALK&&wBad(s.tx,s.tz)){s.tx=m.G.position.x;s.tz=m.G.position.z}}}return}
      s.H.rotation.x=0;s.H.position.y=1.05;const dx=s.tx-G.position.x,dz=s.tz-G.position.z,d=Math.hypot(dx,dz);s.mt=(s.mt||0)+dt;if(d<.05||d<.9&&s.mt>9||s.mt>25){s.mt=0;s.w=2+Math.random()*5;return} // (v48.5) مكانه مشغول بخروف آخر ⇒ يرعى حيث وصل
      const v=Math.min(d,dt*(i>=9?.7:.45)),ox=G.position.x,oz=G.position.z;G.position.x+=dx/d*v;G.position.z+=dz/d*v;
      if(WALK&&wBad(G.position.x,G.position.z)&&!wBad(ox,oz)){G.position.x=ox;G.position.z=oz;s.w=.6+Math.random();return} // عقبة أمامها (شجرة، سياج) ⇒ تقف قليلًا ثم تختار مكانًا آخر
      let da=Math.atan2(dx,dz)-G.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));G.rotation.y+=da*Math.min(1,dt*3);G.position.y=Math.abs(Math.sin(t*4+i))*.03});
      dogA+=dt*.35;// (v35.7) الكلب يدور حول القطيع، وإن كان على دائرته شجرة أو سياج يأخذ دائرة أصغر/أكبر هناك (وينتقل إليها بنعومة)
      let gx=FLK[0]+Math.cos(dogA)*5.6,gz=FLK[1]+Math.sin(dogA)*5.6*.75;if(WALK&&wBad(gx,gz))for(const rr of [4.8,6.4,4,7.2,3.2]){const x=FLK[0]+Math.cos(dogA)*rr,z=FLK[1]+Math.sin(dogA)*rr*.75;if(!wBad(x,z)){gx=x;gz=z;break}}if(WALK&&wBad(gx,gz)){gx=DG.position.x;gz=DG.position.z} /* (v36.0) كل الدوائر مسدودة هنا: ينتظر مكانه */
      if(WALK&&DG.userData.i&&wBad(DG.position.x,DG.position.z)){const q=wSnap([DG.position.x,DG.position.z]);DG.position.x=q[0];DG.position.z=q[1]} /* (v36.0) وإن وُجد فوق عقبة يخرج لأقرب مربع فارغ */
      const kk=DG.userData.i?Math.min(1,dt*4):1,nx=DG.position.x+(gx-DG.position.x)*kk,nz=DG.position.z+(gz-DG.position.z)*kk;
      if(!(DG.userData.i&&WALK&&wBad(nx,nz)&&!wBad(DG.position.x,DG.position.z))){DG.position.x=nx;DG.position.z=nz} // (v35.9) لا ينزلق عبر سياج: يقف حتى تبتعد دائرته عن العقبة
      {const q=Math.hypot(DG.position.x-(DG.userData.lx||0),DG.position.z-(DG.userData.lz||0));DG.userData.lx=DG.position.x;DG.userData.lz=DG.position.z;legs(DG,11,.13,.3,.46,q>dt*.3?Math.sin(t*6)*.6:0);LGI.instanceMatrix.needsUpdate=true}DG.userData.i=1;DG.position.y=Math.abs(Math.sin(t*6))*.03;DG.rotation.y=Math.atan2(-Math.sin(dogA),Math.cos(dogA)*.75);DT.rotation.z=Math.sin(t*8)*.5});
    }
  // ---- 🌙 زينة رمضان و🎉 العيد: أضواء ملوّنة فوق الشارع، فوانيس على الأعمدة، هلال ونجمة، ولافتة تهنئة (City3D.debugFest للتجربة) ----
  if(FEST||JOY){const ram=FEST==='ramadan',cols=ram?[0xffd23f,0xffffff,0x3fd27a,0xffb020]:[0xff5c8a,0xffd23f,0x4fc3ff,0x7be37b,0xb07cff,0xff9f43];
    const LM=cols.map(c=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:night?1.6:.5})),bg=new T.SphereGeometry(.09,8,6);
    [-13,-7.5,-1.8,7.5,13].forEach((z,r)=>{for(let i=0;i<=12;i++){const u=i/12,x=-2.25+u*4.2,y=2.62-Math.sin(Math.PI*u)*.55;const b=add(bg,LM[(i+r)%LM.length],x,y,z);b.castShadow=false}});
    anim.push(t=>LM.forEach((m,i)=>m.emissiveIntensity=(night?1.2:.35)+Math.max(0,Math.sin(t*2+i*1.7))*(night?1.2:.5)));
    // فوانيس
    const gold=M(0xc9a227,{metalness:.7,roughness:.3}),glow=new T.MeshStandardMaterial({color:0xffe08a,emissive:0xffb030,emissiveIntensity:night?2:.6,transparent:true,opacity:.9});
    LAMPS.forEach(([x,z],i)=>{if(Math.abs(x)>3)return;const s=x<0?1:-1,G=new T.Group();G.position.set(x+s*.22,2.05,z);S.add(G);
      add(new T.CylinderGeometry(.005,.005,.5,4),gold,0,.45,0,G);add(new T.CylinderGeometry(.13,.16,.36,6),glow,0,0,0,G);add(new T.ConeGeometry(.17,.2,6),gold,0,.27,0,G);add(new T.CylinderGeometry(.16,.12,.06,6),gold,0,-.21,0,G);
      anim.push(t=>{G.rotation.z=Math.sin(t*.8+i)*.08})});
    // هلال ونجمة كبيران فوق الشارع
    const cr=new T.Group();cr.position.set(0,5.4,16.6);S.add(cr);const gm=new T.MeshStandardMaterial({color:0xffd23f,emissive:0xffb020,emissiveIntensity:night?1.4:.5,metalness:.5,roughness:.3});
    const ar=new T.Mesh(new T.TorusGeometry(1.1,.2,10,40,Math.PI*1.35),gm);ar.rotation.z=Math.PI*.83;cr.add(ar);
    const st=new T.Mesh(new T.OctahedronGeometry(.35),gm);st.position.set(.55,.15,0);st.scale.z=.3;cr.add(st);[-2.6,2.6].forEach(x=>box(.12,5.4,.12,M(0x4a4f5a),x,2.7,16.6));box(5.3,.08,.08,M(0x4a4f5a),0,5.4,16.6);
    anim.push(t=>{cr.rotation.y=Math.sin(t*.3)*.35});
    const bn=textSprite(T,ram?'🌙 رمضان كريم':JOY?JOY.b:'🎉 عيد مبارك','rgba(255,250,235,.95)',ram||JOY?'#14794f':'#c0392b');bn.scale.set(6.6,1.45,1);bn.position.set(0,7.2,16.6);S.add(bn);
    if(!ram){// بالونات العيد في الساحة والسوق
      [[PLZ[0]-2.2,PLZ[1]+2.6],[PLZ[0]+2.4,PLZ[1]-2.4],[MKX+.6,-14.6],[-3.2,1.6],[-3.3,-12]].forEach(([x,z],k)=>{for(let i=0;i<5;i++){const c=cols[(i+k)%cols.length],h=2.3+(i%3)*.35,b=ell(.24,.85,1,.85,M(c,{roughness:.35}),x+(i-2)*.18,h,z+(i%2)*.15);b.castShadow=false;
        const s=add(new T.CylinderGeometry(.006,.006,h,3),M(0xffffff),x+(i-2)*.09,h/2,z);s.castShadow=false;anim.push(t=>{b.position.y=h+Math.sin(t*1.3+i+k)*.08})}})}}
  // ---- 🚩 (v31.8) «برج الراية»: من أكمل رحلة «ميادين النصر» يرتفع في زاوية بيته برجٌ عليه راية خضراء تخفق (ذهبي لقائد الميادين) ----
  {const MR=V?(V.mr|0):ADMF()?2:myMR();if(MR>0){const G=new T.Group();G.position.set(XLc+.75,0,-HZ+.6);S.add(G);
    const gold=MR>1,st=M(gold?0xe8c25a:0xd9c39a),bd=new T.MeshStandardMaterial({color:0xd4a62a,metalness:.6,roughness:.35,emissive:night?0x3a2a06:0});
    box(1,.5,1,M(0xb7a990),0,.25,0,G);add(new T.CylinderGeometry(.3,.42,3.6,8),st,0,2.3,0,G);[1.2,2.4,3.7].forEach(y=>add(new T.CylinderGeometry(.44,.44,.1,8),bd,0,y,0,G));
    add(new T.CylinderGeometry(.48,.36,.3,8),st,0,4.2,0,G);add(new T.CylinderGeometry(.03,.03,2.2,6),M(0x8a6a3a),0,5.4,0,G);
    if(gold){const cr=new T.Mesh(new T.TorusGeometry(.16,.04,6,14,Math.PI*1.4),bd);cr.position.set(0,6.62,0);cr.rotation.z=-.7;G.add(cr)}else add(new T.SphereGeometry(.08,8,6),bd,0,6.55,0,G);
    const f=new T.Mesh(new T.PlaneGeometry(1.4,.85,8,2),new T.MeshStandardMaterial({color:0x1f9a5d,side:T.DoubleSide,roughness:.8,emissive:night?0x0a3a1e:0}));f.position.set(.72,5.95,0);f.castShadow=true;G.add(f);
    const P=f.geometry.attributes.position,X0=[];for(let i=0;i<P.count;i++)X0.push(P.getX(i));
    anim.push(t=>{for(let i=0;i<P.count;i++){const xx=X0[i]+.7;P.setZ(i,Math.sin(t*3.2-xx*4)*.1*xx)}P.needsUpdate=true})}}
  // ---- 🖤 (v14.6) المناسبات الحزينة: أقمشة سوداء فوق الشارع، رايات سود على الأعمدة وفوق الجامع، ولافتة سوداء بالأبيض ----
  if(OC&&OC.k==='sad'){const blk=new T.MeshStandardMaterial({color:0x111111,roughness:.9,side:T.DoubleSide}),rope=M(0x333333),pg=new T.BufferGeometry();
    pg.setAttribute('position',new T.Float32BufferAttribute([-.14,0,0,.14,0,0,0,-.34,0],3));pg.computeVertexNormals();
    [-13,-7.5,-1.8,7.5,13].forEach((z,r)=>{for(let i=0;i<12;i++){const u=(i+.5)/12,x=-2.25+u*4.2,y=2.62-Math.sin(Math.PI*u)*.55;const sg=add(new T.BoxGeometry(.36,.02,.02),rope,x,y,z);sg.castShadow=false;
        const pn=new T.Mesh(pg,blk);pn.position.set(x,y,z);S.add(pn);anim.push(t=>{pn.rotation.x=Math.sin(t*1.4+i+r)*.25})}});
    const flag=(x,y,z,s,p)=>{const G=new T.Group();G.position.set(x,y,z);G.scale.setScalar(s||1);(p||S).add(G);add(new T.CylinderGeometry(.025,.025,1.5,6),M(0x8a8a8a),0,.75,0,G);
      const f=new T.Mesh(new T.PlaneGeometry(.9,.55,6,1),blk);f.position.set(.47,1.2,0);G.add(f);const P=f.geometry.attributes.position,X0=[];for(let i=0;i<P.count;i++)X0.push(P.getX(i));
      anim.push(t=>{for(let i=0;i<P.count;i++){const xx=X0[i]+.45;P.setZ(i,Math.sin(t*3-xx*5+x)*.08*xx)}P.needsUpdate=true})};
    LAMPS.forEach(([x,z])=>flag(x+(x<0?.15:-.15),2.3,z,.9));
    if(LV('m')>0)flag(6+MDX,3.4*mScale(LV('m')),0,1.2);flag(-3.7,0,-1.9,1.3);
    const ab=new T.Group();ab.position.set(0,0,16.6);S.add(ab);[-2.6,2.6].forEach(x=>box(.12,5.4,.12,M(0x4a4f5a),x,2.7,0,ab));box(5.3,.08,.08,M(0x4a4f5a),0,5.4,0,ab);
    const cl=new T.Mesh(new T.PlaneGeometry(5.1,1.1),blk);cl.position.set(0,4.8,0);ab.add(cl);
    const bn=textSprite(T,OC.b,'rgba(18,18,18,.94)','#ffffff');bn.scale.set(6.6,1.45,1);bn.position.set(0,7.2,16.6);S.add(bn)}
  // نجوم الليل
  if(night){const sg=new T.BufferGeometry(),p=[];for(let i=0;i<300;i++){const a=Math.random()*6.28,b=Math.random()*1.3+.15,r=95;p.push(r*Math.cos(a)*Math.cos(b),r*Math.sin(b),r*Math.sin(a)*Math.cos(b))}
    sg.setAttribute('position',new T.Float32BufferAttribute(p,3));S.add(new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.5})))}
  // ===== (v15.9) جمال المدينة: مشحوف ونخيل وفوانيس على النهر، برج ساعة، نافورة ملوّنة ليلًا، ألعاب نارية بالعيد، والدربونة القديمة =====
  {// 🛶 مشحوف عراقي: قارب طويل ضيّق مقيّر بطرفين مرفوعين، يدفعه رجل بالمردي (عصا طويلة)
    const tar=M(0x2e2218,{roughness:.6}),robe=M(0xf4f1ea),skin=M(0xc68b59),shm=M(0xd23b3b);
    // (v48.5) هيكل واحد منحوت (كان بدنًا + طرفين منفصلين يطوفان بعيدًا عنه): مقاطع على الطول تضيق وترتفع نحو الطرفين
    const hullG=(()=>{const N=22,K=8,L=2.75,P=[],I=[];for(let i=0;i<=N;i++){const u=i/N*2-1,a=Math.abs(u),w=.36*Math.pow(Math.max(0,1-Math.pow(a,2.6)),.8)+.025,up=.62*Math.pow(a,3.2),dp=.3*(1-.72*Math.pow(a,3));
        for(let j=0;j<=K;j++){const q=Math.PI*j/K;P.push(Math.cos(q)*w,.24+up-Math.sin(q)*dp,u*L)}}
      for(let i=0;i<N;i++)for(let j=0;j<K;j++){const p=i*(K+1)+j,q=p+K+1;I.push(p,p+1,q,p+1,q+1,q)}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g})(),tarD=M(0x3a2c20,{roughness:.7,side:T.DoubleSide});
    const boat=(G,man)=>{G.userData.mv=1;add(hullG,tarD,0,0,0,G);box(.4,.04,2.5,M(0x7a5a3c),0,.06,0,G);[-1.1,1.1].forEach(z=>box(.54,.05,.2,M(0x8b6a3e),0,.24,z,G));
      if(man){const P=new T.Group();P.position.set(0,.13,-.9);G.add(P);add(new T.CylinderGeometry(.16,.26,1.15,10),robe,0,.6,0,P);ell(.15,1,1.1,1,skin,0,1.33,0,P);
        const h=ell(.17,1.05,.55,1.05,shm,0,1.46,0,P);h.material=shm;box(.3,.05,.3,M(0x111111),0,1.52,0,P);
        const pole=add(new T.CylinderGeometry(.025,.025,4.2,5),M(0x8b6a3e),.32,1.1,.5,P);pole.rotation.x=.45;pole.userData.mv=1;P.userData.pole=pole;G.userData.man=P}};
    const MB=new T.Group();S.add(MB);boat(MB,1);MB.userData.act='mashhoof';
    anim.push(t=>{const u=(t*.018)%2,f=u<1?u:2-u,x=-47+f*17,dir=u<1?1:-1;MB.position.set(fX(x),.02+Math.sin(t*1.3)*.02,RVZ+.35);MB.rotation.y=dir>0?Math.PI/2:-Math.PI/2;MB.rotation.z=Math.sin(t*1.1)*.03;
      const pl=MB.userData.man&&MB.userData.man.userData.pole;if(pl)pl.rotation.x=.3+Math.sin(t*1.4)*.25});
    const MB2=new T.Group();MB2.position.set(-21,.02,RVZ-1.05);MB2.rotation.y=Math.PI/2+.08;S.add(MB2);boat(MB2,0);MB2.userData.act='mashhoof';
    // نخيل على ضفّتي النهر
    [[-44,RVZ-3],[-36,RVZ+3],[-30,RVZ-3.1],[-17.5,RVZ+3],[10,RVZ-3],[15,RVZ+3],[18,RVZ-3]].forEach(([x,z])=>palm(x,z,null));
    // فوانيس على الجسر الخشبي وعلى جسر الطريق
    const pm=M(0x2b2b33),lm=M(0xfff1b0,{emissive:0xffc940,emissiveIntensity:night?2:.35});
    const lan=(x,z,h)=>{box(.08,h,.08,pm,x,h/2,z);box(.26,.32,.26,pm,x,h+.12,z);box(.2,.26,.2,lm,x,h+.12,z);add(new T.ConeGeometry(.2,.18,4),pm,x,h+.37,z).rotation.y=Math.PI/4};
    [[FBX-.85,RVZ-2.75],[FBX+.85,RVZ-2.75],[FBX-.85,RVZ+2.75],[FBX+.85,RVZ+2.75]].forEach(([x,z])=>lan(x,z,1.5));
    [-1,1].forEach(k=>[-1,1].forEach(j=>lan(k*3.05,RVZ+j*(RVW+1.4)/2,1.25)));
    if(night){const l=new T.PointLight(0xffcf70,1,7,1.6);l.position.set(FBX,1.8,RVZ);S.add(l)}}
  {// 🕰️ برج ساعة المدينة على الكورنيش قرب ساحة النافورة؛ عقارب حقيقية، ويدقّ كل ساعة بهدوء
    const CT=new T.Group();CT.position.set(20.4,0,-2.2);CT.userData.act='clock';S.add(CT);const st=M(night?0xcfc6b2:0xf1e7d2),st2=M(night?0xa99d84:0xcdbb95),gd=M(0xd4a520,{metalness:.6,roughness:.35});
    box(1.7,.35,1.7,st2,0,.17,0,CT);box(1.2,5,1.2,st,0,2.85,0,CT);[1.4,2.6,3.8].forEach(y=>box(1.28,.1,1.28,st2,0,y,0,CT));
    for(let i=0;i<4;i++){const a=i*Math.PI/2;const w=box(.34,.7,.04,M(0x3a5a7a),Math.sin(a)*.61,3.2,Math.cos(a)*.61,CT);w.rotation.y=a}
    box(1.5,1.5,1.5,st,0,6.1,0,CT);box(1.62,.12,1.62,st2,0,6.9,0,CT);box(1.62,.12,1.62,st2,0,5.3,0,CT);
    const cv=document.createElement('canvas');cv.width=cv.height=128;const cx=cv.getContext('2d'),tex=new T.CanvasTexture(cv);let lastM=-1;
    const draw=()=>{const d=new Date(),h=d.getHours()%12,m=d.getMinutes();lastM=m;cx.fillStyle='#fffdf3';cx.beginPath();cx.arc(64,64,60,0,7);cx.fill();cx.lineWidth=6;cx.strokeStyle='#c9a227';cx.stroke();
      cx.fillStyle='#333';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;cx.fillRect(64+Math.sin(a)*48-3,64-Math.cos(a)*48-3,6,6)}
      cx.lineCap='round';const hand=(a,l,w)=>{cx.lineWidth=w;cx.beginPath();cx.moveTo(64,64);cx.lineTo(64+Math.sin(a)*l,64-Math.cos(a)*l);cx.stroke()};
      cx.strokeStyle='#222';hand((h+m/60)/12*Math.PI*2,30,7);hand(m/60*Math.PI*2,46,4);cx.fillStyle='#c9a227';cx.beginPath();cx.arc(64,64,6,0,7);cx.fill();tex.needsUpdate=true};draw();
    const fm=new T.MeshStandardMaterial({map:tex,roughness:.5,emissive:night?0xfff1c0:0x000000,emissiveIntensity:night?.55:0,emissiveMap:night?tex:null});
    for(let i=0;i<4;i++){const a=i*Math.PI/2,f=new T.Mesh(new T.CircleGeometry(.6,32),fm);f.position.set(Math.sin(a)*.76,6.1,Math.cos(a)*.76);f.rotation.y=a;CT.add(f)}
    add(new T.SphereGeometry(.7,20,10,0,Math.PI*2,0,Math.PI/2),M(0x2fa39a),0,6.95,0,CT);add(new T.CylinderGeometry(.03,.05,.7,6),gd,0,7.95,0,CT);
    const cr=add(new T.TorusGeometry(.16,.04,6,16,Math.PI*1.4),gd,0,8.4,0,CT);cr.rotation.z=-.7;
    let lastH=new Date().getHours();
    anim.push(()=>{const d=new Date();if(d.getMinutes()!==lastM)draw();const h=d.getHours();if(h!==lastH){lastH=h;if(!V&&h>=6&&h<=22&&sndOn()&&typeof tone=='function'){const n=h%12||12;for(let i=0;i<n;i++){tone(587,1.2,'sine',.05,i*1.3);tone(880,.7,'sine',.025,i*1.3)}}}})}
  {// 🎆 ألعاب نارية في ليالي العيد والمناسبات السعيدة (City3D.debugFireworks للتجربة)
    const fw=window.City3D&&City3D.debugFireworks;if(night&&(fw||FEST==='eid'||JOY)){const pool=[],CL=[0xff4f7a,0xffd23f,0x4fc3ff,0x7be37b,0xff9f43,0xc58bff,0xffffff];
      for(let k=0;k<5;k++){const N=70,g=new T.BufferGeometry(),pos=new Float32Array(N*3),vel=[];for(let i=0;i<N;i++){const a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1),sp=5+Math.random()*2;vel.push([Math.sin(b)*Math.cos(a)*sp,Math.cos(b)*sp,Math.sin(b)*Math.sin(a)*sp])}
        g.setAttribute('position',new T.BufferAttribute(pos,3));const m=new T.PointsMaterial({color:CL[k],size:1.1,transparent:true,opacity:0,depthWrite:false,fog:false,blending:T.AdditiveBlending});const P=new T.Points(g,m);P.frustumCulled=false;S.add(P);
        const rk=new T.Mesh(new T.SphereGeometry(.15,6,4),new T.MeshBasicMaterial({color:0xfff1b0}));rk.visible=false;S.add(rk);pool.push({P,g,pos,vel,m,rk,st:0,k:0,o:[0,0,0],wait:k*1.1})}
      anim.push((t,dt)=>{pool.forEach(f=>{if(f.st===0){f.wait-=dt;if(f.wait<=0){f.st=1;f.k=0;f.o=[-12+Math.random()*30,15+Math.random()*7,-48+Math.random()*26];f.rk.visible=true;f.m.color.setHex(CL[(Math.random()*CL.length)|0])}}
        else if(f.st===1){f.k+=dt/1.1;f.rk.position.set(f.o[0],f.o[1]*Math.min(1,f.k),f.o[2]);if(f.k>=1){f.st=2;f.k=0;f.rk.visible=false;try{if(sndOn()&&typeof tone=='function')tone(90+Math.random()*40,.35,'triangle',.06)}catch(e){}}}
        else{f.k+=dt;const k=f.k;for(let i=0;i<f.vel.length;i++){const v=f.vel[i];f.pos[i*3]=f.o[0]+v[0]*k*(1-k*.25);f.pos[i*3+1]=f.o[1]+v[1]*k*(1-k*.25)-2.2*k*k;f.pos[i*3+2]=f.o[2]+v[2]*k*(1-k*.25)}
          f.g.attributes.position.needsUpdate=true;f.m.opacity=Math.max(0,1-k/1.8);if(k>1.8){f.st=0;f.wait=.6+Math.random()*2.2;f.m.opacity=0}}})})}}
  {// 🏮 الدربونة القديمة: زقاق مبلّط بالحجر بين بيوت بشناشيل، فوانيس معلّقة، ومقهى صغير للجيران عند مدخله
    const AZ=36,AX0=-4.4,AX1=-19,AW=2.6,G=new T.Group();S.add(G);
    const sc=document.createElement('canvas');sc.width=sc.height=128;const sx=sc.getContext('2d');sx.fillStyle=night?'#8f8576':'#cbbd9f';sx.fillRect(0,0,128,128);
    for(let r=0;r<8;r++)for(let c=0;c<4;c++){const o=r%2?16:0;sx.fillStyle=['#d8ccb0','#c2b292','#d2c3a3','#bfae8c'][(r+c)%4];if(night)sx.fillStyle='#9a8f7c';sx.fillRect(c*32+o-14,r*16+1,30,14)}
    const stx=new T.CanvasTexture(sc);stx.wrapS=stx.wrapT=T.RepeatWrapping;stx.repeat.set(7,1.3);
    flat(add(new T.PlaneGeometry(AX0-AX1,AW),new T.MeshStandardMaterial({map:stx,roughness:.95}),(AX0+AX1)/2,.02,AZ,G)).receiveShadow=true;
    // بوّابة قديمة بقوس عند المدخل
    const brk=M(night?0xa8875a:0xd9b77a),brk2=M(night?0x8f7048:0xc29a5e);[-1,1].forEach(k=>box(.45,3,.45,brk,AX0+.1,1.5,AZ+k*(AW/2+.2),G));
    const ar=add(new T.TorusGeometry(AW/2+.2,.2,8,20,Math.PI),brk2,AX0+.1,3,AZ,G);ar.rotation.y=Math.PI/2;label('🏮 الدربونة القديمة',AX0+.1,4.35,AZ,.6,G);
    // البيوت على الجانبين (طابوق قديم بشناشيل تطلّ على الزقاق)
    const HC2=[0xd9b77a,0xe9d8b4,0xd2a76a,0xf0e2c4,0xdcbf8e,0xe5c99a],wd=M(0x8a5a2e),wd2=M(0x6b4423);
    const gl=[0x3f8fd0,0x2fa36b,0xd94f4f,0xffc53a].map(x=>M(x,{emissive:x,emissiveIntensity:night?.9:.15,roughness:.3}));
    for(let i=0;i<3;i++)[-1,1].forEach((k,j)=>{if(i===0&&k===-1)return;if(k>0&&i<2){const wx=AX0-2.4-i*4.6,wz=AZ+AW/2+.25;box(4.4,.75,.3,brk,wx,.37,wz,G);box(4.5,.08,.36,brk2,wx,.78,wz,G);palm(wx+(i?1.2:-1.2),wz+1.4,G);return}const low=k>0,x=AX0-2.4-i*4.6,z=AZ+k*(AW/2+1.6),h=low?2.7:4.3+((i+j)%2)*.5,H=new T.Group();H.position.set(x,0,z);G.add(H);
      box(4.2,h,3,M(HC2[(i*2+j)%6]),0,h/2,0,H);box(4.3,.14,3.1,brk2,0,h+.07,0,H);const fz=-k*1.52;[-1,1].forEach(q=>box(4.3,.3,.08,brk2,0,h+.28,q*1.5,H));
      box(.8,1.5,.06,M(0x6b3f22),-.9,.75,fz,H);box(.6,.55,.06,winM,1.1,1.4,fz,H);box(.7,.06,.2,brk2,1.1,1.1,fz-k*.1,H);
      for(let q=0;q<4;q++)ell(.07,1,1,1,M([0xff4f7a,0xffd23f,0xffffff,0xff8a3d][q]),.92+q*.12,1.18,fz-k*.12,H);
      [-1.2,1.2].forEach(q=>box(.55,.55,.06,winM,q,h-1.1,-fz,H));
      if(low){box(1.2,.08,.6,wd2,-.9,1.7,fz-k*.3,H);return}
      const sz=fz-k*.3;box(2.2,1.2,.6,wd,.2,h-1.35,sz,H);box(2.4,.1,.76,wd2,.2,h-.7,sz,H);box(2,.14,.5,wd2,.2,h-2.0,sz,H);
      for(let q=0;q<4;q++)box(.4,.45,.02,gl[(q+i+j)%4],-.55+q*.5,h-1.25,sz-k*.31,H);for(let q=0;q<=9;q++)box(.04,.95,.04,wd2,-.8+q*.22,h-1.35,sz-k*.33,H)});
    // حبال فوانيس معلّقة عبر الزقاق
    const lm=M(0xffe9a8,{emissive:0xffb830,emissiveIntensity:night?2.2:.4}),cm=M(0x3a3a3a),LC=[0xff5c5c,0xffd23f,0x4fc3ff,0x7be37b];
    [-7.6,-12.2,-16.8].forEach((x,q)=>{const r=box(.03,.03,AW+3,cm,x,3.55,AZ,G);r.castShadow=false;for(let i=0;i<3;i++){const z=AZ-1+i;box(.02,.35,.02,cm,x,3.35,z,G);
      ell(.17,1,1.25,1,i===1?lm:M(LC[(i+q)%4],{emissive:LC[(i+q)%4],emissiveIntensity:night?1.4:.25}),x,3.05,z,G)}});
    if(night)[-8,-15].forEach(x=>{const l=new T.PointLight(0xffc870,1.1,9,1.6);l.position.set(x,2.8,AZ);G.add(l)});
    // ☕ مقهى الحيّ (في الجهة البعيدة عن الكاميرا ليُرى من الداخل): مفتوح على الزقاق، فيه سماور واستكانات شاي وطاولتان ورجلان كبيران يجلسان
    const CF=new T.Group();CF.position.set(AX0-2.2,0,AZ-AW/2-.1);CF.rotation.y=Math.PI;CF.userData.act='cafe';G.add(CF);
    const cw=M(night?0xb08a5a:0xe2c08a);box(4.2,2.6,.15,cw,0,1.3,2.9,CF);[-1,1].forEach(k=>box(.15,2.6,3,cw,k*2.1,1.3,1.45,CF));box(4.5,.16,3.3,brk2,0,2.68,1.45,CF);
    const aw=new T.Mesh(new T.BoxGeometry(4.4,.06,1.3),new T.MeshStandardMaterial({map:(()=>{const c=document.createElement('canvas');c.width=128;c.height=16;const x=c.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#c0392b';x.fillRect(i*16,0,16,16)}return new T.CanvasTexture(c)})(),roughness:.8}));
    aw.position.set(0,2.4,-.5);aw.rotation.x=-.28;aw.castShadow=true;CF.add(aw);box(2.4,.95,.5,M(0x7a4f2a),.6,.47,1.9,CF);
    const tw=M(0x8b5a2b),ms=M(0xc0c0c8,{metalness:.7,roughness:.3}),tea=M(0xb34a12,{transparent:true,opacity:.85});
    [[-1.1,-1.75],[1.1,-1.75]].forEach(([x,z])=>{add(new T.CylinderGeometry(.42,.42,.05,16),tw,x,.72,z,CF);add(new T.CylinderGeometry(.05,.06,.7,6),tw,x,.36,z,CF);
      for(let i=0;i<3;i++){add(new T.CylinderGeometry(.045,.035,.11,8),tea,x-.15+i*.15,.8,z+.08*(i%2),CF)}
      [-1,1].forEach(k=>{add(new T.CylinderGeometry(.17,.17,.06,10),M(0xb3542a),x+k*.62,.45,z,CF);add(new T.CylinderGeometry(.03,.03,.43,5),tw,x+k*.62,.21,z,CF)})});
    add(new T.CylinderGeometry(.22,.28,.6,12),ms,1.2,1.25,1.9,CF);add(new T.CylinderGeometry(.1,.2,.2,10),ms,1.2,1.65,1.9,CF);
    if(!night&&!RN){const robe=M(0xf4f1ea),robe2=M(0x8c7a5c),skin=M(0xc68b59),shm=M(0xd23b3b),sh2=M(0xf7f7f7),agal=M(0x111111);
      [[-1.72,-1.75,1],[1.72,-1.75,-1]].forEach(([x,z,f],i)=>{const P=new T.Group();P.position.set(x,0,z);P.rotation.y=f>0?Math.PI/2:-Math.PI/2;CF.add(P);
        add(new T.CylinderGeometry(.2,.26,.62,10),i?robe2:robe,0,.78,0,P);box(.42,.12,.5,i?robe2:robe,0,.5,.18,P);[-.1,.1].forEach(q=>box(.12,.45,.12,i?robe2:robe,q,.25,.38,P));
        ell(.15,1,1.1,1,skin,0,1.24,0,P);ell(.17,1.05,.55,1.05,i?sh2:shm,0,1.37,0,P);add(new T.TorusGeometry(.13,.025,5,14),agal,0,1.42,0,P).rotation.x=Math.PI/2;ell(.09,1,.8,.7,M(0xdddddd),0,1.12,.09,P)})}
    if(!V&&!(D.cf)){mark(CF,'☕','#8a5a2e',3.2,0,.85);cfG=marks[marks.length-1]}}
  {// 🪧 (v15.9) ١٠ لوحات أسماء الشوارع: الطفل يختار اسم كل شارع (CITY.st)
    const NM={m:'الشارع الكبير',f:'شارع الجامع',b:'شارع الحديقة'},sp=M(0x4a5560,{metalness:.5,roughness:.4});
    const plate=t=>{const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#1f5fae';x.fillRect(0,0,512,128);x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(10,10,492,108);
      x.fillStyle='#fff';x.font='900 56px system-ui,"Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';try{x.direction='rtl'}catch(e){}x.fillText(t,256,68,460);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c)})};
    [['m',-3.05,-1.9,Math.PI/2],PALZ?['f',8.6,6.55,0]:['f',-8.6,6.55,0],['b',-8.6,-6.55,0]] /* (v34.2) كانت على حافة الشارع الفرعي فتدخلها السيارة */.forEach(([k,x,z,r])=>{const G=new T.Group();G.position.set(x,0,z);G.rotation.y=r;G.userData.act='st_'+k;S.add(G);
      box(.09,2.6,.09,sp,0,1.3,0,G);const mt=plate((!V&&CITY.st&&CITY.st[k])||NM[k]);[1,-1].forEach(q=>{const pl=new T.Mesh(new T.PlaneGeometry(1.9,.48),mt);pl.position.set(0,2.45,q*.03);if(q<0)pl.rotation.y=Math.PI;G.add(pl)});
      box(1.96,.54,.04,M(0xffffff),0,2.45,0,G)})}
  // 🤲 (v23.7) «حيّ الخير»: ممشى يكمل الدربونة غربًا وعليه ٤ صدقات جارية. كل أرض: ٠ أرض فارغة · ١ أساس · ٢ جدران وسقالة · ٣ مكتمل.
  // المستوى التالي يُبنى مخفيًّا (NX['s'+k]) ويظهر بعد خطوة الطفل بلا إعادة بناء المدينة.
  if(PLV>=1){const pz=SDZ,PG=new T.Group();S.add(PG);
    const pc=document.createElement('canvas');pc.width=pc.height=64;const px=pc.getContext('2d');px.fillStyle=night?'#8f8576':'#d8c8a6';px.fillRect(0,0,64,64);
    for(let r=0;r<4;r++)for(let c=0;c<2;c++){px.fillStyle=['#e2d4b4','#cdbb96','#d9c9a6'][(r+c)%3];if(night)px.fillStyle='#9a8f7c';px.fillRect(c*32+(r%2?16:0)-14,r*16+1,30,14)}
    const ptx=new T.CanvasTexture(pc);ptx.wrapS=ptx.wrapT=T.RepeatWrapping;ptx.repeat.set(12,1);
    flat(add(new T.PlaneGeometry(SDX0-SDX1,2.4),new T.MeshStandardMaterial({map:ptx,roughness:.95}),(SDX0+SDX1)/2,.021,pz,PG)).receiveShadow=true;
    const gm=M(0xf3efe6),gg=M(0x2fa37a,{metalness:.3,roughness:.4});[-1,1].forEach(k=>{box(.5,3.2,.5,gm,SDX0-.8,1.6,pz+k*1.55,PG);add(new T.SphereGeometry(.3,10,8),gg,SDX0-.8,3.4,pz+k*1.55,PG)});
    const ga=add(new T.TorusGeometry(1.55,.18,8,20,Math.PI),gm,SDX0-.8,3.2,pz,PG);ga.rotation.y=Math.PI/2;label('🤲 حيّ الخير',SDX0-.8,5.2,pz,.7,PG);
    const lpm=M(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?1.8:.3}),pl=M(0x4a5560,{metalness:.5,roughness:.4});
    for(let x=SDX0-4;x>SDX1;x-=6)[-1,1].forEach(k=>{add(new T.CylinderGeometry(.05,.06,2.2,6),pl,x,1.1,pz+k*1.45,PG);add(new T.SphereGeometry(.15,10,8),lpm,x,2.25,pz+k*1.45,PG)});
    const NM={w:'💧 سبيل الماء',y:'🧸 روضة الخير',b:'🍞 مخبز الخير',f:'🛖 المضيف'},FP={w:[2.8,2.6,2.4,-1.1,-.5],y:[4,3.2,3.3,-1.2,-.6],b:[4.4,3,2.9,0,-.6],f:[2.6,3.8,2.6,0,-.6]};
    const sdBuild=(L,k,l)=>{const [fw,fd,fh,fx,fz]=FP[k],own=!V;
      const dirt=M(night?0x6a5a44:0x9c8460),stn3=M(night?0xa89c88:0xe0d6c2);
      if(l===0){flat(add(new T.PlaneGeometry(7.6,5.2),dirt,0,.025,0,L)).receiveShadow=true;
        for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(new T.CylinderGeometry(.06,.06,.8,5),M(0x8b5a2b),Math.cos(a)*3.6,.4,Math.sin(a)*2.4,L)}
        box(1.6,.9,.08,M(0xfdf6e3),0,1.3,2.2,L);box(.08,1.2,.08,M(0x8b5a2b),-.6,.6,2.2,L);box(.08,1.2,.08,M(0x8b5a2b),.6,.6,2.2,L);
        label('هنا يُبنى '+NM[k],0,2.5,2.2,.55,L);if(own)mark(L,'🤲','#1fa463',3.4,0,1);return}
      flat(add(new T.PlaneGeometry(7.6,5.2),l<3?dirt:M(night?0x3f7d3a:0x6cc45a,{roughness:1}),0,.025,0,L)).receiveShadow=true;
      box(fw+.4,.22,fd+.4,stn3,fx,.11,fz,L);
      if(l<3){const br=M(0xc8643c),wood=M(0xb07a3a),h=l===1?.45:fh*.6;
        if(l===2)[[0,1],[0,-1],[1,0],[-1,0]].forEach(([a,b])=>box(a?.22:fw,h,b?.22:fd,M(0xf0e6d2),fx+a*(fw/2-.11),.22+h/2,fz+b*(fd/2-.11),L));
        else for(let i=0;i<3;i++)box(.5,.3,.3,br,fx-1+i*.6,.37,fz+fd/2+.6,L);
        for(let i=0;i<4;i++){const x=fx+(i%2?1:-1)*(fw/2+.3),z=fz+(i<2?1:-1)*(fd/2+.3);add(new T.CylinderGeometry(.04,.04,fh+.8,5),wood,x,(fh+.8)/2,z,L)}
        [-1,1].forEach(k2=>box(fw+.6,.05,.05,wood,fx,fh*.55,fz+k2*(fd/2+.3),L));label(NM[k]+' · '+arn(l)+' من ٣',0,fh+1.6,1.6,.5,L);
        if(own)mark(L,'👷','#e8a12a',fh+2.6,0,1);return}
      label(NM[k],0,fh+(k==='y'?1.9:1.4),fd/2+fz+.6,.6,L);
      const W=M(night?0xd8cfbf:0xfaf4e8),gl=M(0x7fc6ec,{roughness:.2,emissive:night?0xffcf6a:0x000000,emissiveIntensity:night?.8:0}),gold=M(0xf0bf2a,{metalness:.25,roughness:.35});
      if(k==='w'){box(fw,fh,fd,W,fx,.22+fh/2,fz,L);add(new T.SphereGeometry(1.15,18,10,0,Math.PI*2,0,Math.PI/2),M(0x2fb3a8,{roughness:.4}),fx,.22+fh,fz,L);add(new T.ConeGeometry(.08,.5,6),gold,fx,.22+fh+1.4,fz,L);
        for(let i=0;i<3;i++){const z0=fz+fd/2+.02,x0=fx-.85+i*.85,ar=add(new T.CircleGeometry(.32,12,0,Math.PI),M(0x1f7fa8),x0,1.35,z0,L);box(.64,.9,.02,M(0x1f7fa8),x0,.9,z0,L);
          add(new T.CylinderGeometry(.035,.035,.18,6),M(0xc0c6cc,{metalness:.7,roughness:.3}),x0,1.0,z0+.1,L)}
        box(2.6,.4,.5,stn3,fx,.42,fz+fd/2+.3,L);flat(add(new T.PlaneGeometry(2.4,.36),M(0x5fb8ee,{roughness:.1}),fx,.63,fz+fd/2+.3,L));
        for(let i=0;i<3;i++)add(new T.CylinderGeometry(.05,.04,.12,8),M(0xc0c6cc,{metalness:.7}),fx-.9+i*.25,.68,fz+fd/2+.48,L);
        add(new T.CylinderGeometry(.7,.75,.75,16),stn3,2.0,.4,.3,L);flat(add(new T.CircleGeometry(.58,16),M(0x3f8fd0,{roughness:.1}),2.0,.76,.3,L));
        [-1,1].forEach(q=>box(.1,1.6,.1,M(0x8b5a2b),2.0+q*.6,1.1,.3,L));const rf=add(new T.ConeGeometry(.95,.6,4),M(0xb5452e),2.0,2.15,.3,L);rf.rotation.y=Math.PI/4;
        box(1.3,.05,.05,M(0x6b4423),2.0,1.75,.3,L);add(new T.CylinderGeometry(.12,.1,.2,8),M(0x8a8a8a,{metalness:.5}),2.0,1.3,.3,L);palm(-3.1,-1.6,L);palm(3.2,-1.8,L)}
      else if(k==='y'){const pw=M(night?0xd9a993:0xffc7a8);box(fw,fh,fd,pw,fx,.22+fh/2,fz,L);box(fw+.2,.16,fd+.2,M(0xff9f7a),fx,.22+fh,fz,L);box(fw+.1,.1,fd+.1,M(0xf6e3c2),fx,.22+fh/2,fz,L);for(let i=0;i<4;i++)ell(.28,1,.8,1,M([0x7be37b,0xffd23f,0x4fc3ff,0xff8fb8][i]),fx-1.3+i*.86,.22+fh+.25,fz,L);
        for(let r=0;r<2;r++)for(let i=0;i<3;i++){if(r===0&&i===1)continue;box(.6,.6,.04,gl,fx-1.2+i*1.2,.9+r*1.6,fz+fd/2+.02,L)}
        box(.8,1.3,.05,M(0x2f8a5a),fx,.87,fz+fd/2+.03,L);box(1.4,.08,.7,M(0xe2504a),fx,1.75,fz+fd/2+.35,L);
        ell(.22,1,1,.4,M(0xe2504a),fx,2.95,fz+fd/2+.05,L);
        const sc=M(0xe2504a),bl=M(0x3f86e0);[-1,1].forEach(q=>add(new T.CylinderGeometry(.05,.05,2.0,6),bl,2.6+q*.9,1.0,-.6,L));box(2.0,.08,.08,bl,2.6,2.0,-.6,L);
        add(new T.CylinderGeometry(.05,.05,1.2,6),sc,2.4,.6,1.6,L);const sl=box(.45,.06,1.9,M(0xffd23f),2.4,.65,.85,L);sl.rotation.x=.55;
        flat(add(new T.CircleGeometry(.7,14),M(0xf3dc9b),-2.9,.04,1.5,L));for(let i=0;i<10;i++)box(.06,.5,.06,M(0xffffff),-3.6+i*.8,.25,2.5,L)}
      else if(k==='b'){const yw=M(night?0xd8c49a:0xf7e1b0);box(fw,fh,fd,yw,fx,.22+fh/2,fz,L);box(fw+.2,.18,fd+.2,M(0x9b5a2a),fx,.22+fh,fz,L);
        box(2.6,1.3,.04,gl,fx-.4,1.25,fz+fd/2+.02,L);for(let r=0;r<2;r++){box(2.4,.05,.25,M(0x8b5a2b),fx-.4,.85+r*.6,fz+fd/2+.15,L);for(let i=0;i<5;i++)ell(.12,1.5,.7,1,M(0xc98a3e),fx-1.4+i*.5,.97+r*.6,fz+fd/2+.15,L)}
        box(.7,1.4,.05,M(0x6b3f22),fx+1.5,.92,fz+fd/2+.03,L);
        for(let i=0;i<7;i++){const a=box(.6,.06,.9,M(i%2?0xffffff:0xe2504a),fx-1.8+i*.6,2.25,fz+fd/2+.4,L);a.rotation.x=.35}
        add(new T.CylinderGeometry(.35,.45,1.0,10),M(0xc9a27a),fx-1.8,fh+.7,fz-.6,L);add(new T.CylinderGeometry(.12,.12,.9,8),M(0x8a8a8a),fx-1.8,fh+1.5,fz-.6,L);
        for(let i=0;i<2;i++){const p=add(new T.SphereGeometry(.22,8,6),new T.MeshStandardMaterial({color:0xdddddd,transparent:true,opacity:.5,depthWrite:false}),fx-1.8,fh+2,fz-.6,L);p.castShadow=false;anim.push(t=>{const q=(t*.3+i*.5)%1;p.position.y=fh+2+q*1.6;p.scale.setScalar(.6+q*1.2);p.material.opacity=.5*(1-q)})}
        box(1.4,.08,.35,M(0x8b5a2b),fx,.45,fz+fd/2+1.2,L);[-.55,.55].forEach(d=>box(.06,.45,.3,M(0x333333),fx+d,.22,fz+fd/2+1.2,L))}
      else{const rd=M(night?0xa58a52:0xd9b56b,{flatShading:true}),rb=M(night?0x7d6538:0xa8843e);const vg=new T.CylinderGeometry(1.45,1.45,fd,16,1,false,0,Math.PI);vg.rotateX(Math.PI/2);vg.rotateZ(Math.PI/2);add(vg,rd,fx,.22,fz,L);
        for(let i=0;i<5;i++){const r=add(new T.TorusGeometry(1.47,.07,5,16,Math.PI),rb,fx,.22,fz-fd/2+.3+i*(fd-.6)/4,L);r.castShadow=true}
        const fc=add(new T.CircleGeometry(1.42,16,0,Math.PI),M(night?0xb8995c:0xe8c77e),fx,.22,fz+fd/2+.01,L);
        for(let i=-3;i<=3;i++){box(.04,1.4-Math.abs(i)*.12,.02,rb,fx+i*.35,.22+(1.4-Math.abs(i)*.12)/2,fz+fd/2+.03,L)}box(2.4,.04,.02,rb,fx,1.0,fz+fd/2+.03,L);
        const dr=add(new T.CircleGeometry(.5,12,0,Math.PI),M(0x3a2a18),fx,.75,fz+fd/2+.04,L);box(1.0,.55,.02,M(0x3a2a18),fx,.5,fz+fd/2+.04,L);
        [-1,1].forEach(q=>{add(new T.CylinderGeometry(.22,.3,2.6,8),rb,fx+q*1.55,1.3,fz+fd/2+.1,L);add(new T.ConeGeometry(.32,.5,8),rb,fx+q*1.55,2.8,fz+fd/2+.1,L)});
        const rug=flat(add(new T.PlaneGeometry(2.2,1.3),M(0xa52a2a),fx-1.5,.04,fz+fd/2+.75,L));box(2.3,.01,.06,gold,fx-1.5,.05,fz+fd/2+.1,L);
        add(new T.CylinderGeometry(.42,.48,.18,10),M(0x777066),1.9,.09,fz+fd/2+.75,L);add(new T.SphereGeometry(.18,8,6),M(0xff7a2a,{emissive:0xff5a00,emissiveIntensity:night?1.6:.6}),1.9,.2,fz+fd/2+.75,L);
        for(let i=0;i<3;i++){const a=i/3*Math.PI*2,x=1.9+Math.cos(a)*.3,z=fz+fd/2+.75+Math.sin(a)*.3;add(new T.CylinderGeometry(.08,.11,.22,8),gold,x,.33,z,L);add(new T.ConeGeometry(.07,.12,8),gold,x,.5,z,L)}
        palm(-3.2,-1.6,L);palm(3.2,-1.6,L)}};
    SDL.forEach((k,i)=>{const P=SDP[k],l=Math.max(0,Math.min(3,+SDC[i]||0));const mk=(lv,vis)=>{const L=new T.Group();L.position.set(P[0],0,P[1]);L.rotation.y=P[2]>0?0:Math.PI;L.userData.act='sd_'+k;S.add(L);sdBuild(L,k,lv);if(!vis)L.visible=false;return L};
      const cur=mk(l,true);if(!V&&!ADMF()&&l<3){NX['s'+k]=mk(l+1,false);NX['s'+k+'c']=cur}})}
  // 🏠 (v32.0) دار الأيتام: أرض فارغة ← ١…٥ طوابق ملوّنة، وأمامها ساحة لعب (أراجيح وزحليقة). الطابق التالي مبنيّ مخفيًّا (NX.yt) ويظهر بلا إعادة بناء.
  {const YL=V?Math.max(0,Math.min(YTM,V.yt|0)):ytLv(),FC=[0xf6a5c0,0x8cc8f0,0x9fdcae,0xffd977,0xc9b3f0],FH=1.9;
    const ytB=(G,lv)=>{const cr=M(night?0xd9c3a8:0xffe4c2,{roughness:.55}),wd=M(0x8f6238),gl=new T.MeshStandardMaterial({color:night?0xffe6a0:0xa9d6ef,roughness:.2,metalness:.2,emissive:night?0xffd27a:0x000000,emissiveIntensity:night?.85:0});
      const lot=add(new T.PlaneGeometry(11,12),M(lv?(night?0x3f7d3a:0x6cc95f):0xb08a5c,{roughness:1,polygonOffset:true,polygonOffsetFactor:-2}),0,.05,0,G);lot.rotation.x=-Math.PI/2;lot.receiveShadow=true;
      if(!lv){[[-5,-4],[5,-4],[-5,4],[5,4],[0,-4],[0,4],[-5,0],[5,0]].forEach(([x,z])=>box(.12,.6,.12,M(0xc98a3a),x,.3,z,G));
        [[-5,-4,-5,4],[5,-4,5,4],[-5,-4,5,-4],[-5,4,5,4]].forEach(([x1,z1,x2,z2])=>box(Math.abs(x2-x1)||.03,.04,Math.abs(z2-z1)||.03,M(0xff6b3a),(x1+x2)/2,.5,(z1+z2)/2,G));
        box(.12,1.6,.12,wd,-1,.8,4.3,G);box(.12,1.6,.12,wd,1,.8,4.3,G);box(2.6,1.2,.08,M(0xffffff),0,1.8,4.32,G);
        label(V?'🏠 أرض دار الأيتام':'🏠 هنا تُبنى دار الأيتام',0,2.9,4.3,.62,G);return}
      // (v32.3) طلب الشيخ: «جدار حلو ويتطوّر» — السور يكبر مع الطوابق: ١ أوتاد خشب ملوّنة · ٢ طابوق بحافّة بيضاء · ٣ جدار ملوّن بأعمدة
      //  · ٤ + فوانيس وأحواض ورد · ٥ رخام أبيض بحافّة ذهبية وبوابة ذهبية. وعلى البوابة دائمًا لوحة «دار الأيتام»
      {const WX=5.3,WZ=5.7,GX=1.4,wt=lv,gold=M(0xf5c518,{roughness:.45,emissive:0x6b4c00,emissiveIntensity:.25}),wcol=[0,0x8f6238,0xc0603a,0xfff0dc,0xfff0dc,0xfbfaf6][wt],wh=[0,.55,.7,.95,.95,1.1][wt],
          wm=M(wcol,{roughness:wt>=5?.35:.8}),cap=wt>=5?gold:M(0xffffff),pil=M(wt>=5?0xffffff:wt>=3?0xf6e3c4:0xa84f2e),lmp=M(0xfff1b0,{emissive:0xffd860,emissiveIntensity:night?1.8:.3});
        const segs=[[-WX,-WZ,WX,-WZ],[-WX,-WZ,-WX,WZ],[WX,-WZ,WX,WZ],[-WX,WZ,-GX,WZ],[GX,WZ,WX,WZ]],posts=[];
        segs.forEach(([x1,z1,x2,z2],si)=>{const len=Math.hypot(x2-x1,z2-z1),hz=z1===z2;
          if(wt===1){for(let d=0;d<=len+.01;d+=.55){const x=x1+(x2-x1)*d/len,z=z1+(z2-z1)*d/len;box(.1,.55,.1,M(FC[(si*7+Math.round(d/.55))%5]),x,.28,z,G)}box(hz?len:.06,.06,hz?.06:len,M(0xffffff),(x1+x2)/2,.42,(z1+z2)/2,G);return}
          box(hz?len:.22,wh,hz?.22:len,wm,(x1+x2)/2,wh/2,(z1+z2)/2,G);box(hz?len+.06:.3,.08,hz?.3:len+.06,cap,(x1+x2)/2,wh+.04,(z1+z2)/2,G);
          if(wt===2)for(let d=.3;d<len;d+=.6){const x=x1+(x2-x1)*d/len,z=z1+(z2-z1)*d/len;box(hz?.03:.24,wh-.1,hz?.24:.03,M(0xe8d9c4),x,wh/2,z,G)} // خطوط الطابوق
          if(wt>=3){const n=Math.max(1,Math.round(len/1.3));for(let k=0;k<n;k++){const a=(k+.5)/n,x=x1+(x2-x1)*a,z=z1+(z2-z1)*a,pc=M(wt>=5?0xf3e9d2:FC[(si+k)%5]);
            const pn=box(hz?len/n-.35:.03,wh-.35,hz?.03:len/n-.35,pc,x+(hz?0:(x1<0?.12:-.12)),wh/2,z+(hz?(z1<0?.12:-.12):0),G);pn.castShadow=false;const pn2=box(hz?len/n-.35:.03,wh-.35,hz?.03:len/n-.35,pc,x+(hz?0:(x1<0?-.12:.12)),wh/2,z+(hz?(z1<0?-.12:.12):0),G);pn2.castShadow=false}
            for(let k=0;k<=n;k++)posts.push([x1+(x2-x1)*k/n,z1+(z2-z1)*k/n])}});
        if(wt>=3){const seen={};posts.forEach(([x,z])=>{const key=x.toFixed(1)+','+z.toFixed(1);if(seen[key])return;seen[key]=1;box(.36,wh+.25,.36,pil,x,(wh+.25)/2,z,G);box(.44,.1,.44,cap,x,wh+.3,z,G);
          if(wt>=4){add(new T.SphereGeometry(.13,10,8),lmp,x,wh+.48,z,G).castShadow=false}else add(new T.SphereGeometry(.1,8,6),cap,x,wh+.42,z,G)})}
        if(wt>=4)[[-3.3,WZ],[3.3,WZ],[-WX,0],[WX,0],[0,-WZ]].forEach(([x,z],i)=>{box(Math.abs(z)===WZ?.9:.3,.16,Math.abs(z)===WZ?.3:.9,M(0x8f6238),x,wh+.13,z,G);for(let k=0;k<3;k++){const f=add(new T.SphereGeometry(.09,8,6),M([0xff6fa5,0xffd23f,0xb07cff][(k+i)%3]),x+(Math.abs(z)===WZ?(k-1)*.28:0),wh+.27,z+(Math.abs(z)===WZ?0:(k-1)*.28),G);f.castShadow=false}});
        // البوابة: عمودان وقوس عليه الاسم
        const gh=wt>=5?2.9:wt>=3?2.6:2.35,gp=wt>=5?gold:wt>=3?pil:M(0x8f6238);[-GX,GX].forEach(x=>{box(.4,gh,.4,gp,x,gh/2,WZ,G);box(.5,.12,.5,cap,x,gh+.06,WZ,G)});
        box(2*GX+.7,.86,.24,wt>=5?gold:M(wt>=3?0xffffff:0xa0522d),0,gh-.35,WZ,G);
        if(wt>=5){const ar=add(new T.TorusGeometry(GX,.09,8,24,Math.PI),gold,0,gh+.1,WZ,G);add(new T.SphereGeometry(.2,12,10),gold,0,gh+GX+.2,WZ,G)}
        [1,-1].forEach(k=>{const sg=new T.Mesh(new T.PlaneGeometry(2*GX+.5,.74),new T.MeshBasicMaterial({map:textSprite(T,'🏠 دار الأيتام','rgba(255,255,255,.97)','#b0124f').material.map,transparent:true}));sg.position.set(0,gh-.35,WZ+k*.13);if(k<0)sg.rotation.y=Math.PI;G.add(sg)})}
      const W=7,D=4.4,bz=-2.2,H=lv*FH;box(W+.3,.3,D+.3,M(0xc9b9a0),0,.15,bz,G);box(W,H,D,cr,0,.3+H/2,bz,G);
      for(let f=0;f<lv;f++){const y=.3+f*FH,fc=M(FC[f]);box(W+.12,.28,D+.12,fc,0,y+FH-.14,bz,G);
        for(let x=-W/2+.85;x<W/2-.5;x+=1.3){if(f===0&&Math.abs(x)<1.2)continue;[1,-1].forEach(k=>{const w=box(.7,.85,.05,gl,x,y+1.0,bz+k*(D/2+.01),G);w.castShadow=false;[-1,1].forEach(q=>box(.2,.85,.06,fc,x+q*.47,y+1.0,bz+k*(D/2+.02),G))})}
        for(let z=-D/2+.8;z<D/2-.5;z+=1.25)[1,-1].forEach(k=>{const w=box(.05,.85,.7,gl,k*(W/2+.01),y+1.0,bz+z,G);w.castShadow=false;[-1,1].forEach(q=>box(.06,.85,.2,fc,k*(W/2+.02),y+1.0,bz+z+q*.47,G))})}
      box(W+.35,.22,D+.35,M(0xffffff),0,.3+H+.1,bz,G);
      // المدخل: باب أخضر، مظلّة، درجات، لوحة «دار الأيتام» وقلب
      const fz=bz+D/2;box(1.2,1.5,.07,M(0x2f9e5a),0,1.05,fz+.02,G);box(.06,.06,.06,M(0xffd23f),.42,1.05,fz+.07,G);box(2.2,.1,1.1,M(FC[0]),0,1.95,fz+.55,G);[-1,1].forEach(x=>box(.08,1.6,.08,M(0xffffff),x,1.1,fz+1.05,G));
      box(2,.12,.5,M(0xd9d3c4),0,.06,fz+.35,G);
      {const sg=new T.Mesh(new T.PlaneGeometry(2.6,.56),new T.MeshBasicMaterial({map:textSprite(T,'🏠 دار الأيتام','rgba(255,255,255,0)','#b0124f').material.map,transparent:true}));sg.position.set(0,2.5,fz+.05);G.add(sg);box(2.8,.66,.06,M(0xffffff),0,2.5,fz+.01,G)}
      {const hm=M(0xe2504a,{emissive:0xe2504a,emissiveIntensity:night?.5:.1}),hy=.3+H-.7,hg=new T.Group();hg.position.set(0,hy,fz+.06);G.add(hg);[-1,1].forEach(k=>add(new T.CircleGeometry(.28,20),hm,k*.2,.1,0,hg));const r=add(new T.PlaneGeometry(.4,.4),hm,0,-.08,0,hg);r.rotation.z=Math.PI/4;hg.children.forEach(m=>m.castShadow=false);if(lv<2)hg.visible=false}
      // ممرّ حجري، أحواض ورد، شجرتان صغيرتان
      for(let z=fz+.7;z<5.6;z+=.7){const st=add(new T.CylinderGeometry(.32,.32,.05,10),M(0xe8dcc4),0,.08,z,G);st.castShadow=false}
      [[-1.5,4.7],[1.5,4.7],[-1.5,fz+1.4],[1.5,fz+1.4]].forEach(([x,z],i)=>{box(.9,.22,.5,M(0x8f6238),x,.11,z,G);for(let k=0;k<4;k++){const f=add(new T.SphereGeometry(.1,8,6),M([0xff6fa5,0xffd23f,0xb07cff,0xff8a3d][(k+i)%4]),x-.3+k*.2,.3,z,G);f.castShadow=false}});
      [[-4.4,-4.8],[4.4,-4.8]].forEach(([x,z],i)=>{add(new T.CylinderGeometry(.08,.11,.9,8),M(0x7a5230),x,.45,z,G);const b=add(TG[i%3],LF[i%LF.length],x,1.2,z,G);b.scale.setScalar(.55)});
      // ساحة اللعب: أرجوحتان (يمين) وزحليقة (يسار)
      {const sw=new T.Group();sw.position.set(3.7,0,2.9);G.add(sw);const fr=M(0xe2504a);[-1.1,1.1].forEach(x=>{const a=add(new T.CylinderGeometry(.05,.05,2.1,8),fr,x,1,-.45,sw);a.rotation.x=.22;const b=add(new T.CylinderGeometry(.05,.05,2.1,8),fr,x,1,.45,sw);b.rotation.x=-.22});
        const top=add(new T.CylinderGeometry(.05,.05,2.3,8),fr,0,2.02,0,sw);top.rotation.z=Math.PI/2;
        [-.5,.5].forEach((x,i)=>{const pv=new T.Group();pv.position.set(x,2,0);sw.add(pv);[-.14,.14].forEach(d=>add(new T.CylinderGeometry(.012,.012,1.5,4),M(0x555555),d,-.75,0,pv));box(.36,.05,.2,M(i?0x2f6fd0:0xffd23f),0,-1.5,0,pv);anim.push(t=>{pv.rotation.x=Math.sin(t*2+i*1.7)*(lv>=1&&!night?.45:.05)})})}
      {const sl=new T.Group();sl.position.set(-3.7,0,2.6);G.add(sl);const yl=M(0xffc21a),bl=M(0x2f6fd0);[-.35,.35].forEach(x=>box(.06,1.4,.06,bl,x,.7,-.8,sl));box(.8,.08,.6,bl,0,1.4,-.8,sl);
        const ld=box(.06,1.5,.06,bl,0,.7,-1.3,sl);ld.rotation.x=.2;const s1=box(.62,.05,2.1,yl,0,.78,.25,sl);s1.rotation.x=.62;[-.31,.31].forEach(x=>{const r=box(.05,.14,2.1,yl,x,.86,.25,sl);r.rotation.x=.62})}
      {const ry=.3+H+.2,bw=4.6;[-1.6,1.6].forEach(x=>box(.1,1.1,.1,M(0x555555),x,ry+.55,fz-.35,G));box(bw+.2,1.06,.1,new T.MeshBasicMaterial({color:0xfff5f8}),0,ry+1.05,fz-.38,G);
        const sg=new T.Mesh(new T.PlaneGeometry(bw,.95),new T.MeshBasicMaterial({map:textSprite(T,'🏠 دار الأيتام','rgba(255,255,255,0)','#b0124f').material.map,transparent:true}));sg.position.set(0,ry+1.05,fz-.32);G.add(sg)} // (v32.3) لوحة كبيرة على السطح نحو الشارع
      if(lv>=3){const bn=M(0xffffff);[[-W/2+.4,FC[2]],[W/2-.4,FC[3]]].forEach(([x,c])=>{add(new T.CylinderGeometry(.03,.03,1.1,6),bn,x,.3+H+.75,bz,G);const fl=box(.5,.3,.02,M(c),x+.26,.3+H+1.1,bz,G);fl.castShadow=false})}
      if(lv>=5){const sun=M(0xffd23f,{emissive:0xffb000,emissiveIntensity:.4});add(new T.CylinderGeometry(.9,.9,.12,24),M(0x9fdcae),0,.3+H+.27,bz,G);add(new T.SphereGeometry(.35,14,10),sun,0,.3+H+.6,bz,G)}};
    const mkY=(lv,vis)=>{const G=new T.Group();G.position.set(YTP[0],0,YTP[1]);G.rotation.y=-Math.PI/2;G.userData.act='yatim';S.add(G);ytB(G,lv);if(!vis)G.visible=false;return G};
    const cur=mkY(YL,true);if(!V&&!ADMF()&&YL<YTM){NX.yt=mkY(YL+1,false);NX.ytc=cur}
    if(!V){const MG=new T.Group();MG.position.set(YTP[0],0,YTP[1]);S.add(MG);const mg=[['🎁','#e2504a'],['🔨','#f0a020'],['🤍','#c2185b']].map(([e,c])=>{const s=markSprite(T,e,c,1.1);s.visible=false;MG.add(s);marks.push(s);return s});S.userData.ytMk=mg}}
  // 🎁 (v15.9) ٨ هدية اليوم المخفية (صندوق صغير بشريط ذهبي، نصفه خلف شيء)
  if(!V&&!D.gf){const g=GIFTS[seed()%GIFTS.length],G=new T.Group();G.position.set(g[0],0,g[1]);G.rotation.y=.5;G.userData.act='gift';S.add(G);gfG=G;
    const rb=M(0xffd23f,{metalness:.4,roughness:.3});box(.5,.42,.5,M(0xe2304a),0,.21,0,G);box(.54,.1,.54,M(0xc81f38),0,.44,0,G);box(.1,.47,.54,rb,0,.235,0,G);box(.54,.47,.1,rb,0,.235,0,G);
    [-1,1].forEach(k=>{const l=ell(.11,1.3,.6,.6,rb,k*.1,.54,0,G);l.rotation.z=k*.5});anim.push(t=>{G.position.y=Math.max(0,Math.sin(t*2.2))*.06;G.rotation.y=.5+Math.sin(t*.8)*.15})}
  // 🌷 (v15.9) ٩ المدينة تزهر بأعمال الطفل: وردة لكل عمل صالح (حتى ٤٠٠) وشجرة صغيرة لكل ١٠ أعمال (حتى ٣٠)
  {const n=V?0:Math.min(400,BLOOM.n|0),nt=V?0:Math.min(30,Math.floor((BLOOM.n|0)/10));let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    const bad=(x,z)=>x<-2.6&&x>XLc-.4&&z>-HZ-.35&&z<HZNc+.35||Math.abs(x)<3||x<-2.4&&x>-11.2&&z<-14.8&&z>-25||Math.abs(Math.abs(z)-4.9)<1.6&&Math.abs(x)<19||Object.values(SPOT).some(([a,b])=>Math.hypot(x-a,z-b)<3.9)||x>17.5||NOFL(x,z)||Math.abs(x-FARM[0])<3.8&&Math.abs(z-FARM[1])<4||x<-3&&x>-21&&z>32&&z<41||Math.hypot(x-PKC[0],z-PKC[1])<9||Math.hypot(x-HSP[0],z-HSP[1])<6||Math.hypot(x-FLK[0],z-FLK[1])<6||Math.abs(z-NBZ)<3&&Math.abs(Math.abs(x)-7)<3;
    if(n){const fl=[0xff4f7a,0xffd23f,0xc58bff,0xff8c42,0xffffff,0xff6fb5,0x4fc3ff],FL=[];let k=0;
      while(FL.length<n&&k<20000){k++;const a=rnd()*Math.PI*2,r=4+rnd()*36,x=Math.cos(a)*r,z=Math.sin(a)*r;if(bad(x,z))continue;FL.push([x,z,fl[FL.length%fl.length],1.35])}
      flowers(T,S,FL);S.userData.bloomN=FL.length}
    let k=0,i=0;sd=99;while(i<nt&&k<5000){k++;const a=rnd()*Math.PI*2,r=12+rnd()*30,x=Math.cos(a)*r,z=Math.sin(a)*r;if(bad(x,z)||Math.abs(x)<5||PALZ&&x<-2&&x>XLc-7&&z>-HZ-12&&z<HZNc+7)continue; /* (v32.4) ساحة مفتوحة حول القصر بلا أشجار */tree(x,z,null,.75+((i*7)%4)*.08);i++}}
  // 🚦 (v16.3) أعمدة الإشارات: لكل ممرّ عمودان (واحد لكل اتجاه) بذراع فوق الحارتين، وإشارة المشاة (رجل أحمر/أخضر) تواجه الطرف الآخر
  {const pm=M(0x3a3f47,{metalness:.5,roughness:.4}),hm=M(0x15171a),L=[];
    const lamp=(c,G,x,y,z)=>{const m=new T.MeshBasicMaterial({color:0x2a2a2a});m.userData.c=c;const b=new T.Mesh(new T.CylinderGeometry(.13,.13,.06,14),m);b.rotation.x=Math.PI/2;b.position.set(x,y,z);G.add(b);return m};
    const man=(c,G,x,y,z,ry)=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');g.fillStyle='#111';g.fillRect(0,0,64,64);g.font='44px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText('🚶',32,36);
      const im=g.getImageData(0,0,64,64);for(let i=0;i<im.data.length;i+=4){if(im.data[i+3]>0&&(im.data[i]+im.data[i+1]+im.data[i+2])>60){im.data[i]=c[0];im.data[i+1]=c[1];im.data[i+2]=c[2]}}g.putImageData(im,0,0);
      const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),color:0x444444});const pl=new T.Mesh(new T.PlaneGeometry(.34,.34),m);pl.position.set(x,y,z);pl.rotation.y=ry;G.add(pl);return m};
    [-4.6,4.6].forEach(zc=>[1,-1].forEach(dir=>{const sx=dir*(R1+.45),sz=zc-dir*1.9,G=new T.Group();G.userData.rd=1;G.position.set(sx,0,sz);S.add(G);
      box(.14,4.2,.14,pm,0,2.1,0,G);const arm=box(R1-.2,.12,.12,pm,-dir*(R1-.2)/2,4.05,0,G);arm.castShadow=false;
      // رأس إشارة السيارات فوق منتصف الحارتين، يواجه السيارات القادمة
      const hx=-dir*(R1*.5+.45),fz=-dir*.2;box(.42,1.2,.32,hm,hx,3.45,0,G);box(.5,.08,.4,hm,hx,4.08,0,G);
      const r=lamp(0xff2a2a,G,hx,3.82,fz),y=lamp(0xffb020,G,hx,3.45,fz),gr=lamp(0x22dd55,G,hx,3.08,fz);
      // إشارة أصغر على العمود نفسه
      box(.3,.85,.24,hm,-dir*.25,2.4,0,G);const r2=lamp(0xff2a2a,G,-dir*.25,2.66,fz*.9),y2=lamp(0xffb020,G,-dir*.25,2.4,fz*.9),g2=lamp(0x22dd55,G,-dir*.25,2.14,fz*.9);
      // إشارة المشاة تواجه الطرف الآخر من الشارع
      box(.12,.85,.42,hm,-dir*.13,1.75,dir*.35,G);const pr=man([255,50,50],G,-dir*.2,1.96,dir*.35,dir>0?-Math.PI/2:Math.PI/2),pg=man([60,230,110],G,-dir*.2,1.56,dir*.35,dir>0?-Math.PI/2:Math.PI/2);
      L.push({r,y,gr,r2,y2,g2,pr,pg})}));
    // خطوط التوقّف البيضاء قبل كل ممرّ
    [-4.6,4.6].forEach(zc=>[1,-1].forEach(dir=>{const l=add(new T.PlaneGeometry(R1-.2,.22),line,dir*R1/2,.023,zc-dir*1.3);l.rotation.x=-Math.PI/2;l.castShadow=false;l.userData.rd=1}));
    const on=(m,k)=>{m.color.setHex(k?m.userData.c:0x2a2a2a)};
    anim.push(t=>{const s=sig(),bl=Math.sin(t*8)>0;L.forEach(o=>{on(o.r,s==='r');on(o.y,s==='y');on(o.gr,s==='g');on(o.r2,s==='r');on(o.y2,s==='y');on(o.g2,s==='g');
      const pg=s==='r',pr=!pg;o.pg.color.setHex(pg?0xffffff:0x333333);o.pr.color.setHex(pr?0xffffff:0x333333)})})}
  shiftScene(S);try{bakeShadows(S,night)}catch(e){console.error('bake',e)}
  Object.assign(S.userData,{marks,trees,lit,cat,fmW,cfG,gfG});try{mergeStatic(S)}catch(e){console.error('merge',e)}try{grade(S)}catch(e){}try{detail(S)}catch(e){console.error('detail',e)}return S} // (v44.8) التدرّج بعد الدمج: قبله كانت الحركات تعيد بعض الألوان فتُحسب «متحرّكة» ولا تُدمج (+٣٦ قطعة)
// (v16.2) يزيح كل ما في المشهد حسب fX (ما عدا الشارع الجديد المعلَّم rd): الأشياء التي في جهة واحدة تُزاح، والمجموعات الممتدّة على الجهتين
// يُزاح أبناؤها كلٌّ وحده، وزهور InstancedMesh كلّ زهرة وحدها، والأشياء الضيّقة فوق الشارع (لافتات، حبال زينة) تتّسع معه
// (v17.4) طلب الشيخ: «اللعبة صارت تعلق». كان المشهد ≈١٠٤٠٠ قطعة و≈٢٧٦٠ رسمة في كل إطار (+ الظلال)، وفي الليل ٦٦ ضوءًا.
// الحلّ: دمج القطع الثابتة. داخل كل مجموعة يلمسها الطفل (act/p/t/l/fk…) تُدمج القطع التي لها نفس المادّة في قطعة واحدة،
// فيبقى اللمس والإخفاء والتكبير على مستوى المجموعة كما هو. ما يتحرّك أو يتغيّر لونه/ظهوره يُكتشف بتشغيل حركات المشهد
// عدّة مرّات (وبتبديل إشارة المرور) قبل الدمج، فلا يُدمج. لا تُدمج: الشفّافة، ذات الخامة المرسومة (canvas)، المخفيّة، وما في userData.
// يدمج قائمة قطع (لها نفس المادّة) في هندسة واحدة؛ mxOf(m) = مصفوفة القطعة بالنسبة للمجموعة التي ستحمل الناتج
function bakeMerge(L,mxOf){const T=THREE,P=[],N=[],Cc=[],col=!!L[0].geometry.attributes.color;let cs=false,rs=false;
  L.forEach(m=>{let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();if(!g.attributes.normal)g.computeVertexNormals();const mx=mxOf(m);g.applyMatrix4(mx);
    const p=g.attributes.position.array,n=g.attributes.normal.array,c=col&&g.attributes.color?g.attributes.color.array:null,flip=mx.determinant()<0;
    for(let i=0;i+8<p.length;i+=9){const ord=flip?[0,6,3]:[0,3,6];for(const q of ord){P.push(p[i+q],p[i+q+1],p[i+q+2]);N.push(n[i+q],n[i+q+1],n[i+q+2]);if(col)Cc.push(c?c[i+q]:1,c?c[i+q+1]:1,c?c[i+q+2]:1)}}
    g.dispose();cs=cs||m.castShadow;rs=rs||m.receiveShadow;m.parent.remove(m)});
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));if(col)G.setAttribute('color',new T.Float32BufferAttribute(Cc,3));G.computeBoundingSphere();
  const M2=new T.Mesh(G,L[0].material);M2.castShadow=cs;M2.receiveShadow=rs;return M2}
// (v17.4) دمج داخل سيارة أو شخص: لكل مجموعة (الجسم، الرأس، الذراعين، الساقين…) تُدمج قطعها المباشرة التي تشترك في نفس المادّة نفسها.
// الحركة على مستوى المجموعات فتبقى كما هي، والقطعة الأولى في الجذر (الجسم/الثوب الذي يُلوَّن) لا تُمسّ، ولا ما يُشار إليه في userData.
// (v17.5) مفتاح خصائص المادّة: قطعتان بمادّتين مختلفتين لكن متطابقتين في الخصائص تُدمجان معًا
function matKey(a){if(!a||Array.isArray(a))return null;if(a.transparent||a.map||a.alphaMap||a.envMap||a.onBeforeCompile&&a.onBeforeCompile.toString().length>20)return null;
  return [a.type,a.color&&a.color.getHex(),a.emissive&&a.emissive.getHex(),a.emissiveIntensity,a.roughness,a.metalness,a.side,a.flatShading,a.vertexColors,a.fog,a.depthWrite,a.depthTest,a.polygonOffset,a.polygonOffsetFactor,a.wireframe,a.toneMapped].join('/')}
// (v17.5) مدينة الألعاب كانت ≈٣٩٠ رسمة في كل إطار (كل عمود وراية وحصان قطعة بمادّة خاصّة) لأنها خارج الدمج الثابت.
// هنا: داخل كل مجموعة (ما عدا الأشخاص) تُدمج القطع المباشرة المتشابهة في الخصائص؛ الحركة على مستوى المجموعات (الدولاب، الدوّامة، الخيول، الميزان) تبقى كما هي.
function mergeProps(G){const refs=new Set();G.traverse(o=>{const u=o.userData;if(u)Object.values(u).forEach(v=>(Array.isArray(v)?v:[v]).forEach(x=>{if(x&&x.isObject3D)refs.add(x)}))});
  const XS=[];const walk=X=>{if(X.isLOD||(X!==G&&X.userData&&(X.userData.arms||X.userData.legs||X.userData.head)))return;if(X.children.length>1)XS.push(X);X.children.forEach(walk)};walk(G);
  XS.forEach(X=>{const by=new Map();X.children.forEach(c=>{if(!c.isMesh||c.isInstancedMesh||c.children.length||refs.has(c)||!c.visible||Object.keys(c.userData).length)return;
      const k0=matKey(c.material);if(!k0||!c.geometry||!c.geometry.attributes.position)return;const k=k0+(c.geometry.attributes.color?'c':'');if(!by.has(k))by.set(k,[]);by.get(k).push(c)});
    by.forEach(L=>{if(L.length<2)return;L.forEach(m=>m.updateMatrix());X.add(bakeMerge(L,m=>m.matrix))})});return G}
function mergeKids(G){const refs=new Set();G.traverse(o=>{const u=o.userData;if(u)Object.values(u).forEach(v=>(Array.isArray(v)?v:[v]).forEach(x=>{if(x&&x.isObject3D)refs.add(x)}))});
  const XS=[];G.traverse(X=>{if(!X.isLOD&&X.children.length>1)XS.push(X)});
  XS.forEach(X=>{const by=new Map();X.children.forEach((c,i)=>{if(!c.isMesh||c.isInstancedMesh||c.children.length||refs.has(c)||(X===G&&i===0)||!c.visible)return;const a=c.material;
      if(!a||Array.isArray(a)||a.transparent||a.map||!c.geometry||!c.geometry.attributes.position||Object.keys(c.userData).length)return;const k=a.uuid+(c.geometry.attributes.color?'c':'');if(!by.has(k))by.set(k,[]);by.get(k).push(c)});
    by.forEach(L=>{if(L.length<2)return;L.forEach(m=>m.updateMatrix());X.add(bakeMerge(L,m=>m.matrix))})});return G}
// (v44.8) تدرّج الألوان (مرة واحدة عند بناء المدينة، بلا كلفة أثناء اللعب): الألوان الفاقعة جدًّا (الأخضر الليموني خصوصًا) تهدأ قليلًا
// وتغمق درجة، فتبدو المدينة طبيعية وأعمق بدل ألوان اللعبة البلاستيكية. كل مادة تُدرَّج مرة واحدة فقط (userData.gr).
function grade(S){if(window.City3D&&City3D.noGrade)return;const h={},C=new THREE.Color(),one=c=>{c.getHSL(h);if(h.s<.35)return false;const g=h.h>.2&&h.h<.45;c.setHSL(g?h.h-.012:h.h,h.s*(g?.8:.9),h.l*(g?(h.l>.45?.8:.92):.96));return true};
  S.traverse(o=>{if(!o.isMesh)return;const m=o.material,ms=Array.isArray(m)?m:[m];ms.forEach(x=>{if(!x||!x.color||x.isMeshBasicMaterial||x.userData.gr)return;x.userData.gr=1;one(x.color)});
    // ألوان النقاط (مثل أرض المدينة الخضراء الكبيرة): تُدرَّج كذلك، أما تظليل الأوراق الرمادي (بلا لون) فلا يتغيّر
    const ca=o.geometry&&o.geometry.attributes.color;if(!ca||o.geometry.userData.gr||ca.itemSize<3||ms.some(x=>x&&x.isMeshBasicMaterial))return;o.geometry.userData.gr=1;let ch=0;
    for(let i=0;i<ca.count;i++){C.setRGB(ca.getX(i),ca.getY(i),ca.getZ(i));if(one(C)){ca.setXYZ(i,C.r,C.g,C.b);ch=1}}if(ch)ca.needsUpdate=true})}
// (v44.9) «الظلال المطبوعة» — الخطوة ٢ من «التجسيم يقوى وتبقى خفيفة»: ظلّ كل بناية/جدار/شجرة يُحسب مرة واحدة عند بناء المدينة
// (إسقاط صندوقها باتجاه الشمس الثابت 14,24,12) ويُطبع على الأرض كشكل ناعم الحواف، مع «ظلّ تلامس» خفيف حول قاعدة كل جدار.
// كلّه في قطعتين فقط (رسمتان)، بلا أي حساب ظلّ أثناء اللعب. الظلّ الحيّ يغطّي فقط مربع الوسط (±20)، فالمطبوع:
//  - B.out: تلامس القواعد في كل مكان + ظلال ما خارج مربع الوسط (دائمًا ظاهرة)
//  - B.in : ظلال داخل مربع الوسط — تظهر فقط إذا كانت الظلال الحيّة مطفأة (الوضع الخفيف أو الجهاز الضعيف)
// التداخل لا يغمّق مرتين: كل الظلال على ارتفاع واحد تقريبًا ومع depthWrite و depthFunc Less أوّل ظلّ يُرسم يكفي.
let BKT=null;
function bakeShadows(S,night){if(window.City3D&&City3D.noBake)return;const T=THREE,t0=performance.now();S.updateMatrixWorld(true);
  if(!BKT){const c=document.createElement('canvas');c.width=64;c.height=2;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,64,0);
    for(let i=0;i<=8;i++){const u=i/8,a=1-u*u*(3-2*u);g.addColorStop(u,'rgba(255,255,255,'+a.toFixed(3)+')')}x.fillStyle=g;x.fillRect(0,0,64,2);BKT=new T.CanvasTexture(c);BKT.wrapS=BKT.wrapT=T.ClampToEdgeWrapping}
  const LX=14/24,LZ=12/24; // إزاحة الظلّ على الأرض لكل متر ارتفاع
  const lc=new T.OrthographicCamera(-20,20,20,-20,1,200);lc.position.set(14,24,12);lc.lookAt(0,0,0);lc.updateMatrixWorld(true);const LV=new T.Vector3();
  const inLive=(x,z)=>{LV.set(x,0,z).applyMatrix4(lc.matrixWorldInverse);return Math.abs(LV.x)<18.5&&Math.abs(LV.y)<18.5};
  const hull=P=>{P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),L=[],U=[];
    for(const p of P){while(L.length>=2&&cr(L[L.length-2],L[L.length-1],p)<=0)L.pop();L.push(p)}for(let i=P.length-1;i>=0;i--){const p=P[i];while(U.length>=2&&cr(U[U.length-2],U[U.length-1],p)<=0)U.pop();U.push(p)}
    L.pop();U.pop();return L.concat(U)};
  // شكل = مضلّع محدّب [x,z] (عكس عقارب الساعة) → قلب غامق (u=0) + حافّة ناعمة بعرض m إلى u=1
  const mk=()=>({p:[],u:[],core:[],ring:[]}),Bo=mk(),Bi=mk(),A=[];
  const shape=(D,H,y,m,core)=>{const n=H.length;if(n<3)return;const b=D.p.length/3;
    for(let i=0;i<n;i++){const p=H[(i+n-1)%n],c=H[i],q=H[(i+1)%n];let e1x=c[1]-p[1],e1z=-(c[0]-p[0]),e2x=q[1]-c[1],e2z=-(q[0]-c[0]);
      // hull عكس عقارب الساعة في (x,z) ← العمودي للخارج على الضلع (dx,dz) هو (dz,-dx)
      const l1=Math.hypot(e1x,e1z)||1,l2=Math.hypot(e2x,e2z)||1;e1x/=l1;e1z/=l1;e2x/=l2;e2z/=l2;let nx=e1x+e2x,nz=e1z+e2z;const ln=Math.hypot(nx,nz)||1;nx/=ln;nz/=ln;
      const k=Math.min(3,1/Math.max(.34,nx*e1x+nz*e1z));D.p.push(c[0],y,c[1],c[0]+nx*m*k,y,c[1]+nz*m*k);D.u.push(0,.5,1,.5)}
    for(let i=0;i<n;i++){const j=(i+1)%n,a=b+i*2,c2=b+j*2;D.ring.push(a,a+1,c2+1,a,c2+1,c2);if(core&&i>0&&i<n-1)D.core.push(b,b+i*2,b+j*2)}};
  const V=new T.Vector3(),BB=new T.Box3(),M4=new T.Matrix4(),vis=o=>{for(let a=o;a;a=a.parent)if(!a.visible)return false;return true};
  // الصناديق والمنشورات: زوايا الصندوق؛ الأشكال المدوّرة (أوراق، قباب، أعمدة): ثماني داخل الصندوق فيكون ظلّها مدوّرًا.
  // أشكال مدموجة/مفرّغة (سياج حول قطعة أرض كاملة) لا تُطبع إلا إذا كانت صغيرة، وإلا ملأت القطعة كلّها ظلًّا
  const BOXY=/^(Box|Extrude)/,ROUND=/^(Cylinder|Sphere|Cone|Icosahedron|Dodecahedron|Octahedron|Lathe|Capsule|Torus)/;
  const one=(g,mw)=>{const bb=g.boundingBox,ty=g.type||'';BB.copy(bb).applyMatrix4(mw);const w=BB.max.x-BB.min.x,d=BB.max.z-BB.min.z,h=BB.max.y-BB.min.y;
    if(h<.5||Math.max(w,d,h)<1.1||w*d<.04&&h<2.5)return;/* أشياء صغيرة جدًّا: لا يُرى ظلّها ويكلّف */const bx=BOXY.test(ty),rd=!bx&&ROUND.test(ty);if(!bx&&!rd&&w*d>5)return;if(w*d>220||w>30||d>30)return;
    const y0=BB.min.y,P=[],F=[],cx=(bb.min.x+bb.max.x)/2,cz=(bb.min.z+bb.max.z)/2,rx=(bb.max.x-bb.min.x)/2,rz=(bb.max.z-bb.min.z)/2;
    const pt=(x,y,z,f)=>{V.set(x,y,z).applyMatrix4(mw);const gy=V.y-Math.max(0,y0);P.push([V.x-LX*gy,V.z-LZ*gy]);if(f)F.push([V.x,V.z])};
    if(bx)for(let i=0;i<8;i++)pt(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z,!(i&2));
    else for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.26,x=cx+Math.cos(a)*rx*.9,z=cz+Math.sin(a)*rz*.9;if(ty[0]==='S'||ty[0]==='I'||ty[0]==='D'||ty[0]==='O')pt(x,(bb.min.y+bb.max.y)/2,z,1);else{pt(x,bb.min.y,z,1);pt(x,bb.max.y,z,0)}}
    const gl=Math.max(0,Math.round(Math.min(y0,.3)*50)/50)+.03,Hs=hull(P);let hx=0,hz=0;Hs.forEach(q=>{hx+=q[0];hz+=q[1]});hx/=Hs.length;hz/=Hs.length;
    shape(inLive(hx,hz)?Bi:Bo,Hs,gl,.55,true);if(y0<.35&&h>.8&&w*d>2)A.push([hull(F),gl])};
  // (v48.5) ما يتحرّك (mv) لا يُطبع ظلّه على الأرض ولا يدخل خريطة الظلّ الثابتة: كان ظلّه يبقى بمكانه وهو يمشي؛ له ظلّ مستدير يمشي معه (SHB)
  {const M=[];S.traverse(o=>{if(o.userData.mv)M.push(o)});M.forEach(o=>o.traverse(c=>{if(c.isMesh)c.castShadow=false}))}
  S.traverse(o=>{if(!o.isMesh||!o.castShadow||!o.geometry||(o.userData&&o.userData.rd))return;const mt=o.material;if(!mt||Array.isArray(mt)||mt.transparent||mt.isMeshBasicMaterial)return;
    if(!vis(o))return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();if(!g.boundingBox||g.boundingBox.isEmpty())return;
    if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,M4);M4.premultiply(o.matrixWorld);one(g,M4)}}else one(g,o.matrixWorld)});
  A.forEach(([H,y])=>shape(Bo,H,y,.42,false)); // تلامس القواعد: حافّة فقط
  const mat=new T.MeshBasicMaterial({color:night?0x0a1030:0x1b2a3a,map:BKT,transparent:true,opacity:night?.28:.55,depthWrite:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-30}); // (v46.9) إزاحة أكبر حتى ما يتعارك الظل المرسوم ويا العشب بكروت التلفونات
  const build=D=>{if(!D.p.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(D.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(D.u,2));
    g.setIndex(D.core.concat(D.ring));g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.renderOrder=-1;m.frustumCulled=false;m.userData.bake=1;S.add(m);return m};
  const bo=build(Bo),bi=build(Bi);S.userData.bake={out:bo,in:bi,n:(Bo.p.length+Bi.p.length)/6,tris:((Bo.core.length+Bo.ring.length+Bi.core.length+Bi.ring.length)/3)|0,ms:Math.round(performance.now()-t0)};if(bi)bi.visible=false}
// (v45.0) «الملمس» — الخطوة ٣ من «التجسيم يقوى وتبقى خفيفة»: طابوق على الجدران الملوّنة، رخام على الأبيض/الكريمي، خشب على البنّي.
// (العشب جُرّب وحُذف: يغطّي أكبر مساحة من الشاشة فيكلّف، ولا يكاد يُرى من ارتفاع الكاميرا.)
// الكلفة المقيسة (نفس المشهد، Intel UHD 620): +١٫٢–١٫٦ ملي ثانية للإطار بالوضع الكامل (≈٩٪) و+٠٫٨٥ بالخفيف (٧٪) ← ليس مجانيًّا، لذلك:
// المدينة تفتح دائمًا بلا ملمس (detail() يصنّف فقط: userData.detK)، و adapt() يشغّله (detOn) فقط إذا كان الجهاز مرتاحًا
// (فوق ٥٥ إطارًا/ث مرتين بالدقّة الكاملة والظلال شغّالة، وليس الوضع الخفيف، والكرت highp)، ويطفئه (detOff) نهائيًّا لهذه الجلسة إذا نزل تحت ٤٥.
// فالتلفونات الضعيفة لا تدفع شيئًا، والقويّة عندها فائض أصلًا.
// أربع صور صغيرة (128×128) تُرسم مرة واحدة وتُشارَك؛ النقش يُحسب من مكان السطح في العالم (لا من إحداثيات القطعة)، فيعمل على القطع المدموجة
// ولا يزيد أي رسمة. النقش «مُضاعِف» قريب من ١ فلا يغيّر لون المادة، بل يضيف خطوطًا خفيفة. يُطبَّق بعد الدمج (الدمج يرفض المواد ذات onBeforeCompile).
let DTX=null,DETOK=false,DETACT=false;
function detTex(){if(DTX)return DTX;const T=THREE,N=128,mk=f=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N);
    let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;f(im.data,rnd);x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;return t},
    put=(d,i,v)=>{v=Math.max(0,Math.min(255,v|0));d[i]=d[i+1]=d[i+2]=v;d[i+3]=255},
    vn=(rnd,n)=>{const g=[];for(let i=0;i<n*n;i++)g.push(rnd());return (x,y)=>{const X=x*n,Y=y*n,i=Math.floor(X),j=Math.floor(Y),fx=X-i,fy=Y-j,s=t=>t*t*(3-2*t),
      a=g[(j%n)*n+i%n],b=g[(j%n)*n+(i+1)%n],c=g[((j+1)%n)*n+i%n],e=g[((j+1)%n)*n+(i+1)%n];return a+(b-a)*s(fx)+(c-a)*s(fy)+(a-b-c+e)*s(fx)*s(fy)}};
  DTX={
    // طابوق: ٤ صفوف × طابوقتان في كل متر، الصفوف متزاحفة، ملاط أغمق، وكل طابوقة بدرجة مختلفة قليلًا
    brick:mk((d,r)=>{const sh=[];for(let i=0;i<16;i++)sh.push(r());const n=vn(r,16);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const row=y>>5,xx=(x+(row&1)*32)%N,col=xx>>6,
      m=(y%32)<3||(xx%64)<3;put(d,(y*N+x)*4,m?150:205+sh[(row*2+col)%16]*45+n(x/N,y/N)*12)}}),
    // رخام: عروق ناعمة متموّجة + فواصل بلاطات خفيفة كل ٦٤ نقطة
    marble:mk((d,r)=>{const n=vn(r,8),n2=vn(r,32);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,v=y/N,w=Math.abs(Math.sin((u*3+v*2+n(u,v)*2.2)*Math.PI*2));
      const vein=Math.pow(1-w,10),gr=(x%64)<1||(y%64)<1;put(d,(y*N+x)*4,gr?200:236-vein*42-n2(u,v)*10)}}),
    // خشب: ألواح بعرض ٣٢ نقطة، عروق طولية متموّجة، وفاصل بين الألواح
    wood:mk((d,r)=>{const n=vn(r,8),sh=[];for(let i=0;i<8;i++)sh.push(r());for(let y=0;y<N;y++)for(let x=0;x<N;x++){const pl=y>>5,u=x/N,v=y/N,
      g=Math.sin((v*40+n(u*4%1,v)*3)*Math.PI)*.5+.5;put(d,(y*N+x)*4,(y%32)<2?150:200+sh[pl]*30-g*26)}}),
};
  return DTX}
// k: نوع النقش · sc: تكرار لكل متر · V/H: على الجدران (الأسطح العمودية) / على الأسطح الأفقية · lo/hi: مدى المضاعِف
const DK={brick:{sc:1,V:1,H:0,lo:.5,hi:1.06},marble:{sc:.45,V:1,H:1,lo:.55,hi:1.04},wood:{sc:.9,V:1,H:1,lo:.45,hi:1.08}};
function detMat(m,k){const o=DK[k],t=detTex()[k];m.userData.det=k;m.onBeforeCompile=sh=>{sh.uniforms.dTx={value:t};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vDW;varying vec3 vDN;').replace('#include <begin_vertex>',
      '#include <begin_vertex>\n#ifdef USE_INSTANCING\nmat4 dM=modelMatrix*instanceMatrix;\n#else\nmat4 dM=modelMatrix;\n#endif\nvDW=(dM*vec4(transformed,1.0)).xyz;vDN=mat3(dM)*objectNormal;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D dTx;varying vec3 vDW;varying vec3 vDN;').replace('#include <map_fragment>',
      `#include <map_fragment>\n{vec3 an=abs(vDN);bool hz=an.y>.6*length(vDN);${o.V&&o.H?'':o.V?'if(!hz)':'if(hz)'}{vec2 du=hz?vDW.xz:(an.x>an.z?vDW.zy:vDW.xy);
       diffuseColor.rgb*=mix(${o.lo.toFixed(3)},${o.hi.toFixed(3)},texture2D(dTx,du*${o.sc.toFixed(3)}).r);}}`)};
  m.customProgramCacheKey=()=>'det_'+k;m.needsUpdate=true}
function detail(S){if(window.City3D&&City3D.noDetail)return;const h={};S.traverse(o=>{if(!o.isMesh||(o.userData&&o.userData.rd)||o.userData.bake)return;const m=o.material;
  if(!m||Array.isArray(m)||!m.isMeshStandardMaterial||m.transparent||m.userData.det!==undefined||m.map||m.onBeforeCompile&&m.onBeforeCompile.toString().length>20)return;
  if(m.emissive&&m.emissive.getHex()&&m.emissiveIntensity>.05){m.userData.det=0;return}
  if(m.metalness>.3){m.userData.det=0;return} // الذهب والمعادن (القباب) تبقى ملساء
  // «الصفاء» = أكبر قناة − أصغرها (تشبع HSL يكذب في الألوان الفاتحة جدًّا: الكريمي يطلع «مشبعًا»)
  m.color.getHSL(h);const c=m.color,ch=Math.max(c.r,c.g,c.b)-Math.min(c.r,c.g,c.b);let k=null;
  if(ch<.13&&h.l>.68)k='marble';
  else if(h.h>.03&&h.h<.12&&ch>.18&&h.l>.15&&h.l<.45)k='wood';
  else if((h.h<.16||h.h>.94)&&ch>.13&&h.l>.42&&h.l<.88)k='brick';
  if(k){m.userData.det=null;m.userData.detK=k;if(DETACT)detMat(m,k)}else m.userData.det=0})}
function detOn(S){DETACT=true;S.traverse(o=>{const m=o.material;if(o.isMesh&&m&&!Array.isArray(m)&&m.userData.detK&&m.userData.det!==m.userData.detK)detMat(m,m.userData.detK)})}
// يُطفئ الملمس في مدينة مبنيّة (حين ينزل adapt() الجودة على جهاز ضعيف)
function detOff(S){DETACT=false;DETOK=false;const nb=function(){};S.traverse(o=>{const m=o.material;if(o.isMesh&&m&&!Array.isArray(m)&&typeof m.userData.det==='string'){m.onBeforeCompile=nb;m.customProgramCacheKey=()=>'nodet';m.userData.det=null;m.needsUpdate=true}})}
function mergeStatic(S){if(window.City3D&&City3D.noMerge)return;const T=THREE,anim=S.userData.anim||[],skip=new Set();
  const ud=(v,d)=>{if(!v||d>3)return;if(v.isObject3D){v.traverse(o=>skip.add(o));return}if(Array.isArray(v))v.forEach(x=>ud(x,d+1));else if(typeof v==='object'&&!v.isColor&&!v.isVector3)Object.values(v).forEach(x=>ud(x,d+1))};
  Object.keys(S.userData).forEach(k=>{if(k!=='anim'&&k!=='trees'&&k!=='lit')ud(S.userData[k],0)});
  const MS=[];S.traverse(o=>{if(o.isLOD){o.traverse(c=>skip.add(c));return}if(o.isMesh&&!o.isInstancedMesh)MS.push(o)});
  const visOK=o=>{for(let x=o;x;x=x.parent)if(!x.visible)return false;return true};
  const key=m=>{const a=m.material;return m.matrixWorld.elements.map(v=>v.toFixed(4)).join(',')+'|'+visOK(m)+'|'+(a&&a.uuid)+'|'+(a&&a.color?a.color.getHex():'')+'|'+(a&&a.opacity)+'|'+(a&&a.emissive?a.emissive.getHex()+':'+a.emissiveIntensity:'')+'|'+(m.geometry&&m.geometry.attributes.position?m.geometry.attributes.position.version:'')};
  S.updateMatrixWorld(true);const s0=MS.map(key),dyn=new Set(),C3=window.City3D,ds=C3?C3.debugSig:undefined;
  [[.37,0],[1.13,13],[2.71,20],[5.9,5],[13.3,22.5],[29.7,12.5]].forEach(([tt,sg])=>{if(C3)C3.debugSig=sg;try{anim.forEach(f=>f(tt,.05))}catch(e){}S.updateMatrixWorld(true);MS.forEach((m,i)=>{if(!dyn.has(m)&&key(m)!==s0[i])dyn.add(m)})});
  if(C3){if(ds===undefined)delete C3.debugSig;else C3.debugSig=ds}
  const PK=o=>{const u=o.userData;return u&&(u.mv||u.p||u.t!=null||u.l!=null||u.cat||u.ped||u.fk||u.act)};
  // (v48.5) 🛑 كل مجموعة تتحرّك (حيوان، قارب، رأس…) تأخذ userData.mv=1: قطعها تُدمج داخلها هي فتتحرّك معها دائمًا.
  // قبلها: الخروف الواقف لحظة الفتح كان يُحسب «ثابتًا» فيُدمج جسمه بالأرض ويمشي رأسه وحده (وكذلك أرجل الدجاج).
  const mvO=m=>{for(let a=m.parent;a&&a!==S;a=a.parent)if(a.userData.mv)return a;return null};
  const mk=matKey;
  const B=new Map();
  MS.forEach(m=>{if(dyn.has(m)&&!mvO(m)||skip.has(m)||!visOK(m)||Object.keys(m.userData).some(k=>k!=='rd')||m.renderOrder||m.frustumCulled===false||m.morphTargetInfluences||m.onBeforeRender.toString().length>20||!mk(m.material))return;
    const g=m.geometry;if(!g||!g.attributes.position)return;const k0=mk(m.material);if(!k0)return;
    let o=m.parent;while(o&&o!==S&&!PK(o))o=o.parent;if(!o)return;
    const k=o.uuid+'#'+k0+'#'+(g.attributes.color?1:0);if(!B.has(k))B.set(k,{o,L:[]});B.get(k).L.push(m)});
  const inv=new T.Matrix4(),mx=new T.Matrix4();
  B.forEach(({o,L})=>{if(L.length<2)return;o.updateMatrixWorld(true);inv.copy(o.matrixWorld).invert();const M2=bakeMerge(L,m=>mx.multiplyMatrices(inv,m.matrixWorld));M2.matrixAutoUpdate=false;o.add(M2)});
  S.updateMatrixWorld(true)}
function shiftScene(S){const T=THREE,bx=new T.Box3();S.updateMatrixWorld(true);
  const one=(c,dep)=>{if(c.userData&&c.userData.rd)return;if(c.isLight){if(!c.isDirectionalLight&&!c.isHemisphereLight)c.position.x=fX(c.position.x);return}
    // (v16.2b) مجموعة لها موضع (بناية، شجرة، نخلة، عمود…) تُزاح كلّها معًا حسب موضعها — لا تُفكَّك (كانت نخلة بناية المستوى ٣ تقع في الشارع)
    if(!c.isMesh&&!c.isPoints&&Math.abs(c.position.x)>.3){c.position.x=fX(c.position.x);return}
    if(c.isInstancedMesh){const m=new T.Matrix4();for(let i=0;i<c.count;i++){c.getMatrixAt(i,m);m.elements[12]=fX(m.elements[12]);c.setMatrixAt(i,m)}c.instanceMatrix.needsUpdate=true;return}
    bx.setFromObject(c);if(bx.isEmpty())return;const a=bx.min.x,b=bx.max.x;
    if(a>-.2||b<.2){const cx=(a+b)/2;c.position.x+=fX(cx)-cx;return}
    if(c.children.length&&!c.isMesh&&dep<3&&c.scale.x===1&&!c.rotation.y){c.children.slice().forEach(k=>one(k,dep+1));return}
    if(b-a>2*S0+2.5)return;
    if(c.isMesh&&!c.isSprite)c.scale.x*=R1/R0};
  S.children.slice().forEach(c=>one(c,0))}

/* ---------- شخصية الطفل ---------- */
// (v21.7) طلب الشيخ: الطفل في المدينة بنفس الصورة التي اختارها — لون البشرة من الصورة، وغطاء الرأس:
// 👦 شعر وطاقية بيضاء · 🧒 شعر فقط · 👲 طاقية حمراء · 🤴 تاج ذهبي · 🧕 حجاب أبيض · 👧 حجاب وردي · 👸 حجاب وتاج صغير
function kidLook(){let av='';try{av=(window.OnlineAPI&&OnlineAPI.profile&&OnlineAPI.profile.av)||(typeof state!='undefined'&&state&&state.av)||''}catch(e){}
  if(window.Avatar&&Avatar.isCode(av))return Avatar.look(av);
  const TN={'🏻':[0xfbe0c8,.3],'🏼':[0xeec39a,.3],'🏽':[0xd4a073,.22],'🏾':[0xa86f45,.16],'🏿':[0x6f4528,.12]};let tn=[0xf6cfa6,.35];for(const k in TN)if(av.includes(k))tn=TN[k];
  const hd=/🧕/.test(av)?'hj':/👸/.test(av)?'hjc':/👧/.test(av)?'hjp':/🤴/.test(av)?'crown':/👲/.test(av)?'cap':/🧒/.test(av)?'hair':'kufi';
  return {skin:tn[0],em:tn[1],hd}}
/* (v41.1) طلب الشيخ: «الناس تجسم والطفل بالذات، وشويه نضيف للأشجار» — الطفل والطلاب والأشجار والنخيل بالشكل الجديد
   (نفس طريقة «ميادين النصر» R3: قطع مدموجة بألوان في الرؤوس). الطفل ٨ رسمات تقريبًا بدل ٣٠+؛ الوضع الخفيف = تفاصيل أقل. */
function mkNL(T){
  const at=(g,x=0,y=0,z=0,rx=0,rz=0,ry=0,sx=1,sy=1,sz=1)=>{if(sx!==1||sy!==1||sz!==1)g.scale(sx,sy,sz);if(rx)g.rotateX(rx);if(rz)g.rotateZ(rz);if(ry)g.rotateY(ry);return g.translate(x,y,z)};
  const Cy=(a,b,h,s,o)=>new T.CylinderGeometry(a,b,h,s||10,1,!!o),Sp=(r,w,h,...x)=>new T.SphereGeometry(r,w||10,h||8,...x),Bx=(a,b,c)=>new T.BoxGeometry(a,b,c),To=(r,t,a,b,arc)=>new T.TorusGeometry(r,t,a,b,arc);
  const La=(pts,seg)=>new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),seg||16);
  const mergeC=(parts)=>{const P=[],N=[],Cl=[],cc=new T.Color();for(const [g0,c] of parts){const q=g0.index?g0.toNonIndexed():g0;cc.setHex(c==null?0xffffff:c);
      P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);for(let i=0;i<q.attributes.position.count;i++)Cl.push(cc.r,cc.g,cc.b)}
    const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(Cl,3));return o};
  const VM=(o)=>new T.MeshStandardMaterial(Object.assign({vertexColors:true,roughness:.72},o||{}));
  const mesh=(geo,mat,p,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
  const shade=(c,f)=>new T.Color(c).multiplyScalar(f).getHex();

  /* ---- الطفل ----  LK={skin,em,hd}  girl  o={shirt,pants,hij,lite}
     الارتفاع والمحاور مثل الطفل القديم: الورك .52، الكتف 1.0، الرقبة 1.08 (الأرجل والأذرع والرأس مجموعات تتحرّك) */
  function kid(LK,girl,o){o=o||{};const G=new T.Group(),sk=LK.skin,skD=shade(sk,.86),lite=!!o.lite,S=lite?6:12;
    const shirt=o.shirt!=null?o.shirt:(girl?0xe45b95:0x2f7be0),pants=o.pants!=null?o.pants:(girl?0x6a4a8a:0x34507a),shoe=girl?0xf2f2f2:0xffffff,sole=girl?0xe45b95:0x2b2b33,trim=girl?0xffffff:0xffd23f;
    const mt=VM({roughness:.75}),mtF=VM({roughness:.55,emissive:0x4a3020,emissiveIntensity:LK.em||.25});
    // الرجلان: بنطلون، جوراب، حذاء رياضي بنعل — أسفل الحذاء على الأرض تمامًا (y=0)
    const legG=mergeC([[at(Cy(.092,.08,.44,S),0,-.2),pants],[at(Cy(.07,.068,.06,S),0,-.44),0xf4f4f4],
      [at(Sp(.1,S,6),0,-.49,.05,0,0,0,1,.6,1.55),shoe],[at(Bx(.17,.04,.31),0,-.53,.05),sole],[at(Bx(.12,.012,.12),0,-.455,.12),0xd0d0d0]]);
    // الجسم أوّلًا: children[0] = القميص/الثوب بمادّته الخاصة (لونه يتغيّر: فريق الكرة، جدّو…)
    mesh(girl?La([[.001,.24],[.3,.24],[.28,.45],[.23,.75],[.22,.92],[.24,1.0],[.2,1.06],[.08,1.1],[.001,1.11]],S+2):La([[.001,.5],[.2,.5],[.215,.62],[.21,.8],[.235,.95],[.2,1.05],[.08,1.1],[.001,1.11]],S+2),new T.MeshStandardMaterial({color:shirt,roughness:.75}),G);
    const legs=[-1,1].map(k=>{const L=new T.Group();L.position.set(k*.1,.55,0);G.add(L);mesh(legG,mt,L);return L});
    // تفاصيل الجسم: ياقة + حزام + خطوط؛ البنت: ثوب طويل واسع (فوق البنطلون) بأزرار وحزام
    const body=girl?[
        [at(To(.3,.025,4,S+4),0,.27,0,Math.PI/2),trim],...[.95,.83,.71].map(y=>[at(Sp(.022,6,4),0,y,.225),trim]),
        [at(To(.232,.022,4,S+4),0,.66,0,Math.PI/2),trim],[at(Sp(.035,6,4),0,.66,.24),0xfff1a8]]
      :[
        [at(Cy(.212,.205,.09,S+2),0,.55),pants],[at(Bx(.07,.05,.03),0,.55,.205),0xc9a227],
        [at(To(.085,.022,4,S),0,1.08,0,Math.PI/2),trim],[at(Bx(.3,.055,.03),0,.86,.215),trim],[at(Bx(.3,.025,.03),0,.8,.216),trim]];
    mesh(mergeC(body),mt,G);
    // الذراعان: كتف، كمّ (قصير للولد، طويل للبنت)، ساعد، كفّ بإبهام
    const armG=mergeC(girl?[[at(Sp(.085,S,6),0,0),shirt],[at(Cy(.072,.066,.42,S),0,-.21),shirt],[at(To(.066,.015,4,S),0,-.41,0,Math.PI/2),trim],[at(Sp(.062,S,6),0,-.47,0,0,0,0,1,1.1,.85),sk],[at(Sp(.026,6,4),0,-.45,.05),sk]]
      :[[at(Sp(.085,S,6),0,0),shirt],[at(Cy(.078,.072,.2,S),0,-.1),shirt],[at(Cy(.058,.052,.25,S),0,-.32),sk],[at(Sp(.062,S,6),0,-.47,0,0,0,0,1,1.1,.85),sk],[at(Sp(.026,6,4),0,-.45,.05),sk]]);
    const arms=[-1,1].map(k=>{const A=new T.Group();A.position.set(k*.27,1.0,0);A.rotation.z=k*.05;G.add(A);mesh(armG,mt,A);return A});
    // الرأس (محوره الرقبة 1.08): رقبة، وجه بعينين لامعتين ورموش، حاجبان، أنف، فم مبتسم، خدود، أذنان
    const H=new T.Group();H.position.y=1.08;G.add(H);const hy=.3,R=.3;
    const zf=(x,y)=>Math.sqrt(Math.max(0,R*R-x*x-y*y));
    const face=[[at(Cy(.085,.095,.12,S),0,.03),sk],[at(Sp(R,lite?12:20,lite?9:16),0,hy,0,0,0,0,1,1.04,.98),sk]];
    for(const k of [-1,1]){const ex=k*.112,ey=hy+.03,ez=zf(.112,.03);
      face.push([at(Sp(.072,S,8),ex,ey,ez-.03,0,0,0,1,1.12,.5),0xffffff],[at(Sp(.046,S,6),ex,ey-.005,ez-.005,0,0,0,1,1.1,.45),0x3a2414],
        [at(Sp(.024,6,4),ex,ey-.005,ez+.008,0,0,0,1,1,.4),0x0d0a08],[at(Sp(.014,5,3),ex-k*.012+.006,ey+.018,ez+.016),0xffffff],
        [at(Bx(.1,.022,.02),ex,ey+.082,ez-.028,0,k*-.06),0x2a1a10],[at(Bx(.12,.018,.02),ex,hy+.135,zf(.11,.135)+.005,0,k*-.14),girl?0x3a2414:0x2a1a10],
        [at(Sp(.06,S,6),k*.17,hy-.075,zf(.17,-.075)-.035,0,0,0,1,.7,.35),0xff9aa8],[at(Sp(.065,S,6),k*.295,hy,0,0,0,0,.45,1,.75),skD]);}
    face.push([at(Sp(.035,S,6),0,hy-.045,zf(0,-.045)-.008,0,0,0,1,.95,.85),skD],[at(To(.068,.017,5,12,Math.PI),0,hy-.12,zf(0,-.12)-.012,0,Math.PI,0,1,.9,1),0xc0343a],
      [at(Sp(.04,8,4,0,Math.PI*2,Math.PI/2,Math.PI/2),0,hy-.125,zf(0,-.125)-.02,0,0,0,1.4,.6,.6),0xffffff]);
    mesh(mergeC(face),mtF,H);
    // الشعر/غطاء الرأس
    if(girl){const pk=LK.hd=='hjp',hc=o.hij!=null?o.hij:(pk?0xf06fa0:0xffffff),hc2=shade(hc,.9),band=pk?0xffe0ec:0xff7fb0;
      // حجاب يغطّي الرأس كله والرقبة والكتفين ويترك الوجه فقط
      const hjb=mergeC([[at(Sp(R*1.13,lite?14:20,14,Math.PI/2+.78,Math.PI*2-1.56,0,Math.PI*.82),0,hy+.01,-.012),hc],
        [at(Cy(R*.86,.34,.3,S+6,true),0,.02,-.02),hc],[at(Cy(.34,.36,.07,S+6,true),0,-.16,-.02),hc2],
        [at(To(R*.88,.04,6,20),0,hy-.005,.085,0,0,0,.92,1.18,1),hc2],[at(To(R*.97,.026,4,20,Math.PI*1.1),0,hy+.04,.03,0,-Math.PI*.05,0,1,1.1,1),band]]);
      mesh(hjb,VM({side:T.DoubleSide,roughness:.85}),H);
      if(LK.hd=='hjc'){const g=mergeC([[at(Cy(.17,.2,.07,14,true),0,hy+.33,-.02,-.3),0xf2c230],...[-.11,-.055,0,.055,.11].map((x,i)=>[at(new T.ConeGeometry(.032,i==2?.15:i%2?.1:.08,6),x,hy+.41,.03-Math.abs(x)*.4),0xf2c230]),[at(Sp(.03,6,4),0,hy+.33,.15),0xe0306a]]);
        mesh(g,VM({metalness:.6,roughness:.3}),H)}}
    else{const hair=0x3b2414,parts=[[at(Sp(R*1.05,lite?14:18,10,0,Math.PI*2,0,Math.PI*.5),0,hy+.01,-.015,-.28),hair],
        ...[-.12,-.04,.05,.13].map((x,i)=>[at(Sp(.07,8,5),x,hy+.2,zf(x,.2)-.02,0,0,0,1.2,.6,.8),hair]),
        ...[-1,1].map(k=>[at(Bx(.05,.13,.1),k*.285,hy+.07,-.03),hair])];
      if(LK.hd=='kufi')parts.push([at(Sp(R*.9,lite?14:18,8,0,Math.PI*2,0,Math.PI/2),0,hy+.1,-.03),0xffffff],[at(To(R*.9,.012,4,18),0,hy+.1,-.03,Math.PI/2),0xe6e6e6]);
      else if(LK.hd=='cap')parts.push([at(Sp(R*.92,14,8,0,Math.PI*2,0,Math.PI/2),0,hy+.08,-.03),0xc8283a],[at(Cy(.17,.17,.02,14),0,hy+.1,.2,0,0,0,1,1,.7),0xc8283a],[at(Sp(.035,6,4),0,hy+.36,-.03),0xf2c230]);
      else if(LK.hd=='crown'){parts.push([at(Cy(.21,.22,.11,16,true),0,hy+.27,-.02),0xf2c230]);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;parts.push([at(new T.ConeGeometry(.04,.11,6),Math.sin(a)*.205,hy+.37,Math.cos(a)*.205-.02),0xf2c230])}parts.push([at(Sp(.03,6,4),0,hy+.28,.19),0xd8203a])}
      mesh(mergeC(parts),mt,H)}
    G.userData={legs,arms,head:H};return G}

  /* ---- شجرة أكمل: جذع بجذور ظاهرة وأغصان، تاج كثيف من طبقتين (داخل غامق، أطراف فاتحة) ---- */
  function leafBlob(det,seed){const g=new T.IcosahedronGeometry(1,det),p=g.attributes.position,v=new T.Vector3(),cl=[];
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const sp=Math.sin(v.x*17+seed*3)*Math.sin(v.y*15+seed)*Math.sin(v.z*16+seed*2);
      const c=Math.max(.5,Math.min(1.18,.78+.26*v.y+.14*sp));cl.push(c,c,c);const A=det>1?1:.45;v.multiplyScalar(1+A*(.16*Math.sin(v.x*5.3+seed)*Math.cos(v.y*4.1+seed*2)+.09*sp));p.setXYZ(i,v.x,v.y,v.z)}
    {const nr=[],o=new T.Vector3();for(let i=0;i<p.count;i++){o.fromBufferAttribute(p,i).normalize();nr.push(o.x,o.y*.8+.2,o.z)}g.setAttribute("normal",new T.Float32BufferAttribute(nr,3));g.normalizeNormals()}g.setAttribute('color',new T.Float32BufferAttribute(cl,3));return g}
  const BL=[0,1,2].map(s=>leafBlob(2,s+1)),BLL=[0,1,2].map(s=>leafBlob(1,s+1));
  function tree(G,h,LF,LF2,bark,lite){const kind=h%3,tall=kind===1,th=tall?1.7:1.15;
    let hs=h*9301+49297;const rn=()=>{hs=(hs*16807)%2147483647;return hs/2147483647};
    // التاج: ثلاث كتل (فصوص) حول الأعلى + فص في القمة، كل فص قلب ناعم وعناقيد صغيرة حوله → شجرة ممتلئة لها عمق
    const CY=tall?2.6:2.1,RX=tall?.85:1.25,RY=tall?1.25:.92,LB=[[0,CY+RY*.38,0,.68]];
    for(let i=0;i<3;i++){const a=i*2.094+h*.7;LB.push([Math.cos(a)*RX*.52,CY-RY*.1+(i%2)*.14,Math.sin(a)*RX*.52,.68])}
    // جذع + جذور + أغصان غليظة تذهب إلى الفصوص (رسمة واحدة)
    const tk=[[at(Cy(.12,.21,th,lite?6:9),0,th/2),null],...(lite?[]:[0,1,2,3]).map(i=>[at(Cy(.025,.11,.4,5),Math.cos(i*1.6+h)*.17,.1,Math.sin(i*1.6+h)*.17),null])];
    const up=new T.Vector3(0,1,0);for(const [x,y,z] of LB.slice(1)){const d=new T.Vector3(x,y-th*.92,z),ln=d.length()*.8,g=Cy(.04,.085,ln,6);g.translate(0,ln/2,0);
      g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize())));g.translate(0,th*.92,0);tk.push([g,null])}
    mesh(mergeC(tk),bark,G);
    const nO=lite?2:6;
    LB.forEach(([x,y,z,s],j)=>{const r=RX*s,ry=RY*s*.95;
      const c=new T.Mesh((lite?BLL:BL)[(h+j)%3],j?LF:LF2);c.position.set(x,y,z);c.scale.set(r*.9,ry*.85,r*.9);c.castShadow=true;G.add(c);
      for(let i=0;i<nO;i++){const yy=.9-1.7*(i+.5)/nO,rr=Math.sqrt(Math.max(.15,1-yy*yy)),ph=i*2.399+h+j,sz=(.46+rn()*.2)*r;
        const m=new T.Mesh(BLL[(h+i+j)%3],yy>-.1?LF2:LF);m.position.set(x+Math.cos(ph)*rr*r*.85,y+yy*ry*.8,z+Math.sin(ph)*rr*r*.85);m.scale.set(sz,sz*(.8+rn()*.25),sz);m.rotation.set(rn()*3,rn()*3,0);m.castShadow=i%2===0;G.add(m)}})}

  /* ---- نخلة أكمل: جذع منحنٍ أعرض من أسفل بقشور، سعف حقيقي بوريقات (رسمة واحدة)، عذوق تمر ---- */
  function frondGeo(len,seg){const P=[],C=[],c1=new T.Color(0x2e7d32),c2=new T.Color(0x5fae45),cr=new T.Color(0x3d6b2a);
    const pt=t=>[0,-Math.pow(t,1.7)*len*.5,t*len]; // الضلع يتدلّى للأسفل
    for(let i=0;i<seg;i++){const t0=i/seg,t1=(i+1)/seg,a=pt(t0),b=pt(t1),w=(.04+.3*Math.sin(Math.PI*Math.min(1,t0*1.1)))*len*.4,dr=-.16*len*(.3+t0);
      for(const s of [-1,1]){const tip=[s*w,a[1]+dr,a[2]+.12*len/seg*2];const cc=(i&1)?c2:c1;
        P.push(...a,...b,...tip);C.push(cr.r,cr.g,cr.b,cr.r,cr.g,cr.b,cc.r,cc.g,cc.b)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
  const FR=frondGeo(1.9,22),FRS=frondGeo(1.9,10);
  const PMS={};const pMat=n=>PMS[n?1:0]||(PMS[n?1:0]=[VM({roughness:1,color:n?0x9a9aa8:0xffffff}),VM({side:T.DoubleSide,roughness:.85,color:n?0x8a95a0:0xffffff})]); // مادّتان لكل النخيل → تندمج برسمات قليلة
  function palm(G,h,lite,night){const PM=pMat(night);const tr=[],seg=lite?5:7,TH=3.0;let px=0,py=0;
    for(let i=0;i<seg;i++){const lx=.015*i*i,r0=.22-i*.014,r1=r0-.014,hh=TH/seg;tr.push([at(Cy(r1,r0,hh,lite?7:9),lx,py+hh/2,0,0,-.03*i),0x8a6a45],[at(new T.ConeGeometry(r0+.035,.12,lite?7:9,1,true),lx,py+hh*.88,0,Math.PI),0x6e5234]);px=lx;py+=hh}
    tr.push([at(Sp(.2,8,6),px+.04,py+.02,0),0x6a7a35]);
    const nF=lite?10:16;
    const fg=(lite?FRS:FR),fronds=[];
    for(let k=0;k<nF;k++){const g=fg.clone(),ry=k/nF*Math.PI*2+(k%2)*.2,up=k<nF/4?-.35:k%2?.35:.12;g.rotateX(up);g.rotateY(ry);g.translate(px+.04,py+.05,0);fronds.push([g,null])}
    // عذوق التمر
    for(let i=0;i<(lite?4:10);i++){const a=i*.63;tr.push([at(Sp(.075,6,4),px+.04+Math.cos(a)*.2,py-.15-(i%3)*.08,Math.sin(a)*.2,0,0,0,1,1.3,1),i%2?0xc0651d:0xd98a2b])}
    const tm=mesh(mergeC(tr),PM[0],G);tm.receiveShadow=true;
    const fgm=mergeC(fronds.map(([g])=>[g,null]));// ألوان السعف من رسمته
    {const cs=[];fronds.forEach(([g])=>cs.push(...g.attributes.color.array));fgm.setAttribute('color',new T.Float32BufferAttribute(cs,3))}
    const fm=new T.Mesh(fgm,PM[1]);fm.castShadow=true;G.add(fm)}
  return {kid,tree,palm,mergeC,at,VM}}
let NLC=null;const NL=()=>NLC||(NLC=mkNL(THREE));
function makeKid(){const LK=kidLook(),girl=!boy(),hc=girl&&window.Hijab&&Hijab.col3?Hijab.col3():null;
  const G=NL().kid(LK,girl,{hij:hc!=null?hc:undefined,lite:liteOn()});G.scale.setScalar(KS);return G}
/* ---------- (v11.9) حياة المدينة: طلاب في ساحة المدرسة نهارًا، حارس ليلًا، باص وسيارات صباحًا وعند الانصراف، ومصلّون وقت الصلاة ---------- */
// الأوقات حسب ساعة الجهاز: الوصول ٦–٨ صباحًا، الانصراف ١–٢:٣٠ ظهرًا. (City3D.debugHour للتجربة فقط)
// (v13.8) الطقس والمناسبات: يوم ممطر واحد من كل ٥ أيام تقريبًا (ليس في الشتاء لأن فيه ثلجًا)، مطر ٧–١٥ ثم قوس قزح حتى ١٦:٣٠
// (v14.0) 🌦️ طلب الشيخ: طقس محافظة الطفل الحقيقي. المدينة = مدينة الأذان التي اختارتها العائلة (Adhan.city).
// نجلب الطقس من open-meteo (مجاني بلا مفتاح) كل ٣٠ دقيقة؛ إذا لا إنترنت يرجع للطريقة القديمة (يوم مطر من كل خمسة تقريبًا).
const WXK='usul5_wx_v1';let WX=null,wxBusy=0;try{WX=JSON.parse(localStorage.getItem(WXK)||'null')}catch(e){}
function wxCity(){try{return Adhan.city}catch(e){return null}}
// (v31.7) الشيخ: «حدّثتها ونفس الشي، المطر مستمر وما بيه مطر بالخارج». النماذج كانت تتوقّع رعدًا (حتى تطبيق الطقس في موبايله)
// والسماء غائمة جزئيًا. الأساس الآن هو الرصد الحقيقي من أقرب مطار (METAR، ≤ 60 كم، عمره ≤ ٣ ساعات) يجلبه wx.yml كل ٢٠ دقيقة
// إلى فرع wx (tools/wx.py)؛ open-meteo يبقى للحرارة وللمدن البعيدة عن المطارات.
const OBK='usul5_obs_v1',OBU='https://raw.githubusercontent.com/alaa1981q-droid/usool-deeni/wx/wx.json';let OB=null,obBusy=0;try{OB=JSON.parse(localStorage.getItem(OBK)||'null')}catch(e){}
function obsFetch(){if(obBusy||navigator.onLine===false||OB&&Date.now()-OB.f<15*60e3||!window.fetch)return;obBusy=1;
  fetch(OBU+'?t='+Math.floor(Date.now()/3e5),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!Array.isArray(j.s))return;OB={f:Date.now(),s:j.s};try{localStorage.setItem(OBK,JSON.stringify(OB))}catch(e){}}).catch(()=>{}).then(()=>{obBusy=0})}
function obsAt(c){if(!OB||!c||Date.now()-OB.f>6*3600e3)return null;let b=null,bd=60;const now=Date.now()/1e3,p=Math.PI/180;
  for(const s of OB.s){if(now-s[2]>3*3600)continue;const h=Math.sin((s[0]-c[2])*p/2)**2+Math.cos(c[2]*p)*Math.cos(s[0]*p)*Math.sin((s[1]-c[3])*p/2)**2,d=12742*Math.asin(Math.sqrt(h));if(d<bd){bd=d;b=s}}return b}
function wxNow(){if(window.City3D&&City3D.debugWx)return City3D.debugWx;const c=wxCity(),w=WX&&c&&WX.c===c[0]&&Date.now()-WX.t<3*3600e3?WX:null,o=obsAt(c);
  if(!o)return w;const k=o[3],cc=o[4],wet=k==='r'||k==='t'||k==='s';
  return {c:c[0],src:'obs',code:k==='t'?95:k==='s'?71:k==='r'?61:cc>=85?3:cc>=50?2:cc>=15?1:0,cc,tp:w?w.tp:o[5]!=null?o[5]:15,pr:wet?.5:0,h1:wet?.5:0,past:wet||o[6]?.5:0}}
// (v31.6) طلب الشيخ: «أربيل مشمسة والمطر مستمر في جنّتي». رمز الطقس من النموذج وحده قد يقول «زخّات/رعد» والسماء صافية،
// فلا نُمطر إلا إذا كانت كمية المطر الفعلية الآن (pr) أو في الساعة الماضية (h1) حقيقية؛ البيانات القديمة بلا h1 لا تُمطر برمزها وحده.
const wCodeR=w=>w.code>=51&&w.code<=67||w.code>=80&&w.code<=82||w.code>=95,wWet=w=>(+w.pr||0)>=.1||(+w.h1||0)>=.2;
const wRainy=w=>(+w.pr||0)>=.3||wCodeR(w)&&wWet(w),wSnowy=w=>(w.code>=71&&w.code<=77||w.code===85||w.code===86)&&wWet(w),wThun=w=>w.code>=95&&wRainy(w);
function wxFetch(){obsFetch();const c=wxCity();if(!c||wxBusy||navigator.onLine===false||WX&&WX.c===c[0]&&WX.h1!=null&&Date.now()-WX.t<20*60e3||!window.fetch)return;wxBusy=1;
  fetch('https://api.open-meteo.com/v1/forecast?latitude='+c[2]+'&longitude='+c[3]+'&current=temperature_2m,weather_code,cloud_cover,precipitation&hourly=precipitation&past_hours=3&forecast_hours=1&timezone=auto',{cache:'no-store'})
    .then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.current)return;const u=j.current,pp=(j.hourly&&j.hourly.precipitation)||[];
      WX={c:c[0],t:Date.now(),code:u.weather_code|0,cc:u.cloud_cover|0,tp:Math.round(u.temperature_2m),pr:+u.precipitation||0,past:pp.slice(0,-1).reduce((a,b)=>a+(+b||0),0),h1:+pp[pp.length-2]||0};
      try{localStorage.setItem(WXK,JSON.stringify(WX))}catch(e){}}).catch(()=>{}).then(()=>{wxBusy=0})}
// كثرة الغيوم: 0 صافية، 1 عادية، 2 غائمة
function cloudLv(){const w=wxNow();if(!w)return 1;return w.cc>=60?2:w.cc<15?0:1}
function rainyDay(){const d=new Date(),k=d.getFullYear()*372+d.getMonth()*31+d.getDate();return (k*2654435761>>>0)%5===0&&!winter()}
function rainNow(){const d=window.City3D&&City3D.debugRain;if(d!=null)return !!d;const w=wxNow();if(w)return wRainy(w);const h=hourNow();return rainyDay()&&h>=7&&h<15}
function rainbowNow(){const d=window.City3D&&City3D.debugRainbow;if(d!=null)return !!d;const h=hourNow(),w=wxNow();if(w)return !wRainy(w)&&!wSnowy(w)&&w.past>.2&&w.cc<85&&h>=7&&h<17.5;return rainyDay()&&h>=15&&h<16.5}
// رمضان (الشهر ٩) والعيدان (١–٣ شوال، ١٠–١٣ ذو الحجة) بالتقويم الهجري (أم القرى) — قد يختلف يومًا عن الرؤية المحلية
let HJK=-1,HJP=null;function hjParts(){const k=Math.floor(Date.now()/6e4);if(k!==HJK){const h=window.Hijri&&Hijri.get();HJP=h?[{type:'month',value:String(h.m)},{type:'day',value:String(h.d)},{type:'year',value:String(h.y)}]:new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'}).formatToParts(new Date());HJK=k}return HJP} // (v42.2) من Hijri (تاريخ يتحكّم به المدير)
function festNow(){const d=window.City3D&&City3D.debugFest;if(d!=null)return d||null;try{const p=hjParts(),m=+p.find(x=>x.type==="month").value,dd=+p.find(x=>x.type==="day").value;
  if(m===9)return "ramadan";if(m===10&&dd<=3||m===12&&dd>=10&&dd<=13)return "eid"}catch(e){}return null}
// (v14.6) طلب الشيخ: زينة المناسبات الدينية المعروفة. sad = سواد ورايات سود (محرّم…)، joy = أضواء وأعلام وفرح.
// [الشهر الهجري، من يوم، إلى يوم، النوع، لافتة الشارع، عنوان البطاقة، درس البطاقة] — الأيام بتقويم أم القرى (قد يفرق يومًا عن الرؤية)
const OCC=[[1,1,9,'sad','🖤 أيام محرّم الحرام','🖤 أيام محرّم الحرام','في هذه الأيام نتذكّر الإمام الحسين عليه السلام، الذي ضحّى من أجل الحقّ والإصلاح، ونتعلّم منه الصبر والشجاعة والثبات 🤍'],
  [1,10,10,'sad','🖤 ذكرى عاشوراء','🖤 ذكرى عاشوراء: استشهاد الإمام الحسين عليه السلام','في مثل هذا اليوم استُشهد الإمام الحسين عليه السلام وأهل بيته وأصحابه، فتعلّمنا منهم أن نقف مع الحقّ ولا نخاف 🤍'],
  [1,11,13,'sad','🖤 أيام محرّم الحرام','🖤 أيام محرّم الحرام','نتذكّر الإمام الحسين عليه السلام وأهل بيته، ونتعلّم منهم الصبر والوفاء 🤍'],
  [1,25,25,'sad','🖤 ذكرى استشهاد الإمام السجّاد','🖤 ذكرى استشهاد الإمام علي بن الحسين زين العابدين عليه السلام','نتذكّر الإمام زين العابدين السجّاد عليه السلام، إمام الدعاء والعبادة، ونتعلّم منه حبّ الصلاة ومناجاة اللَّه 🤍'],
  [2,7,7,'sad','🖤 ذكرى استشهاد الإمام الحسن','🖤 ذكرى استشهاد الإمام الحسن المجتبى عليه السلام','نتذكّر الإمام الحسن المجتبى عليه السلام، كريم أهل البيت، ونتعلّم منه الكرم والحلم والصبر 🤍'],
  [2,18,20,'sad','🖤 ذكرى الأربعين','🖤 ذكرى أربعين الإمام الحسين عليه السلام','بعد أربعين يومًا نتذكّر الإمام الحسين عليه السلام وأصحابه، ونتعلّم منهم الوفاء والثبات على الحقّ 🤍'],
  [2,28,28,'sad','🖤 ذكرى وفاة النبي الأكرم','🖤 ذكرى وفاة النبي محمد صلى الله عليه وآله','نتذكّر رسول اللَّه صلى الله عليه وآله الذي جاء رحمةً للناس، ونقتدي بأخلاقه الكريمة ونصلّي عليه 🤍'],
  [2,29,30,'sad','🖤 ذكرى استشهاد الإمام الرضا','🖤 ذكرى استشهاد الإمام علي بن موسى الرضا عليه السلام','نتذكّر الإمام الرضا عليه السلام، عالم آل محمد، ونتعلّم منه التواضع وحسن الخلق مع الناس 🤍'],
  [3,8,8,'sad','🖤 ذكرى استشهاد الإمام العسكري','🖤 ذكرى استشهاد الإمام الحسن العسكري عليه السلام','نتذكّر الإمام الحسن العسكري عليه السلام، والد الإمام المهدي عليه السلام، ونتعلّم منه الصبر والعبادة 🤍'],
  [3,12,17,'joy','🌹 المولد النبوي الشريف','🌹 المولد النبوي الشريف','نفرح بمولد رسول اللَّه محمد صلى الله عليه وآله، نصلّي عليه ونقتدي بأخلاقه: الصدق والرحمة والأمانة 🌹'],
  [5,13,13,'sad','🖤 ذكرى استشهاد السيدة الزهراء','🖤 ذكرى استشهاد السيدة فاطمة الزهراء عليها السلام (الرواية الأولى)','نتذكّر السيدة فاطمة الزهراء عليها السلام، بنت رسول اللَّه صلى الله عليه وآله، ونتعلّم منها العبادة والطهر والصبر 🤍'],
  [6,3,3,'sad','🖤 ذكرى استشهاد السيدة الزهراء','🖤 ذكرى استشهاد السيدة فاطمة الزهراء عليها السلام','نتذكّر السيدة فاطمة الزهراء عليها السلام، سيدة نساء العالمين، ونتعلّم منها العبادة والطهر والصبر 🤍'],
  [6,20,20,'joy','🌸 مولد السيدة الزهراء','🌸 مولد السيدة فاطمة الزهراء عليها السلام','نفرح بمولد السيدة فاطمة الزهراء عليها السلام، بنت رسول اللَّه صلى الله عليه وآله، قدوتنا في العبادة والطهر 🌸'],
  [7,3,3,'sad','🖤 ذكرى استشهاد الإمام الهادي','🖤 ذكرى استشهاد الإمام علي الهادي عليه السلام','نتذكّر الإمام علي الهادي عليه السلام، إمام العلم والتقوى، ونتعلّم منه الصبر وحسن العبادة 🤍'],
  [7,13,13,'joy','🌟 مولد الإمام علي','🌟 مولد الإمام علي عليه السلام','نفرح بمولد أمير المؤمنين الإمام علي عليه السلام، مثال الشجاعة والعدل والعلم 🌟'],
  [7,25,25,'sad','🖤 ذكرى استشهاد الإمام الكاظم','🖤 ذكرى استشهاد الإمام موسى الكاظم عليه السلام','نتذكّر الإمام موسى الكاظم عليه السلام، الذي صبر في السجن سنين طويلة، ونتعلّم منه كظم الغيظ والصبر 🤍'],
  [7,27,27,'joy','✨ المبعث النبوي الشريف','✨ المبعث النبوي الشريف','في هذا اليوم بُعث النبي محمد صلى الله عليه وآله رسولًا إلى الناس، ونزل عليه الوحي ليعلّمهم الخير ✨'],
  [8,3,3,'joy','🌟 مولد الإمام الحسين','🌟 مولد الإمام الحسين عليه السلام','نفرح بمولد الإمام الحسين عليه السلام، سبط رسول اللَّه صلى الله عليه وآله وريحانته 🌟'],
  [8,15,15,'joy','🌕 مولد الإمام المهدي','🌕 مولد الإمام المهدي عليه السلام','نفرح بمولد الإمام المهدي عليه السلام في ليلة النصف من شعبان المباركة 🌕'],
  [9,19,21,'sad','🖤 ذكرى استشهاد الإمام علي','🖤 ذكرى استشهاد الإمام علي عليه السلام','نتذكّر أمير المؤمنين الإمام علي عليه السلام الذي استُشهد في محرابه، وهو مثال العدل والتقوى 🤍'],
  [10,25,25,'sad','🖤 ذكرى استشهاد الإمام الصادق','🖤 ذكرى استشهاد الإمام جعفر الصادق عليه السلام','نتذكّر الإمام جعفر الصادق عليه السلام، الذي علّم آلاف التلاميذ، ونتعلّم منه حبّ العلم والصدق 🤍'],
  [11,29,30,'sad','🖤 ذكرى استشهاد الإمام الجواد','🖤 ذكرى استشهاد الإمام محمد الجواد عليه السلام','نتذكّر الإمام محمد الجواد عليه السلام، الذي صار إمامًا وهو صغير، ونتعلّم منه الكرم والعلم 🤍'],
  [12,7,7,'sad','🖤 ذكرى استشهاد الإمام الباقر','🖤 ذكرى استشهاد الإمام محمد الباقر عليه السلام','نتذكّر الإمام محمد الباقر عليه السلام، باقر العلم، ونتعلّم منه طلب العلم ونشره 🤍'],
  [12,9,9,'joy','🤲 يوم عرفة','🤲 يوم عرفة','يوم عرفة يوم الدعاء والتوبة، والحجّاج يقفون على جبل عرفات يدعون اللَّه 🤲'],
  [12,18,18,'joy','💚 عيد الغدير','💚 عيد الغدير الأغرّ','نفرح بعيد الغدير، ونتذكّر خطبة رسول اللَّه صلى الله عليه وآله في غدير خمّ 💚']];
// (v28.8) مناسبات الطفل السني (حين يختار الأهل مذهبًا غير الجعفري) — نصوص Claude، يراجعها الشيخ
const OCC_SN=[[1,1,1,'joy','🌙 رأس السنة الهجرية','🌙 رأس السنة الهجرية','بداية سنةٍ هجرية جديدة، نتذكّر هجرة النبي ﷺ وصاحبه أبي بكر الصديق من مكة إلى المدينة 🌙'],
  [1,10,10,'joy','🤲 يوم عاشوراء','🤲 يوم عاشوراء','في هذا اليوم نجّى اللَّه موسى عليه السلام وقومه من فرعون، وصامه النبي ﷺ شكرًا لله 🤲'],
  [3,12,12,'joy','🌹 المولد النبوي الشريف','🌹 المولد النبوي الشريف','نتذكّر مولد رسول اللَّه محمد ﷺ، نصلّي عليه ونقتدي بأخلاقه: الصدق والرحمة والأمانة 🌹'],
  [7,27,27,'joy','✨ الإسراء والمعراج','✨ ذكرى الإسراء والمعراج','أسرى اللَّه بنبيّه ﷺ من المسجد الحرام إلى المسجد الأقصى، ثم عرج به إلى السماء، وفُرضت فيها الصلوات الخمس ✨'],
  [8,15,15,'joy','🌕 ليلة النصف من شعبان','🌕 ليلة النصف من شعبان','ليلةٌ مباركة نُكثر فيها من الدعاء والاستغفار، ونصالح من بيننا وبينه خصام 🌕'],
  [12,9,9,'joy','🤲 يوم عرفة','🤲 يوم عرفة','يوم عرفة يوم الدعاء والتوبة، والحجّاج يقفون على جبل عرفات يدعون اللَّه، ويُستحبّ صيامه لغير الحاجّ 🤲']];
const occL=()=>(window.Sunna&&Sunna.on)?OCC_SN:OCC;
function occNow(){const d=window.City3D&&City3D.debugOcc;let h;if(d!=null){if(!d)return null;h=d}else h=hijri();if(!h)return null;
  const o=occL().find(o=>o[0]===h.m&&h.d>=o[1]&&h.d<=o[2]);return o?{k:o[3],b:o[4],t:o[5],msg:o[6],id:o[0]+'-'+o[1]}:null}
function winter(){const d=window.City3D&&City3D.debugSnow;if(d!=null)return !!d;const w=wxNow();if(w)return wSnowy(w);return [11,0,1].includes(new Date().getMonth())}
// (v18.7) 👑 مرحلة القصر (usul5_qasr_v1 {sal,tas,test,tt,done}) + مدينة المدير مكتملة دائمًا بلا عمل (ADMF)
const QK='usul5_qasr_v1';let QS={};try{QS=JSON.parse(localStorage.getItem(QK)||'{}')||{}}catch(e){QS={}}
const qsv=()=>{try{localStorage.setItem(QK,JSON.stringify(QS))}catch(e){}};
function ADMF(){try{return !!(window.isAdm&&isAdm())}catch(e){return false}}
function mLvs(){return ADMF()?{m:3,k:3,q:3,s:3,h:3}:(window.Madina?Madina.st.lv:{})}
function bCode(){return ADMF()?'333333':(window.Binaa?Binaa.code():'')}
function bJob(){return ADMF()?null:(window.Binaa?Binaa.job:null)}
function bFl(){return ADMF()?5:(window.Bayt?Bayt.done|0:0)}
function palaceMe(){return ADMF()||!!QS.done}
// (v23.7) بعد القصر (طلب الشيخ: «اعملهم كلهم بلا تعليق»):
//  ١) درجات القصر QS.lv: ١ القصر · ٢ القصر الذهبي (بوابة ذهبية ونافورة أعلى) · ٣ قصر الأنوار (أضواء وأعلام) — درجة في اليوم بعمل صالح بصوتك
//  ٢) «حيّ الخير» بعد نهاية الدربونة: ٤ صدقات جارية (سبيل ماء، روضة الخير (كانت «دار أيتام» قبل v32.2)، مخبز خير، مضيف) — كلّ واحدة ٣ خطوات، خطوة في اليوم (usul5_sadaqa_v1)
//  ٣) «قصر في الجنة» QS.jn: بعد قصر الأنوار والصدقات الأربع + مداومة (ورد ٧ أيام متتالية، ٧ أيام صلوات كاملة، ٣ سور محفوظة)
// ولا تعيد بناء المدينة: الدرجة التالية تُبنى مخفيّة مسبقًا وتظهر في لحظتها (S.__nx).
const SDK='usul5_sadaqa_v1';let SD={};try{SD=JSON.parse(localStorage.getItem(SDK)||'{}')||{}}catch(e){SD={}}
const sdsv=()=>{try{localStorage.setItem(SDK,JSON.stringify(SD))}catch(e){}};
const SDL=['w','y','b','f'];
function palLv(){return ADMF()?3:QS.done?Math.max(1,Math.min(3,QS.lv|0)):0}
function sdLv(k){return ADMF()?3:Math.min(3,(SD[k]&&SD[k].n)|0)}
function sdCode(){return SDL.map(sdLv).join('')}
function jannahMe(){return ADMF()||!!QS.jn}
window.Qasr={get done(){return palaceMe()},get lv(){return palLv()},get sd(){return sdCode()},get jn(){return jannahMe()}};
// (v32.0) 🏠 دار الأيتام (طلب الشيخ): ٥ طوابق، طابق في اليوم بعمل صالح (صوت أو عدّ بالإصبع)، والدار تعطي كل يوم جواهر = الطوابق + ١
//  (الأول ٢، الثاني ٣ … الخامس ٦)، وزيارة الأيتام مرة في اليوم ترفع مستوى الطفل (نقاط ytXp في alqab xpOf). الحالة usul5_yatim_v1 {f,d,c,v}
const YTK='usul5_yatim_v1';let YT={};try{YT=JSON.parse(localStorage.getItem(YTK)||'{}')||{}}catch(e){YT={}}
const ytsv=()=>{try{localStorage.setItem(YTK,JSON.stringify(YT))}catch(e){}};
const YTM=5,ytJ=f=>f>0?f+1:0,ytX=f=>20+f*10,YTC=[10,15,20,25,33];
function ytLv(){return ADMF()?YTM:Math.max(0,Math.min(YTM,YT.f|0))}
window.Yatim={get lv(){return ytLv()}};
function dirtLv(){try{return window.Aamal&&Aamal.dirt?Aamal.dirt()|0:0}catch(e){return 0}}
function hourNow(){const d=window.City3D&&City3D.debugHour;if(d!=null)return d;const n=new Date();return n.getHours()+n.getMinutes()/60}
// (v13.5) وقت النوم: من ١٢ ليلًا حتى أذان الفجر (أو ٥ صباحًا إن لم يُعرف)
// (v14.1) وقت الزحام: ذهاب الطلاب والموظفين صباحًا ورجوعهم ظهرًا (ليس الجمعة والسبت)
// (v14.3) صلاة الجمعة: يأتي الناس قبل الظهر بـ٤٥ دقيقة حتى بعده بـ١٠، ثم الصلاة، ثم يرجعون بعد الظهر بـ٣٥ إلى ٦٠ دقيقة
function jumuaNow(){if(wDay()!==5)return '';let d=12.2;try{const x=new Date(+Adhan.times(new Date()).dhuhr);d=x.getHours()+x.getMinutes()/60}catch(e){}
  const h=hourNow();return h>=d-.75&&h<d+1/6?'come':h>=d+35/60&&h<d+1?'go':''}
// ===== (v14.5) إضافات الشيخ العشر =====
// الفصول الحقيقية: ربيع (آذار–أيار) / صيف (حزيران–أيلول) / خريف (تشرين ١–٢) / شتاء (كانون ١ – شباط)
function season(){const d=window.City3D&&City3D.debugSeason;if(d)return d;const m=new Date().getMonth();return m>=2&&m<=4?'sp':m>=5&&m<=8?'su':m<=10&&m>=9?'au':'wi'}
// إطعام العصافير في البرد: تشرين الثاني إلى شباط
function birdMonths(){const d=window.City3D&&City3D.debugBirds;if(d!=null)return !!d;return [10,11,0,1].includes(new Date().getMonth())}
const HM=['محرّم','صفر','ربيع الأول','ربيع الثاني','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوّال','ذو القعدة','ذو الحجّة'];
function hijri(){const d=window.City3D&&City3D.debugHijri;if(d)return d;try{const p=hjParts();return {m:+p.find(x=>x.type==="month").value,d:+p.find(x=>x.type==="day").value}}catch(e){return null}}
function adhanGlow(){if(window.City3D&&City3D.debugGlow)return true;try{const t=Adhan.times(new Date()),n=Date.now();return ['fajr','dhuhr','maghrib'].some(p=>n>=+t[p]&&n<+t[p]+20*60e3)}catch(e){return false}}
function maghribH(){try{const x=new Date(+Adhan.times(new Date()).maghrib);return x.getHours()+x.getMinutes()/60}catch(e){return 17.3}}
function sunsetBirds(){const h=hourNow(),m=maghribH();return h>=m-.9&&h<m+.2}
// جار مريض: يوم من كل ثلاثة تقريبًا
function sickDay(){const d=window.City3D&&City3D.debugSick;if(d!=null)return !!d;const n=new Date(),k=n.getFullYear()*372+n.getMonth()*31+n.getDate();return (k*40503>>>0)%3===0}
// وقت لعب الكرة: العصر، وصباح الجمعة والسبت أيضًا
// (v16.4) طلب الشيخ: في العطل (الجمعة والسبت، الصيفية، نصف السنة، العيد والمناسبات السعيدة) يلعب الأطفال صباحًا وعصرًا، وفي باقي الأيام عصرًا فقط
const footHol=()=>{try{return !!parkWhy()}catch(e){return false}};
function footNow(){const h=hourNow(),M=maghribH()-.15;if(rainNow())return false;return footHol()?(h>=8.5&&h<M):(h>=13.5&&h<M)} // (v16.5) الشيخ وجد الملعب فارغًا ظهر يوم عطلة: في العطل يلعبون من ٨:٣٠ صباحًا حتى المغرب بلا انقطاع، وفي باقي الأيام بعد المدرسة ١:٣٠ حتى المغرب
// (v15.4) طلب الشيخ: 🎡 مدينة الألعاب يحضرها الأطفال الجمعة والسبت، والعطل (الصيفية ١٥ حزيران–آخر آب، ونصف السنة ٢٠ ك٢–٥ شباط)، والعيدين والمناسبات السعيدة.
// مغلقة في أيام الحزن (محرّم…). تعمل من ٩ صباحًا حتى ٩ مساءً، ولا تعمل وقت المطر.
function parkWhy(){const d=window.City3D&&City3D.debugPark;if(d!=null)return d?'🎉 يوم عطلة':null;const o=occNow();if(o&&o.k==='sad')return null;if(festNow()==='eid')return '🎉 اليوم عيد';if(o&&o.k==='joy')return o.t;const nh=natNow();if(nh)return nh.t;
  const w=wDay();if(w===5)return '🕌 اليوم الجمعة';if(w===6)return '🌞 اليوم السبت';const n=new Date(),m=n.getMonth(),dd=n.getDate();
  if(m===5&&dd>=15||m===6||m===7)return '☀️ العطلة الصيفية';if(m===0&&dd>=20||m===1&&dd<=5)return '📚 عطلة نصف السنة';return null}
// (v16.9) الحنفية التي تخرّ (يوم بعد يوم تقريبًا)، ومائدة الإفطار في رمضان قبل المغرب، وحلقة القرآن بعد المغرب، وسؤال شيخ المكتبة من الكتاب
function leakDay(){const d=window.City3D&&City3D.debugLeak;if(d!=null)return !!d;return (seed()>>>3)%2===0}
function iftarNow(){const d=window.City3D&&City3D.debugIftar;if(d!=null)return !!d;if(festNow()!=='ramadan')return false;const h=hourNow(),m=maghribH();return h>=m-.75&&h<m+.35}
function halaqaNow(){const d=window.City3D&&City3D.debugHalaqa;if(d!=null)return !!d;const h=hourNow(),m=maghribH();return h>=m+.1&&h<m+1.5}
function qDay(){try{const L=QBANK.filter(q=>q.t==='mcq'&&q.o&&q.o.length>1||q.t==='tf');return L.length?L[seed()%L.length]:null}catch(e){return null}}
function parkOpen(){const h=hourNow();return !!parkWhy()&&h>=9&&h<21&&!rainNow()&&!sleepNow()}
// (v18.0) طلب الشيخ: «الطفل يداوم في المدرسة مثل الطلاب من ٨ إلى ١٢» — أيام الدوام = ليست عطلة (parkWhy)
// (v42.0) عطلة وطنية لدولة الطفل (watani.js): لا دوام حتى لو صادفت يوم حزن
function natNow(){try{return window.Watani?Watani.today():null}catch(e){return null}}
function schoolDay(){const d=window.City3D&&City3D.debugSchool;if(d!=null)return !!d;return parkWhy()==null&&!natNow()}
function schoolNow(){const h=hourNow();return schoolDay()&&h>=7.75&&h<12}
// (v27.9) الشيخ: مشوار «أوصل صديقك إلى المدرسة» صباحًا قبل الدوام فقط (٦:٣٠–٨:١٥)، و«🎒 مدرستي» بالسيارة من ٦:٣٠ حتى نهاية الدوام ١٢
function schoolGo(){const h=hourNow();return schoolDay()&&h>=6.5&&h<8.25}
function schoolTrip(){const h=hourNow();return schoolDay()&&h>=6.5&&h<12}
function wDay(){const d=window.City3D&&City3D.debugWd;return d!=null?d:new Date().getDay()}
function rushNow(){const h=hourNow();return schoolDay()&&(h>=7.5&&h<8.5||h>=11.75&&h<12.75)}
function sleepNow(){const h=hourNow();let f=5;try{const d=new Date(+Adhan.times(new Date()).fajr);const x=d.getHours()+d.getMinutes()/60;if(x>3&&x<7)f=x}catch(e){}return h>=0&&h<f}
// (v33.3) 🛡️ «الحارس»: صناديق البنايات الصلبة في شبكة خلايا (٤×٤) تُبنى مرة واحدة بعد فتح المدينة (لا داخل الإطار)،
// والفحص لكل شخص ماشٍ = خلية واحدة + صندوق أو اثنان ⇒ كلفة ضئيلة جدًّا. لا يمنع من يقصد الباب (وجهته عند البناية).
let GRD=null,CARB=null; // CARB = دالة صندوق السيارة الواقفة (من run)
const grdHit=()=>null; // (v37.9) الحارس القديم أُزيل
const grdIn=(b,x,z,m)=>x>b[0]-m&&x<b[1]+m&&z>b[2]-m&&z<b[3]+m;
// (v37.9) 🚪 «الباب الواحد» — توحيد الحركة على المربعات (الشيخ: «مثل كلاش، الجدار لا يُخترق أبدًا»):
// كل خطوة لأي متحرّك تُسأل عنها خريطة المربعات فقط (لا الصناديق القديمة). من كان على مربع فارغ وخطا إلى مسدود ⇒ ينزلق على المحور السالم، وإلا يرجع.
// dst = وجهته الأخيرة: إن كانت هي على مسدود (باب بناية) وهو قريب منها (١٫٢) لا يُمنع من الدخول. يرجع true إن صُحّحت الخطوة.
function wGate(p,px,pz,dst,nx){if(!WALK||WALK.old)return false;const x=p.x,z=p.z;if(x===px&&z===pz||Math.abs(x-px)+Math.abs(z-pz)>1.5)return false;
  if(!wBad(x,z)||wBad(px,pz))return false;if(dst&&Math.hypot(dst[0]-x,dst[1]-z)<1.2&&wBad(dst[0],dst[1]))return false;if(nx&&Math.hypot(nx[0]-x,nx[1]-z)<1.2&&wBad(nx[0],nx[1]))return false;
  if(!wBad(x,pz))p.z=pz;else if(!wBad(px,z))p.x=px;else{p.x=px;p.z=pz}WST.gate++;return true}
// ===== (v35.4) 👀 «فتح العيون» — الخطوة ٢: الناس والطفل يرون الطريق =====
// خريطة المربعات WALK تُبنى في run (walkBuild) بإحداثيات الرسم. هنا: كل مقطع من مسار مكتوب باليد يُفحص على المربعات
// (الحركة خطّية بإحداثيات المنطق، فيُقاس كل نقطة منه بعد fX كما تُرسم)؛ إن مرّ بمربع مسدود/شارع/ماء/سيارة يُستبدل بطريق A* حوله.
// إن لم يوجد طريق (هدف داخل سياج مغلق مثلًا) يبقى المقطع القديم كما هو، فلا يتعطّل أحد.
const WC=.5,WX0=-66,WZ0=-110,WNX=264,WNZ=440;let WALK=null;const WST={n:0,fix:0,fail:0,snap:0,push:0,step:0,re:0,gate:0,kre:0,kjump:0,ms:0,mx:0,lg:[]};
const wIdx=(x,z)=>{const i=Math.floor((fX(x)-WX0)/WC),j=Math.floor((z-WZ0)/WC);return i<0||j<0||i>=WNX||j>=WNZ?-1:j*WNX+i};
// (v38.0) هامش حول السيارة الواقفة CM: لا تُوضع نقطة في الشقّ الضيّق بين السيارة والسور (الطفل كان يرتجّ هناك ويعلق)
const CM=.35;function wBad(x,z){if(!WALK)return false;const c=CARB&&CARB();if(c&&x>c[0]-CM&&x<c[1]+CM&&z>c[2]-CM&&z<c[3]+CM)return true;const k=wIdx(x,z);return k>=0&&WALK.g[k]!==0}
// المقطع سالم؟ (يُعفى ما حول طرفٍ واقفٍ هو نفسه على مربع مسدود: الخروج من باب أو الوصول إليه)
function wSegOK(ax,az,bx,bz){const L=Math.hypot(bx-ax,bz-az);if(L<1e-3)return true;const ra=wBad(ax,az)?1.1:0,rb=wBad(bx,bz)?1.1:0,n=Math.ceil(L/.08);
  for(let s=1;s<n;s++){const f=s/n,d=f*L;if(d<ra||L-d<rb)continue;if(wBad(ax+(bx-ax)*f,az+(bz-az)*f))return false}return true}
let wG=null,wS=null,wP=null,wStamp=0;
// A* على المربعات (٨ اتجاهات، بلا قصّ الزوايا) داخل نافذة حول المقطع. يرجع قائمة نقاط بإحداثيات المنطق أو null
function wAstar(a,b){const N=WNX*WNZ;if(!wG){wG=new Float32Array(N);wS=new Uint32Array(N);wP=new Int32Array(N)}
  let si=wIdx(a[0],a[1]),gi=wIdx(b[0],b[1]);if(si<0||gi<0)return null;const g=WALK.g,car=CARB&&CARB();
  const bad=k=>{if(g[k]!==0)return true;if(!car)return false;const x=fXi(WX0+(k%WNX+.5)*WC),z=WZ0+((k/WNX|0)+.5)*WC;return x>car[0]-CM-.1&&x<car[1]+CM+.1&&z>car[2]-CM-.1&&z<car[3]+CM+.1};
  const near=(k,R)=>{if(!bad(k))return k;const ci=k%WNX,cj=k/WNX|0;let best=-1,bd=1e9;for(let dj=-R;dj<=R;dj++)for(let di=-R;di<=R;di++){const i=ci+di,j=cj+dj;if(i<0||j<0||i>=WNX||j>=WNZ)continue;const q=j*WNX+i,d=di*di+dj*dj;if(d<bd&&!bad(q)){bd=d;best=q}}return best};
  si=near(si,4);if(si<0)return null;const gFree=!bad(gi),gx=gi%WNX,gz=gi/WNX|0;
  const ai=si%WNX,aj=si/WNX|0,M=24,i0=Math.max(0,Math.min(ai,gx)-M),i1=Math.min(WNX-1,Math.max(ai,gx)+M),j0=Math.max(0,Math.min(aj,gz)-M),j1=Math.min(WNZ-1,Math.max(aj,gz)+M);
  wStamp++;const H=[],Hf=[],push=(k,f)=>{let i=H.length;H.push(k);Hf.push(f);while(i>0){const p=(i-1)>>1;if(Hf[p]<=f)break;H[i]=H[p];Hf[i]=Hf[p];i=p}H[i]=k;Hf[i]=f},
    pop=()=>{const top=H[0],lk=H.pop(),lf=Hf.pop();if(H.length){let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&Hf[c+1]<Hf[c])c++;if(Hf[c]>=lf)break;H[i]=H[c];Hf[i]=Hf[c];i=c}H[i]=lk;Hf[i]=lf}return top};
  const hh=k=>{const dx=Math.abs(k%WNX-gx),dz=Math.abs((k/WNX|0)-gz);return Math.max(dx,dz)+.414*Math.min(dx,dz)};
  wS[si]=wStamp;wG[si]=0;wP[si]=-1;push(si,hh(si));let end=-1,it=0;
  while(H.length&&it++<60000){const k=pop(),ci=k%WNX,cj=k/WNX|0;
    if(k===gi||!gFree&&(ci-gx)*(ci-gx)+(cj-gz)*(cj-gz)<=16){end=k;break}
    for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj;if(i<i0||i>i1||j<j0||j>j1)continue;const q=j*WNX+i;if(q!==gi&&bad(q))continue;
      if(di&&dj&&(bad(cj*WNX+i)||bad(j*WNX+ci)))continue;const ng=wG[k]+(di&&dj?1.414:1);if(wS[q]===wStamp&&wG[q]<=ng)continue;wS[q]=wStamp;wG[q]=ng;wP[q]=k;push(q,ng+hh(q))}}
  if(end<0)return null;const C=[];for(let k=end;k>=0;k=wP[k])C.push(k);C.reverse();
  const P=C.map(k=>[fXi(WX0+(k%WNX+.5)*WC),WZ0+((k/WNX|0)+.5)*WC]);
  // شدّ الخيط: من كل نقطة إلى أبعد نقطة تُرى منها بخطّ سالم
  const o=[];let cur=a,i=0;while(i<P.length){let j=i;while(j+1<P.length&&wSegOK(cur[0],cur[1],P[j+1][0],P[j+1][1]))j++;if(wSegOK(cur[0],cur[1],b[0],b[1]))break;o.push(P[j]);cur=P[j];i=j+1}
  return o}
// نقطة مكتوبة باليد فوق مربع مسدود (عمود إنارة، جذع شجرة، مظلّة الباص…) تُزاح إلى أقرب مربع فارغ (حتى ١٫٥ متر)، ويبقى رقم انتظارها
function wSnap(p){if(!wBad(p[0],p[1]))return p;const k=wIdx(p[0],p[1]);if(k<0)return p;const ci=k%WNX,cj=k/WNX|0,X=fX(p[0]);let best=null,bd=1e9;
  for(let dj=-3;dj<=3;dj++)for(let di=-3;di<=3;di++){const i=ci+di,j=cj+dj;if(i<0||j<0||i>=WNX||j>=WNZ)continue;const cx=WX0+(i+.5)*WC,cz=WZ0+(j+.5)*WC,d=(cx-X)**2+(cz-p[1])**2;
    if(d<bd&&d<=2.25&&!wBad(fXi(cx),cz)){bd=d;best=[fXi(cx),cz]}}if(!best)return p;WST.snap++;const o=p.slice();o[0]=best[0];o[1]=best[1];return o}
// (v36.0) نقطة باب على الجدار (مثل باب الجامع z٣٫٧٥): أقرب مربع فارغ قد يكون خلف الجدار فيعبره الماشي → نرجع على الخط نحو النقطة المجاورة q حتى أول مربع فارغ (من جهة القادم)
function wSnapTo(p,q){if(!WALK||!q||!wBad(p[0],p[1]))return wSnap(p);const dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz);if(L<1e-3)return wSnap(p);
  for(let s=.1;s<=Math.min(2,L);s+=.1){const x=p[0]+dx/L*s,z=p[1]+dz/L*s;if(!wBad(x,z)){WST.snap++;const o=p.slice();o[0]=x+dx/L*.12;o[1]=z+dz/L*.12;return o}}return wSnap(p)}
// يصلح مسارًا كاملًا [[x,z,(انتظار)],...] — النقطة الأولى هي موضع الماشي الآن
function wRoute(pts){if(!WALK||!pts||pts.length<2)return pts;
  // (v38.0) نقطة مكتوبة باليد تقع على السيارة الواقفة (مثل نقطة الطريق الجانبي z −٤٫٦ حين تقف السيارة عليه) تُحذف ولا تُزاح: الإزاحة كانت ترمي الطفل في شقّ ضيّق بجنب السيارة فيعلق
  {const c=CARB&&CARB();if(c){const m=CM+.6;pts=pts.filter((p,i,A)=>!i||i===A.length-1||!(p[0]>c[0]-m&&p[0]<c[1]+m&&p[1]>c[2]-m&&p[1]<c[3]+m));if(pts.length<2)return pts}}
  const t0=performance.now(),o=[pts[0]];pts=pts.map((p,i,A)=>i?(i===A.length-1?wSnapTo(p,A[i-1]):wSnap(p)):p);
  for(let q=1;q<pts.length;q++){const a=o[o.length-1],b=pts[q];
    if(performance.now()-t0<30&&!wSegOK(a[0],a[1],b[0],b[1])){const m=wAstar(a,b);if(m){m.forEach(p=>o.push(p));WST.fix++}else WST.fail++}o.push(b)}
  const ms=performance.now()-t0;WST.n++;WST.ms+=ms;if(ms>WST.mx)WST.mx=ms;return o}
// طريق حول البناية: عبر زاوية (أو زاويتين متجاورتين) من زواياها بهامش، لا يقطعها، وأقصر طريق إلى النقطة التالية
function grdAround(b,x,z,tx,tz){const m=.55,C=[[b[0]-m,b[2]-m],[b[1]+m,b[2]-m],[b[1]+m,b[3]+m],[b[0]-m,b[3]+m]];
  const ok=(x0,z0,x1,z1)=>{for(let i=1;i<12;i++){const k=i/12;if(grdIn(b,x0+(x1-x0)*k,z0+(z1-z0)*k,-.05))return false}return true},D=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]);
  let best=null,bl=1e9;C.forEach((c,i)=>{if(ok(x,z,c[0],c[1])&&ok(c[0],c[1],tx,tz)){const l=D([x,z],c)+D(c,[tx,tz]);if(l<bl){bl=l;best=[c]}}
    [C[(i+1)%4],C[(i+3)%4]].forEach(e=>{if(ok(x,z,c[0],c[1])&&ok(c[0],c[1],e[0],e[1])&&ok(e[0],e[1],tx,tz)){const l=D([x,z],c)+D(c,e)+D(e,[tx,tz]);if(l<bl){bl=l;best=[c,e]}}})});
  return best}
function makeLife(night){const T=THREE,g=new T.Group(),M=c=>new T.MeshStandardMaterial({color:c,roughness:.75});
  const add=(geo,m,x,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
  const skinC=[0xf6cfa6,0xe8b48a,0xd9a072,0xf2c9a0];
  // (v14.0) طلب الشيخ: تجسيم الناس أكثر. أشخاص بأجسام منحنية (ثوب/عباءة بشكل الجسم)، أكتاف، رقبة، يدان تتأرجحان عند المشي،
  // أحذية، ورأس فيه عينان ببؤبؤ، حاجبان، أنف، أذنان وفم؛ لبعض الرجال لحية، ويشماغ بعقال أو طاقية بيضاء؛ والنساء بحجاب يغطّي الرأس والكتفين.
  // kid (طالب) / man (ثوب أبيض) / woman (عباءة) / guard (حارس) / shep (راعٍ). أوّل جزء دائمًا هو الثوب (يغيّر جدّو لونه).
  const PG={hd:new T.SphereGeometry(1,18,14),sm:new T.SphereGeometry(1,10,8)};
  const lathe=(pts,seg)=>new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),seg||18);
  const BODY={man:lathe([[.001,0],[.3,.02],[.29,.35],[.25,.75],[.24,1.0],[.27,1.16],[.22,1.24],[.1,1.3],[.001,1.31]]),
    woman:lathe([[.001,0],[.36,.02],[.32,.4],[.26,.8],[.24,1.0],[.26,1.15],[.2,1.24],[.1,1.3],[.001,1.31]]),
    kid:lathe([[.001,.45],[.25,.45],[.26,.62],[.23,.85],[.25,.98],[.2,1.04],[.08,1.08],[.001,1.09]]),
    gd:lathe([[.001,.5],[.25,.5],[.255,.62],[.24,.85],[.26,1.0],[.27,1.16],[.22,1.24],[.1,1.3],[.001,1.31]])};
  // (v41.7) رسمات الكبار تُبنى مرّة لكل شكل (kind + i%12) وتُعاد: جسم/وجه/يد/رجل بألوان الرؤوس (vertex colors) بمادّة مشتركة
  let ASL0=null;const AGC=new Map();
  const ASL=()=>ASL0||(ASL0=new T.CylinderGeometry(.075,.095,.55,8));
  function adultGeo(kind,i){const key=kind+'|'+(i%12);if(AGC.has(key))return AGC.get(key);
    const N=NL(),at=N.at,mC=N.mergeC,PI=Math.PI;
    const Cy=(a,b,h,s,o,t0,tl)=>new T.CylinderGeometry(a,b,h,s||8,1,!!o,t0||0,tl||PI*2),Sp=(r,w,h,...x)=>new T.SphereGeometry(r,w||8,h||6,...x),Bx=(a,b,c)=>new T.BoxGeometry(a,b,c),To=(r,t,a,b,arc)=>new T.TorusGeometry(r,t,a,b,arc);
    const sh=(c,f)=>new T.Color(c).multiplyScalar(f).getHex();
    const gd=kind==='guard',wm=kind==='woman',shp=kind==='shep',man=kind==='man';
    const sk=skinC[i%4],skD=sh(sk,.86),old=man&&i%4===0,hairC=old?0xdcdcdc:0x2a1d14;
    const robeC=man?(i%3?0xf5f5f0:0xd8d8d0):wm?0x1d1d24:shp?0x7a5a3a:0x1f3a6b,rD=sh(robeC,wm?1.6:.86);
    // ---- الجسم: الرقبة + تفاصيل الثوب + الحذاء ----
    const body=[[at(Cy(.072,.08,.16,8),0,1.33),sk]];
    if(gd){body.push([at(To(.257,.03,4,16),0,.63,0,PI/2),0x111111],[at(Bx(.09,.07,.03),0,.63,.27),0xe0b030],
        [at(Bx(.03,.5,.02),0,.95,.255),sh(robeC,.8)],...[1.08,.96,.84,.74].map(y=>[at(Sp(.017,5,4),0,y,.262),0xe0b030]),
        ...[-1,1].map(k=>[at(Bx(.09,.07,.02),k*.12,1.04,.25),sh(robeC,.85)]),[at(Bx(.05,.06,.02),.12,1.12,.258),0xe0b030],
        [at(To(.1,.025,4,10),0,1.27,0,PI/2),sh(robeC,.8)])}
    else if(wm)body.push([at(To(.355,.018,4,18),0,.05,0,PI/2),0x3a3a48],[at(Bx(.02,.9,.02),0,.75,.26),0x34343f],...[-1,1].map(k=>[at(Sp(.075,6,4),k*.11,.03,.3,0,0,0,1,.5,1.4),0x2a2028]));
    else body.push([at(To(.1,.02,4,12),0,1.27,0,PI/2),rD],[at(Bx(.025,.3,.02),0,1.1,.258),rD],...[1.2,1.12,1.04].map(y=>[at(Sp(.014,5,4),0,y,.262),rD]),
        [at(To(.3,.015,4,18),0,.06,0,PI/2),rD],...[-1,1].map(k=>[at(Sp(.08,6,4),k*.11,.035,.27,0,0,0,1,.5,1.5),0x3a2a1e]));
    // ---- اليد: كفّ وإبهام ----
    const hand=mC([[at(Sp(.07,8,6),0,0,0,0,0,0,1,1.1,.85),sk],[at(Sp(.028,6,4),0,.02,.05),sk]]);
    // ---- رجل الحارس: بنطلون وبسطال أسود بنعل؛ أسفل النعل على الأرض (y=0) ----
    const leg=gd?mC([[at(Cy(.1,.085,.46,8),0,-.23),0x1b2840],[at(Cy(.09,.09,.12,8),0,-.44),0x111111],[at(Sp(.1,8,5),0,-.48,.05,0,0,0,1,.55,1.5),0x141414],[at(Bx(.17,.035,.3),0,-.505,.05),0x050505]]):null;
    // ---- الوجه (محور الرقبة 1.368؛ مركز الرأس hc) — نفس رسمة وجه الطفل بقياس الكبار ----
    const R=.19,hc=.152,f=R/.3,e=.85,zf=(x,y)=>Math.sqrt(Math.max(0,R*R-x*x-y*y)),beard=(man&&i%2===0)||shp,mus=beard||gd||(man&&i%3===1);
    const face=[[at(Sp(R,14,11),0,hc,0,0,0,0,1,1.06,.98),sk]];
    for(const k of [-1,1]){const ex=k*.112*f,ey=hc+.03*f,ez=zf(ex,.03*f);
      face.push([at(Sp(.072*f*e,8,6),ex,ey,ez-.03*f,0,0,0,1,.95,.5),0xffffff],[at(Sp(.046*f*e,8,5),ex,ey-.003,ez-.004,0,0,0,1,1.05,.45),0x3a2414],
        [at(Sp(.024*f*e,6,4),ex,ey-.003,ez+.004,0,0,0,1,1,.4),0x0d0a08],[at(Sp(.011,5,3),ex-k*.008+.004,ey+.011,ez+.009),0xffffff],
        [at(Bx(.1*f*e,.02*f,.02*f),ex,ey+.065*f,ez-.026*f,0,k*-.06),0x2a1a10],[at(Bx(.12*f,.024*f,.02*f),ex,hc+.13*f,zf(.11*f,.13*f)+.004,0,k*-.12),hairC],
        [at(Sp(.065*f,8,6),k*.295*f,hc,0,0,0,0,.45,1,.75),skD]);
      if(wm)face.push([at(Sp(.05*f,8,5),k*.17*f,hc-.075*f,zf(.17*f,-.075*f)-.022,0,0,0,1,.7,.35),0xf2a0a8])}
    face.push([at(Sp(.034*f,8,6),0,hc-.04*f,zf(0,-.04*f)-.004,0,0,0,1,1.2,.85),skD],
      [at(To(.055*f,.011*f,5,12,PI),0,hc-.125*f,zf(0,-.125*f)-.004+(beard?.012:0),0,PI,0,1,.85,1),0xa8383c]);
    if(beard){const bc=old?0xe8e8e8:0x2a1d14;face.push([at(Sp(R*1.04,14,8,PI/2-1.35,2.7,PI*.6,PI*.3),0,hc,0),bc],[at(Sp(.085,8,6),0,hc-.165,.1,0,0,0,1.15,.8,.8),bc])}
    if(mus)face.push([at(Sp(.05,8,5),0,hc-.098,zf(0,-.098)+.004,0,0,0,1.45,.34,.5),old?0xe8e8e8:0x2a1d14]);
    let cloth=null,hat=null;const hd=[];
    if(wm){const hj=[0x1d1d24,0x2a3550,0x4a3a32][i%3],hj2=sh(hj,1.35);
      cloth=mC([[at(Sp(R*1.13,16,12,PI/2+.78,PI*2-1.56,0,PI*.82),0,hc+.01,-.012),hj],[at(Cy(R*.86,.31,.27,14,true),0,-.05,-.015),hj],
        [at(To(R*.88,.026,6,18),0,hc-.005,.055,0,0,0,.92,1.18,1),hj2]])}
    else if(shp||(man&&i%3===0)){const gc=shp?0xf4f0e6:(i%2?0xf4f0e6:0xe9e3d6);
      cloth=mC([[at(Sp(R*1.13,16,12,PI/2+.82,PI*2-1.64,0,PI*.72),0,hc+.012,-.01),gc],[at(Cy(R*1.0,R*1.3,R*1.05,14,true,.95,PI*2-1.9),0,hc-R*.62,-R*.1),gc],
        [at(Sp(R*1.135,14,6,0,PI*2,0,PI*.22),0,hc+.012,-.01),gc]]);
      hd.push([at(To(R*.93,.022,6,18),0,hc+R*.6,-.01,PI/2),0x151515],[at(To(R*.9,.02,6,18),0,hc+R*.72,-.012,PI/2),0x151515])}
    else if(gd){hd.push([at(Cy(.2,.185,.1,14),0,hc+.15,-.01),0x152a4f],[at(Cy(.225,.2,.045,14),0,hc+.215,-.01),0x152a4f],[at(To(.188,.012,4,14),0,hc+.11,-.01,PI/2),0x0a0a0a],
        [at(Bx(.25,.022,.13),0,hc+.11,.17,.22),0x0a0a0a],[at(Sp(.03,6,4),0,hc+.17,.19),0xe0b030],
        );face.push([at(Sp(R*1.03,12,6,PI/2+1.05,PI*2-2.1,PI*.12,PI*.45),0,hc+.01,-.02),0x2a1d14]); /* شعر قصير (يبقى ظاهرًا تحت خوذة حرّاس القصر) */}
    else if(man&&i%3===1)hd.push([at(Sp(R*1.08,14,7,0,PI*2,0,PI*.47),0,hc+.03,-.01,0,0,0,1,1.05,1),0xffffff],[at(To(R*1.07,.012,4,18),0,hc+.04,-.01,PI/2),0xe6e6e6]);
    else hd.push([at(Sp(R*1.1,14,9,0,PI*2,0,PI*.5),0,hc+.012,-.02,-.62,0,0,1,1.06,1),hairC],...[-1,1].map(k=>[at(Bx(.03,.08,.06),k*.18,hc+.04,-.02),hairC]));
    if(hd.length)hat=mC(hd);
    const o={body:mC(body),hand,leg,face:mC(face),cloth,hat};AGC.set(key,o);return o}
  function person(kind,i){const P=new T.Group(),sk=M(skinC[i%4]),dk=M(0x2a1d14),kid=kind==='kid';let s=1;
    const ball=(m,r,x,y,z,sx,sy,sz,p)=>{const o=add(r>.12?PG.hd:PG.sm,m,x,y,z,p||P);o.scale.set(r*(sx||1),r*(sy||1),r*(sz||1));return o};
    const robeC=kind==='man'?(i%3?0xf5f5f0:0xd8d8d0):kind==='woman'?0x1d1d24:kind==='shep'?0x7a5a3a:kind==='guard'?0x1f3a6b:[0xff6b6b,0x4fc3ff,0xffd23f,0x7be37b,0xb07cff,0xff9f43][i%6];
    // (v41.1) الطلاب والأطفال في المدينة بالشكل الجديد (وجه حقيقي، قميص وبنطلون وحذاء رياضي)؛ كل ثالث طفلة بحجاب
    if(kid){const gl=i%3===2,K=NL().kid({skin:skinC[i%4],em:.3,hd:gl?(i%2?'hj':'hjp'):(i%4===1?'kufi':'hair')},gl,{shirt:robeC,pants:[0x2b3a55,0x3d4a5c,0x5a4632][i%3],lite:true});
      K.userData.bag=add(new T.BoxGeometry(.34,.38,.16),M([0x2f6fd0,0xd94f8a,0x1fa463][i%3]),0,.8,-.25,K);K.userData.lp=null;K.userData.ph=Math.random()*6;
      mergeKids(K);K.scale.setScalar(.62*1.35*PS);g.add(K);return K}
    // (v41.7) طلب الشيخ: الكبار (رجال، نساء، حرّاس، الراعي) بنفس شكل الأطفال الجديد: وجه حقيقي (عينان بلمعة وجفن، حاجبان، أنف، فم مبتسم، أذنان)،
    // لحية للرجال، يشماغ بعقال أو طاقية أو شعر، حجاب يغطّي الرأس والكتفين للنساء، والحارس ببدلة وبنطلون وبسطال وقبّعة.
    // نفس الهيكل القديم حتى تبقى الإضافات في أماكنها: children[0] = الثوب (يتغيّر لونه)، الكتف 1.18، الرقبة 1.37، مركز الرأس 1.52.
    const gd=kind==='guard',wm=kind==='woman',skH=skinC[i%4],robe=M(robeC);
    add(gd?BODY.gd:wm?BODY.woman:BODY.man,robe,0,0,0,P);
    const A1=adultGeo(kind,i),VMn=NL().VM,mt=VMn({roughness:.75}),mf=VMn({roughness:.55,emissive:0x4a3020,emissiveIntensity:.25}),md=VMn({roughness:.85,side:T.DoubleSide}); // مواد لكل شخص (setOp يغيّر شفافيتها)
    add(A1.body,mt,0,0,0,P);
    if(gd)P.userData.legs=[-1,1].map(k=>{const L=new T.Group();L.position.set(k*.11,.52,0);P.add(L);add(A1.leg,mt,0,0,0,L);return L});
    // اليدان: محور عند الكتف حتى تتأرجحا (الكمّ بمادّة الثوب)
    P.userData.arms=[-1,1].map(k=>{const A=new T.Group();A.position.set(k*.27,1.18,0);P.add(A);add(PG.sm,robe,0,0,0,A).scale.setScalar(.1);
      const sl=add(ASL(),robe,0,-.275,0,A);sl.rotation.z=k*.08;add(A1.hand,mt,k*.02,-.6,0,A);return A});
    // الرأس مجموعة وحدها محورها الرقبة (v16.6): يلتفت الرأس وحده والجسم ثابت
    {const H=new T.Group();H.position.set(0,1.368,0);P.add(H);P.userData.head=H;add(A1.face,mf,0,0,0,H);
      if(A1.cloth)add(A1.cloth,md,0,0,0,H);if(A1.hat){const c=add(A1.hat,mt,0,0,0,H);if(gd)P.userData.cap=c}}
    if(kind==='shep'){add(new T.CylinderGeometry(.025,.025,1.9,6),M(0x6b4423),.34,.95,.12,P);add(new T.TorusGeometry(.1,.025,5,10,Math.PI),M(0x6b4423),.44,1.9,.12,P)}
    if(gd){add(new T.SphereGeometry(.11,10,8),new T.MeshStandardMaterial({color:0xfff1b0,emissive:0xffd860,emissiveIntensity:1.6}),.32,.8,.15,P);
      if(night){const pl=new T.PointLight(0xffd27a,1.2,9,1.4);pl.position.set(.32,1,.3);P.add(pl);P.userData.lamp=pl}} // (v19.6) ضوء الفانوس فقط بالليل
    if(kid)s=.62;P.userData.lp=null;P.userData.ph=Math.random()*6;
    mergeKids(P);P.scale.setScalar(s*1.35*PS);g.add(P);return P}
  // (v14.0) تأرجح اليدين (والرجلين للأطفال) حين يتحرّك الشخص، ويسكنان حين يقف
  function swing(dt){g.children.forEach(P=>{const u=P.userData;if(!u.arms||!P.visible)return;const x=P.position.x,z=P.position.z,lp=u.lp;
    const mv=lp?Math.hypot(x-lp[0],z-lp[1])/Math.max(dt,1e-3):0;u.lp=[x,z];const on=mv>.08&&mv<10;u.ph+=dt*(on?Math.min(11,2.5+mv*4.8):0);
    u.am=(u.am||0)+((on?Math.min(.6,.15+mv*.35):0)-(u.am||0))*Math.min(1,dt*5);const a=Math.sin(u.ph)*u.am;u.arms[0].rotation.x=a;u.arms[1].rotation.x=-a;
    if(u.legs){u.legs[0].rotation.x=-a;u.legs[1].rotation.x=a}
    if(u.head){let ht=u.hyT||0;u.hyT=0;
      if(!ht&&!on){u.gl=(u.gl==null?2+Math.random()*5:u.gl)-dt;if(u.gl<0){u.gla=u.gla?0:(Math.random()-.5)*1.3;u.gl=u.gla?1+Math.random()*1.5:3+Math.random()*6}ht=u.gla||0}else u.gla=0;
      ht=Math.max(-1.05,Math.min(1.05,ht));u.head.rotation.y+=(ht-u.head.rotation.y)*Math.min(1,dt*4);u.head.rotation.x=on?Math.sin(u.ph*2)*.03:0}})}
  // (v13.7) 🏪 باعة السوق خلف دكاكينهم (بالنهار)، يلتفتون يمينًا ويسارًا
  const sellers={};MKT.forEach(([k,z],i)=>{const P=person('man',i+1);P.position.set(MKX+2.45,0,z);P.rotation.y=-Math.PI/2;P.userData.act='mk_'+k;P.userData.stay=1; /* (v37.3) البائع داخل دكّانه عن قصد — الفحص لا يحسبه */
    if(k==='bak')add(new T.CylinderGeometry(.19,.21,.28,12),M(0xffffff),0,1.68,0,P);sellers[k]=P});
  // (v13.7) 👴 جدّو: رجل كبير بلحية بيضاء وعصا، يحمل كيسين ثقيلين من السوق
  const elder=person('man',0);elder.userData.act='elder';
  {const add2=(geo,m,x,y,z)=>add(geo,m,x,y,z,elder);elder.children[0].material.color.setHex(0xc9b48f);
    add2(new T.SphereGeometry(.15,10,8),M(0xf4f4f4),0,1.33,.1);const c=add2(new T.CylinderGeometry(.025,.025,1.15,6),M(0x5a3a1f),.33,.57,.18);c.rotation.z=-.08;
    const bags=[-1,1].map(k=>add2(new T.BoxGeometry(.24,.28,.14),M(k<0?0xe9e2cf:0xd6e8f5),k*.36,.5,0));elder.userData.bags=bags;
    const mk=markSprite(T,'🤝','#1fa463',.9);mk.position.set(0,2.2,0);elder.add(mk);elder.userData.mk=mk;elder.visible=false}
  // (v15.2) 🤕 رجل يقع في الشارع (مرة في اليوم بعد بناء المستشفى): الطفل يسنده ويوصله إلى المستشفى
  const faller=person('man',5);faller.userData.act='fall';faller.visible=false;const fallMk=markSprite(T,'🤕','#e2504a',.9);fallMk.visible=false;fallMk.userData.act='fall';g.add(fallMk);
  // مركبات: باص مدرسة أصفر وسيارات
  function wheels(V,w,l){const wm=M(0x222222);[[-w,l],[w,l],[-w,-l],[w,-l]].forEach(([x,z])=>{const c=add(new T.CylinderGeometry(.34,.34,.25,14),wm,x,.34,z,V);c.rotation.z=Math.PI/2})}
  function bus(){const V=new T.Group(),y=M(0xffc21a),gl=M(0x9fd8ff);add(new T.BoxGeometry(1.8,1.55,4.6),y,0,1.15,0,V);add(new T.BoxGeometry(1.82,.12,4.62),M(0x222222),0,.95,0,V);
    [-.91,.91].forEach(x=>add(new T.BoxGeometry(.02,.5,3.4),gl,x,1.5,.2,V));add(new T.BoxGeometry(1.5,.6,.02),gl,0,1.5,-2.31,V);
    add(new T.BoxGeometry(.04,.3,.3),M(0xe2504a),-.93,1.1,-1.6,V);wheels(V,.85,1.5);g.add(V);return V}
  // (v13.6) سيارات أجمل (طلب الشيخ): هيكل انسيابي بحواف ناعمة وطلاء لامع، زجاج داكن، أضواء أمامية وخلفية، صدّامات، مرايا، وعجلات بأغطية فضية.
  // نوعان: صالون (سيدان) ودفع رباعي (SUV). الواجهة نحو +z.
  const CW=1.36,carG={},glassM=new T.MeshStandardMaterial({color:night?0x0b1420:0x1d2b3a,roughness:.08,metalness:.6});
  const headM=new T.MeshStandardMaterial({color:0xfffbe6,emissive:0xfff1b0,emissiveIntensity:night?2.2:.35}),tailM=new T.MeshStandardMaterial({color:0xc4161c,emissive:0xff2020,emissiveIntensity:night?1.4:.25});
  const trimM=M(0x26282c),hubM=new T.MeshStandardMaterial({color:0xd8dde2,roughness:.25,metalness:.85}),tireM=M(0x1a1a1a);
  function prof(pts,w,bev){const sh=new T.Shape();pts.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));
    const g=new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:!!bev,bevelThickness:bev||0,bevelSize:bev||0,bevelSegments:3,curveSegments:4});g.rotateY(-Math.PI/2);g.translate(w/2,0,0);return g}
  function carGeo(suv){const k=suv?'s':'c';if(carG[k])return carG[k];const r=suv?1.42:1.22;
    const body=suv?[[-1.3,.32],[1.3,.32],[1.36,.6],[1.28,.86],[.6,.92],[.35,r],[-1.22,r],[-1.32,.95],[-1.36,.55]]
      :[[-1.3,.32],[1.3,.32],[1.36,.55],[1.26,.74],[.48,.82],[.12,r],[-.6,r],[-1.0,.86],[-1.32,.78],[-1.36,.5]];
    const glass=suv?[[.64,.9],[.43,r-.02],[-1.25,r-.02],[-1.34,.95]]:[[.53,.8],[.17,r-.02],[-.66,r-.02],[-1.04,.84]];
    const side=suv?[[.5,.94],[.33,r-.08],[-1.15,r-.08],[-1.22,.96]]:[[.38,.86],[.12,r-.07],[-.6,r-.07],[-.9,.87]];
    return carG[k]={body:prof(body,CW-.12,.06),glass:prof(glass,CW-.2,.04),side:prof(side,CW+.02,0)}}
  // (v14.8) كل سيارة بمستويين (LOD): تفصيلية قريبًا، ومجسّم بسيط من بعيد حتى تبقى خفيفة مع سيارات كثيرة على الشارع الطويل
  const lodG={b:new T.BoxGeometry(1.36,.55,2.7),c:new T.BoxGeometry(1.2,.42,1.4),w:new T.BoxGeometry(1.4,.3,2.2)};
  function lodWrap(V,simple,d){const W=new T.Group(),L=new T.LOD();L.addLevel(V,0);L.addLevel(simple,d||50);W.add(L);W.scale.copy(V.scale);V.scale.setScalar(1);g.add(W);return W}
  function car(c,suv){const V=new T.Group(),G=carGeo(suv),paint=new T.MeshStandardMaterial({color:c,roughness:.3,metalness:.45});
    const tw=(o,x,y,z)=>{o.position.set(x,y,z);o.castShadow=true;V.add(o);return o};
    tw(new T.Mesh(G.body,paint),0,0,0);tw(new T.Mesh(G.glass,glassM),0,0,0);tw(new T.Mesh(G.side,glassM),0,0,0);
    const r=suv?1.42:1.22;add(new T.BoxGeometry(CW+.04,r-.95,.07),paint,0,(r+.95)/2-.03,suv?-.35:-.22,V); // العمود الأوسط
    [[1.37,headM],[-1.37,tailM]].forEach(([z,m])=>[-.42,.42].forEach(x=>add(new T.BoxGeometry(.32,.12,.05),m,x,.58,z,V)));
    [1.36,-1.37].forEach(z=>add(new T.BoxGeometry(CW+.02,.14,.1),trimM,0,.36,z,V));
    add(new T.BoxGeometry(.5,.1,.03),trimM,0,.46,1.39,V);
    [-1,1].forEach(k=>add(new T.BoxGeometry(.12,.08,.14),paint,k*(CW/2+.04),.9,.42,V));
    [[-1,.86],[1,.86],[-1,-.86],[1,-.86]].forEach(([k,z])=>{const t=add(new T.CylinderGeometry(.3,.3,.22,18),tireM,k*(CW/2-.08),.3,z,V);t.rotation.z=Math.PI/2;
      const h=add(new T.CylinderGeometry(.17,.17,.24,14),hubM,k*(CW/2-.08),.3,z,V);h.rotation.z=Math.PI/2});
    mergeKids(V);V.scale.setScalar(.95);const Sm=new T.Group(),b=new T.Mesh(lodG.b,paint);b.position.y=.6;const cb=new T.Mesh(lodG.c,glassM);cb.position.set(0,1.05,-.2);const wh=new T.Mesh(lodG.w,tireM);wh.position.y=.3;Sm.add(b,cb,wh);
    return lodWrap(V,Sm)}
  const cars=[{v:bus(),stop:-17.6,off:0},{v:car(0xe2504a),stop:-12.4,off:1.6},{v:car(0x4f8fe0),stop:-8.6,off:3.2}];cars.forEach(c=>c.v.userData.lane=1);
  cars.forEach(c=>{c.v.rotation.y=Math.PI;c.v.visible=false});
  // طلاب الساحة
  const YX=[-12.6,-4.3],YZ=[-19.7,-15.2],yard=[];
  // (v37.3) «فتح العيون» لطلاب الساحة: الهدف الجديد على مربع فارغ والطريق إليه لا يمرّ على الزحليقة/المقاعد/السياج
  const yPt=(x,z,r)=>{for(let i=0;i<12;i++){const q=nearPt(x,z,YX[0],YX[1],YZ[0],YZ[1],r);if(!wBad(q[0],q[1])&&wSegOK(x,z,q[0],q[1]))return q}return [x,z]};
  for(let i=0;i<10;i++){const p=person('kid',i);p.position.set(YX[0]+Math.random()*(YX[1]-YX[0]),0,YZ[0]+Math.random()*(YZ[1]-YZ[0]));Object.assign(p.userData,{tx:p.position.x,tz:p.position.z,w:Math.random()*3,j:0});yard.push(p)}
  const guard=person('guard',1);guard.position.set(-2.5,0,-17);
  // (v12.1) 💬 فقاعات الكلام تتبع صاحبها
  const bubs=[];function say(o,txt,dur,h){const s=speech(T,txt);g.add(s);const b={s,o,k:dur,h};bubs.push(b);return b}
  function unsay(b){if(!b)return;const i=bubs.indexOf(b);if(i>=0)bubs.splice(i,1);g.remove(b.s);b.s.material.map.dispose();b.s.material.dispose()}
  // (v12.1) 🚶 جيران يمشون على الأرصفة، وأحيانًا يُلقي أحدهم «السلام عليكم» (الأول والثاني يبقيان بالليل)
  // (v13.4) على الطرق الجانبية z=±4.6 (حافتها الخارجية ±5) لأن البنايات الكبيرة تملأ أرصفة الطريق الرئيسي
  // (v15.1) طلب الشيخ: حركة الناس انسيابية طبيعية، لا أحد يروح ويرجع بنفس المكان. كل جار يخرج من مكان (باب بيت، قرية، سوق، أول الشارع)
  // ويمشي إلى مكان معيّن (الجامع، السوق، القرى، المزرعة، آخر الشارع) ثم يغيب، وبعد قليل يخرج شخص غيره من مكان آخر.
  // TRIPS: [نقاط المسار [x,z,وقفة]], شرط (m = يحتاج الجامع), يظهر من باب (1) أو من بعيد (0)، يدخل/يغيب في النهاية
  const VL=VIL.map(([x,z])=>[x+4,z]),L2=-2.6,R2=2.8,Ze=4.6; // (v31.4) العبور في وسط ممرّ المشاة (كان 4.95 على حافته فيخرج بعضهم منه)
  // (v33.2) فحص المدينة: طريق ساحة النافورة كان يقصّ زاوية أرض الجامع (قبل بنائه) → يمرّ بعدها (x 12.5)
  const TRIPS=[
    {p:[[-4.5,NBZ],[L2,NBZ],[L2,6],[L2,Ze,1.5],[R2,Ze],[R2,4.1],[6,4.1],[6,3.75]],m:1},            // بيت جدّو ← الجامع
    {p:[[6,3.75],[6,4.1],[R2,4.1],[R2,6],[R2,NBZ],[4.6,NBZ]],m:1},                                    // الجامع ← بيت الجار
    {p:[VL[0],[VL[0][0]+4,VL[0][1]],[L2,VL[0][1]],[L2,-6],[L2,-Ze,1.5],[R2,-Ze],[R2,-14],[MKX+.6,-14.6]]}, // قرية النخيل ← السوق
    {p:[[MKX+.6,-14.6],[R2,-14],[R2,-6],[R2,-Ze,1.5],[L2,-Ze],[L2,6],[L2,VL[1][1]],[VL[1][0]+4,VL[1][1]],VL[1]]}, // السوق ← قرية الرمّان
    {p:[[4.6,NBZ],[R2,NBZ],[R2,60],[R2,95]]},                                                          // بيت الجار ← آخر الشارع
    {p:[[L2,-70],[L2,-6],[L2,-Ze],[L2,5.1],[-12,5.1],[FARM[0],5.1],[FARM[0],3.7]]},                     // أول الشارع ← المزرعة
    {p:[[R2,-60],[R2,-6],[R2,-5.1],[12.5,-5.1],[PLZ[0]-2.1,PLZ[1]-3],[PLZ[0]+3.4,PLZ[1]-3],[PLZ[0]+3.4,PLZ[1]+3],[11.2,5.1],[R2,5.1],[R2,60],[R2,95]]}, // يمرّ بساحة النافورة ويمضي
    {p:[[L2,70],[L2,NBZ+1],[-4.5,NBZ]]},                                                                // من بعيد ← بيت جدّو
    {p:[VL[2],[VL[2][0]+4,VL[2][1]],[L2,VL[2][1]],[L2,-30],[L2,-18.4],[-2.4,-17.6]]},                    // قرية البساتين ← باب المدرسة
    {p:[[-2.4,-17.6],[L2,-16],[L2,-6],[L2,-Ze,1.5],[R2,-Ze],[R2,-5.1],[12.5,-5.1],[PLZ[0]-2.1,PLZ[1]-3]],end:1}, // المدرسة ← ساحة النافورة
    {p:[[FARM[0],3.7],[FARM[0],5.1],[-12,5.1],[L2,5.1],[L2,VL[1][1]],[VL[1][0]+4,VL[1][1]],VL[1]]},         // المزرعة ← قرية الرمّان
    {p:[[R2,95],[R2,40],[R2,6],[R2,4.1],[6,4.1],[6,3.75]],m:1},                                         // من آخر الشارع ← الجامع
    {p:[[R2,95],[R2,37.2],[HSP[0]-4.2,36.6]],hp:1},                                                     // (v15.2) من بعيد ← المستشفى
    {p:[[HSP[0]-4.2,35.4],[R2,35.2],[R2,6],[R2,-70]],hp:1},                                             // المستشفى ← أول الشارع
    {p:[[-4.5,NBZ],[L2,NBZ],[L2,22],[L2,Ze+.3],[L2,Ze,1.5],[R2,Ze],[R2,6],[R2,36.6],[HSP[0]-4.2,36.6]],hp:1} // بيت جدّو ← المستشفى
  ];
  const near=(q)=>Math.hypot(q[0],q[1])<45; // البداية/النهاية قريبة (باب) ← يكبر/يصغر بلطف
  const NP=6,KINDS=['man','woman','man','kid','woman','man'];
  function umbrella(P,i){const U=new T.Group();U.visible=false;P.add(U);P.userData.umb=U;add(new T.CylinderGeometry(.02,.02,1.15,5),M(0x333333),.24,1.55,.05,U);
    const c=add(new T.SphereGeometry(.7,14,6,0,Math.PI*2,0,Math.PI/2.6),new T.MeshStandardMaterial({color:UMC[i%5],roughness:.6,side:T.DoubleSide}),.24,1.85,.05,U);c.castShadow=true}
  const UMC=[0xe2504a,0x2f6fd0,0x1fa463,0xffc21a,0x8f6bff];
  const peds=[];
  for(let i=0;i<NP;i++){const P=person(KINDS[i],i+3);P.userData.ped=i+1;P.visible=false;
    P.userData.u={kind:KINDS[i],h:KINDS[i]==='kid'?1.7:2.3,pts:[],sp:1,v:0,gap:.5+i*1.6,greet:0,hold:0,bub:null,bs:P.scale.x,gr:1,out:0,trip:-1};umbrella(P,i);peds.push(P)}
  {const P=person('shep',7);P.userData.ped=NP+1;P.position.set(FLK[0],0,FLK[1]-3.2);
    P.userData.u={kind:'shep',h:2.3,pts:[],sp:.6,v:0,gap:0,greet:0,hold:0,bub:null,bs:P.scale.x,gr:1,out:0,shep:1,w:2};umbrella(P,NP);peds.push(P)}
  // (v15.1) دوران ناعم: يلتفت الشخص تدريجيًا نحو اتجاهه بدل القفز المفاجئ
  // (v16.6) طلب الشيخ: لا التفات مفاجئ ١٨٠° → سرعة دوران الجسم محدودة (نصف لفّة في ثانية تقريبًا)، ويرجع فرق الزاوية
  function turn(P,a,dt,k,mx){let d=a-P.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));const m=(mx||3.2)*dt;P.rotation.y+=Math.max(-m,Math.min(m,d*Math.min(1,dt*(k||6))));return Math.abs(d)}
  // يبطئ وهو يستدير (لا يمشي جانبيًا أو للخلف)
  const tf=df=>Math.max(.12,1-df/1.7);
  // (v16.0) طلب الشيخ: حركة الأطفال أكثر انسيابية — يبدأ المشي ويتوقّف بالتدريج، يبطئ قبل الوصول، يستدير بنعومة،
  // ولا يمشي «بالعرض»: ينتظر حتى يلتفت نحو هدفه ثم يسرع. يرجع true عند الوصول
  function glide(P,u,tx,tz,max,dt,t){const dx=tx-P.position.x,dz=tz-P.position.z,d=Math.hypot(dx,dz);u.v=u.v||0;
    if(d<.06&&u.v<.15){u.v=0;P.position.y*=.7;return true}const a=Math.atan2(dx,dz);turn(P,a,dt,4.5);let df=a-P.rotation.y;df=Math.abs(Math.atan2(Math.sin(df),Math.cos(df)));
    const want=max*Math.min(1,d/1.1)*Math.max(.15,1-df/1.6);u.v+=(want-u.v)*Math.min(1,dt*2.4);const sp=Math.min(d,u.v*dt);if(d>1e-4){P.position.x+=dx/d*sp;P.position.z+=dz/d*sp}
    P.position.y=Math.abs(Math.sin((u.st=(u.st||0)+sp*4.2)))*.055*Math.min(1,u.v/max*1.4);return false}
  // هدف قريب للتجوّل (لا يقطع الساحة كلها بخطّ مستقيم)
  // (v16.1) طلب الشيخ: الناس لا يختفون فجأة → يظهرون ويغيبون بالتدريج (شفافية) وهم يمشون، لا بالتصغير المفاجئ
  function setOp(P,a){a=Math.max(0,Math.min(1,a));const u=P.userData;if(u.opa===a)return;u.opa=a;if(!u.mats){u.mats=[];P.traverse(m=>{if(m.material&&!m.isSprite)u.mats.push(m.material)})}
    u.mats.forEach(m=>{m.transparent=a<.999;m.opacity=a;m.depthWrite=a>.6});P.visible=a>.01}
  const nearPt=(x,z,X0,X1,Z0,Z1,r)=>{const a=Math.random()*Math.PI*2,q=.8+Math.random()*r;return [Math.max(X0,Math.min(X1,x+Math.cos(a)*q)),Math.max(Z0,Math.min(Z1,z+Math.sin(a)*q))]};
  // يبدأ رحلة جديدة بشخص جديد (شكل مختلف كل مرة)
  function newTrip(i,o){const old=peds[i],u=old.userData.u,busy=peds.map(P=>P.userData.u.trip);
    const ok=TRIPS.map((r,k)=>k).filter(k=>!busy.includes(k)&&!inPal(TRIPS[k].p)&&(!TRIPS[k].m||o.mosque)&&(!TRIPS[k].hp||o.hosp));if(!ok.length){u.gap=3;return}
    const k=ok[Math.floor(Math.random()*ok.length)],r=Math.random(),kind=r<.45?'man':r<.82?'woman':'kid';
    const P=person(kind,Math.floor(Math.random()*12));P.userData.ped=i+1;umbrella(P,i);
    g.remove(old);old.traverse(x=>{x.geometry&&x.geometry.dispose()});peds[i]=P;
    const off=(Math.random()-.5)*.35,pts=TRIPS[k].p.map(q=>[q[0]+(q[0]===6?MDX:0)+(Math.abs(q[0])<4?off:0),q[1]+(Math.abs(Math.abs(q[1])-5)<.3?off:0),q[2]]);
    pts[0]=wSnapTo(pts[0],pts[1]);Object.assign(u,{kind,h:kind==='kid'?1.7:2.3,trip:k,pts:wRoute(pts).slice(1),sp:(kind==='kid'?1.15:1)*(.85+Math.random()*.35),v:0,bs:P.scale.x,gr:near(pts[0])?0:1,
      out:near(pts[pts.length-1])||TRIPS[k].end?1:0,fade:0,look:0,greet:0,hold:0,bub:null});P.userData.u=u;
    P.position.set(pts[0][0],0,pts[0][1]);const n=pts[1];P.rotation.y=Math.atan2(n[0]-pts[0][0],n[1]-pts[0][1]);P.scale.setScalar(u.bs);setOp(P,Math.max(.02,u.gr))}
  let gT=120,quiet=0; // (v17.8) طلب الشيخ مرة ثانية: «السلام مبالغ بيه» → أول سلام بعد دقيقتين، ثم كل ٤–٦ دقائق، وبعد ٥ سلامات في اليوم لا سلام
  // (v15.8) طلب الشيخ: السلام كثير → جار واحد يسلّم كل دقيقة تقريبًا، وبعد ٥ سلامات في اليوم نادرًا (كل ٣–٤ دقائق)
  function endGreet(i){const u=peds[i]&&peds[i].userData.u;if(!u)return;u.greet=0;unsay(u.bub);u.bub=null}
  // (v12.1) 🚗 سيارات تمرّ طول اليوم في الاتجاهين، وتقف إذا كان الطفل أمامها في الطريق
  // ألوان سيارات حقيقية: أبيض، فضي، أسود، كحلي، أحمر، بيج، أخضر غامق، برتقالي
  const CC=[0xf2f2f2,0xb8bec6,0x1f2833,0x1d3f7a,0xb3262e,0xd9c9a3,0x2f6b4f,0xe07b24];
  // (v13.5) السيارات تأتي من بعيد وتذهب بعيدًا حتى تختفي في الأفق (بلا اختفاء مفاجئ): الطريق من Z0 إلى Z1
  // (v14.1) طلب الشيخ: زحام وقت المدرسة. سيارات إضافية (rush) تدخل الطريق فقط بين ٧:٣٠–٨:٣٠ و١١:٤٥–١٢:٤٥ وتمشي أبطأ فتتزاحم
  const Z0=-600,Z1=600,TN=night?5:liteOn()?14:40,RU=night?0:liteOn()?8:25; // (v14.8) تظهر وتختفي على بُعد ٦٠٠ (داخل الضباب) فلا يُرى ظهورها
  const traffic=[];[1,-1].forEach(dir=>{for(let k=0;k<TN;k++){const v=car(CC[(traffic.length*3)%CC.length],traffic.length%3===1),z=Z0+(k+(dir<0?.5:0))*(Z1-Z0)/TN;
    v.rotation.y=dir>0?0:Math.PI;v.position.set(dir,0,z);v.userData.lane=k%2;const ru=RU>0&&![0,3,5].includes(k%8);traffic.push({v,dir,z,sp:(k%2?6.5:7.5)+Math.random()*2,ru})}});
  // (v14.7) طلب الشيخ: 🚌 باصات المدينة تقف عند الموقف، ينزل ناس ويصعد آخرون. باص أبيض بخطّ أخضر، نوافذ على الجانبين، وباب على جهة الرصيف.
  function cityBus(col){const V=new T.Group(),w=M(0xf4f4f0,{roughness:.4}),st=M(col),gl=new T.MeshStandardMaterial({color:night?0x3a4a5a:0x223344,roughness:.1,metalness:.5});
    add(new T.BoxGeometry(2,1.9,6.2),w,0,1.35,0,V);add(new T.BoxGeometry(2.02,.25,6.22),st,0,.75,0,V);add(new T.BoxGeometry(2.02,.12,6.22),st,0,2.12,0,V);
    [-1,1].forEach(k=>add(new T.BoxGeometry(.03,.7,5),gl,k*1.01,1.6,-.4,V));add(new T.BoxGeometry(1.8,.9,.03),gl,0,1.55,3.11,V);add(new T.BoxGeometry(1.7,.6,.03),gl,0,1.65,-3.11,V);
    add(new T.BoxGeometry(.03,1.5,.9),M(0x3a4a5a),1.02,1.1,2.2,V); // الباب (جهة اليمين)
    add(new T.BoxGeometry(1.2,.22,.04),new T.MeshStandardMaterial({color:0x111111,emissive:0xffb020,emissiveIntensity:.8}),0,2.3,3.12,V); // لوحة الخطّ
    [[3.13,headM],[-3.13,tailM]].forEach(([z,m])=>[-.7,.7].forEach(x=>add(new T.BoxGeometry(.3,.16,.05),m,x,.7,z,V)));
    [[-1,2],[1,2],[-1,-2],[1,-2]].forEach(([k,z])=>{const t2=add(new T.CylinderGeometry(.42,.42,.3,18),tireM,k*.88,.42,z,V);t2.rotation.z=Math.PI/2;const h2=add(new T.CylinderGeometry(.22,.22,.32,12),hubM,k*.88,.42,z,V);h2.rotation.z=Math.PI/2});

    V.scale.setScalar(.95);const Sm=new T.Group(),b=new T.Mesh(new T.BoxGeometry(2,2,6.2),w);b.position.y=1.4;const sb=new T.Mesh(new T.BoxGeometry(2.04,.3,6.24),st);sb.position.y=.75;Sm.add(b,sb);return lodWrap(V,Sm,80)}
  // (v35.5) الطابور أمام المظلّة على الرصيف (qx ±٣٫١) لا داخلها (wx ±٣٫٤٥ كانت فوق المقعد واللوح: مربعات مسدودة)
  const stops=BSTOP.map(([dir,z,sx,wx])=>({dir,z,sx,wx,qx:sx>0?3.1:-3.1,q:[],t:2+Math.random()*4}));
  {const L=Z1-Z0;[1,-1].forEach(dir=>[0,1,2].forEach(j=>{const v=cityBus([0x1fa463,0x2f6fd0,0x1fa463][j]),z=Z0+((j*13+(dir>0?.5:1))*(L/TN))%L;v.rotation.y=dir>0?0:Math.PI;v.position.set(dir,0,z);v.userData.lane=1;
    traffic.push({v,dir,z,sp:6,cb:1,st:stops.find(o=>o.dir===dir)})}))}
  // (v24.3) طلب الشيخ: حركة السير تختلف بالساعة — منتصف الليل شبه معدومة (≈٥٪) ولا باصات، وبالنهار تزيد وتقلّ من حين لآخر.
  // كل سيارة لها رقم ثابت q، وتكون على الطريق إذا q < كثافة الساعة؛ التغيير يحدث فقط عند طرفي الطريق (داخل الضباب) فلا تختفي سيارة أمام العين.
  {let n=0;traffic.forEach(c=>{if(!c.ru&&!c.cb)c.q=(n++*0.6180339887)%1})}
  const trDen=()=>{const d=window.City3D&&City3D.debugTraffic;if(d!=null)return d;const h=hourNow();
    if(h<4.5)return .05;if(h<5.5)return .2;if(h>=23)return .25;if(h>=22)return .45;if(night)return .9;
    const b=h<6.5?.45:h<9?.85:h<11?.6:h<14?.8:h<16?.5:h<19?.9:.7;return Math.max(.3,Math.min(1,b*(.9+.15*Math.sin(Date.now()/4e5)+.07*Math.sin(Date.now()/1.3e5))))};
  const trLive=(c,rush,dn)=>c.cb?hourNow()>=6&&hourNow()<22:(c.ru?rush:true)&&c.q<(c.ru?1:dn);
  {const dn=trDen(),r=rushNow();traffic.forEach(c=>{c.on=trLive(c,r,dn);c.v.visible=c.on})}
  const ppl=()=>{const r=Math.random();return person(r<.5?'man':r<.85?'woman':'kid',Math.floor(Math.random()*12))};
  function busArrive(c){const st=c.st,dx=st.dir*2.05;
    const n=Math.floor(Math.random()*4);for(let i=0;i<n;i++)setTimeout(()=>{const p=ppl();if(p.userData.bag)p.userData.bag.visible=false;p.userData.bs=p.scale.x;p.scale.setScalar(.01);
        const o=(Math.random()-.5)*.5,hm=Math.random()<.5,dst=hm?[[st.sx,NBZ-.6],[st.sx<0?-4.5:4.6,NBZ]]:[[st.sx,72+Math.random()*20]]; /* (v38.3) لا يختفي في وسط الرصيف: يذهب إلى باب بيت الجار أو إلى آخر الشارع البعيد */walk(p,[[dx,st.z+.3],[st.sx,st.z+.3+o]].concat(dst),1.3+Math.random()*.3,'gone');walkers[walkers.length-1].grow=0},400+i*750);
    st.q.forEach((w,i)=>{w.bus=c;setTimeout(()=>{w.pts=[[st.sx,st.z+.3],[dx,st.z+.3]];w.end='enter';w.sp=1.5},900+i*650)});st.q=[]}

  // مشاة (طلاب ينزلون/يصعدون، ومصلّون)
  let walkers=[];
  function walk(P,pts,sp,end){pts=pts.map(q=>wallX(q));pts[0]=wSnapTo(pts[0],pts[1]);pts=wRoute(pts); /* (v35.9) ونقطة الظهور أيضًا لا تكون فوق عمود أو شجرة */P.position.set(pts[0][0],0,pts[0][1]);walkers.push({P,pts:pts.slice(1),sp,end,k:0})}
  function dropKids(stopZ,leave){for(let i=0;i<3;i++){const p=person('kid',Math.floor(Math.random()*12));const a=[-1.9,stopZ+(i-1)*.7],b=[-2.6,-17.6],c=[-4.6,-17.4];
    p.visible=false;setTimeout(()=>{p.visible=true;walk(p,leave?[c,b,a]:[a,b,c],1.6,'gone')},i*450)}}
  // (v13.9) طرق الطلاب: كلها تعبر الشارع من ممرّ المشاة (z=±4.95) مع وقفة «انظر يمينًا ويسارًا» عند الرصيف
  const CROSS=[
    {pts:[[-2.4,-17.6],[-2.6,-6],[-2.6,-4.6,1.6],[2.8,-4.6],[3.3,-6],[3.3,-70]],end:'gone',grow:1},
    {pts:[[2.6,10],[2.8,9.2],[2.8,4.6,1.6],[-2.6,4.6],[-2.6,60]],end:'gone',grow:1},
    {pts:[[3.3,-70],[3.3,-6],[2.8,-4.6,1.6],[-2.6,-4.6],[-2.6,-16],[-2.4,-17.6]],end:'enter'},
    {pts:[[-2.6,60],[-2.6,6],[-2.6,4.6,1.6],[2.8,4.6],[2.8,9.2],[2.6,10]],end:'enter'}];
  let crT=4,crI=0;
  function crossers(r){const n=2+Math.floor(Math.random()*2);for(let i=0;i<n;i++){const p=person('kid',Math.floor(Math.random()*12));p.userData.bs=p.scale.x;p.visible=false;
    const off=(i-(n-1)/2)*.3,pts=r.pts.map(q=>{const dx=Math.abs(q[0])<4?0:off;return [q[0]+(Math.abs(q[0])<4&&Math.abs(Math.abs(q[1])-4.6)<.1?0:0)+dx,q[1]+(Math.abs(Math.abs(q[1])-4.6)<.1?off:0),q[2]]});
    setTimeout(()=>{p.visible=true;if(r.grow)p.scale.setScalar(.01);walk(p,pts,1.5,r.end);const w=walkers[walkers.length-1];w.cross=1;if(r.grow)w.grow=0},i*650)}}
  // (v14.0) طلب الشيخ: المصلّون لا يمشون في وسط الشارع. يمشون على الأرصفة (x=±2.7)، وإذا جاؤوا من يسار الطريق الرئيسي
  // يقفون عند ممرّ المشاة (z=4.95) وينظرون يمينًا ويسارًا ثم يعبرون، والسيارات تقف لهم، ثم يمشون على رصيف الجامع إلى بابه.
  const PR=[[[2.8,62],[2.8,30]],[[2.8,-62],[2.8,-30]],[[14,4.1]],[[-14,5.1],[-2.6,5.1]],[[-14,-5.1],[-2.6,-5.1]],[[-2.6,30]],[[-2.6,-30]]];let prT=0,prN=0;
  // (v14.3) يوم الجمعة: يأتي ناس كثيرون، كثير منهم من القرى القريبة (VIL) عبر الدرب الترابي ثم الرصيف، وبعد الصلاة يرجعون إلى قراهم
  const VR=VIL.map(([x,z])=>x<0?[[x+8,z],[-2.6,z]]:[[x-8,z],[2.8,z]]);
  function worshipper(jum,back){const far=jum&&Math.random()<.6,r=far?VR[Math.floor(Math.random()*VR.length)]:(L=>L[Math.floor(Math.random()*L.length)])(PR.filter(q=>!inPal(q))),
      p=person(Math.random()<.65?'man':'woman',Math.floor(Math.random()*9)),o=(Math.random()-.5)*.3;
    let pts=r.map(q=>[q[0]+(Math.abs(q[0])<3?o:0),q[1]]);const left=pts[pts.length-1][0]<0;
    const zj=(Math.random()-.5)*.56;if(left)pts.push([-2.6+o,4.6+zj,1.4],[2.8+o,4.6+zj]); // (v31.5) يتوزّعون على عرض الممرّ لا في نقطة واحدة
    // (v38.3) الشيخ: «ناس تختفي قبل ما توصل الباب» — هذا السطر كان ملتصقًا بالتعليق أعلاه فلم يعمل منذ v31.5، فكان المصلّون يختفون عند الرصيف
    if(pts[pts.length-1][0]<5)pts.push([2.8+o,4.1]);pts.push([6+MDX+(Math.random()-.5)*.8,4.1],[6+MDX,3.75]);
    if(back){pts=pts.map(q=>[q[0],q[1]]).reverse();if(left){const k=pts.findIndex(q=>q[0]>2&&Math.abs(q[1]-4.6)<.3);if(k>=0)pts[k][2]=1.4}
      p.userData.bs=p.scale.x;p.scale.setScalar(.01)}
    walk(p,pts,1.4+Math.random()*.4,back?'gone':'enter');const w=walkers[walkers.length-1];w.wor=1;if(left)w.cross=1;if(back)w.grow=0;prN++}
  // (v14.5) 👨‍👩‍👦 والدا الطفل عند باب البيت (بالنهار): الأمّ تحمل أكياسًا، والأب يستقبله
  const father=person('man',2),mother=person('woman',5);father.position.set(-3.15,0,-.35);mother.position.set(-3.15,0,2.35);[father,mother].forEach(P=>{P.rotation.y=Math.PI/2;P.userData.act='parents'});
  // (v34.0) الشيخ: «لازم يكونون مميّزين ومعروفين» → الأب ببشت بنّي بحاشية ذهبية، الأم بحاشية ذهبية على العباءة وحقيبة يد، اسم فوق كلّ واحد (أبي/أمي، وبزيارة صديق: الأب/الأم) ودائرة ذهبية تحتهما
  {const gd=new T.MeshStandardMaterial({color:0xd4a72c,metalness:.5,roughness:.35}),bs=new T.MeshStandardMaterial({color:0x6b4423,roughness:.8,side:T.DoubleSide});
    const bi=new T.Mesh(new T.CylinderGeometry(.31,.47,1.12,18,1,true,.62,Math.PI*2-1.24),bs);bi.position.set(0,.68,-.01);bi.castShadow=true;father.add(bi);
    [-1,1].forEach(k=>{const e=new T.Mesh(new T.BoxGeometry(.04,1.12,.04),gd);const a=k*.62;e.position.set(Math.sin(a)*.4,.68,Math.cos(a)*.4);e.rotation.x=-.12;father.add(e)}); // حاشية البشت الذهبية
    father.userData.arms.forEach(A=>{const sl=new T.Mesh(new T.CylinderGeometry(.11,.13,.5,10),bs);sl.position.set(0,-.25,0);A.add(sl)});
    const hm=new T.Mesh(new T.TorusGeometry(.4,.025,6,24),gd);hm.rotation.x=Math.PI/2;hm.position.set(0,.1,0);mother.add(hm); // حاشية ذهبية بذيل العباءة
    const bag=new T.Mesh(new T.BoxGeometry(.2,.17,.08),new T.MeshStandardMaterial({color:0x9c2f5a,roughness:.6}));bag.position.set(0,-.62,.05);mother.userData.arms[1].add(bag);
    const ring=()=>{const r=new T.Mesh(new T.RingGeometry(.42,.56,28),new T.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=.05;return r};
    const tag=(t,c)=>{const s=textSprite(T,t,c,'#ffffff');s.scale.set(2.3,.5,1);s.position.y=2.4;return s};
    [[father,'👨 أبي','👨 الأب','rgba(40,110,200,.95)'],[mother,'👩 أمي','👩 الأم','rgba(205,70,130,.95)']].forEach(([P,a,b,c])=>{P.add(ring());const s1=tag(a,c),s2=tag(b,c);s2.visible=false;P.add(s1,s2);P.userData.tg=[s1,s2]})}
  // (v18.7) 💂 حرّاس القصر: اثنان عند البوابة واثنان عند باب القصر، بأيديهم رماح ذهبية الرأس (يظهرون حين يكون البيت قصرًا)
  // (v18.9) الحرّاس بزيّ أحمر وخوذة وحزام ودرع ذهبية ورمح (×١٫٤٥)
  // (v24.4) طلب الشيخ: «الحارس يدخل بالجدار، قلّلهم: اثنان بالنهار ويزيدون بالليل» → لا أحد يطوف حول القصر (كانوا يخترقون الأبراج والدرج)
  //  ٠،١ نهارًا وليلًا: واقفان أمام درج القصر · ٢،٣ ليلًا: يذرعان خطوات قصيرة داخل البوابة · ٤،٥ ليلًا: واقفان في الحديقة الأمامية على الجانبين
  //  كل نقطة مقيسة بعيدًا عن الجدار والأعمدة والمسلّات والمصابيح والأشجار (نصف قطر الحارس ≈ .4). (x,z) محلّية للقصر: x+SPOT.home، z+مركز الأرض
  const PGL=[[[-1.3,-.55]],[[-1.3,.55]],[[2.25,3.1,1],[1.85,3.1,1]],[[2.25,6.15,1],[1.85,6.15,1]],[[-.4,-4.45],[.8,-4.45]],[[-.4,4.45],[.8,4.45]]];
  const PGW=PGL.map(w=>w.map(q=>[q[0]+SPOT.home[0],q[1]]));let pgZ=null; // z تُزاح حسب مكان القصر (pgFit)؛ النقاط ذات العلم ٣ = z مطلقة (البوابة ثابتة عند ٢٫٨–٦٫٤)
  function pgFit(){const zc=PZC();if(pgZ===zc)return;pgZ=zc;palG.forEach((P,i)=>{const w=PGL[i].map(q=>[q[0]+SPOT.home[0],q[2]?q[1]:q[1]+zc]);P.userData.pw.w=w;P.userData.pw.k=w.length>1?1:0;P.position.set(w[0][0],0,w[0][1]);P.rotation.y=Math.PI/2})}
  const palG=PGW.map((w,i)=>{const P=person('guard',i);if(P.userData.lamp){P.userData.lamp.parent.remove(P.userData.lamp);delete P.userData.lamp}P.position.set(w[0][0],0,w[0][1]); // (v19.6) حرّاس القصر بلا ضوء حقيقي (٦ أضواء كانت تثقل المدينة)
    P.rotation.y=Math.PI/2;P.userData.act='guards';P.userData.pw={w,k:1,p:Math.random()*2};
    try{P.children[0].material.color.setHex(0xb3202a)}catch(e){}if(P.userData.cap)P.userData.cap.visible=false;const gold=new T.MeshStandardMaterial({color:0xf0bf2a,metalness:.3,roughness:.35,emissive:0x5a3e00,emissiveIntensity:.3});
    add(new T.CylinderGeometry(.27,.29,.08,14),gold,0,.85,0,P);add(new T.SphereGeometry(.22,12,8,0,Math.PI*2,0,Math.PI/2),gold,0,1.66,0,P);add(new T.ConeGeometry(.06,.3,6),M(0xe2232a),0,1.95,-.02,P);
    add(new T.CylinderGeometry(.025,.025,2.2,6),M(0x6b4423),.36,1.1,.05,P);add(new T.ConeGeometry(.075,.26,6),gold,.36,2.32,.05,P);
    const sh=add(new T.CylinderGeometry(.24,.24,.05,16),gold,-.33,.85,.08,P);sh.rotation.z=Math.PI/2;P.scale.multiplyScalar(1.45);P.visible=false;return P});
  // (v23.7) 🤲 ناس «حيّ الخير»: يظهرون حين تكتمل الصدقة (o.sd) بالنهار فقط — ٥ واقفون، طفلان على الأراجيح، وطفل يلعب
  const SDQ=[],sdG=(k,lx,lz)=>{const P=SDP[k];return [P[0]+P[2]*lx,P[1]+P[2]*lz]},rotK=k=>SDP[k][2]>0?0:Math.PI;
  const sdP=(k,kind,i,lx,lz,face)=>{const P=person(kind,i),[x,z]=sdG(k,lx,lz);P.position.set(x,0,z);P.rotation.y=face+rotK(k);P.visible=false;SDQ.push({k,P});return P};
  sdP('w','man',1,-1.1,1.6,Math.PI);sdP('w','woman',2,2.0,1.35,Math.PI);sdP('b','man',3,1.5,1.3,0);sdP('b','woman',1,.3,2.05,Math.PI);sdP('f','man',0,1.25,2.05,-Math.PI/2);
  const SWS=[0,1].map(i=>{const pv=new T.Group(),[x,z]=sdG('y',2.6+(i?.45:-.45),-.6);pv.position.set(x,2.0,z);pv.rotation.y=rotK('y');pv.visible=false;g.add(pv);
    const rp=M(0x555555);[-.17,.17].forEach(d=>add(new T.CylinderGeometry(.015,.015,1.55,4),rp,d,-.78,0,pv));add(new T.BoxGeometry(.42,.05,.22),M(0xe2504a),0,-1.56,0,pv);
    const P=person('kid',i+2);pv.add(P);P.position.set(0,-1.88,.02);P.visible=true;P.userData.ride=1;SDQ.push({k:'y',P:pv});return pv});
  // 🏠 (v32.0) أطفال دار الأيتام في ساحتها بالنهار (حين يُبنى طابقها الأول) ومربّيتهم
  const YTQ=[['kid',1,-1.5,3.5,2.4],['kid',3,-.5,2.5,-.6],['kid',0,1.7,3.7,-2.2],['woman',2,-1.1,1.3,Math.PI/2]].map(([k,i,lx,lz,f])=>{const P=person(k,i);P.position.set(YTP[0]-lz,0,YTP[1]+lx);P.rotation.y=f;P.visible=false;return P});
  let stG=null;const SWK=sdP('y','kid',4,-2.6,1.4,0),SWW=[[-2.9,1.5],[-1.3,1.9],[.4,2.0],[-2.2,.9]].map(q=>sdG('y',q[0],q[1]));SWK.userData.wk=0;
  mother.userData.bags=[-1,1].map(k=>add(new T.BoxGeometry(.24,.28,.14),M(k<0?0xe9e2cf:0xd6e8f5),k*.36,.5,0,mother));
  // ⚽ (v16.4) مباراة حقيقية: فريق أحمر وفريق أزرق بحارسين (حارس أصفر وحارس أخضر). في العطل ٥ ضد ٥ ومتفرّجون، وفي الأيام العادية ٣ ضد ٣.
  // اللاعب يراوغ بالكرة أمام قدميه، يمرّر لزميل متقدّم، يسدّد قرب المرمى، والحارس يصدّ أحيانًا؛ المنافس يلاحق ويخطف الكرة؛
  // رمية تماس وضربة مرمى، والهدف: احتفال وصافرة ولوحة نتيجة، ثم ضربة بداية من الوسط
  let life_fb=null;const FW=3.1,FL=4.5,TC=[0xd63b3b,0x2f6fd0],KC=[0xffc53a,0x3fbf6a],FBK=[];
  const FORM={5:[[0,-4.1],[-1.5,-2.5],[1.5,-2.5],[-.9,-.4],[1,.7]],3:[[0,-4.1],[-1.2,-1.9],[1.1,-.1]]};
  for(let i=0;i<10;i++){const tm=i<5?0:1,k=i%5,p=person('kid',i*3+1);if(p.userData.bag)p.userData.bag.visible=false;p.userData.act='football';
    try{p.children[0].material.color.setHex(k?TC[tm]:KC[tm])}catch(e){}p.userData.fb={tm,k,v:0,st:0};if(!k)p.userData.stay=1; /* (v37.3) حارس المرمى داخل مرماه عن قصد — الفحص لا يحسبه */p.visible=false;FBK.push(p)}
  const FAN=['man','woman','kid','kid'].map((k,i)=>{const p=person(k,i+7);if(p.userData.bag)p.userData.bag.visible=false;p.position.set(FB[0]+FW+.9,0,FB[1]-1.8+i*1.2);p.rotation.y=-Math.PI/2;p.visible=false;return p});
  const ball=new T.Mesh(new T.SphereGeometry(.15,14,10),new T.MeshStandardMaterial({color:0xffffff,roughness:.5}));[[0,.15,0],[0,-.15,0],[.15,0,0],[-.15,0,0],[0,0,.15],[0,0,-.15]].forEach(q=>{const d=new T.Mesh(new T.SphereGeometry(.05,6,4),M(0x222222));d.position.set(...q);ball.add(d)});
  ball.position.set(FB[0],.15,FB[1]);ball.userData.act='football';g.add(ball);
  // لوحة النتيجة خلف المرمى
  const sbc=document.createElement('canvas');sbc.width=256;sbc.height=96;const sbx=sbc.getContext('2d'),sbt=new T.CanvasTexture(sbc);
  const SB=new T.Group();SB.position.set(FB[0],0,FB[1]-FL-1.1);g.add(SB);[-1,1].forEach(k=>{const p=new T.Mesh(new T.CylinderGeometry(.05,.05,1.9,6),M(0x555555));p.position.set(k*.9,.95,0);SB.add(p)});
  const sbm=new T.Mesh(new T.PlaneGeometry(2,.75),new T.MeshBasicMaterial({map:sbt}));sbm.position.y=1.75;SB.add(sbm);SB.visible=false;
  const FG={sc:[0,0],own:-1,last:0,st:'kick',tt:1.2,b:[0,0,.15],v:[0,0,0],dec:1,save:0,fall:-1,n:3,hold:0};
  function sbDraw(){sbx.fillStyle='#1d2430';sbx.fillRect(0,0,256,96);sbx.strokeStyle='#ffc53a';sbx.lineWidth=5;sbx.strokeRect(3,3,250,90);sbx.font='900 52px system-ui';sbx.textAlign='center';sbx.textBaseline='middle';
    sbx.fillStyle='#ff6b6b';sbx.fillText(String(FG.sc[0]),70,52);sbx.fillStyle='#fff';sbx.fillText('-',128,50);sbx.fillStyle='#6fa8ff';sbx.fillText(String(FG.sc[1]),186,52);
    sbx.fillStyle='#d63b3b';sbx.fillRect(14,14,20,20);sbx.fillStyle='#2f6fd0';sbx.fillRect(222,14,20,20);sbt.needsUpdate=true}sbDraw();
  const whistle=n=>{try{if(sndOn()&&typeof tone=='function')for(let i=0;i<n;i++)tone(2300,.16,'square',.025,i*.22)}catch(e){}};
  // 🔥 الجارة عند التنّور
  const baker=person('woman',6);baker.position.set(11.1,0,25.5);baker.rotation.y=-Math.PI*.7;baker.userData.act='tannour';
  let lastCycle=-1;
  function football(t,dt){const n=footHol()?5:3,F=FORM[n];if(FG.n!==n){FG.n=n;FG.own=-1;FG.st='kick';FG.tt=1}
    const act=FBK.filter(p=>p.userData.fb.k<n),L=p=>[p.position.x-FB[0],p.position.z-FB[1]],gz=tm=>tm?-FL:FL,dz=tm=>tm?-1:1,B=FG.b,V=FG.v;
    FBK.forEach(p=>{const on=p.userData.fb.k<n;if(on&&!p.visible){const u=p.userData.fb,f=F[u.k],s=u.tm?-1:1;p.position.set(FB[0]+f[0]*s,0,FB[1]+f[1]*s);p.rotation.set(0,u.tm?Math.PI:0,0)}p.visible=on});
    const mv=(p,x,z,sp)=>{x=Math.max(-FW+.15,Math.min(FW-.15,x));z=Math.max(-FL-.1,Math.min(FL+.1,z));return glide(p,p.userData.fb,FB[0]+x,FB[1]+z,sp,dt,t)};
    const kick=(tx,tz,spd,lift)=>{const dx=tx-B[0],dz2=tz-B[1],d=Math.hypot(dx,dz2)||1;V[0]=dx/d*spd;V[1]=dz2/d*spd;V[2]=lift;FG.own=-1;FG.cool=.35};
    const near=(tm,x,z,ex)=>{let bi=null,bd=1e9;act.forEach(p=>{const u=p.userData.fb;if(u.tm!==tm||p===ex||u.k===0&&tm!==null&&ex!=='gk')return;const [px,pz]=L(p),d=Math.hypot(px-x,pz-z);if(d<bd){bd=d;bi=p}});return [bi,bd]};
    if(FG.fall>=0){const P=FBK[FG.fall];P.rotation.z=1.45;P.position.y=.18;act.forEach(p=>{if(p!==P){const [px,pz]=L(p);mv(p,px*.98,pz*.98,.6)}});return}
    // الهدف: احتفال ثم ضربة بداية
    if(FG.st==='goal'){FG.tt-=dt;act.forEach(p=>{const u=p.userData.fb,[px,pz]=L(p);if(u.tm===FG.last&&u.k){mv(p,px+(B[0]-px)*.02,pz+(B[1]-pz)*.02,1.2);p.position.y=Math.abs(Math.sin(t*7+u.k))*.35}else{const f=F[u.k],s=u.tm?-1:1;mv(p,f[0]*s,f[1]*s,1.3)}});
      ball.position.set(FB[0]+B[0],.15,FB[1]+B[1]);if(FG.tt<=0){FG.st='kick';FG.tt=1.4;B[0]=0;B[1]=0;B[2]=.15;V[0]=V[1]=V[2]=0}return}
    if(FG.st==='kick'){FG.tt-=dt;const kt=1-FG.last;act.forEach(p=>{const u=p.userData.fb,f=F[u.k],s=u.tm?-1:1;mv(p,u.tm===kt&&u.k===n-1?0:f[0]*s,u.tm===kt&&u.k===n-1?-.35*dz(kt):Math.min(-.6,f[1])*s,1.4)});
      ball.position.set(FB[0],.15,FB[1]);if(FG.tt<=0){whistle(1);FG.st='play';FG.own=FBK.indexOf(act.find(p=>p.userData.fb.tm===kt&&p.userData.fb.k===n-1));FG.dec=.5}return}
    // الكرة: مع لاعب أو حرّة (تتدحرج وتتباطأ، وترتفع وتسقط)
    if(FG.cool>0)FG.cool-=dt;
    if(FG.own>=0){const P=FBK[FG.own],u=P.userData.fb,[px,pz]=L(P),a=P.rotation.y;B[0]=px+Math.sin(a)*.34;B[1]=pz+Math.cos(a)*.34;B[2]=.15;V[0]=V[1]=V[2]=0;FG.last=u.tm;
      if(FG.hold>0){FG.hold-=dt;if(FG.hold<=0){const [mt]=near(u.tm,0,dz(u.tm)*-1,P);if(mt){const [mx,mz]=L(mt);kick(mx,mz,Math.hypot(mx-B[0],mz-B[1])*1.5+2,1.6)}}}
      else{FG.dec-=dt;const G2=gz(u.tm),dG=Math.abs(G2-pz);
        if(u.k===0){FG.dec=Math.min(FG.dec,.4)}
        if(FG.dec<=0){const [op,od]=near(1-u.tm,px,pz);
          if(u.k&&dG<2.9&&od>.7&&Math.random()<.45){const ax=(Math.random()-.5)*3;FG.save=Math.random()<.68;kick(ax,G2+dz(u.tm)*.6,7+Math.random()*1.5,.6+Math.random()*1.8)}
          else if(od<1.2||Math.random()<.5||u.k===0){let best=null,bs=-1e9;act.forEach(m=>{const mu=m.userData.fb;if(mu.tm!==u.tm||m===P||mu.k===0)return;const [mx,mz]=L(m),[,mo]=near(1-u.tm,mx,mz),sc2=mz*dz(u.tm)+Math.min(mo,2)*1.2-Math.hypot(mx-px,mz-pz)*.15;if(sc2>bs){bs=sc2;best=m}});
            if(best){const [mx,mz]=L(best),ld=Math.hypot(mx-B[0],mz-B[1]);kick(mx+Math.sin(best.rotation.y)*.4,mz+Math.cos(best.rotation.y)*.4,ld*1.55+1.8,ld>3?2.4:.25)}}
          FG.dec=.7+Math.random()*1.2}
        if(FG.own>=0)mv(P,Math.max(-2.4,Math.min(2.4,px*.5+Math.sin(t*.8+u.k)*1.3)),G2-dz(u.tm)*.9,2.05)}}
    else{B[0]+=V[0]*dt;B[1]+=V[1]*dt;V[2]-=9.8*dt;B[2]+=V[2]*dt;if(B[2]<.15){B[2]=.15;V[2]=Math.abs(V[2])>1.2?-V[2]*.45:0}const fr=Math.max(0,1-(B[2]>.2?.2:1.3)*dt);V[0]*=fr;V[1]*=fr;
      ball.rotation.x+=V[1]*dt*5;ball.rotation.z-=V[0]*dt*5;
      if(Math.abs(B[1])>FL){const side=B[1]>0?1:0;if(Math.abs(B[0])<.95&&B[2]<1.05){FG.sc[1-side]++;FG.last=1-side;sbDraw();whistle(2);FG.st='goal';FG.tt=3.2;
          const sc=act.find(p=>p.userData.fb.tm===FG.last&&p.userData.fb.k===n-1);if(sc)say(sc,'⚽ هدف!',2.4,1.8);FAN.forEach((p,i)=>{if(p.visible&&i<2)say(p,'👏👏',2,2.2)});B[1]=Math.sign(B[1])*(FL+.3);V[0]=V[1]=V[2]=0;return}
        const gk=act.find(p=>p.userData.fb.tm===(B[1]>0?1:0)&&p.userData.fb.k===0);B[1]=Math.sign(B[1])*(FL-.5);B[0]=0;V[0]=V[1]=V[2]=0;if(gk){FG.own=FBK.indexOf(gk);FG.hold=.9}}
      else if(Math.abs(B[0])>FW){B[0]=Math.sign(B[0])*(FW-.1);V[0]=V[1]=V[2]=0;const [tk]=near(1-FG.last,B[0],B[1]);if(tk){FG.own=FBK.indexOf(tk);FG.hold=.8;tk.position.x=FB[0]+B[0];tk.position.z=FB[1]+B[1]}}}
    ball.position.set(FB[0]+B[0],B[2],FB[1]+B[1]);
    // اللاعبون: الأقرب من كل فريق يلاحق الكرة، والحارس يتحرّك على خطّه ويصدّ، والباقون يأخذون مواقعهم مع حركة اللعب
    const free=FG.own<0,ow=FG.own>=0?FBK[FG.own]:null,owT=ow?ow.userData.fb.tm:-1,chs=[0,1].map(tm=>near(tm,B[0]+V[0]*.25,B[1]+V[1]*.25)[0]);
    act.forEach(p=>{const u=p.userData.fb,[px,pz]=L(p),s=u.tm?-1:1;if(p===ow)return;
      if(u.k===0){const gl=-gz(u.tm)+dz(u.tm)*.35,tx=Math.max(-.85,Math.min(.85,B[0]*.45));mv(p,tx,gl,1.9);
        if(free&&FG.cool<=0&&Math.hypot(px-B[0],pz-B[1])<.75&&B[2]<1.2&&(Math.abs(B[1]+gz(u.tm))<1.6)&&(FG.save||Math.hypot(V[0],V[1])<4)){FG.own=FBK.indexOf(p);FG.hold=1;FG.save=0;say(p,'🧤',1.2,1.8)}return}
      if(p===chs[u.tm]&&(free||owT!==u.tm)){mv(p,B[0],B[1],2.15);const d=Math.hypot(px-B[0],pz-B[1]);
        if(free&&FG.cool<=0&&d<.4&&B[2]<.6){FG.own=FBK.indexOf(p);FG.dec=.4+Math.random()*.6}
        else if(ow&&d<.45&&Math.random()<dt*2){FG.own=FBK.indexOf(p);FG.dec=.6;FG.cool=.4}return}
      const f=F[u.k],atk=owT===u.tm?.9:owT>=0?-.5:0;mv(p,f[0]*s+B[0]*.25,Math.max(-FL+.6,Math.min(FL-.6,f[1]*s+B[1]*.55+atk*s)),1.5)})}
  life_fb={fall(){const c=FBK.filter(p=>p.visible&&p.userData.fb.k);if(!c.length)return;const P=c[Math.floor(Math.random()*c.length)];FG.fall=FBK.indexOf(P);FG.own=-1},
    up(){if(FG.fall<0)return;const P=FBK[FG.fall];P.rotation.z=0;P.position.y=0;FG.fall=-1;say(P,'شكرًا 🤍',2,1.8)}};
  function update(t,dt,o){const h=hourNow(),day=!night;
    // (v31.5) 🚦 حسّاس الإشارة: كم ينتظر على رصيفَي الممرّين، وكم على الممرّ نفسه
    {let sw=0,sz=0;const cnt=(x,z,wt)=>{if(Math.abs(Math.abs(z)-4.6)>1.3)return;const ax=Math.abs(x);if(ax>=3.4)return;if(wt)sw++;else if(ax<2.16)sz++};
      walkers.forEach(w=>{if(w.P.visible)cnt(w.P.position.x,w.P.position.z,w.sigW||w.pause>0)});
      peds.forEach(P=>{const u=P.userData.u;if(P.visible&&u&&!u.off)cnt(P.position.x,P.position.z,u.look>0)});
      if(o.kid&&o.kidOn){cnt(o.kid.x,o.kid.z,0);/* (v43.7) الشيخ: «الطفل يعلق بعمود الإشارة ويطوّل» — كان ينتظر الضوء الأخضر للمشاة حتى ١٣ ثانية. الطفل المنتظر يُحسب كزحام: ينتهي أخضر السيارات بعد ٣ ثوانٍ */if(o.kidWait&&Math.abs(Math.abs(o.kid.z)-4.6)<1.3&&Math.abs(o.kid.x)<3.4)sw+=4}
      try{sigTick(dt,sw,sz,jumuaNow()==='go')}catch(e){}}
    // الساحة والحارس
    Object.values(sellers).forEach((P,i)=>{P.visible=day&&!o.sleep;P.rotation.y=-Math.PI/2+Math.sin(t*.3+i*2)*.12;P.userData.hyT=Math.sin(t*.45+i*2)*.6;P.position.y=Math.abs(Math.sin(t*.9+i))*.02});
    // (v14.3) طلب الشيخ: الطلاب في ساحة المدرسة فقط وقت الدوام (٨ صباحًا – ١٢:٤٥ ظهرًا) من الأحد إلى الخميس؛ الجمعة والسبت المدرسة فارغة
    const sd=schoolDay(),dawam=day&&sd&&h>=7.75&&h<12.75,road=day&&sd&&h>=7.4&&h<13.2; // (v42.0) طلاب المدرسة والباص فقط في أيام الدوام (لا عطل وطنية ولا صيفية)
    // (v16.1) الطلاب لا يختفون فجأة: كل طالب يدخل من بوابة الساحة صباحًا (واحدًا بعد واحد) ويخرج منها قبل الانصراف
    yard.forEach((p,i)=>{const u=p.userData,inW=dawam&&h>=7.75+i*.03&&h<12.25+i*.05,GT=[-4.7,-17.6];
      if(!u.ini){u.ini=1;if(!inW)p.visible=false;else setOp(p,1);u.fi=inW?1:0}
      if(inW&&!p.visible){p.position.set(GT[0],0,GT[1]);u.lp=null;[u.tx,u.tz]=yPt(GT[0],GT[1],1.5);u.w=0;u.lv=0;u.fi=0;u.v=0;setOp(p,.02)}
      if(!p.visible)return;if(u.fi<1){u.fi=Math.min(1,u.fi+dt*1.1);setOp(p,u.fi)}
      if(!inW){if(!u.lp){u.lp=wRoute([[p.position.x,p.position.z],GT]).slice(1);if(!u.lp.length)u.lp=[GT]} /* (v37.3) الخروج للبوابة بطريق حول الزحليقة */
        if(!(u.lv>0)&&u.lp.length>1){if(glide(p,u,u.lp[0][0],u.lp[0][1],1.25,dt,t))u.lp.shift();return}
        if(u.lv>0||glide(p,u,GT[0],GT[1],1.25,dt,t)){u.lv=(u.lv||0)+dt*1.1;setOp(p,1-u.lv);if(u.lv>=1){p.visible=false;u.lv=0;u.fi=0;u.lp=null}}return}
      {const ox=p.position.x,oz=p.position.z;if(WALK&&!WALK.old&&wBad(ox,oz)){const q=wSnap([ox,oz]);p.position.x=q[0];p.position.z=q[1];if(!(u.w>0))[u.tx,u.tz]=yPt(q[0],q[1],2.6)}} /* (v37.4) طالب وُجد على مربع مسدود (ظهر هناك قبل بناء الخريطة) ⇒ أقرب مربع فارغ */
      if(u.w>0){u.w-=dt;if(u.j>0){u.j-=dt;p.position.y=Math.abs(Math.sin(u.j*9))*.25}else p.position.y*=.8;
        if(u.w<=0){[u.tx,u.tz]=yPt(p.position.x,p.position.z,2.6);if(Math.random()<.3)u.j=1}}
      else{const ox=p.position.x,oz=p.position.z;if(glide(p,u,u.tx,u.tz,1.25,dt,t))u.w=1+Math.random()*3;
        else if(wBad(p.position.x,p.position.z)&&!wBad(ox,oz)){p.position.x=ox;p.position.z=oz;u.w=.3+Math.random()*.5}}});
    guard.visible=night;if(night){const z=-17+Math.sin(t*.15)*1.4;turn(guard,Math.cos(t*.15)>0?0:Math.PI,dt,3,2);guard.position.z=z;guard.position.y=Math.abs(Math.sin(t*3))*.03}
    // الباص والسيارات: صباحًا يجلبون الطلاب، وظهرًا يأخذونهم
    // (v13.5) يأتون من بعيد (z=150) ويذهبون بعيدًا (z=-150)؛ إذا انتهى الوقت أثناء الطريق يكملون حتى الأفق، ولا يظهرون فجأة في منتصف الطريق
    // (v14.1) طلب الشيخ: الباص يجلب الطلاب الساعة ٨ صباحًا، ويأخذهم الساعة ١٢ ظهرًا
    const fri=!schoolDay(),phase=fri?'':day&&h>=7.75&&h<8.5?'arrive':day&&h>=12&&h<12.75?'leave':'',rush=day&&rushNow();const P=110,away=c=>{if(c.v.visible){c.v.position.z-=12*dt;if(c.v.position.z<-580)c.v.visible=false}};
    cars.forEach(c=>{const cyc=Math.floor(((t/3)+c.off)/P);if(!phase){c.skip=cyc;away(c);return}if(c.skip===cyc){away(c);return}
      const ct=((t/3)+c.off)%P,sp=12,t1=(560-c.stop)/sp,t2=t1+5,t3=t2+(c.stop+560)/sp;
      c.v.position.x=-1;if(ct<t1){c.v.visible=true;c.v.position.z=560-ct*sp}else if(ct<t2){c.v.position.z=c.stop;
        const k=cyc+':'+c.stop;if(c.done!==k){c.done=k;dropKids(c.stop,phase==='leave')}}
      else if(ct<t3){c.v.position.z=c.stop-(ct-t2)*sp}else c.v.visible=false});
    // السيارات العادية: تقف خلف السيارة التي أمامها (ومنها الباص)، وتقف للطفل إذا عبر أمامها
    const K=o.kid,KCV={visible:true,userData:{lane:o.kcar&&o.kcar.ln!=null?o.kcar.ln:1}};traffic.forEach(c=>{let block=false;
      if(K&&Math.abs(K.x-c.dir)<1&&o.kidOn){const ah=(K.z-c.z)*c.dir;if(ah>0&&ah<3.2)block=true}
      // (v13.9) تقف للمشاة على ممرّ العبور أو الواقفين عند حافته (ومنهم الطفل إذا وقف ينظر يمينًا ويسارًا)
      const yz=(x,z,wait)=>{if(Math.abs(Math.abs(z)-4.8)>.8)return;if(wait&&!pedGo())return; // (v19.2) لا تقف السيارة في الضوء الأخضر لمن ينتظر على الرصيف
        if(!wait&&Math.abs(x-c.dir)>1.3)return;const ah=(z-c.z)*c.dir;if(wait?ah>1.5&&ah<7:ah>-.2&&ah<4)block=true};
      walkers.forEach(w=>{if(w.cross&&w.P.visible&&(Math.abs(w.P.position.x)<2.2||w.pause>0))yz(w.P.position.x,w.P.position.z,w.pause>0)});
      peds.forEach(P=>{const u=P.userData.u;if(P.visible&&(Math.abs(P.position.x)<2.2||u.look>0))yz(P.position.x,P.position.z,u.look>0)});
      if(K&&o.kidWait)yz(K.x,K.z,true);
      traffic.concat(c.dir<0?cars.filter(s=>s.v.visible).map(s=>({dir:-1,z:s.v.position.z,v:s.v})):[]).concat(o.kcar&&o.kcar.on?[{dir:o.kcar.dir,z:o.kcar.zr?(c.dir>0?o.kcar.zr[0]:o.kcar.zr[1]):o.kcar.z,v:KCV,x:o.kcar.x}]:[]).forEach(d=>{if(d!==c&&(d.dir===c.dir||d.x)&&d.v.visible&&(d.x||(d.v.userData.lane|0)===(c.v.userData.lane|0))){const gp=(d.z-c.z)*c.dir;if(gp>0&&gp<(c.cb?3:1.4)+(d.cb?3:d.v===cars[0].v?2.3:1.4)+.8)block=true}});
      // (v14.7) 🚌 باص المدينة يقف عند الموقف ٧ ثوانٍ (من ٦ صباحًا إلى ١١ ليلًا): ينزل ركّاب ويصعد المنتظرون
      if(c.cb){const sc=c.st.z-2.1*c.dir;if(c.hold>0||c.hold>-8&&walkers.some(w=>w.bus===c&&g.children.includes(w.P))){c.hold-=dt;block=true}else if(!c.done&&!block&&c.v.visible&&h>=6&&h<23&&!o.sleep){const ah=(sc-c.z)*c.dir;if(ah>=0&&ah<=c.sp*dt*1.6+.05){c.z=sc;c.hold=6;c.done=1;block=true;busArrive(c)}}}
      if(c.dir<0&&phase&&c.z>=Z1&&cars.some(s=>s.v.visible&&s.v.position.z>530))block=true; // لا تدخل سيارة فوق الباص لحظة ظهوره
      {const L=sig();if(L!=='g'&&!o.sleep)[-4.6,4.6].forEach(zc=>{const stop=zc-c.dir*1.35,front=c.z+c.dir*(c.cb?3:1.4),ah=(stop-front)*c.dir;if(ah>-.05&&ah<(L==='y'?2.2:3.2)&&!(L==='y'&&ah<.6))block=true})}
      c.mv=!block;if(!block)c.z+=c.dir*c.sp*(rush?.45:1)*dt;
      if(c.dir>0&&c.z>Z1||c.dir<0&&c.z<Z0){c.z=c.dir>0?Z0:Z1;c.done=0;c.on=trLive(c,rush,trDen());c.v.visible=c.on}c.v.position.z=c.z});
    // (v14.5) الوالدان والجارة بالنهار، والأطفال يلعبون الكرة العصر
    [father,mother].forEach(P=>{P.visible=day&&!o.sleep;const tg=P.userData.tg;if(tg){tg[0].visible=!o.v;tg[1].visible=!!o.v}});if(PALZ!==father.userData.pz){father.userData.pz=PALZ;father.position.set(PALZ?-3.08:-3.15,0,PALZ?3.55:-.35);mother.position.set(PALZ?-3.08:-3.15,0,PALZ?5.65:2.35)} // (v25.4) مع القصر: الوالدان عند البوابة لا في السور (v33.1: في فتحة البوابة نفسها، لا داخل أرض القصر — الشيخ ظنّهم «ناس داخل القصر»)
    // (v37.3) الواقفون في دار الأيتام و«حيّ الخير» (ومسار الطفل الذي يلعب) كانوا فوق أثاث الساحة ⇒ أقرب مربع فارغ مرة واحدة بعد بناء الخريطة
    if(WALK&&!WALK.old&&stG!==WALK.g){stG=WALK.g;YTQ.concat(SDQ.map(q=>q.P).filter(P=>P.userData.head),yard.filter(P=>P.visible)).forEach(P=>{const q=wSnap([P.position.x,P.position.z]);P.position.x=q[0];P.position.z=q[1]});
      // (v37.9) الوالدان عند باب البيت كانا على مربع مسدود (مدينة الطفل بلا قصر) → يخطوان نحو الرصيف إلى أول مربع فارغ
      [father,mother].forEach(P=>{if(!wBad(P.position.x,P.position.z))return;const q=wSnapTo([P.position.x,P.position.z],[P.position.x+3,P.position.z]);P.position.x=q[0];P.position.z=q[1]});
      if(!SWW.r){SWW.r=SWW.slice()}const W0=[];SWW.r.map(q=>wSnap(q)).forEach(q=>{if(!W0.length||wSegOK(W0[W0.length-1][0],W0[W0.length-1][1],q[0],q[1]))W0.push(q)});while(W0.length>2&&!wSegOK(W0[W0.length-1][0],W0[W0.length-1][1],W0[0][0],W0[0][1]))W0.pop();SWW.length=0;SWW.push(...W0);SWK.userData.wk=0;SWK.position.x=W0[0][0];SWK.position.z=W0[0][1]; /* نقاط لعبه التي لا يوصلها خطّ مستقيم بلا أعمدة الأرجوحة تُترك */}
    {const yv=day&&!o.sleep&&(o.yt|0)>0;YTQ.forEach((P,i)=>{P.visible=yv;if(yv&&i<3)P.position.y=Math.abs(Math.sin(t*3+i*2))*.06})}
    {const sc=String(o.sd||'0000'),dy=day&&!o.sleep;for(const q of SDQ)q.P.visible=dy&&sc[SDL.indexOf(q.k)]==='3';
      for(let i=0;i<2;i++)if(SWS[i].visible)SWS[i].rotation.x=Math.sin(t*2.1+i*1.3)*.5;
      if(SWK.visible){const w=SWW[SWK.userData.wk],dx=w[0]-SWK.position.x,dz=w[1]-SWK.position.z,d=Math.hypot(dx,dz);if(d<.15)SWK.userData.wk=(SWK.userData.wk+1)%SWW.length;
        else{const v=Math.min(d,.7*dt);SWK.position.x+=dx/d*v;SWK.position.z+=dz/d*v;SWK.rotation.y=Math.atan2(dx,dz)}}}if(o.pal)pgFit();palG.forEach((P,i)=>{P.visible=!!o.pal&&(i<2||night);if(!P.visible)return;const q=P.userData.pw,u=P.userData;
      if(q.w.length<2){turn(P,Math.PI/2,dt,2);u.hyT=Math.sin(t*.35+i*2)*.6;return} // حارس واقف: يواجه الشارع ويلتفت برأسه
      if(q.p>0){q.p-=dt;u.hyT=Math.sin(t*.6+i)*.7;return}
      const tg=q.w[q.k],ox=P.position.x,oz=P.position.z;if(glide(P,u,tg[0],tg[1],.45,dt,t)){q.k=(q.k+1)%q.w.length;q.p=2+Math.random()*2.5}
        else if(WALK&&wBad(P.position.x,P.position.z)&&!wBad(ox,oz)){P.position.x=ox;P.position.z=oz;q.k=(q.k+1)%q.w.length;q.p=1+Math.random()} /* (v35.9) حارس الليل: إن كانت خطوته على مربع مسدود (عمود البوابة) يرجع ويستدير */});mother.userData.bags.forEach(b=>b.visible=!o.bagsDone);baker.visible=day&&!o.sleep;
    if(baker.visible)baker.rotation.x=Math.max(0,Math.sin(t*.9))*.25;
    {const play=day&&!o.sleep&&footNow();ball.visible=play;SB.visible=play;if(!play)FBK.forEach(p=>p.visible=false);FAN.forEach(p=>p.visible=play&&footHol());if(play)football(t,dt);}
    // (v14.7) 🚌 ناس يأتون إلى الموقف وينتظرون الباص (حتى ٤ في كل موقف)
    stops.forEach(st=>{st.t-=dt;if(st.t>0)return;st.t=6+Math.random()*8;if(h<6||h>=21.6||o.sleep||st.q.length>=4)return;
      const p=ppl();if(p.userData.bag)p.userData.bag.visible=false;const from=st.z+(Math.random()<.5?-1:1)*(18+Math.random()*12),i=st.q.length;
      walk(p,[[st.sx,from],[st.sx,st.z+(i-1.5)*.62],[st.qx,st.z+(i-1.5)*.62]],1.2+Math.random()*.3,'wait');st.q.push(walkers[walkers.length-1])});
    // الجيران على الأرصفة
    // (v15.1) الجيران: كل واحد في رحلة من مكان إلى مكان، يمشي بانسيابية (يبدأ ببطء ويقف بلطف، يلتفت تدريجيًا، يقطع الزوايا)
    peds.forEach((P,i)=>{const u=P.userData.u,on=u.shep?day&&!o.sleep:(day||i<2)&&!o.sleep;if(P.userData.umb)P.userData.umb.visible=!!o.rain;
      if(!on){if(P.visible&&(u.off=(u.off||0)+dt*1.2)<1){setOp(P,1-u.off);P.position.x+=Math.sin(P.rotation.y)*dt*.4*(1-u.off);P.position.z+=Math.cos(P.rotation.y)*dt*.4*(1-u.off);return}
        P.visible=false;u.off=0;if(u.bub)endGreet(i);u.hold=0;if(!u.shep&&u.trip>=0){u.trip=-1;u.gap=1+Math.random()*3}return}
      if(u.off){u.off=0;setOp(P,1)}
      if(!u.shep&&u.trip<0){P.visible=false;u.gap-=dt;if(u.gap<=0)newTrip(i,o);return}
      if(u.gr<1){u.gr=Math.min(1,u.gr+dt*.9);setOp(P,u.gr)}else if(!P.visible)setOp(P,1);
      if(u.hold>0){u.hold-=dt;u.v=0;if(K)turn(P,Math.atan2(K.x-P.position.x,K.z-P.position.z),dt,5);P.position.y=0;return}
      if(u.greet>0){u.greet-=dt;u.v=Math.max(0,u.v-dt*2);P.position.y=Math.abs(Math.sin(t*2))*.04;if(u.greet<=0)endGreet(i);if(u.v<=0)return}
      if(u.look>0){u.look-=dt;if(u.look<=0&&nearZeb(P.position.x,P.position.z)&&!pedGo())u.look=.25;u.v=Math.max(0,u.v-dt*3);const q=u.pts[0];if(q)turn(P,Math.atan2(q[0]-P.position.x,q[1]-P.position.z),dt,4);u.lph=(u.lph||0)+dt*2.3;P.userData.hyT=Math.sin(u.lph)*1;P.position.y=0;return}
      if(u.shep&&!u.pts.length){u.w-=dt;P.position.y=0;if(u.w<=0){u.pts=wRoute([[P.position.x,P.position.z],[FLK[0]+(Math.random()-.5)*7,FLK[1]+(Math.random()-.5)*7]]).slice(1);u.w=2+Math.random()*4}return}
      if(!u.pts.length){ // وصل: يدخل الباب ويغيب، أو يبتعد في آخر الشارع
        u.fade+=dt*.9;const dr=dt*.45*(1-u.fade);P.position.x+=Math.sin(P.rotation.y)*dr;P.position.z+=Math.cos(P.rotation.y)*dr;setOp(P,1-u.fade);P.position.y=0;if(u.fade>=1){P.visible=false;if(u.bub)endGreet(i);u.trip=-1;u.gap=2+Math.random()*6}return}
      const q=u.pts[0],dx=q[0]-P.position.x,dz=q[1]-P.position.z,d=Math.hypot(dx,dz),last=u.pts.length===1;
      const want=u.sp*(last&&u.out?Math.min(1,.35+d/1.6):1);u.v+=(want-u.v)*Math.min(1,dt*1.8);const st=u.v*dt*(d>1e-4?spF(P.position.x,dx/d,dz/d):1);
      u.stk=d<.7?(u.stk||0)+dt:0;
      if(d<=Math.max(st,last||q[2]?(u.stk>1.5?.32:0):d<=.45&&(!WALK||wSegOK(P.position.x,P.position.z,u.pts[1][0],u.pts[1][1]))?.45:0)){u.stk=0;if(last||q[2]){P.position.x=q[0];P.position.z=q[1]}u.pts.shift();if(q[2])u.look=q[2]}
      else{const df=turn(P,Math.atan2(dx,dz),dt),k=tf(df);P.position.x+=dx/d*st*k;P.position.z+=dz/d*st*k;if(df>.5)u.v*=1-Math.min(1,dt*2)}
      if(!u.shep&&!last&&!q[2]&&Math.random()<dt*.012)u.look=.9+Math.random()*.8; // أحيانًا يقف لحظة ويتلفّت
      P.position.y=Math.abs(Math.sin(t*6.5+i))*.035*Math.min(1,u.v)});
    gT-=dt;if(gT<=0){gT=240+Math.random()*120;if(!quiet&&!peds.some(P=>P.userData.u.greet>0||P.userData.u.hold>0)){const c=peds.filter(P=>{const u=P.userData.u;return P.visible&&u.gr>=1&&!u.fade&&u.pts.length>(u.shep?-1:1)&&Math.hypot(P.position.x,P.position.z)<30});
      if(c.length){const P=c[Math.floor(Math.random()*c.length)],u=P.userData.u;u.greet=16;u.bub=say(P,'السلام عليكم'+yaN()+' 👋',1e9,u.h)}}}
    bubs.slice().forEach(b=>{b.k-=dt;b.s.position.set(b.o.position.x,b.o.position.y+b.h,b.o.position.z);if(b.k<=0)unsay(b)});
    // المصلّون وقت الصلاة (إذا بُني الجامع)
    const jum=day&&jumuaNow();
    if(jum&&o.mosque){prT-=dt;if(prT<=0&&walkers.filter(w=>w.wor).length<36){prT=.6+Math.random()*.7;worshipper(1,jum==='go')}}
    else if(o.prayer&&o.mosque){prT-=dt;if(prT<=0&&prN<14){prT=2.2+Math.random()*2;worshipper()}}else{prN=0}
    // حركة المشاة
    // (v13.9) 🚸 طلاب يعبرون من ممرّ المشاة بالنهار: يقفون عند الرصيف، ينظرون يمينًا ويسارًا، ثم يعبرون والسيارات تقف لهم
    if(road&&!o.sleep){crT-=dt;if(crT<=0){crT=(phase?8:16)+Math.random()*8;crossers(CROSS[crI++%CROSS.length])}}
    parkTick(t,dt,o,h);
    walkers=walkers.filter(w=>{const P=w.P;if(w.grow!=null&&w.grow<1){w.grow=Math.min(1,w.grow+dt*1.1);P.scale.setScalar(P.userData.bs);setOp(P,Math.max(.02,w.grow))}
      if(!w.pts.length){if(w.end==='enter'||w.end==='gone'){w.k+=dt*1.1;const dr=dt*.5*(1-w.k);P.position.x+=Math.sin(P.rotation.y)*dr;P.position.z+=Math.cos(P.rotation.y)*dr;setOp(P,1-w.k);if(w.k>1){g.remove(P);P.traverse(x=>{x.geometry&&x.geometry.dispose();x.material&&x.material.dispose()});return false}}return true}
      if(w.pause>0||w.sigW){w.pause-=dt;if(w.pause<=0){w.sigW=nearZeb(P.position.x,P.position.z)&&!pedGo();if(w.sigW)w.pause=.25}const [nx,nz]=w.pts[0];turn(P,Math.atan2(nx-P.position.x,nz-P.position.z),dt,4);w.lph=(w.lph||0)+dt*2.3;P.userData.hyT=Math.sin(w.lph);P.position.y=0;return true}
      const [tx,tz,wt]=w.pts[0],dx=tx-P.position.x,dz=tz-P.position.z,d=Math.hypot(dx,dz);w.v=(w.v||0)+(w.sp-(w.v||0))*Math.min(1,dt*2.2);const sp=w.v*dt*(d>1e-4?spF(P.position.x,dx/d,dz/d):1),cut=w.pts.length>1&&!wt&&d<=.4&&(!WALK||wSegOK(P.position.x,P.position.z,w.pts[1][0],w.pts[1][1]))?.4:0 /* (v35.6) يقصّ الزاوية فقط إن كان الخطّ المختصر سالمًا على المربعات */;
      // (v16.7) لا يعلق أحد: إذا تزاحم اثنان على نفس النقطة (مثلًا باب الباص) ودفع كلٌّ منهما الآخر، تُعدّ النقطة وصولًا
      w.stk=d<.7?(w.stk||0)+dt:0;const tol=w.stk>1.5||(w.pts.length===1&&(w.end==='enter'||w.end==='gone'))?.32:0;
      if(d<=Math.max(sp,cut,tol)){w.stk=0;if(!cut){P.position.x=tx;P.position.z=tz}w.pts.shift();if(wt)w.pause=wt}else{const df=turn(P,Math.atan2(dx,dz),dt,7),k=tf(df);P.position.x+=dx/d*sp*k;P.position.z+=dz/d*sp*k;if(df>.5)w.v*=1-Math.min(1,dt*2)}
      P.position.y=Math.abs(Math.sin(t*6+P.id))*.05*Math.min(1,(w.v||0)/Math.max(.1,w.sp));return true});try{separate(o)}catch(e){}swing(dt)}
  // (v16.1) طلب الشيخ: الناس كانوا يدخلون في بعض. الآن لكل شخص مساحة: إذا اقترب اثنان يتنحّى كلٌّ منهما قليلًا (ويميل لليمين)
  // فيمرّان بجانب بعض كما في الواقع. الواقفون (الباعة، الأب والأم، الحارس…) لا يتحرّكون، والآخرون يلتفّون حولهم. والطفل كذلك
  function separate(o){const L=[],add=(P,mv,ox,oz,dst)=>L.push({P,mv,ox:ox||0,oz:oz||0,r:.27*(P.userData.bs||P.scale.x),x0:P.position.x,z0:P.position.z,dst});
    walkers.forEach(w=>{if(w.P.visible&&!(w.k>0)&&!(w.end==='enter'&&w.pts.length<=1))add(w.P,w.pause>0?.5:1,0,0,w.pts)});
    peds.forEach(P=>{const u=P.userData.u;if(P.visible&&!u.fade&&!u.off)add(P,u.hold>0||u.greet>0?0:1,0,0,u.pts||[])});
    yard.forEach(p=>{if(p.visible&&!(p.userData.lv>0))add(p,1)});FBK.forEach(p=>{if(p.visible&&!p.rotation.z)add(p,.6)});wand.forEach(P=>{if(P.visible)add(P,1,PKC[0],PKC[1])});
    [father,mother,elder,baker,guard,faller,sheikh,police,lostKid,lostMom].concat(Object.values(sellers),palG).forEach(P=>{if(P&&P.visible&&P.parent===g)add(P,0)});
    if(o.kid&&o.kidOn)L.push({K:o.kid,mv:0,ox:0,oz:0,r:.24});const n=L.length,X=i=>L[i].K?L[i].K.x:L[i].P.position.x+L[i].ox,Z=i=>L[i].K?L[i].K.z:L[i].P.position.z+L[i].oz;
    // (v45.6) الشيخ: «دائمًا أكو ناس تعلق بناس، ناس تعلق بعمود، والطفل يعلق بالناس» → مثل الألعاب: مَن علق في الزحمة ثانية كاملة
    // يصير «شبحًا» ثانيتين ونصف: يمرّ من بين الناس ولا يدفعه أحد (الجدران والأعمدة تبقى تحكم عليه بالمربعات). فلا تتكوّن عقدة أبدًا.
    const nowP=performance.now(),GH=q=>!!(q.P&&q.P.userData.gh>nowP);
    for(let i=0;i<n;i++){const a=L[i],ax=X(i),az=Z(i);for(let j=i+1;j<n;j++){const b=L[j];if(!a.mv&&!b.mv&&!a.K&&!b.K)continue;if(GH(a)||GH(b))continue;let dx=X(j)-ax,dz=Z(j)-az;const md=a.r+b.r+.08;
      if(Math.abs(dx)>md||Math.abs(dz)>md)continue;let d=Math.hypot(dx,dz);if(d>=md)continue;if(d<1e-3){dx=Math.random()-.5;dz=Math.random()-.5;d=Math.hypot(dx,dz)}
      const ux=dx/d,uz=dz/d,ov=(md-d),k=Math.min(1,ov),sx=(ux+uz*.45)*k,sz=(uz-ux*.45)*k,f=.35;
      // (v38.2) الشيخ: «الطفل يضرب الناس ويطشرهم… يدفع المرة على الرصيف» → الطفل لا يدفع أحدًا أبدًا: هو الذي يتنحّى ويمرّ بجانبهم بأدب
      // (ينزلق جانبًا على مربع فارغ فقط)، والناس يكملون طريقهم كأنه غير موجود في الدفع
      if(a.K||b.K){const Ob=a.K?b:a;if(Ob.P&&Ob.P===o.kidPal)continue;if(o.kidHold&&Ob.mv&&Ob.P){/* (v45.4) الشيخ (فيديو جمعة الظهر): «الطفل علق وما قدر يطلع» — زحمة المصلّين الخارجين كانت تدفعه كل إطار فلا يصل إلى الرجل الساقط أبدًا. قرب هدفه أو وهو عالق أو مشغول بعمل: الناس هم يفسحون له بهدوء (يتنحّون جانبًا) ولا يُدفع هو */const P=Ob.P,sg2=a.K?1:-1,q=Math.min(.08,ov),hx=Math.sin(P.rotation.y),hz=Math.cos(P.rotation.y),rx=Math.cos(P.rotation.y),rz=-Math.sin(P.rotation.y);let ex=sg2*ux,ez=sg2*uz;{/* (v45.6) لا يُرجَع الماشي إلى الخلف (كان يعلق أمام الطفل الواقف): يتنحّى جانبًا فقط */const dp=ex*hx+ez*hz;if(dp<0){ex-=dp*hx;ez-=dp*hz}if(Math.hypot(ex,ez)<.35){const sd=(ex*rx+ez*rz)<0?-1:1;ex=rx*sd;ez=rz*sd}}const wx=P.position.x+ex*q+rx*q*.3,wz=P.position.z+ez*q+rz*q*.3;if(!WALK||!wBad(wx+Ob.ox,wz+Ob.oz)){P.position.x=wx;P.position.z=wz}else{const vx=P.position.x+sg2*ux*q,vz=P.position.z+sg2*uz*q;if(!WALK||!wBad(vx+Ob.ox,vz+Ob.oz)){P.position.x=vx;P.position.z=vz}}continue} /* (v42.8) مَن يسنده الطفل (الرجل الساقط/الجدّ) يمشي بجانبه: لا يدفعه نحو العمود */if(!Ob.mv&&(o.kidSt>.6||o.kidHold))continue; /* (v38.4) واقف يسدّ طريق الطفل ولم يتقدّم ⇒ يمرّ بجانبه ولا يعلق */const Kk=a.K||b.K,sg=a.K?-1:1;
        /* (v42.4) الشيخ: «يصطدم بشخص وجهًا لوجه ويظل يرجع لورا وما يتخلّص» → الطفل لا يُدفَع إلى الخلف أبدًا وهو يمشي:
           يُحذف من الدفع ما يعاكس اتجاه مشيه ويصير تنحّيًا جانبيًا (إلى يمينه إن كان التقاء وجهًا لوجه)، والماشي المقابل يتنحّى قليلًا إلى يمينه أيضًا فيمرّان */
        let px=sg*ux*ov,pz=sg*uz*ov;if(o.kidMv){const fx=Math.sin(o.kidA),fz=Math.cos(o.kidA),dp=px*fx+pz*fz;if(dp<0){px-=dp*fx;pz-=dp*fz;const lat=Math.hypot(px,pz);if(lat<ov*.6){const rs=lat<ov*.15?1:(px*fz-pz*fx)<0?-1:1;px=fz*ov*.6*rs;pz=-fx*ov*.6*rs}}}
        const nx=Kk.x+px,nz=Kk.z+pz;if(!WALK||!wBad(nx,nz)){Kk.x=nx;Kk.z=nz}else if(!wBad(nx,Kk.z))Kk.x=nx;else if(!wBad(Kk.x,nz))Kk.z=nz;
        if(Ob.mv&&Ob.P){const P=Ob.P,ha=P.rotation.y,rx=Math.cos(ha),rz=-Math.sin(ha),q=ov*.4,wx=P.position.x+rx*q,wz=P.position.z+rz*q;if(!WALK||!wBad(wx+Ob.ox,wz+Ob.oz)){P.position.x=wx;P.position.z=wz}}
        continue}
      const wa=a.mv/(a.mv+b.mv),wb=b.mv/(a.mv+b.mv);
      if(a.P){a.P.position.x-=sx*wa*f;a.P.position.z-=sz*wa*f}if(b.P){b.P.position.x+=sx*wb*f;b.P.position.z+=sz*wb*f}}}
    // (v19.2) الدفع لا يُنزل أحدًا من الرصيف إلى الشارع (إلا عند ممرّ المشاة)
    // (v37.9) «التوحيد»: هذه الحدود القديمة تعمل فقط قبل جاهزية خريطة المربعات؛ بعدها المربعات وحدها تحكم (فحص v35.5 أدناه)
    if(!WALK||WALK.old)for(const a of L){if(!a.P||!a.mv||a.ox)continue;const P=a.P,x0=Math.abs(a.x0);if(x0>=2.16&&x0<3.2&&Math.abs(P.position.x)<2.16&&Math.abs(Math.abs(P.position.z)-4.9)>1)P.position.x=(a.x0<0?-1:1)*2.16
      // (v25.4) طلب الشيخ: «ناس تدخل بجدار القصر» → الدفع لا يُدخل أحدًا من الرصيف الأيسر في سور البيت/القصر (XF) ولا من بوابته
      // (v31.2) الشيخ: «بعض الناس يخترقون جدار القصر أو يمشون بنصف الجدار» — الحدّ كان -2.72 (مرسوم ≈6.04) فيلامس الجسم وجه السور (6.44)؛ صار ثابتًا WLX
      // (v31.4) الشيخ: «ناس تعبر من غير منطقة العبور» → من في الشارع قرب الممرّ لا يخرج عن خطوطه البيضاء (z ‎3.95…5.25، بهامش جسمه)
      {const az=Math.abs(P.position.z);if(Math.abs(P.position.x)<2.16&&Math.abs(az-4.6)<1.4){const sz=P.position.z<0?-1:1;P.position.z=sz*Math.max(4.28,Math.min(4.92,az))}}
      if(P.position.x<WLX&&P.position.x>XF-.6&&P.position.z>-HZ-.6&&P.position.z<HZNc+.6)P.position.x=WLX
      // (v35.0) الشيخ: «ناس تخترق جدار القصر» → الدفع في الزحمة (عند الممرّ وباب القصر) كان يُدخل أحدًا أعمق من الحدّ فلا يرجعه شيء.
      // الآن لا أحد من الماشين داخل أرض البيت/القصر وسورها أبدًا: يُخرج إلى أقرب حافة خارج السور (الأمام WLX، الخلف، الجنوب، الشمال)
      {const x=P.position.x,z=P.position.z,x0=XLc-.55,z0=-HZ-.55,z1=HZNc+.55;if(x<WLX&&x>x0&&z>z0&&z<z1){const m=Math.min(WLX-x,x-x0,z-z0,z1-z);
        if(m===WLX-x)P.position.x=WLX;else if(m===x-x0)P.position.x=x0;else if(m===z-z0)P.position.z=z0;else P.position.z=z1}}}
    // (v34.1) الشيخ: «امرأة دخلت بالسيارة بنصّها وهي واقفة» → السيارة الواقفة جسمٌ صلب: من يدخل صندوقها يُدفع إلى أقرب حافة (فينزلق بجانبها)،
    // وإن بقي يدفع فيها ١٥ إطارًا يُضاف له طريق حول زواياها. المرافق في مشوار الخير لا يُحسب هنا (ليس من الماشين).
    {const cb=CARB&&CARB();if(cb)for(const a of L){if(!a.P||!a.mv||a.ox)continue;const P=a.P,r=a.r+.05,x=P.position.x,z=P.position.z;
      if(x<=cb[0]-r||x>=cb[1]+r||z<=cb[2]-r||z>=cb[3]+r){if(P.userData.cst)P.userData.cst=0;continue}
      const dl=x-(cb[0]-r),dr=cb[1]+r-x,dn=z-(cb[2]-r),dp=cb[3]+r-z,m=Math.min(dl,dr,dn,dp);
      if(m===dl)P.position.x=cb[0]-r;else if(m===dr)P.position.x=cb[1]+r;else if(m===dn)P.position.z=cb[2]-r;else P.position.z=cb[3]+r;
      const u=P.userData,pa=a.dst;u.cst=(u.cst||0)+1;if(u.cst>15&&pa&&pa.length){u.cst=-40;const R=grdAround(cb,P.position.x,P.position.z,pa[0][0],pa[0][1]);if(R)pa.unshift(...R.map(c=>[c[0],c[1]]))}}}
    // (v35.5) «فتح العيون» الخطوة ٣: دفع الزحمة لا يُدخل أحدًا في مربع مسدود (جدار، شجرة، عمود، الشارع خارج الممرّ، الماء، السيارة).
    // من كان على مربع فارغ قبل الدفع وصار على مسدود بعده ⇒ ينزلق على المحور السالم فقط، وإلا يرجع مكانه. (من كان أصلًا على مسدود — عند باب — لا يُمسّ)
    if(WALK)for(const a of L){if(!a.P||!a.mv||a.ox)continue;const P=a.P,x=P.position.x,z=P.position.z;if(x===a.x0&&z===a.z0)continue;if(!wBad(x,z)||wBad(a.x0,a.z0))continue;
      if(!wBad(x,a.z0))P.position.z=a.z0;else if(!wBad(a.x0,z))P.position.x=a.x0;else{P.position.x=a.x0;P.position.z=a.z0}WST.push++}
    // (v35.6) وخطوته هو: من كان على مربع فارغ في الإطار السابق ودخل بمشيه مربعًا مسدودًا (مثل سياج الجسر وهو يمشي بجانب أهله) يُعاد إلى أقرب فارغ ملاصق
    // (ما لم يكن قريبًا من وجهته الأخيرة: باب يدخله)
    if(WALK)for(const a of L){if(!a.P||!a.mv||a.ox||!a.dst)continue;const P=a.P,u=P.userData,x=P.position.x,z=P.position.z,wp=u.wp;u.wp=[x,z];if(!wp||!wBad(x,z)||wBad(wp[0],wp[1]))continue;
      const pa=a.dst,e=pa.length?pa[pa.length-1]:null;if(!e||Math.hypot(e[0]-x,e[1]-z)<1.3)continue;const q=wSnap([x,z]);if(q[0]===x&&q[1]===z||Math.hypot(q[0]-x,q[1]-z)>.6)continue;
      P.position.x=q[0];P.position.z=q[1];u.wp=[q[0],q[1]];WST.step++;
      // إن تكرّر (يمشي نحو عقبة على خطّه نفسه) يُحسب له طريق جديد من مكانه حولها، فلا يبقى يرتجف عندها
      const now=performance.now();if(now-(u.wst||0)<1500){u.wsn=(u.wsn||0)+1}else u.wsn=1;u.wst=now;
      if(u.wsn>=2){u.wsn=0;const nr=wRoute([[q[0],q[1]]].concat(pa)).slice(1);pa.length=0;nr.forEach(p=>pa.push(p));WST.re++;if(WST.lg.length<6)WST.lg.push([+x.toFixed(2),+z.toFixed(2),+q[0].toFixed(2),+q[1].toFixed(2),pa.slice(0,4).map(p=>[+(+p[0]).toFixed(2),+(+p[1]).toFixed(2),p[2]||0])])}}
    // (v37.9) الحارس القديم (صناديق البنايات) أُزيل: المربعات أعلاه هي الحاكم الوحيد
    // (v38.2) الشيخ: «واحد يدعم بالعمود ويظل لازق… المرة ظلت على الرصيف ما تتحرك» → شبكة أمان للناس مثل الطفل:
    // من عنده طريق ولم يتقدّم ٣٠ سم خلال ٢٫٥ ثانية (وهو غير منتظر عند الإشارة أو يتلفّت) ⇒ طريق جديد من مكانه؛ وإن تكرّر ⇒ ينتقل بهدوء
    // إلى أقرب مربع فارغ باتجاه نقطته التالية ويترك تلك النقطة.
    if(WALK&&!WALK.old){const now=performance.now();for(const a of L){if(!a.P||a.ox||!a.dst)continue;const P=a.P,u=P.userData,pa=a.dst,x=P.position.x,z=P.position.z,g=u.pg||(u.pg={x,z,t:now,l:0});
      const e=pa.length?pa[pa.length-1]:null,wt=a.mv<1||(u.u&&u.u.look>0);
      {const mvd=Math.hypot(x-g.x,z-g.z)>.3;if(!e||wt||mvd||(pa.length<=1&&Math.hypot(e[0]-x,e[1]-z)<.7)){g.x=x;g.z=z;g.t=now;if(!e||mvd)g.l=0;continue}}
      if(now-g.t>1000&&!(u.gh>now)){u.gh=now+2500;WST.gh=(WST.gh||0)+1}
      if(now-g.t<2500)continue;g.t=now;g.l++;WST.pst=(WST.pst||0)+1;
      if(g.l===1){const nr=wRoute([[x,z]].concat(pa)).slice(1);pa.length=0;nr.forEach(p=>pa.push(p))}
      else{const q=pa[0],t=wSnapTo([x,z],q)||wSnap([x,z]);P.position.x=t[0];P.position.z=t[1];u.wp=[t[0],t[1]];if(pa.length>1)pa.shift();{const nr=wRoute([[t[0],t[1]]].concat(pa)).slice(1);pa.length=0;nr.forEach(p=>pa.push(p))}g.x=t[0];g.z=t[1];g.l=0;WST.pjump=(WST.pjump||0)+1}}}
  }
  // ================= (v15.4) 🎡 مدينة الألعاب =================
  // دولاب هواء كبير، دوّامة بخيول، زحليقة، ميزان (سيسو)، كشك غزل البنات، أعلام ملوّنة وبالونات عند البوابة.
  // يوم الفتح: الألعاب تدور والأطفال يركبون ويلعبون، وعائلات تأتي من الطريق والقرية وتدخل، وأخرى تخرج. غير ذلك: متوقفة ولوحة «مغلقة».
  const PKG=new T.Group();PKG.position.set(PKC[0],0,PKC[1]);PKG.userData.act='park';g.add(PKG);
  const pkM=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{})),bx=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p||PKG);
  const PC=[0xff5c8a,0xffd23f,0x4fc3ff,0x7be37b,0xb07cff,0xff8c42];
  {const gr=new T.Mesh(new T.PlaneGeometry(15,14),pkM(night?0x8a7f9c:0xf3e3c8,{roughness:1,polygonOffset:true,polygonOffsetFactor:-2}));gr.rotation.x=-Math.PI/2;gr.position.y=.05;gr.receiveShadow=true;PKG.add(gr);
    [[3.5,3.5,1.6],[-1,4.2,1.4]].forEach(([x,z,r])=>{const c=new T.Mesh(new T.CircleGeometry(r,24),pkM(0x6fcf8a,{polygonOffset:true,polygonOffsetFactor:-3}));c.rotation.x=-Math.PI/2;c.position.set(x,.06,z);PKG.add(c)});
    // السياج: أعمدة ملوّنة وقضبان، والبوابة على جهة الطريق (+x)
    const rail=pkM(0xffffff);for(let i=0;i<=20;i++){const u=i/20,pts=[[-7.5+15*u,-7],[-7.5+15*u,7],[-7.5,-7+14*u],[7.5,-7+14*u]];pts.forEach(([x,z],k)=>{if(k===3&&Math.abs(z)<2)return;bx(.12,.8,.12,pkM(PC[(i+k)%6]),x,.4,z)})}
    [[0,-7,15,0],[0,7,15,0],[-7.5,0,0,14]].forEach(([x,z,w,d])=>{bx(w||.06,.06,d||.06,rail,x,.72,z);bx(w||.06,.06,d||.06,rail,x,.35,z)});
    [-1,1].forEach(k=>{bx(.06,.06,5,rail,7.5,.72,k*4.5);bx(.06,.06,5,rail,7.5,.35,k*4.5)});
    // البوابة
    [-1,1].forEach(k=>{for(let j=0;j<6;j++)add(new T.CylinderGeometry(.22,.22,.55,12),pkM(j%2?0xffffff:0xff5c8a),7.5,.28+j*.55,k*2,PKG);add(new T.SphereGeometry(.3,12,10),pkM(0xffd23f,{metalness:.4}),7.5,3.55,k*2,PKG)});
    const ar=new T.Mesh(new T.TorusGeometry(2,.16,8,30,Math.PI),pkM(0x4fc3ff));ar.position.set(7.5,3.1,0);ar.rotation.y=Math.PI/2;PKG.add(ar);
    
    // بالونات عند البوابة
    const bal=[];[-1,1].forEach(k=>{for(let j=0;j<4;j++){const b=add(new T.SphereGeometry(.26,12,10),pkM(PC[(j+(k>0?2:0))%6],{roughness:.3}),7.9,4.2+j%2*.4,k*(2.4+j*.25),PKG);b.scale.y=1.2;bal.push(b);
      add(new T.CylinderGeometry(.008,.008,1,3),pkM(0xffffff),7.9,3.7,k*(2.2+j*.12),PKG)}});
    PKG.userData.bal=bal;
    // أعمدة الأعلام عند الزوايا وخيوط الرايات المثلثة
    const cor=[[-7.5,-7],[7.5,-7],[7.5,7],[-7.5,7]];cor.forEach(([x,z])=>bx(.12,3.6,.12,pkM(0xeeeeee),x,1.8,z));
    const tri=new T.ConeGeometry(.16,.32,3);for(let k=0;k<4;k++){const [a,b]=[cor[k],cor[(k+1)%4]],n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.55);
      for(let i=1;i<n;i++){const u=i/n,y=3.5-Math.sin(u*Math.PI)*.6,f=add(tri,pkM(PC[i%6]),a[0]+(b[0]-a[0])*u,y,a[1]+(b[1]-a[1])*u,PKG);f.rotation.x=Math.PI;f.castShadow=false}}
    // لوحة «مغلقة»
    const cl=textSprite(T,'🔒 مغلقة اليوم','rgba(255,255,255,.95)','#8a2b2b');cl.scale.set(2.2,.48,1);cl.position.set(8,1.6,0);PKG.add(cl);PKG.userData.closed=cl}
  // 🎡 دولاب الهواء (وجهه نحو الطريق): يدور ببطء، والمقصورات تبقى معتدلة
  const WH=new T.Group(),WR=new T.Group(),cabs=[];WH.position.set(-4.2,0,-2.4);PKG.add(WH);
  {const st=pkM(0xdfe6ee,{metalness:.4});[-1,1].forEach(k=>[-1,1].forEach(s2=>{const L=add(new T.CylinderGeometry(.09,.12,5.6,8),st,k*.55,2.65,s2*1.25,WH);L.rotation.x=-s2*.45}));
    bx(1.4,.15,3.4,pkM(0x9aa6b2),0,.08,0,WH);WR.position.set(0,5,0);WH.add(WR);add(new T.CylinderGeometry(.25,.25,1.3,12),st,0,0,0,WR).rotation.z=Math.PI/2;
    const R=3.7;[0,.35].forEach(x=>{const ri=new T.Mesh(new T.TorusGeometry(R,.07,6,48),pkM(0xff5c8a));ri.rotation.y=Math.PI/2;ri.position.x=x-.17;WR.add(ri)});
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2,sp=bx(.05,R,.05,st,0,Math.sin(a)*R/2,Math.cos(a)*R/2,WR);sp.rotation.x=-a+Math.PI/2;
      const C=new T.Group();C.position.set(0,Math.sin(a)*R,Math.cos(a)*R);WR.add(C);const cb=new T.Group();cb.position.y=-.55;C.add(cb);
      bx(.85,.55,.8,pkM(PC[i%6]),0,0,0,cb);bx(.95,.1,.9,pkM(0xffffff),0,.45,0,cb);bx(.04,.4,.04,st,0,.15,0,C);cabs.push({C,cb})}
    if(night)for(let i=0;i<16;i++){const a=i/16*Math.PI*2;add(new T.SphereGeometry(.09,8,6),new T.MeshStandardMaterial({color:0xfff1b0,emissive:0xffd860,emissiveIntensity:1.8}),.2,Math.sin(a)*R,Math.cos(a)*R,WR)}}
  // 🎠 الدوّامة: ٦ خيول تصعد وتنزل، وسقف مخطّط
  const CR=new T.Group(),horses=[];CR.position.set(2.6,0,-3.4);PKG.add(CR);
  {add(new T.CylinderGeometry(2.5,2.6,.3,28),pkM(0xffffff),0,.15,0,CR);const top=new T.Group();top.position.y=.3;CR.add(top);CR.userData.top=top;
    add(new T.CylinderGeometry(2.4,2.4,.08,28),pkM(0xffd23f),0,.04,0,top);add(new T.CylinderGeometry(.18,.18,3,10),pkM(0xffd23f,{metalness:.5}),0,1.5,0,top);
    for(let i=0;i<8;i++)add(new T.ConeGeometry(2.8,1.3,6,1,false,i*Math.PI/4,Math.PI/4),pkM(i%2?0xffffff:0xe2504a),0,3.55,0,top);
    add(new T.CylinderGeometry(2.8,2.8,.3,32,1,true),pkM(0xffd23f),0,2.85,0,top);add(new T.SphereGeometry(.2,10,8),pkM(0xffd23f,{metalness:.5}),0,4.3,0,top);
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2,x=Math.cos(a)*1.75,z=Math.sin(a)*1.75;add(new T.CylinderGeometry(.03,.03,2.7,6),pkM(0xffd23f,{metalness:.6}),x,1.4,z,top);
      const H=new T.Group();H.position.set(x,.9,z);H.rotation.y=-a;top.add(H);const hc=pkM([0xffffff,0x8d6e63,0xffd0e0][i%3]);
      bx(.22,.28,.72,hc,0,0,0,H);bx(.18,.38,.18,hc,0,.25,.32,H);bx(.16,.14,.3,hc,0,.42,.45,H);bx(.08,.32,.08,hc,.07,-.26,.25,H);bx(.08,.32,.08,hc,-.07,-.26,-.25,H);bx(.24,.04,.2,pkM(0xe2504a),0,.16,0,H);horses.push(H)}
    if(night)for(let i=0;i<12;i++){const a=i/12*Math.PI*2;add(new T.SphereGeometry(.08,8,6),new T.MeshStandardMaterial({color:0xfff1b0,emissive:0xffd860,emissiveIntensity:1.8}),Math.cos(a)*2.82,2.72,Math.sin(a)*2.82,top)}}
  // 🛝 زحليقة، ⚖️ ميزان، 🍭 كشك غزل البنات، مقاعد
  {const SL=new T.Group();SL.position.set(3.4,0,3.6);SL.rotation.y=Math.PI/2;PKG.add(SL);bx(1.2,.12,1.2,pkM(0x4fc3ff),0,2,-1.2,SL);[-1,1].forEach(k=>[-1,1].forEach(s2=>bx(.08,2,.08,pkM(0xffd23f),k*.55,1,-1.2+s2*.55,SL)));
    for(let j=0;j<6;j++)bx(.9,.06,.08,pkM(0xffffff),0,.3+j*.32,-1.85,SL);const ch=bx(.9,.08,3,pkM(0xff8c42),0,1.05,.65,SL);ch.rotation.x=.62;[-1,1].forEach(k=>{const e=bx(.06,.22,3,pkM(0xff8c42),k*.45,1.15,.65,SL);e.rotation.x=.62});
    const SS=new T.Group();SS.position.set(-1,.45,4.2);PKG.add(SS);bx(.3,.45,.3,pkM(0x7be37b),0,-.22,0,SS);const pl=new T.Group();SS.add(pl);bx(3,.08,.32,pkM(0xb07cff),0,.05,0,pl);[-1,1].forEach(k=>bx(.06,.3,.3,pkM(0xffd23f),k*1.3,.22,0,pl));PKG.userData.saw=pl;
    const K=new T.Group();K.position.set(-5.4,0,4.4);PKG.add(K);bx(1.8,1.1,1.2,pkM(0xffffff),0,.55,0,K);for(let i=0;i<6;i++)bx(.32,.08,1.5,pkM(i%2?0xffffff:0xff5c8a),-.75+i*.3,1.95,.1,K);
    [-1,1].forEach(k=>bx(.06,.9,.06,pkM(0xdddddd),k*.85,1.5,.7,K));[[-.5,0xffb3d1],[0,0xb3e5ff],[.5,0xffb3d1]].forEach(([x,c])=>{add(new T.SphereGeometry(.18,10,8),pkM(c),x,1.35,.45,K);add(new T.CylinderGeometry(.02,.02,.3,4),pkM(0xffffff),x,1.1,.45,K)});
    
    [[1.2,6],[-3,6]].forEach(([x,z])=>{bx(1.4,.08,.4,pkM(0x8f6238),x,.45,z);[-.6,.6].forEach(o2=>bx(.06,.45,.35,pkM(0x444444),x+o2,.22,z))})}
  // الأطفال والأهل داخل مدينة الألعاب (يظهرون يوم الفتح فقط)
  const pkPeople=[],sit=P=>{const L=P.userData.legs;if(L)L.forEach(l=>l.rotation.x=-1.3)};
  horses.forEach((H,i)=>{if(i===4)return;const P=person('kid',i+2);H.add(P);P.position.set(0,.05,-.05);P.scale.setScalar(P.scale.x*.95);sit(P);pkPeople.push(P)});
  cabs.forEach(({cb},i)=>{if(i%2)return;const P=person('kid',i+5);cb.add(P);P.position.set(0,-.25,0);P.rotation.y=Math.PI/2;sit(P);pkPeople.push(P)});
  [-1,1].forEach(k=>{const P=person('kid',k>0?3:8);PKG.userData.saw.add(P);P.position.set(k*1.25,.05,0);P.rotation.y=k>0?-Math.PI/2:Math.PI/2;sit(P);pkPeople.push(P)});
  const slider=person('kid',6);PKG.add(slider);pkPeople.push(slider);
  let pkF=0;const PKW=[[.5,.2],[-1,1.6],[5.2,.6],[-5.5,.8],[1.6,5.4],[-3.2,5.8],[5.6,-6],[-.6,-6],[-6,-6],[4.6,3.2],[0,2.6],[-2.5,2.2]],wand=[];
  for(let i=0;i<6;i++){const P=person(i<4?'kid':i===4?'woman':'man',i+1);PKG.add(P);const q=PKW[i*2%PKW.length];P.position.set(q[0],0,q[1]);P.userData.pk={t:PKW[(i*5+3)%PKW.length],w:Math.random()*3};pkPeople.push(P);wand.push(P)}
  {const P=person('woman',4);PKG.add(P);P.position.set(-5.4,0,3.3);pkPeople.push(P)}{const P=person('man',3);PKG.add(P);P.position.set(1.2,0,5.6);P.rotation.y=Math.PI;sit(P);P.position.y=-.05;pkPeople.push(P)}
  const pkMk=markSprite(T,'🎡','#e2504a',1);pkMk.position.set(8.6,5.6,0);pkMk.visible=false;pkMk.userData.act='park';PKG.add(pkMk);if(!(window.City3D&&City3D.noMerge))mergeProps(PKG);
  let pkSp=0,pkA=0,pkT=3;
  function parkTick(t,dt,o,h){const op=parkOpen(),day0=!night;pkSp+=((op?1:0)-pkSp)*Math.min(1,dt*.8);pkA+=pkSp*dt;
    WR.rotation.x=pkA*.22;cabs.forEach(({C})=>C.rotation.x=-WR.rotation.x);CR.userData.top.rotation.y=pkA*.9;horses.forEach((H,i)=>H.position.y=.9+Math.sin(pkA*3+i*1.3)*.22*pkSp);
    PKG.userData.saw.rotation.z=Math.sin(pkA*1.8)*.28*pkSp;PKG.userData.bal.forEach((b,i)=>b.position.y=4.2+(i%2)*.4+Math.sin(t*1.5+i)*.08);
    PKG.userData.closed.visible=!op;pkMk.visible=op&&!o.v&&!o.pkDone;pkMk.position.y=5.6+Math.sin(t*2)*.12;
    pkF+=((op?1:0)-pkF)*Math.min(1,dt*1.3);if(Math.abs(pkF-(op?1:0))<.02)pkF=op?1:0;pkPeople.forEach(P=>setOp(P,pkF));if(!op)return; // (v16.1) يظهرون ويغيبون بالتدريج
    // الطفل على الزحليقة: يصعد السلّم ثم ينزلق
    {const u=(t*.16)%1,SL=[3.4,3.6],e=k=>k*k*(3-2*k);if(u<.32){const k=e(u/.32);slider.position.set(SL[0]-1.85,.05+k*1.95,SL[1]);slider.rotation.y=Math.PI/2}else if(u<.36){const k=e((u-.32)/.04);slider.position.set(SL[0]-1.85+k*.65,2.0,SL[1])}else if(u<.62){const k=(u-.36)/.26,kk=k*k;slider.position.set(SL[0]-1.2+kk*2.9,2.05-kk*1.9,SL[1]);slider.rotation.y=Math.PI/2}else{const k=e((u-.62)/.38),z=SL[1]+.7*Math.sin(k*Math.PI);slider.position.set(SL[0]+1.7-k*3.55,Math.abs(Math.sin(k*18))*.05,z);slider.rotation.y=-Math.PI/2+Math.cos(k*Math.PI)*.5}}
    wand.forEach(P=>{const u=P.userData.pk;if(u.w>0){u.w-=dt;return}const dx=u.t[0]-P.position.x,dz=u.t[1]-P.position.z,d=Math.hypot(dx,dz);
      if(glide(P,u,u.t[0],u.t[1],P.userData.legs?1.15:.85,dt,t)){u.w=1+Math.random()*3;u.t=PKW[Math.floor(Math.random()*PKW.length)]}});
    // 👨‍👧‍👦 عائلات تأتي إلى مدينة الألعاب (من الطريق والقرية) وأخرى ترجع
    pkT-=dt;if(pkT<=0&&h<20.3){pkT=6+Math.random()*6;if(walkers.filter(w=>w.pk).length<14){const back=Math.random()<.35,n=1+Math.floor(Math.random()*2),GX=PKC[0]+8.6,GZ=PKC[1];
      const r=Math.random(),src=r<.4?[[L2,-75]]:r<.75?(PALZ?[[-4.5,NBZ],[L2,NBZ],[L2,-6]]:[[L2,8],[L2,-6]]):[VL[0],[VL[0][0]+4,VL[0][1]],[L2,VL[0][1]]];
      for(let i=0;i<=n;i++){const kid2=i>0,P=person(kid2?'kid':Math.random()<.55?'man':'woman',Math.floor(Math.random()*12)),o2=(i-.5)*.32;
        let pts=src.map(q=>[q[0]+(Math.abs(q[0])<4?o2*.3:0),q[1]]) /* (v31.5) كان o2 كاملًا فيمشي بعضهم على حافة الشارع */.concat([[L2+o2*.3,GZ+.3*i],[GX,GZ+o2],[GX-2.4,GZ+o2*2]]);if(back)pts=pts.reverse();
        P.userData.bs=P.scale.x;if(back)P.scale.setScalar(.01);walk(P,pts,kid2?1.35:1.2,back?'gone':'enter');const w=walkers[walkers.length-1];w.pk=1;if(back)w.grow=0}}}}
  // (v16.9) 📜 شيخ المكتبة، 👮 شرطي عند باب المركز، 😢 طفل ضائع عند بوابة مدينة الألعاب وأمّه
  // (v17.1) سيارة الطفل وسيارات المعرض: نفس سيارات المدينة بأشكال (صغيرة/عائلية/رياضية/جيب/ذهبية)
  // (v20.4) طلب الشيخ: سيارة الطفل أجمل — لوحات «جنّتي»، كروم، مقابض، عجلات بأذرع، ضوء نهاري، هوائي؛ ومن الكراج: لون العجلات، نيون تحتها، خطوط، حامل/جناح على السقف، وطين إذا اتّسخت
  const chrM=new T.MeshStandardMaterial({color:0xe3e8ee,metalness:.92,roughness:.18}),drlM=new T.MeshStandardMaterial({color:0xffffff,emissive:0xe8f4ff,emissiveIntensity:night?2.4:1}),
    RIMC={s:chrM,g:new T.MeshStandardMaterial({color:0xf0bf2a,metalness:.9,roughness:.25,emissive:0x5a3e00,emissiveIntensity:.25}),b:new T.MeshStandardMaterial({color:0x1d1f24,metalness:.6,roughness:.35})},
    mudM=M(0x6e4b2a),GLC=[0,0x00e5ff,0xff3fa4,0x5dff6a,0xffd21a,0xa06bff];let plM=null;
  function plateM(){if(plM)return plM;const cv=document.createElement('canvas');cv.width=256;cv.height=72;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,72);x.strokeStyle='#1f6fd0';x.lineWidth=6;x.strokeRect(3,3,250,66);
    x.fillStyle='#1f6fd0';x.fillRect(196,6,54,60);x.fillStyle='#fff';x.font='bold 30px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🌴',223,38);
    x.fillStyle='#16324f';x.font='bold 40px Tajawal, sans-serif';x.direction='rtl';x.fillText('جنّتي ١',100,40);const t=new T.CanvasTexture(cv);return plM=new T.MeshStandardMaterial({map:t,roughness:.6})}
  function dress(W,k,o){const L=W.children[0],V=L&&L.levels&&L.levels[0]&&L.levels[0].object;if(!V)return;o=o||{};const suv=k==='suv',r=suv?1.42:1.22,bl=suv?.9:.8,X=.69;
    {const pm=V.children[0]&&V.children[0].material;if(pm&&pm.color&&k!=='gold'){pm.metalness=.18;pm.roughness=.32;pm.envMapIntensity=1}} // طلاء أفتح ولمّاع بدل المعدني الداكن
    [-1,1].forEach(s=>{add(new T.BoxGeometry(.02,.035,2.2),chrM,s*X,bl,-.12,V);[.25,-.5].forEach(z=>add(new T.BoxGeometry(.03,.04,.17),chrM,s*X,bl-.12,z,V))});
    [1.425,-1.425].forEach(z=>{const p=add(new T.PlaneGeometry(.5,.14),plateM(),0,.46,z,V);if(z<0)p.rotation.y=Math.PI});
    add(new T.BoxGeometry(.95,.03,.03),drlM,0,.67,1.38,V);add(new T.ConeGeometry(.05,.14,6),M(0x1d1f24),0,r+.06,-.55,V);
    const rm=RIMC[o.rim]||chrM;[[-1,.86],[1,.86],[-1,-.86],[1,-.86]].forEach(([s,z])=>{const x=s*(.6+.125);for(let q=0;q<5;q++){const sp=add(new T.BoxGeometry(.025,.27,.05),rm,x,.3,z,V);sp.rotation.x=q*Math.PI*2/5}
      const cp=add(new T.CylinderGeometry(.06,.06,.03,10),rm,x+s*.01,.3,z,V);cp.rotation.z=Math.PI/2});
    if(o.stripe)[-1,1].forEach(s=>add(new T.BoxGeometry(.015,.07,2.4),M(o.col===0xf4f4f4||o.col===0xffc21a?0x1d1f24:0xffffff),s*(X+.005),.56,0,V));
    if(o.roof==='rack'){[-.4,.4].forEach(x=>add(new T.BoxGeometry(.05,.05,1.1),chrM,x,r+.06,-.3,V));add(new T.BoxGeometry(.75,.22,.8),M(0x2b2e34),0,r+.19,-.3,V)}
    if(o.roof==='wing'){add(new T.BoxGeometry(1.2,.05,.28),M(0x1d1f24),0,bl+.3,-1.25,V);[-.42,.42].forEach(x=>add(new T.BoxGeometry(.05,.26,.14),M(0x1d1f24),x,bl+.16,-1.25,V))}
    if(o.mud)[-1,1].forEach(s=>{add(new T.BoxGeometry(.02,.2,2.3),mudM,s*(X+.008),.45,0,V);[.86,-.86].forEach(z=>add(new T.BoxGeometry(.03,.14,.55),mudM,s*(X+.012),.62,z,V))});
    mergeKids(V);
    if(o.glow&&GLC[o.glow]){const gp=new T.Mesh(new T.PlaneGeometry(1.7,3.1),new T.MeshBasicMaterial({color:GLC[o.glow],transparent:true,opacity:night?.75:.45,depthWrite:false}));gp.rotation.x=-Math.PI/2;gp.position.y=.035;W.add(gp);W.userData.glow=gp}}
  function mkCar(c,k,o){const W=car(k==='gold'?0xd4af37:c,k==='suv');dress(W,k,Object.assign({col:c},o||{}));if(k==='mini')W.scale.set(.86,.9,.76);if(k==='sport'){W.scale.set(1,.8,1.06);add(new T.BoxGeometry(1.2,.06,.3),M(0x222222),0,1.05,-1.3,W);[-.45,.45].forEach(x=>add(new T.BoxGeometry(.06,.25,.2),M(0x222222),x,.92,-1.3,W))}
    if(k==='gold')W.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHex()===0xd4af37){m.material=m.material.clone();m.material.metalness=.9;m.material.roughness=.2}});
    if(k==='suv')box2(1.1,.06,1.5,M(0x333333),0,1.55,-.2,W);return W}
  const box2=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
  const sheikh=person('man',4);sheikh.userData.act='sheikh';sheikh.position.set(SHK[0],0,SHK[1]);sheikh.rotation.y=Math.PI/2;
  {sheikh.children[0].material.color.setHex(0x5a4632);add(new T.SphereGeometry(.15,10,8),M(0xf4f4f4),0,1.33,.1,sheikh);add(new T.BoxGeometry(.22,.28,.06),M(0x1f6b45),.18,.95,.2,sheikh);
    const mk=markSprite(T,'📜','#8a5a00',.85);mk.position.set(0,2.35,0);mk.userData.act='sheikh';sheikh.add(mk);sheikh.userData.mk=mk}
  const police=person('guard',2);if(police.userData.lamp){police.userData.lamp.parent.remove(police.userData.lamp);delete police.userData.lamp}police.userData.act='police';police.position.set(POL[0]-2.5,0,POL[1]-1.1);police.rotation.y=-Math.PI/2;
  {const mk=markSprite(T,'👛','#c98a12',.8);mk.position.set(0,2.3,0);mk.visible=false;police.add(mk);police.userData.mk=mk}
  const lostKid=person('kid',4);lostKid.userData.act='lost';lostKid.visible=false;if(lostKid.userData.bag)lostKid.userData.bag.visible=false;
  {const mk=markSprite(T,'😢','#3b9be0',.8);mk.position.set(0,1.9,0);mk.userData.act='lost';lostKid.add(mk);lostKid.userData.mk=mk}
  const lostMom=person('woman',2);lostMom.visible=false;
  return {g,palG,update,mkCar,person,scars:cars,sheikh,police,lostKid,lostMom,fb:life_fb,fbs:()=>FG,setQuiet:q=>{quiet=q},stops,count:()=>walkers.length,get walkers(){return walkers},peds,say,endGreet,traffic,sellers,elder,faller,fallMk,father,mother,baker,FBK}}

/* ---------- (v11.9) أصوات المدينة: نهارًا عصافير وحركة سير هادئة، وليلًا هدوء. تُصنع بالكود (بلا ملفات)، وتحترم كتم صوت التطبيق ---------- */
const SKEY='usul5_m3snd';
function sndOn(){try{return localStorage.getItem(SKEY)!=='0'&&!(window.state&&state.mute)}catch(e){return true}}
function makeSounds(night){if(night)return {tick(){},stop(){},quiet:true};
  let ctx=null;try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return {tick(){},stop(){}}}
  const master=ctx.createGain();master.gain.value=sndOn()?1:0;master.connect(ctx.destination);
  // ضجيج بنّي ناعم = حركة سير بعيدة
  const len=ctx.sampleRate*3,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);let last=0;
  for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.5}
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;
  const hum=ctx.createGain();hum.gain.value=.05;src.connect(lp);lp.connect(hum);hum.connect(master);try{src.start()}catch(e){}
  const pan=v=>{if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=v;p.connect(master);return p}return master};
  function chirp(){const t0=ctx.currentTime+.02,n=2+Math.floor(Math.random()*3),base=2400+Math.random()*1600,out=pan(Math.random()*1.6-.8);
    for(let i=0;i<n;i++){const o=ctx.createOscillator(),g=ctx.createGain(),t=t0+i*.16;o.type='sine';
      o.frequency.setValueAtTime(base,t);o.frequency.exponentialRampToValueAtTime(base*1.6,t+.05);o.frequency.exponentialRampToValueAtTime(base*1.1,t+.11);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(out);o.start(t);o.stop(t+.14)}}
  function carPass(){const s=ctx.createBufferSource();s.buffer=buf;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.Q.value=.8;const g=ctx.createGain(),t=ctx.currentTime+.02,out=pan(Math.random()<.5?-.6:.6);
    bp.frequency.setValueAtTime(250,t);bp.frequency.linearRampToValueAtTime(700,t+1.2);bp.frequency.linearRampToValueAtTime(260,t+2.6);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+1.2);g.gain.linearRampToValueAtTime(0,t+2.6);s.connect(bp);bp.connect(g);g.connect(out);s.start(t,Math.random()*2);s.stop(t+2.7)}
  let tb=1,tc=4;
  // (v13.8) صوت المطر: ضجيج أبيض مُرشَّح، يعلو وقت المطر فقط (والعصافير تسكت)
  const rs=ctx.createBufferSource();{const b2=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d2=b2.getChannelData(0);for(let i=0;i<d2.length;i++)d2[i]=Math.random()*2-1;rs.buffer=b2}rs.loop=true;
  const hp=ctx.createBiquadFilter();hp.type='bandpass';hp.frequency.value=2600;hp.Q.value=.5;const rgn=ctx.createGain();rgn.gain.value=0;rs.connect(hp);hp.connect(rgn);rgn.connect(master);try{rs.start()}catch(e){}
  let rc=0;
  return {tick(dt){if(ctx.state==='suspended')ctx.resume().catch(()=>{});master.gain.value=sndOn()?1:0;if(!sndOn())return;
      rc-=dt;if(rc<=0){rc=2;this.rn=rainNow()}rgn.gain.value+=((this.rn?.16:0)-rgn.gain.value)*Math.min(1,dt*.8);
      tb-=dt;tc-=dt;if(tb<=0){tb=1.2+Math.random()*3.5;if(!this.rn)chirp()}if(tc<=0){tc=6+Math.random()*9;carPass()}},
    stop(){try{src.stop()}catch(e){}try{ctx.close()}catch(e){}}}}

/* ---------- التشغيل ---------- */
function run(ov,ui){const T=THREE,night=document.body.classList.contains('night');
  const W=innerWidth,H=innerHeight;
  const LITE=liteOn(),R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',logarithmicDepthBuffer:!!(window.City3D&&City3D.logDepth)}); // (v18.8) العمق اللوغاريتمي كان يثقل كرت الشاشة كثيرًا؛ near .6 يكفي لمنع الوميض // (v15.3) يمنع الوميض (تداخل الأسطح) أثناء تقليب المدينة
  // (v18.5) طلب الشيخ «اللعبة بدأت تعلق»: الجودة تنزل وحدها على الأجهزة الضعيفة وتُحفظ ٣ أيام (usul5_m3q {q,t}):
  // q1 = بلا ظلال، q2 = + دقّة ٠٫٧٥. والظلال صارت PCF العادية (أخفّ من الناعمة).
  let QL=0;try{const q=JSON.parse(localStorage.getItem('usul5_m3q2')||'null');if(q&&Date.now()-q.t<3*864e5)QL=q.q|0}catch(e){}
  const qSet=v=>{QL=Math.max(QL,v);try{localStorage.setItem('usul5_m3q2',JSON.stringify({q:QL,t:Date.now()}))}catch(e){}};
  const GT=gqTier(),DPR=devicePixelRatio||1,SSK='usul5_m3ss',SSF=(()=>{try{return localStorage.getItem(SSK)==='1'?1.3:1.5}catch(e){return 1.5}})(),PRM=GT==='h'?Math.min(4,DPR*SSF):Math.min(GT==='m'?2:1.25,DPR); // (v47.6) العالية: ترسم أكبر من دقة الشاشة بـ٣٠٪ ثم تصغّرها = حواف أنعم وما ترمش
   // (v47.4) دقة الشاشة الكاملة
  let PR=PRM;try{R.domElement.addEventListener('webglcontextlost',()=>{if(GT==='h')try{localStorage.setItem(SSK,'1')}catch(e){}})}catch(e){} // إذا الكرت ما تحمّل، المرة الجاية ×1.3
   // (v47.3) الشيخ: «الصورة غواش» ← الدقة دائمًا عالية (حدّة الشاشة حتى ×2) ولا تنزل أبدًا
  R.setPixelRatio(PR);R.setSize(W,H);
  R.shadowMap.enabled=!LITE&&QL<1;R.shadowMap.type=GT==='h'?T.PCFSoftShadowMap:T.PCFShadowMap; // (v47.7) العالية: حواف ظل ناعمة ما ترمش
  
  // (v45.1) «منحنى ألوان سينمائي» (بديل تحديث المحرّك، طلب الشيخ «جرّبه»): الألوان المتوسطة أعمق قليلًا (x·(0.8+0.2x) ≈ أُس 1.18 لكن ضرب فقط، أرخص من pow)، الأبيض يبقى أبيض،
  // الإضاءات أدفأ والظلال أبرد قليلًا، وتشبّع أهدأ ٥٪. ACES جُرّب في v44.8 وبهّت كل شيء (r128 بلا sRGB) — هذا منحنى خاص بنا. مقيس بنفس المشهد: +٠٫٠٦ ملي ثانية للإطار (ضمن التذبذب).
  // الوضع الخفيف بلا منحنى: كلّف هناك +٠٫١٧ ملي ثانية (١٫٥٪)، والخفيف يبقى كما هو
  if(!LITE&&!(window.City3D&&City3D.noCurve)){const TP=T.ShaderChunk.tonemapping_pars_fragment;if(TP.indexOf('jnCurve')<0)T.ShaderChunk.tonemapping_pars_fragment=TP.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
    'vec3 CustomToneMapping( vec3 color ) { /*jnCurve*/ vec3 x=clamp(color*toneMappingExposure,0.0,1.0); vec3 o=x*(0.8+0.2*x); float l=dot(o,vec3(.2126,.7152,.0722)); o=mix(vec3(l),o,0.95)+(l-.5)*vec3(0.03,0.0,-0.03); return clamp(o,0.0,1.0); }');
    R.toneMapping=T.CustomToneMapping}
  ov.insertBefore(R.domElement,ov.firstChild);R.domElement.style.display='block';R.domElement.style.touchAction='none';
  DETACT=false;DETOK=!!(window.City3D&&City3D.detail)&&!LITE&&QL<1&&R.capabilities.precision==='highp'; // (v45.2) الشيخ: «بيها تعليكة بسيطة» ← الملمس مطفأ دائمًا (يُجرَّب فقط بـ City3D.detail=true)؛ الكود باقٍ
  const cam=new T.PerspectiveCamera(45,W/H,.6,950);let S=makeScene(night);
  if(!cam0.dist)cam0.dist=Math.min(92,Math.max(48,40/(W/H))); // (v15.5) طلب الشيخ: الكاميرا أبعد قليلًا لتُرى المدينة أكثر، والطفل يقرّب بإصبعيه
  let {th,ph,dist}=cam0,drag=null,pinch=0,down=null;const pts=new Map(),MAXD=110;let mid=null;
  // City3D.debugLook=[x,y,z,dist,pitch?] للتجربة فقط: يدور حول نقطة قريبة (مثل المزرعة)
  // (v15.3) طلب الشيخ: تقليب المدينة صعب على الموبايل → الكاميرا تطير بنعومة إلى مكان (flyTo) ثم تدور حوله، وترجع للمدينة كلها
  const C0=[0,0,0],LK0=[0,1.5,-5],CC=C0.slice(),LK=LK0.slice();let goal=null,foc=null;
  function flyTo(g){goal=g}
  function stepFly(dt){if(!goal)return;const k=Math.min(1,dt*2.6),lr=(a,b)=>a+(b-a)*k;for(let i=0;i<3;i++){CC[i]=lr(CC[i],goal.c[i]);LK[i]=lr(LK[i],goal.l[i])}
    let da=goal.th-th;da=Math.atan2(Math.sin(da),Math.cos(da));th+=da*k;ph=lr(ph,goal.ph);dist=lr(dist,goal.dist);
    if(Math.abs(da)<.003&&Math.abs(dist-goal.dist)<.05&&Math.hypot(CC[0]-goal.c[0],CC[2]-goal.c[2])<.03)goal=null}
  const place=()=>{const L=window.City3D&&City3D.debugLook,c=L||CC,d=L?L[3]:dist,P=L&&L[4]!=null?L[4]:ph;cam.position.set(c[0]+d*Math.sin(th)*Math.sin(P),c[1]+d*Math.cos(P),c[2]+d*Math.cos(th)*Math.sin(P));L?cam.lookAt(c[0],c[1],c[2]):cam.lookAt(LK[0],LK[1],LK[2])};
  // الشخصية: تبدأ عند باب البيت
  let bKey=(window.Binaa?Binaa.code()+'|'+(Binaa.job?Binaa.job.p+(Binaa.job.ready?'r':''):''):'')+'|'+dirtLv();
  const life=makeLife(night);try{grade(life.g)}catch(e){}S.add(life.g);let prC=null,prAt=0;const sounds=makeSounds(night);if(window.City3D)City3D._life=life;
  if(ui.snd){const upd=()=>{ui.snd.hidden=!!sounds.quiet;ui.snd.textContent=sndOn()?"🔊":"🔇"};upd();ui.snd.onclick=()=>{if(sounds.quiet){card("🌙 الليل هادئ… المدينة نائمة 😴");setTimeout(()=>card(""),2200);return}try{localStorage.setItem(SKEY,sndOn()?"0":"1")}catch(e){}upd()}}
  // (v33.2) مع القصر يقف الطفل عند البوابة (كان يبدأ عند باب البيت القديم داخل السور فيخرج من خلال الجدار)
  const homeAt=()=>PALZ?{x:-3.4,z:4.6,via:null}:{x:-3.4,z:1,via:null};const kid=makeKid();S.add(kid);let at=homeAt(),path=[],onArrive=null,busy=0,kSt=0;kid.position.set(at.x,0,at.z);kid.rotation.y=Math.PI/2;
  // (v13.7) سرعة مشي الطفل (تبطؤ حين يرافق جدّو) وكيسان يحملهما عنه
  // (v13.8) ☂️ مظلّة الطفل وقت المطر، وألوان السماء حسب الوقت: فجر وردي-برتقالي، نهار أزرق، غروب برتقالي فوق الجبال، ليل كحلي
  let wKey=rainNow()+'|'+rainbowNow()+'|'+festNow()+'|'+(occNow()||{}).id+'|'+winter()+'|'+cloudLv()+'|'+iftarNow()+'|'+halaqaNow()+'|'+poolOpen(),wRain=rainNow();
  const kidUmb=new T.Group();kidUmb.visible=false;kid.add(kidUmb);
  {const p=new T.Mesh(new T.CylinderGeometry(.02,.02,1.1,5),new T.MeshStandardMaterial({color:0x333333}));p.position.set(.28,1.35,.08);kidUmb.add(p);
    const c=new T.Mesh(new T.SphereGeometry(.75,16,6,0,Math.PI*2,0,Math.PI/2.6),new T.MeshStandardMaterial({color:boy()?0x2f6fd0:0xd94f8a,roughness:.6,side:T.DoubleSide}));c.position.set(.28,1.68,.08);c.castShadow=true;kidUmb.add(c)}
  function applySky(){const U=S.userData;if(!U.sky)return;const h=hourNow();let F=5.2,Mg=17;
    try{const a=Adhan.times(new Date()),f=new Date(+a.fajr),m=new Date(+a.maghrib);F=f.getHours()+f.getMinutes()/60;Mg=m.getHours()+m.getMinutes()/60}catch(e){}
    const SR=F+1.3,rn=rainNow(),wn=winter(),C=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),Math.max(0,Math.min(1,k)));let top,hor,sc=0xffe6c4,si=1,disc=null;
    if(night){top=new T.Color(0x0b1530);hor=new T.Color(0x223868);sc=0xb8c6ff;si=.5}
    else{const dT=rn?0x8b97a5:wn?0x9fb3c6:0x4aa3e6,dH=rn?0xb9c3cc:wn?0xd2dbe3:0xcdeeff;top=new T.Color(dT);hor=new T.Color(dH);if(rn)si=.45;
      if(!rn&&h<SR+.8){const k=1-Math.max(0,Math.min(1,(h-SR+.1)/.9));top=C(dT,0x7488c8,k);hor=C(dH,0xffae86,k);sc=C(0xffe6c4,0xffc58a,k).getHex();si=1-.35*k;disc={x:330,y:14+(1-k)*45,z:-140,k}}
      else if(!rn&&h>Mg-1.2){const k=Math.min(1,(h-(Mg-1.2))/1.2);top=C(dT,0x4f5f9c,k);hor=C(dH,0xff8a58,k);sc=C(0xffe6c4,0xffa060,k).getHex();si=1-.4*k;disc={x:-330,y:55-42*k,z:-140,k}}}
    U.sky.set(top,hor);if(S.fog)S.fog.color.copy(hor);if(S.background&&S.background.copy)S.background.copy(hor);if(U.sun){U.sun.color.setHex(sc);U.sun.intensity=si}
    const d=U.sunDisc;if(d){d.visible=!!disc&&disc.k>.05;if(disc)d.position.set(disc.x,disc.y,disc.z)}}
  if(window.City3D)City3D.applySky=()=>applySky();
  const KSP0=3.2,SALGAP=40*60e3;let riseK=-1,kAcc=.3,nearMute=null;let lostS=0,pkO=parkOpen(),kidSp=KSP0,fol=0,fast=0,escort=0,lookT=0,carry=0,fallEsc=0,fallT=25+Math.random()*40;const FALLP=PALZ?[-2.45,12.35]:[-3.4,11.2]; // (v33.1) مع القصر كان الرجل الساقط ممدّدًا داخل زاوية سور القصر → صار على الرصيف بعدها
  const hpLv=()=>{const c=bCode();return Math.max(0,Math.min(3,+c[5]||0))};
const kidTrash=new T.Mesh(new T.SphereGeometry(.085,8,6),new T.MeshStandardMaterial({color:0xf2f2f2,roughness:.9}));kidTrash.position.set(.36,.36,.1);kidTrash.scale.set(1,.8,1.2);kidTrash.visible=false;kid.add(kidTrash);
  const kidBags=[-1,1].map(k=>{const b=new T.Mesh(new T.BoxGeometry(.2,.24,.12),new T.MeshStandardMaterial({color:k<0?0xe9e2cf:0xd6e8f5,roughness:.8}));b.position.set(k*.34,.42,.06);b.visible=false;kid.add(b);return b});
  const sign=v=>v<0?-1:1;
  const door=p=>{if(p==='sc')return {x:-2.4,z:-17.6,via:null};if(p==='m')return {x:6+MDX,z:MDZ,via:4.6};const [x,z]=SPOT[p];return {x:x-sign(x)*(2.2+(BS[p]||1)),z:z+1,via:null}};
  const treeSpot=i=>{const [x,z]=TREES[i];if(Math.abs(x)<4)return {x:x+sign(x)*.9,z,via:null,ch:1};
    // (v26.0) مع القصر: أشجار يسار الشارع قرب أرض القصر يُوصل إليها من خارج السور (الشارع الجنوبي −٤٫٦، أو شمال السور)
    if(PALZ&&x<-3&&z>-HZ-1.5){if(z>HZNc+.5)return {x:x+1.2,z,via:HZNc+1.1,ch:1};return {x:Math.min(x+1.2,XLc-.8),z,via:-4.6,ch:1}}
    return {x:x-sign(x)*1.2,z,via:sign(z)*4.6,ch:1}};
  const litSpot=i=>{const [x,z]=LITTER[i];return {x,z,via:Math.abs(x)<4?null:z,ch:1}};
  // (v11.4) الطفل يتجوّل وحده بفرح، ويلتفت إليك عندما يقف، ويقفز فرحًا عند الجوائز
  let wander=false,still=0,joyT=0,waveT=0,sparks=[];
  if(night){const kl=new T.PointLight(0xffe2b0,.9,6,1.5);kl.position.set(0,1.6,1);kid.add(kl)}
  // (v13.5) طلب الشيخ: الطفل لا يمشي ولا يقف في وسط الشارع. يمشي على الرصيف الأيسر (SW) ويعبر من ممرّ المشاة عند التقاطع،
  // ويتجوّل وحده في أماكن آمنة: الرصيف، أمام بيته، قرب المزرعة، وطرف الحديقة.
  const SW=-2.5;
  // (v13.5) 😴 من منتصف الليل حتى الفجر: الطفل نائم في بيته، والجيران في بيوتهم، وفوق البيت «Zzz»
  let sleeping=false;const zz=textSprite(T,'😴 Zzz','rgba(255,255,255,.9)','#3a4a8a');zz.material.transparent=true;zz.scale.set(2.6,.57,1);zz.visible=false;life.g.add(zz);
  {const fl=Math.max(1,Math.min(4,(window.Bayt&&Bayt.done)|0||1));zz.userData.y=(fl*1.6+2)*(BS.home||1)+3.3;zz.position.set(SPOT.home[0]+1.5,zz.userData.y,SPOT.home[1])}
  const sleepCard=()=>card(`😴 ${B('أنت','أنتِ')} ${B('نائم','نائمة')} في ${B('بيتك','بيتكِ')}… الوقت متأخر 🌙<br><small>النوم مبكرًا يقوّي الجسم، ونستيقظ لصلاة الفجر إن شاء الله 🤲</small>`,[[B('تصبح','تصبحين')+' على خير 🌙',null]]);
  function startSleep(now){try{leaveCar(1)}catch(e){}sleeping=true;zz.visible=true;
    if(now){kid.visible=false;path=[];sleepCard();return}
    busy=0;path=[];wander=false;at=here();go(door('home'),()=>{busy=1;let k=0;const s=setInterval(()=>{k++;kid.scale.setScalar(KS*Math.max(0,1-k/10));
      if(k>=10){clearInterval(s);kid.visible=false;kid.scale.setScalar(KS);busy=0;sleepCard()}},40)});
    card(`🌙 الساعة ١٢ ليلًا… حان وقت النوم 😴<br><small>${B('تذهب','تذهبين')} إلى ${B('بيتك','بيتكِ')} ${B('لتنام','لتنامي')}</small>`)}
  function wake(){sleeping=false;zz.visible=false;at=door('home');kid.position.set(at.x,0,at.z);kid.visible=true;path=[];
    card(`☀️ صباح الخير! ${B('استيقظتَ','استيقظتِ')} لصلاة الفجر 🤲`);setTimeout(()=>{if(ui.card.textContent.includes('صباح الخير'))card('')},3500)}
  // 🎒 الدوام: من ٧:٤٥ إلى ١٢ في أيام الدراسة يذهب الطفل إلى المدرسة ويبقى في الساحة مع زملائه، وفي ١٢ يرنّ الجرس ويخرج
  let inSchool=false,schOK=0;const SCP={x:-6.6,z:-17.3};
  const schoolCard=()=>card(`🎒 ${B('أنت','أنتِ')} الآن في الدوام مع ${B('زملائك','زميلاتك')} 📚<br><small>الدوام من الساعة ٨ صباحًا إلى ١٢ ظهرًا · ${B('تخرج','تخرجين')} مع الجرس 🔔</small>`,
    [['📚 درس اليوم',()=>closeTo(()=>{const b=document.getElementById('wjDurBtn');b&&b.click()})],['⭐ '+B('احفظ','احفظي')+' سورة',()=>closeTo(()=>{const b=document.getElementById('openHifz');b&&b.click()}),'sec'],['حسنًا',null,'sec']]);
  function inYard(){kid.position.set(SCP.x,0,SCP.z);kid.rotation.y=Math.PI;kid.visible=true;at=here();path=[];wander=false;
    const D=day();if(!D.sch){D.sch=1;dsv();setTimeout(()=>{jewels(5);card(`🎒 ${B('وصلتَ','وصلتِ')} إلى المدرسة في وقت الدوام! 💎 +٥<br><small>طلب العلم من أجمل الأعمال · الدوام من ٨ إلى ١٢ 🔔</small>`,[['📚 درس اليوم',()=>closeTo(()=>{const b=document.getElementById('wjDurBtn');b&&b.click()})],['حسنًا',null,'sec']])},300)}else schoolCard()}
  function startSchool(now){try{leaveCar(1)}catch(e){}inSchool=true;fol=1;foc='kid';
    if(now){busy=0;inYard();return}
    busy=0;path=[];wander=false;at=here();card(`🔔 صار وقت الدوام… ${B('هيّا إلى مدرستك','هيّا إلى مدرستكِ')} 🎒`);schOK=1;
    go(door('sc'),()=>{schOK=0;let k=0;const x0=kid.position.x,z0=kid.position.z,s=setInterval(()=>{k++;const f=k/20;kid.position.set(x0+(SCP.x-x0)*f,0,z0+(SCP.z-z0)*f);kid.rotation.y=Math.atan2(SCP.x-x0,SCP.z-z0);if(k>=20){clearInterval(s);inYard()}},60)});schOK=0}
  function endSchool(){inSchool=false;if(sleeping||V)return;card(`🔔 رنّ الجرس… انتهى الدوام! ${B('أحسنتَ','أحسنتِ')} 🌟<br><small>${B('تستطيع','تستطيعين')} الآن أن ${B('تتجوّل','تتجوّلي')} في المدينة</small>`);
    setTimeout(()=>{if(ui.card.textContent.includes('رنّ الجرس'))card('')},3500);kid.position.set(-2.4,0,-17.6);at=here();path=[]}
  const WP=[{x:SW,z:-6},{x:SW,z:7},{x:SW,z:12},{x:SW,z:-12},{x:-5,z:4.05,via:4.6,np:1},{x:-10.3,z:4.05,via:4.6,np:1},{x:-5.5,z:-5.9,via:-4.6}];
  const here=()=>{const x=kid.position.x,z=kid.position.z;return {x,z,via:Math.abs(x)>2.6&&Math.abs(Math.abs(z)-4.6)<1.2?sign(z)*4.6:null}};
  // (v13.9) طلب الشيخ: الطفل يعبر الشارع الرئيسي من ممرّ المشاة فقط (z=±4.6)، ويقف عند الرصيف ينظر يمينًا ويسارًا (النقطة الثالثة =1)
  // الأماكن يمين الشارع بلا via يصلها عبر الممرّ الأقرب ثم الرصيف الأيمن (x=2.8)
  function go(to,done,w){if(busy)return;if(inSchool&&!schOK){if(!w)schoolCard();return}if(drv)leaveCar(1);if(window.City3D&&City3D.debugTp&&!w){path=[];at=to;kid.position.set(to.x,0,to.z);card('');if(done)setTimeout(done,50);return} // للتجربة فقط: وصول فوري
if(path.length){at=here();path=[];lookT=0}const at0=at;wander=!!w;const p=[],R=2.8;
    // (v25.0) الشيخ: الطفل يعبر الشارع أكثر من اللازم. كان كل مشوار بطريق جانبي يمرّ بالرصيف الأيسر، فمن مكان في الجهة اليمنى إلى مكان آخر فيها
    // كان يعبر الشارع ذهابًا وإيابًا. الآن: يمشي على رصيف جهته، ولا يعبر إلا إذا كان الهدف في الجهة الأخرى، ومن أقرب عبور مشاة (±٤٫٦)
    const sd=o=>o.x>0?1:-1,sx=o=>sd(o)>0?R:SW,za=at.via!=null?at.via:at.z,zt=to.via!=null?to.via:to.z;
    if(at.via!=null)p.push([at.x,at.via]);p.push([sx(at),za]);
    if(sd(at)!==sd(to)){const zc=[4.6,-4.6].sort((u,v)=>Math.abs(za-u)+Math.abs(zt-u)-Math.abs(za-v)-Math.abs(zt-v))[0];p.push([sx(at),zc,1],[sx(to),zc])}
    p.push([sx(to),zt]);if(to.via!=null)p.push([to.x,to.via]);p.push([to.x,to.z]);
    // (v28.1) الشيخ: بين مهمّة وأخرى (سقي، تنظيف) كان الطفل يرجع إلى الرصيف ثم يعود. الآن إن كانت المهمّتان في نفس الجهة
    // يمشي مباشرة من الأولى إلى الثانية (ويلتفّ حول البنايات)، وإن لم يجد طريقًا سالمًا يرجع للطريق القديم
    const fr={x:kid.position.x,z:kid.position.z};
    if(!w&&to.ch&&at0.ch&&sd(fr)===sd(to)&&Math.abs(fr.x)>3.05&&Math.abs(to.x)>3.05&&(fr.z-RVZ)*(to.z-RVZ)>0&&Math.abs(fr.z-RVZ)>2.2&&Math.abs(to.z-RVZ)>2.2){
      path=[[to.x,to.z]];detour();let px=fr.x,pz=fr.z,ok=path.length<=9;for(const q of path){if(!ok)break;if(segHit(px,pz,q[0],q[1])||(Math.abs(q[0])<2.3))ok=false;px=q[0];pz=q[1]}
      if(ok){at=to;onArrive=done;card('');carAround();wKid();return}}
    path=p;at=to;onArrive=done;card('');palAround();wKid()}
  // (v35.4) «فتح العيون»: مسار الطفل يُفحص على المربعات، وكل مقطع يمرّ بجدار/شارع/ماء/سيارة يصير طريقًا حوله
  function wKid(){if(!WALK||!path.length||drv)return;path=wRoute([[kid.position.x,kid.position.z]].concat(path)).slice(1)}
  // حين تُبنى الخريطة (بعد فتح المدينة بثانية ونصف) تُصلَح مسارات من يمشي الآن
  function wRelive(){try{
    // (v36.0) من ظهر قبل بناء المربعات (مثل الخارج من باب الجامع z٣٫٧٥) قد يكون واقفًا على الجدار ⇒ خطوة نحو نقطته التالية إلى أول مربع فارغ، ثم يُعاد مساره
    const unstick=(P,n)=>{if(n&&wBad(P.position.x,P.position.z)){const q=wSnapTo([P.position.x,P.position.z],n);P.position.x=q[0];P.position.z=q[1]}};
    life.walkers.forEach(w=>{if(w.pts&&w.pts.length&&!w.bus&&!(w.k>0)){unstick(w.P,w.pts[0]);w.pts=wRoute([[w.P.position.x,w.P.position.z]].concat(w.pts)).slice(1)}});
    life.peds.forEach(P=>{const u=P.userData.u;if(u&&u.pts&&u.pts.length){unstick(P,u.pts[0]);u.pts=wRoute([[P.position.x,P.position.z]].concat(u.pts)).slice(1)}});
    // (v35.5) الواقفون في أماكنهم (حرّاس القصر، الشرطي): إن كان مكانهم على مربع مسدود (بين الورد، لاصقًا بالجدار) يُزاحون لأقرب مربع فارغ
    life.g.children.forEach(P=>{const u=P.userData||{};if(u.act==='guards'&&u.pw){u.pw.w=u.pw.w.map(q=>wSnap(q));if(u.pw.w.length<2){P.position.x=u.pw.w[0][0];P.position.z=u.pw.w[0][1]}else{const q=wSnap([P.position.x,P.position.z]);P.position.x=q[0];P.position.z=q[1]}} /* (v35.9) حارس الليل الذي يذرع خطواته: مكانه الأول كان داخل عمود البوابة */
      else if(u.act==='police'){const q=wSnap([P.position.x,P.position.z]);P.position.x=q[0];P.position.z=q[1]}});
    // (v35.9) الأغنام: مكانها الأول (دائرة حول المرعى) قد يقع على شجرة أو سياج ⇒ إلى أقرب فارغ (الكلب يدور وحده)
    S.children.forEach(F=>{if(F.userData&&F.userData.act==='sheep')F.children.forEach((G,i)=>{if(i<11&&(G.position.x||G.position.z)&&wBad(G.position.x,G.position.z)){const q=wSnap([G.position.x,G.position.z]);G.position.x=q[0];G.position.z=q[1]}})});
    // (v35.8) الطفل واقف عند باب بيته (أول فتح المدينة) ومكان الباب على مربع مسدود (بوابة السور) ⇒ خطوة إلى أقرب فارغ
    if(!path.length&&!drv&&wBad(kid.position.x,kid.position.z)){const q=wSnap([kid.position.x,kid.position.z]);kid.position.x=q[0];kid.position.z=q[1];try{at=here()}catch(e){}}
    // (v38.4) وإن كان واقفًا في جيب مغلق (بين باب البيت والورد والأعمدة) لا يُوصَل منه إلى الرصيف ⇒ يخرج إلى أول مربع فارغ بعده نحو الرصيف
    if(!path.length&&!drv&&Math.abs(kid.position.x)>2.2){const kx=kid.position.x,kz=kid.position.z,sx=kx<0?-2.5:2.5;let ok=null;try{ok=wAstar([kx,kz],wSnap([sx,kz]))}catch(e){}
      if(!ok){let pb=0;for(let d=.1;d<=Math.abs(sx-kx)+.01;d+=.1){const x=kx+Math.sign(sx-kx)*d;if(wBad(x,kz))pb=1;else if(pb){kid.position.x=x+Math.sign(sx-kx)*.15;WST.kpocket=(WST.kpocket||0)+1;try{at=here()}catch(e){}break}}}}
    wKid()}catch(e){}}
  function card(html,btns){const c=ui.card;if(!html){c.classList.remove('on');return}c.innerHTML=html+(btns?`<div class="row">${btns.map((b,i)=>`<button data-i="${i}" class="${b[2]||''}">${b[0]}</button>`).join('')}</div>`:'');
    c.classList.add('on');c.querySelectorAll('button').forEach(b=>b.onclick=()=>{const f=btns[+b.dataset.i][1];card('');f&&f()})}
  // نجوم وقلوب تتطاير حول الطفل عند الفرح
  function burst(){const C=[0xffd23f,0xff6fb5,0x4fc3ff,0x7be37b,0xffffff];for(let i=0;i<16;i++){const s=new T.Mesh(new T.OctahedronGeometry(.16),new T.MeshBasicMaterial({color:C[i%5],transparent:true}));
    s.position.set(fX(kid.position.x),1.4,kid.position.z);const a=i/16*Math.PI*2;s.userData={k:0,v:new T.Vector3(Math.cos(a)*2.2,2.5+Math.random()*1.5,Math.sin(a)*2.2)};S.add(s);sparks.push(s)}}
  function jewels(n){try{if(!V)dispatchEvent(new Event('m3deed'))}catch(e){}joyT=1.1;burst();bloomAdd();bloomPop();try{Deco.addJ(n)}catch(e){}try{tone(988,.08,'triangle',.1);setTimeout(()=>tone(1318,.12,'triangle',.1),110)}catch(e){}
    const f=document.createElement('div');f.className='m3fly';f.textContent='💎 +'+arn(n);ov.appendChild(f);setTimeout(()=>f.remove(),1500);showJ()}
  // (v11.7) «سعادة مدينتي» أعلى المدينة: ترتفع بالأعمال الصالحة اليوم وتنخفض إذا غاب الطفل (wajiha.js)
  function drawHp(){const el=ov.querySelector(".m3hp");if(!el||!window.Wajiha)return;const h=Wajiha.happy();
    const m=h>=100?["😄","مدينتك سعيدة جدًا! أكملتَ واجبات اليوم"]:h>=70?["🙂","مدينتك تنتظر بقية واجباتك"]:h>=40?["😐","مدينتك حزينة قليلًا، أكمل واجباتك"]:["😢","مدينتك حزينة اليوم! أكمل واجباتك لتفرح"];
    el.title=m[1];el.setAttribute('aria-label','سعادة مدينتي '+h+'٪');el.setAttribute('role','button');el.style.cursor='pointer';el.innerHTML=`<span class="e">${m[0]}</span><b>${arn(h)}٪</b>`;el.onclick=hpCard}
  // (v34.1) لمس السعادة: واجبات اليوم ✅/⬜ وزرّ لأول واجب ناقص
  function hpCard(){if(!window.Wajiha)return;const L=Wajiha.duties(),h=Wajiha.happy(),ms=L.filter(d=>d.f<1),dl=window.Aamal&&Aamal.dirt?Aamal.dirt():0;
    const rows=L.map(d=>`<div style="text-align:right;margin:3px 0;font-weight:700">${d.f>=1?'✅':'⬜'} ${d.e} ${d.t}${d.s?` <small>(${d.s})</small>`:''}</div>`).join('')+(dl?`<div style="text-align:right;margin:3px 0;font-weight:700;color:#b5482f">🧹 ${B('بيتك','بيتكِ')} ${B('متّسخ','متّسخ')} (−${arn(dl*8)}٪) — كل عمل صالح ينظّفه</div>`:'');
    card(`<b>${h>=100?'😄':'😢'} سعادة مدينتي اليوم: ${arn(h)}٪</b><br><small>${h>=100?`ما شاء الله! ${B('أكملتَ','أكملتِ')} كل واجبات اليوم 🌟`:'الجنة تفرح حين تكمل واجباتك. ما بقي اليوم:'}</small>${rows}`,ms.length?[[`${ms[0].e} ${B('ابدأ','ابدئي')}: ${ms[0].t.replace(/ \(.*\)/,'')}`,()=>ms[0].go()],['لاحقًا',null,'sec']]:[['حسنًا',null,'sec']])}
  // (v14.0) 🌦️ شارة صغيرة بطقس مدينة الطفل الحقيقي الآن (تظهر فقط إذا جُلب الطقس)
  function showWx(){const el=ov.querySelector('.m3wx'),w=wxNow(),c=wxCity();if(!el)return;if(!w||!c||V){el.hidden=true;return}
    const e=wThun(w)?'⛈️':wSnowy(w)?'❄️':wRainy(w)?'🌧️':w.cc>=60?'☁️':w.cc>=25?(night?'☁️':'⛅'):(night?'🌙':'☀️');
    const tx=wThun(w)?'رعد ومطر':wSnowy(w)?'ثلج':wRainy(w)?'مطر':w.cc>=60?'غائم':w.cc>=25?'غيوم قليلة':night?'صافٍ':'مشمس';
    el.hidden=false;el.innerHTML=`<span>${e}</span><b dir="ltr">${arn(w.tp)}°</b>`;el.onclick=()=>card(`<b>${e} الجوّ الآن في ${c[1]}: ${tx}، ${arn(w.tp)}°</b><br><small>مدينتك هنا تعيش نفس الجوّ الحقيقي عندكم 🌍 — إذا أمطرت عندكم تمطر هنا.<br>تتغيّر المدينة من «🕌 أوقات الأذان».<br><span style="opacity:.7">مصدر الطقس: ${w.src==='obs'?'رصد أقرب مطار (NOAA)':'Open-Meteo'}</span></small>`,[['حسنًا']])}
  wxFetch();setTimeout(showWx,50);
  const showJ=()=>{ui.j.textContent="💎 "+arn(window.Deco?Deco.j:0);drawHp()};showJ();
  const closeTo=f=>{ui.close();setTimeout(f,60)};
  const flName=()=>window.Floors?Floors.name(bFl()):'الطابق التالي',flGo=()=>closeTo(()=>{try{Floors.open()}catch(e){oldHouse('game')}});
  // (v31.3) شيء مقفول حتى يكبر البيت: بطاقة تشرح وزرّ يذهب للطابق التالي
  const flLock=(what,need)=>card(`🔒 ${what}<br>${B('تحتاج','تحتاجين')} أن يكون ${B('بيتك','بيتكِ')} <b>${FLW[need]}</b> 🏠<br><small>${B('بيتك','بيتكِ')} الآن ${arn(bFl())} من ٥ · كلما كبر ${B('بيتك','بيتكِ')} انفتحت أشياء أجمل 🤍</small>`,[['🏗️ '+B('ابنِ','ابني')+' '+flName(),()=>flGo()],['لاحقًا',null,'sec']]);
  // (v23.4) طلب صاحب التطبيق: الطفل يكمل كل واجبات جهته من الشارع (سقي، تنظيف، القطة) ثم يعبر للجهة الثانية،
  // لا يروح ويجي على الشارع لكل شغلة. نختار الأقرب في نفس الجهة أولًا، والجهة الثانية عليها «غرامة» كبيرة.
  const side=x=>Math.abs(x)<2.3?0:Math.sign(x);
  // (v25.0) الشيخ: ما زال يعبر كثيرًا → نتذكّر جهة الطفل (حتى لو كان على الرصيف/العبور)، وزرّ «اسقِ» أو «نظّف» لا يعبر الشارع ما دام في جهته عمل باقٍ من أي نوع
  let chSide=0;const kSide=()=>{const s2=side(kid.position.x);if(s2)chSide=s2;return chSide};
  function chores(only){const D=day(),r=[];
    if(!only||only==='t')thirsty().forEach(i=>{if(!D.tr[i]){const p=treeSpot(i);r.push({k:'t',i,x:p.x,z:p.z})}});
    if(!only||only==='l')litter().forEach(i=>{if(!D.lt[i]){const p=litSpot(i);r.push({k:'l',i,x:p.x,z:p.z})}});
    if((!only||only==='c')&&!V&&!D.cat&&S.userData.cat)r.push({k:'c',x:CAT[0],z:CAT[1]});
    const kp=kid.position,ks=kSide();
    r.forEach(c=>{const cs=side(c.x);c.d=Math.hypot(c.x-kp.x,c.z-kp.z)+(ks&&cs&&cs!==ks?80:0)});
    return r.sort((a,b)=>a.d-b.d)}
  // (v28.1) الشيخ: بعد أن يبدأ الطفل مهمّات اليوم يقف مكانه وينتظر المهمّة التالية، ولا يتجوّل حتى ينهيها كلّها
  const choreWait=()=>{try{const D=day();if(V||!(Object.keys(D.tr||{}).length||Object.keys(D.lt||{}).length||D.cat))return false;return chores().length>0}catch(e){return false}};
  const doChore=c=>{const cs=side(c.x);if(cs)chSide=cs;return c.k==='t'?A.tree(c.i):c.k==='l'?A.litter(c.i):A.cat()};
  // زرّ نوع معيّن: إن كان أقربه في الجهة الأخرى وفي جهتنا عمل آخر، نكمل جهتنا أولًا
  function sideFirst(c,want){if(!c)return false;const ks=kSide(),cs=side(c.x);if(!ks||!cs||cs===ks)return false;
    const here=chores().filter(o=>side(o.x)===ks);if(!here.length)return false;const h=here[0];
    card(`🚸 ${want} في الجهة الثانية من الشارع.<br><small>${B('أكمل','أكملي')} أعمال جهتك أولًا، ثم ${B('اعبر','اعبري')} الشارع مرة واحدة 👍</small>`,
      [[CHL[h.k].replace('التالية','هنا').replace('الشجرة هنا','اسقِ الشجرة هنا'),()=>follow(()=>doChore(h))],[B('اعبر','اعبري')+' الآن',()=>follow(()=>doChore(c)),'sec']]);return true}
  const CHL={t:'💧 الشجرة التالية',l:'🧹 النفايات التالية',c:'🐱 اسقِ القطّة'};
  // (v23.7) 👑 بعد القصر: إظهار المرحلة المبنيّة مسبقًا (بلا إعادة بناء = بلا تعليق)، وإن لم تكن جاهزة نعيد البناء مرة واحدة
  function nxShow(key){const N=S.__nx||{},E=N[key];if(!E){refresh();return}const C=N[key+'c'];if(C)C.visible=false;E.visible=true;delete N[key];delete N[key+'c'];ZS=null;OB=null;shF=999;grdSoon()}
  // تجهيز رسم المراحل المخفيّة مسبقًا أثناء فتح المدينة، حتى لا «يتعلّم» الهاتف رسمها لحظة ظهورها فيتوقّف
  function preNX(){const N=S.__nx||{},L=Object.keys(N).filter(k=>!/c$/.test(k)).map(k=>N[k]);if(!L.length)return;try{L.forEach(E=>E.visible=true);R.compile(S,cam)}catch(e){}L.forEach(E=>E.visible=false)}
  const tdS=()=>new Date().toDateString();
  const SDN={w:{e:'💧',n:'سبيل الماء',why:'سبيل يشرب منه العطشان والمارّ والعامل في الحرّ 💧',fin:'💧 <b>اكتمل سبيل الماء!</b><br><small>الآن يشرب منه الناس والمارّة… وكلّما شرب أحدٌ كان لك أجر بإذن اللَّه 🤍<br>هذه <b>صدقة جارية</b>: خيرٌ يبقى بعدك 💎 +٢٠</small>',done:'💧 الناس يشربون من سبيلك ويدعون لك 🤍<br><small>سقي الماء من أعظم الصدقات</small>'},
    y:{e:'🧸',n:'روضة الخير',why:'روضة مجّانية يتعلّم فيها أطفال العائلات الفقيرة ويلعبون، فيها كتب وألوان وأراجيح 🧸',fin:'🧸 <b>اكتملت روضة الخير!</b><br><small>صار لأطفال العائلات الفقيرة روضةٌ مجّانية يتعلّمون فيها ويلعبون بالأراجيح 🤍<br>تعليم الصغار وإسعادهم صدقةٌ جارية 💎 +٢٠</small>',done:'🧸 الأطفال يتعلّمون ويلعبون في روضتك فرحين 🤍<br><small>العلم نورٌ، ومن علّم غيره كان له مثل أجره</small>'},
    b:{e:'🍞',n:'مخبز الخير',why:'مخبز يعطي الخبز مجّانًا لكل فقير ومحتاج، فلا يبيت أحدٌ جائعًا 🍞',fin:'🍞 <b>اكتمل مخبز الخير!</b><br><small>الفقراء يأخذون الخبز الطيّب مجّانًا كل يوم 🤍<br>إطعام الطعام من أحبّ الأعمال إلى اللَّه 💎 +٢٠</small>',done:'🍞 الخبّاز يعطي الخبز للمحتاجين 🤍<br><small>لا تُسرف في الطعام، وأطعم الجائع</small>'},
    f:{e:'🛖',n:'المضيف',why:'مضيف من القصب مثل مضايف أهلنا في الجنوب: يستريح فيه الضيف والمسافر، ويُقدَّم له الماء والقهوة 🛖',fin:'🛖 <b>اكتمل المضيف!</b><br><small>صار للضيوف والمسافرين مكانٌ يرتاحون فيه، وقهوة ودِلال 🤍<br>إكرام الضيف من أخلاق المسلم 💎 +٢٠</small>',done:'🛖 الضيوف يرتاحون في مضيفك ويشربون القهوة 🤍<br><small>إكرام الضيف من الإيمان</small>'}};
  function sdStep(k){const lv=sdLv(k);SD[k]={n:lv+1,d:tdS()};sdsv();busy=1;let i=0;try{lookPt(SDP[k][0],SDP[k][1])}catch(e){}card(`👷 العمّال يبنون ${SDN[k].n}… 🔨`);
    const tk=setInterval(()=>{i++;card(`👷 العمّال يبنون ${SDN[k].n}… ${'🧱'.repeat(i)}`);try{tone(440+i*60,.08,'square',.05)}catch(e){}if(i<3)return;clearInterval(tk);busy=0;
      nxShow('s'+k);jewels(lv+1>=3?20:5);try{Aamal.grow('akhlaq')}catch(e){}try{Deco.pub()}catch(e){}
      if(lv+1>=3){try{confetti()}catch(e){}card(SDN[k].fin,[['الحمد لله',null]])}
      else card(`✔ ${B('أنهيتَ','أنهيتِ')} الخطوة ${arn(lv+1)} من ٣ · ${SDN[k].e} ${SDN[k].n} 💎 +٥<br><small>البنّاؤون يرتاحون الآن… ${B('تعال','تعالي')} غدًا للخطوة التالية 🤍</small>`,[['حسنًا',null,'sec']])},800)}
  // 🏠 (v32.0) دار الأيتام: العلامة فوقها (🎁 عطاء اليوم · 🤍 زيارة · 🔨 طابق جديد)، ورفع طابق بلا إعادة بناء المدينة
  function ytMkUp(){const mg=S.userData.ytMk;if(!mg)return;const lv=ytLv(),T0=tdS(),dy=!night&&!sleeping,w=[lv>0&&YT.c!==T0,lv<YTM&&YT.d!==T0&&!ADMF(),lv>0&&YT.v!==T0&&dy],k=w[0]?0:w[2]?2:w[1]?1:-1,y=lv?.3+lv*1.9+1.4:3.8;
    mg.forEach((m,i)=>{m.visible=i===k;m.position.set(2.2,y,0);m.userData.y=y})}
  function ytUp(){const n=ytLv()+1;YT.f=n;YT.d=tdS();ytsv();busy=1;let i=0;try{lookPt(YTP[0],YTP[1])}catch(e){}card(`👷 العمّال يبنون الطابق ${arn(n)} من دار الأيتام… 🔨`);
    const tk=setInterval(()=>{i++;card(`👷 العمّال يبنون الطابق ${arn(n)} من دار الأيتام… ${'🧱'.repeat(i)}`);try{tone(440+i*60,.08,'square',.05)}catch(e){}if(i<3)return;clearInterval(tk);busy=0;
      nxShow('yt');jewels(5);try{confetti()}catch(e){}try{Aamal.grow('akhlaq')}catch(e){}try{Deco.pub()}catch(e){}ytMkUp();
      card(`🎉 <b>${n>=YTM?'اكتملت دار الأيتام بطوابقها الخمسة!':'اكتمل الطابق '+arn(n)+' من دار الأيتام!'}</b> 💎 +٥<br><small>صار للأطفال الأيتام مكانٌ أوسع يعيشون فيه بفرح 🤍<br>${n>=2?'🧱 وسور الدار صار أجمل من قبل ✨<br>':''}والآن تعطيك الدار <b>كل يوم 💎 ${arn(ytJ(n))}</b>${n<YTM?' · ومع الطابق التالي 💎 '+arn(ytJ(n+1)):''}</small>`,
        [['🏠 الدار',()=>A.yatim(1)],['الحمد لله',null,'sec']])},800)}
  const PLN=['','👑 القصر','👑 القصر الذهبي','✨ قصر الأنوار'];
  function palUp(){const nl=palLv()+1;QS.lv=nl;QS.lt=tdS();qsv();busy=1;let i=0;try{lookPt(SPOT.home[0]-2,SPOT.home[1])}catch(e){}
    const tk=setInterval(()=>{i++;card(`👷 العمّال يرفعون ${B('قصرك','قصركِ')}… ${'✨'.repeat(i)}`);try{tone(520+i*70,.08,'sine',.06)}catch(e){}if(i<3)return;clearInterval(tk);busy=0;
      nxShow('p'+nl);jewels(20);try{confetti()}catch(e){}try{Aamal.grow('akhlaq')}catch(e){}try{Deco.pub()}catch(e){}
      card(nl===2?`🎉 <b>صار ${B('قصرك','قصركِ')} «القصر الذهبي»!</b><br><small>بوابة ذهبية كبيرة، ومسلّتان ذهبيتان، ونافورة أعلى ⛲ · 💎 +٢٠</small>`:`🎉 <b>صار ${B('قصرك','قصركِ')} «قصر الأنوار»!</b><br><small>أضواء على السطح والقبّة والأبراج، ورايات وأعلام ✨ · 💎 +٢٠</small>`,[['الحمد لله',null]])},800)}
  function jnChk(){let wb=0,pd=0,hz=0;try{wb=(typeof state!=='undefined'&&state.wird&&state.wird.best)|0}catch(e){}
    try{const P=(window.Aamal&&Aamal.d&&Aamal.d.pray)||{};pd=Object.values(P).filter(a=>Array.isArray(a)&&a.filter(Boolean).length>=5).length}catch(e){}
    try{const d=(JSON.parse(localStorage.getItem('usul5_hifz_v1')||'{}')||{}).done||{};hz=Object.values(d).filter(Boolean).length}catch(e){}
    const sn=SDL.filter(k=>sdLv(k)>=3).length;
    return [[palLv()>=3,'✨ قصر الأنوار (الدرجة الثالثة للقصر)'],[sn>=4,`🤲 الصدقات الجارية الأربع في حيّ الخير (${arn(sn)} من ٤)`],[wb>=7,`📅 الورد اليومي ٧ أيام متتالية (أفضل سلسلة لك: ${arn(wb)})`],
      [pd>=7,`🕌 ٧ أيام ${B('صلّيتَ','صلّيتِ')} فيها الصلوات الخمس ${B('وسجّلتها','وسجّلتِها')} (${arn(Math.min(pd,7))} من ٧)`],[hz>=3,`📖 ٣ سور محفوظة في «أنا حافظ صغير» (${arn(Math.min(hz,3))} من ٣)`]]}
  function jnGo(){QS.jn=Date.now();qsv();busy=1;let i=0;try{lookPt(SPOT.home[0]-2,SPOT.home[1])}catch(e){}
    const tk=setInterval(()=>{i++;card(`🌿 ${'✨'.repeat(i)}`);try{tone(600+i*90,.12,'sine',.06)}catch(e){}if(i<4)return;clearInterval(tk);busy=0;
      nxShow('pj');jewels(100);try{confetti()}catch(e){}try{Aamal.grow('akhlaq')}catch(e){}try{Deco.pub()}catch(e){}
      card(`🌿 <b>مبارك! صار ${B('قصرك','قصركِ')} «قصرًا في الجنة»</b><br><small>أنهار من ماء ولبن وعسل تجري بين الأشجار، وجسور ذهبية، وأنوار تطفو حوله 🤍<br>هذا جزاء المداومة على الخير… نسأل اللَّه أن يجعلنا من أهل الجنة 🤲 · 💎 +١٠٠</small>`,[['اللهم آمين 🤲',null]])},800)}
  function nextBtn(){const c=chores()[0];return c?[[CHL[c.k],()=>follow(()=>doChore(c))],['حسنًا',null,'sec']]:[['الحمد لله',null]]}
  // الأعمال
  const A={
    mosque(){const p=prayerNow(),D=day();go(door('m'),()=>{
      if(!(mLvs().m)){card(`🕌 هنا أرض الجامع. ${B('ابنِ','ابني')} الجامع أولًا ${B('بصلاتك','بصلاتكِ')} الحقيقية لتدخله 🤍`,[['ابنِ الجامع',()=>Madina.part('m')],['حسنًا',null,'sec']]);return}
      if(p&&!D.pr[p]){D.pr[p]=1;dsv();enter(()=>{jewels(10);card(`🕌 حان وقت صلاة ${PNAME[p]}! ${B('دخلتَ','دخلتِ')} الجامع 💎 +١٠<br><small>الآن ${B('قم وصلِّ','قومي وصلّي')} صلاتك الحقيقية، ثم ${B('سجّلها','سجّليها')} 🤲</small>`,[['🤲 '+B('سأصلّي الآن','سأصلّي الآن'),()=>closeTo(()=>window.Salah&&Salah.openPray())],['لاحقًا',null,'sec']])});return}
      if(p){card(`🕌 ${B('زرتَ','زرتِ')} الجامع في صلاة ${PNAME[p]} ✔<br><small>هل ${B('صلّيتَ','صلّيتِ')}؟ ${B('سجّل','سجّلي')} صلاتك في «وضوئي وصلاتي»</small>`,[['🤲 سجلّ صلاتي',()=>closeTo(()=>window.Salah&&Salah.openPray())],['حسنًا',null,'sec']]);return}
      const n=nextPrayer();card(`🕌 الجامع ينتظرك${n?`<br><small>الأذان القادم: صلاة ${PNAME[n.p]} الساعة ${pHM(n.t)} ⏰<br>${B('تعال','تعالي')} وقت الأذان ${B('وخذ','وخذي')} 💎١٠</small>`:''}`,[['حسنًا',null,'sec']])})},
    water(){const c=chores('t')[0],i=c?c.i:null;if(sideFirst(c,'🌳 الأشجار العطشى الباقية'))return;if(i==null){card(`🌳 كل الأشجار شربت اليوم! ${B('أحسنت','أحسنتِ')} 💚<br><small>${B('تعال','تعالي')} غدًا، ستعطش أشجار جديدة</small>`,[['حسنًا',null,'sec']]);return}A.tree(i)},
    tree(i){const D=day();if(D.tr[i]||!thirsty().includes(i)){card('🌳 هذه الشجرة ليست عطشى الآن 💚');setTimeout(()=>card(''),1800);return}
      go(treeSpot(i),()=>{D.tr[i]=1;dsv();splash(S.userData.trees[i]);jewels(2);
        const left=thirsty().filter(k=>!D.tr[k]).length;card(`💧 ${B('سقيتَ','سقيتِ')} الشجرة فكبرت وفرحت! 🌳${left?`<br><small>باقي ${arn(left)} ${left==1?'شجرة عطشى':'أشجار عطشى'} (عليها 💧)</small>`:'<br><small>كل الأشجار شربت اليوم 💚</small>'}`,nextBtn());unmark(S.userData.trees[i])})},
    // (v41.8) الشيخ: «الزبالة لمن يشيلها لازم يرميها بسلّة مهملات» ⇒ ينحني ويرفعها، يحملها بيده، يمشي إلى السلّة القريبة ويرميها فيها
    litter(i){const D=day();if(D.lt[i]||carry)return;go(litSpot(i),()=>{busy=1;const G=(S.userData.lit||[])[i];if(G)faceTo(fXi(G.position.x),G.position.z,2);kid.userData.bend=1;
      setTimeout(()=>{unput(G);{const ar=kid.userData.arms&&kid.userData.arms[1];if(ar&&kidTrash.parent!==ar){ar.add(kidTrash);kidTrash.position.set(0,-.6,.06);kidTrash.scale.set(1.5,1.3,1.6)}}kidTrash.visible=true;kid.userData.bend=0;life.say(kid,'بسم اللَّه 🧹',1.6,2.4)},650);
      setTimeout(()=>{busy=0;carry=1;const [bx,bz]=binP(i),dz=bz>LITTER[i][1]?-.62:.62;path=[[bx,bz+dz]];at={x:bx,z:bz+dz,via:null,ch:1};wander=false;card('🗑️ '+B('أوصلها','أوصليها')+' إلى سلّة المهملات…');
        onArrive=()=>{busy=1;faceTo(bx,bz,3);kid.userData.toss=1;setTimeout(()=>{kidTrash.visible=false;kid.userData.toss=0;burst()},450);setTimeout(()=>{busy=0;carry=0;D.lt[i]=1;dsv();jewels(1);
      const left=litter().filter(k=>!D.lt[k]).length;card(`🧹 ${B('رفعتَ','رفعتِ')} النفايات ${B('ورميتَها','ورميتِها')} في سلّة المهملات 🗑️<br><small>${left?`باقي ${arn(left)} في الطرق (عليها 🧹)`:'مدينتك نظيفة جميلة! ✨'}</small>`,nextBtn())},900)};try{wKid()}catch(e){}},1200)})},
    clean(){const c=chores('l')[0],i=c?c.i:null;if(sideFirst(c,'🧹 النفايات الباقية'))return;if(i==null){card(`✨ ${B('مدينتك','مدينتكِ')} نظيفة اليوم! ${B('أحسنت','أحسنتِ')} 💚`,[['حسنًا',null,'sec']]);return}A.litter(i)},
    // (v15.7) 👋 سلّم على أقرب جار (أو ردّ على من يسلّم عليك الآن)
    salamNear(){const ps=life.peds,kp=kid.position;let bi=-1,bd=1e9;ps.forEach((P,i)=>{const u=P.userData.u;if(!P.visible||u.fade||u.trip<0&&!u.shep)return;const d=Math.hypot(P.position.x-kp.x,P.position.z-kp.z)-(u.greet>0?1e3:0);if(d<bd){bd=d;bi=i}});
      if(salWait()!==0){salNo();return}if(bi<0){card(`🙂 لا أحد في الشارع الآن… ${B('انتظر','انتظري')} قليلًا حتى يمرّ أحد الجيران 👋`);setTimeout(()=>card(''),2400);return}A.salam(bi)},
    cat(){const D=day();if(D.cat)return;go(door('s'),()=>{busy=1;card(`🥛 ${B('ملأتَ','ملأتِ')} الإناء من السبيل…`);setTimeout(()=>{busy=0;go({x:CAT[0]-.2,z:CAT[1]+1.3,via:null,ch:1},()=>{D.cat=1;dsv();jewels(3);
      unput(S.userData.cat);S.userData.cat=null;card(`🐱 شربت القطة وقالت: مياو! شكرًا 🤍<br><small>الرحمة بالحيوان من الأخلاق الجميلة</small>`,nextBtn())})},1200)})},
    school(){go(door('q'),()=>card(`🏫 مدرسة القرآن: هيّا ${B('احفظ','احفظي')} سورة مع الشيخ عبد الباسط ⭐`,[['⭐ أنا حافظ صغير',()=>closeTo(()=>{const b=document.getElementById('openHifz');b&&b.click()})],['لاحقًا',null,'sec']]))},
    // (v11.8) 🎒 مدرستي: الذهاب للمدرسة مرة في اليوم 💎5، ثم دعوة لدرس حقيقي من الكتاب
    mySchool(){if(inSchool){schoolCard();return}const h=hourNow();
      {const L=[['📚 دروس الكتاب',()=>closeTo(()=>{const b=document.getElementById('wjDurBtn');b&&b.click()})],['حسنًا',null,'sec']];
       card(!schoolDay()?`🎒 اليوم عطلة، لا دوام في المدرسة 🌞${(()=>{const w=natNow()||{t:parkWhy()};return w&&w.t?'<br><b>'+w.t+'</b>':''})()}<br><small>الدوام في أيام الدراسة من ٨ صباحًا إلى ١٢ ظهرًا · ${B('تعلّم','تعلّمي')} درسًا من البيت 📚</small>`
         :h<7.75?`🎒 الدوام يبدأ الساعة ٨ صباحًا 🔔<br><small>${B('ستذهب','ستذهبين')} إلى المدرسة وحدك حين يحين الوقت</small>`
         :`🎒 انتهى دوام اليوم 🔔<br><small>الدوام غدًا من ٨ صباحًا إلى ١٢ ظهرًا إن شاء الله · ${B('راجع','راجعي')} درسك الآن 📚</small>`,L);return}
      const D=day();go(door('sc'),()=>{
      if(!D.sch){D.sch=1;dsv();enter(()=>{jewels(5);card(`🎒 ${B('وصلتَ','وصلتِ')} إلى ${B('مدرستك','مدرستكِ')}! 💎 +٥<br><small>طلب العلم من أجمل الأعمال، ${B('تعلّم','تعلّمي')} اليوم درسًا جديدًا 📚</small>`,
        [['📚 دروس الكتاب',()=>closeTo(()=>{const b=document.getElementById('wjDurBtn');b&&b.click()})],['حسنًا',null,'sec']])});return}
      card(`🎒 ${B('ذهبتَ','ذهبتِ')} إلى المدرسة اليوم ✔<br><small>${B('تعال','تعالي')} غدًا ${B('وخذ','وخذي')} 💎٥ مرة أخرى</small>`,[['📚 دروس الكتاب',()=>closeTo(()=>{const b=document.getElementById('wjDurBtn');b&&b.click()})],['حسنًا',null,'sec']])})},
    // (v12.1) 👋 السلام: الطفل يُلقي السلام على جاره، أو يردّ على من سلّم عليه ← «هذا عمل صالح» (💎1، حتى ٥ مرات يوميًا)
    salam(i){const P=life.peds[i];if(!P||!P.visible)return;const u=P.userData.u,greeted=u.greet>0,she=u.kind==='woman';if(!greeted&&salWait()!==0){salNo();return}u.hold=14;
      const px=P.position.x,pz=P.position.z,to=u.kind==='shep'?{x:px+1.1,z:pz,via:VN()}:Math.abs(px)<4.5?(px<0?{x:-2.3,z:pz-.9,via:null}:{x:2.3,z:pz-.9,via:null}):Math.abs(Math.abs(pz)-4.8)<1.2?{x:px-sign(px)*.9,z:sign(pz)*4.6,via:sign(pz)*4.6}:{x:px+(px<0?1:-1),z:pz,via:null};
      const who=she?'جارتك':u.kind==='kid'?B('صديقك','صديقتك'):'جارك',rel=()=>{u.hold=Math.min(u.hold,1.5)};
      const RD='وعليكم السلام ورحمة الله وبركاته';
      const reply=()=>{life.endGreet(i);life.say(kid,RD,3.5,2.4);setTimeout(()=>{life.say(P,'بارك اللَّهُ فيك'+yaN()+' 🤍',3,u.h);reward('rd');rel()},700)};
      go(to,()=>{u.hold=Math.max(u.hold,9);faceTo(P.position.x,P.position.z,9);if(greeted){card(`👋 ${she?'قالت':'قال'} لك ${who}: «السلام عليكم»<br><small>بماذا ${B('تردّ','تردّين')}؟</small>`,
          [[RD,reply],['مرحبا 🙂',()=>card(`🤍 الأجمل أن ${B('تردّ','تردّي')} بتحية الإسلام`,[[RD,reply]]),'sec']]);return}
        card(`🙂 هذا ${who}… ${B('سلّم','سلّمي')} ${she?'عليها':'عليه'}`,[['👋 السلام عليكم',()=>{life.say(kid,'السلام عليكم 👋',3,2.4);
          setTimeout(()=>{life.say(P,RD+yaN(),3.5,u.h);reward('sl');rel()},1300)}],['لاحقًا',rel,'sec']])})},
    // (v12.1) 🐄 المزرعة: إطعام البقر، إطعام الدجاج، سقي الحيوانات — كلٌّ مرة يوميًا 💎2
    farm(k){const D=day(),F=D.fm=D.fm||{},ks=['cow','hen','wat'];if(!k||k==='any')k=ks.find(x=>!F[x]);
      const FD={cow:{btn:'🌾 '+B('أطعم','أطعمي')+' البقر',doing:`🌾 ${B('تضع','تضعين')} العلف للبقرات…`,done:'🐄 أكلت البقرات وقالت: مووو! شكرًا',full:'🐄 البقرات شبعانة اليوم 💚'},
        hen:{btn:'🌽 '+B('أطعم','أطعمي')+' الدجاج',doing:`🌽 ${B('تنثر','تنثرين')} الحَبّ للدجاج…`,done:'🐔 فرح الدجاج وقال: كو كو كو!',full:'🐔 الدجاج شبعان اليوم 💚'},
        wat:{btn:'💧 '+B('اسقِ','اسقي')+' الحيوانات',doing:`💧 ${B('تملأ','تملئين')} حوض الماء…`,done:'💧 شربت الحيوانات الماء البارد',full:'💧 الحوض مليء بالماء اليوم 💚'}};
      if(!k){card(`🐄 كل حيوانات ${B('مزرعتك','مزرعتكِ')} أكلت وشربت اليوم! ${B('أحسنت','أحسنتِ')} 💚<br><small>${B('تعال','تعالي')} غدًا ${B('لترعاها','لترعيها')} من جديد</small>`,[['حسنًا',null,'sec']]);return}
      if(F[k]){card(FD[k].full);setTimeout(()=>card(''),1800);return}
      go(FARM_IN,()=>{busy=1;card(FD[k].doing);setTimeout(()=>{busy=0;F[k]=1;dsv();jewels(2);if(k==='wat'){const w=S.userData.fmW;if(w){w.wl.material=w.m;w.wl.position.y=w.y;unmark(w.mk)}}const left=ks.filter(x=>!F[x]);
        card(`${FD[k].done} 💎 +٢<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الرحمة بالحيوان ورعايته من أخلاق المسلم 🤍</small>`,
          left.length?[[FD[left[0]].btn,()=>A.farm(left[0])],['حسنًا',null,'sec']]:[['الحمد لله',null]])},1300)})},
    // ===== (v13.7) 🦆 إطعام البطّ، 🏪 آداب السوق، ⛲ النافورة، 👴 مساعدة جدّو =====
    ducks(){const D=day();if(D.duck){card(`🦆 البطّ شبعان اليوم 💚<br><small>${B('تعال','تعالي')} غدًا ${B('وأطعمه','وأطعميه')} من جديد</small>`,[['حسنًا',null,'sec']]);return}
      go({x:FBX+1.8,z:RVZ-RVW/2-.5,via:null},()=>{busy=1;const call=S.userData.duckCall;if(call){call.x=FBX+1.8;call.z=RVZ-1;call.on=8}
        card(`🍞 ${B('ترمي','ترمين')} فتات الخبز في الماء… البطّ قادم! 🦆`);
        for(let i=0;i<12;i++){const d=new T.Mesh(new T.SphereGeometry(.05,5,4),new T.MeshStandardMaterial({color:0xe0b070}));d.position.set(FBX+1.8+(Math.random()-.5)*1.6,1.4+Math.random()*.6,RVZ-.8+(Math.random()-.5)*.6);S.add(d);drops.push(d)}
        setTimeout(()=>{busy=0;D.duck=1;dsv();jewels(2);const m=S.userData.duckMark;if(m)m.visible=false;
          card(`🦆 أكلت البطّة وصغارها وقالوا: كواك كواك! شكرًا 💎 +٢<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الرحمة بالحيوان من أخلاق المسلم 🤍</small>`,[['الحمد لله',null]])},2800)})},
    mk(k){const D=day();D.mk=D.mk||{};const P=life.sellers[k],z=(MKT.find(m=>m[0]===k)||[])[1];if(z==null)return;
      if(night||sleeping){card(`🌙 السوق مغلق الآن… ${B('تعال','تعالي')} في النهار 🏪`);setTimeout(()=>card(''),2000);return}
      const say=(o,t,h)=>life.say(o,t,3,h||2.3),done=(msg,lesson,n)=>{const first=!D.mk[k];D.mk[k]=1;dsv();if(first)jewels(n);else{joyT=1.1;burst()}
        const m=S.userData.mkMark&&S.userData.mkMark[k];if(m)m.visible=false;
        card(`${msg}${first?` 💎 +${arn(n)}`:''}<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>${lesson}</small>`,[['الحمد لله',null]])};
      go({x:MKX+.15,z,via:null},()=>{if(P)say(P,'السلام عليكم 👋');
        if(k==='bak'){const RQ='وعليكم السلام، أريد خبزًا من فضلك 🙏',ok=()=>{say(kid,'أريد خبزًا من فضلك',2.4);setTimeout(()=>{if(P)say(P,'تفضّل، خبز حارّ 🍞');
              card(`🍞 أعطاك الخبّاز خبزًا حارًّا طيّبًا`,[['شكرًا، جزاك الله خيرًا 🤍',()=>{say(kid,'جزاك الله خيرًا 🤍',2.4);done(`🍞 ${B('شكرتَ','شكرتِ')} الخبّاز بأدب`,'«من فضلك» و«شكرًا» والكلمة الطيبة من آداب المسلم 🤍',1)}]])},1200)};
          card(`🍞 الخبّاز: السلام عليكم! ماذا ${B('تريد','تريدين')}؟`,[[RQ,ok],['أعطني خبزًا!',()=>card(`🤍 الأجمل أن ${B('تردّ','تردّي')} السلام ${B('وتقول','وتقولي')} «من فضلك»`,[[RQ,ok]]),'sec']])}
        if(k==='fru'){const ret=()=>{say(kid,'يا عمّ، أعطيتني مالًا زائدًا',2.4);setTimeout(()=>{if(P)say(P,'بارك الله فيك، ما أصدقك! 🌟');done(`💰 ${B('أرجعتَ','أرجعتِ')} المال الزائد للبائع`,'الصدق والأمانة من أجمل أخلاق المسلم 🤍',2)},1300)};
          card(`🍊 ${B('اشتريتَ','اشتريتِ')} برتقالًا… لكن البائع أخطأ وأعطاك دينارًا زائدًا! 💰<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['أرجعه له، ليس لي ✋',ret],['آخذه وأسكت',()=>card(`🤍 المال الزائد ليس لنا، والمسلم صادق وأمين`,[['أرجعه له ✋',ret]]),'sec']])}
        if(k==='swe'){const share=()=>{say(kid,'تفضّل، نصفها لك 🍬',2.4);setTimeout(()=>done(`🍬 ${B('شاركتَ','شاركتِ')} صديقك الحلوى ففرح كثيرًا`,'الكرم والمشاركة يزرعان المحبة بين الناس 🤍',1),1200)};
          card(`🍬 ${B('اشتريتَ','اشتريتِ')} حلوى لذيذة… وصديقك بجانبك ينظر إليها 👀`,[['أعطيه نصفها 🤝',share],['آكلها وحدي',()=>card(`🤍 ما رأيك أن ${B('تشاركه','تشاركيه')}؟ الهدية تزرع المحبة`,[['أعطيه نصفها 🤝',share]]),'sec']])}})},
    // (v13.8) 🐑 زيارة المرعى
    sheep(){go({x:FLK[0]+4.2,z:FLK[1]-3.6,via:VN()},()=>card(`🐑 الأغنام ترعى العشب مع الراعي وكلبه… ماااع! 🐕<br><small>الرفق بالحيوان ورعايته من أخلاق المسلم 🤍<br>${B('سلّم','سلّمي')} على الراعي إذا رأيته 👋</small>`,[['حسنًا',null,'sec']]))},
    plaza(){go({x:PLZ[0]-.6,z:3.75,via:4.6},()=>{const p=S.userData.pigeons;if(p&&p.fly<=0)p.fly=6;
      card(`⛲ ${B('وصلتَ','وصلتِ')} ساحة النافورة… وطار الحمام! 🕊️<br><small>الماء نعمة من الله، نشربه ولا نُسرف فيه 💧</small>`,[['حسنًا',null,'sec']])})},
    elder(){const D=day(),E=life.elder;if(!E.visible)return;
      if(D.eld){card(`👴 جدّو في بيته يدعو لك 🤲`);setTimeout(()=>card(''),1800);return}
      go({x:E.position.x-1,z:E.position.z,via:null},()=>{life.say(E,'السلام عليكم يا '+B('ولدي','ابنتي'),3,2.4);
        card(`👴 جدّو يحمل كيسين ثقيلين من السوق، وبيته بعيد خلف النهر…`,[['🤝 أساعدك يا جدّي',()=>{escort=1;kidSp=1.3;
          card(`🚶 ${B('تحمل','تحملين')} الأكياس ${B('وتمشي','وتمشين')} مع جدّو بهدوء…`);
          go({x:-4.3,z:NBZ,via:null},()=>{escort=0;kidSp=KSP0;busy=0;D.eld=1;dsv();jewels(3);life.say(E,'جزاك الله خيرًا'+yaN()+' 🤲',3.5,2.4);
            card(`👴 جدّو: جزاك الله خيرًا يا ${B('ولدي','ابنتي')}، الله يحفظك 🤲 💎 +٣<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>احترام الكبير ومساعدته من أخلاق المسلم 🤍</small>`,[['الحمد لله',null]])});busy=1}],['لاحقًا',null,'sec']])})},
    // ===== (v14.5) 👨‍👩‍👦 بِرّ الوالدين، ⚽ الملعب، 🔥 التنّور، 🤒 الجار المريض، 🐦 العصافير، 💝 الصدقة، 🌙 القمر =====
    parents(){if(night||sleeping){card(`🌙 ${B('أبوك','أبوكِ')} و${B('أمّك','أمّكِ')} يرتاحان داخل البيت الآن… ${B('ادعُ','ادعي')} لهما: «اللَّهمّ احفظهما» 🤲`);setTimeout(()=>card(''),2600);return}
      const D=day(),br=D.br=D.br||{},L=life,ok=(k,n,msg,lesson)=>{const first=!br[k];br[k]=1;dsv();if(first)jewels(n);else{joyT=1.1;burst()}
        const left=[['s','👋 السلام عليكم يا أمّي ويا أبي'],['b','🛍️ أحمل الأغراض عن أمّي'],['h','🤲 أقبّل يد أبي']].filter(x=>!br[x[0]]);
        card(`${msg}${first?' 💎 +'+arn(n):''}`+(left.length?'':`<br><b style="color:#1fa463;font-size:18px">🌟 ${B('أنت','أنتِ')} ${B('بارّ','بارّة')} بوالديك!</b>`)+`<br><small>${lesson}</small>`,left.length?left.map(x=>[x[1],()=>act(x[0])]).concat([['لاحقًا',refresh,'sec']]):[['الحمد لله',refresh]])};
      const act=k=>{if(k==='s'){L.say(kid,'السلام عليكم يا أمّي ويا أبي 👋',3,2.4);setTimeout(()=>{L.say(L.mother,'وعليكم السلام يا '+B('حبيبي','حبيبتي')+' 🤍',3,2.3);ok('s',2,`👋 ${B('سلّمتَ','سلّمتِ')} على والديك ففرحا بك`,'السلام على الوالدين أوّل البرّ بهما 🤍')},1200)}
        if(k==='b'){L.say(kid,'عنكِ يا أمّي 🛍️',2.5,2.4);br.b=br.b||0;setTimeout(()=>{carry=1;kidBags.forEach(b=>b.visible=true);L.say(L.mother,'اللَّه يرضى عليك 🤲',3,2.3);
          setTimeout(()=>{carry=0;kidBags.forEach(b=>b.visible=false);ok('b',2,`🛍️ ${B('حملتَ','حملتِ')} الأغراض عن ${B('أمّك','أمّكِ')} وأدخلتها البيت`,'مساعدة الأمّ من أحبّ الأعمال إلى اللَّه 🤍')},1500)},600)}
        if(k==='h'){L.say(kid,'🤲',2,2.4);joyT=1.1;setTimeout(()=>{L.say(L.father,'رضي اللَّهُ عنك يا '+B('ولدي','ابنتي')+' 🤲',3.2,2.4);ok('h',2,`🤲 ${B('قبّلتَ','قبّلتِ')} يد ${B('أبيك','أبيكِ')} فدعا لك`,'احترام الوالدين وطاعتهما بابٌ إلى الجنّة 🤍')},1000)}};
      go(PALZ?{x:-2.55,z:4.6,via:null}:door('home'),()=>{const left=[['s','👋 السلام عليكم يا أمّي ويا أبي'],['b','🛍️ أحمل الأغراض عن أمّي'],['h','🤲 أقبّل يد أبي']].filter(x=>!br[x[0]]);
        if(!left.length){card(`👨‍👩‍👦 والداك يدعوان لك ويقولان: الله يحفظك 🤲<br><small>${B('برَرتَ','برَرتِ')} بهما اليوم، ${B('تعال','تعالي')} غدًا من جديد 🤍</small>`,[['الحمد لله',null]]);return}
        card(`👨‍👩‍👦 ${B('أبوك','أبوكِ')} و${B('أمّك','أمّكِ')} عند باب البيت… ${B('أمّك','أمّكِ')} تحمل أكياسًا ثقيلة 🛍️<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,left.map(x=>[x[1],()=>act(x[0])]).concat([['لاحقًا',null,'sec']]))})},
    football(){const D=day();if(night||sleeping||!footNow()){card(`⚽ الملعب فارغ الآن… ${rainNow()?'الجوّ ممطر اليوم 🌧️':'يلعب أطفال الحيّ بعد المدرسة حتى المغرب، وفي العطل من الصباح'} 🙂`);setTimeout(()=>card(''),2400);return}
      go({x:FB[0]-3.5,z:-18.5,via:null},()=>{try{life.fb.fall()}catch(e){}const help=()=>{try{life.fb.up()}catch(e){}const first=!D.fb;D.fb=1;dsv();if(first)jewels(2);else{joyT=1.1;burst()}
          card(`🤝 ${B('ساعدتَ','ساعدتِ')} اللاعب على النهوض، فقال: شكرًا يا ${B('صديقي','صديقتي')}!${first?' 💎 +٢':''}<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الروح الرياضية: نلعب بمحبّة، ونساعد من يقع، ولا نغضب إذا خسرنا 🤍</small>`,[['الحمد لله',null]])};
        card(`⚽ أطفال الحيّ يلعبون… فجأة وقع لاعبٌ من الفريق الآخر 🤕<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['🤝 أساعده على النهوض',help],['أكمل اللعب وأسجّل هدفًا',()=>card(`🤍 الهدف يستطيع أن ينتظر… الأجمل أن ${B('تساعده','تساعديه')} أوّلًا`,[['🤝 أساعده',help]]),'sec']])})},
    tannour(){const D=day();if(night||sleeping){card('🔥 التنّور بارد الآن… الجارة تخبز في النهار 🍞');setTimeout(()=>card(''),2200);return}
      if(D.tn){card(`🍞 ${B('أوصلتَ','أوصلتِ')} الخبز اليوم، وجدّو يدعو لك 🤲`);setTimeout(()=>card(''),2000);return}
      go({x:9.1,z:24.4,via:null},()=>{life.say(life.baker,'السلام عليكم يا '+B('ولدي','ابنتي')+' 🍞',3,2.3);
        card(`🔥 جارتك تخبز خبز التنّور الحارّ… أعطتك خبزات وقالت: «${B('أوصلها','أوصليها')} إلى بيت جدّو» 🍞`,[['🍞 أوصلها لجدّو',()=>{carry=1;kidBags.forEach(b=>b.visible=true);
          go({x:-4.3,z:NBZ,via:null},()=>{carry=0;kidBags.forEach(b=>b.visible=false);D.tn=1;dsv();jewels(2);
            card(`👴 جدّو: جزاك اللَّهُ خيرًا، وجزى جارتنا خيرًا 🤲 💎 +٢<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الإحسان إلى الجار وإهداؤه من أخلاق المسلم 🤍</small>`,[['الحمد لله',refresh]])})}],['لاحقًا',null,'sec']])})},
    // ===== (v15.2) 🏥 المستشفى: زيارة طفل مريض (💎3 مرة يوميًا)، و🤕 رجل وقع في الشارع: يسنده الطفل ويوصله إلى المستشفى (💎4) =====
    // ===== (v15.4) 🎡 مدينة الألعاب: في أيام الفتح يذهب الطفل ويختار التصرّف الصحيح (الدور، النظافة، مساعدة الصغير) 💎3 مرة يوميًا =====
    park(){const D=day(),why=parkWhy(),h=hourNow();viewAt('pk');
      if(!parkOpen()){const o=occNow();card(o&&o.k==='sad'?`🎡 مدينة الألعاب مغلقة في هذه الأيام احترامًا للمناسبة 🖤`:
          why&&rainNow()?`🎡 مدينة الألعاب مغلقة الآن بسبب المطر 🌧️… ${B('ارجع','ارجعي')} بعد أن يتوقف`:
          why?`🎡 مدينة الألعاب تفتح اليوم من ٩ صباحًا حتى ٩ مساءً 🕘`:
          `🎡 مدينة الألعاب مغلقة اليوم<br><small>تفتح يوم <b>الجمعة والسبت</b>، وفي <b>العطل والأعياد والمناسبات السعيدة</b> 🎉<br>من ٩ صباحًا حتى ٩ مساءً</small>`,[['حسنًا',null,'sec']]);return}
      go({x:PKC[0]+8.3,z:PKC[1]+.9,via:null},()=>{
        if(D.pk){card(`🎡 ${B('لعبتَ','لعبتِ')} اليوم في مدينة الألعاب 😊<br><small>${why} · الأطفال يلعبون ويفرحون 🎠</small>`,[['حسنًا',null,'sec']]);return}
        const good=(msg,lesson)=>()=>{D.pk=1;dsv();jewels(3);try{Aamal.grow('akhlaq')}catch(e){}card(`${msg} 💎 +٣<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>${lesson}</small>`,[['الحمد لله',null]])};
        const SC=[
          [`🎠 ${why}… والأطفال ${B('ينتظرون','ينتظرون')} دورهم في طابور الدوّامة. ماذا ${B('تفعل','تفعلين')}؟`,
            ['👫 أقف في الطابور وأنتظر دوري',good(`🎠 ${B('انتظرتَ','انتظرتِ')} دورك ثم ${B('ركبتَ','ركبتِ')} الدوّامة وفرحت كثيرًا`,'انتظار الدور واحترام الآخرين من الأخلاق الحسنة 🤍')],
            ['🏃 أتقدّم على الأطفال',`🤍 الأجمل أن ${B('تنتظر','تنتظري')} دورك مثل أصدقائك… فالكلّ يحبّ أن يلعب`]],
          [`🍭 ${why}… ${B('أكلتَ','أكلتِ')} غزل البنات وبقي العود والكيس في يدك. ماذا ${B('تفعل','تفعلين')}؟`,
            ['🗑️ أضعهما في سلّة المهملات',good(`🗑️ ${B('وضعتَ','وضعتِ')} المهملات في السلّة فبقيت مدينة الألعاب نظيفة جميلة`,'المسلم يحافظ على نظافة الأماكن التي يلعب فيها الناس 🤍')],
            ['أرميهما على الأرض',`🤍 لو رمى كلّ طفل كيسه لامتلأت مدينة الألعاب بالأوساخ… ${B('ضعه','ضعيه')} في السلّة`]],
          [`🛝 ${why}… طفل صغير خائف من الزحليقة ويبكي. ماذا ${B('تفعل','تفعلين')}؟`,
            ['🤝 أمسك يده وأشجّعه',good(`🤝 ${B('أمسكتَ','أمسكتِ')} يده ${B('وشجّعتَه','وشجّعتِه')} فانزلق وضحك فرحًا 😊`,'الرحمة بالصغير ومساعدته من أخلاق المسلم 🤍')],
            ['أضحك عليه',`🤍 الضحك على الخائف يحزنه… ${B('ساعده','ساعديه')} حتى يفرح`]]];
        const sc=SC[Math.floor(Date.now()/864e5)%3],ask=()=>card(sc[0],[sc[1],[sc[2][0],()=>card(sc[2][1],[[sc[1][0],sc[1][1]]]),'sec']]);ask()})},
    hospital(){hosView();const D=day(),L=hpLv(),up=L<3?[['⬆️ '+B('طوّر','طوّري')+' المستشفى',()=>{try{Binaa.open('hp')}catch(e){}}]]:[];
      if(night||sleeping){card(`🏥 المستشفى يعمل في الليل والنهار… الأطباء والممرّضون يسهرون على المرضى 🩺<br><small>${B('ادعُ','ادعي')} للمرضى بالشفاء 🤲</small>`,up.concat([['حسنًا',null,'sec']]));return}
      go({x:HSP[0]-4.6,z:HSP[1],via:null},()=>{
        if(D.hv){card(`🏥 ${B('زرتَ','زرتِ')} المرضى اليوم ✔ وهم يدعون لك 🤲`,up.concat([['حسنًا',null,'sec']]));return}
        const visit=()=>{life.say(kid,'شفاك اللَّهُ وعافاك 🤲',3,2.4);setTimeout(()=>{D.hv=1;dsv();jewels(3);try{Aamal.grow('akhlaq')}catch(e){}
          card(`💐 ${B('زرتَ','زرتِ')} الطفل المريض ${B('وأهديتَه','وأهديتِه')} وردة ${B('ودعوتَ','ودعوتِ')} له بالشفاء، فابتسم 😊 💎 +٣<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>زيارة المريض والدعاء له بالشفاء من الأعمال الصالحة، وتُدخل الفرح على قلبه 🤍</small>`,[['الحمد لله',refresh]])},1300)};
        card(`🏥 ${B('دخلتَ','دخلتِ')} ${L>=2?'المستشفى':'المستوصف'}… في إحدى الغرف طفلٌ مريض في سريره 🤒<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,
          [['💐 أزوره بوردة وأدعو له بالشفاء',visit],['🔊 ألعب وأضحك بصوت عالٍ',()=>card(`🤫 في المستشفى نتكلّم بهدوء حتى يرتاح المرضى… ما رأيك أن ${B('تزوره','تزوريه')}؟`,[['💐 أزوره وأدعو له',visit]]),'sec']].concat(up))})},
    fall(){const D=day(),F=life.faller;if(!F.visible||fallEsc||D.fall)return;
      go({x:-2.3,z:FALLP[1]-.8,via:null},()=>{faceTo(FALLP[0],FALLP[1],6);life.say(F,'آخ… رجلي! 🤕',2.5,1);
        const help=()=>{life.say(kid,'لا تخف يا عمّ، أنا '+B('أساعدك','أساعدك')+' 🤝',2.6,2.4);busy=1;riseK=0;setTimeout(()=>{riseK=-1;busy=0;fallEsc=1;kidSp=1.5;
          card(`🚶 ${B('تسند','تسندين')} الرجل ${B('وتمشي','وتمشين')} معه بهدوء إلى المستشفى 🏥`);
          go({x:HSP[0]-4.6,z:HSP[1],via:null},()=>{hosView();fallEsc=0;kidSp=KSP0;busy=0;D.fall=1;dsv();F.visible=false;life.fallMk.visible=false;jewels(4);try{Aamal.grow('akhlaq')}catch(e){}
            card(`🏥 ${B('أوصلتَ','أوصلتِ')} الرجل إلى المستشفى، والطبيب يعالج رجله الآن 🩺 💎 +٤<br>قال لك: «جزاك اللَّهُ خيرًا يا ${B('ولدي','ابنتي')}» 🤲<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>مساعدة المصاب والمحتاج من أخلاق المسلم 🤍</small>`,[['الحمد لله',null]])});busy=1},1400)};
        card(`🤕 رجلٌ وقع في الشارع وتأذّت رجله، ولا يستطيع المشي وحده…<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,
          [['🤝 أسنده وأوصله إلى المستشفى',help],['أكمل طريقي',()=>card(`🤍 المسلم يساعد من يحتاج إليه… ${B('ساعده','ساعديه')} حتى يصل إلى المستشفى 🏥`,[['🤝 أسنده وأوصله',help]]),'sec']])})},
    sick(){const D=day();if(!sickDay()){card('🏠 جارك بخير والحمد لله 💚');setTimeout(()=>card(''),1800);return}
      if(D.sick){card('🤒 جارك يرتاح، ويدعو لك 🤲');setTimeout(()=>card(''),1800);return}
      go({x:4.8,z:NBZ,via:null},()=>card(`🤒 جارك مريض في فراشه اليوم…<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['🍎 أزوره بفاكهة وأدعو له',()=>{life.say(kid,'شفاك اللَّهُ وعافاك 🤲',3,2.4);
          setTimeout(()=>{D.sick=1;dsv();jewels(3);card(`🍎 ${B('زرتَ','زرتِ')} جارك ${B('ودعوتَ','ودعوتِ')} له بالشفاء، ففرح كثيرًا 💎 +٣<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>زيارة المريض من حقّ المسلم على أخيه 🤍</small>`,[['الحمد لله',refresh]])},1300)}],['لاحقًا',null,'sec']]))},
    birds(){const D=day();if(!birdMonths()){card('🐦 العصافير تجد طعامها بنفسها في هذا الفصل… نطعمها في أيام البرد ❄️');setTimeout(()=>card(''),2400);return}
      if(D.bf){card('🐦 العصافير شبعانة اليوم 💚');setTimeout(()=>card(''),1800);return}
      go({x:-2.7,z:-3.1,via:null},()=>{busy=1;card(`🌾 ${B('تضع','تضعين')} الحَبّ للعصافير في البرد… انظر، إنها قادمة! 🐦`);const SP=S.userData.sparrows;if(SP)SP.on=24;
        setTimeout(()=>{busy=0;D.bf=1;dsv();jewels(2);card(`🐦 أكلت العصافير وزقزقت: شكرًا! 💎 +٢<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>في البرد يقلّ طعام الطيور، والرحمة بها من أخلاق المسلم 🤍</small>`,[['الحمد لله',null]])},3500)})},
    sadaqa(){const D=day();if(D.sdq){card(`💝 ${B('تصدّقتَ','تصدّقتِ')} اليوم، تقبّل اللَّهُ منك 🤲`);setTimeout(()=>card(''),2000);return}
      go(door('m'),()=>card(`💝 صندوق الصدقات عند باب الجامع… ما فيه يصل إلى الفقراء والمحتاجين<br><small>هل ${B('تتصدّق','تتصدّقين')} بجوهرة من جواهرك؟</small>`,[['🤲 أتصدّق بـ💎١',()=>{try{Deco.takeJ(1)}catch(e){}D.sdq=1;dsv();joyT=1.1;burst();showJ();try{Aamal.grow('akhlaq')}catch(e){}
          card(`💝 ${B('وضعتَ','وضعتِ')} جوهرة في الصندوق سرًّا، ولم يرَك أحد إلا اللَّه 🤲<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>«صدقة السرّ تطفئ غضب الربّ» — الصدقة تزيد المال بركة 🤍</small>`,[['الحمد لله',refresh]])}],['لاحقًا',null,'sec']]))},
    busStop(){const D=day(),st=BSTOP[1];go({x:-2.6,z:st[1]-1.6,via:null},()=>{if(D.bs){card(`🚌 موقف الباص… ننتظر بدورنا ونصعد بهدوء 🤍`);setTimeout(()=>card(''),2000);return}
      const give=()=>{D.bs=1;dsv();jewels(2);card(`🧓 ${B('أعطيتَ','أعطيتِ')} مقعدك لجدّو الكبير، فدعا لك: «اللَّه يحفظك» 💎 +٢<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>في الباص ننتظر بدورنا، ونصعد بهدوء، ونترك المقعد للكبير والمريض 🤍</small>`,[['الحمد لله',null]])};
      card(`🚌 ${B('صعدتَ','صعدتِ')} الباص ${B('وجلستَ','وجلستِ')}… ثم صعد رجل كبير في السنّ ولم يجد مقعدًا 🧓<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['🪑 أعطيه مقعدي',give],['أبقى جالسًا',()=>card(`🤍 الكبير يتعب من الوقوف… الأجمل أن ${B('تعطيه','تعطيه')} مقعدك`,[['🪑 أعطيه مقعدي',give]]),'sec']])})},
    moon(){const h=hijri();if(!h)return;const d=h.d,ph=d<=3?'هلال':d<=7?'هلال يكبر':d<=12?'القمر يكبر':d<=16?'بدر كامل 🌕':d<=22?'القمر يصغر':'هلال آخر الشهر';
      card(`🌙 هذا ${ph} — شهر <b>${HM[h.m-1]}</b><br>اليوم ${arn(d)} من الشهر الهجري<br><small>القمر يعلّمنا الشهور: يبدأ الشهر بهلال صغير، وفي منتصفه يصير بدرًا، ثم يصغر حتى يختفي 🤍</small>`,[['سبحان اللَّه 🤍',null]])},
    // ===== (v15.9) أماكن جديدة وأفعال «يحبّ مدينته» =====
    cafe(){const D=day();go({x:-4.9,z:36.6,via:null},()=>{if(night||sleeping){card('☕ مقهى الحيّ مغلق الآن… الجيران نائمون 🌙');setTimeout(()=>card(''),2200);return}
      if(D.cf){card(`☕ الجدّان يشربان الشاي ويدعوان لك: «اللَّهُ يحفظك${yaN()}» 🤍`);setTimeout(()=>card(''),2600);return}
      card(`☕ في مقهى الحيّ جدّان كبيران يشربان الشاي…<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['👋 السلام عليكم يا عمّي',()=>{life.say(kid,'السلام عليكم يا عمّي 👋',3,2.4);
        setTimeout(()=>{D.cf=1;dsv();jewels(1);try{Aamal.grow('akhlaq')}catch(e){}unmark(S.userData.cfG);card(`<b style="color:#1fa463;font-size:19px">🌟 هذا عمل صالح!</b><br>قالا: «وعليكم السلام، هلا${yaN()}! اللَّهُ يحفظك» 🤍<br><small>احترام الكبار وتوقيرهم من أخلاق المسلم 💎 +١</small>`,[['الحمد لله',null]])},1200)}],
        ['🏃 أمرّ مسرعًا',()=>card(`🤍 الأجمل أن ${B('تسلّم','تسلّمي')} على الكبار ${B('وتبتسم','وتبتسمي')} لهم`,[['👋 السلام عليكم يا عمّي',()=>A.cafe()]]),'sec']])})},
    mashhoof(){card('🛶 هذا مشحوف! قارب أهل الأهوار في جنوب العراق، يدفعه صاحبه بعصا طويلة اسمها «المردي» 🌾<br><small>نحافظ على أنهارنا نظيفة، فالماء نعمة 💧</small>',[['حسنًا',null,'sec']])},
    clock(){const d=new Date(),np=nextPrayer();card(`🕰️ ساعة المدينة: الساعة الآن ${hm(d)}<br><small>الوقت نعمة من اللَّه، والمسلم يحافظ على وقته وصلاته ⏰${np&&np.t?`<br>🕌 الصلاة القادمة: ${PNAME[np.p]||''} ${pHM(new Date(+np.t))}`:''}</small>`,[['حسنًا',null,'sec']])},
    gift(){const D=day();if(D.gf)return;const g=GIFTS[seed()%GIFTS.length];go({x:g[0]+(g[0]>0?-.7:.7),z:g[1],via:null},()=>{D.gf=1;dsv();jewels(5);unput(S.userData.gfG);
      card(`🎁 ${B('وجدتَ','وجدتِ')} هدية اليوم المخفية! 💎 +٥<br><small>${B('تعال','تعالي')} غدًا، ستُخبَّأ هدية جديدة في مكان آخر 🔍</small>`,[['🤍 الحمد لله',null]])})},
    giftHint(){const D=day();if(D.gf){card(`🎁 ${B('وجدتَ','وجدتِ')} هدية اليوم ✔<br><small>غدًا هدية جديدة في مكان آخر 🔍</small>`,[['حسنًا',null,'sec']]);return}const g=GIFTS[seed()%GIFTS.length];
      card(`🎁 هدية اليوم مخبّأة ${g[2]}<br><small>${B('ابحث','ابحثي')} عن صندوق أحمر صغير ${B('والمسه','والمسيه')} 🔍</small>`,[['🔍 '+B('دلّني','دلّيني'),()=>lookPt(g[0],g[1])],[B('سأبحث بنفسي','سأبحث بنفسي'),null,'sec']])},
    pet(){const P=PETS[PET.k];if(!P){card(`🐾 ${B('اختر','اختاري')} حيوانك الأليف: يمشي معك في المدينة، ${B('وتطعمه','وتطعميه')} كل يوم فيكبر 💚`,[['🐱 قطّة',()=>setPet('cat')],['🐦 عصفور',()=>setPet('bird')],['🐰 أرنب',()=>setPet('rab')],['لاحقًا',null,'sec']]);return}
      const fed=PET.d===today(),she=P[4]==='she',big=Math.min(10,PET.f|0);
      if(fed){card(`${P[0]} ${P[1]} ${she?'شبعانة':'شبعان'} اليوم ${she?'وسعيدة':'وسعيد'} 💚<br><small>${she?'كبرت':'كبر'} ${arn(big)} من ${arn(10)} · ${B('تعال','تعالي')} غدًا ${B('وأطعمه','وأطعميه')} من جديد</small>`,[['حسنًا',null],['🔄 '+B('غيّر','غيّري')+' حيواني',()=>{PET={};ptsv();A.pet()},'sec']]);return}
      card(`${P[0]} ${P[1]} ${she?'جائعة':'جائع'}… ${she?'تنظر':'ينظر'} إليك 🥺`,[[P[3]+' '+B('أطعم','أطعمي')+' '+P[1],()=>{PET.f=(PET.f|0)+1;PET.d=today();ptsv();jewels(2);petLook();
        life.say(petG,'💚',2,1.2);card(`${P[0]} ${she?'أكلت':'أكل'} ${P[1]} ${she?'وشكرتك':'وشكرك'} 💚 💎 +٢<br><small>الرحمة بالحيوان من أخلاق المسلم · ${she?'كبرت':'كبر'} ${arn(Math.min(10,PET.f))} من ${arn(10)}</small>`,[['الحمد لله',null]])}],['لاحقًا',null,'sec']])},
    paint(){const nm=k=>(CITY.st&&CITY.st[k])||{m:'الشارع الكبير',f:'شارع الجامع',b:'شارع الحديقة'}[k];
      card(`🎨 ${B('سمِّ','سمّي')} شوارع ${B('مدينتك','مدينتكِ')} ${B('ولوّن','ولوّني')} بيوت الجيران`,[['🪧 '+nm('m'),()=>A.st('m')],['🪧 '+nm('f'),()=>A.st('f')],['🪧 '+nm('b'),()=>A.st('b')],['🏠 بيت جدّو',()=>A.nbh('l')],['🏠 بيت الجار',()=>A.nbh('r',1)],['لاحقًا',null,'sec']])},
    st(k){const P={m:[-3.05,-1.9],f:[-8.6,5.75],b:[-8.6,-5.75]}[k];lookPt(P[0],P[1]);const n=kidN(),L=['شارع الرحمة','شارع النور','شارع الأمل','شارع الصدق','شارع الياسمين','شارع النخيل','شارع السلام','شارع الوفاء'];if(n)L.unshift('شارع '+n);
      setTimeout(()=>card(`🪧 ${B('اختر','اختاري')} اسمًا لهذا الشارع`,L.map(t=>[t,()=>{CITY.st=CITY.st||{};CITY.st[k]=t;csv();refresh();card(`🪧 صار اسمه «${t}» ✨`);setTimeout(()=>card(''),2000)}]).concat([['لاحقًا',null,'sec']])),500)},
    st_m(){A.st('m')},st_f(){A.st('f')},st_b(){A.st('b')},
    nbh(id,noSick){const D=day();if(id==='r'&&!noSick&&sickDay()&&!D.sick&&!night){A.sick();return}lookPt(id==='l'?-7:7,NBZ);
      setTimeout(()=>card(`🎨 ${B('اختر','اختاري')} لونًا ${id==='l'?'لبيت جدّو':'لبيت الجار'}`,HCN.map((t,i)=>[['🟫','🟩','🩷','🟦','🟨','🟪','🟧','⬜'][i]+' '+t,()=>{CITY.hc=CITY.hc||{};CITY.hc[id]=i;csv();refresh();card(`🎨 صار البيت ${t}! جميل 🤍`);setTimeout(()=>card(''),2000)}]).concat([['لاحقًا',null,'sec']])),500)},
    nbh_l(){A.nbh('l')},nbh_r(){A.nbh('r')},
    // ===== (v17.1) السياقة، معرض السيارات، سيارتي، المسبحان، بيوت الجيران =====
    drvs(){go({x:4.3,z:DRV[1]+4.2,via:null},()=>{if(CARS.lic){const has=(CARS.own||[]).length;card(`🪪 ${B('عندك','عندكِ')} رخصة سياقة ✔${has?'':'<br><small>جائزتك سيارة تنتظرك… بعمل صالح بصوتك 🎁</small>'}`,[[has?'🚗 إلى معرض السيارات':'🎁 استلم سيارتك',()=>has?follow(()=>A.showroom()):giftCar()],['🔁 راجع الدروس',()=>lesson(0),'sec'],['لاحقًا',null,'sec']]);return}
      card(`🚦 مدرسة تعليم السياقة: ${B('تعلّم','تعلّمي')} قواعد الطريق في ${arn(DL.length)} دروس قصيرة، ثم اختبار عملي في الساحة، ${B('وتأخذ','وتأخذين')} رخصة سياقة 🪪 وجائزة سيارة 🚙`,[['📘 ابدأ الدروس',()=>lesson(0)],['لاحقًا',null,'sec']])})},
    // (v31.3) 👷 العامل بجانب البيت: يعرض الطابق التالي وهديته، ويفتحه مباشرة
    floorUp(){const n=bFl();if(n>=5||ADMF())return;const P=(window.Floors&&Floors.perk||[])[n]||[0,''];
      card(`👷 <b>العمّال ينتظرونك${yaN()}!</b><br>${B('ابنِ','ابني')} «${flName()}» ${B('لبيتك','لبيتكِ')} 🏗️ (${B('عندك','عندكِ')} ${arn(n)} من ٥)<br><small style="line-height:1.8;display:block">🎁 هديته: 💎 ${arn(P[0])}${P[1]?'<br>'+P[1]:''}</small>`,[['🏗️ '+B('ابنِ','ابني')+' الآن',()=>flGo()],['لاحقًا',null,'sec']])},
    showroom(){go({x:5.3,z:SHOW[1],via:null},()=>openShow())},
    mycar(){if(!myCar){card(CARS.lic?'🎁 سيارتك جائزة تنتظرك في مدرسة تعليم السياقة':`🚦 ${B('تعلّم','تعلّمي')} السياقة أوّلًا في مدرسة تعليم السياقة، ${B('وخذ','وخذي')} سيارتك جائزة 🚙`,[['🚦 اذهب إليها',()=>follow(()=>A.drvs())],['لاحقًا',null,'sec']]);return}
      const side=!cS.pd&&Math.abs(cS.x)>2.3,to=cS.pd?{x:sign(cS.x)*2.5,z:cS.z+1.6,via:null}:side?{x:cS.x,z:cS.z+sign(cS.z)*1.05,via:sign(cS.z)*4.6}:{x:(cS.x<0?-1:1)*2.5,z:cS.z,via:null};
      go(to,()=>card(`🚗 ${B('سيارتك','سيارتكِ')} ${CARL.find(c=>c[0]===CARS.cur)[2]}`,[['🚗 أسوق في المدينة',enterCar],['🔧 الكراج والألوان',()=>follow(()=>A.showroom()),'sec'],['لاحقًا',null,'sec']]))},
    poolB(){if(!boy()){card('🧕 هذا مسبح الأولاد 🤍 مسبح البنات المسقّف قريب منه',[['🏊 إلى مسبح البنات',()=>follow(()=>A.poolG())],['حسنًا',null,'sec']]);return}pool(1)},
    poolG(){if(boy()){card('🏊 هذا مسبح البنات 🤍 مسبح الأولاد بجانبه',[['🏊 إلى مسبح الأولاد',()=>follow(()=>A.poolB())],['حسنًا',null,'sec']]);return}pool(0)},
    pool(){boy()?A.poolB():A.poolG()},
    house(){card('🏠 بيت من بيوت جيرانك في الحيّ 🤍<br><small>الجار له حقّ: نسلّم عليه، ولا نزعجه، ونساعده إذا احتاج</small>');setTimeout(()=>card(''),2600)},
    // ===== (v16.9) أعمال جديدة (النصوص كتبها Claude والشيخ يراجعها): شيخ المكتبة، النجوم، حلقة القرآن، الطفل الضائع، جدّو، الحنفية، إفطار الصائم، العيدية، الشرطة، المحفظة، الكهرباء =====
    // (v39.3) 👑 أماكن مدينة المدير (تعمل له ولزوّار مدينته)
    heroG(){const H=heroTop(),MD=['🥇','🥈','🥉'];card(`🏅 <b>حديقة الأبطال</b><br>${H.length?H.map((r,i)=>MD[i]+' '+String(r.nick||'').replace(/[<>&]/g,'')).join(' · '):'لا أبطال بعد هذا الأسبوع'}<br><small>أبطال هذا الأسبوع تُكتب أسماؤهم هنا، وتتبدّل كل أسبوع. ${B('اعمل','اعملي')} الخير ${B('واحفظ','واحفظي')} ${B('وصلِّ','وصلّي')} ليظهر اسمك هنا! ✨</small>`,[['حسنًا 🌷',null]])},
    shkM(){const D=new Date(),h=SHK_D.hk||HKM[(D.getFullYear()*372+D.getMonth()*31+D.getDate())%HKM.length];
      card(`🏛️ <b>مضيف الشيخ</b><br><span style="font-size:1.08em;font-weight:800;color:#0b4d30">«${String(h).replace(/[<>&]/g,'')}»</span><br><small>حكمة اليوم من الشيخ 🤍</small>`,V?[['حسنًا 🌷',null]]:[['📜 سؤال اليوم',()=>A.sheikh()],['حسنًا 🌷',null,'sec']])},
    shkT(){const st=SHK_D.st||{};card(`🌳 <b>شجرة المشتركين</b><br>${st.n?`🍃 ${arn(st.n|0)} ورقة = ${arn(st.n|0)} طفل في جنّتي<br>🍎 ${arn(st.hz|0)} ثمرة = ${arn(st.hz|0)} طفل حفظ سورًا`:'تكبر الشجرة كلّما سجّل طفل جديد، وتثمر كلّما حفظ طفل سورة'}<br><small>كلّ طفل ورقة في هذه الشجرة، ${B('واحفظ','واحفظي')} سورة لتصير ثمرة 🍎</small>`,[['حسنًا 🌷',null]])},
    sheikh(){const D=day(),Sh=life.sheikh;if(!Sh.visible){card(`📜 شيخ المكتبة يجلس هنا في النهار… ${B('تعال','تعالي')} صباحًا 🌞`);setTimeout(()=>card(''),2200);return}
      go({x:-2.45,z:SHK[1]-.5,via:null},()=>{life.say(Sh,'السلام عليكم'+yaN()+' 📜',3,2.4);
        if(D.shq){card(`📜 الشيخ: بارك اللَّهُ فيك… ${B('تعال','تعالي')} غدًا لسؤال جديد من كتاب «أصول ديني الخمسة» 🤍`,[['إن شاء اللَّه',null]]);return}
        const q=qDay();if(!q){card('📜 الشيخ يقرأ في كتابه… 📖');setTimeout(()=>card(''),2000);return}
        const ok=()=>{D.shq=2;dsv();jewels(3);card(`📜 الشيخ: أحسنت ${B('يا بطل','يا بطلة')}! جوابك صحيح ✔ 💎 +٣<br><small>${B('تعال','تعالي')} غدًا لسؤال جديد 🤍</small>`,[['الحمد لله',refresh]])};
        const no=c=>{D.shq=1;dsv();jewels(1);card(`📜 الشيخ: لا بأس ${B('يا ولدي','يا ابنتي')} 🤍 الجواب الصحيح: <b>${c}</b> 💎 +١<br><small>${B('اقرأ','اقرئي')} الدرس في «📚 دروس الكتاب» ${B('وستعرفه','وستعرفينه')} جيدًا</small>`,[['حسنًا',refresh]])};
        let opts;if(q.t==='tf')opts=[['✔ صحيح',q.a===true?ok:()=>no('صحيح')],['✖ خطأ',q.a===false?ok:()=>no('خطأ')]];
        else{const ord=q.o.map((o,i)=>i),sd=seed();for(let i=ord.length-1;i>0;i--){const j=(sd>>>i)%(i+1);const tt=ord[i];ord[i]=ord[j];ord[j]=tt}opts=ord.map(i=>[q.o[i],i===q.a?ok:()=>no(q.o[q.a])])}
        card(`📜 شيخ المكتبة: سؤال اليوم من كتاب «أصول ديني الخمسة»${q.t==='tf'?' (صحيح أم خطأ؟)':''}<br><b style="font-size:17px">${q.q}</b>`,opts)})},
    stars(){const D=day();if(!night){card(`🔭 المنظار أمام بيتك في الليل… ${B('تعال','تعالي')} بعد المغرب ${B('لتنظر','لتنظري')} إلى النجوم ✨`);setTimeout(()=>card(''),2400);return}
      go({x:-3.3,z:3.1,via:null},()=>{const right=()=>{const f=!D.stg;D.stg=1;dsv();if(f)jewels(2);else{joyT=1.1;burst()}
          card(`✨ سبحان اللَّه! اللَّهُ الواحد خلق النجوم والقمر والسماء كلّها${f?' 💎 +٢':''}<br><small>كلّ شيء في الكون يدلّ على خالقٍ عظيمٍ واحد، وهذا هو التوحيد: أوّل أصول ديننا 🤍</small>`,[['سبحان اللَّه 🤍',refresh]])};
        card(`🔭 ${B('تنظر','تنظرين')} في المنظار… نجوم كثيرة لا نستطيع عدّها، وقمر منير ✨<br><small>مَن خلق هذه النجوم وزيّن بها السماء؟</small>`,[['🤲 اللَّهُ تعالى',right],['خلقت نفسها',()=>card('🤍 لا شيء يخلق نفسه… حتى البيت الصغير له بانٍ بناه',[['🤲 إذن خلقها اللَّه',right]]),'sec'],['صنعها الناس',()=>card('🤍 الناس لا يستطيعون أن يصنعوا نجمة واحدة!',[['🤲 إذن خلقها اللَّه',right]]),'sec']])})},
    halaqa(){const D=day();if(!(mLvs().m)){card(`📖 حلقة القرآن تكون في الجامع… ${B('ابنِ','ابني')} الجامع أوّلًا 🕌`);setTimeout(()=>card(''),2400);return}
      if(!halaqaNow()){card(`📖 حلقة القرآن في الجامع كلّ يوم بعد صلاة المغرب… ${B('تعال','تعالي')} وقتها 🕌`);setTimeout(()=>card(''),2600);return}
      go(door('m'),()=>{const f=!D.hq;if(f){D.hq=1;dsv();jewels(3)}
        card(`📖 ${B('جلستَ','جلستِ')} في حلقة القرآن مع أطفال الحيّ بعد صلاة المغرب 🕌${f?' 💎 +٣':''}<br><small>الشيخ يقول: ${B('اقرأ','اقرئي')} معنا بصوتك، ومَن يحفظ آيةً يفرح بها 🤍</small>`,[['📖 أقرأ وأحفظ معهم',()=>closeTo(()=>{const b=document.getElementById('openHifz');b&&b.click()})],['لاحقًا',f?refresh:null,'sec']])})},
    lost(){const D=day();if(D.lost||lostS>0)return;go({x:-4.2,z:-36.6,via:null},()=>{life.say(life.lostKid,'ماما… أين أنتِ؟ 😢',3,1.6);
      const help=()=>{lostS=7;D.lost=1;dsv();jewels(3);try{Aamal.grow('akhlaq')}catch(e){}life.say(life.lostMom,'الحمد لله! وجدتُك يا حبيبي 🤍',4,2.3);
        card(`🤝 ${B('أخذتَ','أخذتِ')} الطفل إلى حارس البوابة فنادى على أمّه، فجاءت مسرعة وضمّته 🤍 💎 +٣<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>وإذا ${B('ضعتَ','ضعتِ')} يومًا: ${B('قف','قفي')} مكانك، ${B('واطلب','واطلبي')} المساعدة من الحارس أو الشرطي، ولا ${B('تذهب','تذهبي')} مع غريب 👮</small>`,[['الحمد لله',null]])};
      card(`😢 طفل صغير يبكي عند بوابة مدينة الألعاب: «ضاعت ماما!»<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['🤝 آخذه إلى حارس البوابة',help],['أتركه وأذهب ألعب',()=>card(`🤍 هو خائف ووحيد… الأجمل أن ${B('تساعده','تساعديه')} حتى يجد أمّه`,[['🤝 أساعده',help]]),'sec']])})},
    grandpa(){const D=day(),eid=festNow()==='eid';go({x:-4.3,z:NBZ,via:null},()=>{
      if(eid&&!D.eid){D.eid=1;dsv();jewels(10);const give=()=>{try{Deco.takeJ(3)}catch(e){}D.eidg=1;dsv();joyT=1.1;burst();showJ();try{Aamal.grow('akhlaq')}catch(e){}
          card(`🤲 ${B('أعطيتَ','أعطيتِ')} الطفل 💎٣ من عيديتك، ففرح وقال: عيدك مبارك! 🎉<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>فرحة العيد تكبر حين نشارك غيرنا 🤍</small>`,[['الحمد لله',refresh]])};
        card(`🎉 عيد مبارك! ${B('زرتَ','زرتِ')} جدّو وأهلك فأعطوك العيدية 💎 +١٠<br><small>وفي الطريق طفلٌ محتاج ليس عنده عيدية… هل ${B('تعطيه','تعطينه')} من عيديتك؟</small>`,[['🤲 أعطيه 💎٣',give],['لاحقًا',refresh,'sec']]);return}
      const st=GST[seed()%GST.length],fr=wDay()===5,f=fr&&!D.gp;if(f){D.gp=1;dsv();jewels(3);try{Aamal.grow('akhlaq')}catch(e){}}
      card(`👴 جدّو فرح بزيارتك${fr?' يوم الجمعة':''} وحكى لك حكاية 🤍${f?' 💎 +٣':''}<br><small>${st}</small><br>ثم دعا لك: «اللَّهُ يحفظك ويجعلك من الصالحين» 🤲${fr?'':'<br><small>🕌 زيارة جدّو يوم الجمعة لها هدية خاصة</small>'}`,[['آمين 🤲',f?refresh:null]])})},
    leak(){const D=day();if(D.lk||!leakDay()){card('🚰 الحنفية مغلقة جيدًا… الماء محفوظ 💧');setTimeout(()=>card(''),1800);return}
      go({x:2.75,z:TAPP[1],via:null},()=>card(`🚰 الحنفية مفتوحة والماء ينزل ويضيع على الأرض 💧<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['🚰 أغلقها',()=>{D.lk=1;dsv();jewels(2);
        card(`🚰 ${B('أغلقتَ','أغلقتِ')} الحنفية ${B('وحفظتَ','وحفظتِ')} الماء 💎 +٢<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الماء نعمة من اللَّه، لا نسرف فيه ولو كان كثيرًا، ونغلق الحنفية دائمًا 🤍</small>`,[['الحمد لله',refresh]])}],['لاحقًا',null,'sec']]))},
    iftar(){const D=day();if(festNow()!=='ramadan'){card('🌴 مائدة إفطار الصائم تكون في شهر رمضان 🌙');setTimeout(()=>card(''),2200);return}
      if(D.ift){card(`🌴 ${B('وزّعتَ','وزّعتِ')} التمر اليوم، تقبّل اللَّهُ منك 🤲`);setTimeout(()=>card(''),2000);return}
      if(!iftarNow()){card('🌙 مائدة الإفطار تُفرش قرب الجامع قبل أذان المغرب بقليل…');setTimeout(()=>card(''),2400);return}
      go({x:IFT[0],z:4.4,via:4.6},()=>{busy=1;card(`🌴 ${B('توزّع','توزّعين')} التمر والماء على الصائمين في الطريق قبل الأذان… 🌙`);setTimeout(()=>{busy=0;D.ift=1;dsv();jewels(3);try{Aamal.grow('akhlaq')}catch(e){}
        card(`🌙 الصائمون أفطروا على تمرك وقالوا: تقبّل اللَّهُ منك 🤲 💎 +٣<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>إفطار الصائم له أجرٌ عظيم عند اللَّه 🤍</small>`,[['الحمد لله',refresh]])},3500)})},
    police(){const D=day(),P=life.police;go({x:POL[0]-3.3,z:POL[1],via:null},()=>{
      if(D.wlc&&!D.wl){D.wl=1;D.pol=1;dsv();faceTo(POL[0],POL[1],5);jewels(3);try{Aamal.grow('akhlaq')}catch(e){}life.say(P,'شكرًا يا '+B('أمين','أمينة')+'! 👮',3,2.4);
        card(`👮 ${B('سلّمتَ','سلّمتِ')} المحفظة للشرطي، فاتّصل بصاحبها، فجاء فرحًا يدعو لك 🤲 💎 +٣<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الأمانة من أخلاق المسلم: ما ليس لنا نردّه إلى صاحبه 🤍</small>`,[['الحمد لله',refresh]]);return}
      life.say(P,'وعليكم السلام'+yaN()+' 👮',3,2.4);const f=!D.pol;if(f){D.pol=1;dsv();jewels(1)}
      card(`👮 مركز الشرطة: الشرطة يحفظون أمن المدينة ويساعدون الناس ليلًا ونهارًا${f?' 💎 +١':''}<br><small>${B('سلّمتَ','سلّمتِ')} على الشرطي ${B('وشكرتَه','وشكرتِه')}. إذا ${B('ضعتَ','ضعتِ')} أو ${B('احتجتَ','احتجتِ')} مساعدة ${B('فاطلبها','فاطلبيها')} من الشرطي 🤍</small>`,[['حسنًا',f?refresh:null]])})},
    wallet(){const D=day();if(D.wl||D.wlc)return;const [x,z]=WALLETS[seed()%WALLETS.length];
      const take=()=>{D.wlc=1;dsv();const W=S.userData.wallet;if(W)W.visible=false;card(`👛 ${B('أخذتَ','أخذتِ')} المحفظة… هيّا إلى مركز الشرطة 👮`);setTimeout(()=>follow(()=>A.police()),1000)};
      go({x,z,via:null},()=>card(`👛 ${B('وجدتَ','وجدتِ')} محفظة على الرصيف فيها نقود وبطاقة باسم صاحبها!<br><small>ماذا ${B('تفعل','تفعلين')}؟</small>`,[['👮 أسلّمها لمركز الشرطة',take],['آخذها لنفسي',()=>card('🤍 هذه ليست لنا… صاحبها حزين يبحث عنها، والأمانة أن نردّها',[['👮 أسلّمها للشرطة',take]]),'sec']]))},
    power(){const D=day();go({x:PWR[0]+6.6,z:PWR[1]+3.8,via:null},()=>{const ok=()=>{const f=!D.pw;D.pw=1;dsv();if(f)jewels(2);else{joyT=1.1;burst()}
        card(`💡 أحسنت! ${B('أطفأتَ','أطفأتِ')} المصباح الذي لا ${B('تحتاجه','تحتاجينه')}${f?' 💎 +٢':''}<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الكهرباء نعمة من اللَّه، وتوفيرها شكرٌ للنعمة، ويبقى منها لغيرنا 🤍</small>`,[['الحمد لله',f?refresh:null]])};
      card(`⚡ محطة الكهرباء: ألواح الشمس ☀️ ومراوح الريح 🌬️ تصنع الكهرباء لبيوت المدينة ومصابيحها<br><small>سؤال المهندس: ${B('خرجتَ','خرجتِ')} من غرفتك والمصباح ما زال مضاءً… ماذا ${B('تفعل','تفعلين')}؟</small>`,[['💡 أطفئه',ok],['أتركه مضاءً',()=>card(`🤍 المصباح المضاء بلا حاجة يضيّع الكهرباء… ${B('أطفئه','أطفئيه')} عند الخروج`,[['💡 أطفئه',ok]]),'sec']])})},
    library(){go(door('k'),()=>card(`📚 المكتبة: ${B('اقرأ','اقرئي')} ${B('وِردك','وِردكِ')} اليومي (٥ أسئلة) 📖`,[['📖 وِردي اليومي',()=>closeTo(()=>{const b=document.getElementById('openWird');b&&b.click()})],['لاحقًا',null,'sec']]))}};
  // (v41.8) الشيخ: «السلام مو مقسّم… لا تخلي الطفل يكره السلام» ⇒ ٥ مرات في اليوم، بين كل سلام وسلام ٤٠ دقيقة، والزر ينطفئ بينهما
  function salWait(){const D=day();if((D.sl|0)>=5)return -1;return Math.max(0,Math.ceil((SALGAP-(Date.now()-(D.slT||0)))/60e3))}
  function salNo(){const w=salWait();card(w<0?`🌟 ${B('سلّمتَ','سلّمتِ')} خمس مرات اليوم! ${B('أحسنت','أحسنتِ')} 🤍<br><small>${B('نكمل','نكمل')} السلام غدًا إن شاء اللَّه</small>`:`👋 ${B('ألقيتَ','ألقيتِ')} السلام قبل قليل 🤍<br><small>السلام القادم بعد ${arn(w)} دقيقة ⏳</small>`);setTimeout(()=>card(''),2400)}
  function reward(kind){const D=day();D.sl=D.sl|0;const give=D.sl<5;D.sl++;D.slT=Date.now();dsv();if(give)jewels(1);else{joyT=1.1;burst()}
    card(`<b style="color:#1fa463;font-size:19px">🌟 هذا عمل صالح!</b><br>${kind==='rd'?B('رددتَ','رددتِ'):B('ألقيتَ','ألقيتِ')} السلام${give?' 💎 +١':''}<br><small>${kind==='rd'?'ردّ السلام من آداب الإسلام الجميلة 🤍':'إفشاء السلام يزرع المحبة بين الناس 🤍'}</small>`,[['الحمد لله',null]])}
  function enter(f){busy=1;let k=0;const s=setInterval(()=>{k++;kid.scale.setScalar(KS*Math.max(0,1-k/10));if(k>=10){clearInterval(s);
    setTimeout(()=>{kid.scale.setScalar(KS);busy=0;f()},1500)}},40)}
  let drops=[];function splash(G){if(!G)return;for(let i=0;i<14;i++){const d=new T.Mesh(new T.SphereGeometry(.07,6,4),new T.MeshStandardMaterial({color:0x5fb0e6}));
      d.position.set(G.position.x+(Math.random()-.5)*1.4,2.8+Math.random(),G.position.z+(Math.random()-.5)*1.4);S.add(d);drops.push(d)}
    G.userData.grow=1}
  /* ---- زيارة مدن الأصدقاء (v11.2): 💎5 لكل صديق مرة في اليوم، حتى ٣ أصدقاء ---- */
  let V=null,vr=null,adm=null;const FV_J=5,FV_MAX=3;
  const fv=()=>{const D=day();D.fv=D.fv||{};return D.fv};
  const short=n=>String(n||'صديق').replace(/[<>&"]/g,'').slice(0,12);
  Object.assign(A,{
    async friends(){card('⏳ أبحث عن أصدقائك…');let f='off';try{f=await Madina.friends()}catch(e){}
      if(f==='off'||!Array.isArray(f)){card(`📡 زيارة مدن الأصدقاء تحتاج إنترنت`,[['حسنًا',null,'sec']]);return}
      if(!f.length){card(`👥 ما عندك أصدقاء بعد<br><small>${B('أضف','أضيفي')} صديقًا ثم ${B('زر','زوري')} مدينته ${B('وخذ','وخذي')} 💎</small>`,[['➕ أضف صديقًا',()=>closeTo(()=>window.OnlineAPI&&OnlineAPI.openAdd())],['لاحقًا',null,'sec']]);return}
      const v=fv(),n=Object.keys(v).length;
      card(`👥 ${B('اختر','اختاري')} صديقًا ${B('لتزور','لتزوري')} مدينته<br><small>كل زيارة لصديق جديد اليوم 💎${arn(FV_J)} (حتى ${arn(FV_MAX)} أصدقاء)</small>`,
        f.slice(0,6).map(r=>[`${v[r.id]?'✔':n<FV_MAX?'💎':'🏙️'} ${short(r.nick)}`,()=>A.visit(r)]).concat([['إلغاء',null,'sec']]));
      ui.card.querySelector('.row').style.flexWrap='wrap'},
    visit(r,byCar){if(drv&&carTrip){carTrip=0;carAway(r);return}carTrip=0;adm=null;vr=r;const AF=!!(r.adm||r.p&&r.p.adm||r.h&&r.h.adm); // (v19.9) مدينة المدير تظهر للزائر مكتملة كما يراها هو
      V={am:AF,lv:Madina.fromCode(AF?'33333':r.m||'00000'),f:AF?5:r.f,u:AF?'333333':r.u||'',nick:short(r.nick),flg:r.p&&r.p.flg,pq:AF||!!(r.h&&r.h.q),pl:AF?3:(r.h&&r.h.ql)|0,sd:AF?'3333':String((r.h&&r.h.sd)||''),pj:AF||!!(r.h&&r.h.qj),yt:AF?5:(r.h&&r.h.yt)|0,mr:AF?2:(r.h&&r.h.mr)|0,sx:r.p&&r.p.sx,dt:0};
      at=byCar?(PALZ?{x:-12,z:-3.9,via:-4.6}:{x:-10.2,z:3.9,via:4.6}):{x:0,z:-15,via:null};kid.position.set(at.x,0,at.z);kid.visible=true;path=[];refresh();setBar();
      ui.msg.textContent=`🏙️ ${B('أنت','أنتِ')} الآن في مدينة ${V.nick} 🤍`;{const mt=ui.msg.textContent;setTimeout(()=>{if(ui.msg.textContent===mt)ui.msg.textContent=''},4000)}
      // (v19.7) طلب الشيخ: لا بطاقة كبيرة تغطّي المدينة — سطر صغير يظهر ثم يختفي وحده
      go({x:-2.6,z:1,via:null},()=>{const v=fv();
        const give=!v[r.id]&&Object.keys(v).length<FV_MAX;if(give){v[r.id]=1;dsv();jewels(FV_J)}
        const tt=document.createElement('div');tt.className='m3vt';tt.innerHTML=r.shk?`👑 ${B('أهلًا بك','أهلًا بكِ')} في مدينة الشيخ${give?' 💎 +'+arn(FV_J):''}<br><small style="font-weight:700;color:#557">${B('زُر','زوري')} حديقة الأبطال ومضيف الشيخ وشجرة المشتركين 🤍</small>`:r.hero?`🌟 ${B('أنت','أنتِ')} في مدينة البطل ${V.nick.replace(/[<>&]/g,'')}${give?' 💎 +'+arn(FV_J):''}<br><small style="font-weight:700;color:#557">بناها بالصلاة والحفظ والأعمال الصالحة… ${B('ابنِ','ابني')} مثلها! 🤍</small>`:`🤝 ${B('زرتَ','زرتِ')} ${V.nick.replace(/[<>&]/g,'')}${give?' 💎 +'+arn(FV_J):''}<br><small style="font-weight:700;color:#557">زيارة الصديق من الأخلاق الجميلة 🤍</small>`;ov.appendChild(tt);
        setTimeout(()=>{tt.style.opacity=0;setTimeout(()=>tt.remove(),700)},4000)})},
    fhouse(){const r=vr;if(!r)return;closeTo(()=>{if(window.Deco&&Deco.visit)Deco.visit({id:r.id,h:r.h,p:r.p},()=>{show('bayt');Bayt.menu()})})},
    // (v18.7) 👑 مرحلة القصر (بعد الطوابق الخمسة): صلاة على النبي ٣٣ بالصوت + تسبيح ٣٣ بالصوت + اختبار ١٠ أسئلة (النجاح ٨)،
    // ثم يبني العمّال القصر. الرسوب: إعادة بعد ٣ دقائق. المدير قصره جاهز دائمًا.
    palace(){if(palaceMe()){A.qHub();return}
      if(bFl()<5){card(`👑 <b>حوّل بيتك إلى قصر!</b><br><small>${B('أكمل','أكملي')} طوابق بيتك الخمسة أولًا في «🏗️ لعبة طوابق البيت» (عندك ${arn(bFl())} من ٥) 🤍</small>`,[['🏗️ لعبة الطوابق',()=>closeTo(()=>oldHouse('game'))],['لاحقًا',null,'sec']]);return}
      const st=[[QS.sal,SL('💚 الصلاة على محمد وآل محمد ٣٣ مرة بصوتك')],[QS.tas,'📿 سبحان اللَّه ٣٣ مرة بصوتك'],[QS.test,'📝 اختبار القصر: ٨ صحيحة من ١٠']],nx=st.findIndex(x=>!x[0]);
      const go1=nx===0?()=>voiceDeed(VSAL,33,'👑 القصر · الخطوة الأولى',()=>{QS.sal=1;qsv();jewels(5);A.palace()}):nx===1?()=>voiceDeed(VTAS,33,'👑 القصر · الخطوة الثانية',()=>{QS.tas=1;qsv();jewels(5);A.palace()}):()=>A.qTest();
      const wait=nx===2&&QS.tt&&Date.now()-QS.tt<180e3;
      card(`👑 <b>المرحلة السادسة: حوّل بيتك إلى قصر!</b><br><small>قصر كبير فيه بستان وحديقة بنافورة وحرّاس 💂</small><br><small style="line-height:1.9;display:block;text-align:right">${st.map(x=>(x[0]?'✅ ':'⬜ ')+x[1]).join('<br>')}</small>${wait?`<small style="color:#a0522d">⏳ ${B('راجع','راجعي')} دروسك… ${B('تستطيع','تستطيعين')} الاختبار بعد ${arn(Math.ceil((180e3-(Date.now()-QS.tt))/60e3))} دقيقة</small>`:''}`,
        (wait?[]:[[nx===2?'📝 ابدأ الاختبار':'🎙️ ابدأ الخطوة '+['الأولى','الثانية'][nx],go1]]).concat([['لاحقًا',null,'sec']]))},
    qTest(){let L=[];try{L=QBANK.filter(q=>(q.t==='mcq'&&q.o&&q.o.length>1&&q.o.length<=4||q.t==='tf')&&String(q.q).length<150)}catch(e){}
      if(L.length<10){QS.test=1;qsv();A.qBuild();return}for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}L=L.slice(0,10);let i=0,sc=0;
      const ask=()=>{if(i>=10)return fin();const q=L[i],hd=`📝 اختبار القصر · السؤال ${arn(i+1)} من ١٠ · ✔ ${arn(sc)}<br>`;
        const ok=()=>{sc++;i++;card(hd+'<b style="color:#1fa463">✔ صحيح! أحسنت</b>');setTimeout(ask,900)},no=c=>{i++;card(hd+`<b style="color:#c43d38">✖ الجواب الصحيح:</b> ${c}`,[['التالي ⬅️',ask]])};
        let op;if(q.t==='tf')op=[['✔ صحيح',q.a===true?ok:()=>no('صحيح')],['✖ خطأ',q.a===false?ok:()=>no('خطأ')]];
        else{const ord=q.o.map((o,k)=>k).sort(()=>Math.random()-.5);op=ord.map(k=>[q.o[k],k===q.a?ok:()=>no(q.o[q.a])])}
        card(hd+`<b style="font-size:16.5px">${q.q}</b>${q.t==='tf'?'<br><small>(صحيح أم خطأ؟)</small>':''}`,op);const r=ui.card.querySelector('.row');if(r)r.style.flexWrap='wrap'};
      const fin=()=>{if(sc>=8){QS.test=1;qsv();card(`🎉 <b>نجحت!</b> ${arn(sc)} من ١٠ ✔<br><small>هيّا نبني ${B('قصرك','قصركِ')}…</small>`,[['👷 ابدأ البناء',()=>A.qBuild()]])}
        else{QS.tt=Date.now();qsv();card(`🤍 ${arn(sc)} من ١٠ · ${B('تحتاج','تحتاجين')} ٨ للنجاح<br><small>${B('راجع','راجعي')} «📚 دروس الكتاب» ثم ${B('حاول','حاولي')} بعد ٣ دقائق 💪</small>`,[['📚 دروس الكتاب',()=>closeTo(()=>{try{document.querySelector('#wjDur')?show('wjDur'):show('home')}catch(e){}})],['حسنًا',null,'sec']])}};
      ask()},
    qBuild(){busy=1;let k=0;try{lookPt(SPOT.home[0]-2,SPOT.home[1])}catch(e){}card('👷 العمّال يبنون '+B('قصرك','قصركِ')+'… 🔨');
      const tk=setInterval(()=>{k++;card(`👷 العمّال يبنون ${B('قصرك','قصركِ')}… ${'🧱'.repeat(k)}`);try{tone(440+k*60,.08,'square',.05)}catch(e){}if(k>=6){clearInterval(tk);busy=0;QS.done=Date.now();qsv();refresh();try{Deco.pub()}catch(e){}
        jewels(50);try{confetti()}catch(e){}try{Aamal.grow('akhlaq')}catch(e){}
        card(`🎉 <b>مبارك! صار ${B('بيتك','بيتكِ')} قصرًا في الجنة 👑</b><br><small>فيه بستان وحديقة كبيرة بنافورة، وحرّاس يحرسونه 💂 · 💎 +٥٠</small>`,[['الحمد لله',null]])}},900)},
    // (v23.7) 👑 لوحة القصر: الدرجات + حيّ الخير + قصر في الجنة
    qHub(){const lv=palLv(),sn=SDL.filter(k=>sdLv(k)>=3).length,jn=jannahMe(),td=QS.lt===tdS();
      const st=[[lv>=2,SL('👑 القصر الذهبي: الصلاة على محمد وآل محمد ٥٠ مرة بصوتك')],[lv>=3,'✨ قصر الأنوار: سبحان اللَّه ٥٠ مرة بصوتك'],[sn>=4,`🤲 حيّ الخير: ٤ صدقات جارية (${arn(sn)} من ٤)`],[jn,'🌿 قصر في الجنة']];
      const bt=[];if(lv<3){if(td)bt.push(['⏳ الدرجة التالية غدًا',()=>card(`⏳ ${B('رفعتَ','رفعتِ')} ${B('قصرك','قصركِ')} اليوم ✔<br><small>درجة واحدة في اليوم… ${B('تعال','تعالي')} غدًا 🤍</small>`,[['حسنًا',null,'sec']]),'sec']);
        else bt.push(['⬆️ '+PLN[lv+1],()=>voiceDeed(lv===1?VSAL:VTAS,50,PLN[lv+1],()=>palUp())])}
      if(sn<4)bt.push(['🤲 حيّ الخير',()=>follow(()=>A.sdNext())]);else if(!jn)bt.push(['🌿 قصر في الجنة',()=>A.jannah()]);
      bt.push(['🎨 '+B('زيّن','زيّني')+' '+B('وادخل','وادخلي'),()=>closeTo(()=>oldHouse('deco')),'sec']);
      card(`<b>${jn?'🌿 '+B('قصرك','قصركِ')+' في الجنة':PLN[lv]}</b>${jn?'':` · الدرجة ${arn(lv)} من ٣`}<br><small style="line-height:1.9;display:block;text-align:right">${st.map(x=>(x[0]?'✅ ':'⬜ ')+x[1]).join('<br>')}</small>`,bt.concat([['لاحقًا',null,'sec']]));const r=ui.card.querySelector('.row');if(r)r.style.flexWrap='wrap'},
    sd(k){const N=SDN[k];if(!N)return;if(!palaceMe()){card(`🤲 ${N.e} ${N.n}<br><small>هذا «حيّ الخير»: ${B('تبنيه','تبنينه')} بعد أن ${B('تحوّل','تحوّلي')} بيتك إلى قصر 👑</small>`,[['👑 القصر',()=>A.palace()],['لاحقًا',null,'sec']]);return}
      go(sdDoor(k),()=>{const lv=sdLv(k),D0=SD[k]||{};if(lv>=3){card(N.done,[['الحمد لله',null]]);return}
        if(D0.d===tdS()){const nx=SDL.find(q=>sdLv(q)<3&&(SD[q]||{}).d!==tdS());card(`👷 ${N.e} ${N.n} ${'🧱'.repeat(lv)} · ${arn(lv)} من ٣ ✔<br><small>البنّاؤون ارتاحوا… ${B('تعال','تعالي')} غدًا للخطوة التالية 🤍<br>الصدقة الجارية تحتاج <b>مداومة</b></small>`,(nx?[[SDN[nx].e+' '+SDN[nx].n,()=>follow(()=>A.sd(nx))]]:[]).concat([['حسنًا',null,'sec']]));return}
        const D=lv%2?VTAS:VSAL;
        card(`${N.e} <b>${N.n}</b> · الخطوة ${arn(lv+1)} من ٣<br><small>${N.why}<br>${lv===0?'<b>الصدقة الجارية</b>: خيرٌ يبقى نفعه للناس، فيبقى أجره لك ما داموا ينتفعون به 🤍<br>':''}خطوة اليوم: ${D.e} ${D.n} ١٠ مرات بصوتك</small>`,
          [['🎙️ '+B('ابدأ','ابدئي'),()=>voiceDeed(D,10,N.e+' '+N.n+' · الخطوة '+arn(lv+1),()=>sdStep(k))],['لاحقًا',null,'sec']])})},
    sdNext(){const L=SDL.filter(k=>sdLv(k)<3),k=L.find(q=>(SD[q]||{}).d!==tdS())||L[0]||'w';A.sd(k)},
    // 🏠 (v32.0) دار الأيتام: يمشي الطفل إلى بابها ثم بطاقة فيها: عطاء اليوم، زيارة الأيتام، بناء الطابق التالي
    yatim(here){const run=()=>{const lv=ytLv(),T0=tdS(),dy=!night&&!sleeping,gift=lv>0&&YT.c!==T0,vis=lv>0&&YT.v!==T0,bld=lv<YTM&&!ADMF(),bt=[];ytMkUp();
        if(gift)bt.push(['🎁 '+B('استلم','استلمي')+' عطاء اليوم 💎 '+arn(ytJ(lv)),()=>A.ytGift()]);
        if(vis)bt.push(['🤍 '+B('زُر','زوري')+' الأيتام',()=>dy?A.ytVisit():card(`🌙 الأطفال في الدار نائمون الآن… ${B('تعال','تعالي')} في النهار ${B('وزُرهم','وزوريهم')} 🤍<br><small>${B('ادعُ','ادعي')} لهم بالخير والسعادة 🤲</small>`,[['🏠 الدار',()=>A.yatim(1)],['حسنًا',null,'sec']])]);
        if(bld){if(YT.d===T0)bt.push(['⏳ الطابق التالي غدًا',()=>card(`⏳ ${B('بنيتَ','بنيتِ')} طابقًا اليوم ✔<br><small>طابق واحد في اليوم… ${B('تعال','تعالي')} غدًا 🤍</small>`,[['🏠 الدار',()=>A.yatim(1)]]),'sec']);
          else{const D=lv%2?VTAS:VSAL;bt.push(['🔨 '+B('ابنِ','ابني')+' الطابق '+arn(lv+1),()=>voiceDeed(D,YTC[lv],'🏠 الطابق '+arn(lv+1)+' من دار الأيتام',()=>ytUp())])}}
        const st=lv?[[!gift,`🎁 عطاء الدار اليوم: 💎 ${arn(ytJ(lv))}`],[!vis,`🤍 زيارة الأيتام: ✨ +${arn(ytX(lv))} نقطة لمستواك`],[lv>=YTM,lv>=YTM?'🏠 الطوابق الخمسة مكتملة':`🔨 الطابق ${arn(lv+1)}: ${(lv%2?VTAS:VSAL).n} ${arn(YTC[lv])} مرّة`]]:[];
        card(lv?`🏠 <b>دار الأيتام</b> · ${arn(lv)} من ${arn(YTM)} طوابق<br><small style="line-height:1.9;display:block;text-align:right">${st.map(x=>(x[0]?'✅ ':'⬜ ')+x[1]).join('<br>')}</small>`
          :`🏠 <b>دار الأيتام</b><br><small>بيتٌ دافئ للأطفال الذين فقدوا آباءهم، فيه نومٌ ولعبٌ ودراسة ومحبّة 🤍<br>${B('ابنِ','ابني')} طابقها الأول بعمل صالح: ${VSAL.n} ${arn(YTC[0])} مرّات<br>وكلّ يوم تعطيك الدار جواهر 💎 (الطابق الأول ٢، والثاني ٣… والخامس ٦)<br>وكلّما ${B('زرتَ','زرتِ')} الأيتام ارتفع مستواك ✨</small>`,bt.concat([['لاحقًا',null,'sec']]));
        const r=ui.card.querySelector('.row');if(r)r.style.flexWrap='wrap'};
      if(here||V)run();else{try{lookPt(YTP[0],YTP[1])}catch(e){}go({x:YTP[0]-4.6,z:YTP[1],via:null},run)}},
    ytGift(){const lv=ytLv();if(!lv||YT.c===tdS()){A.yatim(1);return}YT.c=tdS();ytsv();jewels(ytJ(lv));ytMkUp();
      card(`🎁 <b>عطاء دار الأيتام اليوم</b> 💎 +${arn(ytJ(lv))}<br><small>الأطفال يدعون لك 🤲 · ${lv<YTM?`${B('ابنِ','ابني')} الطابق ${arn(lv+1)} فيصير العطاء 💎 ${arn(ytJ(lv+1))} كل يوم`:'دارك مكتملة، وعطاؤها أكبر عطاء 🌟'}</small>`,[['🏠 الدار',()=>A.yatim(1)],['حسنًا',null,'sec']])},
    ytVisit(){const lv=ytLv();if(!lv||YT.v===tdS()){A.yatim(1);return}
      const SC=[[`🧸 طفلٌ يتيم يجلس وحده حزينًا، ولا يلعب مع أحد… ماذا ${B('تفعل','تفعلين')}؟`,'👋 أسلّم عليه وأدعوه يلعب معي','أتركه وألعب وحدي','إدخال الفرح على قلب اليتيم من أحبّ الأعمال إلى اللَّه 🤍'],
        [`🍬 معك كيس حلويات، والأطفال في الدار ينظرون إليه…`,'🍬 أوزّعها عليهم وآكل معهم','آكلها وحدي','المسلم يحبّ لإخوانه ما يحبّ لنفسه، والكرم يجمع القلوب 🤍'],
        [`📚 بنتٌ صغيرة في الدار لا تعرف حلّ واجبها، وتكاد تبكي…`,'📚 أجلس معها وأساعدها بهدوء','أضحك عليها لأنها لم تعرف','مساعدة اليتيم في دراسته إحسانٌ إليه، والضحك عليه يجرح قلبه 🤍'],
        [`⚽ الأطفال في الدار يلعبون بالكرة وينادونك لتلعب معهم…`,'⚽ ألعب معهم وأفرح معهم','أقول: ليس عندي وقت لكم','اللعب مع الأيتام والابتسام لهم يُشعرهم أنهم ليسوا وحدهم 🤍']],
        q=SC[Math.floor(Date.now()/864e5)%SC.length],x=ytX(lv);
      const ok=()=>{try{life.say(kid,'السلام عليكم يا أصدقائي 🤍',3,2.4)}catch(e){}busy=1;setTimeout(()=>{busy=0;YT.v=tdS();ytsv();try{const d=Aamal.d;d.ytXp=(d.ytXp|0)+x;Aamal.save()}catch(e){}
          try{Aamal.grow('akhlaq')}catch(e){}try{burst();joyT=1.1}catch(e){}try{Alqab.soon()}catch(e){}ytMkUp();
          card(`🤍 ${B('زرتَ','زرتِ')} الأطفال الأيتام فضحكوا وفرحوا بك 😊<br><b style="color:#7b3fe0;font-size:18px">✨ +${arn(x)} نقطة لمستواك</b><br><b style="color:#1fa463;font-size:17px">🌟 هذا عمل صالح!</b><br><small>${q[3]}<br>وكافل اليتيم قريبٌ من رسول اللَّه صلى الله عليه وآله في الجنة</small>`,[['الحمد لله',null]])},1200)};
      card(q[0],[[q[1],ok],[q[2],()=>card(`🤍 ليس هكذا… ${q[3]}`,[['🔁 '+B('جرّب','جرّبي')+' مرّة أخرى',()=>A.ytVisit()]]),'sec']])},
    jannah(){if(jannahMe()){card(`🌿 <b>${B('قصرك','قصركِ')} في الجنة</b><br><small>أنهار من ماء ولبن وعسل تجري بين الأشجار، كما وصف القرآن الكريم أنهار الجنة 🤍<br>نسأل اللَّه أن يجعلنا من أهلها 🤲</small>`,[['اللهم آمين 🤲',null]]);return}
      if(!palaceMe()){A.palace();return}const c=jnChk(),all=c.every(x=>x[0]);
      card(`🌿 <b>قصر في الجنة</b> · المرحلة الأخيرة<br><small>${B('يتحوّل','يتحوّل')} ${B('قصرك','قصركِ')} إلى منظرٍ من الجنة: أنهار من ماء ولبن وعسل بين الأشجار، وجسور ذهبية، وأنوار 🤍<br>الجنة جزاء من <b>داوم</b> على الخير:</small><br><small style="line-height:1.9;display:block;text-align:right">${c.map(x=>(x[0]?'✅ ':'⬜ ')+x[1]).join('<br>')}</small>`,
        all?[['🌿 '+B('حوّل','حوّلي')+' قصري',()=>jnGo()],['لاحقًا',null,'sec']]:[['حسنًا',null,'sec']]);const r=ui.card.querySelector('.row');if(r)r.style.flexWrap='wrap'},
    guards(){const g=life.palG&&life.palG[0];if(!V){const D=day();D.grd=1;dsv()}if(g)life.say(g,'وعليكم السلام'+yaN()+' 💂',3,2.4);card(`💂 حرّاس ${V?'قصر '+V.nick:B('قصرك','قصركِ')} يحرسونه ليلًا ونهارًا 🤍`);setTimeout(()=>card(''),2200)},
    // (v18.4) 👑 المدير يدخل مدينة أي مشترك: يرى بناياته وبيته وسوره وحديقته ووسخ بيته، بلا جواهر ولا مهمّات
    aVisit(r){if(drv)leaveCar(1);card('');inSchool=false;adm=r;vr={id:r.id,h:r.h,p:r.p,nick:r.nick};V={lv:Madina.fromCode(r.m||'00000'),f:r.f|0||1,u:r.u||'',nick:short(r.nick),flg:r.flg,dt:r.dt|0,pq:!!(r.h&&r.h.q),pl:(r.h&&r.h.ql)|0,sd:String((r.h&&r.h.sd)||''),pj:!!(r.h&&r.h.qj),yt:(r.h&&r.h.yt)|0,mr:(r.h&&r.h.mr)|0,sx:r.sx||(r.p&&r.p.sx)};
      at={x:-2.6,z:6,via:null};kid.position.set(at.x,0,at.z);kid.visible=true;path=[];busy=0;refresh();setBar();try{cityView()}catch(e){}
      // (v18.6) طلب الشيخ: لا تفتح بطاقة الإنجازات وحدها عند الدخول (تغطّي المدينة)؛ تُفتح من زر «📋 إنجازاته» فقط، وسطر الاسم يختفي بعد ٤ ثوانٍ
      ui.msg.textContent=`👑 مدينة ${V.nick} · ${B('أنت','أنتِ')} تشاهدها كمدير`;const mt=ui.msg.textContent;setTimeout(()=>{if(ui.msg.textContent===mt)ui.msg.textContent=''},4000)},
    aInfo(){const r=adm;if(!r||!V)return;const s=r.sm||{},lv=V.lv,P=Madina.PARTS,u=String(V.u||''),n=x=>arn(x|0),st=Madina.stageOf?Madina.stageOf(lv):null;
      const bl=Object.keys(P).map(k=>`${P[k].e}${(lv[k]|0)?'★'.repeat(lv[k]|0):'—'}`).join(' '),W=['لا سور','سور خشبي','سور حجري','سور رخامي'],G=['بلا حديقة','حديقة خضراء','ورود وممرّ','نافورة'],tr=[2,3,4].filter(i=>+u[i]>0).length,hp=+u[5]||0;
      card(`<b>👑 مدينة ${V.nick}</b>${st?` <small>· ${st[1]} ${st[0]}</small>`:''}<br><small style="line-height:1.8">${bl}${hp?` 🏥${'★'.repeat(hp)}`:''}<br>🏠 ${n(V.f)} ${V.f>2&&V.f<11?'طوابق':'طابق'} · 🧱 ${W[+u[0]||0]} · 🌳 ${G[+u[1]||0]} · 🍎 ${n(tr)}/٣
        ${r.sm?`<br>⭐ ${n(r.lv)} · 📚 ${n(s.st)}/٦ · 📖 ${n(s.hz)} سورة · 🤲 ${n(s.pr)} صلاة · 💎 ${n(s.j)}`:''}<br>${V.dt?`<b style="color:#8a5a2b">🧹 بيته متّسخ (${n(V.dt)} من ٤) — ${V.dt>=3?'منذ أيام بلا عمل صالح':'قلّت أعماله'}</b>`:'<b style="color:#1fa463">✨ بيته نظيف</b>'}</small>`,
        [V.dt?['🧹 نبّهه ينظّف',()=>{try{Idara.kidDo(r.id,'clean',r)}catch(e){}}]:['🌟 شجّعه',()=>{try{Idara.kidDo(r.id,'cheer',r)}catch(e){}}],['🎁 جائزة',()=>{try{Idara.gift(r.id,r.nick,r.av)}catch(e){}}],['🏡 بيته',()=>A.fhouse()],['👀 أكمل المشاهدة',null,'sec']]);
      ui.card.querySelector('.row').style.flexWrap='wrap'},
    aBack(){const id=adm&&adm.id;adm=null;V=null;vr=null;try{ui.close()}catch(e){}if(id&&window.Idara&&Idara.card)setTimeout(()=>Idara.card(id),200)},
    back(){V=null;vr=null;adm=null;at=homeAt();{const h=homeAt();kid.position.set(h.x,0,h.z)}path=[];refresh();setBar();card('');
      ui.msg.textContent=""}});
  const BAR_ME=ui.bar.innerHTML,BAR_V=`<button data-a="back"><b>🏙️</b>ارجع لمدينتي</button>`; // (v19.7) طلب الشيخ: زر واحد صغير فقط حتى لا يُشغل الطفل عن المشاهدة
  const BAR_A=`<button data-a="aBack"><b>🛡️</b>الإدارة</button><button data-a="aInfo"><b>📋</b>إنجازاته</button><button data-a="fhouse"><b>🏡</b>بيته</button>`;
  function setBar(){ui.bar.innerHTML=adm?BAR_A:V?BAR_V:BAR_ME;ui.bar.style.gridTemplateColumns='';ui.bar.classList.toggle('vone',!!V&&!adm);
    ui.bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{try{window.Bayt&&Bayt.sTap()}catch(e){}if(sleeping&&b.dataset.a!=="back"&&!adm){sleepCard();return}if(inSchool&&!V&&b.dataset.a!=='school'){schoolCard();return}const a=b.dataset.a;if(adm){A[a]();return}if(busy||path.length&&!wander)return;if(a==='back'||a==='friends'){if(foc&&a!=='back')cityView();A[a]();return}follow(()=>A[a]())});
    const p=prayerNow();if(!V&&p&&!day().pr[p])ui.bar.querySelector('[data-a=mosque]').classList.add('hot');try{if(V&&foc)cityView();hosLbl()}catch(e){}}
  // (v15.3) 🏥 زر المستشفى (يسار الشاشة): الكاميرا تطير وتعرض المستشفى بعرض الشاشة من جهة الشارع، ومرة ثانية «🏙️ مدينتي» ترجع للمدينة كلها
  const hosBtn=ui.hos,HOME={th:cam0.th,ph:cam0.ph,dist:cam0.dist};
  // (v15.4) صار زر «📍 الأماكن»: المستشفى ومدينة الألعاب، كلٌّ يُعرض بعرض الشاشة
  const VIEWS={hp:{P:[HSP[0]-1,1.8,HSP[1]+.6],th:-1.2,ph:.95,w:15},pk:{P:[PKC[0]+.5,2.6,PKC[1]],th:1.2,ph:1,w:18}};
  function viewAt(k){const v0=VIEWS[k],v=Object.assign({},v0,{P:[fX(v0.P[0]),v0.P[1],v0.P[2]]}),hf=Math.atan(Math.tan(22.5*Math.PI/180)*cam.aspect),d=Math.max(24,Math.min(MAXD,v.w/(2*Math.tan(hf))));fol=0;flyTo({c:v.P,l:v.P,th:v.th,ph:v.ph,dist:d});foc=k;hosLbl()}
  function hosView(){viewAt('hp')}
  function cityView(){fol=0;if(!foc)return;flyTo({c:C0,l:LK0,th:HOME.th,ph:HOME.ph,dist:HOME.dist});foc=null;hosLbl()}
  function hosLbl(){if(!hosBtn)return;hosBtn.hidden=!!V;let d=0;try{d=drv}catch(e){}hosBtn.innerHTML=d?'<b>🗺️</b>مشاويري':'<b>🗺️</b>إلى أين؟';hosBtn.classList.add('go');} // (v17.9) طلب الشيخ: لا زر «🏙️ مدينتي» — الزر دائمًا «إلى أين؟»، وعرض المدينة كلها صار مربّعًا في اللوحة
  // (v15.6) طلب الشيخ: الوصول إلى الأماكن صعب على الطفل → زر كبير «🗺️ إلى أين؟» يفتح لوحة صور لكل الأماكن،
  // يلمس الطفل المكان فيمشي إليه وحده (أسرع في الرحلات) والكاميرا تتبعه، ثم يبدأ العمل الصالح هناك
  function canGo(){if(busy||carry||escort||fallEsc){card(`🙂 ${B('أكمل','أكملي')} ما ${B('تفعله','تفعلينه')} أوّلًا`);setTimeout(()=>card(''),1500);return false}return true}
  function faceTo(x,z,k){kid.userData.fa={x,z,k:k||4}}
  function follow(f){if(busy)return;fol=1;fast=1;foc='kid';hosLbl();f();if(!path.length)fast=0}
  // (v39.3) 👑 الأطفال يزورون مدينة الشيخ (uid المدير من voices/st)
  async function shkVisit(){const API=window.OnlineAPI,u=SHK_D.st&&SHK_D.st.u;if(!API||!u)return;if(!navigator.onLine){card('📡 زيارة مدينة الشيخ تحتاج إنترنت');setTimeout(()=>card(''),1800);return}
    let h={},p={};try{if(API.init)await API.init();const [x,y]=await Promise.all([API.db.ref('houses/'+u).get(),API.db.ref('profiles/'+u).get()]);h=x.val()||{};p=y.val()||{}}catch(e){}
    if(drv)leaveCar(1);inSchool=false;A.visit({id:u,nick:'الشيخ',av:'🏙️',adm:true,f:5,u:'333333',m:'33333',h,p,shk:1});setTimeout(()=>{try{if(V&&V.am)lookPt(-27,-43)}catch(e){}},1800)}
  const PLACES=()=>[['🏡','بيتي',()=>go(homeAt(),()=>tap({p:'home'}))],['🕌','الجامع',()=>A.mosque()],['🎒','مدرستي',()=>A.mySchool()],
    ['🏫','مدرسة القرآن',()=>A.school()],['📚','المكتبة',()=>A.library()],['🏥','المستشفى',()=>{if(hpLv()>0)A.hospital();else{hosView();setTimeout(()=>{try{Binaa.open('hp')}catch(e){}},700)}},1],
    ['🎡','مدينة الألعاب',()=>A.park(),1],['🛒','السوق',()=>card('🛒 أيّ دكّان؟',[...MKT.map(m=>[m[4],()=>follow(()=>A.mk(m[0]))]),['لاحقًا',null,'sec']])],
    ['🐄','المزرعة',()=>A.farm('any')],['🦆','البطّ في النهر',()=>A.ducks()],['🐑','المرعى',()=>A.sheep()],['⛲','النافورة',()=>A.plaza()],
    ['🔥','التنّور',()=>A.tannour()],['⚽','الملعب',()=>A.football()],['🚌','موقف الباص',()=>A.busStop()],
    ['🏠','دار الأيتام',()=>A.yatim()],['👮','مركز الشرطة',()=>A.police()],['⚡','محطة الكهرباء',()=>A.power()],['📜','شيخ المكتبة',()=>A.sheikh()],['👴','بيت جدّو',()=>A.grandpa()],...(palaceMe()?[['👑','قصري',()=>A.palace(),1],['🤲','حيّ الخير',()=>A.sdNext()]]:[]),['📖','حلقة القرآن',()=>A.halaqa()],['🔭','النجوم',()=>A.stars()],
    ...(festNow()==='ramadan'?[['🌴','إفطار صائم',()=>A.iftar()]]:[]),
    ...(!ADMF()&&SHK_D.st&&SHK_D.st.u?[['👑','مدينة الشيخ',()=>{goBox.hidden=true;shkVisit()},1]]:[]),['🏙️','المدينة كلها',()=>{goBox.hidden=true;cityView()},1],['🏳️','علم مدرستي',()=>{try{Flag.pick(()=>{})}catch(e){}},1],['🚦','تعليم السياقة',()=>A.drvs()],['🚗','معرض السيارات',()=>A.showroom()],...(CARS.cur?[['🚙','سيارتي',()=>A.mycar()]]:[]),['🏊',B('مسبح الأولاد','مسبح البنات'),()=>A.pool()],
    ['☕','الدربونة القديمة',()=>A.cafe()],['🕰️','برج الساعة',()=>go({x:19.2,z:-.9,via:null},()=>A.clock())],['🐾','حيواني الأليف',()=>A.pet(),1],['🎨','سمِّ ولوّن',()=>A.paint(),1],['🖼️','ألبومي',()=>openAlbum(),1]];
  const goBox=document.createElement('div');goBox.className='m3go';goBox.hidden=true;ov.appendChild(goBox);
  const srN=t=>String(t||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\u0600-\u06FFa-z0-9 ]/gi,' ').replace(/\s+/g,' ').trim().toLowerCase();
  // كلمات إضافية يبحث بها الطفل عن كل مكان
  const SKW={'بيتي':'البيت منزل دار','الجامع':'مسجد صلاة اذان','مدرستي':'المدرسة دراسة صف','مدرسة القرآن':'قران حفظ سور','المكتبة':'كتب وردي قراءة','المستشفى':'مرض طبيب دكتور اسعاف',
    'مدينة الألعاب':'العاب ملاهي دولاب حديقة','السوق':'خباز فاكهة حلويات دكان','المزرعة':'بقر دجاج حيوانات','البطّ في النهر':'بط نهر ماء','المرعى':'غنم خراف راعي','النافورة':'ماء حمام','التنّور':'خبز','الملعب':'كرة قدم رياضة',
    'موقف الباص':'باص حافلة','مركز الشرطة':'شرطي امن محفظة','محطة الكهرباء':'كهرباء طاقة شمس رياح','شيخ المكتبة':'شيخ سؤال كتاب','بيت جدّو':'جد جدي حكاية','حلقة القرآن':'قران حلقة','النجوم':'منظار سماء قمر',
    'تعليم السياقة':'سياقة سيارة رخصة قيادة','معرض السيارات':'سيارة سيارات شراء معرض','سيارتي':'سيارة اركب سوق قيادة','مسبح الأولاد':'مسبح سباحة ماء','مسبح البنات':'مسبح سباحة ماء','علم مدرستي':'علم دولة',
    'الدربونة القديمة':'مقهى شاي دربونة','برج الساعة':'ساعة وقت','حيواني الأليف':'قطة عصفور ارنب','سمِّ ولوّن':'الوان شارع اسم','المدينة كلها':'مدينتي منظر كامل','ألبومي':'صور كاميرا','إفطار صائم':'رمضان تمر افطار','قصري':'قصر جنة انهار ذهبي انوار','دار الأيتام':'ايتام يتيم يتامى ميتم اطفال صدقة جواهر','حيّ الخير':'صدقة جارية سبيل ماء روضة اطفال مخبز خبز مضيف خير'};
  // (v18.2) مجموعات اللوحة: 1 أماكني · 2 المدينة · 3 ألعاب · 4 طبيعة · 5 أشيائي
  const GRP={'بيتي':1,'الجامع':1,'مدرستي':1,'مدرسة القرآن':1,'المكتبة':1,'حلقة القرآن':1,'شيخ المكتبة':1,'بيت جدّو':1,'قصري':1,'حيّ الخير':2,
    'السوق':2,'المستشفى':2,'دار الأيتام':2,'مركز الشرطة':2,'موقف الباص':2,'الدربونة القديمة':2,'برج الساعة':2,'النافورة':2,'التنّور':2,'محطة الكهرباء':2,'إفطار صائم':2,
    'مدينة الألعاب':3,'الملعب':3,'مسبح الأولاد':3,'مسبح البنات':3,'تعليم السياقة':3,'معرض السيارات':3,'سيارتي':3,
    'المزرعة':4,'المرعى':4,'البطّ في النهر':4,'النجوم':4,'حيواني الأليف':4,
    'سمِّ ولوّن':5,'ألبومي':5,'علم مدرستي':5,'المدينة كلها':2};
  function openGo(){goBox.classList.remove('m3alb');const L=PLACES(),C=[['#dff5e3','#9fd3aa'],['#dcecff','#9dbde6'],['#ffe1ec','#e6a9bf'],['#fff3c4','#e3c56e'],['#ece3ff','#b9a6e6'],['#d9f5f1','#94d1c8']];
    const D=day(),tl=thirsty().filter(k=>!D.tr[k]).length,ll=litter().filter(k=>!D.lt[k]).length,sl=Math.min(5,D.sl|0);
    const TK=[['💧',B('اسقِ','اسقي')+' الأشجار العطشى',tl?`باقي ${arn(tl)} 🌳`:'كلها شربت اليوم ✔',!tl,()=>A.water(),'#dcf0ff','#93bfe6'],
      ['👋',B('سلّم','سلّمي')+' على جيرانك '+B('وردّ','وردّي')+' السلام',sl<5?`${arn(sl)} من ${arn(5)} اليوم`:'أكملتها اليوم ✔ (والسلام دائمًا جميل)',sl>=5,()=>A.salamNear(),'#dff5e3','#9fd3aa'],
      ['🧹',B('نظّف','نظّفي')+' الطريق',ll?`باقي ${arn(ll)} 🗑️`:'المدينة نظيفة ✔',!ll,()=>A.clean(),'#fff3c4','#e3c56e'],
      ['🎁',B('ابحث','ابحثي')+' عن هدية اليوم المخفية',D.gf?'وجدتها اليوم ✔':'صندوق أحمر صغير في مكانٍ ما 🔍',!!D.gf,()=>A.giftHint(),'#ffe1ec','#e6a9bf'],
      PETS[PET.k]?[PETS[PET.k][0],B('أطعم','أطعمي')+' '+PETS[PET.k][1],PET.d===today()?'شبعان اليوم ✔':'جائع ينتظرك 🥺',PET.d===today(),()=>A.pet(),'#ece3ff','#b9a6e6']
        :['🐾',B('اختر','اختاري')+' حيوانك الأليف','قطّة أو عصفور أو أرنب يمشي معك 💚',false,()=>A.pet(),'#ece3ff','#b9a6e6']];
    // (v16.9) مهمّات إضافية: سؤال شيخ المكتبة، والمحفظة الضائعة، والحنفية المفتوحة
    {const lv=ytLv(),T0=tdS(),g=lv&&YT.c!==T0,v=lv&&YT.v!==T0,b=lv<YTM&&YT.d!==T0&&!ADMF();TK.push(['🏠','دار الأيتام',!lv?B('ابنِ','ابني')+' طابقها الأول بعمل صالح 🔨':g?'🎁 عطاؤها اليوم 💎 '+arn(ytJ(lv))+' ينتظرك':v?'🤍 الأيتام ينتظرون زيارتك ✨':b?'🔨 '+B('ابنِ','ابني')+' الطابق '+arn(lv+1):'أكملتها اليوم ✔',!g&&!v&&!b,()=>A.yatim(),'#ffe1ec','#e6a9bf'])}
    TK.push(['📜','سؤال شيخ المكتبة من الكتاب',D.shq?'أجبت اليوم ✔':'سؤال جديد كلّ يوم 📖',!!D.shq,()=>A.sheikh(),'#fff3c4','#e3c56e']);
    if(!night&&!D.wl)TK.push(['👛',D.wlc?B('سلّم','سلّمي')+' المحفظة للشرطة':'محفظة ضائعة على الرصيف',D.wlc?'هيّا إلى مركز الشرطة 👮':B('ابحث','ابحثي')+' عنها '+B('وردّها','وردّيها')+' لصاحبها',false,()=>D.wlc?A.police():A.wallet(),'#dcecff','#9dbde6']);
    if((CARS.own||[]).length&&!V){const M=todayMs(),n=M.filter(m=>D.ms.d[m[0]]).length;TK.push(['🤝','مشاوير الخير '+B('بسيارتك','بسيارتكِ'),n>=M.length?'أكملتها اليوم ✔ 🏅':`${arn(n)} من ${arn(M.length)} · ${B('أوصل','أوصلي')} الناس 🚗`,n>=M.length,()=>A.mycar(),'#dcecff','#9dbde6'])}
    if(!V&&window.Hijab&&Hijab.girl()){const hd=Hijab.st.d===Hijab.today();TK.push(['🧕','مهمة حجابي',hd?'أنجزتِها اليوم ✔':'مهمة اليوم وهدايا 🎁',hd,()=>Hijab.open(),'#ffe1ec','#e6a9bf'])}
    if(leakDay()&&!D.lk)TK.push(['🚰','حنفية مفتوحة والماء يضيع','قرب سبيل الماء على الرصيف 💧',false,()=>A.leak(),'#d9f5f1','#94d1c8']);
    const hero=D.hero?`🌟 ${B('أنت','أنتِ')} بطل المدينة اليوم!`.replace('بطل',B('بطل','بطلة')):`🌟 ${B('أكمل','أكملي')} السقي والسلام والتنظيف ${B('لتصير','لتصيري')} ${B('بطل','بطلة')} المدينة اليوم`;
    const bl=`🌷 ${B('مدينتك','مدينتكِ')} أزهرت بـ ${arn(BLOOM.n|0)} ${(BLOOM.n|0)===1?'عمل صالح':'من أعمالك الصالحة'}`;
    // (v18.2) طلب الشيخ: «القائمة صارت كبيرة، اختصرها ورتّبها» → تبويبات صغيرة، كل تبويب يعرض مجموعة واحدة فقط
    const TABS=[['✅','مهمّاتي'],['🕌','أماكني'],['🏙️','المدينة'],['🎡','ألعاب'],['🌳','طبيعة'],['🎨','أشيائي']];
    let tab=0;try{tab=Math.min(5,+localStorage.getItem('usul5_m3tab')||0)}catch(e){}
    goBox.innerHTML=`<div class="in m3gt"><input class="srch" type="search" placeholder="🔍 ابحث: الشرطة، المسبح، جدّو…" aria-label="بحث"><div class="nores" hidden>🤍 ما وجدنا مكانًا بهذا الاسم… ${B('جرّب','جرّبي')} كلمة أخرى</div><div class="tabs">${TABS.map((t,i)=>`<button data-tab="${i}"><b>${t[0]}</b>${t[1]}</button>`).join('')}</div><div class="pane" data-p="0"><div class="st">${hero}<br><small>${bl}</small></div><div class="tk">${TK.map((t,i)=>`<button data-t="${i}" class="${t[3]?'ok':''}" style="--c:${t[5]};--d:${t[6]}"><b>${t[0]}</b><span>${t[1]}<small>${t[2]}</small></span><i>${t[3]?'✔':'◀'}</i></button>`).join('')}</div></div><div class="pane g" data-p="x">${L.map((p,i)=>`<button data-i="${i}" data-g="${GRP[p[1]]||2}" style="--c:${C[i%6][0]};--d:${C[i%6][1]}"><b>${p[0]}</b>${p[1]}</button>`).join('')}</div><div class="bot"><div class="gqr"><b>📱 دقّة الصورة</b>${[['a','تلقائي'+(gqSet()==='a'?'<small style="display:block;font-size:11px;opacity:.85">('+({l:'ضعيفة',m:'متوسطة',h:'عالية'})[gqTier()]+')</small>':'')],['l','ضعيفة'],['m','متوسطة'],['h','عالية']].map(([k,n])=>`<button data-gq="${k}" class="${gqSet()===k?'on':''}">${gqSet()===k?'✔ ':''}${n}</button>`).join('')}</div><button class="x">✖ إغلاق</button></div></div>`;
    goBox.hidden=false;card('');
    {const q=goBox.querySelector('.srch'),nr=goBox.querySelector('.nores'),tbs=goBox.querySelector('.tabs'),p0=goBox.querySelector('[data-p="0"]'),st=p0.querySelector('.st');
      const tiles=[...goBox.querySelectorAll('.g button[data-i]')],tks=[...goBox.querySelectorAll('.tk button')];
      const show=()=>{tbs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.tab===tab));p0.hidden=tab!==0;st.hidden=false;tks.forEach(b=>b.hidden=false);tiles.forEach(b=>b.hidden=+b.dataset.g!==tab);nr.hidden=true;tbs.hidden=false};
      tbs.onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();try{window.Bayt&&Bayt.sTap()}catch(x){}tab=+b.dataset.tab;try{localStorage.setItem('usul5_m3tab',tab)}catch(x){}show()};
      // 🔍 البحث يبحث في كل التبويبات معًا (بلا تشكيل، أ/إ/آ=ا، ة=ه، ى=ي)
      const doS=()=>{const v=srN(q.value);if(!v){show();return}let n=0;tbs.hidden=true;st.hidden=true;tiles.forEach(b=>{const p=L[+b.dataset.i],ok=srN(p[1]+' '+(SKW[p[1]]||'')).includes(v);b.hidden=!ok;if(ok)n++});
        tks.forEach(b=>{const ok=srN(b.textContent).includes(v);b.hidden=!ok;if(ok)n++});p0.hidden=!tks.some(b=>!b.hidden);nr.hidden=n>0};
      show();q.oninput=doS;q.onkeydown=e=>{if(e.key==='Enter'){const f=tiles.find(b=>!b.hidden)||tks.find(b=>!b.hidden);if(f&&q.value)f.click()}}}
    goBox.onclick=e=>{const b=e.target.closest('button');if(e.target===goBox||b&&b.classList.contains('x')){goBox.hidden=true;return}if(!b)return;
      if(b.dataset.gq){try{localStorage.setItem(GQK,b.dataset.gq);localStorage.removeItem(GQA)}catch(x){}goBox.hidden=true;ui.close();setTimeout(()=>open(),120);return}
      try{window.Bayt&&Bayt.sTap()}catch(x){}goBox.hidden=true;const p=b.dataset.t!=null?[0,0,TK[+b.dataset.t][4]]:L[+b.dataset.i];if(sleeping){sleepCard();return}if(inSchool&&!(p&&p[3])){schoolCard();return}
      if(busy||path.length&&!wander){card('🚶 '+B('انتظر','انتظري')+' قليلًا حتى '+B('تصل','تصلي')+' 🙂');setTimeout(()=>card(''),1600);return}
      if(p[3]){p[2]();return}follow(p[2])}}
  // ===== (v17.1) 🚗 سيارة الطفل: يتعلّم السياقة ← رخصة ← سيارة بشرط عمل صالح بصوته ← يسوقها في شوارع المدينة =====
  // تسير السيارة في المسار الخارجي للشارع الرئيسي (x=±LX قديمًا = ±3.08 بعد التوسيع) وفي الشارعين الفرعيين z=±4.6،
  // تقف عند الإشارة الحمراء وخلف السيارات، وتدخل الشارع الرئيسي من الفرعي حين يقف السير. المس الشارع لتذهب، و«🅿️ انزل» لتنزل.
  const LX=1.578,SZ=5.15;let myCar=null,drv=0;const cS={x:PALZ?-12.6:-11,z:PALZ?-SZ:SZ,h:Math.PI/2,path:[],wait:0,park:1,said:0,pd:null,go:null,gw:0,sp:0,st:0};
  // (v17.6) طلب الشيخ: «السيارة تقف في الشارع وتسحقها السيارات» ← السيارة لا تقف في الشارع الرئيسي أبدًا:
  // مواقف 🅿️ خارج الشارع عند الأماكن (مدخل يعبر الرصيف)، والشارعان الفرعيان z=±4.6 (لا سير فيهما). «انزل» في الشارع = تذهب لأقرب موقف أوّلًا.
  const PADS={sc:{x:CPADS[0][0],z:CPADS[0][1]},mk:{x:CPADS[1][0],z:CPADS[1][1]},pk:{x:CPADS[2][0],z:CPADS[2][1]},hp:{x:CPADS[3][0],z:CPADS[3][1]}};
  const SIDEP={get home(){return PALZ?{x:-12.6,z:-4.6,side:1}:{x:-11,z:4.6,side:1}},m:{x:11,z:4.6,side:1},bl:{x:-12,z:-4.6,side:1},br:{x:12,z:-4.6,side:1}};
  if(!V)Object.values(PADS).forEach(p=>{const s=p.x<0?-1:1,G=new T.Group(),nc=Math.abs(fX(p.x)),asp=new T.MeshLambertMaterial({color:night?0x34363b:0x4a4d54}),wl=new T.MeshBasicMaterial({color:night?0xb8b8b8:0xffffff});
    const pl=(w,d,m,x,y,z)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;G.add(o);return o};
    pl(3.6,2.5,asp,0,.02,0);pl(S1-R1+.1,2.3,asp,-s*((S1+R1)/2-nc),.026,0);
    [-1.18,1.18].forEach(z=>pl(3.4,.09,wl,0,.03,z));pl(.09,2.45,wl,s*1.72,.03,0);
    const pole=new T.Mesh(new T.CylinderGeometry(.05,.06,2.2,6),new T.MeshLambertMaterial({color:0x4a4f5a}));pole.position.set(s*1.95,1.1,1.35);G.add(pole);
    const sg=textSprite(T,'🅿️ موقف','rgba(30,90,200,.95)','#ffffff');sg.scale.set(1.5,.33,1);sg.position.set(s*1.95,2.35,1.35);G.add(sg);
    G.position.set(p.x,0,p.z);G.userData.pad=1;life.g.add(G)});
  const KC={on:false,dir:1,z:0};
  function placeCar(){if(myCar){life.g.remove(myCar);myCar=null}if(V||!CARS.cur)return;const d=CARL.find(c=>c[0]===CARS.cur);if(!d)return;
    myCar=life.mkCar(CCOL[CARS.col|0][0],d[3],carOpt());myCar.userData.act='mycar';life.g.add(myCar);if(drv)return;cS.x=PALZ?-12.6:-11;cS.z=PALZ?-SZ:SZ;cS.h=Math.PI/2;cS.path=[];cS.park=1;cS.pd=null}
  // معرض السيارات: نماذج على المنصّات تدور ببطء، وسيارة التعليم في الساحة
  const shows=[];if(!V){[[-2.6,-1.5],[0,-1.5],[2.6,-1.5],[-1.3,1.6],[1.3,1.6]].forEach(([x,z],i)=>{const c=CARL[i],v=life.mkCar(CCOL[[0,1,0,2,0][i]][0],c[3]);v.position.set(SHOW[0]+x,.24,SHOW[1]+z);v.scale.multiplyScalar(.9);life.g.add(v);shows.push(v)})}
  const tCar=V?null:life.mkCar(0xffffff,'sedan');if(tCar){const sg=new T.Mesh(new T.BoxGeometry(.7,.3,.4),new T.MeshStandardMaterial({color:0xffd23f}));sg.position.set(0,1.42,0);tCar.add(sg);tCar.position.set(DRV[0]+4.6*1.12*.9,0,DRV[1]);life.g.add(tCar)}
  placeCar();
  const roadPt=(x,z)=>{if(Math.abs(Math.abs(z)-4.6)<2.2&&Math.abs(x)>2.3&&!(PALZ&&z>0&&x<0))return {x:sign(x)*Math.max(6.4,Math.min(12.6,Math.abs(x))),z:sign(z)*4.6,side:1};return {x:0,z:Math.max(-280,Math.min(280,z)),side:0}};
  // (v30.7) الشيخ: «السيارة تدخل بالناس والأشجار، ورجوعها للخلف غير مرتّب… خلّيها أقرب للواقع».
  // المسار صار يُحسب بالإحداثيات المرسومة (بعد توسيع الشارع) من «مقاطع» ناعمة: منحنيات انعطاف حقيقية (هيرمِت)، ودوران للخلف (U)،
  // والخروج من الموقف أو الشارع الفرعي بالرجوع للخلف مع لفّ المقود حتى تستقيم السيارة باتجاه السير ثم تمشي للأمام.
  // السيارة تتبع المقطع بالمسافة فلا «تنزلق» جانبًا، واتجاهها من مماسّ المسار. وقبل كل خطوة تنظر أمامها في مسارها:
  // إنسان أو سيارة ⇒ تقف حتى يبتعد. الدخول للشارع الرئيسي أو العبور: تنتظر خلوّ السير، وعند التقاطع: الإشارة.
  const hd=d=>d>0?0:Math.PI,hx=s=>s>0?Math.PI/2:-Math.PI/2,PADX=fX(4.75),MTH=S1-.6; // MTH: مدخل الشارع الفرعي — السيارة تستقيم قبل أن تدخل بين سياجي الأرضين
  function herm(A,B,rv,kk){const d=Math.hypot(B[0]-A[0],B[1]-A[1]),k=d*(kk||1)*(rv?-1:1),m0=[Math.sin(A[2])*k,Math.cos(A[2])*k],m1=[Math.sin(B[2])*k,Math.cos(B[2])*k],n=Math.max(10,Math.ceil(d/.12)),P=[];
    for(let i=0;i<=n;i++){const t=i/n,t2=t*t,t3=t2*t,a=2*t3-3*t2+1,b=t3-2*t2+t,c=-2*t3+3*t2,e=t3-t2;P.push([a*A[0]+b*m0[0]+c*B[0]+e*m1[0],a*A[1]+b*m0[1]+c*B[1]+e*m1[1]])}return P}
  const seg=(A,B)=>[[A[0],A[1]],[B[0],B[1]]];
  function arcU(X0,z0,d,X1){const cx=(X0+X1)/2,r=Math.abs(X1-X0)/2,P=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI;P.push([cx+(X0-cx)*Math.cos(a),z0+d*r*1.25*Math.sin(a)])}return P}
  function leg(P,o){const C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return Object.assign({P,C,len:C[C.length-1],s:0,i:0},o||{})}
  // مقطع على حارة (d اتجاه السير): ينتقل بنعومة إلى الحارة المطلوبة ثم يكمل مستقيمًا
  function laneLeg(P,d,z2,lx){const X=d*(lx||LO),L=[];let z=P[1];if((z2-z)*d<.3)return L;
    if(Math.abs(P[0]-X)>.12){const ch=Math.min(7,Math.max(3,(z2-z)*d*.6)),e=[X,z+d*ch,hd(d)];L.push(...herm([P[0],z,hd(d)],e));z=e[1]}else L.push([P[0],z]);
    if((z2-z)*d>.05)L.push([X,z2]);return L.length>1?[leg(L,{ln:d})]:[]}
  // من وضع السيارة الآن إلى الهدف: t = {pad|side, X (مرسوم), z, s} أو {main, z}
  // (v42.5) الشيخ: «السايق يرجع للخلف ويعبر ٤ سايدات بالعرض، ويوقف بنص الشارع… لازم يتعلّم الطفل الصح».
  // قواعد المرور الآن: الخروج من الموقف أو الشارع الفرعي إلى الحارة القريبة باتجاه السير الصحيح فقط؛ لا عبور للخط المزدوج إلا عند التقاطع (بالإشارة)
  // أو عند فتحة استدارة UTZ (من الحارة الداخلية، بعد خلوّ الاتجاه المقابل)؛ الدخول لموقف في الجهة المقابلة = نستدير أوّلًا ثم ندخله انعطافًا لليمين.
  function plan(t){const L=[];let P=[fX(cS.x),cS.z,cS.h];const s0=sign(P[0]),onPad=!!cS.pd,onSide=!onPad&&Math.abs(P[0])>R1+1,
      fr=Math.sin(P[2])*-s0>.5,Zs=t.side?sign(t.z)*SZ:t.z;
    if(onSide&&t.side&&Math.abs(P[1]-Zs)<.6){
      if(sign(t.X)===s0){const fw=(t.X-P[0])*Math.sin(P[2])>=0;L.push(leg(seg(P,[t.X,Zs]),{rv:!fw}));return L}
      if(fr){if(Math.abs(P[0])>MTH+.1)L.push(leg(seg(P,[s0*MTH,Zs])));L.push(leg(seg([s0*MTH,Zs],[t.X,Zs]),{w:'in'}));return L}}
    let d;
    if(onPad||onSide){
      if(onSide&&fr){const s=sign(t.X||0);d=t.pad&&s&&(Zs-P[1])*s>=6.5?s:Math.abs(t.z-P[1])<1?s0:sign(t.z-P[1]); // من الشارع الفرعي عند التقاطع: يمين أو يسار (بالإشارة) كلاهما صحيح
        const M=[s0*MTH,P[1],P[2]];if(Math.abs(P[0])>MTH+.1)L.push(leg(seg(P,M)));const e=[d*LO,P[1]+d*4.8,hd(d)];L.push(leg(herm(M,e,0,.95),{w:'in'}));P=e}
      else{d=s0;const back=[s0*LO,P[1]-d*3.2,hd(d)]; // رجوع للخلف إلى الحارة القريبة باتجاه سير جهتنا فقط
        if(onPad)L.push(leg(herm(P,back,1,.9),{rv:1,w:'gap'}));
        else{const M=[s0*(MTH-.3),P[1],P[2]];if(Math.abs(P[0])>Math.abs(M[0])+.1)L.push(leg(seg(P,M),{rv:1}));L.push(leg(herm(M,back,1,.9),{rv:1,w:'in'}))}P=back}}
    else d=Math.cos(P[2])>=0?1:-1;
    // استدارة عند أوّل فتحة أمامنا بعد minZ: ننتقل للحارة الداخلية ثم ندور إلى الحارة الخارجية المقابلة
    const uturn=minZ=>{const u=UTZ.filter(z=>(z-minZ)*d>=0).sort((a,b)=>(a-b)*d)[0];if(u==null)return false;const z0=u-d*1.3;
      L.push(...laneLeg(P,d,z0,LI));L.push(leg(arcU(d*LI,z0,d,-d*LO),{w:'u'}));P=[-d*LO,z0,hd(-d)];d=-d;return true};
    if(t.main){if(sign(t.z-P[1])!==d&&Math.abs(t.z-P[1])>1)uturn(P[1]+d*8);L.push(...laneLeg(P,d,t.z));return L}
    const s=sign(t.X);
    for(let k=0;k<4;k++){const same=s===d;
      if(t.pad&&!same){if(!uturn(d>0?Math.max(P[1]+8,Zs+9.5):Math.min(P[1]-8,Zs-9.5)))break;continue}
      if((Zs-P[1])*d<(same?6.5:9.5)){if(!uturn(P[1]+d*8))break;continue}break}
    const same=s===d,lx=same?LO:LI,z0=Zs-d*(same?5:3.4),E=t.pad?[s*PADX,Zs,hx(s)]:[s*MTH,Zs,hx(s)];
    L.push(...laneLeg(P,d,z0,lx));L.push(leg(herm([d*lx,z0,hd(d)],E,0,same?1:.9),{w:t.side?(same?'lt':'cxl'):(same?0:'cx'),pk:!!t.pad}));
    if(t.side)L.push(leg(seg(E,[t.X,Zs])));return L}
  // نقطة على الشارع الرئيسي ليست موقفًا: أقرب موقف 🅿️ أو شارع فرعي لها
  function spotNear(tx,tz){let b=null,bd=1e9;Object.values(PADS).concat(Object.values(SIDEP)).forEach(p=>{const d=Math.abs(p.z-tz)+(Math.abs(tx)>.3&&sign(p.x)!==sign(tx)?3:0);if(d<bd){bd=d;b=p}});return b}
  function driveTo(tx,tz,pad,go){if(!pad&&!go&&!roadPt(tx,tz).side){pad=spotNear(tx,tz);card(`🅿️ لا نقف في وسط الشارع… نذهب إلى أقرب موقف`);setTimeout(()=>{if(drv)card('')},2400)}const t0=pad?{x:pad.x,z:pad.z,pad:!pad.side,side:!!pad.side}:roadPt(tx,tz);
    const g=cS.path[0];if(g&&!g.ln){cS.nx=[tx,tz,pad,go];cS.go=null;return} // ننهي المنعطف أو الرجوع أوّلًا ثم نغيّر الوجهة
    cS.nx=null;const t=t0.pad||t0.side?{pad:t0.pad,side:t0.side,X:fX(t0.x),z:t0.z}:{main:1,z:t0.z};
    const here=cS.pd&&t.pad&&Math.abs(t0.z-cS.z)<.3&&sign(t0.x)===sign(cS.x)||!cS.pd&&t.side&&Math.abs(cS.z-sign(t.z)*SZ)<.3&&Math.abs(fX(cS.x)-t.X)<.3;
    const P=here?[]:plan(t);cS.path=P;cS.park=0;cS.said=0;cS.go=go||null;cS.gw=0;cS.pw=0;if(P.length)cS.pd=null;
    tgtM.position.set(t.main?LO*(t.z>=cS.z?1:-1):t.X,.06,t.side?sign(t.z)*SZ:t.z);if(tgtM.parent!==S)S.add(tgtM);tgtK=1;if(!P.length&&go)setTimeout(go,50)}
  // (v27.9) الشيخ: «الطفل يصطدم بالسيارات» ← قبل دخول الشارع ننتظر خلوّ كل المسارات التي سنعبرها (في الاتجاهين، ومعها الباصات وباص المدرسة)
  const allCars=()=>life.traffic.filter(c=>c.v.visible).map(c=>({dir:c.dir,z:c.z,h:c.cb?3:1.4,ln:c.v.userData.lane|0,mv:c.mv!==false,c})).concat((life.scars||[]).filter(s=>s.v.visible).map(s=>({dir:-1,z:s.v.position.z,h:s===life.scars[0]?2.3:1.4,ln:1,mv:1})));
  // السيارة الواقفة لا خطر منها (تقف لسيارتنا قبل أن تتحرك)، إلا إن كانت في مكان دخولنا نفسه
  const trafNear=z=>allCars().some(c=>{const b=(z-c.z)*c.dir;return Math.abs(b)<c.h+1.8||c.mv&&b>0&&b<12});
  // أقرب موقف (الأفضل أمام السيارة في اتجاه سيرها)
  function nearPark(){const L=Object.values(PADS).concat(Object.values(SIDEP)),dir=Math.cos(cS.h)>=0?1:-1;let b=null,bd=1e9;
    L.forEach(p=>{const dz=(p.z-cS.z)*dir,d=Math.abs(p.z-cS.z)+(dz<2.5?40:0);if(d<bd){bd=d;b=p}});return b}
  function posAt(g,s){s=Math.max(0,Math.min(g.len,s));let i=Math.min(g.i,g.P.length-2);while(i<g.P.length-2&&g.C[i+1]<s)i++;while(i>0&&g.C[i]>s)i--;
    const a=g.P[i],b=g.P[i+1],l=g.C[i+1]-g.C[i]||1,f=(s-g.C[i])/l;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,i]}
  // ما في طريق السيارة أمامها (أو خلفها حين ترجع): إنسان (غير الراكب المنتظر) أو سيارة ⇒ تقف
  let blkC=null;function blocked(g){const look=1.4+1.1+cS.sp*.55,pts=[];for(let s=g.s+.35;s<=Math.min(g.len,g.s+look)+1e-6;s+=.35)pts.push(posAt(g,s));
    const nx=cS.path[1];if(nx&&g.len-g.s<look&&nx.rv===g.rv)for(let s=.35;s<=look-(g.len-g.s);s+=.35)pts.push(posAt(nx,s));
    if(!pts.length)return false;const X0=fX(cS.x),Z0=cS.z,R=look+2;
    if(cS.pw<9)for(const c of life.g.children){if(!c.visible||!c.userData.arms||c===msP)continue;const X=fX(c.position.x),z=c.position.z;if(Math.abs(X-X0)>R||Math.abs(z-Z0)>R)continue;
      for(const q of pts)if((q[0]-X)*(q[0]-X)+(q[1]-z)*(q[1]-z)<1.17)return 'ped'}
    blkC=null;for(const c of allCars()){const X=c.dir*(c.ln?LO:LI);if(Math.abs(c.z-Z0)>R+3)continue;for(const q of pts)if(Math.abs(q[0]-X)<1.45&&Math.abs(q[1]-c.z)<c.h+.3){blkC=c;return 'car'}}
    return false}
  // (v33.1) الشيخ: «الطفل يصطدم بسيارة وتقف اللعبة». السبب: السيارة ترجع من الموقف إلى حارات الاتجاه المعاكس ثم تنتقل لحارتها،
  // وكان «حجز» الطريق للسيارات (KC.zr) يُحسب للمقطع الحالي فقط؛ فبعد الرجوع تتقدّم سيارة مقابلة وتقف أمامنا تنتظرنا، ونحن ننتظرها ⇒ تتوقّف اللعبة.
  // الآن: «منطقة العبور» = كل نقاط المسار القادمة على الشارع حتى تستقيم السيارة في حارة باتجاه سيرها (عبر المقاطع كلها)،
  // لا نبدأ مقطعًا إلا وهي خالية من أي سيارة (واقفة أو ماشية) ولا سيارة قريبة مقبلة عليها، والسيارات تقف قبلها.
  function zoneNow(g){if(!g)return null;let a=1e9,b=-1e9;const pl=cS.path,k0=pl.indexOf(g),P=[];if(k0<0)return null;const out=()=>({zr:[a-1.4,b+1.4],P});
    for(let k=k0;k<pl.length&&k<k0+4;k++){const L=pl[k];for(let i=k===k0?L.i:0;i<L.P.length;i++){const q=L.P[i],on=Math.abs(q[0])<R1+.6;
      if(!on){if(P.length)return out();continue}
      if(L.ln&&(Math.abs(q[0]-L.ln*LO)<.3||Math.abs(q[0]-L.ln*LI)<.3)){if(P.length)return out();return null}
      a=Math.min(a,q[1]);b=Math.max(b,q[1]);P.push(q)}}
    return P.length?out():null}
  // المنطقة خالية؟ 'in' = سيارة على مسارنا فيها (لا نتجاوزها أبدًا)، 'ap' = سيارة ماشية مقبلة على مسارنا (نتجاوزها بعد ٢٠ ثانية من الانتظار خارج الشارع)
  // السيارة الواقفة خلفنا في حارتنا نفسها لا تُحسب (هي تنتظرنا)
  let zbC=null;function zoneBusy(Z){zbC=null;const X0=fX(cS.x),dr=Math.cos(cS.h)>=0?1:-1;
    for(const c of allCars()){const X=c.dir*(c.ln?LO:LI);if(c.dir===dr&&Math.abs(X-X0)<.6&&(cS.z-c.z)*dr>0)continue;let mn=1e9;
      for(const q of Z.P)if(Math.abs(q[0]-X)<1.45){if(Math.abs(q[1]-c.z)<c.h+1.5){zbC=c;return 'in'}const d=(q[1]-c.z)*c.dir;if(d>0)mn=Math.min(mn,d)}
      if(c.mv&&mn<22)return 'ap'}return null}
  // (v42.5) السيارات لا تقف لنا في وسط الطريق: ننتظر فراغًا حقيقيًا. «تفسح» لنا فقط بعد انتظار طويل (٢٣ ثانية)، أو أثناء عبورنا الفعلي.
  // ونحن في حارة مستقيمين: نُحسب سيارة عادية في حارتنا (من خلفنا يقف خلفنا فقط)
  function kcSet(g){const X=fX(cS.x);KC.ln=Math.abs(X)>R1/2?1:0;if(Math.abs(X)>R1+.6){
      const Z=g&&g.s<.02&&cS.gw>23&&zoneNow(g);if(Z){KC.on=true;KC.z=cS.z;KC.dir=Math.cos(cS.h)>=0?1:-1;KC.zr=Z.zr;KC.x=true}return}
    KC.on=true;KC.z=cS.z;KC.dir=Math.cos(cS.h)>=0?1:-1;
    KC.x=!(Math.abs(Math.sin(cS.h))<.35&&X*KC.dir>.4); // في نصف شارعنا باتجاه السير (ولو ينتقل بين حارتيه) = سيارة عادية
    const Z=g&&(g.s>.02||cS.gw>23)&&zoneNow(g);if(Z){KC.zr=Z.zr;KC.x=true}}
  function carTick(dt,t){if(!myCar)return;KC.on=false;KC.zr=null;myCar.visible=!(drv&&camIn);const g=drv&&cS.path[0];
    if(!g){myCar.position.set(cS.x,0,cS.z);myCar.rotation.y=cS.h;if(drv)kcSet(null);return}
    let wait=false;zbC=null;const z=cS.z,st0=g.s<.02&&g.w;
    if(g.s<.02&&!st0){const Z=zoneNow(g);if(Z){const zb=zoneBusy(Z);if(zb){cS.gw+=dt;if(zb==='in'||cS.gw<25)wait='gap'}}}
    if(st0){cS.gw+=dt;const Z=zoneNow(g),zb=Z?zoneBusy(Z):null,gap=zb==='in'||(cS.gw<25&&(zb==='ap'||Math.abs(fX(cS.x))>R1+.6&&trafNear(z))),w=g.w;
      if(w==='in'){if(sig()!=='r')wait='light';else if(gap)wait='gap'}else if(w==='lt'){if(sig()!=='g')wait='light'}
      else if(w==='cxl'){if(sig()!=='g')wait='light';else if(gap)wait='gap'}else if(gap)wait='gap'}
    // (v33.4) جمعة الزحام: سيارات واقفة عند الإشارة (يحبسها المصلّون على العبّارة) داخل طريق رجوعنا، ونحن ننتظر أن تمضي ⇒ تتوقّف اللعبة.
    // إن بقيت سيارة واقفة لا تتحرّك في منطقة عبورنا أكثر من ١٠ ثوانٍ تمضي بعيدًا (إلى أول الطريق خلف الضباب) كشبكة الأمان أدناه
    if(wait==='gap'&&zbC&&zbC.c&&!zbC.c.mv){cS.zw=(cS.zw||0)+dt;if(cS.zw>10){const c=zbC.c;c.z=c.dir>0?-598:598;c.v.position.z=c.z;cS.zw=0}}else if(wait!=='gap')cS.zw=0;
    if(!wait&&g.ln){const L=sig(),d=g.ln;if(L!=='g')[-4.6,4.6].forEach(zc=>{const stop=zc-d*1.35,front=z+d*1.4,ah=(stop-front)*d;if(ah>-.05&&ah<1.1&&!(L==='y'&&ah<.4))wait='light'})}
    if(!wait){const b=blocked(g);if(b){wait=b;if(b==='ped')cS.pw+=dt}else cS.pw=Math.max(0,cS.pw-dt*.5)}
    // شبكة أمان: إن بقيت واقفة لسيارة لا تتحرّك أكثر من ٧ ثوانٍ فتلك السيارة تمضي بعيدًا (تُعاد إلى أول الطريق خلف الضباب)، فلا تتوقّف اللعبة أبدًا
    if(wait==='car'){cS.cw=(cS.cw||0)+dt;const bc=blkC;if(cS.cw>7&&bc&&bc.c&&!bc.c.mv){bc.c.z=bc.c.dir>0?-598:598;bc.c.v.position.z=bc.c.z;cS.cw=0}}else cS.cw=0;
    if(evOn){wait='ev';evGuard(dt)}cS.w=wait;
    if(wait){if(wait==='light'&&!cS.said){cS.said=1;life.say(myCar,'🚦 أقف عند الإشارة الحمراء',3,2.2)}
      if(wait==='ped'&&cS.said!==2){cS.said=2;life.say(myCar,'🚶 '+B('أنتظر','أنتظر')+' حتى يعبر',2.5,2.2)}cS.sp=0;cS.st*=.9}
    else{cS.said=0;const X=fX(cS.x),vmax=g.rv?1.5:g.ln?(cS.go?6.2:runOn?5.6:4.2):Math.abs(X)>S1&&!g.w?2.6:2.2;
      const nx=cS.path[1],nv=!nx||!!nx.rv!==!!g.rv?0:nx.w?.8:nx.ln?3:2.2,rem=g.len-g.s,lim=Math.sqrt(nv*nv+2*2.4*rem);
      cS.sp+=(Math.min(vmax,lim)-cS.sp)*Math.min(1,dt*2.2);if(cS.sp>lim)cS.sp=lim;if(cS.sp<.4)cS.sp=Math.min(.4,rem/Math.max(dt,1e-3));
      g.s=Math.min(g.len,g.s+cS.sp*dt);const p=posAt(g,g.s);g.i=p[2];const a=g.P[p[2]],b=g.P[p[2]+1];
      if(Math.hypot(b[0]-a[0],b[1]-a[1])>1e-4){let da=Math.atan2(b[0]-a[0],b[1]-a[1])+(g.rv?Math.PI:0)-cS.h;da=Math.atan2(Math.sin(da),Math.cos(da));cS.h+=da;
        cS.st+=((da/Math.max(dt,1e-3))*(g.rv?-.35:.35)-cS.st)*Math.min(1,dt*6)}
      cS.x=fXi(p[0]);cS.z=p[1];
      if(g.s>=g.len-1e-4){cS.path.shift();cS.gw=0;cS.pw=0;if(g.pk&&!cS.path.length)cS.pd={x:cS.x,z:cS.z};
        if(cS.nx){const n=cS.nx;cS.nx=null;cS.path=[];driveTo(n[0],n[1],n[2],n[3])}
        else if(!cS.path.length){cS.sp=0;cS.st=0;const gg=cS.go;cS.go=null;
          if(gg)gg();else{card(`🚗 ${B('وصلتَ','وصلتِ')}! ${B('المس','المسي')} الشارع ${B('لتذهب','لتذهبي')} لمكان آخر، أو «🗺️ مشاويري»`);setTimeout(()=>{if(drv)card('')},2200)}}}}
    myCar.position.set(cS.x,0,cS.z);myCar.rotation.y=cS.h;kcSet(cS.path[0]||null)}
  // (v17.6) أثناء السياقة: شريط سفلي بزرّين (🎥 الكاميرا / 🅿️ انزل)، وزر «🗺️ مشاويري» في مكان «إلى أين؟»
  const dbar=document.createElement('div');dbar.className='m3bar m3dbar';dbar.style.display='none';dbar.innerHTML='<button data-d="cam"></button><button data-d="park"><b>🅿️</b>انزل من السيارة</button>';ov.appendChild(dbar);
  const ck=document.createElement('div');ck.className='m3ck';ck.hidden=true;
  ck.innerHTML='<div class="dash"></div><svg class="whl" viewBox="-60 -60 120 120"><circle r="50" fill="none" stroke="#2b2b30" stroke-width="13"/><circle r="50" fill="none" stroke="#45454d" stroke-width="5"/><path d="M-46-8Q0-20 46-8M0 6V46" stroke="#2b2b30" stroke-width="11" fill="none" stroke-linecap="round"/><circle r="15" fill="#3a3a42"/><text y="6" text-anchor="middle" font-size="15">⭐</text></svg><div class="spd"></div>';ov.appendChild(ck);
  // 🪞 (v34.2) الشيخ: «سايق من يرجع للخلف عنده مراية قبال وجهه حتى يشوف الرجوع» — مرآة فوق الزجاج تظهر فقط أثناء الرجوع للخلف من داخل السيارة.
  // تُرسم المدينة من عين السائق إلى الخلف في صورة صغيرة (كل إطارين) ثم تُقلب يمينًا ويسارًا مثل المرآة الحقيقية؛ لا كلفة إلا أثناء الرجوع.
  const mir=document.createElement('div');mir.className='m3mir';mir.hidden=true;mir.innerHTML='<b></b><i>🪞 أرجع للخلف… انظر في المرآة</i>';ov.appendChild(mir);
  let mirOn=false,mirRT=null,mirCam=null,mirQ=null,mirOC=null,mirF=0;
  function mirDraw(){const c=cv.getBoundingClientRect(),r=mir.querySelector('b').getBoundingClientRect(),w=Math.round(r.width)-14,h=Math.round(r.height)-14;if(w<20||h<10)return;
    const x=Math.round(r.left-c.left)+7,y=Math.round(c.height-(r.top-c.top)-h-7),pr=R.getPixelRatio(),tw=Math.round(w*Math.min(pr,1.5)),th=Math.round(h*Math.min(pr,1.5));
    if(!mirRT){mirRT=new T.WebGLRenderTarget(tw,th);mirCam=new T.PerspectiveCamera(46,w/h,.3,95);mirOC=new T.OrthographicCamera(-1,1,1,-1,0,2);mirQ=new T.Scene();
      const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:mirRT.texture,depthTest:false,depthWrite:false,toneMapped:false}));q.scale.x=-1;mirQ.add(q)}
    if(mirRT.width!==tw||mirRT.height!==th){mirRT.setSize(tw,th);mirF=1}
    if(mirCam.aspect!==w/h){mirCam.aspect=w/h;mirCam.updateProjectionMatrix()}
    const fx=Math.sin(ch),fz=Math.cos(ch),X=fX(cS.x),Z=cS.z;mirCam.position.set(X+fz*.05+fx*.35,1.2,Z-fx*.05+fz*.35);mirCam.lookAt(X-fx*14,.75,Z-fz*14);
    if(mirF^=1){R.setRenderTarget(mirRT);R.render(S,mirCam);R.setRenderTarget(null)}
    const ac=R.autoClear;R.autoClear=false;R.setScissorTest(true);R.setScissor(x,y,w,h);R.setViewport(x,y,w,h);R.render(mirQ,mirOC);R.setScissorTest(false);R.setViewport(0,0,c.width,c.height);R.autoClear=ac}
  const CAMK='usul5_m3cam';let camIn=(()=>{try{return localStorage.getItem(CAMK)!=='0'}catch(e){return true}})(),ch=0,fov0=cam.fov;
  function dUI(){const on=!!drv;dbar.style.display=on?'':'none';ui.bar.style.display=on?'none':'';ck.hidden=!(on&&camIn);
    dbar.querySelector('[data-d=cam]').innerHTML=camIn?'<b>🛰️</b>شاهد من فوق':'<b>🎥</b>من داخل السيارة';if(on)ch=cS.h;
    if(!(on&&camIn)){mirOn=false;mir.hidden=true;ckLbl(0);if(cam.fov!==fov0){cam.fov=fov0;cam.updateProjectionMatrix()}}try{hosLbl()}catch(e){}}
  dbar.querySelectorAll('button').forEach(b=>b.onclick=()=>{try{window.Bayt&&Bayt.sTap()}catch(e){}if(b.dataset.d==='park'){leaveCar();return}
    camIn=!camIn;try{localStorage.setItem(CAMK,camIn?'1':'0')}catch(e){}fol=1;foc='kid';dUI()});
  // الكاميرا من مقعد السائق (يسار السيارة) تنظر إلى الأمام، والسيارة نفسها مخفية فلا تحجب الطريق
  // اللافتات الكبيرة (أسماء الأماكن) تُخفى في منظر السائق لأنها تملأ الشاشة، وترجع حين يخرج منه
  let ckS=null,ckL=[];function ckLbl(on){if(on){if(ckS===S)return;ckLbl(0);ckS=S;S.traverse(o=>{if(o.isSprite&&o.visible&&o.scale.x>2.2){o.visible=false;ckL.push(o)}})}else{ckL.forEach(o=>o.visible=true);ckL=[];ckS=null}}
  function cockpit(dt){ckLbl(1);let a=cS.h-ch;a=Math.atan2(Math.sin(a),Math.cos(a));ch+=a*Math.min(1,dt*5);const fx=Math.sin(ch),fz=Math.cos(ch),X=fX(cS.x),Z=cS.z,o=.3;
    if(cam.fov!==64){cam.fov=64;cam.updateProjectionMatrix()}cam.position.set(X+fz*o-fx*.15,1.08,Z-fx*o-fz*.15);cam.lookAt(X+fx*14+fz*o,.8,Z+fz*14-fx*o);
    {const g=cS.path[0],on=!!(g&&g.rv);if(on!==mirOn){mirOn=on;mir.hidden=!on;mirF=0}}
    const w=ck.querySelector('.whl');w.style.transform=`translateX(-50%) rotate(${Math.max(-140,Math.min(140,-cS.st*90)).toFixed(1)}deg)`;ck.querySelector('.spd').textContent=`${arn(Math.round(cS.sp*9))} كم/س`}
  // 🗺️ مشاويري بالسيارة: يختار الطفل المكان فتسوق السيارة وحدها إليه، تقف في موقفه، ينزل ويكمل مشيًا
  const CTRIP=()=>[['🏡','بيتي',SIDEP.home,()=>go(homeAt(),()=>tap({p:'home'}))],['🕌','الجامع',SIDEP.m,()=>A.mosque()],...(schoolTrip()?[['🎒','مدرستي',PADS.sc,()=>A.mySchool()]]:[]), // (v25.1) لا مشوار للمدرسة في العطلة (v27.9) ولا بعد الدوام
    ['🛒','السوق',PADS.mk,()=>card('🛒 أيّ دكّان؟',[...MKT.map(m=>[m[4],()=>follow(()=>A.mk(m[0]))]),['لاحقًا',null,'sec']])],['🎡','مدينة الألعاب',PADS.pk,()=>A.park()],
    ...(hpLv()>0?[['🏥','المستشفى',PADS.hp,()=>A.hospital()]]:[])];
  function trips(){if(!drv)return;card(`🗺️ إلى أين ${B('تذهب','تذهبين')} بالسيارة؟`,CTRIP().map(([e,n,p,f])=>[`${e} ${n}`,()=>{life.say(myCar,`🚗 إلى ${n}`,2.5,2.2);fol=1;foc='kid';
      driveTo(0,0,p,()=>{leaveCar();setTimeout(()=>follow(f),350)})}]).concat([['👥 مدينة صديق',()=>{carTrip=1;A.friends()}],['لاحقًا',null,'sec']]));ui.card.querySelector('.row').style.flexWrap='wrap'}
  let carTrip=0;
  // إلى مدينة صديق: السيارة تخرج من المدينة في الشارع الطويل، ثم تظهر واقفة قرب بيت الصديق
  const fade=document.createElement('div');fade.className='m3fade';fade.hidden=true;ov.appendChild(fade);
  function carAway(r){card('');life.say(myCar,`🚗 إلى مدينة ${short(r.nick)}`,3,2.2);fol=1;foc='kid';driveTo(0,Math.min(cS.z,0)-38,null,()=>{
    fade.innerHTML=`<div>🚗 ${B('في الطريق','في الطريق')} إلى مدينة ${short(r.nick)}…</div>`;fade.hidden=false;fade.style.opacity=0;requestAnimationFrame(()=>fade.style.opacity=1);
    setTimeout(()=>{drv=0;cS.path=[];cS.go=null;cS.sp=0;cS.pd=null;cS.park=1;cS.x=SIDEP.home.x;cS.z=PALZ?-SZ:SZ;cS.h=Math.PI/2;dUI();A.visit(r,1);fade.style.opacity=0;setTimeout(()=>fade.hidden=true,700)},1300)})}
  function enterCar(){if(!myCar||busy)return;if(V){A.back();return}drv=1;kid.visible=false;path=[];wander=false;manual=1;fol=1;foc='kid';nearBtn.hidden=true;salBtn.hidden=true;cS.sp=0;
    if(cS.park&&!cS.pd&&Math.abs(cS.x)>2.3){cS.z=sign(cS.z)*SZ}dUI();
    if(CARS.dua!==today())duaCard();else belt()}
  function belt(){card(`🚗 ${B('لبستَ','لبستِ')} حزام الأمان ✔ ${B('اختر','اختاري')} مشوارك، أو ${B('المس','المسي')} الشارع ${B('لتذهب','لتذهبي')} إليه 🚦`,[['🗺️ مشاويري',trips],['🤝 مشاوير الخير',missions],['حسنًا',null,'sec']]);try{ui.card.querySelector('.row').style.flexWrap='wrap'}catch(e){}}
  // (v20.4) 🤲 دعاء الركوب أول مرة يركب فيها الطفل كل يوم (الآية من سورة الزخرف — يراجعها الشيخ)
  const DUA='سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ';
  function duaCard(){card(`🤲 قبل أن نمشي… ${B('قل','قولي')} دعاء الركوب:<br><b style="display:block;font-size:19px;line-height:1.9;margin:6px 0;color:#0e5a3a">${DUA}</b><small>نقول «بسم اللَّه»، ثم نقرأ هذه الكلمات من القرآن 🤍</small>`,[['🎤 أقرؤه بصوتي',duaVoice],['✔ قرأته',duaDone],['لاحقًا',belt,'sec']]);try{ui.card.querySelector('.row').style.flexWrap='wrap'}catch(e){}}
  function duaVoice(){card('');const o=document.createElement('div');o.className='m3go';o.innerHTML=`<div class="in"><h4>🤲 دعاء الركوب بصوتك</h4><div class="m3vc"></div><button class="x">لاحقًا</button></div>`;ov.appendChild(o);
    const end=()=>{try{Voice.stop()}catch(e){}o.remove()};o.querySelector('.x').onclick=()=>{end();belt()};
    try{Voice.reciteBox(o.querySelector('.m3vc'),DUA,{quran:1,onResult:(sc,md)=>{if(md==='vad'||sc>=.6)setTimeout(()=>{end();duaDone()},900)}})}catch(e){end();duaDone()}}
  function duaDone(){const f=CARS.dua!==today();CARS.dua=today();crsv();if(f){jewels(3);try{Aamal.grow('akhlaq')}catch(e){}}
    card(`🤲 ${B('أحسنتَ','أحسنتِ')}!${f?' 💎 +٣':''}<br><small>هكذا نذكر اللَّه حين نركب، ونشكره على نعمة السيارة 🚗 ولا ننسى حزام الأمان 🔒</small>`,[['🗺️ مشاويري',trips],['🤝 مشاوير الخير',missions],['حسنًا',null,'sec']]);try{ui.card.querySelector('.row').style.flexWrap='wrap'}catch(e){}}
  // (v20.4) 🤝 مشاوير الخير: ٣ مشاوير كل يوم — يذهب بسيارته إلى مكان، يُركّب شخصًا (أو يحمل شيئًا)، ويوصله إلى مكان آخر
  // [id، رمز، العنوان، الركوب، اسم مكان الركوب، النزول، من يركب، كلامه، الدرس، من يستلم عند النزول]
  const MSL=all=>[['hj','👴','أوصل الحاج من السوق إلى الجامع',PADS.mk,'السوق',SIDEP.m,'man','👴 «السلام عليكم… أريد الذهاب إلى الجامع للصلاة»','إعانة الكبير واحترامه من أخلاق المسلم'],
    ['fd','🧺','أوصل سلّة الطعام لعائلة محتاجة',PADS.mk,'السوق',SIDEP.bl,null,'🧺 '+B('حملتَ','حملتِ')+' سلّة الطعام في السيارة','إطعام المحتاج من أحبّ الأعمال إلى اللَّه','woman'],
    ['mm','👩','أوصل '+B('أمّك','أمّكِ')+' إلى السوق',SIDEP.home,'البيت',PADS.mk,'woman','👩 «بارك اللَّه فيك'+yaN()+'»','برّ الوالدين طريقٌ إلى الجنة'],
    ...(all||schoolGo()?[['fr','🎒','أوصل '+B('صديقك','صديقتكِ')+' إلى المدرسة',SIDEP.bl,'الشارع الفرعي',PADS.sc,'kid','🎒 «شكرًا! تأخّرتُ على المدرسة»','مساعدة الصديق من الوفاء']]:[]), // (v25.1) الشيخ: الجمعة والسبت والعطل لا دوام
    ...(all||hpLv()>0?[['sk','🤒','أوصل جارك المريض إلى المستشفى',SIDEP.br,'الشارع الفرعي',PADS.hp,'man','🤒 «تعبان قليلًا… جزاك اللَّه خيرًا»','مساعدة المريض عمل صالح كبير']]:[]),
    ...(all||parkOpen()?[['pk','🧒','خذ أخاك الصغير إلى مدينة الألعاب',SIDEP.home,'البيت',PADS.pk,'kid','🧒 «يااا! مدينة الألعاب!»','إسعاد الصغار والرحمة بهم من الأخلاق']]:[])];
  function todayMs(){const D=day(),L=MSL();if(!D.ms){const s=seed(),pk=[];for(let i=0;i<40&&pk.length<Math.min(3,L.length);i++){const m=L[(s+i*7)%L.length];if(!pk.includes(m[0]))pk.push(m[0])}D.ms={l:pk,d:{}};dsv()}
    // (v25.1) إن سقط مشوار من قائمة اليوم (مثل المدرسة في العطلة) نكمل العدد بمشوار آخر متاح
    let M=D.ms.l.map(id=>L.find(m=>m[0]===id)||(D.ms.d[id]&&MSL(1).find(m=>m[0]===id))).filter(Boolean);const want=Math.min(3,L.length);
    if(M.length<want){L.forEach(m=>{if(M.length<want&&!M.includes(m))M.push(m)});D.ms.l=M.map(m=>m[0]);dsv()}
    return M}
  function missions(){if(!drv){follow(()=>A.mycar());return}const M=todayMs(),dn=day().ms.d,n=M.filter(m=>dn[m[0]]).length;
    card(`🤝 مشاوير الخير اليوم (${arn(n)} من ${arn(M.length)})<br><small>${B('أوصل','أوصلي')} الناس ${B('بسيارتك','بسيارتكِ')}… كل مشوار عمل صالح 🤍</small>`,M.map(m=>[`${dn[m[0]]?'✔':m[1]} ${m[2]}`,dn[m[0]]?missions:()=>mission(m)]).concat([['لاحقًا',null,'sec']]));try{ui.card.querySelector('.row').style.flexWrap='wrap'}catch(e){}}
  let msP=null;const pSpot=p=>p.side?{x:p.x,z:sign(p.z)*(SZ+1.05)}:{x:sign(p.x)*2.5,z:p.z+1.6};
  function spawnP(kind,p){if(!kind)return null;const P=life.person(kind,Math.floor(Math.random()*9)),q=pSpot(p);P.position.set(q.x,0,q.z);P.rotation.y=p.side?(p.z>0?Math.PI:0):(p.x<0?Math.PI/2:-Math.PI/2);life.g.add(P);return P}
  function dropP(){if(msP){life.g.remove(msP);msP=null}}
  function mission(m){dropP();card(`${m[1]} ${m[2]}<br><small>أوّلًا نذهب إلى ${m[4]}…</small>`);setTimeout(()=>{if(drv)card('')},2600);life.say(myCar,`🚗 إلى ${m[4]}`,2.5,2.2);fol=1;foc='kid';msP=spawnP(m[6],m[3]);
    driveTo(0,0,m[3],()=>{if(msP)life.say(msP,'👋',2,1.6);card(m[7],[[m[6]?'🤝 '+B('تفضّل','تفضّل')+' اركب':'🚗 هيّا نوصلها',()=>{dropP();card('');life.say(myCar,'🚗 توكّلنا على اللَّه',2.5,2.2);
      driveTo(0,0,m[5],()=>{const P=spawnP(m[6]||m[9],m[5]);if(P){life.say(P,'🤲 جزاك اللَّه خيرًا',3,1.6);setTimeout(()=>life.g.remove(P),3600)}
        const D=day();todayMs();D.ms.d[m[0]]=1;const all=todayMs().every(x=>D.ms.d[x[0]]),bn=all&&!D.ms.b;if(bn)D.ms.b=1;dsv();jewels(4);try{Aamal.grow('akhlaq')}catch(e){}if(bn)setTimeout(()=>jewels(5),700);
        card(`🌟 ${B('أوصلتَ','أوصلتِ')}! 💎 +٤${bn?`<br>🏅 <b>${B('سائق','سائقة')} الخير</b>: ${B('أكملتَ','أكملتِ')} مشاوير اليوم كلها 💎 +٥`:''}<br><small>${m[8]} 🤍</small>`,all?[['🗺️ مشاويري',trips],['حسنًا',null,'sec']]:[['🤝 مشوار آخر',missions],['حسنًا',null,'sec']])})}]])})}
  // (v20.4) 🚑 مواقف في الطريق أثناء السياقة في الشارع الرئيسي (٣ مكافآت في اليوم): تقف السيارة حتى يختار الطفل
  const EVS=[['🚑','سيارة إسعاف خلفك وصفّارتها تعمل!','أبتعد إلى جانب الطريق وأفسح لها','أكمل أمامها بسرعة','نفسح الطريق للإسعاف لأنها تُسعف مريضًا، وهذا من الرحمة.'],
    ['👵','جدّة تعبر الشارع بخطوات بطيئة…','أقف بهدوء وأنتظرها حتى تعبر','أضرب المنبّه حتى تُسرع','نحترم الكبير ونصبر عليه، والطريق حقّ للجميع.'],
    ['🥤','صديقك في السيارة يريد رمي علبة من الشبّاك','نضعها في كيس ونرميها في الحاوية','لا بأس، نرميها في الشارع','إماطة الأذى عن الطريق صدقة، والنظافة من الإيمان.'],
    ['⚽','كرة تدحرجت إلى الشارع وطفل يركض خلفها!','أخفّف السرعة وأقف فورًا','أكمل، الطريق لي','الحذر قرب الأطفال يحفظ الأرواح بإذن اللَّه.']];
  let evT=30,evOn=0;
  function evTick(dt){if(City3D.noEv||!drv||evOn||busy||cS.sp<2||Math.abs(cS.x)>2.3)return;const D=day();if((D.ev|0)>=3)return;evT-=dt;if(evT>0)return;evT=35+Math.random()*30;
    const e=EVS[((D.ev|0)+seed())%EVS.length];evOn=1;life.say(myCar,e[0],3,2.2);
    const ok=()=>{evOn=0;const D=day();D.ev=(D.ev|0)+1;dsv();jewels(2);card(`✔ ${B('أحسنتَ','أحسنتِ')}! 💎 +٢<br><small>${e[4]} 🤍</small>`);setTimeout(()=>{if(!evOn)card('')},2800)};
    const ask=()=>{const op=[[e[2],ok],[e[3],()=>card(`<i class="evk"></i>🤍 ليس هكذا… ${e[4]}`,[['🔁 '+B('أختار','أختار')+' الصحيح',ask]]),'sec']];card(`<i class="evk"></i>${e[0]} ${e[1]}<br><b>ماذا ${B('تفعل','تفعلين')}؟</b>`,seed()%2?op.reverse():op)};evAsk=ask;evG=0;ask()}
  // (v33.4) الشيخ: «السائق يوقف مكانه وما يتحرّك إلا أطلع من اللعبة» — سؤال موقف الطريق كان يُغلَق أحيانًا ببطاقة أخرى أو مؤقّت (card(''))
  // فتبقى السيارة واقفة تنتظر جوابًا لا يراه الطفل. الآن: إن اختفى السؤال والسيارة ما زالت تنتظره ⇒ يعود السؤال بعد ثانية ونصف.
  let evAsk=null,evG=0;function evGuard(dt){if(!evOn||!drv||busy){evG=0;return}const c=ui.card;if(c.classList.contains('on')&&c.querySelector('.evk')){evG=0;return}
    evG+=dt;if(evG>1.5){evG=0;if(evAsk)evAsk();else evOn=0}}
  // النزول: لا تقف السيارة في الشارع الرئيسي أبدًا ← تذهب إلى أقرب موقف ثم ينزل الطفل على الرصيف (force: فورًا، للنوم أو المشي)
  function leaveCar(force){if(!drv)return;const main=!cS.pd&&Math.abs(cS.x)<2.3;
    if(main||(cS.path.length&&!cS.pd&&Math.abs(Math.abs(cS.z)-4.6)>1)){const p=nearPark();
      if(!force){card(`🅿️ ${B('السائق','السائقة')} لا يوقف سيارته في الشارع… نذهب إلى أقرب موقف`);setTimeout(()=>card(''),2600);driveTo(0,0,p,()=>leaveCar());return}
      cS.x=p.x;cS.z=p.side?sign(p.z)*SZ:p.z;cS.h=p.side?(p.x<0?Math.PI/2:-Math.PI/2):(p.x<0?-Math.PI/2:Math.PI/2);cS.pd=p.side?null:{x:p.x,z:p.z}}
    drv=0;cS.path=[];cS.go=null;cS.park=1;cS.sp=0;cS.st=0;dropP();evOn=0;let kx,kz;
    if(cS.pd){kx=sign(cS.x)*2.5;kz=cS.z+1.6}else{cS.z=sign(cS.z)*SZ;kx=cS.x;kz=cS.z+sign(cS.z)*1.45}
    kid.position.set(kx,0,kz);kid.visible=!sleeping;at=here();path=[];card('');dUI()}
  // مربّع العمل الصوتي (الصلاة على النبي وآله / التسبيح) — Voice.counter من sawt.js
  function voiceDeed(D,n,title,done){const o=document.createElement('div');o.className='m3go';
    o.innerHTML=`<div class="in"><h4>${title}</h4><div class="st">${B('قل','قولي')} بصوتك ${arn(n)} ${n>10?'مرّة':'مرّات'}:<br><b style="font-size:19px">${D.p}</b></div><div class="m3vc"></div><button class="x">لاحقًا</button></div>`;ov.appendChild(o);
    let vc=null;const end=()=>{try{vc&&vc.stop()}catch(e){}o.remove()};o.querySelector('.x').onclick=end;
    try{vc=Voice.counter(o.querySelector('.m3vc'),{phrase:D.p,target:n,emoji:D.e,onDone:k=>{vc=null;try{Aamal.add(D.k,k);Aamal.grow(D.k)}catch(e){}setTimeout(()=>{end();done()},700)}})}catch(e){end();done()}}
  // الاختبار العملي: سيارة التعليم تلفّ حول المسار، وعند علامة «قف» يختار الطفل
  let prac=null;function pracTick(dt){if(!prac||!tCar)return;const P=prac;if(P.hold)return;P.a+=dt*.75;const a=P.a,rx=4.6*1.12*.9,rz=4.1*.97;
    tCar.position.set(DRV[0]+Math.cos(a)*rx,0,DRV[1]+Math.sin(a)*rz);tCar.rotation.y=Math.atan2(-Math.sin(a)*rx,Math.cos(a)*rz);
    if(!P.st&&a>Math.PI*1.45){P.st=1;P.hold=1;const ok=()=>{P.hold=0;card(`🛑 ${B('وقفتَ','وقفتِ')} تمامًا ثم ${B('أكملتَ','أكملتِ')} بحذر ✔`);setTimeout(()=>card(''),1600)};
      card(`🛑 أمامك علامة «قف»! ماذا ${B('تفعل','تفعلين')}؟`,[['🛑 أقف تمامًا ثم أكمل',ok],['أكمل بسرعة',()=>card(`🤍 علامة «قف» تعني: نقف تمامًا وننظر يمينًا ويسارًا`,[['🛑 أقف',ok]]),'sec']])}
    if(a>=Math.PI*2.5){prac=null;tCar.position.set(DRV[0]+4.6*1.12*.9,0,DRV[1]);tCar.rotation.y=0;kid.visible=true;busy=0;
      CARS.lic=1;crsv();jewels(5);try{Aamal.grow('akhlaq')}catch(e){}
      card(`🪪 مبروك! ${B('نجحتَ','نجحتِ')} في اختبار السياقة، وهذه رخصتك${yaN()} 💎 +٥<br><small>${B('السائق','السائقة')} الأمين يحفظ نفسه والناس 🤍</small>`,[['🎁 استلم جائزتك: سيارة',()=>giftCar()]])}}
  function giftCar(){if(bFl()<CFL.c1){flLock(`🎁 ${B('سيارتك','سيارتكِ')} جائزة تنتظرك… لكنها تحتاج كراجًا 🚗`,CFL.c1);return}voiceDeed(VSAL,10,'🎁 جائزتك سيارة… بشرط عمل صالح بصوتك',()=>{CARS.own=['c1'];CARS.cur='c1';CARS.col=CARS.col|0;crsv();jewels(5);placeCar();refresh();
    card(`🚙 مبروك! سيارتك واقفة في الشارع قرب ${B('بيتك','بيتكِ')} 🏡<br><small>${B('المسها','المسيها')} ${B('واركبها','واركبيها')}، ${B('وسُق','وسوقي')} في شوارع المدينة ${B('والتزم','والتزمي')} بالإشارة 🚦</small>`,[['🚗 خذني إليها',()=>follow(()=>A.mycar())],['حسنًا',null,'sec']])})}
  const DL=[['🔒 أوّل شيء نفعله حين نركب السيارة؟','نلبس حزام الأمان','نشغّل الأغاني بصوت عالٍ','حزام الأمان يحمينا بإذن اللَّه في الطريق.'],
    ['🚦 صارت الإشارة حمراء… ماذا يفعل السائق؟','يقف وينتظر الضوء الأخضر','يُسرع حتى يلحق','نحترم الإشارة لأنها تحفظ أرواح الناس.'],
    ['🚸 ناسٌ يعبرون من ممرّ المشاة…','أقف وأنتظرهم حتى يعبروا','أضرب المنبّه ليُسرعوا','الماشي له حقّ الطريق، والرفق بالناس من أخلاق المسلم.'],
    ['🏫 قرب المدرسة وفيها أطفال…','أمشي على مهل وأنتبه','أمشي بسرعة','قرب المدارس والبيوت نمشي ببطء شديد.'],
    ['📱 وأنت تسوق رنّ الهاتف…','لا أنشغل به حتى أقف','أردّ وأكتب رسالة','الانتباه للطريق أمانة.']];
  function lesson(i){if(i>=DL.length){card(`📘 ${B('أنهيتَ','أنهيتِ')} الدروس! الآن الاختبار العملي في الساحة 🚗<br><small>${B('اركب','اركبي')} سيارة التعليم ${B('ولفّ','ولفّي')} حول المسار</small>`,[['🚗 ابدأ الاختبار',()=>{busy=1;kid.visible=false;lookPt(DRV[0],DRV[1]);prac={a:Math.PI*.5}}]]);return}
    const L=DL[i],ok=()=>card(`✔ ${L[3]}`,[['التالي ◀',()=>lesson(i+1)]]),no=()=>card(`🤍 ليس هكذا… ${L[3]}`,[['🔁 أعد',()=>lesson(i)]]);
    const op=[[L[1],ok],[L[2],no,'sec']];if((seed()+i)%2)op.reverse();card(`📘 الدرس ${arn(i+1)} من ${arn(DL.length)}<br><b style="font-size:17px">${L[0]}</b>`,op)}
  // 🏊 المسبح: آداب المسبح، ثم يسبح الولد في المسبح المكشوف، والبنت تدخل مسبحها المسقّف (💎2 مرة في اليوم)
  function pool(b){const D=day(),Pc=b?POOLB:POOLG;if(night||sleeping||!poolOpen()){card(`🏊 المسبح مغلق الآن… يفتح من ٩ صباحًا إلى ٧ مساءً${rainNow()?'، وليس وقت المطر 🌧️':''}`);setTimeout(()=>card(''),2400);return}
    go({x:-4.3,z:Pc[1],via:null},()=>{const swim=()=>{busy=1;const f=!D.pool;
        const fin=()=>{busy=0;kid.visible=true;kid.position.set(-4.3,0,Pc[1]);at=here();if(f){D.pool=1;dsv();jewels(2)}else{joyT=1.1;burst()}
          card(`🏊 ${B('سبحتَ','سبحتِ')} وفرحت 😊${f?' 💎 +٢':''}<br><b style="color:#1fa463;font-size:18px">🌟 هذا عمل صالح!</b><br><small>الرياضة تقوّي الجسم، والجسم أمانة من اللَّه نحافظ عليه 🤍</small>`,[['الحمد لله',f?refresh:null]])};
        if(b){kid.position.set(-9.6,-.62,Pc[1]);let k=0;const iv=setInterval(()=>{k++;kid.position.x=-9.6+Math.sin(k*.08)*1.6;kid.position.y=-.62+Math.sin(k*.4)*.04;kid.rotation.y=Math.cos(k*.08)>0?Math.PI/2:-Math.PI/2;if(k>=90){clearInterval(iv);kid.position.y=0;fin()}},50)}
        else{kid.visible=false;card('🧕 مسبح البنات مسقّف ومستور… '+B('تسبح','تسبحين')+' براحتك 💦');setTimeout(fin,3800)}};
      card(`🏊 ${b?'مسبح الأولاد':'مسبح البنات'}: قبل السباحة… ماذا ${B('تفعل','تفعلين')}؟`,[['🛟 أسمع كلام المنقذ وأسبح في المكان المناسب لعمري',swim],['أركض حول المسبح وأدفع أصحابي',()=>card(`🤍 الأرض مبلّلة وزلقة، والدفع خطر… نمشي بهدوء ونسمع كلام المنقذ`,[['🛟 حسنًا، أسمع الكلام',swim]]),'sec']])})}
  // 🚗 لوحة المعرض: السيارات وأثمانها بالأعمال الصالحة الصوتية، وألوان مجانية
  function openShow(){goBox.classList.add('m3alb');const own=CARS.own||[],C=[['#dff5e3','#9fd3aa'],['#dcecff','#9dbde6'],['#ffe1ec','#e6a9bf'],['#fff3c4','#e3c56e'],['#ece3ff','#b9a6e6']];
    goBox.innerHTML=`<div class="in"><h4>🚗 معرض السيارات</h4><div class="st">${CARS.lic?'السيارة هنا لا تُشترى بالجواهر… تُشترى بعملٍ صالح بصوتك 🤍':'🪪 '+B('تعلّم','تعلّمي')+' السياقة أوّلًا في مدرسة تعليم السياقة'}</div>
      <div class="g" style="grid-template-columns:repeat(2,1fr)!important">${CARL.map((c,i)=>{const o=own.includes(c[0]),cu=CARS.cur===c[0];return `<button data-c="${i}" style="--c:${C[i][0]};--d:${C[i][1]}"><b>${c[1]}</b>${c[2]}<small style="display:block;font-size:12px;color:#4b5b52">${cu?'✔ '+B('تقودها','تقودينها')+' الآن':o?'✔ لك · '+B('اخترها','اختاريها'):(bFl()<CFL[c[0]]?`🔒 🏠 ${FLW[CFL[c[0]]]}`:i===0?'🎁 جائزة الرخصة':`${c[4].e} ${c[4].n} ×${arn(c[5])}`)}</small></button>`}).join('')}</div>
      ${own.length?`<h5 style="margin:10px 0 6px">🎨 لون سيارتك (مجّانًا)</h5><div class="r" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${CCOL.map((c,i)=>`<button data-k="${i}" aria-label="${c[1]}" style="width:36px;height:36px;border-radius:50%;border:3px solid ${(CARS.col|0)===i?'#1fa463':'#fff'};background:#${c[0].toString(16).padStart(6,'0')};box-shadow:0 3px 0 #0003"></button>`).join('')}</div>
      <h5 style="margin:12px 0 6px">🔧 كراج سيارتي</h5><div class="g" style="grid-template-columns:repeat(2,1fr)!important">${GUP.map((u,i)=>{const ul=(CARS.ul||{})[u[0]],cur=(CARS.up||{})[u[0]],o=u[3].find(x=>x[0]===cur)||u[3][0];
        return `<button data-u="${i}" style="--c:${C[(i+1)%5][0]};--d:${C[(i+1)%5][1]}"><b>${u[1]}</b>${u[2]}<small style="display:block;font-size:12px;color:#4b5b52">${ul?'✔ '+o[1]+' · '+B('المس','المسي')+' للتبديل':(bFl()<GFL[u[0]]?`🔒 🏠 ${FLW[GFL[u[0]]]}`:`🔒 ${u[4].e} ${u[4].n} ×${arn(u[5])}`)}</small></button>`}).join('')}
        <button data-w="1" style="--c:${carMud()?'#f3e3cf':'#d9f5f1'};--d:${carMud()?'#c9a27a':'#94d1c8'};grid-column:1/-1"><b>${carMud()?'🧽':'✨'}</b>${carMud()?B('سيارتك','سيارتكِ')+' متّسخة بالطين… '+B('اغسلها','اغسليها'):B('سيارتك','سيارتكِ')+' نظيفة تلمع'}<small style="display:block;font-size:12px;color:#4b5b52">${carMud()?'📿 التسبيح ×١٠ ويلمع كل شيء':'الأعمال الصالحة كل يوم تبقيها نظيفة 🤍'}</small></button></div>`:''}
      <button class="x">✖ إغلاق</button></div>`;
    goBox.hidden=false;card('');
    goBox.onclick=e=>{const b=e.target.closest('button');if(e.target===goBox||b&&b.classList.contains('x')){goBox.hidden=true;goBox.classList.remove('m3alb');return}if(!b)return;try{window.Bayt&&Bayt.sTap()}catch(x){}
      if(b.dataset.k!=null){CARS.col=+b.dataset.k;crsv();placeCar();openShow();return}
      if(b.dataset.w!=null){if(!carMud())return;goBox.hidden=true;voiceDeed(VTAS,10,'🧽 غسل السيارة بعملٍ صالح',()=>{CARS.wash=today();crsv();placeCar();jewels(2);card(`✨ ${B('غسلتَ','غسلتِ')} ${B('سيارتك','سيارتكِ')} فصارت تلمع! 💎 +٢<br><small>النظافة من الإيمان 🤍</small>`,[['🔧 الكراج',()=>{goBox.hidden=false;openShow()}],['حسنًا',null,'sec']])});return}
      if(b.dataset.u!=null){const u=GUP[+b.dataset.u];CARS.ul=CARS.ul||{};CARS.up=CARS.up||{};
        if(!CARS.ul[u[0]]&&bFl()<GFL[u[0]]){goBox.hidden=true;flLock(`${u[1]} «${u[2]}»`,GFL[u[0]]);return}
        if(!CARS.ul[u[0]]){goBox.hidden=true;voiceDeed(u[4],u[5],`${u[1]} ${u[2]}: ثمنها عمل صالح بصوتك`,()=>{CARS.ul[u[0]]=1;CARS.up[u[0]]=u[3][1][0];crsv();placeCar();jewels(2);
          card(`${u[1]} مبروك! ${B('ركّبتَ','ركّبتِ')} «${u[2]}» في ${B('سيارتك','سيارتكِ')} 🔧<br><small>${B('المسها','المسيها')} في الكراج ${B('لتبدّل','لتبدّلي')} شكلها متى ${B('شئت','شئتِ')}</small>`,[['🔧 الكراج',()=>{goBox.hidden=false;openShow()}],['حسنًا',null,'sec']])});return}
        const k=u[3].findIndex(x=>x[0]===CARS.up[u[0]]);CARS.up[u[0]]=u[3][(k+1)%u[3].length][0];crsv();placeCar();openShow();return}
      const c=CARL[+b.dataset.c];if(!CARS.lic){goBox.hidden=true;card(`🪪 ${B('تعلّم','تعلّمي')} السياقة أوّلًا، ${B('وخذ','وخذي')} رخصتك من مدرسة تعليم السياقة 🚦`,[['🚦 اذهب إليها',()=>follow(()=>A.drvs())],['لاحقًا',null,'sec']]);return}
      if(own.includes(c[0])){CARS.cur=c[0];crsv();placeCar();openShow();return}
      if(bFl()<CFL[c[0]]){goBox.hidden=true;flLock(`${c[1]} «${c[2]}»`,CFL[c[0]]);return}
      if(c[0]==='c1'){goBox.hidden=true;giftCar();return}
      goBox.hidden=true;voiceDeed(c[4],c[5],`${c[1]} ${c[2]}: ثمنها عمل صالح بصوتك`,()=>{CARS.own=own.concat([c[0]]);CARS.cur=c[0];crsv();placeCar();jewels(3);refresh();
        card(`${c[1]} مبروك! «${c[2]}» صارت ${B('لك','لكِ')}، وهي واقفة قرب ${B('بيتك','بيتكِ')} 🏡<br><small>ثمنها عمل صالح ${B('قلته','قلتِه')} بصوتك، تقبّل اللَّهُ منك 🤲</small>`,[['🚗 خذني إليها',()=>follow(()=>A.mycar())],['حسنًا',null,'sec']])})}}
  // ===== (v17.0) طلب الشيخ: الطفل يحرّك نفسه بلمس الأرض =====
  // يلمس الطفل الأرض فتمشي الشخصية إلى هناك (والكاميرا تتبعها). الشارع لا يُعبر إلا من ممرّ المشاة وبالضوء الأخضر (من go)،
  // والبنايات تحجز الطريق (صناديق OB) فيلتفّ حولها، ومن يقترب من مكان فيه عمل صالح يظهر زر كبير «👋 سلّم / 🤝 ساعد…».
  let OB=null,OBm=new Map(),manual=0,runOn=0;
  const NOOB=/^(floorUp|house|parents|halaqa|grandpa|wallet|stars|busStop|leak|sadaqa|birds|gift|iftar|moon|sick|lost|fall|mashhoof|clock|st_.*|nbh_.*|bn_.*|mk_.*)$/;
  function obst(){OB=[];OBm=new Map();S.updateMatrixWorld(true);const bb=new T.Box3();
    const take=o=>{const u=o.userData||{};if(!(u.p||u.act||u.fk==='any'))return;if(u.act&&NOOB.test(u.act))return;const B=new T.Box3();
      o.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||!m.geometry||m.material&&m.material.transparent&&m.material.opacity<.5)return;if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();bb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);if(bb.max.y-bb.min.y>.04)B.union(bb)});
      if(B.isEmpty()||B.max.y<.7)return;let x0=fXi(B.min.x)+.35,x1=fXi(B.max.x)-.35,z0=B.min.z+.35,z1=B.max.z-.35;
      if(u.act==='power'){x0=PWR[0]-7;x1=PWR[0]+6.3;z0=PWR[1]-7;z1=PWR[1]+7} // السياج فقط (لا الأبراج والمراوح)
      if(x1>0&&x0<3.05)x0=3.05;if(x0<0&&x1>-3.05)x1=-3.05;if(x1-x0<.4||z1-z0<.4||(x1-x0)*(z1-z0)<1.2)return;const b=[x0,x1,z0,z1,u];OB.push(b);OBm.set(u,b)};
    S.children.forEach(take);life.g.children.forEach(o=>{if(o.userData&&o.userData.act==='park')take(o)});HOUSES.forEach(h=>OB.push([h[0]-2.3,h[0]+2.3,h[1]-2.5,h[1]+2.5,{act:'house'}]))}
  let wkT=0;function grdSoon(){if(WALK)WALK.old=1;clearTimeout(wkT);
    // (v36.2) تقرير الشيخ ٨:٢٣ م: بعد تغيّر المدينة (وصول بيانات البناء من النت، أو مستوى النظافة) تتحرّك الأبنية والحرّاس والشرطي والطفل، وخريطة المربعات القديمة باقية ١٫٥ ثانية ⇒ أربعة «في جدار» معًا ١٫٣ ثانية.
    // الآن: الخريطة تُعلَّم قديمة (old) فلا يُحاسَب عليها الفحص، وتُبنى من جديد بعد ٠٫٤ ثانية بدل ١٫٥
    wkT=setTimeout(()=>{try{if(alive){walkBuild();wRelive()}}catch(e){WALK=null}},400)}
  // ===== (v35.3) 👀 «فتح العيون» — الخطوة ١: خريطة مربعات المدينة (لا تغيّر شيئًا في المشي بعد) =====
  // الشيخ: «ليش يوميًا نفس الأخطاء؟ (اختراق جدار، عبور من غير الخط، دخول السيارة)». السبب: الناس «عُمي» يمشون على نقاط مكتوبة باليد.
  // هنا تُقسَّم أرض المدينة مربعات (نصف متر) بإحداثيات الرسم الحقيقية (الرصيف عرضه ٢٫٥ لا ٠٫٨ كما في المنطق)، وتُعلَّم من الرسم نفسه (لا يدويًا):
  //  0 فارغ يُمشى فيه · 1 مسدود (جدار/شجرة/عمود/سور: كل قطعة مرسومة تبدأ قرب الأرض وتعلو فوق الركبة) · 2 الشارع الرئيسي (عدا ممرّي المشاة) · 3 ماء النهر (عدا الجسرين)
  //  والسيارة الواقفة تُسأل حيّة (4). الخطوة ٢ ستجعل الناس والطفل يجدون طريقهم عليها، والآن تُستعمل للفحص فقط (tools/citycheck.js).
  function walkBuild(){try{S.updateMatrixWorld(true)}catch(e){}const t0=performance.now(),g=new Uint8Array(WNX*WNZ),c=Math.ceil;
    const setR=(x0,x1,z0,z1,v)=>{const i0=Math.max(0,c((x0-WX0)/WC-.5)),i1=Math.min(WNX-1,Math.floor((x1-WX0)/WC-.5)),j0=Math.max(0,c((z0-WZ0)/WC-.5)),j1=Math.min(WNZ-1,Math.floor((z1-WZ0)/WC-.5)); // المربع الذي مركزه داخل المستطيل
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)g[j*WNX+i]=v};
    // الشارع الرئيسي (|x|<R0) مسدود على المشاة إلا ممرّي المشاة z=±4.6
    const RM=R1+.4; /* (v42.4) الشيخ: «ناس تمشي على حافة الشارع» → شريط ٤٠ سم من الرصيف الملاصق للشارع ممنوع المشي (إلا عند ممرّ المشاة) */setR(-RM,RM,WZ0,WZ0+WNZ*WC,2);[-4.6,4.6].forEach(z=>setR(-RM,RM,z-.65,z+.65,0));
    // النهر: عدا جسر الطريق والجسر الخشبي (FBX)
    setR(WX0,23+DX,RVZ-RVW/2,RVZ+RVW/2,3);setR(-S1,S1,RVZ-RVW/2,RVZ+RVW/2,0);setR(-RM,RM,RVZ-RVW/2,RVZ+RVW/2,2);setR(fX(FBX)-1.2,fX(FBX)+1.2,RVZ-RVW/2,RVZ+RVW/2,0);
    // القطع المرسومة (كثير منها مدموج في شكل واحد كبير، فصندوقها لا ينفع): كل وجه «واقف» (ليس أرضًا ولا سقفًا) يقطع ارتفاع جسم الإنسان (٠٫٣–١٫٢)
    // يسدّ المربعات التي يمرّ فوقها الجزء الواقع في هذا الارتفاع، مع هامش نصف مربع. الأرض والأرصفة والجسور والأسطح لا تسدّ.
    S.updateMatrixWorld(true);const h=WC*.5,YL=.3,YH=1.2,M4=new T.Matrix4(),IM=new T.Matrix4();let nm=0,nt=0;
    const poly=P=>{let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const p of P){if(p[0]<a)a=p[0];if(p[0]>b)b=p[0];if(p[1]<d)d=p[1];if(p[1]>e)e=p[1]}
      if(b<WX0-1||a>WX0+WNX*WC+1||e<WZ0-1||d>WZ0+WNZ*WC+1)return;nt++;
      const i0=Math.max(0,Math.floor((a-h-WX0)/WC)),i1=Math.min(WNX-1,Math.floor((b+h-WX0)/WC)),j0=Math.max(0,Math.floor((d-h-WZ0)/WC)),j1=Math.min(WNZ-1,Math.floor((e+h-WZ0)/WC)),n=P.length;
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*WNX+i;if(g[k]===1)continue;const x=WX0+(i+.5)*WC,z=WZ0+(j+.5)*WC;let ins=true,sg=0,near=false;
        for(let q=0;q<n;q++){const p=P[q],r=P[(q+1)%n],ex=r[0]-p[0],ez=r[1]-p[1],L2=ex*ex+ez*ez;
          const s=L2?Math.max(0,Math.min(1,((x-p[0])*ex+(z-p[1])*ez)/L2)):0,dx=x-p[0]-s*ex,dz=z-p[1]-s*ez;if(dx*dx+dz*dz<=h*h){near=true;break}
          if(L2){const cr=(ex*(z-p[1])-ez*(x-p[0]))/Math.sqrt(L2);if(Math.abs(cr)>1e-6){const sn=cr>0?1:-1;if(!sg)sg=sn;else if(sn!==sg)ins=false}}}
        if(near||(ins&&sg))g[k]=1}};
    // يقصّ المثلث بين المستويين y=YL و y=YH (Sutherland–Hodgman) ثم يرجع إسقاطه على الأرض بإحداثيات المنطق
    const clip=(P,y,keepAbove)=>{const o=[];for(let q=0;q<P.length;q++){const A=P[q],B=P[(q+1)%P.length],ia=keepAbove?A[1]>=y:A[1]<=y,ib=keepAbove?B[1]>=y:B[1]<=y;
      if(ia)o.push(A);if(ia!==ib){const t=(y-A[1])/(B[1]-A[1]);o.push([A[0]+t*(B[0]-A[0]),y,A[2]+t*(B[2]-A[2])])}}return o};
    const tri=(A,B,C)=>{const y0=Math.min(A[1],B[1],C[1]),y1=Math.max(A[1],B[1],C[1]);if(y0>YH||y1<YL)return;
      const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,nl=Math.hypot(nx,ny,nz);
      if(!nl||Math.abs(ny)/nl>.7)return;let P=[A,B,C];if(y0<YL)P=clip(P,YL,true);if(y1>YH)P=clip(P,YH,false);if(P.length<2)return;poly(P.map(p=>[p[0],p[2]]))};
    const mesh=(o,W)=>{const ge=o.geometry,pa=ge.attributes&&ge.attributes.position;if(!pa)return;if(!ge.boundingBox)ge.computeBoundingBox();
      const bb=ge.boundingBox,v=new T.Vector3();let y0=1e9,y1=-1e9;for(const X of [bb.min.x,bb.max.x])for(const Y of [bb.min.y,bb.max.y])for(const Z of [bb.min.z,bb.max.z]){v.set(X,Y,Z).applyMatrix4(W);if(v.y<y0)y0=v.y;if(v.y>y1)y1=v.y}
      if(y0>YH||y1<YL)return;nm++;const n=pa.count,w=new Float32Array(n*3),e=W.elements;
      for(let q=0;q<n;q++){const x=pa.getX(q),y=pa.getY(q),z=pa.getZ(q),d=e[3]*x+e[7]*y+e[11]*z+e[15]||1;w[q*3]=(e[0]*x+e[4]*y+e[8]*z+e[12])/d;w[q*3+1]=(e[1]*x+e[5]*y+e[9]*z+e[13])/d;w[q*3+2]=(e[2]*x+e[6]*y+e[10]*z+e[14])/d}
      const V=q=>[w[q*3],w[q*3+1],w[q*3+2]],ix=ge.index;if(ix){for(let q=0;q+2<ix.count;q+=3)tri(V(ix.getX(q)),V(ix.getX(q+1)),V(ix.getX(q+2)))}else for(let q=0;q+2<n;q+=3)tri(V(q),V(q+1),V(q+2))};
    const skip=o=>o===life.g||o===kid||(o.userData&&(o.userData.act==='sheep'||o.userData.act==='ducks'))||o.isSprite||o.isPoints||o.isLine||o.isLight||o.visible===false||(o.userData&&o.userData.rd);
    const walk=o=>{if(skip(o))return;if(o.isMesh&&o.geometry){const mt=o.material;if(!(mt&&mt.transparent&&mt.opacity<.5)){
        if(o.isInstancedMesh){for(let i=0;i<Math.min(o.count,4000);i++){o.getMatrixAt(i,IM);M4.multiplyMatrices(o.matrixWorld,IM);mesh(o,M4)}}else mesh(o,o.matrixWorld)}}
      o.children.forEach(walk)};
    S.children.forEach(walk);
    let n1=0,n2=0,n3=0;for(let k=0;k<g.length;k++){const q=g[k];if(q===1)n1++;else if(q===2)n2++;else if(q===3)n3++}
    WALK={g,bt:+(performance.now()-t0).toFixed(1),meshes:nm,tris:nt,cnt:[g.length-n1-n2-n3,n1,n2,n3]}}
  // ما في المربع (x,z) بإحداثيات المنطق: 0 فارغ، 1 مسدود، 2 شارع، 3 ماء، 4 السيارة الواقفة؛ وخارج الخريطة 0
  function wAt(x,z){const c=carB&&carB();if(c&&x>c[0]&&x<c[1]&&z>c[2]&&z<c[3])return 4;if(!WALK)return 0;const i=Math.floor((fX(x)-WX0)/WC),j=Math.floor((z-WZ0)/WC);
    return i<0||j<0||i>=WNX||j>=WNZ?0:WALK.g[j*WNX+i]}
  // صورة الخريطة (للمطوّر): أبيض فارغ، أسود مسدود، رمادي شارع، أزرق ماء
  function walkPNG(sc){if(!WALK)return '';sc=sc||2;const cv=document.createElement('canvas');cv.width=WNX*sc;cv.height=WNZ*sc;const x=cv.getContext('2d'),C=['#fff','#222','#aaa','#4a9be0'];
    for(let j=0;j<WNZ;j++)for(let i=0;i<WNX;i++){x.fillStyle=C[WALK.g[j*WNX+i]];x.fillRect(i*sc,j*sc,sc,sc)}return cv.toDataURL()}
  const obIn=(x,z,m)=>{m=m||0;if(!OB)obst();const c=carB();if(c&&x>c[0]-m&&x<c[1]+m&&z>c[2]-m&&z<c[3]+m)return c;return OB.find(b=>x>b[0]-m&&x<b[1]+m&&z>b[2]-m&&z<b[3]+m)};
  // (v27.8) طلب الشيخ: «الطفل يخترق السيارة» — السيارة الواقفة صندوق يلتفّ الطفل حوله (لا حين يقصدها هو)
  // (v34.1) الصندوق كان يُحفظ أول مرة قبل أن توضع السيارة في مكانها (عند 0,0 وسط الشارع) فلا يتغيّر أبدًا.
  // الآن: مقاس السيارة المحلي يُقاس مرة لكل سيارة (بلا دوران)، والمركز والاتجاه من cS دائمًا.
  let cBk='',cBv=null,cLS=null,cLO=null;function carB(){if(!myCar||drv||!myCar.visible)return null;
    if(cLO!==myCar){const p=myCar.position.clone(),r=myCar.rotation.y;myCar.position.set(0,0,0);myCar.rotation.y=0;myCar.updateMatrixWorld(true);
      const B=new T.Box3().setFromObject(myCar);myCar.position.copy(p);myCar.rotation.y=r;myCar.updateMatrixWorld(true);if(B.isEmpty())return null;
      cLO=myCar;cLS=[Math.max(-B.min.x,B.max.x),Math.max(-B.min.z,B.max.z)];cBk=''}
    const k=cS.x.toFixed(2)+','+cS.z.toFixed(2)+','+cS.h.toFixed(2);if(k===cBk)return cBv;cBk=k;
    const c=Math.abs(Math.cos(cS.h)),sn=Math.abs(Math.sin(cS.h)),hx=c*cLS[0]+sn*cLS[1]+.1,hz=sn*cLS[0]+c*cLS[1]+.1,X=cS.x,Z=cS.z;
    return cBv=[X-hx,X+hx,Z-hz,Z+hz,{act:'mycar'}]}
  CARB=carB;
  // (v26.0) الشيخ: «الطفل يخترق جدار القصر عند تأدية المهام» — مسارات المهام كانت تقطع أرض القصر بخطّ مستقيم (الالتفاف كان للمس الأرض فقط).
  // الآن: إن قطع مشوار أرضَ القصر (صندوق home يغطّي الأرض كلها مع السور) يلتفّ حولها.
  function palAround(){if(!path.length)return;let px=kid.position.x,pz=kid.position.z;
    carAround();if(!PALZ)return;px=kid.position.x;pz=kid.position.z;
    for(const q of path){const b=segHit(px,pz,q[0],q[1]);if(b&&b[4].p==='home'){detour();return}px=q[0];pz=q[1]}}
  // (v27.8) خطوة جانبية قصيرة حول السيارة الواقفة: يمرّ الطفل بجانبها ثم يرجع لخطّه
  function carAround(){const c=carB();if(!c)return;const inC=(x,z)=>x>c[0]&&x<c[1]&&z>c[2]&&z<c[3];let px=kid.position.x,pz=kid.position.z;
    for(let i=0;i<path.length;i++){const [x1,z1]=path[i];if(inC(px,pz)||inC(x1,z1)){px=x1;pz=z1;continue}
      const n=Math.max(4,Math.ceil(Math.hypot(x1-px,z1-pz)/.3));let hit=false;for(let k=1;k<n&&!hit;k++){const x=px+(x1-px)*k/n,z=pz+(z1-pz)*k/n;hit=x>c[0]-.2&&x<c[1]+.2&&z>c[2]-.2&&z<c[3]+.2}
      if(hit){const m=.3,hz=Math.abs(x1-px)>=Math.abs(z1-pz);let pts;
        if(hz){const d=x1>px?1:-1,xa=d>0?c[0]-.3:c[1]+.3,xb=d>0?c[1]+.3:c[0]-.3,zs=[c[2]-m,c[3]+m].sort((a,b)=>(obIn(xa,a,.1)||obIn(xb,a,.1)?9:0)+Math.abs(a-pz)-(obIn(xa,b,.1)||obIn(xb,b,.1)?9:0)-Math.abs(b-pz))[0];pts=[[xa,pz],[xa,zs],[xb,zs],[xb,z1+(pz-z1)*0]]}
        else{const d=z1>pz?1:-1,za=d>0?c[2]-.3:c[3]+.3,zb=d>0?c[3]+.3:c[2]-.3,xs=[c[0]-m,c[1]+m].sort((a,b)=>(obIn(a,za,.1)||obIn(a,zb,.1)?9:0)+Math.abs(a-px)-(obIn(b,za,.1)||obIn(b,zb,.1)?9:0)-Math.abs(b-px))[0];pts=[[px,za],[xs,za],[xs,zb],[px,zb]]}
        path.splice(i,0,...pts);return}
      px=x1;pz=z1}}
  // (v33.1) الشيخ: «الطفل عند المهام يخترق جدار القصر». السبب: صندوق القصر (من رسمه) أوسع قليلًا من السور، فالشجرة خلف السور الخلفي
  // كانت «داخل الصندوق» فيُعفى المشوار من الفحص ويقطع أرض القصر قطريًّا. الآن: أي خطّ يمرّ داخل أرض القصر نفسها يُعدّ اصطدامًا بمستطيل السور
  // (إلا إذا كان الطفل ذاهبًا إلى القصر نفسه أو خارجًا منه)، فيلتفّ حوله.
  const palB=()=>[XLc-.45,XF+.2,-HZ-.45,HZNc+.45,{p:'home'}];
  function palSeg(x0,z0,x1,z1){if(!PALZ)return null;const b=palB(),inB=(x,z)=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3];if(inB(x0,z0)||inB(x1,z1))return null;
    const n=Math.max(4,Math.ceil(Math.hypot(x1-x0,z1-z0)/.3));for(let i=1;i<n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;if(x>XLc-.2&&x<XF+.05&&z>-HZ-.2&&z<HZNc+.2)return b}return null}
  function segHit(x0,z0,x1,z1){const pb=palSeg(x0,z0,x1,z1);if(pb)return pb;const n=Math.max(4,Math.ceil(Math.hypot(x1-x0,z1-z0)/.4));for(let i=1;i<n;i++){const k=i/n,b=obIn(x0+(x1-x0)*k,z0+(z1-z0)*k,.15);if(b&&!(x0>b[0]&&x0<b[1]&&z0>b[2]&&z0<b[3])&&!(x1>b[0]&&x1<b[1]&&z1>b[2]&&z1<b[3]))return b}return null}
  function detour(){for(let pass=0;pass<4;pass++){let ch=0;let px=kid.position.x,pz=kid.position.z;
      for(let i=0;i<path.length;i++){const [x1,z1]=path[i],b=segHit(px,pz,x1,z1);
        if(b){const m=.75,hz=Math.abs(x1-px)>=Math.abs(z1-pz),opts=hz?[[[px,b[2]-m],[x1,b[2]-m]],[[px,b[3]+m],[x1,b[3]+m]]]:[[[b[0]-m,pz],[b[0]-m,z1]],[[b[1]+m,pz],[b[1]+m,z1]]];
          const ln=o=>Math.hypot(o[0][0]-px,o[0][1]-pz)+Math.hypot(o[1][0]-o[0][0],o[1][1]-o[0][1])+Math.hypot(x1-o[1][0],z1-o[1][1]);
          const legH=o=>(segHit(px,pz,o[0][0],o[0][1])||segHit(o[0][0],o[0][1],o[1][0],o[1][1])||segHit(o[1][0],o[1][1],x1,z1)?500:0); // (v26.0) نفضّل الجهة التي لا تصطدم ببناية أخرى
          const good=opts.filter(o=>o.every(q=>Math.abs(q[0])>2.3)).sort((a,c)=>ln(a)+legH(a)-ln(c)-legH(c));const o=good[0];
          if(o){path.splice(i,0,[o[0][0],o[0][1]],[o[1][0],o[1][1]]);ch=1;break}}
        px=x1;pz=z1}
      if(!ch)break}}
  const tgtM=new T.Mesh(new T.RingGeometry(.28,.46,24),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0,depthWrite:false}));tgtM.rotation.x=-Math.PI/2;tgtM.renderOrder=5;let tgtK=0;
  function groundTap(cx,cy){if(V)return;if(sleeping){sleepCard();return}if(inSchool){schoolCard();return}
    if(drv){const r0=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((cx-r0.left)/r0.width*2-1,-(cy-r0.top)/r0.height*2+1),cam);const v0=new T.Vector3();if(ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),v0)){driveTo(fXi(v0.x),v0.z);fol=1;foc='kid';try{hosLbl()}catch(e){}}return}
    if(busy||escort||fallEsc||carry){card(`🙂 ${B('أكمل','أكملي')} ما ${B('تفعله','تفعلينه')} أوّلًا`);setTimeout(()=>card(''),1500);return}
    const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1),cam);const v=new T.Vector3();
    if(!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),v))return;let x=fXi(v.x),z=v.z;const R=Math.hypot(x,z);if(R>75){x*=75/R;z*=75/R}
    const lf=x=>x<0||Math.abs(x)<.6&&kid.position.x<0;if(Math.abs(x)<R0+.25)x=lf(x)?SW:2.75; // لا نقف في الشارع: إلى الرصيف الأقرب
    let b=obIn(x,z,.25);if(b){const c=[[b[0]-.6,z,x-b[0]],[b[1]+.6,z,b[1]-x],[x,b[2]-.6,z-b[2]],[x,b[3]+.6,b[3]-z]].filter(q=>Math.abs(q[0])>2.3).sort((p,q)=>p[2]-q[2])[0];if(c){x=c[0];z=c[1]}}
    if(Math.abs(x)<R0+.25)x=x<0?SW:2.75;
    manual=1;card('');if(path.length){at=here();path=[];onArrive=null}wander=false;
    go({x,z,via:Math.abs(x)>2.6&&Math.abs(Math.abs(z)-4.6)<.9?sign(z)*4.6:null},null);detour();wKid();
    fol=1;foc='kid';fast=runOn?1:0;try{hosLbl()}catch(e){}
    if(tgtM.parent!==S)S.add(tgtM);tgtM.position.set(fX(x),.06,z);tgtK=1;try{window.Bayt&&Bayt.sTap()}catch(e){}}
  // زرّ الركض 🏃 (بجانب الكاميرا)
  const runBtn=document.createElement('button');runBtn.className='m3run';runBtn.setAttribute('aria-label','الركض');runBtn.hidden=!!V;
  const runLbl=()=>{runBtn.textContent=runOn?'🏃':'🚶';runBtn.classList.toggle('on',!!runOn)};runLbl();
  runBtn.onclick=()=>{runOn=runOn?0:1;runLbl();if(path.length&&manual)fast=runOn;card(runOn?`🏃 ${B('تركض','تركضين')} الآن… ${B('انتبه','انتبهي')} عند الشارع 🚸`:`🚶 ${B('تمشي','تمشين')} على مهل`);setTimeout(()=>card(''),1500)};
  {const r2=ov.querySelector('.m3r2');r2?r2.appendChild(runBtn):ov.appendChild(runBtn)}
  // (v17.2) 🔍 زر البحث: يفتح «إلى أين؟» والمؤشّر في خانة البحث
  const srBtn=document.createElement('button');srBtn.className='m3run m3sr';srBtn.textContent='🔍';srBtn.setAttribute('aria-label','بحث');srBtn.hidden=!!V;
  srBtn.onclick=()=>{try{window.Bayt&&Bayt.sTap()}catch(e){}if(sleeping){sleepCard();return}openGo();const q=goBox.querySelector('.srch');if(q)setTimeout(()=>q.focus(),60)};
  {const r2=ov.querySelector('.m3r2');r2?r2.prepend(srBtn):ov.appendChild(srBtn)}
  // زرّ «قريب منك»: يظهر حين يقف الطفل قرب مكان أو شخص
  const NL={floorUp:'🏗️ ابنِ طابقًا لبيتك',guards:'💂 سلّم على الحرّاس',sheikh:'📜 اسأل الشيخ',police:'👮 سلّم على الشرطي',power:'⚡ محطة الكهرباء',leak:'🚰 أغلق الحنفية',wallet:'👛 خذ المحفظة',lost:'🤝 ساعد الطفل الضائع',grandpa:'👴 زر جدّو',stars:'🔭 انظر إلى النجوم',iftar:'🌴 وزّع التمر',halaqa:'📖 حلقة القرآن',elder:'🤝 ساعد جدّو',parents:'❤️ بِرّ والديك',tannour:'🔥 التنّور',sadaqa:'💝 صندوق الصدقات',birds:'🐦 أطعم العصافير',busStop:'🚌 موقف الباص',park:'🎡 مدينة الألعاب',hospital:'🏥 المستشفى',fall:'🤕 ساعده على النهوض',sick:'🤒 زر الجار المريض',cafe:'☕ سلّم على الكبار',ducks:'🦆 أطعم البطّ',plaza:'⛲ النافورة',football:'⚽ الملعب',sheep:'🐑 المرعى',clock:'🕰️ برج الساعة',gift:'🎁 افتح الهدية',pet:'🐾 حيواني',drvs:'🚦 مدرسة تعليم السياقة',showroom:'🚗 معرض السيارات',poolB:'🏊 مسبح الأولاد',poolG:'🧕 مسبح البنات',mycar:'🚗 اركب سيارتك'};
  const DK={sheikh:'shq',power:'pw',leak:'lk',lost:'lost',stars:'stg',iftar:'ift',halaqa:'hq',elder:'eld',tannour:'tn',sadaqa:'sdq',guards:'grd',birds:'bf',busStop:'bs',park:'pk',hospital:'hv',fall:'fall',sick:'sick',cafe:'cf',ducks:'duck',football:'fb',gift:'gf',poolB:'pool',poolG:'pool',grandpa:'gp'};
  function doneToday(a,D){if(DK[a])return !!D[DK[a]];if(a==='police')return !!(D.pol||D.wl)&&!(D.wlc&&!D.wl);if(a==='wallet')return !!(D.wlc||D.wl);
    if(a==='parents'){const b=D.br||{};return !!(b.s&&b.b&&b.h)}if(a.indexOf('mk_')===0)return !!(D.mk&&D.mk[a.slice(3)]);return false}
  function nearLbl(u,D){if(u.ped)return salWait()===0?'👋 سلّم على جارك':'';if(u.t!=null)return thirsty().includes(u.t)&&!D.tr[u.t]?'💧 اسقِ الشجرة':'';if(u.l!=null)return '🧹 نظّف الطريق';if(u.cat)return '🐱 القطّة';if(u.fk){const f=D.fm||{};return f.cow&&f.hen&&f.wat?'':'🐄 المزرعة'}
    if(u.p)return ''; // (v18.1) طلب الشيخ: لا زر أزرق باسم البيت/البنايات (كان يظهر «🏡 بيتي» دائمًا) — البنايات تُلمس مباشرة أو من «إلى أين؟»
    const a=u.act||'';if(doneToday(a,D))return '';if(a==='police'&&D.wlc&&!D.wl)return '👛 سلّم المحفظة للشرطي'; // (v18.7) طلب الشيخ: ما أنجزه الطفل اليوم لا يُطلب منه مرة ثانية
    if(a==='yatim'){const lv=ytLv(),T0=tdS();return lv&&YT.c!==T0?'🎁 عطاء دار الأيتام':lv&&YT.v!==T0&&!night?'🤍 '+B('زُر','زوري')+' الأيتام':lv<YTM&&YT.d!==T0&&!ADMF()?'🏠 '+B('ابنِ','ابني')+' دار الأيتام':''}
    if(a.indexOf('mk_')===0)return '🛒 الدكّان';if(a.indexOf('bn_')===0)return '🔨 ابنِ هنا';if(a.indexOf('sd_')===0){const k=a.slice(3);return SDN[k]&&sdLv(k)<3&&(SD[k]||{}).d!==tdS()?'🤲 '+B('ابنِ','ابني')+' '+SDN[k].n:''}return NL[a]||''}
  const nearBtn=document.createElement('button');nearBtn.className='m3sal m3near';nearBtn.hidden=true;ov.appendChild(nearBtn);let nearU=null,nearT=0;
  nearBtn.onclick=()=>{const u=nearU;nearBtn.hidden=true;nearMute=u;try{window.Bayt&&Bayt.sTap()}catch(e){}if(u)tap(u)};
  function nearTick(dt){if(tgtK>0){tgtK=Math.max(0,tgtK-dt*.7);tgtM.material.opacity=tgtK*.9;tgtM.scale.setScalar(1+(1-tgtK)*.6)}
    nearT-=dt;if(nearT>0)return;nearT=.3;let best=null,bd=1e9,lb='';
    if(!drv&&!V&&!sleeping&&!inSchool&&!busy&&!path.length&&goBox.hidden&&!ui.card.classList.contains('on')&&salBtn.hidden&&kid.visible){const kx=kid.position.x,kz=kid.position.z,D=day();
      let mD=1e9;const cons=(u,d)=>{if(u===nearMute){mD=Math.min(mD,d);return}if(d>=bd||d>1.3)return;const l=nearLbl(u,D);if(l){bd=d;best=u;lb=l}};
      life.g.children.forEach(P=>{const u=P.userData;if(P.visible&&u.act&&u.act!=='pet')cons(u,Math.hypot(P.position.x-kx,P.position.z-kz)-1.2)});
      if(!OB)obst();S.children.forEach(o=>{const u=o.userData;if(!u||o===kid||o===life.g||o===tgtM||!(u.act||u.p||u.t!=null||u.l!=null||u.cat||u.fk))return;const b=OBm.get(u);
        if(b)cons(u,Math.hypot(Math.max(b[0]-kx,0,kx-b[1]),Math.max(b[2]-kz,0,kz-b[3]))-.4);else cons(u,Math.hypot(fXi(o.position.x)-kx,o.position.z-kz)-(u.p?.4:1.2))});if(nearMute&&mD>3)nearMute=null}
    if(best){if(nearU!==best||nearBtn.hidden){nearU=best;nearBtn.textContent=lb}nearBtn.hidden=false}else{nearBtn.hidden=true;nearU=null}}
  // (v15.7) حين يسلّم جارٌ يظهر زر أخضر كبير «👋 ردّ السلام»: لمسة واحدة ويذهب الطفل إليه
  const salBtn=document.createElement('button');salBtn.className='m3sal';salBtn.hidden=true;ov.appendChild(salBtn);let salI=-1,salT=0;
  salBtn.onclick=()=>{try{window.Bayt&&Bayt.sTap()}catch(e){}const i=salI;salBtn.hidden=true;if(i<0||busy||carry||escort||fallEsc)return;follow(()=>A.salam(i))};
  function salTick(dt){salT-=dt;if(salT>0)return;salT=.3;try{life.setQuiet(salWait()!==0)}catch(e){}let i=-1;if(!V&&!drv&&!sleeping&&!inSchool&&!busy&&!(path.length&&!wander)&&goBox.hidden&&!ui.card.classList.contains('on'))i=life.peds.findIndex(P=>P.visible&&P.userData.u.greet>0&&!(P.userData.u.hold>0));
    salI=i;if(i<0){salBtn.hidden=true;return}const u=life.peds[i].userData.u,she=u.kind==='woman',w=she?'جارتك تسلّم':u.kind==='kid'?B('صديقك يسلّم','صديقتك تسلّم'):'جارك يسلّم';
    salBtn.innerHTML=`👋 ${w} عليك… ${B('ردّ','ردّي')} السلام`;salBtn.hidden=false}
  // ===== (v15.9) «طفل يحبّ مدينته» =====
  // (v16.2) الرسم عبر خريطة الشارع العريض: الناس والسيارات والطفل يتحرّكون بالإحداثيات القديمة، وتُرسم مواضعهم بعد fX
  // (السيارات: حارة داخلية LI أو خارجية LO لكل اتجاه)، ثم تُعاد مواضعهم فورًا (اللمس يستعمل مصفوفات الرسم)
  // (v17.4) الظلال تُرسم كل ثالث إطار (الشمس ثابتة، والفرق لا يُرى) — كانت تضاعف الرسم في كل إطار
  R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;let shF=0;
  // (v17.4) دقّة تتكيّف وحدها: إذا بطؤ الجهاز (أقلّ من ٤٠ إطارًا/ث) تنزل الدقّة قليلًا، وإذا ارتاح (فوق ٥٥) ترجع
  let fpN=0,fpT=performance.now(),fpGood=0,fpBad=0;function adapt(){fpN++;const n=performance.now();if(n-fpT<2500)return;const fps=fpN*1000/(n-fpT);fpN=0;fpT=n;
    if(document.hidden||n-(adapt.t0||(adapt.t0=n))<4000)return; // أول ثوانٍ بعد الفتح فيها تحميل، لا نحكم عليها
    // (v45.0) الملمس: يشتغل فقط إذا الجهاز مرتاح، وينطفئ نهائيًّا لهذه الجلسة إذا ثقل
    const dF=window.City3D&&City3D.detFps||55; // (للفحص فقط: City3D.detFps يخفض العتبة)
    if(DETOK&&!DETACT&&fps>dF&&PR>=PRM&&R.shadowMap.enabled){if((adapt.dg=(adapt.dg|0)+1)>=2){adapt.dg=0;try{detOn(S)}catch(e){}}}else adapt.dg=0;
    if(DETACT&&fps<dF-10){if((adapt.db=(adapt.db|0)+1)>=2){adapt.db=0;try{detOff(S)}catch(e){}}}else adapt.db=0;
     // (v47.0) إذا ما يگدر 60 بانتظام: 30 منتظمة أحسن من 40 متقطعة
    if(0){}
    else if(gqSet()==='a'&&fps<(LITE?22:28)&&PR<=1){if(++fpBad>=2){fpBad=0;if(R.shadowMap.enabled){R.shadowMap.enabled=false;try{detOff(S)}catch(e){}const mu=o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true)};S.traverse(mu);life.g.traverse(mu);kid.traverse(mu);qSet(1)}}}else if(fps>55&&PR<PRM&&!adapt.dn){if(++fpGood>=3){PR=Math.min(PRM,+(PR+.25).toFixed(2));R.setPixelRatio(PR);fpGood=0}fpBad=0}else{fpGood=0;fpBad=0}}
  // الناس البعيدون جدًا عن الكاميرا (أكثر من ٥٥) لا يُرسمون (صغار جدًا لا يُرَون)، ويُعادون بعد الرسم
  // (v25.4) طلب الشيخ: «ناس تختفي فجأة» → بين ٥٨ و٧٢ يصغرون بالتدريج ثم يغيبون، بدل الاختفاء المفاجئ عند ٥٥
  const HV=[],HS=[];
  // (v17.5) «المناطق»: ما هو بعيد جدًّا عن الكاميرا (حسب حجمه) لا يُرسم، ويرجع حين تقترب. القائمة تُبنى مرّة لكل مشهد.
  let ZS=null,ZN=[];const ZH=[],zsp=new T.Sphere(),zb=new T.Box3();
  function zones(){if(ZS!==S){ZS=S;ZN=[];S.updateMatrixWorld(true);S.children.forEach(o=>{if(o===life.g||o===kid||o.isLight||o.isPoints||(o.userData&&o.userData.rd)||o.frustumCulled===false)return;
      zb.setFromObject(o);if(zb.isEmpty())return;zb.getBoundingSphere(zsp);if(zsp.radius>22||zsp.radius<.01)return;ZN.push([o,zsp.center.clone(),zsp.radius])});
      life.g.children.forEach(o=>{if(o.userData.act==='park'){zb.setFromObject(o);zb.getBoundingSphere(zsp);ZN.push([o,zsp.center.clone(),zsp.radius])}})}
    ZH.length=0;const p=cam.position,F=LITE?95:125;for(const [o,c,r] of ZN){if(!o.visible)continue;const lim=F+r*6;if(c.distanceToSquared(p)>lim*lim){o.visible=false;ZH.push(o)}}}
  // (v48.5) ظلّ ناعم تحت كل من يتحرّك (ناس، الطفل، حيوانات): رسمة واحدة لكل المدينة، يمشي معهم
  const SHN=260,SHB=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);
    const q=new T.PlaneGeometry(2,2);q.rotateX(-Math.PI/2);const m=new T.InstancedMesh(q,new T.MeshBasicMaterial({map:new T.CanvasTexture(c),color:night?0x0a1030:0x1b2a3a,transparent:true,opacity:night?.3:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-12}),SHN);
    m.frustumCulled=false;m.renderOrder=-1;m.raycast=()=>{};m.userData.rd=1;m.count=0;life.g.parent.add(m);return m})();
  let shA=null,shS=null;const shM=new T.Matrix4(),shV=new T.Vector3();
  function shTick(){if(shS!==S){shS=S;shA=[];S.traverse(o=>{if(o.userData.sh)shA.push(o)});if(SHB.parent!==S)S.add(SHB)}
    let n=0;const put=(x,y,z,r)=>{if(n>=SHN)return;shM.makeScale(r,1,r);shM.setPosition(x,y+.05,z);SHB.setMatrixAt(n++,shM)};
    for(const c of life.g.children)if(c.visible&&c.userData.head&&c.position.y<.5)put(c.position.x,0,c.position.z,.68*c.scale.x);
    if(petG&&petG.visible&&petG.userData.k!=='bird')put(petG.position.x,0,petG.position.z,.36*petG.scale.x);
    if(kid.visible&&kid.position.y<1.5)put(kid.position.x,0,kid.position.z,.62*kid.scale.x);
    for(const o of shA){shV.setFromMatrixPosition(o.matrixWorld);if(shV.y<.5)put(shV.x,0,shV.z,o.userData.sh)}
    SHB.count=n;SHB.instanceMatrix.needsUpdate=true}
  const RM=[];function rMap(){zones();adapt();{const k=S.userData.bake;if(k&&k.in)k.in.visible=!R.shadowMap.enabled}if(R.shadowMap.enabled&&++shF>=120){shF=0;const nc=o=>{if(o.castShadow)o.castShadow=false};life.g.traverse(nc);kid.traverse(nc);R.shadowMap.needsUpdate=true} // (v19.0) الظلال ثابتة تُحدَّث كل ١٢٠ إطارًا والأشياء المتحرّكة بلا ظلّ: كان رسمها كل ثالث إطار يسبّب «تعليقًا» متقطّعًا
    RM.length=0;HV.length=0;const g=life.g;for(const c of g.children){const x=c.position.x;RM.push(c,x);c.position.x=c.userData.lane!=null?(x<0?-1:1)*(c.userData.lane?LO:LI):fX(x)}
    {const cx=cam.position.x,cz=cam.position.z;for(const c of life.g.children){if(c.visible&&c.userData.arms){const dx=c.position.x-cx,dz=c.position.z-cz;const d2=dx*dx+dz*dz;if(d2>5184){c.visible=false;HV.push(c)}else if(d2>3364){const f=Math.max(.02,(72-Math.sqrt(d2))/14);HS.push(c,c.scale.x,c.scale.y,c.scale.z);c.scale.multiplyScalar(f)}}}}
    RM.push(kid,kid.position.x);kid.position.x=fX(kid.position.x);shTick();R.render(S,cam);if(mirOn&&drv&&camIn)try{mirDraw()}catch(e){mirOn=false;mir.hidden=true}for(let i=0;i<RM.length;i+=2)RM[i].position.x=RM[i+1];for(const c of HV)c.visible=true;for(let i=0;i<HS.length;i+=4)HS[i].scale.set(HS[i+1],HS[i+2],HS[i+3]);HS.length=0;for(const o of ZH)o.visible=true}
  function lookPt(x,z){x=fX(x);fol=0;flyTo({c:[x,0,z],l:[x,.6,z],th,ph:Math.min(ph,.9),dist:20});foc='spot';hosLbl()}
  // ٩ وردة تنبت أمام الطفل مع كل عمل صالح
  function bloomPop(){try{let a=Math.random()*Math.PI*2,px=0,pz=0,ok=false;if(!drv)for(let i=0;i<12&&!ok;i++,a+=.52){px=kid.position.x+Math.cos(a)*.9;pz=kid.position.z+Math.sin(a)*.9;ok=Math.abs(px)>3.1&&!(Math.abs(Math.abs(pz)-4.9)<1.7&&Math.abs(px)<17)&&!onPad(px,pz)&&!obIn(px,pz)}
    const f=new T.Group(); /* (v34.2) الوردة كانت تنبت في الشارع بجانب الطفل وتبقى؛ الآن على العشب فقط، وإلا الرسالة وحدها */if(ok)f.position.set(fX(px),0,pz);
    const c=[0xff4f7a,0xffd23f,0xc58bff,0xff8c42,0xff6fb5][(BLOOM.n|0)%5],st=new T.Mesh(new T.CylinderGeometry(.03,.03,.5,5),new T.MeshStandardMaterial({color:0x3f9a3e}));st.position.y=.25;f.add(st);
    for(let i=0;i<5;i++){const p=new T.Mesh(new T.SphereGeometry(.11,8,6),new T.MeshStandardMaterial({color:c}));p.position.set(Math.cos(i*1.26)*.12,.55,Math.sin(i*1.26)*.12);f.add(p)}
    const cc=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshStandardMaterial({color:0xffe066}));cc.position.y=.57;f.add(cc);f.scale.setScalar(.01);if(ok)S.add(f);
    let k=0;const iv=setInterval(()=>{k++;f.scale.setScalar(Math.min(1.3,k/8*1.3));if(k>=8)clearInterval(iv)},40);
    const t=document.createElement('div');t.className='m3fly';t.style.top='38%';t.style.color='#d94f8a';t.textContent='🌷 '+(BLOOM.n%10===0?'شجرة جديدة في مدينتك!':'نبتت وردة في مدينتك');ov.appendChild(t);setTimeout(()=>t.remove(),1600)}catch(e){}}
  // ٧ الحيوان الأليف يتبع الطفل
  let petG=null;
  function makePet(k){const G=new T.Group(),m=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o||{})),e=(r,sx,sy,sz,mt,x,y,z,p)=>{const q=new T.Mesh(new T.SphereGeometry(r,14,10),mt);q.scale.set(sx,sy,sz);q.position.set(x,y,z);q.castShadow=true;(p||G).add(q);return q};
    const eye=m(0x151515),body=new T.Group();G.add(body);G.userData.body=body;
    if(k==='cat'){const o=m(0xf0a040),w=m(0xfff3e0);e(.2,1,.85,1.6,o,0,.3,0,body);e(.17,1,.95,1,o,0,.48,.32,body);e(.1,1,.7,1,w,0,.43,.45,body);
      [-1,1].forEach(q=>{const ear=new T.Mesh(new T.ConeGeometry(.07,.14,4),o);ear.position.set(q*.09,.65,.3);body.add(ear);e(.025,1,1,1,eye,q*.065,.52,.47,body)});
      const tl=new T.Mesh(new T.CylinderGeometry(.03,.04,.45,6),o);tl.position.set(0,.45,-.38);tl.rotation.x=-.7;body.add(tl);G.userData.tail=tl;
      [[-.1,.18],[.1,.18],[-.1,-.18],[.1,-.18]].forEach(([x,z])=>e(.05,1,1.8,1,w,x,.1,z,body))}
    else if(k==='rab'){const o=m(0xf4f4f4),pk=m(0xffb6c8);e(.22,1,.9,1.3,o,0,.27,0,body);e(.16,1,1,1,o,0,.46,.25,body);e(.07,1,1,1,o,0,.3,-.3,body);
      [-1,1].forEach(q=>{const ea=e(.05,.9,3.3,.6,o,q*.07,.72,.22,body);ea.rotation.z=q*.15;e(.03,.6,2.6,.3,pk,q*.07,.72,.25,body);e(.024,1,1,1,eye,q*.07,.5,.39,body)});e(.025,1,1,1,pk,0,.45,.41,body)}
    else{const o=m(0x8fd14f),y=m(0xffd23f),og=m(0xff8a3d);e(.14,1,.95,1.3,o,0,0,0,body);e(.11,1,1,1,y,0,.12,.14,body);const bk=new T.Mesh(new T.ConeGeometry(.035,.09,6),og);bk.rotation.x=Math.PI/2;bk.position.set(0,.11,.27);body.add(bk);
      [-1,1].forEach(q=>e(.02,1,1,1,eye,q*.06,.15,.22,body));const wl=e(.1,.25,.6,1.1,o,-.14,.02,0,body),wr=e(.1,.25,.6,1.1,o,.14,.02,0,body);G.userData.wings=[wl,wr];e(.07,.5,.3,1.3,m(0x5fa83a),0,0,-.2,body)}
    G.userData.act='pet';G.userData.k=k;
    const P=PETS[k],sp=markSprite(T,P[3],'#8f6bff',.7);sp.position.y=k==='bird'?.55:1;G.add(sp);G.userData.mk=sp;return G}
  function petLook(){if(!petG)return;const f=Math.min(10,PET.f|0);petG.scale.setScalar(.8+.05*f);petG.userData.mk.visible=PET.d!==today()}
  function setPet(k){PET={k,f:0,d:''};ptsv();if(petG){life.g.remove(petG);petG=null}petG=makePet(k);life.g.add(petG);petG.position.set(kid.position.x-1,0,kid.position.z);petLook();
    const P=PETS[k];life.say(petG,P[0]+' 💚',2.5,1.2);card(`${P[0]} هذا ${P[2]} «${P[1]}»! ${P[4]==='she'?'ستمشي':'سيمشي'} معك في كل مكان 💚<br><small>${B('أطعمه','أطعميه')} كل يوم ${P[3]} فيكبر قليلًا قليلًا</small>`,[[P[3]+' '+B('أطعمه','أطعميه')+' الآن',()=>A.pet()],['حسنًا',null,'sec']])}
  if(PET.k&&PETS[PET.k]&&!V){petG=makePet(PET.k);life.g.add(petG);petG.position.set(kid.position.x-1,0,kid.position.z+.6);petLook()}
  // (v42.4) الشيخ: «الناس نزلوا بالشارع» (الشيخ الكبير / الرجل المصاب يمشي بجنب الطفل على حافة الشارع) →
  // من يمشي بجانب الطفل يختار الجهة البعيدة عن الشارع، ولا يقف على مربع مسدود (شارع، جدار، شجرة)؛ إن سُدّت الجهتان يمشي خلفه
  const BSD={};function beside(a,dist,key){const kx=kid.position.x,kz=kid.position.z,rx=Math.cos(a)*dist,rz=-Math.sin(a)*dist,P=[[kx+rx,kz+rz],[kx-rx,kz-rz]],bd=q=>WALK&&!WALK.old?wBad(q[0],q[1]):Math.abs(q[0])<2.2&&Math.abs(Math.abs(q[1])-4.6)>1;
    let s=BSD[key];if(s==null)s=BSD[key]=Math.abs(P[0][0])>=Math.abs(P[1][0])?0:1;if(bd(P[s])&&!bd(P[1-s]))s=BSD[key]=1-s;if(!bd(P[s]))return P[s];return [kx-Math.sin(a)*dist*1.2,kz-Math.cos(a)*dist*1.2]}
  // (v42.4) الشيخ: «القطة اللي ويا الطفل مشيها مو حلو، مرعبل» → كانت تركض نحو نقطة على جنب الطفل تقفز كلما استدار،
  // وتُسحب فجأة من الشارع. الآن تمشي خلفه على نفس دربه (أثر خطواته)، بسرعة تتسارع وتتباطأ بنعومة، وتستدير بهدوء.
  function petTick(dt,t){if(!petG)return;petG.visible=!V&&!sleeping&&kid.visible;if(!petG.visible)return;const k=petG.userData.k,U=petG.userData,b=U.body,kx=kid.position.x,kz=kid.position.z;
    const tr=U.tr||(U.tr=[]),last=tr[tr.length-1];if(!last||Math.hypot(kx-last[0],kz-last[1])>.12){tr.push([kx,kz]);if(tr.length>60)tr.shift()}
    // الهدف: نقطة على أثر الطفل خلفه بمسافة ١٫١ متر
    let tx=kx,tz=kz,need=1.1;for(let i=tr.length-1;i>0&&need>0;i--){const p=tr[i],q=tr[i-1],L=Math.hypot(p[0]-q[0],p[1]-q[1]);if(L>=need){tx=p[0]+(q[0]-p[0])*need/L;tz=p[1]+(q[1]-p[1])*need/L;need=0}else{tx=q[0];tz=q[1];need-=L}}
    if(need>0&&tr.length<2){const a=kid.rotation.y;tx=kx-Math.sin(a)*1.1;tz=kz-Math.cos(a)*1.1}
    // v46.6: الهدف لا يكون داخل جدار/عمود — يُسحب نحو الطفل لأقرب مكان حرّ
    if(k!=='bird'&&WALK&&!WALK.old&&wBad(tx,tz)){const q=wSnapTo([tx,tz],[kx,kz]);if(!wBad(q[0],q[1])){tx=q[0];tz=q[1]}}
    const ox=petG.position.x,oz=petG.position.z;let dx=tx-ox,dz=tz-oz,d=Math.hypot(dx,dz);
    if(d>14||Math.hypot(kx-ox,kz-oz)>16){petG.position.x=tx;petG.position.z=tz;tr.length=0;U.v=0;dx=dz=d=0}
    const des=d>.18?Math.min(4.6,(d-.12)*2.4+.4):0;U.v=(U.v||0)+(des-(U.v||0))*Math.min(1,dt*(des>(U.v||0)?3.5:6));
    if(d>1e-3&&U.v>.02){const st=Math.min(d,U.v*dt);petG.position.x+=dx/d*st;petG.position.z+=dz/d*st}
    let ta=U.v>.35&&d>.05?Math.atan2(dx,dz):Math.atan2(kx-petG.position.x,kz-petG.position.z),da=ta-petG.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));const mr=(U.v>.35?5:2.2)*dt;petG.rotation.y+=Math.max(-mr,Math.min(mr,da));
    // قبل جاهزية الخريطة فقط: لا ينزل الشارع إلا عند ممرّ المشاة (انزلاق ناعم لا قفزة)
    if(k!=='bird'&&(!WALK||WALK.old)&&Math.abs(petG.position.x)<2.22&&Math.abs(Math.abs(petG.position.z)-4.6)>1.1){const sx=petG.position.x<0?-1:1;petG.position.x+=(sx*2.22-petG.position.x)*Math.min(1,dt*6)}
    // «عيون» (v35.7): لا يدخل مربعًا مسدودًا؛ ينزلق على المحور السالم، وإن علق أكثر من ثانية يظهر خلف الطفل
    if(k!=='bird'&&WALK&&!WALK.old){if(wBad(petG.position.x,petG.position.z)&&!wBad(ox,oz)){if(!wBad(petG.position.x,oz))petG.position.z=oz;else if(!wBad(ox,petG.position.z))petG.position.x=ox;else{petG.position.x=ox;petG.position.z=oz;U.v*=.5}
      U.wst=(U.wst||0)+dt;if(U.wst>1.2&&d>1.5){const q=wSnap([tx,tz]);if(!wBad(q[0],q[1])){petG.position.x=q[0];petG.position.z=q[1];tr.length=0}U.wst=0}}else U.wst=0;
      // v46.6: إن كان واقفًا أصلًا على مربع مسدود (عمود/جدار) أكثر من نصف ثانية يخرج لأقرب مكان حرّ
      if(wBad(petG.position.x,petG.position.z)){U.wbd=(U.wbd||0)+dt;if(U.wbd>.5){const q=wSnapTo([petG.position.x,petG.position.z],[kx,kz]);if(!wBad(q[0],q[1])){petG.position.x=q[0];petG.position.z=q[1];WST.pet=(WST.pet|0)+1}U.wbd=0}}else U.wbd=0}
    d=U.v;
    const mv=d>.3;if(k==='bird'){petG.position.y=1.5+Math.sin(t*3)*.15;const w=petG.userData.wings,f=Math.sin(t*(mv?22:9))*.7;w[0].rotation.z=f;w[1].rotation.z=-f}
    else if(k==='rab'){b.position.y=mv?Math.abs(Math.sin(t*9))*.22:0}else{b.position.y=mv?Math.abs(Math.sin(t*12))*.04:0;if(petG.userData.tail)petG.userData.tail.rotation.z=Math.sin(t*3)*.4}}
  // ١١ بطل المدينة اليوم: يكمل السقي والسلام (٥) والتنظيف ← الجيران يصفّقون، تاج نجمة فوق الطفل، 💎10
  const crown=markSprite(T,'⭐','#f0a020',.75);crown.position.y=2.35;crown.visible=!!day().hero;kid.add(crown);
  function heroTick(){const D=day();crown.visible=!!D.hero&&!V;if(D.hero||V||sleeping||busy||path.length&&!wander||ui.card.classList.contains('on')||!goBox.hidden)return;
    if(thirsty().some(k=>!D.tr[k])||litter().some(k=>!D.lt[k])||(D.sl|0)<5)return;D.hero=1;dsv();crown.visible=true;
    life.peds.filter(P=>P.visible).slice(0,4).forEach((P,i)=>setTimeout(()=>life.say(P,'👏 '+B('أحسنت','أحسنتِ')+yaN()+'!',3,P.userData.u.h),i*350));
    jewels(10);setTimeout(()=>burst(),500);try{if(sndOn()&&typeof tone=='function')[523,659,784,1046].forEach((f,i)=>tone(f,.2,'triangle',.1,i*.15))}catch(e){}
    card(`<b style="color:#c98a12;font-size:21px">🌟 ${B('أنت','أنتِ')} ${B('بطل','بطلة')} المدينة اليوم! 🌟</b><br>أهل المدينة يصفّقون لك 👏👏 💎 +١٠<br><small>سقيتَ الأشجار، وسلّمت على الجيران، ونظّفت الطريق 🤍</small>`.replace('سقيتَ',B('سقيتَ','سقيتِ')).replace('وسلّمت',B('وسلّمتَ','وسلّمتِ')).replace('ونظّفت',B('ونظّفتَ','ونظّفتِ')),[['🤍 الحمد لله',null]])}
  // ١٢ 📷 ألبوم الصور
  const camBtn=document.createElement('button');camBtn.className='m3cam';camBtn.textContent='📷';camBtn.setAttribute('aria-label','صوّر مدينتك');{const r2=ov.querySelector('.m3r2');r2?r2.prepend(camBtn):ov.appendChild(camBtn)}camBtn.hidden=!!V;
  function snap(auto){try{rMap();const src=R.domElement,w=Math.min(540,src.width),h=Math.round(src.height*w/src.width),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(src,0,0,w,h);
    const url=c.toDataURL('image/jpeg',.72),a=albGet();a.push({t:Date.now(),d:url,f:a.length?0:1});if(a.length>16)a.splice(1,1);if(!albPut(a))throw 0;
    if(!auto){const f=document.createElement('div');f.className='m3flash';ov.appendChild(f);setTimeout(()=>f.remove(),600);try{if(sndOn()&&typeof tone=='function'){tone(1800,.04,'square',.05);tone(900,.06,'square',.04,.06)}}catch(e){}
      card(`📸 ${B('حفظتُ','حفظتُ')} الصورة في ${B('ألبومك','ألبومكِ')}! ${B('صوّر','صوّري')} ${B('مدينتك','مدينتكِ')} كل فترة ${B('وشاهد','وشاهدي')} كيف تكبر 🌱`,[['🖼️ ألبومي',()=>openAlbum()],['حسنًا',null,'sec']])}}
    catch(e){if(!auto)card('📷 لم أستطع حفظ الصورة… ربما الذاكرة ممتلئة');}}
  camBtn.onclick=()=>{try{window.Bayt&&Bayt.sTap()}catch(e){}snap(0)};
  if(!V&&!albGet().length)setTimeout(()=>{if(alive&&!albGet().length)snap(1)},7000);
  function openAlbum(){const a=albGet(),fd=x=>{try{return new Date(x).toLocaleDateString('ar-IQ',{day:'numeric',month:'long',year:'numeric'})}catch(e){return ''}};
    goBox.classList.add('m3alb');goBox.innerHTML=`<div class="in"><h4>🖼️ ${B('ألبوم مدينتي','ألبوم مدينتي')}</h4>${a.length?`<div class="st">${a.length>1?`من ${fd(a[0].t)} إلى اليوم… ${B('شاهد','شاهدي')} كيف كبرت ${B('مدينتك','مدينتكِ')} 🌱`:B('صوّر مدينتك كل فترة بزر 📷 وشاهد كيف تكبر','صوّري مدينتكِ كل فترة بزر 📷 وشاهدي كيف تكبر')}</div>`:''}
      <div class="g">${a.length?a.map((p,i)=>`<button data-a="${i}" style="--c:#fff;--d:#d9c58a"><img src="${p.d}" alt="">${p.f?'🌱 أول يوم · ':''}${fd(p.t)}</button>`).reverse().join(''):`<p style="grid-column:1/-1;text-align:center">${B('لم تصوّر','لم تصوّري')} بعد… ${B('اضغط','اضغطي')} 📷</p>`}</div><button class="x">✖ إغلاق</button></div>`;
    goBox.hidden=false;card('');goBox.onclick=e=>{const b=e.target.closest('button');if(e.target===goBox||b&&b.classList.contains('x')){goBox.hidden=true;goBox.classList.remove('m3alb');return}if(!b||b.dataset.a==null)return;
      const i=+b.dataset.a,p=a[i],v=document.createElement('div');v.className='m3big';v.innerHTML=`<img src="${p.d}" alt=""><b style="color:#fff">${fd(p.t)}</b><div class="r"><a href="${p.d}" download="madinati-${i+1}.jpg">⬇️ احفظها</a><button data-d>🗑️ احذفها</button><button data-c>✖ رجوع</button></div>`;ov.appendChild(v);
      v.onclick=ev=>{if(ev.target.closest('[data-d]')){a.splice(i,1);albPut(a);v.remove();openAlbum()}else if(ev.target.closest('[data-c]')||ev.target===v)v.remove()}}}
  // ٦ أهل المدينة يرحّبون بالطفل باسمه عند الدخول
  setTimeout(()=>{if(!alive||V||sleeping||!kidN())return;try{if(window.Hamas&&Hamas._hs().nw)return}catch(e){}const F=life.father&&life.father.visible?life.father:life.peds.find(P=>P.visible);if(F)life.say(F,'أهلًا'+yaN()+'! '+B('نوّرت','نوّرتِ')+' مدينتك 🌷',3.5,F.userData&&F.userData.u?F.userData.u.h:2.4)},2600);
  if(hosBtn){hosBtn.onclick=()=>{try{window.Bayt&&Bayt.sTap()}catch(e){}if(drv){trips();return}if(V)return;openGo()};hosLbl()}
  setBar();try{preNX()}catch(e){}try{shkLoad().then(()=>{})}catch(e){}const pn=prayerNow();if(window.City3D){City3D._A=A;City3D._sc=()=>({S,cam,life,R});City3D._det=()=>({ok:DETOK,on:DETACT});City3D._sig=()=>[sig(),+SG.u.toFixed(1),+SG.x.toFixed(1)];City3D._info=()=>{let m=0,l=0;S.traverse(o=>{if(o.isMesh)m++;if(o.isLight)l++});life.g.traverse(o=>{if(o.isLight)l++});let lg=0,lgv=0,tr=0;life.g.traverse(o=>{if(o.isMesh){lg++;let v=true;for(let x=o;x;x=x.parent)if(!x.visible){v=false;break}if(v)lgv++}});life.traffic.forEach(c=>{if(c.v.visible)tr++});const top={};S.children.forEach(c=>{let n=0;c.traverse(o=>{if(o.isMesh)n++});const k=(c.userData&&(c.userData.act||c.userData.p))||c.type;top[k]=(top[k]||0)+n});return {calls:R.info.render.calls,tris:R.info.render.triangles,meshes:m,lights:l,lifeMeshes:lg,lifeVisible:lgv,trafficVisible:tr,top:Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,14)}};City3D._walk=(x,z)=>{const v=new T.Vector3(fX(x),0,z).project(cam),r=cv.getBoundingClientRect();groundTap(r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height)};City3D._probe=(x,y)=>{const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),cam);return ray.intersectObjects(S.children,true).slice(0,4).map(h=>{const o=h.object;let a=o,path=[];while(a&&a!==S){path.push(a.type+(a.userData&&Object.keys(a.userData).length?JSON.stringify(a.userData).slice(0,30):''));a=a.parent}return {c:o.material&&o.material.color&&o.material.color.getHexString(),op:o.material&&o.material.opacity,tr:o.material&&o.material.transparent,geo:o.geometry&&o.geometry.type,pos:o.position.toArray().map(v=>+v.toFixed(2)),sc:o.scale.toArray().map(v=>+v.toFixed(2)),path:path.join('<')}})};City3D._st2=()=>({drv,x:+cS.x.toFixed(2),z:+cS.z.toFixed(2),h:+cS.h.toFixed(2),n:cS.path.length,pd:!!cS.pd,sp:+cS.sp.toFixed(2),sig:sig(),kid:[+kid.position.x.toFixed(2),+kid.position.z.toFixed(2)],V:!!V,kp:path.length,busy,carry,fallEsc,still:+still.toFixed(1)});City3D._wst=()=>Object.assign({},WST,{ms:+WST.ms.toFixed(1),mx:+WST.mx.toFixed(1)});City3D._walk=()=>WALK&&{bt:WALK.bt,meshes:WALK.meshes,tris:WALK.tris,cnt:WALK.cnt,c:WC};City3D._wAt=wAt;City3D._reTr=()=>{day().tr={};day().lt={}};City3D._reach=(a,b)=>WALK?(wSegOK(a[0],a[1],b[0],b[1])||!!wAstar(a,b)):null;City3D._wBad=wBad;City3D._go=(x,z)=>{go({x,z,via:Math.abs(x)>2.6&&Math.abs(Math.abs(z)-4.6)<.9?Math.sign(z)*4.6:null},null);detour();wKid()}; /* للتجربة فقط */City3D._walkPNG=walkPNG;City3D._chs=()=>{const D=day(),r=[];thirsty().forEach(i=>{const p=treeSpot(i);r.push(Object.assign({k:'t',ch:1},p))});litter().forEach(i=>{const p=litSpot(i);r.push(Object.assign({k:'l',ch:1},p))});return r};City3D._go2=o=>{busy=0;go(Object.assign({},o),null)};City3D._tp=(x,z)=>{path=[];onArrive=null;busy=0;lookT=0;kid.position.set(x,0,z);at=here()};/* للتجربة فقط */City3D._pal=()=>PALZ?[XLc,XF,-HZ,HZNc]:null;City3D._grd=()=>GRD&&{bt:GRD.bt,boxes:GRD.B.length,n:GRD.n,kn:GRD.kn,frames:GRD.f,usPerFrame:+(GRD.ms/Math.max(1,GRD.f)*1000).toFixed(1),log:GRD.log};City3D._q={palUp,sdStep,jnGo,jnChk,nx:()=>Object.keys(S.__nx||{}),pre:preNX};City3D._car={enter:enterCar,leave:leaveCar,trips,missions,drive:driveTo,PADS,SIDEP,ev:()=>{evT=0},cS:()=>cS,cam:v=>{camIn=v;dUI()}};City3D._st=()=>({path:path.map(q=>[+q[0].toFixed(2),+q[1].toFixed(2)]),kid:[+kid.position.x.toFixed(2),+kid.position.z.toFixed(2)],OB:(OB||[]).map(b=>b.slice(0,4).map(v=>+v.toFixed(1)).concat([b[4].p||b[4].act||b[4].fk])),near:nearBtn.hidden?'':nearBtn.textContent})} // للتجربة فقط
  // (v13.8) تهنئة مرة في اليوم أيام رمضان والعيد
  {const oc=occNow(),D=day();if(oc&&!V&&D.oc!==oc.id&&!sleepNow()){D.oc=oc.id;D.fs=1;dsv();setTimeout(()=>card(`<b>${oc.t}</b><br><small>${oc.msg}</small><br><small>${oc.k==='sad'?'لبست '+B('مدينتك','مدينتكِ')+' السواد في هذه الأيام 🖤':'زُيّنت '+B('مدينتك','مدينتكِ')+' بالأضواء والفوانيس والبالونات ✨'}</small>`,[[oc.k==='sad'?'🤍 حسنًا':'🤍 الحمد لله',null]]),900)}}
  {const f=occNow()&&occNow().k==='sad'?null:festNow(),D=day();if(f&&!V&&!D.fs&&!sleepNow()){D.fs=1;dsv();setTimeout(()=>card(f==='ramadan'?`🌙 رمضان كريم! تقبّل الله صيامكم 🤲<br><small>زُيّنت ${B('مدينتك','مدينتكِ')} بالفوانيس والأضواء ✨</small>`:`🎉 عيد مبارك! كل عام ${B('وأنت','وأنتِ')} بخير 🤍<br><small>زُيّنت ${B('مدينتك','مدينتكِ')} بالبالونات والأضواء 🎈</small>`,[['🤍 آمين',null]]),900)}}
  // اللمس
  const cv=R.domElement,ray=new T.Raycaster();
  function pick(x,y){const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),cam);
    for(const h of ray.intersectObjects(S.children,true)){let o=h.object,hv=0;for(let x=o;x;x=x.parent)if(!x.visible){hv=1;break}if(hv)continue;while(o&&!(o.userData&&(o.userData.p||o.userData.t!=null||o.userData.l!=null||o.userData.cat||o.userData.ped||o.userData.fk||o.userData.act)))o=o.parent;if(o)return o.userData}return null}
  function tap(u){if(!u)return;nearMute=u;try{window.Bayt&&Bayt.sTap()}catch(e){}if(sleeping&&!adm){sleepCard();return}if(inSchool&&!V&&u.p!=='sc'){schoolCard();return}
    if(u.ped){if(canGo())A.salam(u.ped-1);return}
    if(u.act){if(V&&u.act==='mycar'){card(`🚗 ${B('سيارتك','سيارتكِ')} واقفة قرب بيت ${V.nick}`,[['🏙️ ارجع لمدينتي',()=>A.back()],['لاحقًا',null,'sec']]);return}if(V&&u.act==='guards'){A.guards();return}if(V&&V.am&&/^(heroG|shkM|shkT)$/.test(u.act)){A[u.act]();return}if(V){card('🤍 هذا في مدينة '+V.nick);setTimeout(()=>card(''),1600);return}if(canGo()){const a=u.act;if(a.indexOf('bn_')===0&&ADMF()){card('👑 ★★★ مكتمل · مدينة المدير مثالية دائمًا ✨');setTimeout(()=>card(''),2000);return}if(a.indexOf('bn_')===0){try{Bayt.sTap()}catch(e){}if(window.Binaa)Binaa.open(a.slice(3));return}if(a.indexOf('mk_')===0)A.mk(a.slice(3));else if(a.indexOf('sd_')===0)A.sd(a.slice(3));else if(A[a])A[a]()}return}
    if(u.fk){if(V){card(`🐄 مزرعة ${V.nick} 🤍`);setTimeout(()=>card(''),1800);return}if(canGo())A.farm(u.fk);return}
    if(adm&&u.p==='home'){A.aInfo();return}
    if(V){if(u.p==='home')card(`🏡 بيت ${V.nick}`,[['🏡 ادخل بيته',()=>A.fhouse()],['حسنًا',null,'sec']]);
      else if(u.p&&Madina.PARTS[u.p])card(`${Madina.PARTS[u.p].e} ${Madina.PARTS[u.p].n} في مدينة ${V.nick} 🤍`);return}
    if(u.t!=null){if(canGo())A.tree(u.t);return}
    if(u.l!=null){if(canGo())A.litter(u.l);return}
    if(u.cat){if(canGo())A.cat();return}
    if(u.p==='sc'){if(canGo())A.mySchool();return}
    if(u.p==='home'&&(palaceMe()||bFl()>=5)&&!dirtLv()){A.palace();return}
    if(u.p==='home'){const dl=dirtLv();card(dl?`🧹 <b style="color:#8a5a2b">${B('بيتك','بيتكِ')} اتّسخ!</b><br><small>كل عمل صالح (صلاة، ورد، تسبيح، حفظ…) ينظّف جزءًا منه ✨</small>`:`🏡 هذا ${B('بيتك','بيتكِ')} في الجنة · ${B('ابنِ','ابني')} طوابقه بالأعمال الصالحة 🤍`,(bFl()<5&&!ADMF()?[['🏗️ '+B('ابنِ','ابني')+' '+flName(),()=>A.floorUp()]]:[]).concat([['🎨 '+B('زيّن','زيّني')+' بيتك '+B('وادخله','وادخليه'),()=>closeTo(()=>oldHouse('deco'))]]).concat(palaceMe()||bFl()>=5?[['👑 '+(palaceMe()?'قصري':'حوّله إلى قصر'),()=>A.palace()]]:[]).concat([['حسنًا',null,'sec']]));return}
    if(ADMF()){const pr=(Madina.PARTS||{})[u.p];card(`${pr?pr.e+' '+pr.n:'✨'} · ★★★ مكتمل 👑<br><small>${B('مدينتك','مدينتكِ')} كمدير مكتملة دائمًا</small>`);setTimeout(()=>card(''),2200);return}
    window.Madina&&Madina.part&&Madina.part(u.p)}
  // (v18.2) طلب الشيخ: التحكم بالأصابع مثل الألعاب، لا بالأزرار:
  //  إصبع واحد يسحب الأرض (يتجوّل في المدينة) · إصبعان: قرصة = تقريب/تبعيد نحو مكان الإصبعين، لفّ الإصبعين = تدوير،
  //  سحب الإصبعين معًا للأعلى/الأسفل = إمالة الكاميرا · الحاسوب: سحب = تجوّل، زر الفأرة الأيمن = تدوير وإمالة، العجلة = تقريب
  const gRay=new T.Raycaster(),gPl=new T.Plane(new T.Vector3(0,1,0),0);
  function gp(x,y){place();cam.updateMatrixWorld();const r0=cv.getBoundingClientRect();gRay.setFromCamera(new T.Vector2((x-r0.left)/r0.width*2-1,-(y-r0.top)/r0.height*2+1),cam);const v=new T.Vector3();
    if(!gRay.ray.intersectPlane(gPl,v))return null;if(Math.hypot(v.x-cam.position.x,v.z-cam.position.z)>dist*4)return null;return v}
  function shift(ox,oz){const m=dist*.6,l=Math.hypot(ox,oz);if(l>m){ox*=m/l;oz*=m/l}
    let nx=Math.max(-75,Math.min(48,CC[0]+ox)),nz=Math.max(-175,Math.min(125,CC[2]+oz));ox=nx-CC[0];oz=nz-CC[2];CC[0]+=ox;CC[2]+=oz;LK[0]+=ox;LK[2]+=oz;
    if(!foc&&Math.hypot(ox,oz)>.01)foc='pan'}
  function rot(a){const dx=CC[0]-LK[0],dz=CC[2]-LK[2],c=Math.cos(a),n=Math.sin(a);CC[0]=LK[0]+dx*c+dz*n;CC[2]=LK[2]-dx*n+dz*c;th+=a;if(!foc)foc='pan'}
  function zoomAt(f,x,y){const d0=dist,d1=Math.max(10,Math.min(MAXD,dist*f));if(d1===d0)return;const p0=gp(x,y);dist=d1;if(!p0)return;const p1=gp(x,y);if(p1)shift(p0.x-p1.x,p0.z-p1.z)}
  let g2=null,touched=0,rmb=0;
  const g2st=()=>{const [a,b]=[...pts.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1]),an:Math.atan2(b[1]-a[1],b[0]-a[0]),mx:(a[0]+b[0])/2,my:(a[1]+b[1])/2}};
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(x){}touched=1;rmb=e.pointerType==='mouse'&&(e.button===2||e.ctrlKey);hint(0);
    if(pts.size===1){drag=[e.clientX,e.clientY];down=[e.clientX,e.clientY,Date.now()];g2=null}else{drag=null;down=null;g2=Object.assign(g2st(),{m:null,acc:[0,0,0,0]})}});
  cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===1&&drag){const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<8)return;goal=null;fol=0;
      if(rmb){rot(dx*.008);ph=Math.max(.25,Math.min(1.38,ph-dy*.006))}
      else{const p0=gp(drag[0],drag[1]),p1=gp(e.clientX,e.clientY);if(p0&&p1){pnX+=p0.x-p1.x;pnZ+=p0.z-p1.z}else{const k=dist*.0017;shift(-dx*k*Math.cos(th)-dy*k*Math.sin(th),dx*k*Math.sin(th)-dy*k*Math.cos(th))}}
      drag=[e.clientX,e.clientY]}
    else if(pts.size===2&&g2){goal=null;fol=0;const n=g2st();let da=n.an-g2.an;da=Math.atan2(Math.sin(da),Math.cos(da));const f=g2.d/Math.max(1,n.d),mdx=n.mx-g2.mx,mdy=n.my-g2.my;
      const A2=g2.acc;A2[0]+=Math.abs(Math.log(f));A2[1]+=Math.abs(da);A2[2]+=mdx;A2[3]+=mdy;
      // نقرّر نوع الحركة بعد قليل: إصبعان يتحرّكان معًا للأعلى/الأسفل (بلا قرصة ولا لفّ) = إمالة، وإلا تقريب + تدوير + تجوّل
      if(!g2.m&&Math.hypot(A2[2],A2[3])+A2[0]*120+A2[1]*120>14)g2.m=Math.abs(A2[3])>Math.abs(A2[2])*1.6&&A2[0]<.08&&A2[1]<.12?'tilt':'free';
      if(g2.m==='tilt')ph=Math.max(.25,Math.min(1.38,ph-mdy*.006));
      else if(g2.m==='free'){if(Math.abs(da)>.002)rot(da);zoomAt(f,n.mx,n.my);const p0=gp(g2.mx,g2.my),p1=gp(n.mx,n.my);if(p0&&p1)shift(p0.x-p1.x,p0.z-p1.z)}
      Object.assign(g2,{d:n.d,an:n.an,mx:n.mx,my:n.my})}});
  const up=e=>{const was=pts.has(e.pointerId)&&pts.size===1;pts.delete(e.pointerId);g2=null;drag=pts.size===1?[...pts.values()][0]:null;
    if(was&&down&&e.type==='pointerup'&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<10&&Date.now()-down[2]<600){const u=pick(e.clientX,e.clientY);if(u)tap(u);else groundTap(e.clientX,e.clientY)}down=null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();goal=null;fol=0;touched=1;zoomAt(e.deltaY>0?1.1:.9,e.clientX,e.clientY)},{passive:false});
  // تلميح صغير أوّل مرّة فقط: كيف يتحرّك الطفل في المدينة بأصابعه
  {const vt=document.createElement('div');vt.textContent=typeof APP_VER!=='undefined'?APP_VER:'';setInterval(()=>{vt.textContent=(typeof APP_VER!=='undefined'?APP_VER:'')+' · '+Math.round(1000/rfT)+(jitN?' · '+jitN:'')+(R.shadowMap.enabled?'':' ·ظ')+' · '+Math.round(PR*10)/10},2000);vt.style.cssText='position:absolute;left:10px;top:100px;z-index:2;font:700 10px sans-serif;color:#fff;opacity:.55;pointer-events:none;text-shadow:0 0 2px #000';ov.appendChild(vt)} // (v47.1) رقم الإصدار صغير بزاوية المدينة حتى نعرف من الفيديو إن التحديث وصل
  const hintEl=document.createElement('div');hintEl.className='m3hint';hintEl.hidden=true;ov.appendChild(hintEl);let hintT=0;
  function hint(on){if(!on){if(!hintEl.hidden){hintEl.style.opacity=0;setTimeout(()=>hintEl.hidden=true,600)}return}
    hintEl.innerHTML='👆 اسحب بإصبع: '+B('تتجوّل','تتجوّلين')+' في المدينة<br>🤏 افتح إصبعين: تقريب<br>🔄 لُفّ إصبعين: تدوير';hintEl.style.opacity=1;hintEl.hidden=false;hintT=setTimeout(()=>hint(0),5000)}
  try{if(!V&&!localStorage.getItem('usul5_m3hint')){localStorage.setItem('usul5_m3hint','1');setTimeout(()=>{if(!touched)hint(1)},1500)}}catch(e){}
  const rs=()=>{const w=innerWidth,h=innerHeight;cam.aspect=w/h;cam.updateProjectionMatrix();R.setSize(w,h)};addEventListener('resize',rs);
  // الحلقة
  let alive=true,idle=0,t=0,last=performance.now(),lastF=0,kRT=-9,kNo=0,kBest=1e9,kLv=0,kEk='';grdSoon();const FPK='usul5_m3fps2';const ANI=Math.min(GT==='h'?16:8,R.capabilities.getMaxAnisotropy?R.capabilities.getMaxAnisotropy():1);function anis(){if(!S||S.userData.an===S)return;S.userData.an=S;const f=o=>{const m=o.material;if(!m)return;(Array.isArray(m)?m:[m]).forEach(x=>{['map','normalMap','alphaMap','roughnessMap'].forEach(k=>{const t=x[k];if(t&&t.anisotropy!==ANI){t.anisotropy=ANI;t.needsUpdate=true}})})};S.traverse(f);life.g.traverse(f)}setInterval(()=>{try{anis()}catch(e){}},1500); // (v47.4) تنعيم القوام المايل (خطوط الشارع، العشب، البلاط) حتى ما يغوّش ويرجف من بعيد
  let rfN2=0,rfLt=0,rfLW=0,rfT0=performance.now(),jitN=0;function jitFix(){if(gqSet()!=='a')return;jitN++;if(R.shadowMap.enabled){R.shadowMap.enabled=false;try{detOff(S)}catch(e){}const mu=o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x.needsUpdate=true)};S.traverse(mu);life.g.traverse(mu);kid.traverse(mu);try{qSet(1)}catch(e){}}else if(gqSet()==='a'&&GT!=='l'&&!jitFix.dg){jitFix.dg=1;try{localStorage.setItem(GQA,JSON.stringify({v:GT==='h'?'m':'l',t:Date.now()}))}catch(e){}}else if(rfT<40){rfT=rfT<20?33.4:((rfV||8.33)<12?41.7:50);try{localStorage.setItem(FPK,JSON.stringify({t:Date.now(),v:rfT}))}catch(e){}}}let f30=0;try{const o=JSON.parse(localStorage.getItem(FPK)||'0');f30=o&&Date.now()-o.t<3*864e5?(o.v||33.4):0}catch(e){}let rfP=0,rfI=[],rfN=0,rfK=2,rfS=0,rfV=0,rfT=f30||(LITE?33.4:16.7),pnX=0,pnZ=0,rfC=0,rfW=0,rfB=0; // (v47.1) إذا الجهاز ما يلحگ 60 بانتظام ينزل لـ30 منتظمة خلال ثانيتين ويتذكرها ٣ أيام
  (function loop(now){if(!alive)return;if(now){/* (v47.0) نرسم كل N نبضة من نبضات الشاشة بالضبط حتى تطلع الصور بفواصل متساوية (120Hz: 60 = كل 2، 30 = كل 4). سرعة الشاشة تُقاس من النبضات اللي ما رسمنا بيها بس (نظيفة من ثقل الرسم) */const di=now-(rfP||now);rfP=now;if(rfS&&di>4&&di<40){rfI.push(di);if(rfI.length>40)rfI.shift();if(rfI.length>=6){const o=rfI.slice().sort((x,y)=>x-y);rfV=o[o.length>>1]}}const vv=rfV||8.33;rfK=Math.max(1,Math.round(rfT/vv));if(lastF&&now-lastF<(rfK-.5)*vv){rfS=1;requestAnimationFrame(loop);return}rfS=0}if(now&&rfT<40){if(!rfW)rfW=now;rfC++;if(now-rfW>=1000){const fq=rfC*1000/(now-rfW),tg=1000/rfT;rfC=0;rfW=now;if(now-(loop.t0||(loop.t0=now))>1500&&!document.hidden){if(fq<tg*.9){if(++rfB>=2){rfB=0;rfT=rfT<20?33.4:((rfV||8.33)<12?41.7:50);try{localStorage.setItem(FPK,JSON.stringify({t:Date.now(),v:rfT}))}catch(e){}}}else rfB=0}}}if(now&&lastF&&!document.hidden){const gp=now-lastF;if(gp<250){rfN2++;if(gp>(rfK+.5)*(rfV||8.33))rfLt++}if(!rfLW)rfLW=now;if(now-rfLW>=2000){const fr=rfLt/Math.max(1,rfN2);rfN2=rfLt=0;rfLW=now;if(now-rfT0>3000&&fr>.12)jitFix()}} // (v47.2) إذا كرت الشاشة يتأخر بأكثر من ١٢٪ من الصور (فواصل غير متساوية = رعشة) نخفّف الرسم خطوة خطوة: الدقة ←١، الظلال تنطفي، الدقة ←٠٫٧٥، ثم صور أقل بالثانية
    lastF=now||0;const dt=Math.min(.05,((now||performance.now())-last)/1000)*(window.City3D&&City3D.debugSpeed||1);last=now||performance.now();t+=dt*3;
    if(pnX||pnZ){const q=1-Math.exp(-dt*22),mx=pnX*q,mz=pnZ*q;pnX-=mx;pnZ-=mz;if(Math.abs(pnX)+Math.abs(pnZ)<.002){shift(mx+pnX,mz+pnZ);pnX=pnZ=0}else shift(mx,mz)} // (v47.0) السحب بالإصبع يتوزّع على الصور بنعومة بدل قفزات حسب وصول اللمسات
    if(!touched&&!pts.size&&!document.querySelector('#modal.on')&&++idle>240)th+=.002;else idle=0; // (v18.2) بعد أن يلمس الطفل المدينة لا تدور وحدها
    (S.userData.marks||[]).forEach((m,i)=>m.position.y=m.userData.y+Math.sin(t+i)*.18);
    const L=kid.userData;
    if(L.head){L.head.rotation.y+=((L.hyT||0)-L.head.rotation.y)*Math.min(1,dt*5);L.hyT=0}
    if(path.length&&lookT>0){// 🚸 يقف عند حافة الرصيف وينظر يمينًا ويسارًا قبل العبور
      kNo=0;kAcc=.35;lookT-=dt;if(lookT<=0&&nearZeb(kid.position.x,kid.position.z)&&!pedGo()){lookT=.3;/* (v43.7) الكلام يبقى ظاهرًا طول الانتظار حتى يفهم الطفل أنه ينتظر لا عالق */if(!kid.userData.sw||t-kid.userData.sw>8.4){kid.userData.sw=t;life.say(kid,'🚦 أنتظر الضوء الأخضر',3,2.4)}}else if(lookT<=0)kid.userData.sw=0;const [nx,nz]=path[0];{let da=Math.atan2(nx-kid.position.x,nz-kid.position.z)-kid.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));kid.rotation.y+=Math.max(-5*dt,Math.min(5*dt,da*Math.min(1,dt*6)))}L.lph=(L.lph||0)+dt*2.6;L.hyT=Math.sin(L.lph)*.95;
      L.legs.forEach(l=>l.rotation.x*=.7);L.arms.forEach(a=>a.rotation.x*=.7);kid.position.y=0;still=0}
    else if(path.length){kAcc=Math.min(1,kAcc+dt*1.8);const [tx,tz,lk]=path[0],dx=tx-kid.position.x,dz=tz-kid.position.z,d=Math.hypot(dx,dz),sp=kidSp*dt*(fast&&!escort&&!fallEsc&&!carry?1.9:1)*kAcc*(path.length===1?Math.max(.45,Math.min(1,d/1.1)):1)*(d>1e-4?spF(kid.position.x,dx/d,dz/d):1);
      if(d<=sp){kid.position.x=tx;kid.position.z=tz;path.shift();if(lk&&path.length)lookT=fast?.9:1.6;if(!path.length)fast=0;if(!path.length&&onArrive){const f=onArrive;onArrive=null;setTimeout(f,150)}}
      else{let da=Math.atan2(dx,dz)-kid.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));const m=(fast?9:6)*dt;kid.rotation.y+=Math.max(-m,Math.min(m,da*Math.min(1,dt*10)));const k=Math.max(.2,1-Math.abs(da)/1.8),px=kid.position.x,pz=kid.position.z;kid.position.x+=dx/d*sp*k;kid.position.z+=dz/d*sp*k;
        // 🚪 (v37.9) الباب الواحد: خطوة الطفل تُسأل عنها المربعات فقط؛ إن صُحّحت يُحسب له طريق جديد من مكانه (مرة كل ثانية على الأكثر)
        if(wGate(kid.position,px,pz,path[path.length-1],path[0])&&t-kRT>3){kRT=t;WST.kre++;try{wKid()}catch(e){}}}
      // (v38.1) 🛟 شبكة الأمان (الشيخ: «كل ما لعب يعلق بمكان: جدار الجامع، الحنفية، الشجرة… الطفل يكره اللعبة»):
      // لا تُقاس الحركة بل التقدّم: طول ما تبقّى من طريقه إلى هدفه. إن لم يقصر ربع متر في ١٫٤ ثانية (يرتجف أو يدفع جدارًا):
      // ١) يُعاد فحص طريقه على المربعات، ٢) إن بقي عالقًا: طريق جديد كامل بـA* من مكانه إلى هدفه مباشرة (بلا نقاط اليد)،
      // ٣) إن بقي عالقًا: يُنقل بهدوء قرب هدفه ويُكمل. فلا يبقى الطفل عالقًا أكثر من ٤–٥ ثوانٍ مهما كان الخلل.
      if(path.length){const E=path[path.length-1],ek=E[0].toFixed(1)+','+E[1].toFixed(1);let Lr=Math.hypot(path[0][0]-kid.position.x,path[0][1]-kid.position.z);
        for(let i=1;i<path.length;i++)Lr+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
        if(ek!==kEk){kEk=ek;kBest=Lr;kNo=0;kLv=0}else if(Lr<kBest-.25){kBest=Lr;kNo=0}else if((kNo+=dt)>1.4){kNo=0;kBest=1e9;kLv++;WST.kre++;(WST.kl=WST.kl||[]).push([+kid.position.x.toFixed(2),+kid.position.z.toFixed(2),kLv,path.slice(0,2).map(q=>[+q[0].toFixed(2),+q[1].toFixed(2)]),[+E[0].toFixed(2),+E[1].toFixed(2)]]);if(WST.kl.length>40)WST.kl.shift();
          if(kLv===1){try{wKid()}catch(e){}}
          else if(kLv===2&&WALK&&!WALK.old){let m=null;try{m=wAstar([kid.position.x,kid.position.z],[E[0],E[1]])}catch(e){}if(m)path=m.concat([E]);else kLv=3}
          if(kLv>=3){WST.kjump++;
            // (v38.4) الهدف بعيد ⇒ لا قفزة عبر المدينة: خطوة هادئة ١٫٢ م نحو النقطة التالية على مربع فارغ ثم تخطيط جديد
            const kx=kid.position.x,kz=kid.position.z,F=path[0]||E,dF=Math.hypot(F[0]-kx,F[1]-kz);
            if(Math.hypot(E[0]-kx,E[1]-kz)>3&&WALK){const s=Math.min(1.2,dF)/(dF||1),q=wSnap([kx+(F[0]-kx)*s,kz+(F[1]-kz)*s]);if(Math.hypot(q[0]-kx,q[1]-kz)<2){kid.position.x=q[0];kid.position.z=q[1]}try{wKid()}catch(e){}kLv=0}
            else{const q=WALK?wSnapTo([E[0],E[1]],[kx,kz]):[E[0],E[1]];kid.position.x=q[0];kid.position.z=q[1];path=[E];kLv=0}
}}}

      L.kph=(L.kph||0)+sp*2.9;const sw=Math.sin(L.kph)*.6;L.legs[0].rotation.x=sw;L.legs[1].rotation.x=-sw;L.arms[0].rotation.x=-sw;L.arms[1].rotation.x=sw;kid.position.y=Math.abs(Math.sin(L.kph))*.05}
    else{kNo=0;kLv=0;kEk='';kAcc=.3;/* (v38.4) فحص الشيخ: «الطفل قرب البيت دخل في جدار ١٫٣ ثانية» — الطفل الواقف لا يبقى على مربع مسدود أبدًا */kSt+=dt;/* (v43.0) كان يُفحص فقط بلا بطاقة ولا شغل (still يتصفّر) فبقي الطفل ١٧ ثانية بالجدار وبطاقة مفتوحة */if(WALK&&!WALK.old&&kid.visible&&kSt>.4&&wBad(kid.position.x,kid.position.z)){const q=wSnap([kid.position.x,kid.position.z]);if(Math.hypot(q[0]-kid.position.x,q[1]-kid.position.z)<1.5){kid.position.x=q[0];kid.position.z=q[1];WST.kidle=(WST.kidle||0)+1}}L.legs.forEach(l=>l.rotation.x*=.8);L.arms.forEach(a=>a.rotation.x*=.8);still+=dt;if(busy||carry||ui.card.classList.contains('on')||document.querySelector('#modal.on'))still=0;waveT+=dt;
      // يلتفت نحوك ليظهر وجهه
      const fa=L.fa&&L.fa.k>0?L.fa:null;if(fa)fa.k-=dt;const ta=fa?Math.atan2(fa.x-kid.position.x,fa.z-kid.position.z):Math.atan2(cam.position.x-kid.position.x,cam.position.z-kid.position.z);let da=ta-kid.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));kid.rotation.y+=da*Math.min(1,dt*4);
      if(joyT>0){joyT-=dt;const k=1.1-joyT;kid.position.y=Math.abs(Math.sin(k*Math.PI*2.7))*.45;L.arms[0].rotation.z=-2.6;L.arms[1].rotation.z=2.6}
      else{kid.position.y=0;const w=waveT%6;L.arms[0].rotation.z*=.85;L.arms[1].rotation.z=w<1.4?2.5+Math.sin(w*12)*.35:L.arms[1].rotation.z*.85}
      // يتجوّل وحده إذا تُرك قليلًا
      if(still>30&&!manual&&!busy&&!choreWait()&&!sleeping&&!inSchool&&!ui.card.classList.contains('on')&&!document.querySelector('#modal.on')){still=0;{const L=WP.filter(w=>!(PALZ&&w.np));go(L[Math.floor(Math.random()*L.length)],null,true)}}}
    if(path.length){still=0;kSt=0;L.arms.forEach(a=>a.rotation.z*=.7)}
    // (v13.7) 👴 جدّو: بالنهار (٨–١٧) ينتظر عند السوق بكيسيه، وأثناء المساعدة يمشي بجانب الطفل، وبعدها يقف عند باب بيته
    {const E=life.elder,hh=hourNow();if(V||sleeping||night||hh<8||hh>=17){E.visible=false}else{E.visible=true;const DD=day(),bg=E.userData.bags;
      if(escort){const a=kid.rotation.y,q=beside(a,.75,'e');E.position.set(q[0],Math.abs(Math.sin(t*3))*.03,q[1]);E.rotation.y=a;bg.forEach(b=>b.visible=false);kidBags.forEach(b=>b.visible=true);E.userData.mk.visible=false}
      else if(DD.eld){const ed=(WALK&&!WALK.old&&wBad(-4.85,NBZ-.7))?(E.userData.ed&&E.userData.ed.w===WALK?E.userData.ed.p:(E.userData.ed={w:WALK,p:wSnapTo([-4.85,NBZ-.7],[-2.5,NBZ-.7])}).p):[-4.85,NBZ-.7];E.position.set(ed[0],0,ed[1]); /* (v42.4) فحص الشيخ: «واقف في مكان غلط» = الشيخ الكبير عند باب بيته داخل الجدار → خطوة للخارج */E.rotation.y=Math.PI/2;bg.forEach(b=>b.visible=false);kidBags.forEach(b=>b.visible=carry>0);E.userData.mk.visible=false}
      else{E.position.set(MKX+.6,0,-13.7);if(!path.length)E.rotation.y=-Math.PI/2+Math.sin(t*.2)*.5;bg.forEach(b=>b.visible=true);kidBags.forEach(b=>b.visible=carry>0);E.userData.mk.visible=true}}}
    // (v15.2) 🤕 الرجل الذي وقع: يظهر مرة في اليوم (٨–١٨) بعد بناء المستشفى، وأثناء المساعدة يعرج بجانب الطفل
    {const F=life.faller,fm=life.fallMk,DD=day(),hh=hourNow(),can=!V&&!sleeping&&!night&&hh>=8&&hh<18&&!DD.fall&&hpLv()>0;
      if(fallEsc){const a=kid.rotation.y,k=Math.min(1,dt*7),wk=path.length>0;F.visible=true;fm.visible=false;F.rotation.set(0,a,.17+(wk?Math.sin(L.kph||0)*.05:0));const q=beside(a,.5,'f');F.position.x+=(q[0]-F.position.x)*k;F.position.z+=(q[1]-F.position.z)*k;F.position.y=wk?Math.abs(Math.sin((L.kph||0)*.5))*.05:0;
        const ar=L.arms[1];if(ar){ar.rotation.x=-.25;ar.rotation.z=1.15}}
      else if(riseK>=0){F.visible=true;fm.visible=false;riseK=Math.min(1,riseK+dt/1.25);const e=riseK*riseK*(3-2*riseK),a=kid.rotation.y;F.rotation.set(-Math.PI/2*(1-e),a*e,.17*e);
        const q=beside(a,.5,'f');F.position.set(FALLP[0]+(q[0]-FALLP[0])*e,.16*(1-e),FALLP[1]+(q[1]-FALLP[1])*e);L.arms.forEach(q=>q.rotation.x=-1.1*(1-e)-.25)}
      else if(can&&fallT<=0){FALLP[0]=PALZ?-2.45:-3.4;FALLP[1]=PALZ?12.35:11.2;F.visible=true;F.rotation.set(-Math.PI/2,0,0);F.position.set(FALLP[0],.16,FALLP[1]);fm.visible=true;fm.position.set(FALLP[0],1.5+Math.sin(t*2)*.08,FALLP[1])}
      else{F.visible=false;fm.visible=false;if(can)fallT-=window.City3D&&City3D.debugFall?99:dt}}
    // (v41.8) ينحني ليرفع النفايات، ويرفع يده ليرميها في السلّة
    if(L.bend||Math.abs(kid.rotation.x)>.01){kid.rotation.order='YXZ';kid.rotation.x+=((L.bend?.32:0)-kid.rotation.x)*Math.min(1,dt*8);if(L.bend)L.arms.forEach(q=>q.rotation.x+=(-1.2-q.rotation.x)*Math.min(1,dt*8))}
    if(L.toss){const q=L.arms[1];q.rotation.x+=(-2.1-q.rotation.x)*Math.min(1,dt*10)}
    // (v16.9) شيخ المكتبة (٧–٢١)، الشرطي، والطفل الضائع في أيام فتح مدينة الألعاب
    {const DD=day(),hh=hourNow(),Sh=life.sheikh,Po=life.police,Lk=life.lostKid,Lm=life.lostMom;Sh.visible=!V&&!sleeping&&hh>=7&&hh<21;Sh.userData.mk.visible=Sh.visible&&!DD.shq;
      Po.visible=!sleeping||!!V;Po.userData.mk.visible=!V&&!!DD.wlc&&!DD.wl;
      if(lostS>0){lostS-=dt;Lk.visible=Lm.visible=lostS>0;Lk.userData.mk.visible=false;Lm.position.set(-5.3,0,-37.4);Lm.rotation.y=Math.PI/2;Lk.position.set(-4.75,0,-37.4);Lk.rotation.y=-Math.PI/2}
      else{const sh=!V&&!sleeping&&!night&&pkO&&!DD.lost;Lk.visible=sh;Lm.visible=false;Lk.userData.mk.visible=sh;if(sh){Lk.position.set(-4.7,Math.abs(Math.sin(t*5))*.03,-37.4);Lk.rotation.y=Math.PI/2+Math.sin(t*.6)*.5}}}
    (S.userData.anim||[]).forEach(f=>f(t,dt));
    if(performance.now()-prAt>2000){prAt=performance.now();
      // (v19.4) حلّ الليل أو طلع النهار والمدينة مفتوحة → تُفتح من جديد بالإضاءة الصحيحة (ليس أثناء بطاقة أو زيارة أو قيادة)
      try{if(window.Idara&&Idara.dayNight)Idara.dayNight()}catch(e){}if(document.body.classList.contains('night')!==night&&!V&&!drv&&!ui.card.classList.contains('on')&&!document.querySelector('#modal.on')&&goBox.hidden){ui.close();setTimeout(()=>open(),150);return}prC=prayerNow();const sl=sleepNow();if(sl&&!sleeping&&!V)startSleep(t<1);else if(!sl&&sleeping)wake();{const sc=!sl&&!V&&schoolNow();if(sc&&!inSchool&&!sleeping)startSchool(t<1);else if(!sc&&inSchool)endSchool()}
      // (v13.8) إذا بدأ المطر أو توقّف أو ظهر قوس قزح أو بدأت المناسبة: يُعاد رسم المشهد، وتتلوّن السماء حسب الوقت
      {const bk=(window.Binaa?Binaa.code()+'|'+(Binaa.job?Binaa.job.p+(Binaa.job.ready?'r':''):''):'')+'|'+dirtLv();if(!V&&bk!==bKey){bKey=bk;refresh()}}wxFetch();showWx();const wk=rainNow()+'|'+rainbowNow()+'|'+festNow()+'|'+(occNow()||{}).id+'|'+winter()+'|'+cloudLv()+'|'+iftarNow()+'|'+halaqaNow()+'|'+poolOpen();wRain=rainNow();pkO=parkOpen();if(wk!==wKey){wKey=wk;refresh()}applySky();kidUmb.visible=wRain&&!night;ytMkUp()}
    if(zz.visible){zz.position.y=zz.userData.y+Math.sin(t*.8)*.25;zz.material.opacity=.75+Math.sin(t*1.3)*.25}
    life.update(t,dt,{pal:V?!!V.pq:palaceMe(),sd:V?String(V.sd||'0000'):sdCode(),yt:V?V.yt|0:ytLv(),kcar:KC,v:!!V,pkDone:!!day().pk,hosp:V?0:hpLv(),prayer:sleeping?null:prC,mosque:V?(V.lv.m|0):(mLvs().m|0),kid:kid.position,kidOn:kid.visible,kidWait:lookT>0,kidSt:kNo,kidHold:!!(kid.visible&&(!path.length||(path.length&&Math.hypot(path[path.length-1][0]-kid.position.x,path[path.length-1][1]-kid.position.z)<1.8)||kNo>.6||busy||riseK>=0||ui.card.classList.contains('on'))),kidPal:(fallEsc||riseK>=0)?life.faller:escort?life.elder:null,kidA:kid.rotation.y,kidMv:path.length>0&&!busy,sleep:sleeping,rain:wRain&&!night,bagsDone:!!(day().br&&day().br.b)});sounds&&sounds.tick(dt);
    sparks=sparks.filter(s=>{s.userData.k+=dt;const k=s.userData.k;s.position.addScaledVector(s.userData.v,dt);s.rotation.y+=dt*6;s.material.opacity=Math.max(0,1-k/1.3);
      if(k>1.3){S.remove(s);s.geometry.dispose();s.material.dispose();return false}return true});
    drops=drops.filter(d=>{d.position.y-=dt*4;if(d.position.y<.1){S.remove(d);d.geometry.dispose();d.material.dispose();return false}return true});
    (S.userData.trees||[]).forEach(G=>{if(G&&G.userData.grow){G.userData.grow+=dt;const k=G.userData.grow-1;G.scale.setScalar(k<.6?1+Math.sin(k/.6*Math.PI)*.25:1.08);if(k>.6)G.userData.grow=0}});
    try{salTick(dt)}catch(e){}try{nearTick(dt)}catch(e){}try{carTick(dt,t);evTick(dt);pracTick(dt);shows.forEach((v,i)=>v.rotation.y+=dt*(.25+i*.03))}catch(e){console.error(e)}try{petTick(dt,t)}catch(e){}if((t*10|0)%5===0)try{heroTick()}catch(e){}
    if(fol){goal=null;const kp=drv&&myCar?{x:fX(cS.x),z:cS.z}:{x:fX(kid.position.x),z:kid.position.z},k=Math.min(1,dt*2.4);CC[0]+=(kp.x-CC[0])*k;CC[2]+=(kp.z-CC[2])*k;LK[0]+=(kp.x-LK[0])*k;LK[1]+=(1.2-LK[1])*k;LK[2]+=(kp.z-LK[2])*k;CC[1]+=(0-CC[1])*k;dist+=(34-dist)*k*.6;ph+=(Math.min(ph,1.05)-ph)*k}
    stepFly(dt);place();if(drv&&camIn&&myCar)cockpit(dt);rMap();requestAnimationFrame(loop)})();
  // عند وقت الأذان: الشخصية تذهب للجامع وحدها
  if(pn&&!day().pr[pn]&&mLvs().m)setTimeout(()=>{if(alive&&!V&&!path.length&&!busy&&!sleeping&&!inSchool){card(`🕌 الله أكبر! حان وقت صلاة ${PNAME[pn]}… هيّا إلى الجامع`);setTimeout(()=>A.mosque(),1200)}},1500);
  // (v23.1) سقي الشجرة / رفع النفايات / سقي القطة: كانت تعيد بناء المدينة كلها (refresh) فتعلّق الشاشة ١–٢ ثانية على الكمبيوتر وأكثر على الهاتف.
  // الآن نخفي العلامة 💧 أو نرفع الشيء وحده فقط، وتُحدَّث الظلال مرة واحدة.
  // (v23.2) وكذلك المزرعة ومقهى الحيّ وهدية اليوم: لا تعيد بناء المدينة، تخفي العلامة أو ترفع الهدية فقط.
  function unmark(G){const ms=S.userData.marks;if(!G||!ms)return;G.traverse(c=>{if(c.isSprite){const k=ms.indexOf(c);if(k>=0){ms.splice(k,1);c.visible=false}}});shF=999}
  function unput(G){if(G&&G.parent){G.parent.remove(G);shF=999}}
  function refresh(){shF=999;const old=S;old.remove(kid);old.remove(life.g);S=makeScene(night,V);S.add(kid);S.add(life.g);applySky();OB=null;grdSoon();preNX();
    // الأشجار التي تكبر الآن تبقى بحجمها
    old.userData.trees.forEach((G,i)=>{if(G&&S.userData.trees[i])S.userData.trees[i].scale.copy(G.scale)});
    drops.concat(sparks).forEach(d=>{old.remove(d);S.add(d)});dispose(old);showJ()}
  return {refresh,aVisit:r=>A.aVisit(r),sVisit:()=>shkVisit(),hVisit(r){if(drv)leaveCar(1);card('');inSchool=false;A.visit(r)},act(k,a){if(V||!A[k])return;if(sleeping){sleepCard();return}if(inSchool){schoolCard();return}try{goBox.hidden=true}catch(e){}follow(()=>A[k](a))},stop(){alive=false;try{sounds.stop()}catch(e){}Object.assign(cam0,foc?HOME:{th,ph,dist});removeEventListener('resize',rs);dispose(S);R.dispose();R.forceContextLoss&&R.forceContextLoss()}}}

function dispose(S){S.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;if(m){(Array.isArray(m)?m:[m]).forEach(x=>{x.map&&x.map.dispose();x.dispose()})}})}

async function open(){if(document.getElementById('m3d'))return;const ov=document.createElement('div');ov.id='m3d';
  ov.style.cssText='position:fixed;inset:0;z-index:9000;background:#aee3ff;overflow:hidden';
  ov.innerHTML=`<div class="m3tl"><div class="m3j"></div><button class="m3x" aria-label="إغلاق">✖</button></div>
    <div class="m3tr"><div class="m3hp"></div><button class="m3wx" hidden aria-label="الطقس"></button></div>
    <button class="m3hos" hidden aria-label="الأماكن"></button><div class="m3r2"><button class="m3snd" aria-label="الصوت"></button></div>
    <div class="m3msg" style="position:absolute;top:104px;right:12px;left:12px;z-index:2;background:#fffd;border-radius:14px;padding:6px 10px;font-weight:800;text-align:center;font-size:13px">⏳ لحظة…</div>
    <div class="m3card"></div>
    <div class="m3bar" style="display:none"><button data-a="mosque"><b>🕌</b>إلى الجامع</button><button data-a="water"><b>💧</b>اسقِ الشجر</button><button data-a="school"><b>🏫</b>احفظ القرآن</button><button data-a="library"><b>📚</b>المكتبة</button><button data-a="mySchool"><b>🎒</b>مدرستي</button><button data-a="friends"><b>👥</b>زيارة صديق</button></div>`;
  document.body.appendChild(ov);document.body.classList.add('m3on');const msg=ov.querySelector('.m3msg');
  const close=()=>{try{cur&&cur.stop()}catch(e){}cur=null;ov.remove();document.body.classList.remove('m3on')};
  ov.querySelector('.m3x').onclick=close;
  const fail=()=>{msg.innerHTML='😔 هذا الجهاز لا يعرض المجسّمات.<br><small>لا تقلق، مدينتك محفوظة وتراها بالرسم العادي.</small>'};
  if(!webgl())return fail();
  try{await loadThree();if(!ov.isConnected)return;
    msg.textContent="";
    ov.querySelector('.m3bar').style.display='';
    cur=run(ov,{msg,hos:ov.querySelector('.m3hos'),snd:ov.querySelector('.m3snd'),card:ov.querySelector('.m3card'),bar:ov.querySelector('.m3bar'),j:ov.querySelector('.m3j'),close})}catch(e){console.error(e);fail()}}
// (v11.6) طلب الشيخ: «المدينة هي الأساس». زر «بيتي في الجنة» يفتح المدينة المجسّمة فقط، و✖ يرجع للواجهة.
// صفحة البيت القديمة (الطوابق، الزينة، السباق…) صارت داخل «☰ المزيد» (wajiha.js). وإذا الجهاز لا يعرض المجسّمات تُفتح الصفحة القديمة.
// (v13.0) صفحة البيت بوضعين بسيطين: 'deco' من بيت المدينة (زيّن وادخل فقط، والرجوع إلى المدينة)، و'game' من «ألعابي» (لعبة الطوابق فقط).
// بلا وضع (جهاز بلا WebGL) تظهر الصفحة كاملة لأنها البيت الوحيد.
function oldHouse(mode){try{Bayt.menu();const s=document.getElementById('bayt');s.classList.remove('wj-deco','wj-game');if(mode)s.classList.add('wj-'+mode);
  const t=s.querySelector('.bar .ttl');if(t)t.textContent=mode==='deco'?'🎨 بيتي':mode==='game'?'🏗️ لعبة طوابق البيت':'بيتي في الجنة 🏡';show('bayt');scrollTo(0,0)}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#byBack'),s=document.getElementById('bayt');
  if(b&&s&&s.classList.contains('wj-deco')&&webgl()){e.stopImmediatePropagation();e.preventDefault();try{renderHome()}catch(x){}show('home');open()}},true);
// (v11.3) طلب الشيخ: «بيتي في الجنة» في أعلى الشاشة الرئيسية تحت اللافتة مباشرة، كبيرًا وواضحًا.
const css2=document.createElement('style');
css2.textContent=`#home #openBayt.btop{grid-column:1/-1;flex-direction:row;text-align:right;gap:12px;margin-top:2px;padding:12px 14px;border-width:2.5px;background:linear-gradient(135deg,#fff8dc,#e6f9ec 55%,#dff1ff);box-shadow:0 6px 0 #a9e2bd,0 10px 22px rgba(31,164,99,.18)}
#home #openBayt.btop .go{display:block;font-size:26px}#home #openBayt.btop .cup{font-size:54px;width:72px;animation:btopb 1.6s ease-in-out infinite}@keyframes btopb{50%{transform:translateY(-4px) scale(1.06)}}
#home #openBayt.btop b{font-size:22px;color:#14794f}#home #openBayt.btop small{font-size:14px}
#openBayt.btop .bt3d{display:inline-block;margin-top:5px;padding:3px 10px;border-radius:12px;background:#1fa463;color:#fff;font-size:12.5px;font-weight:800;font-style:normal}
#openBayt.btop:active{transform:translateY(3px);box-shadow:0 2px 0 #a9e2bd}#openBayt.btop #baytLine{display:none}`;
document.head.appendChild(css2);
function moveHouse(){const c=document.getElementById('openBayt'),h=document.querySelector('#home .hero');if(!c||!h)return;
  if(h.nextElementSibling!==c)h.after(c);
  c.onclick=()=>{try{Bayt.sTap()}catch(e){}if(webgl())open();else oldHouse()};
  if(!c.classList.contains('btop')){c.classList.add('btop');
    const s=c.querySelector('span:not(.cup):not(.go)');if(s&&!s.querySelector('.bt3d'))s.insertAdjacentHTML('beforeend','<small class="bt3s">مدينتك: جامع، مكتبة، مدرسة قرآن، وأصدقاء 🤍</small><i class="bt3d">🏙️ مدينتي المجسّمة · '+B('ادخل','ادخلي')+' الآن</i>')}}
moveHouse();addEventListener('load',moveHouse);
// تستدعيها madina.js بعد كل تغيير في المدينة
function refresh(){if(cur)try{cur.refresh()}catch(e){console.error(e)}}
// (v15.9) ٩ الأعمال الصالحة خارج المدينة (صلاة، حفظ، تسبيح…) تُنبت وردًا في المدينة أيضًا
function hookBloom(){if(window.Aamal&&Aamal.grow&&!Aamal._bh){const g=Aamal.grow;Aamal.grow=function(){if(!cur)bloomAdd();return g.apply(this,arguments)};Aamal._bh=1}}
hookBloom();setTimeout(hookBloom,0);addEventListener('load',hookBloom);
// (v17.3) البحث العامّ في التطبيق (wajiha.js) يفتح المدينة ويأخذ الطفل إلى المكان: City3D.goTo('police')
let pendGo=null;function goTo(k,a){if(!webgl())return oldHouse();if(cur){try{cur.act(k,a)}catch(e){}return}pendGo=[k,a];open();const w=()=>{if(cur&&pendGo){const q=pendGo;pendGo=null;setTimeout(()=>{try{cur&&cur.act(q[0],q[1])}catch(e){}},1400)}else if(pendGo&&document.getElementById('m3d'))setTimeout(w,300)};setTimeout(w,300)}
// (v18.4) المدير يدخل مدينة أي طفل من بطاقته في الإدارة
function adminVisit(r){if(!webgl())return false;if(!cur&&!document.getElementById('m3d'))open();let n=0;const w=()=>{if(cur){setTimeout(()=>{try{cur&&cur.aVisit(r)}catch(e){console.error(e)}},cur._a?0:900);cur._a=1;return}if(document.getElementById('m3d')&&n++<60)setTimeout(w,300)};w();return true}
// (v30.0) زيارة مدينة بطل من قائمة الأبطال (مشاهدة فقط، مثل زيارة الصديق)
// (v39.3) 👑 زيارة مدينة الشيخ من خارج المدينة (صفحة الأبطال)
function shkGo(){if(!webgl())return false;const go=()=>{if(!(SHK_D.st&&SHK_D.st.u))return;if(!cur&&!document.getElementById('m3d'))open();let n=0;const w=()=>{if(cur){setTimeout(()=>{try{cur&&cur.sVisit()}catch(e){console.error(e)}},cur._a?0:900);cur._a=1;return}if(document.getElementById('m3d')&&n++<60)setTimeout(w,300)};w()};
  if(SHK_D.st&&SHK_D.st.u)go();else shkLoad(1).then(go);return true}
function heroVisit(r){if(!webgl())return false;if(!cur&&!document.getElementById('m3d'))open();let n=0;const w=()=>{if(cur){setTimeout(()=>{try{cur&&cur.hVisit(r)}catch(e){console.error(e)}},cur._a?0:900);cur._a=1;return}if(document.getElementById('m3d')&&n++<60)setTimeout(w,300)};w();return true}
// ===== (v35.8) 🔍 «افحص المدينة» — زر في لوحة الإدارة (طلب الشيخ: يفحص بنفسه من تلفونه) =====
// يفتح المدينة ويراقب دقيقة كاملة (بالسرعة العادية): كل الناس والطفل والأغنام والحيوان الأليف، ٤ مرات في الثانية،
// ويقيس كل واحد على «خريطة المربعات» (فتح العيون). من وقف على مربع مسدود/الشارع خارج الممرّ/الماء/السيارة ثلاث لقطات أو أكثر يُعدّ مشكلة،
// ويظهر تقرير بسيط بالعربي (مع أقرب مكان باسمه) وزر نسخ لإرساله.
const CKN={home:'البيت',m:'الجامع',k:'المكتبة',q:'مدرسة القرآن',sc:'المدرسة',police:'مركز الشرطة',power:'محطة الكهرباء',hospital:'المستشفى',yatim:'دار الأيتام',house:'بيوت الجيران',showroom:'معرض السيارات',poolG:'المسبح',drvs:'مدرسة السياقة',park:'مدينة الألعاب',busStop:'موقف الباص'};
let ckOn=0;
function selfCheck(SEC){if(ckOn)return true;if(!webgl())return false;SEC=SEC||60;ckOn=1;if(!cur&&!document.getElementById('m3d'))open();
  const chip=document.createElement('div');chip.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);z-index:100000;background:linear-gradient(135deg,#2f6fd0,#1d4e9e);color:#fff;font:700 15px system-ui;padding:8px 16px;border-radius:20px;box-shadow:0 4px 0 #143a78,0 6px 14px rgba(0,0,0,.25);direction:rtl;pointer-events:none';
  chip.textContent='🔍 أجهّز الفحص…';document.body.appendChild(chip);
  let tries=0;const go=()=>{if(!cur||!WALK||!City3D._sc||!City3D._wAt){if(++tries<120){setTimeout(go,250);return}chip.remove();ckOn=0;alert('تعذّر الفحص: المدينة لم تفتح');return}run()};
  function run(){const V=new THREE.Vector3(),R={},t0=Date.now();let ticks=0;
    const lab=(o,W,peds,FL)=>{const w=W.get(o);if(w)return w.wor?'🕌 مصلٍّ':w.pk?'🎡 عائلة مدينة الألعاب':w.cross?'🚸 طالب يعبر':w.bus?'🚌 راكب الباص':'🚶 ماشٍ';if(peds.has(o))return '👋 جار';
      const u=o.userData||{},a=u.act||(o.parent&&o.parent.userData&&o.parent.userData.act)||'';return a==='guards'?'💂 حارس':a==='police'?'👮 الشرطي':'🧍 شخص'};
    const rec=(id,k,x,z,more)=>{const c=City3D._wAt(x,z),r=R[id]=R[id]||{k,n:0,b:0,ex:null};r.n++;if(c){r.b++;if(!r.ex){let m='';try{m=more?more():''}catch(e){}r.ex=[x,z,c,m]}}};
    // (v35.9) للمطوّر: النقطتان التاليتان في طريق الشخص (أو نقاط الحارس) تُضاف لسطر صغير في التقرير المنسوخ
    const nx=(o,W)=>{const u=o.userData||{},w=W.get(o),p=w?w.pts:u.u&&u.u.pts,f=q=>[+(+q[0]).toFixed(1),+(+q[1]).toFixed(1)];return p?JSON.stringify(p.slice(0,2).map(f)):u.pw?JSON.stringify(u.pw.w.map(f)):''};
    const iv=setInterval(()=>{if(!cur){clearInterval(iv);chip.remove();ckOn=0;return}if(WALK&&WALK.old)return; /* (v36.2) المدينة تتبدّل الآن والخريطة تُبنى: لا نحاسب على خريطة قديمة */ticks++;const {S,life}=City3D._sc(),W=new Map(),peds=new Set(life.peds);life.walkers.forEach(w=>W.set(w.P,w));
      life.g.traverse(o=>{const u=o.userData;if(!u)return;if(!u.head&&!(u.k&&u.body))return;if(u.stay||u.ride)return; /* (v37.3) البائع في دكّانه والطفل على الأرجوحة */for(let a=o;a;a=a.parent)if(!a.visible)return;
        if(u.head){const wb=W.get(o);if(wb&&wb.bus)return; /* راكب يصعد الباص (الباص واقف على حافة الشارع) ليس خطأ */o.getWorldPosition(V);
          /* (v36.0) داخل من باب (الجامع/بيت): آخر نقطة في طريقه على مربع مغلق وهو قريب منها ← يدخل البناية، ليس خطأ */
          {const pp=wb?wb.pts:u.u&&u.u.pts;/* (v46.2) وصل آخر طريقه عند الباب (ما بقي له نقاط) ويختفي داخلًا ← ليس خطأ */if(pp&&pp.length===0)return;if(pp&&pp.length===1){const q=pp[0];if(City3D._wAt(q[0],q[1])&&Math.hypot(V.x-q[0],V.z-q[1])<1.3)return}
            /* (v42.8) عائلة/ماشٍ يدخل بيتًا في آخر طريقه (آخر نقطة باب بجانب جدار وهو على بُعد ١٫٣) ← يدخل، ليس خطأ */
            if(wb&&(wb.end==='gone'||wb.end==='enter')&&pp&&pp.length&&pp.length<=3){const q=pp[pp.length-1],nb=[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]].some(d=>City3D._wAt(q[0]+d[0],q[1]+d[1]));if(nb&&Math.hypot(V.x-q[0],V.z-q[1])<1.3)return}}rec(o.uuid,lab(o,W,peds),V.x,V.z,()=>nx(o,W))}else rec(o.uuid,'🐾 حيوانك الأليف',o.position.x,o.position.z)});
      S.children.forEach(F=>{if(F.userData&&F.userData.act==='sheep')F.children.forEach((G,i)=>{if(G.position.x||G.position.z)rec(G.uuid,i<11?'🐑 خروف':'🐕 كلب الراعي',G.position.x,G.position.z)})});
      try{const st=City3D._st2();if(!st.drv)rec('kid','🧒 الطفل',st.kid[0],st.kid[1])}catch(e){}
      const left=Math.max(0,SEC-Math.round((Date.now()-t0)/1000));chip.textContent='🔍 أفحص المدينة… '+left+' ثانية';
      if(left<=0){clearInterval(iv);chip.remove();ckOn=0;report(R)}},250)}
  function where(x,z){let best=null,bd=1e9;try{(City3D._st().OB||[]).forEach(b=>{const n=CKN[String(b[4])];if(!n)return;const cx=Math.max(b[0],Math.min(b[1],x)),cz=Math.max(b[2],Math.min(b[3],z)),d=Math.hypot(cx-x,cz-z);if(d<bd){bd=d;best=n}})}catch(e){}
    if(Math.abs(z-RVZ)<3.5)return 'عند النهر والجسر';if(Math.abs(x)<4&&Math.abs(Math.abs(z)-4.6)<1.6)return 'عند ممرّ المشاة';if(best&&bd<6)return 'قرب '+best;if(Math.abs(x)<3.4)return 'على رصيف الشارع';return best&&bd<14?'قرب '+best:'في أطراف المدينة'}
  function report(R){const L=Object.values(R),ppl=L.filter(r=>!/🐑|🐕|🐾/.test(r.k)).length,an=L.length-ppl,bad=L.filter(r=>r.b>=3).sort((a,b)=>b.b-a.b);
    const what=c=>c===2?'نزل الشارع من غير ممرّ المشاة':c===3?'دخل الماء':c===4?'دخل في السيارة':'دخل في جدار أو شجرة أو عمود';
    const lines=bad.slice(0,8).map(r=>{const s=(r.b/4).toFixed(r.b<8?1:0),still=r.b>=r.n*.9&&r.n>=20;return `${r.k} — ${where(r.ex[0],r.ex[1])}: ${still?'واقف في مكان غلط طوال الفحص':what(r.ex[2])+' ('+s+' ثانية)'}`});
    const now=new Date(),ver=typeof APP_VER!=='undefined'?APP_VER:'',ok=!bad.length;
    const txt=`🔍 فحص المدينة — ${now.toLocaleString('ar-IQ',{weekday:'long',hour:'numeric',minute:'2-digit'})} · نسخة ${ver}\n👥 راقبتُ ${ppl} شخصًا${an?` و${an} حيوانًا`:''} لمدّة ${SEC} ثانية\n`+(ok?'✅ لم يدخل أحد في جدار ولا شارع ولا ماء ولا سيارة':`⚠️ وجدتُ ${bad.length}:\n`+lines.map((l,i)=>{const e=bad[i].ex;return '• '+l+`\n   [${(+e[0]).toFixed(1)},${(+e[1]).toFixed(1)}${e[3]?' → '+e[3]:''}]`}).join('\n'));
    const m=document.createElement('div');m.style.cssText='position:fixed;inset:0;z-index:100001;background:rgba(10,20,40,.45);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl';
    m.innerHTML=`<div style="background:#fffdf6;border-radius:20px;max-width:420px;width:100%;padding:18px 16px;box-shadow:0 6px 0 #d9cfae,0 12px 30px rgba(0,0,0,.3);font:15px/1.7 system-ui;color:#2b2b2b;max-height:85vh;overflow:auto">
      <div style="font-size:42px;text-align:center">${ok?'✅':'⚠️'}</div><h3 style="margin:2px 0 8px;text-align:center;color:${ok?'#1fa463':'#c46a12'}">${ok?'المدينة سليمة':'وجدتُ '+bad.length+' '+(bad.length<3?'مشكلة':'مشاكل')}</h3>
      <div style="text-align:center;color:#666;font-size:13px">👥 ${ppl} شخصًا${an?` · 🐾 ${an} حيوانًا`:''} · ${SEC} ثانية · نسخة ${ver}</div>
      ${ok?'<p style="text-align:center">لم يدخل أحد في جدار ولا شارع (إلا من ممرّ المشاة) ولا ماء ولا سيارة 🤍</p>':`<ul style="padding-right:18px;margin:10px 0">${lines.map(l=>`<li style="margin:4px 0">${l.replace(/</g,'&lt;')}</li>`).join('')}</ul><p style="font-size:13px;color:#666;margin:4px 0">${B2('انسخ التقرير وأرسله لي حتى أصلحه')}</p>`}
      <div style="display:flex;gap:8px;margin-top:12px"><button data-c style="flex:1;border:0;border-radius:14px;padding:11px;font:700 15px system-ui;background:#2f6fd0;color:#fff;box-shadow:0 4px 0 #1d4e9e">📋 انسخ التقرير</button>
      <button data-x style="flex:1;border:0;border-radius:14px;padding:11px;font:700 15px system-ui;background:#eee7d3;color:#333;box-shadow:0 4px 0 #cfc5a8">حسنًا</button></div></div>`;
    document.body.appendChild(m);m.querySelector('[data-x]').onclick=()=>m.remove();
    m.querySelector('[data-c]').onclick=e=>{const b=e.currentTarget;const done=()=>{b.textContent='✓ نُسخ'};try{navigator.clipboard.writeText(txt).then(done,()=>{prompt('انسخ التقرير:',txt)})}catch(er){prompt('انسخ التقرير:',txt)}};
    try{console.log(txt)}catch(e){}}
  const B2=s=>s;go();return true}
window.City3D={open,refresh,oldHouse,goTo,adminVisit,check:selfCheck,heroVisit,shkReload:()=>shkLoad(1),shkGo,shkOK:()=>!!(SHK_D.st&&SHK_D.st.u),occ:()=>occNow(),fest:()=>festNow(),occList:()=>occL(),_sch:()=>[schoolDay(),parkWhy()],
  // (v34.1) واجبات المدينة لسعادة اليوم: [المنجز، الكلّ] للأشجار العطشى والنفايات
  _carB:()=>CARB&&CARB(),
  chores(){const D=day(),t=[...new Set(thirsty())],l=[...new Set(litter())];return {t:[t.filter(k=>D.tr[k]).length,t.length],l:[l.filter(k=>D.lt[k]).length,l.length]}}};
})();
