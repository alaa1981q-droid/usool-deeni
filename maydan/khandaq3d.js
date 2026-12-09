/* khandaq3d.js (app v40.7) — «ميدان الخندق» الجديد: الطفل يمشي ببطله في ميدان مجسّم (المدينة، جبل سَلْع، الحرّة، الخندق، معسكر الأحزاب)،
   يقرأ ٥ لافتات ℹ️ (نجوم معرفة)، ثم يحفر القطعة الناقصة من الخندق (١٠ ضربات)، ثم يذكر الله ويرى الريح تفرّق الأحزاب.
   منقول من التجربة التي وافق عليها الشيخ علاء (maydan-tajriba/khandaq.html، ٢٠٢٦-١٢-٠٩).
   التحكّم بلا دوخة: اضغط الأرض فيمشي البطل، عصا تحكّم بحسب الكاميرا، الكاميرا لا تدور وحدها (فقط ⟲ ⟳ بـ٤٥°)، زر ركض، خريطة صغيرة.
   قواعد الشيخ: لا أحد يموت، التاريخ صحيح، النبيّ ﷺ لا يُرسم أبدًا، وكل الشخصيات تقف على الأرض.
   نصوص اللافتات من كتابة Claude → يراجعها الشيخ.
   الاستعمال: KH3D.open({name,lite,onLearn,onDig,onDua(next),onWin,onExit}) و KH3D.close() */
(function(){
let cur=null;
const CSS=`
#kh3d{position:fixed;inset:0;z-index:15;background:#8fcbea;font-family:"Cairo","Tajawal",system-ui,sans-serif;color:#2b2118;-webkit-user-select:none;user-select:none;touch-action:none;direction:rtl;overflow:hidden}
#kh3d *{box-sizing:border-box;min-width:0}
#kh3d canvas.kc{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#kh3d .kcard{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:66px;right:112px;max-width:520px;background:#fff8ec;border-radius:18px;padding:7px 12px 9px;box-shadow:0 5px 0 #d9b98a,0 10px 22px rgba(0,0,0,.18);font-weight:800;font-size:15px;line-height:1.45}
#kh3d .kcard small{display:block;font-weight:600;font-size:13px;color:#7a5a32}
#kh3d .krow{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}#kh3d .krow span{background:#f1e4cc;border-radius:10px;padding:1px 8px;font-size:12px;font-weight:700}#kh3d .krow span.ok{background:#c9ecc0}
#kh3d .kback{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:10px;width:48px;height:48px;border:0;border-radius:14px;background:#fff8ec;box-shadow:0 4px 0 #d9b98a;font:800 22px "Cairo",system-ui,sans-serif;color:#3a2a10;cursor:pointer}
#kh3d .kside{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:10px;width:96px;display:flex;flex-direction:column;gap:8px}
#kh3d .khouse{background:#fff3c4;border-radius:16px;padding:5px 4px;text-align:center;box-shadow:0 4px 0 #e3c26a;font-weight:800;font-size:12px;line-height:1.3}
#kh3d .khouse b{display:block;font-size:24px;transition:transform .3s}#kh3d .khouse .g{font-size:13px;min-height:17px;word-break:break-all}
#kh3d canvas.kmap{position:static;inset:auto;width:96px;height:96px;border-radius:16px;background:#f3e2bf;box-shadow:0 4px 0 #d3b47e;display:block}
#kh3d .kjoy{position:absolute;right:16px;bottom:calc(20px + env(safe-area-inset-bottom,0px));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.35);border:3px solid rgba(255,255,255,.85);touch-action:none}
#kh3d .kknob{position:absolute;left:38px;top:38px;width:56px;height:56px;border-radius:50%;background:#ffd36b;box-shadow:0 5px 0 #d9a63a;pointer-events:none}
#kh3d .rb{position:absolute;border:0;border-radius:50%;font:800 15px "Cairo",system-ui,sans-serif;color:#3a2a10;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;padding:0}
#kh3d .rb span{font-size:30px}
#kh3d .krun{left:20px;bottom:calc(150px + env(safe-area-inset-bottom,0px));width:74px;height:74px;background:#cfe9ff;box-shadow:0 6px 0 #8fb8dc}
#kh3d .krun.on{background:#9fd0ff}
#kh3d .rot{bottom:calc(236px + env(safe-area-inset-bottom,0px));width:48px;height:48px;background:#fff8ec;box-shadow:0 4px 0 #d9b98a;font-size:24px}#kh3d .krl{left:18px}#kh3d .krr{left:74px}
#kh3d .kact{left:16px;bottom:calc(24px + env(safe-area-inset-bottom,0px));width:112px;height:112px;background:#ffd36b;box-shadow:0 8px 0 #d9a63a,0 12px 20px rgba(0,0,0,.25);display:none;animation:khpulse 1s infinite}
#kh3d .rb:active{box-shadow:0 1px 0 #d9a63a}
#kh3d button:focus-visible{outline:3px solid #2b6cb0;outline-offset:3px}
@keyframes khpulse{50%{transform:scale(1.06)}}
#kh3d .ktip{position:absolute;left:50%;top:calc(130px + env(safe-area-inset-top,0px));transform:translateX(-50%);max-width:calc(100% - 40px);text-align:center;background:rgba(43,33,24,.72);color:#fff;border-radius:12px;padding:4px 12px;font-weight:700;font-size:13px;transition:opacity .6s;pointer-events:none}
#kh3d .kinfo{position:absolute;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translate(-50%,130%);width:min(560px,calc(100% - 20px));background:#fff8ec;border-radius:22px;padding:14px 18px;box-shadow:0 6px 0 #d9b98a,0 14px 30px rgba(0,0,0,.28);transition:transform .35s;z-index:3}
#kh3d .kinfo.on{transform:translate(-50%,0)}
#kh3d .kinfo h3{margin:0;font-size:20px}#kh3d .kinfo p{margin:6px 0 10px;font-size:16px;font-weight:600;line-height:1.7}
#kh3d .kinfo button,#kh3d .kpop button{font:800 17px "Cairo",system-ui,sans-serif;border:0;border-radius:14px;padding:10px 22px;background:#8fd18a;box-shadow:0 5px 0 #5aa356;color:#173b15;cursor:pointer;min-height:48px;width:100%}
#kh3d .kpop{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(30,20,10,.45);z-index:4}
#kh3d .kpop .box{background:#fff8ec;border-radius:22px;padding:20px 22px;max-width:420px;width:calc(100% - 36px);text-align:center;box-shadow:0 7px 0 #d9b98a,0 16px 36px rgba(0,0,0,.3)}
#kh3d .kpop h2{margin:0 0 6px;font-size:24px}#kh3d .kpop p{margin:6px 0;font-size:16px;font-weight:600;line-height:1.65}
#kh3d .ktoast{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-weight:800;font-size:22px;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.6);pointer-events:none;opacity:0;transition:opacity .25s;white-space:nowrap}
#kh3d .kedge{position:absolute;left:0;top:0;width:74px;height:74px;margin:-37px 0 0 -37px;border-radius:50%;background:#ffc928;box-shadow:0 0 0 5px #fff,0 6px 14px rgba(0,0,0,.35);display:none;align-items:center;justify-content:center;pointer-events:none;z-index:2}
#kh3d .kedge i{display:block;width:0;height:0;border-left:18px solid transparent;border-right:18px solid transparent;border-bottom:30px solid #5a3a10;margin-top:-6px}
@media(max-width:600px){#kh3d .krow{display:none}#kh3d .kcard{font-size:14px}}
@media(prefers-reduced-motion:reduce){#kh3d .kact{animation:none}#kh3d .kinfo{transition:none}}`;

function close(){if(!cur)return;const c=cur;cur=null;c.stop()}

function open(opt){
 close();opt=opt||{};const T=window.THREE;if(!T)return false;
 if(!document.getElementById('kh3dCss')){const st=document.createElement('style');st.id='kh3dCss';st.textContent=CSS;document.head.appendChild(st)}
 const nm=opt.name||'بطل',lite=!!opt.lite;
 const root=document.createElement('div');root.id='kh3d';
 root.innerHTML=`<canvas class="kc"></canvas>
<button class="kback" data-k="back" aria-label="رجوع">→</button>
<div class="kcard"><div data-k="mt">🗺️ تعرّف على ميدان الخندق</div><small data-k="ms">امشِ إلى اللافتات ℹ️ واقرأ عن كل مكان</small><div class="krow" data-k="chips"></div></div>
<div class="kside"><div class="khouse">بيتي بالجنة<b data-k="hb">🏠</b><div class="g" data-k="hg"></div></div><canvas class="kmap" data-k="map" width="192" height="192"></canvas></div>
<div class="kjoy" data-k="joy"><div class="kknob" data-k="knob"></div></div>
<button class="rb krun" data-k="run"><span>🏃</span>ركض</button>
<button class="rb kact" data-k="act"><span>⛏️</span>احفر!</button>
<div class="ktip" data-k="tip">👆 اضغط على الأرض، والبطل يمشي لهناك وحده</div>
<button class="rb rot krl" data-k="rl" aria-label="لفّ الكاميرا يسار">⟲</button><button class="rb rot krr" data-k="rr" aria-label="لفّ الكاميرا يمين">⟳</button>
<div class="ktoast" data-k="toast"></div><div class="kedge" data-k="edge"><i data-k="edgeI"></i></div>
<div class="kinfo" data-k="info"><h3 data-k="ih"></h3><p data-k="ip"></p><button data-k="ib">فهمت ✓</button></div>
<div class="kpop" data-k="pop"><div class="box"><h2>⛏️ ميدان الخندق</h2><p>يلا يا ${String(nm).replace(/[&<>"']/g,'')}! جاءت قبائل كثيرة تريد المدينة المنوّرة، فأشار سلمان الفارسي أن يحفروا خندقًا، واشتغل المسلمون كلّهم بأيديهم.</p><p style="color:#3c7a37">امشِ في الميدان، واقرأ اللافتات ℹ️، وساعد إخوانك في الحفر ⛏️</p><button data-k="go">يلا نبدأ 💪</button></div></div>`;
 document.body.appendChild(root);
 const $=k=>root.querySelector('[data-k="'+k+'"]'),cv=root.querySelector('canvas.kc');
 let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:!lite})}catch(e){root.remove();return false}
 R.setPixelRatio(lite?1:Math.min(devicePixelRatio||1,2));
 R.shadowMap.enabled=!lite;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene();
 {const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#5fa8dc');gr.addColorStop(.55,'#a9dcf2');gr.addColorStop(1,'#f4e3c0');g.fillStyle=gr;g.fillRect(0,0,4,256);S.background=new T.CanvasTexture(c)}
 S.fog=new T.Fog(0xc9e2ea,110,300);
 const cam=new T.PerspectiveCamera(58,1,.1,600);
 S.add(new T.HemisphereLight(0xfff1d6,0x8a6a40,.6));
 const sun=new T.DirectionalLight(0xfff0d8,.75);sun.castShadow=!lite;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;Object.assign(sun.shadow.camera,{left:-50,right:50,top:50,bottom:-50,far:220});S.add(sun);S.add(sun.target);
 const MAT={};const M=c=>c&&c.isMaterial?c:(MAT[c]||(MAT[c]=new T.MeshLambertMaterial({color:c})));
 const mesh=(g,c,x=0,y=0,z=0,sh=true)=>{const m=new T.Mesh(g,M(c));m.position.set(x,y,z);m.castShadow=sh&&!lite;m.receiveShadow=!lite;return m};
 const flat=c=>new T.MeshLambertMaterial({color:c,flatShading:true});

 // ---- خريطة الميدان (الشمال = ‎-z) ----
 const TZ=-20,GAP=[18,30],SAL={x:-40,z:20};
 const hgt=(x,z)=>{let y=Math.sin(x*.05)*.35+Math.cos(z*.045)*.35;y*=Math.max(0,Math.min(1,(Math.abs(z-TZ)-6)/8)); // أرض مستوية عند الخندق
  const d=Math.max(0,Math.hypot(x,z*1.2)-120);y+=d*d*.003;return y};
 {const g=new T.PlaneGeometry(420,420,110,110);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[];const a=new T.Color(0xe0b878),b=new T.Color(0xcfa265),lv=new T.Color(0x4a423c),c=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,hgt(x,z));const n=(Math.sin(x*.3)*Math.cos(z*.27)+1)/2;c.copy(a).lerp(b,n*.7);const lava=Math.max(0,(Math.abs(x)-66)/10);if(lava>0&&z>-40)c.lerp(lv,Math.min(1,lava));col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}));m.receiveShadow=!lite;S.add(m)}
 function hill(x,z,r,h,c,top=.15,seg=10){const g=new T.CylinderGeometry(r*top,r,h,seg,3);const a=g.attributes.position;for(let i=0;i<a.count;i++){if(a.getY(i)<h/2-.1){const k=1+Math.sin(i*1.7+x)*.1;a.setX(i,a.getX(i)*k);a.setZ(i,a.getZ(i)*k)}}g.computeVertexNormals();const m=new T.Mesh(g,flat(c));m.position.set(x,h/2-.4,z);m.castShadow=m.receiveShadow=!lite;S.add(m);return m}
 // جبل سَلْع خلف معسكر المسلمين
 hill(SAL.x,SAL.z,17,15,0xb07445,.25);hill(SAL.x+9,SAL.z+6,10,9,0xbd8250,.3);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;hill(Math.cos(a)*175,Math.sin(a)*175,26,26+(i%3)*9,[0xb87648,0xa8673f,0xc08050][i%3],.12,8)}
 // الحرّة: صخور سود على الجانبين
 for(let i=0;i<(lite?60:120);i++){const s=i%2?1:-1,x=s*(72+Math.abs(Math.sin(i*3.1))*40),z=-35+((i*37)%90);const r=mesh(new T.DodecahedronGeometry(.7+Math.abs(Math.sin(i*1.3))*1.6,0),[0x3b3633,0x4a423c,0x2e2a28][i%3],x,hgt(x,z)+.4,z);r.rotation.set(i,i*2,i);S.add(r)}
 // بيوت المدينة ونخيلها (الجنوب)
 for(let i=0;i<26;i++){const x=-34+(i%9)*8.5+Math.sin(i)*1.5,z=48+Math.floor(i/9)*9+Math.cos(i*2)*1.5,h=3+(i%3)*1.4;const g=new T.Group();
  g.add(mesh(new T.BoxGeometry(6,h,6),[0xf1dfbf,0xe8d0a6,0xf4e6cc][i%3],0,h/2-.3,0));g.add(mesh(new T.BoxGeometry(6.3,.35,6.3),0xcdb28a,0,h-.13,0));
  g.add(mesh(new T.BoxGeometry(1.2,2,.1),0x7a4e2a,0,1,3.01,false));g.add(mesh(new T.BoxGeometry(.8,.8,.1),0x5a3a22,1.8,h-1.4,3.01,false));g.position.set(x,hgt(x,z),z);S.add(g)}
 function palm(x,z,s=1){const g=new T.Group();const tr=mesh(new T.CylinderGeometry(.18*s,.3*s,5.5*s,6),0x8a5a2b,0,2.7*s,0);tr.rotation.z=.07;g.add(tr);
  for(let k=0;k<8;k++){const w=new T.Group();const l=mesh(new T.ConeGeometry(.45*s,3.4*s,4),k%2?0x4f9a3a:0x5aa844,1.5*s,5.4*s,0);l.rotation.z=Math.PI/2.4;w.add(l);w.rotation.y=k*Math.PI/4;g.add(w)}
  g.position.set(x,hgt(x,z),z);S.add(g);return g}
 const palms=[];for(let i=0;i<(lite?20:34);i++){const a=i*2.4,x=Math.cos(a)*(40+i%5*6)+(i%2?20:-10),z=36+Math.abs(Math.sin(a))*30;palms.push(palm(x,z,.9+(i%3)*.15))}
 for(let i=0;i<8;i++)palms.push(palm(40+i*3,10+(i%3)*4,.9));

 // ---- الخندق ----
 const bank=0xb98a55,pit=0x4a3220;
 function trench(x0,x1){const w=x1-x0,cx=(x0+x1)/2;
  [mesh(new T.BoxGeometry(w,.08,4.2),pit,cx,.04,TZ,false),mesh(new T.BoxGeometry(w,.9,1.3),bank,cx,.45,TZ-2.9),mesh(new T.BoxGeometry(w,.5,1),bank,cx,.25,TZ+2.7)].forEach(m=>S.add(m))}
 trench(-66,GAP[0]);trench(GAP[1],66);
 // القطعة الناقصة: إطار متقطّع
 const gapMat=new T.MeshLambertMaterial({color:0xe9c98f});
 const gapM=mesh(new T.BoxGeometry(GAP[1]-GAP[0],.08,4.2),gapMat,(GAP[0]+GAP[1])/2,.05,TZ,false);S.add(gapM);
 const gapL=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(GAP[1]-GAP[0],.1,4.2)),new T.LineDashedMaterial({color:0xb06a1c,dashSize:.6,gapSize:.35}));gapL.computeLineDistances();gapL.position.set((GAP[0]+GAP[1])/2,.1,TZ);S.add(gapL);
 const gapBank=mesh(new T.ConeGeometry(2.4,2,8),bank,(GAP[0]+GAP[1])/2,0,TZ-3.4);gapBank.scale.set(.01,.01,.01);S.add(gapBank);

 // ---- الناس: وجوه حقيقية ولباس حرب (لا دشداشة)، وكلهم واقفون على الأرض ----
 function person(robe=0xf4f1ea,head=0xf2f0e8,band=0x6b4a2b,o={}){
  const g=new T.Group(),skin=o.skin||[0xd9a77a,0xc8956a,0xe0b48a][Math.floor(Math.random()*3)],iron=o.iron||0x8e959c,dark=0x2a1a10;
  const legs=[-.2,.2].map(x=>{const L=new T.Group();L.position.set(x,.75,0);L.add(mesh(new T.CylinderGeometry(.15,.13,.5,8),o.pants||0xd8ccb4,0,-.22,0));L.add(mesh(new T.CylinderGeometry(.15,.15,.3,8),0x5a3a22,0,-.56,0));L.add(mesh(new T.BoxGeometry(.26,.12,.42),0x4a2e18,0,-.69,.08));g.add(L);return L});
  g.add(mesh(new T.CylinderGeometry(.47,.6,.72,14),robe,0,.98,0));
  g.add(mesh(new T.CylinderGeometry(.45,.5,.78,14),iron,0,1.6,0));
  for(let k=0;k<3;k++){const r=mesh(new T.TorusGeometry(.47+k*.01,.025,4,18),0x6f767d,0,1.38+k*.22,0,false);r.rotation.x=Math.PI/2;g.add(r)}
  {const r=mesh(new T.TorusGeometry(.5,.06,6,18),o.belt||0x7a4e2a,0,1.24,0);r.rotation.x=Math.PI/2;g.add(r)}g.add(mesh(new T.BoxGeometry(.16,.14,.06),0xc9a227,0,1.24,.52,false));
  [-.48,.48].forEach(x=>g.add(mesh(new T.SphereGeometry(.21,10,8),iron,x,1.93,0)));
  g.add(mesh(new T.CylinderGeometry(.16,.18,.2,8),skin,0,2.02,0));
  g.add(mesh(new T.SphereGeometry(.4,18,16),skin,0,2.38,0));
  // الوجه
  [-.14,.14].forEach(x=>{g.add(mesh(new T.SphereGeometry(.085,10,8),0xffffff,x,2.42,.32,false));g.add(mesh(new T.SphereGeometry(.048,8,6),dark,x,2.42,.395,false));
   const b=mesh(new T.BoxGeometry(.17,.035,.04),dark,x,2.545,.36,false);b.rotation.z=x>0?-.15:.15;g.add(b)});
  g.add(mesh(new T.SphereGeometry(.065,8,6),new T.Color(skin).multiplyScalar(.9).getHex(),0,2.33,.4,false));
  if(o.beard)g.add(mesh(new T.SphereGeometry(.31,12,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),0x2e2015,0,2.27,.1,false));
  const mo=mesh(new T.TorusGeometry(.075,.02,6,10,Math.PI),0x8a3a2a,0,o.beard?2.25:2.24,.375,false);mo.rotation.z=Math.PI;g.add(mo);
  // خوذة ملفوفة بعمامة، ووقاية الرقبة
  g.add(mesh(new T.SphereGeometry(.44,16,10,0,Math.PI*2,0,Math.PI*.47),iron,0,2.44,0));g.add(mesh(new T.ConeGeometry(.07,.28,8),iron,0,2.95,0));
  {const r=mesh(new T.TorusGeometry(.42,.1,8,20),head,0,2.55,0);r.rotation.x=Math.PI/2;g.add(r)}
  const bd=mesh(new T.TorusGeometry(.445,.035,6,20),band,0,2.64,0);bd.rotation.x=Math.PI/2;g.add(bd);
  const av=new T.Mesh(new T.CylinderGeometry(.43,.5,.42,14,1,true,Math.PI*.55,Math.PI*.9),new T.MeshLambertMaterial({color:0x7a8188,side:T.DoubleSide}));av.position.y=2.22;g.add(av);
  const arms=[-.62,.62].map(x=>{const A=new T.Group();A.position.set(x,1.9,0);A.add(mesh(new T.CylinderGeometry(.13,.12,.45,8),robe,0,-.22,0));A.add(mesh(new T.CylinderGeometry(.12,.11,.36,8),iron,0,-.6,0));A.add(mesh(new T.SphereGeometry(.12,8,8),skin,0,-.84,0));g.add(A);return A});
  // على الظهر: ترس مدوّر (المسلمون) أو عباءة (الأحزاب)، وسيف في غمده
  if(o.cloak){g.add(mesh(new T.BoxGeometry(.95,1.45,.06),o.cloak,0,1.35,-.5))}
  else if(!o.noShield){const sh=new T.Group();sh.add(mesh(new T.CylinderGeometry(.52,.52,.08,20),0x7a4e2a,0,0,0));const rim=mesh(new T.TorusGeometry(.52,.04,6,20),iron,0,0,0);rim.rotation.x=Math.PI/2;sh.add(rim);sh.add(mesh(new T.SphereGeometry(.12,8,6),iron,0,.05,0));sh.rotation.x=Math.PI/2;sh.position.set(0,1.55,-.56);g.add(sh)}
  const sw=mesh(new T.BoxGeometry(.09,.85,.14),0x3a2416,.52,1.02,.12);sw.rotation.z=.28;g.add(sw);g.add(mesh(new T.CylinderGeometry(.035,.035,.22,6),0xc9a227,.42,1.5,.12));
  if(o.kid)g.scale.setScalar(.9);
  g.userData={legs,arms,ph:Math.random()*6};return g}
 function tool(){const g=new T.Group();g.add(mesh(new T.CylinderGeometry(.05,.05,1.6,6),0x6b3f1d,0,-.1,0));g.add(mesh(new T.BoxGeometry(.55,.13,.13),0x8f9aa3,0,.65,0));g.position.set(0,-.85,.1);return g}
 const place=(o,x,z,ry=0)=>{o.position.set(x,hgt(x,z),z);o.rotation.y=ry;S.add(o);return o};
 // معسكر المسلمين (خيام عند سفح سَلْع)
 for(let i=0;i<7;i++){const x=-12+i*5.5,z=4+(i%2)*4;const t=place(new T.Group(),x,z,Math.PI/4);t.add(mesh(new T.ConeGeometry(2.4,2.8,4),[0xf6e7c8,0xe9d2a6][i%2],0,1.4,0))}
 const flagM=place(new T.Group(),2,1);flagM.add(mesh(new T.CylinderGeometry(.06,.06,5,6),0x5b3a1e,0,2.5,0));const fl=new T.Mesh(new T.PlaneGeometry(1.6,1),new T.MeshLambertMaterial({color:0x2f8f4e,side:T.DoubleSide}));fl.position.set(.8,4.4,0);flagM.add(fl);
 const guards=[];for(let i=0;i<10;i++){const x=-60+i*13;if(x>GAP[0]-3&&x<GAP[1]+3)continue;guards.push(place(person([0xf4f1ea,0xe4d6bd,0xd8e6ee][i%3],0xf2f0e8,0x6b4a2b,{beard:i%2}),x,TZ+4.5,Math.PI))}
 const diggers=[];[GAP[0]-1.5,GAP[1]+1.5].forEach(x=>{const p=place(person(0xe4d6bd,0xf2f0e8,0x6b4a2b,{beard:1}),x,TZ+3,Math.PI);p.userData.arms[1].add(tool());diggers.push(p)});
 // معسكر الأحزاب (شمالًا، وراء الخندق)
 const enemy=[],etents=[],fires=[];
 for(let i=0;i<14;i++){const x=-55+i*8.5,z=-52-(i%3)*7;const t=place(new T.Group(),x,z,i);t.add(mesh(new T.ConeGeometry(2.6,3,6),[0x8c3b3b,0x6e3a5a,0x9a6a3a][i%3],0,1.5,0));etents.push(t)}
 for(let i=0;i<6;i++){const f=place(new T.Group(),-40+i*16,-44);f.add(mesh(new T.ConeGeometry(.6,1.2,6),0xff8a2a,0,.6,0,false));fires.push(f)}
 for(let i=0;i<(lite?14:26);i++){const x=-50+(i%13)*8+Math.sin(i)*2,z=-36-Math.floor(i/13)*5;enemy.push(place(person([0x8c3b3b,0x7a2f40,0x5e3a5a][i%3],0x2a2222,0x111111,{beard:1,belt:0x2a2a2a,cloak:[0x9a2f2f,0x5e2a4a,0x7a3a1a][i%3],iron:0x5f6469,pants:0x4a3a3a}),x,z,0))}
 function horse(c=0x6b4426,mane=0x2a1a10){const g=new T.Group();
  const body=mesh(new T.CylinderGeometry(.55,.55,1.9,14),c,0,1.6,0);body.rotation.x=Math.PI/2;g.add(body);
  g.add(mesh(new T.SphereGeometry(.57,14,10),c,0,1.62,.95));g.add(mesh(new T.SphereGeometry(.58,14,10),c,0,1.62,-.95));
  const nk=mesh(new T.CylinderGeometry(.27,.4,1.15,10),c,0,2.25,1.3);nk.rotation.x=.65;g.add(nk);
  const hd=new T.Group();hd.position.set(0,2.75,1.72);hd.rotation.x=.9;g.add(hd);
  hd.add(mesh(new T.BoxGeometry(.38,.38,.6),c,0,0,.05));hd.add(mesh(new T.BoxGeometry(.32,.3,.36),new T.Color(c).multiplyScalar(.75).getHex(),0,-.03,.45));
  [-.12,.12].forEach(x=>{hd.add(mesh(new T.ConeGeometry(.07,.22,6),c,x,.32,-.15));hd.add(mesh(new T.SphereGeometry(.05,6,6),0x111111,x*1.7,.08,.1,false))});
  for(let k=0;k<5;k++){const m=mesh(new T.BoxGeometry(.1,.22,.26),mane,0,1.95+k*.17,.88+k*.16);m.rotation.x=.65;g.add(m)}
  const tl=mesh(new T.ConeGeometry(.17,1.1,8),mane,0,1.25,-1.55);tl.rotation.x=-.35;g.add(tl);
  g.add(mesh(new T.BoxGeometry(1.2,.08,1),0x9a2f2f,0,2.18,-.05));g.add(mesh(new T.BoxGeometry(.7,.18,.7),0x5a3a22,0,2.28,-.05));
  const legs=[[-.32,.8],[.32,.8],[-.32,-.85],[.32,-.85]].map(([x,z])=>{const L=new T.Group();L.position.set(x,1.3,z);L.add(mesh(new T.CylinderGeometry(.13,.1,.7,8),c,0,-.35,0));L.add(mesh(new T.CylinderGeometry(.09,.08,.55,8),c,0,-.95,0));L.add(mesh(new T.CylinderGeometry(.11,.12,.14,8),0x222222,0,-1.24,0));g.add(L);return L});
  g.userData={legs:[legs[0],legs[3]],legs4:legs,arms:[]};return g}
 function rider(h,robe,head,band,o){const r=person(robe,head,band,o);r.position.set(0,1.55,-.1);r.userData.legs.forEach((L,i)=>{L.rotation.x=-1.1;L.rotation.z=i?-.45:.45});h.add(r);return h}
 for(let i=0;i<5;i++)enemy.push(place(rider(horse([0x6b4426,0x2e2420,0xcfc6b8,0x8a5a30,0x4a3020][i]),0x7a2f40,0x2a2222,0x111111,{beard:1,cloak:0x9a2f2f,iron:0x5f6469}),-30+i*14,TZ-8,i%2?.4:-.4));

 // ---- لوحات الأسماء الكبيرة (تختفي إذا اقتربت الكاميرا) ----
 const boards=[];
 function board(txt,col,x,y,z,w){const c=document.createElement('canvas');c.width=640;c.height=150;const g=c.getContext('2d');
  g.fillStyle='rgba(255,248,236,.96)';const r=52;g.beginPath();g.moveTo(r,10);g.arcTo(630,10,630,140,r);g.arcTo(630,140,10,140,r);g.arcTo(10,140,10,10,r);g.arcTo(10,10,630,10,r);g.fill();
  g.lineWidth=8;g.strokeStyle=col;g.stroke();g.fillStyle=col;g.font='800 76px Cairo,Tajawal,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';try{g.direction='rtl'}catch(e){}g.fillText(txt,320,80);
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(w,w*150/640,1);s.position.set(x,y,z);s.renderOrder=9;S.add(s);boards.push(s);return s}

 // ---- لافتات المعرفة ℹ️ (نصوص Claude، يراجعها الشيخ) ----
 const INFO=[
  {k:'kh',n:'الخندق',x:-12,z:TZ+6,t:'حفرة طويلة وعريضة، ما تقدر الخيل تقفز فوقها. حفرها المسلمون بأيديهم بعد ما اقترحها سلمان الفارسي، والرسول ﷺ أخذ برأيه. وهذه هي الشورى.'},
  {k:'sl',n:'جبل سَلْع',x:-24,z:10,t:'جبل قرب المدينة. جعله المسلمون خلف ظهورهم حتى يحميهم من الخلف، ونصبوا خيامهم عند سفحه.'},
  {k:'mu',n:'معسكر المسلمين',x:10,z:12,t:'كان المسلمون قرابة ثلاثة آلاف. يحرسون الخندق ليلًا ونهارًا، في برد شديد وجوع، وهم صابرون.'},
  {k:'hr',n:'الحرّة',x:58,z:2,t:'أرض صخورها سود وصعبة المشي، تحمي جوانب المدينة. لذلك حفروا الخندق من الجهة المفتوحة فقط.'},
  {k:'ah',n:'معسكر الأحزاب',x:-40,z:TZ+6,t:'اجتمعت قبائل كثيرة، منها قريش وغطفان، قرابة عشرة آلاف، لذلك سُمّيت «غزوة الأحزاب». وقفوا عند الخندق متحيّرين، لأنهم ما شافوا مثله من قبل.'}
 ];
 const icTex=(()=>{const ic=document.createElement('canvas');ic.width=ic.height=128;const q=ic.getContext('2d');q.fillStyle='#2b6cb0';q.beginPath();q.arc(64,64,58,0,7);q.fill();q.fillStyle='#fff';q.font='800 86px Cairo,system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('i',64,70);return new T.CanvasTexture(ic)})();
 INFO.forEach(s=>{const g=place(new T.Group(),s.x,s.z);g.add(mesh(new T.CylinderGeometry(.1,.1,2.2,6),0x6b3f1d,0,1.1,0));g.add(mesh(new T.BoxGeometry(1.6,1,.15),0xfff3c4,0,2.3,0));
  const sp=new T.Sprite(new T.SpriteMaterial({map:icTex,depthTest:false}));sp.scale.set(1.3,1.3,1);sp.position.y=3.6;sp.renderOrder=8;g.add(sp);
  const rg=new T.Mesh(new T.RingGeometry(1.7,2.2,36),new T.MeshBasicMaterial({color:0x5aa0e0,transparent:true,opacity:.7,side:T.DoubleSide}));rg.rotation.x=-Math.PI/2;rg.position.y=.12;g.add(rg);
  s.g=g;s.sp=sp;s.rg=rg;s.done=false});

 // ---- البطل ----
 const hero=person(0xf4f1ea,0xffffff,0x2f8f4e,{kid:1});hero.userData.arms[1].add(tool());S.add(hero);
 const target=new T.Mesh(new T.RingGeometry(1.8,2.3,36),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.8,side:T.DoubleSide}));target.rotation.x=-Math.PI/2;S.add(target);
 // (v40.9) الشيخ: «المؤشّر مو واضح» → سهم كبير على الأرض أمام البطل، وسهم ذهبي كبير ينطّ فوق الهدف، وسهم على حافة الشاشة إذا الهدف خارجها
 const GOLD=new T.MeshBasicMaterial({color:0xffc928,depthTest:false,side:T.DoubleSide}),EDGE=new T.MeshBasicMaterial({color:0x5a3a10,depthTest:false,side:T.DoubleSide});
 const arrow=new T.Group();{const sh=new T.Shape();sh.moveTo(0,2.6);sh.lineTo(1.4,.8);sh.lineTo(.55,.8);sh.lineTo(.55,-1.4);sh.lineTo(-.55,-1.4);sh.lineTo(-.55,.8);sh.lineTo(-1.4,.8);sh.closePath();
  const g=new T.ShapeGeometry(sh),a=new T.Mesh(g,GOLD),b=new T.Mesh(g,EDGE);a.rotation.x=b.rotation.x=Math.PI/2;b.scale.set(1.22,1.22,1);b.position.y=-.02;a.renderOrder=12;b.renderOrder=11;arrow.add(b,a)}S.add(arrow);
 const beacon=new T.Group();{const c=new T.Mesh(new T.ConeGeometry(1,2.2,20),GOLD),o=new T.Mesh(new T.ConeGeometry(1.3,2.8,20),EDGE);c.rotation.x=o.rotation.x=Math.PI;o.position.y=.1;c.renderOrder=12;o.renderOrder=11;beacon.add(o,c)}S.add(beacon);
 const pv=new T.Vector3();
 const bits=[],bitG=new T.BoxGeometry(.2,.2,.2);function dirt(x,z,c=0x8a5a2b,n=8){for(let i=0;i<n;i++){const b=mesh(bitG,c,x,.4,z,false);b.userData.v=new T.Vector3((Math.random()-.5)*4,3+Math.random()*3,-1-Math.random()*2.5);S.add(b);bits.push(b)}}
 const clouds=[];{const cm=new T.MeshLambertMaterial({color:0xffffff});for(let i=0;i<9;i++){const g=new T.Group();for(let k=0;k<4;k++){const m=new T.Mesh(new T.SphereGeometry(3+k%2*1.5,10,8),cm);m.position.set(k*3.2,Math.sin(k)*1,0);g.add(m)}g.position.set(-150+i*36,45+(i%3)*8,-90+(i*53)%150);S.add(g);clouds.push(g)}}

 // ---- حالة اللعب ----
 const house=[];let learned=0,dug=0,phase='intro',wind=0,windDone=0,popOn=true,dead=false,raf=0;const DIG_N=10;
 function chips(){$('chips').innerHTML=INFO.map(s=>`<span class="${s.done?'ok':''}">${s.done?'✓ ':''}${s.n}</span>`).join('')}
 function mission(){if(phase=='learn'){$('mt').textContent='🗺️ تعرّف على ميدان الخندق ('+learned.toLocaleString('ar-EG')+' من ٥)';$('ms').textContent='امشِ إلى اللافتات الزرقاء ℹ️ واقرأ عن كل مكان';chips()}
  else if(phase=='dig'){$('mt').textContent='⛏️ ساعد إخوانك: احفر القطعة الناقصة';$('ms').textContent='اتبع السهم الأصفر، واضغط «احفر!» ('+dug.toLocaleString('ar-EG')+' من ١٠)';$('chips').innerHTML=''}
  else if(phase=='wind'||phase=='dua'){$('mt').textContent='🌬️ انظر ماذا حدث…';$('ms').textContent='';$('chips').innerHTML=''}}
 function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,1300)}
 function grow(g,msg){house.push(g);$('hg').textContent=house.join('');const hb=$('hb');hb.textContent=house.length>=4?'🏡':'🏠';hb.style.transform='scale(1.5)';setTimeout(()=>hb.style.transform='',300);toast(msg)}
 let openS=null;
 function showInfo(s){openS=s;$('ih').textContent='ℹ️ '+s.n;$('ip').textContent=s.t;$('info').classList.add('on')}
 const call=(f,...a)=>{try{if(f)f(...a)}catch(e){console.error(e)}};
 $('ib').onclick=()=>{const s=openS;if(!s)return;$('info').classList.remove('on');openS=null;
  if(s.wind){wind=.001;return}
  if(!s.done){s.done=true;learned++;s.sp.material=s.sp.material.clone();s.sp.material.color.set(0x7cc46f);s.rg.material.color.set(0x7cc46f);grow('⭐','+ نجمة معرفة ⭐');
   if(learned==INFO.length){phase='dig';call(opt.onLearn);setTimeout(()=>{if(!dead)toast('هسه ساعد في الحفر ⛏️')},1400)}mission()}};
 let near=false,swing=0;
 function action(){if(phase!='dig'||!near||dead)return;dug++;swing=1;const k=dug/DIG_N;gapMat.color.set(0xe9c98f).lerp(new T.Color(pit),k);gapBank.scale.setScalar(.15+.85*k);gapBank.position.y=k*.9;dirt(GAP[0]+2+Math.random()*(GAP[1]-GAP[0]-4),TZ);mission();
  if(dug>=DIG_N){gapL.visible=false;phase='dua';mission();grow('🌴','+ نخلة في بيتك 🌴');call(opt.onDig);setTimeout(dua,1400)}}
 function dua(){if(dead)return;$('act').style.display='none';const next=()=>{if(!dead)startWind()};if(opt.onDua)call(opt.onDua,next);else next()}
 function startWind(){phase='wind';mission();$('joy').style.display=$('run').style.display='none';
  showInfo({n:'الريح',wind:1,t:'صبر المسلمون أيامًا طويلة يحرسون الخندق، في البرد والجوع، ويدعون اللَّه. ثم أرسل اللَّه ريحًا شديدة باردة، قلعت خيام الأحزاب وأطفأت نيرانهم، فرجعوا خائبين بلا قتال، ونصر اللَّه المؤمنين.'});
  $('ib').textContent='شوف الريح 🌬️'}
 function win(){if(dead)return;grow('🌸','+ وردة الصبر 🌸');popOn=true;const P=$('pop');
  P.innerHTML=`<div class="box"><h2>أحسنت يا ${String(nm).replace(/[&<>"']/g,'')}! 🌟</h2><p>تعرّفت على ميدان الخندق، وحفرت مع إخوانك، وشفت كيف نصر اللَّه المؤمنين بالريح.</p><p style="color:#3c7a37">نجمة الشورى ⭐ نجمة التعاون ⭐ نجمة الصبر ⭐<br>بيتك بالجنة: ${house.join('')}</p><button data-k="fin">📖 أكمل الدرس</button></div>`;P.style.display='flex';
  $('fin').onclick=()=>{P.style.display='none';call(opt.onWin)}}
 $('go').onclick=()=>{$('pop').style.display='none';popOn=false;phase='learn';mission();call(opt.onStart);setTimeout(()=>{if(!dead)$('tip').style.opacity=0},6000)};
 $('back').onclick=()=>{call(opt.onExit)};

 // ---- التحكّم: عصا بحسب الكاميرا، اضغط الأرض لتمشي، ركض، ⟲ ⟳ ----
 const K={};const kd=e=>{if(dead)return;K[e.key]=1;if(e.key==' '&&!e.repeat)action();if(e.key.startsWith('Arrow')||e.key==' ')e.preventDefault()},ku=e=>{K[e.key]=0};
 addEventListener('keydown',kd);addEventListener('keyup',ku);
 const joy=$('joy'),knob=$('knob');let jx=0,jy=0,jid=null;
 function jmove(e){const r=joy.getBoundingClientRect();let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const m=r.width/2-12,d=Math.hypot(dx,dy);if(d>m){dx*=m/d;dy*=m/d}jx=dx/m;jy=dy/m;knob.style.transform=`translate(${dx}px,${dy}px)`}
 joy.addEventListener('pointerdown',e=>{jid=e.pointerId;try{joy.setPointerCapture(jid)}catch(x){}jmove(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
 const jend=()=>{jid=null;jx=jy=0;knob.style.transform=''};joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
 let cy=Math.PI,cyT=Math.PI,pitch=.5,walkTo=null,downAt=null;
 const ray=new T.Raycaster(),gnd=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3();
 const dot=new T.Mesh(new T.RingGeometry(.4,.7,24),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,side:T.DoubleSide}));dot.rotation.x=-Math.PI/2;dot.visible=false;S.add(dot);
 cv.addEventListener('pointerdown',e=>{downAt={x:e.clientX,y:e.clientY,t:performance.now()}});
 cv.addEventListener('pointerup',e=>{if(!downAt)return;const m=Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y),d=performance.now()-downAt.t;downAt=null;if(m>14||d>600)return;
  const r=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height)*2+1},cam);
  if(ray.ray.intersectPlane(gnd,hit)){walkTo=hit.clone();walkTo.z=Math.max(TZ+3.7,walkTo.z);dot.position.set(walkTo.x,hgt(walkTo.x,walkTo.z)+.1,walkTo.z);dot.visible=true}});
 $('rl').onclick=()=>{cyT+=Math.PI/4};$('rr').onclick=()=>{cyT-=Math.PI/4};
 let running=false;$('run').onclick=()=>{running=!running;$('run').classList.toggle('on',running)};
 $('act').addEventListener('pointerdown',e=>{e.preventDefault();action()});

 // ---- الخريطة الصغيرة ----
 const mc=$('map').getContext('2d');const MS=192/260;const mp=(x,z)=>[96+x*MS,96+z*MS];let hy=Math.PI;
 function drawMap(){const g=mc;g.clearRect(0,0,192,192);g.fillStyle='#f3e2bf';g.fillRect(0,0,192,192);
  g.fillStyle='#4a423c';g.fillRect(...mp(70,-40),40,90);g.fillRect(...mp(-110,-40),30,90);
  g.fillStyle='#b07445';g.beginPath();g.arc(...mp(SAL.x,SAL.z),12,0,7);g.fill();
  g.fillStyle='#e8d0a6';g.fillRect(...mp(-36,44),60,22);
  g.fillStyle='#8c3b3b';g.fillRect(...mp(-58,-70),88,18);
  g.strokeStyle='#4a3220';g.lineWidth=5;g.beginPath();g.moveTo(...mp(-66,TZ));g.lineTo(...mp(GAP[0],TZ));g.moveTo(...mp(GAP[1],TZ));g.lineTo(...mp(66,TZ));g.stroke();
  if(dug<DIG_N){g.setLineDash([4,3]);g.strokeStyle='#d07a20';g.beginPath();g.moveTo(...mp(GAP[0],TZ));g.lineTo(...mp(GAP[1],TZ));g.stroke();g.setLineDash([])}
  else{g.beginPath();g.moveTo(...mp(GAP[0],TZ));g.lineTo(...mp(GAP[1],TZ));g.stroke()}
  INFO.forEach(s=>{g.fillStyle=s.done?'#5aa356':'#2b6cb0';g.beginPath();g.arc(...mp(s.x,s.z),5,0,7);g.fill()});
  const [hx,hz]=mp(hero.position.x,hero.position.z);g.save();g.translate(hx,hz);g.rotate(-hy+Math.PI);g.fillStyle='#ffc928';g.strokeStyle='#5a3a10';g.lineWidth=2;g.beginPath();g.moveTo(0,-9);g.lineTo(7,7);g.lineTo(-7,7);g.closePath();g.fill();g.stroke();g.restore()}

 // ---- كل إطار ----
 let t=0;hero.position.set(0,0,14);
 const camPos=new T.Vector3(),look=new T.Vector3(),fw=new T.Vector3();
 function size(){const w=root.clientWidth||innerWidth,h=root.clientHeight||innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?70:58;cam.updateProjectionMatrix()}
 addEventListener('resize',size);size();
 cam.position.set(0,12,34);fw.set(0,1.4,9);
 let mapT=0;
 function tick(dt){t+=dt;
  let ix=jx+((K.ArrowLeft||K.a)?-1:0)+((K.ArrowRight||K.d)?1:0),iy=jy+((K.ArrowUp||K.w)?-1:0)+((K.ArrowDown||K.s)?1:0);
  const il=Math.min(1,Math.hypot(ix,iy));const busy=!!openS||phase=='wind'||phase=='dua'||popOn;
  let moving=false,mx=0,mz=0,amt=0;
  if(il>.12){walkTo=null;dot.visible=false;const fx=Math.sin(cy),fz=Math.cos(cy),rx=-Math.cos(cy),rz=Math.sin(cy);mx=fx*-iy+rx*ix;mz=fz*-iy+rz*ix;amt=il}
  else if(walkTo){mx=walkTo.x-hero.position.x;mz=walkTo.z-hero.position.z;if(Math.hypot(mx,mz)<.4){walkTo=null;dot.visible=false}else amt=1}
  if(amt>0&&!busy){const ml=Math.hypot(mx,mz)||1;mx/=ml;mz/=ml;
   const sp=(running||K.Shift?11:6)*amt,nx=hero.position.x+mx*sp*dt,nz=hero.position.z+mz*sp*dt;
   const blocked=Math.abs(nz-TZ)<3.6||Math.hypot(nx-SAL.x,nz-SAL.z)<16||Math.abs(nx)>64&&nz>-40&&nz<60;
   if(blocked){walkTo=null;dot.visible=false}
   else{hero.position.x=Math.max(-95,Math.min(95,nx));hero.position.z=Math.max(TZ+3.6,Math.min(80,nz))}
   let d=Math.atan2(mx,mz)-hy;d=Math.atan2(Math.sin(d),Math.cos(d));hy+=d*Math.min(1,dt*10);moving=true}
  cy+=(cyT-cy)*Math.min(1,dt*3);dot.material.opacity=.6+Math.sin(t*6)*.3;
  hero.position.y=hgt(hero.position.x,hero.position.z);hero.rotation.y=hy;
  const u=hero.userData,ws=running?15:11,walk=moving?Math.sin(t*ws)*.65:0;
  u.legs[0].rotation.x=walk;u.legs[1].rotation.x=-walk;u.arms[0].rotation.x=-walk*.8;
  swing=Math.max(0,swing-dt*4);u.arms[1].rotation.x=swing>0?-2.4*Math.sin(swing*Math.PI):walk*.3;
  diggers.forEach((d,i)=>{d.userData.arms[1].rotation.x=-1.2-Math.sin(t*4+i)*1.1});
  fl.rotation.y=Math.sin(t*3)*.3;clouds.forEach(c=>{c.position.x+=dt*(1+wind*14);if(c.position.x>190)c.position.x=-190});
  // كاميرا عالية ثابتة خلف البطل؛ لا تدور وحدها
  const dist=12;
  if(phase=='wind'){camPos.set(0,30,TZ+44);look.set(0,0,TZ-28)}
  else{camPos.set(hero.position.x-Math.sin(cy)*dist*Math.cos(pitch),hero.position.y+1.6+dist*Math.sin(pitch),hero.position.z-Math.cos(cy)*dist*Math.cos(pitch));look.set(hero.position.x+Math.sin(cy)*5,hero.position.y+1.4,hero.position.z+Math.cos(cy)*5)}
  cam.position.lerp(camPos,1-Math.pow(phase=='wind'?.3:.05,dt));fw.lerp(look,1-Math.pow(.05,dt));cam.lookAt(fw);
  sun.position.set(cam.position.x-30,60,cam.position.z+20);sun.target.position.set(fw.x,0,fw.z);
  boards.forEach(b=>{const d=b.position.distanceTo(cam.position);b.material.opacity=Math.max(0,Math.min(1,(170-d)/40,(d-14)/10))});
  // اللافتات والهدف
  near=false;let tx=null;
  if(phase=='learn'){let best=1e9;for(const s of INFO){s.sp.position.y=3.6+Math.sin(t*3+s.x)*.15;if(s.done)continue;const d=Math.hypot(hero.position.x-s.x,hero.position.z-s.z);if(d<best){best=d;tx=s}if(d<2.3&&!openS&&!s.seen){s.seen=1;showInfo(s)}if(d>4)s.seen=0}}
  else if(phase=='dig'){tx={x:(GAP[0]+GAP[1])/2,z:TZ+4.6};near=Math.hypot(hero.position.x-tx.x,hero.position.z-tx.z)<3.4}
  if(tx){target.visible=true;target.position.set(tx.x,hgt(tx.x,tx.z)+.15,tx.z);target.material.opacity=.55+Math.sin(t*4)*.25;
   const dx=tx.x-hero.position.x,dz=tx.z-hero.position.z,d=Math.hypot(dx,dz);
   arrow.visible=d>4;const k=2.6+Math.sin(t*5)*.5;arrow.position.set(hero.position.x+dx/d*k,hgt(hero.position.x+dx/d*k,hero.position.z+dz/d*k)+.25,hero.position.z+dz/d*k);arrow.rotation.y=Math.atan2(dx,dz);
   beacon.visible=true;beacon.position.set(tx.x,hgt(tx.x,tx.z)+5.2+Math.abs(Math.sin(t*3))*1.2,tx.z);beacon.rotation.y=t*1.5;
   // سهم على حافة الشاشة إذا الهدف خارجها
   pv.copy(beacon.position).project(cam);const E=$('edge'),W=root.clientWidth,H=root.clientHeight,beh=pv.z>1;let sx=pv.x,sy=pv.y;if(beh){sx=-sx;sy=-sy}
   if(!busy&&d>4&&(beh||Math.abs(sx)>.92||Math.abs(sy)>.92)){const ang=Math.atan2(sx,sy),mx2=W/2-50,my2=H/2-150,s=Math.min(mx2/Math.max(.001,Math.abs(Math.sin(ang))),my2/Math.max(.001,Math.abs(Math.cos(ang))));
    E.style.display='flex';E.style.transform=`translate(${W/2+Math.sin(ang)*s}px,${H/2-Math.cos(ang)*s}px)`;$('edgeI').style.transform=`rotate(${ang}rad)`}else E.style.display='none'}
  else{target.visible=arrow.visible=beacon.visible=false;$('edge').style.display='none'}
  $('act').style.display=near&&!busy?'flex':'none';
  // الريح: الخيام تطير، النار تنطفئ، والأحزاب يرجعون (لا أحد يموت)
  if(wind>0&&!openS){wind=Math.min(1,wind+dt*.12);
   etents.forEach((tn,i)=>{tn.rotation.z=Math.min(1.4,wind*2*(1+i%3*.3));tn.position.y+=dt*wind*(i%2?3:1.5);tn.position.z-=dt*wind*6;tn.rotation.y+=dt*3*wind});
   fires.forEach(f=>f.scale.setScalar(Math.max(.01,1-wind*2.5)));
   enemy.forEach((p,i)=>{if(wind>.25){p.rotation.y=Math.PI;p.position.z-=dt*(4+i%3);p.position.y=hgt(p.position.x,p.position.z);if(p.userData.legs){const w=Math.sin(t*10+i)*.6;p.userData.legs[0].rotation.x=w;p.userData.legs[1].rotation.x=-w}}});
   if(Math.random()<.5)dirt(-60+Math.random()*120,TZ-20-Math.random()*30,0xd9b57a,1);
   palms.forEach((p,i)=>p.rotation.z=Math.sin(t*6+i)*.06*wind);
   if(wind>=1&&!windDone){windDone=1;setTimeout(win,2500)}}
  for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.userData.v.y-=12*dt;if(phase=='wind')b.userData.v.z-=dt*20;b.position.addScaledVector(b.userData.v,dt);if(b.position.y<0||b.position.z<-120){S.remove(b);bits.splice(i,1)}}
  if((mapT-=dt)<=0){mapT=.1;drawMap()}
  R.render(S,cam)}
 let last=performance.now();
 function frame(now){if(dead)return;const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;if(!document.hidden)tick(dt);raf=requestAnimationFrame(frame)}
 const go=()=>{if(dead)return;board('الخندق','#6b3a1a',-30,6,TZ,13);board('جبل سَلْع','#8a4a1e',SAL.x,22,SAL.z,14);board('معسكر المسلمين','#2f6f3e',4,7,6,15);
  board('الحرّة','#3b3633',84,7,10,11);board('الحرّة','#3b3633',-86,7,10,11);board('معسكر الأحزاب','#7a2f40',0,9,-56,17);board('المدينة المنوّرة','#2f6f3e',0,11,58,17);raf=requestAnimationFrame(frame)};
 (document.fonts&&document.fonts.load?Promise.race([document.fonts.load('800 76px Cairo'),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(go,go);
 function stop(){dead=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);removeEventListener('resize',size);
  try{S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map)m.map.dispose();m.dispose()})}});if(S.background&&S.background.dispose)S.background.dispose()}catch(e){}
  try{R.dispose();R.forceContextLoss()}catch(e){}root.remove();if(window.__kh&&window.__kh.root===root)window.__kh=null}
 cur={stop,root};
 // للاختبار فقط: تحريك الإطارات يدويًا إذا كانت الصفحة مخفية
 window.__kh={root,tick,action,hero,INFO,ok:()=>$('ib').click(),go:()=>$('go').click(),get phase(){return phase},get dug(){return dug},get wind(){return wind},walk:(x,z)=>{hero.position.set(x,hgt(x,z),z)}};
 return true}
window.KH3D={open,close,get on(){return !!cur}};
})();
