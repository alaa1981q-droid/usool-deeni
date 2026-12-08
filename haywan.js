/* haywan.js (v38.9) — «🐝 حيوانات من القرآن» (ركن التسلية ٤)، داخل «☰ المزيد ← 🎮 ألعابي» فقط + البحث العام.
   ١٢ بطاقة: الطفل يلمس الحيوان فيسمع صوتًا بسيطًا مصنوعًا بالكود (Web Audio، بلا ملفات صوت)، ويرى معلومة وقصته والآية.
   الآيات منقولة حرفيًا من نصّ تنزيل (Tanzil Quran Text, Simple 1.1, tanzil.net, CC BY 3.0) كاملة بلا تقطيع؛ لا تُعدَّل.
   لعبة «منو آني؟»: ٦ أسئلة، ٣ اختيارات؛ ٤ صح أو أكثر = 💎٥ مرة في اليوم. مشاهدة كل البطاقات أول مرة = 💎١٠ مرة واحدة.
   المعلومات والقصص والألغاز من Claude — يراجعها الشيخ. التخزين: usul5_haywan_v1 {seen,all,day,paid,best} */
(function(){
const $q=s=>document.querySelector(s);if(!$q('.app'))return;
const AR=n=>typeof ar=='function'?ar(n):String(n);
const girl=()=>window.Cups&&Cups.sex==='g',B=(b,g)=>girl()?g:b;
const tdy=()=>new Date().toDateString();
const snd=(f=880,d=.05)=>{try{tone(f,d,'sine',.08)}catch(e){}};
const K='usul5_haywan_v1';let W={};try{W=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){W={}}
if(!W.seen)W.seen={};
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(W))}catch(e){}};
function day(){if(W.day!==tdy()){W.day=tdy();W.paid=0;sv()}return W}

/* [مفتاح، رمز، اسم، صوت، معلومة، قصّته، لغز «منو آني؟»، رقم الآية في AY، لون] */
const AN=[
 ['bq','🐄','البقرة','moo','البقرة تعطينا الحليب، ومنه نصنع اللبن والجبن.','أمر اللَّه قوم موسى أن يذبحوا بقرة، فأكثروا الأسئلة وشدّدوا على أنفسهم. وأطول سورة في القرآن اسمها «البقرة».','أطول سورة في القرآن اسمها اسمي، وأعطيكم الحليب.',0,['#eaf7ee','#bfe3c8']],
 ['nh','🐝','النحلة','bee','النحلة تصنع العسل، وفي العسل شفاءٌ للناس.','ألهم اللَّه النحلة أن تبني بيوتها في الجبال والشجر، وتأكل من كل الثمرات، فيخرج منها عسلٌ مختلفٌ ألوانه.','أبني بيتي في الجبال والشجر، وأصنع العسل.',1,['#fff7dc','#efd98f']],
 ['nm','🐜','النملة','ant','النملة صغيرة، لكنها تحمل أثقل من وزنها بكثير، وتعمل مع جماعتها.','رأت نملةٌ جيشَ سليمان قادمًا، فنادت النمل ليدخلوا بيوتهم حتى لا يُداسوا، فتبسّم سليمان من قولها وشكر اللَّه.','نبّهتُ جماعتي حتى لا يدوسهم جيش سليمان.',2,['#fdeee4','#e9bf9f']],
 ['ak','🕷️','العنكبوت','spider','العنكبوت ينسج بيتًا من خيوط رفيعة يصطاد بها.','ضرب اللَّه مثلًا: الذي يتّخذ غير اللَّه وليًّا مثل العنكبوت، بيته أضعف البيوت.','بيتي من خيوط رفيعة، وهو أضعف البيوت.',3,['#f2ecff','#cfc1f0']],
 ['fl','🐘','الفيل','eleph','الفيل أكبر حيوان يمشي على الأرض، وله خرطوم طويل.','جاء أبرهة بجيش فيه فيلٌ ليهدم الكعبة، فأرسل اللَّه عليهم طيرًا أبابيل ترميهم بالحجارة، وحفظ بيته.','جاء بي جيشٌ ليهدم الكعبة، فحماها اللَّه.',4,['#e8f3ff','#b9d6f2']],
 ['nq','🐪','الناقة','camel','الجمل يصبر على العطش أيامًا في الصحراء.','أخرج اللَّه لقوم النبي صالح ناقةً آيةً لهم، وأمرهم ألّا يؤذوها، ولها يومٌ تشرب فيه من الماء.','كنتُ آيةً لقوم صالح، ولي يومٌ أشرب فيه.',5,['#fff7dc','#efd98f']],
 ['ht','🐋','الحوت','whale','الحوت يعيش في البحر، وهو من أكبر المخلوقات.','التقم الحوتُ النبيَّ يونس، فسبّح اللَّه ودعاه في بطن الحوت، فنجّاه اللَّه.','في بطني سبّح نبيُّ اللَّه يونس.',6,['#e6f7f6','#a9dcd7']],
 ['hd','🐦','الهدهد','hoopoe','الهدهد طائرٌ جميل، على رأسه تاجٌ من الريش.','غاب الهدهد عن سليمان، ثم جاءه بخبر ملكة سبأ وقومها، فكان سببًا في دعوتهم إلى اللَّه.','جئتُ سليمان بخبر ملكة سبأ.',7,['#fdeee4','#e9bf9f'],'hue-rotate(-35deg) saturate(1.4)'],
 ['kl','🐕','الكلب','dog','الكلب وفيٌّ، يحرس صاحبه.','كان مع الفتية المؤمنين أصحاب الكهف كلبٌ نائمٌ عند باب الكهف، باسطٌ ذراعيه.','نمتُ عند باب الكهف مع الفتية المؤمنين.',8,['#f1f4f7','#c6cfd8']],
 ['gr','🐦','الغراب','crow','الغراب طائرٌ ذكيٌّ جدًا.','لمّا قتل ابنُ آدم أخاه، بعث اللَّه غرابًا يحفر في الأرض، ليُريه كيف يدفن أخاه.','علّمتُ ابنَ آدم كيف يدفن أخاه.',9,['#f1f4f7','#c6cfd8'],'grayscale(1) brightness(.35)'],
 ['kh','🐎','الخيل','horse','الحصان سريعٌ وقويّ، وصديقٌ للإنسان.','خلق اللَّه الخيل والبغال والحمير لنركبها، وجعلها زينةً لنا.','خلقني اللَّه لتركبوني، وأنا زينةٌ لكم.',10,['#fdeee4','#e9bf9f']],
 ['gn','🐑','الأنعام','sheep','من صوف الخروف نصنع ثيابًا دافئة.','خلق اللَّه الأنعام — الإبل والبقر والغنم — فيها دفءٌ لنا ومنافع، ومنها نأكل.','من صوفي تُصنع الثياب الدافئة.',11,['#eaf7ee','#bfe3c8']]
];
const AY=[[2, 67, "البقرة", "وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تَذْبَحُوا بَقَرَةً قَالُوا أَتَتَّخِذُنَا هُزُوًا قَالَ أَعُوذُ بِاللَّهِ أَنْ أَكُونَ مِنَ الْجَاهِلِينَ"], [16, 68, "النحل", "وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ"], [27, 18, "النمل", "حَتَّىٰ إِذَا أَتَوْا عَلَىٰ وَادِ النَّمْلِ قَالَتْ نَمْلَةٌ يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ لَا يَحْطِمَنَّكُمْ سُلَيْمَانُ وَجُنُودُهُ وَهُمْ لَا يَشْعُرُونَ"], [29, 41, "العنكبوت", "مَثَلُ الَّذِينَ اتَّخَذُوا مِن دُونِ اللَّهِ أَوْلِيَاءَ كَمَثَلِ الْعَنكَبُوتِ اتَّخَذَتْ بَيْتًا وَإِنَّ أَوْهَنَ الْبُيُوتِ لَبَيْتُ الْعَنكَبُوتِ لَوْ كَانُوا يَعْلَمُونَ"], [105, 1, "الفيل", "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ"], [91, 13, "الشمس", "فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا"], [37, 142, "الصافات", "فَالْتَقَمَهُ الْحُوتُ وَهُوَ مُلِيمٌ"], [27, 20, "النمل", "وَتَفَقَّدَ الطَّيْرَ فَقَالَ مَا لِيَ لَا أَرَى الْهُدْهُدَ أَمْ كَانَ مِنَ الْغَائِبِينَ"], [18, 18, "الكهف", "وَتَحْسَبُهُمْ أَيْقَاظًا وَهُمْ رُقُودٌ وَنُقَلِّبُهُمْ ذَاتَ الْيَمِينِ وَذَاتَ الشِّمَالِ وَكَلْبُهُم بَاسِطٌ ذِرَاعَيْهِ بِالْوَصِيدِ لَوِ اطَّلَعْتَ عَلَيْهِمْ لَوَلَّيْتَ مِنْهُمْ فِرَارًا وَلَمُلِئْتَ مِنْهُمْ رُعْبًا"], [5, 31, "المائدة", "فَبَعَثَ اللَّهُ غُرَابًا يَبْحَثُ فِي الْأَرْضِ لِيُرِيَهُ كَيْفَ يُوَارِي سَوْءَةَ أَخِيهِ قَالَ يَا وَيْلَتَىٰ أَعَجَزْتُ أَنْ أَكُونَ مِثْلَ هَٰذَا الْغُرَابِ فَأُوَارِيَ سَوْءَةَ أَخِي فَأَصْبَحَ مِنَ النَّادِمِينَ"], [16, 8, "النحل", "وَالْخَيْلَ وَالْبِغَالَ وَالْحَمِيرَ لِتَرْكَبُوهَا وَزِينَةً وَيَخْلُقُ مَا لَا تَعْلَمُونَ"], [16, 5, "النحل", "وَالْأَنْعَامَ خَلَقَهَا لَكُمْ فِيهَا دِفْءٌ وَمَنَافِعُ وَمِنْهَا تَأْكُلُونَ"]];

/* 🔊 أصوات بسيطة مصنوعة بالكود */
let AC=null;
function ac(){if(typeof state!='undefined'&&state.mute)return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return null}return AC}
function nt(c,t,type,f0,f1,dur,vol,lp,vib){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);
  if(Array.isArray(f1)){const st=dur/(f1.length);f1.forEach((f,i)=>o.frequency.linearRampToValueAtTime(f,t+st*(i+1)))}else o.frequency.linearRampToValueAtTime(f1,t+dur);
  let n=o;if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=vib[0];lg.gain.value=vib[1];l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur)}
  if(lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);n=f}
  n.connect(g);g.connect(c.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.06,dur/4));g.gain.setValueAtTime(vol,t+dur*.7);g.gain.linearRampToValueAtTime(0,t+dur);
  o.start(t);o.stop(t+dur+.02)}
const SD={
 moo:(c,t)=>nt(c,t,'sawtooth',130,[150,110,95],1.1,.18,600,[5,3]),
 bee:(c,t)=>nt(c,t,'sawtooth',230,[250,220,240],.9,.06,1800,[28,18]),
 ant:(c,t)=>{for(let i=0;i<4;i++)nt(c,t+i*.11,'square',1500+i*120,1400,.04,.05,3000)},
 spider:(c,t)=>{[660,880,740].forEach((f,i)=>nt(c,t+i*.16,'triangle',f,f*.98,.14,.12))},
 eleph:(c,t)=>nt(c,t,'sawtooth',320,[560,640,420],.85,.14,2200,[9,10]),
 camel:(c,t)=>nt(c,t,'sawtooth',95,[110,80,90],1,.2,450,[7,6]),
 whale:(c,t)=>{nt(c,t,'sine',220,[330,180,260],1.6,.22,0,[3,6])},
 hoopoe:(c,t)=>{[0,.22,.44].forEach((d,i)=>nt(c,t+d,'sine',i?520:440,i?500:430,.16,.2))},
 dog:(c,t)=>{[0,.28].forEach(d=>nt(c,t+d,'square',420,230,.16,.12,1400))},
 crow:(c,t)=>{[0,.34].forEach(d=>nt(c,t+d,'sawtooth',760,520,.24,.1,2400,[30,25]))},
 horse:(c,t)=>nt(c,t,'sawtooth',600,[950,820,980,520],.9,.11,2600,[14,40]),
 sheep:(c,t)=>nt(c,t,'sawtooth',310,[330,300],.75,.13,1500,[7,22])
};
function play(k){const c=ac();if(!c||!SD[k])return;try{SD[k](c,c.currentTime+.03)}catch(e){}}

const css=document.createElement('style');css.textContent=`
#hwBody{padding:6px 4px 22px}
.hwG{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;max-width:440px;margin:8px auto}
.hwC{background:var(--c);border:2.5px solid var(--d);border-radius:18px;padding:8px 2px 6px;font-weight:800;font-size:14px;color:#2a3a33;box-shadow:0 4px 0 var(--d),0 6px 10px rgba(0,0,0,.07),inset 0 2px 0 #fff;position:relative}
.hwC:active,.hwB:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}
.hwC .e{display:block;font-size:44px;line-height:1.15}
.hwC i{position:absolute;top:2px;left:6px;font-style:normal;font-size:13px}
.hwB{display:block;width:100%;max-width:440px;margin:10px auto 0;background:var(--c,#ffd75e);border:2.5px solid var(--d,#d9a521);border-radius:18px;padding:12px;font-weight:800;font-size:18px;color:#2a3a33;box-shadow:0 4px 0 var(--d,#d9a521),inset 0 2px 0 #fff}
.hwCard{max-width:440px;margin:8px auto;background:#fff;border:2.5px solid var(--d);border-radius:22px;padding:12px;box-shadow:0 5px 0 var(--d),0 9px 16px rgba(0,0,0,.08)}
.hwBig{font-size:96px;line-height:1.1;text-align:center;cursor:pointer;animation:hwBob 2.4s ease-in-out infinite}
@keyframes hwBob{50%{transform:translateY(-6px) rotate(-3deg)}}
html.lowfx .hwBig{animation:none}
.hwT{text-align:center;font-size:26px;color:#14794f;margin:2px 0 6px;font-weight:800}
.hwP{font-size:16px;line-height:1.8;font-weight:700;color:#2a3a33;margin:6px 0;background:var(--c);border-radius:14px;padding:8px 10px}
.hwA{font-family:'Amiri Quran','Amiri',serif;font-size:23px;line-height:2.15;text-align:center;background:#f6fbf8;border:1.5px solid #cfe6d8;border-radius:16px;padding:8px 10px;margin:8px 0 2px;color:#0b3d27}
.hwS{text-align:center;font-size:13px;color:#5a6a62;font-weight:700}
.hwO{display:block;width:100%;margin:8px 0;background:var(--c,#f6fbff);border:2.5px solid var(--d,#b9d6f2);border-radius:16px;padding:10px;font-weight:800;font-size:18px;color:#22332b;box-shadow:0 4px 0 var(--d,#b9d6f2),inset 0 2px 0 #fff}
.hwO.good{--c:#dff5e6;--d:#2e9e63}.hwO.bad{--c:#ffe3e3;--d:#e05555}`;
document.head.appendChild(css);
const app=$q('.app'),sc=document.createElement('section');sc.className='screen';sc.id='haywan';
sc.innerHTML=`<div class="bar"><button class="back">›</button><div class="ttl">🐝 حيوانات من القرآن</div></div><div id="hwBody"></div>`;app.appendChild(sc);
const body=sc.querySelector('#hwBody');let inner=0;
sc.querySelector('.back').onclick=()=>{snd();if(inner){inner=0;return grid()}show('wjGames');scrollTo(0,0)};
const em=(a,sz)=>`<span class="e" style="${a[9]?'filter:'+a[9]+';':''}${sz?'font-size:'+sz+'px':''}">${a[1]}</span>`;

function grid(){inner=0;const n=Object.keys(W.seen).length;
  body.innerHTML=`<p class="bcap" style="text-align:center;margin:6px 0 2px">حيواناتٌ ذكرها اللَّه في القرآن 📖 ${B('المس','المسي')} أي حيوان ${B('واسمع','واسمعي')} قصّته</p>
   <div class="hwG">${AN.map((a,i)=>`<button class="hwC" data-i="${i}" style="--c:${a[8][0]};--d:${a[8][1]}">${W.seen[a[0]]?'<i>✅</i>':''}${em(a)}${a[2]}</button>`).join('')}</div>
   <p class="hwS">${B('شاهدتَ','شاهدتِ')} ${AR(n)} من ${AR(AN.length)}${n<AN.length&&!W.all?' · '+B('شاهد','شاهدي')+' الكل لتربح 💎١٠':''}</p>
   <p class="hwS" style="font-size:11.5px">نصّ الآيات من مصحف تنزيل (tanzil.net)</p>
   <button class="hwB" id="hwQ">❓ لعبة «منو آني؟»${W.best?' · أحسن نتيجة '+AR(W.best)+'/٦':''}</button>`;
  body.querySelectorAll('.hwC').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;play(AN[i][3]);open(i)});
  $q('#hwQ').onclick=()=>{snd();quiz()};scrollTo(0,0)}

function open(i){inner=1;const a=AN[i],y=AY[a[7]];
  if(!W.seen[a[0]]){W.seen[a[0]]=1;sv()}
  let gift='';if(!W.all&&Object.keys(W.seen).length>=AN.length){W.all=1;sv();try{window.Deco&&Deco.addJ(10)}catch(e){}gift=`<p style="text-align:center;font-weight:800;color:#1d4e9e;margin:6px 0">🎉 ${B('شاهدتَ','شاهدتِ')} كل الحيوانات! 💎 +${AR(10)}</p>`}
  body.innerHTML=`<div class="hwCard" style="--c:${a[8][0]};--d:${a[8][1]}">
     <div class="hwBig" id="hwBig" title="اسمع صوته">${em(a,96)}</div><div class="hwT">${a[2]}</div>
     <div class="hwP">💡 ${a[4]}</div><div class="hwP">📖 ${a[5]}</div>
     <div class="hwA">﴿${y[3]}﴾</div><div class="hwS">سورة ${y[2]}: ${AR(y[1])}</div>${gift}</div>
   <button class="hwB" id="hwSnd" style="--c:#e8f3ff;--d:#b9d6f2">🔊 ${B('اسمع','اسمعي')} صوته مرة ثانية</button>
   <div style="display:flex;gap:8px;max-width:440px;margin:0 auto">
     <button class="hwB" id="hwPv" style="--c:#fff7dc;--d:#efd98f">➡️ السابق</button><button class="hwB" id="hwNx" style="--c:#eaf7ee;--d:#bfe3c8">التالي ⬅️</button></div>`;
  $q('#hwBig').onclick=$q('#hwSnd').onclick=()=>play(a[3]);
  $q('#hwNx').onclick=()=>{const j=(i+1)%AN.length;play(AN[j][3]);open(j)};
  $q('#hwPv').onclick=()=>{const j=(i+AN.length-1)%AN.length;play(AN[j][3]);open(j)};
  scrollTo(0,0)}

function shuf(x){for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function quiz(){inner=1;const Q=shuf([...AN.keys()]).slice(0,6);let k=0,s=0;
  const step=()=>{if(k>=Q.length)return done();const a=AN[Q[k]],o=shuf([Q[k],...shuf([...AN.keys()].filter(x=>x!==Q[k])).slice(0,2)]);
    body.innerHTML=`<div class="hwCard" style="--c:#fff7dc;--d:#efd98f"><div class="hwS">السؤال ${AR(k+1)} من ${AR(Q.length)} · ✅ ${AR(s)}</div>
      <div style="text-align:center;font-size:40px;margin:4px 0">🤔</div><div class="hwP" style="text-align:center;font-size:19px">«${a[6]}» <br>منو آني؟</div>
      ${o.map(x=>`<button class="hwO" data-x="${x}">${AN[x][1]} ${AN[x][2]}</button>`).join('')}<div id="hwF"></div></div>`;
    body.querySelectorAll('.hwO').forEach(b=>b.onclick=()=>{const x=+b.dataset.x,ok=x===Q[k];
      body.querySelectorAll('.hwO').forEach(e=>{e.disabled=true;if(+e.dataset.x===Q[k])e.classList.add('good');else if(e===b)e.classList.add('bad')});
      if(ok){s++;play(a[3])}else snd(260,.15);
      $q('#hwF').innerHTML=`<div style="text-align:center;font-weight:800;font-size:17px;color:${ok?'#14794f':'#b23b3b'}">${ok?'👏 أحسنت!':'💡 الجواب: '+a[2]}</div><button class="hwB" id="hwN">التالي ⬅️</button>`;
      $q('#hwN').onclick=()=>{snd();k++;step()}});scrollTo(0,0)};
  const done=()=>{if(s>(W.best|0))W.best=s;const d=day();let j=0;if(s>=4&&!(d.paid|0)){j=5;d.paid=1;try{window.Deco&&Deco.addJ(j)}catch(e){}}sv();
    try{tone(660,.1);tone(880,.1,'triangle',.16,.1);tone(1320,.18,'triangle',.16,.2)}catch(e){}
    body.innerHTML=`<div class="hwCard" style="--c:#eaf7ee;--d:#bfe3c8;text-align:center"><div style="font-size:46px">${s>=5?'🏆':s>=3?'🌟':'🌱'}</div>
      <div class="hwT">${AR(s)} من ${AR(Q.length)}</div><div style="font-weight:800;color:#14794f">${s>=4?'ما شاء اللَّه! '+B('تعرف','تعرفين')+' قصص القرآن':B('أحسنت المحاولة، شاهد البطاقات وارجع','أحسنتِ المحاولة، شاهدي البطاقات وارجعي')}</div>
      ${j?`<p style="font-weight:800;color:#1d4e9e">💎 +${AR(j)}</p>`:''}</div>
      <button class="hwB" id="hwA2">🔁 ${B('العب','العبي')} مرة ثانية</button><button class="hwB" id="hwG" style="--c:#e8f3ff;--d:#b9d6f2">🐾 البطاقات</button>`;
    $q('#hwA2').onclick=()=>{snd();quiz()};$q('#hwG').onclick=()=>{snd();grid()};scrollTo(0,0)};
  step()}

function openHw(){show('haywan');grid()}
window.Haywan={open:openHw};

/* بطاقته داخل «🎮 ألعابي» بعد لغز الصورة */
function card(){const gb=$q('#wjGamesBody');if(!gb){setTimeout(card,800);return}if($q('#wjHaywan'))return;
  const b=document.createElement('button');b.className='bookcard';b.id='wjHaywan';b.style.cssText='border-color:#e0b43a;box-shadow:0 5px 0 #efd98f';
  b.innerHTML='<span class="cup">🐝</span><span><b>حيوانات من القرآن</b><small>اسمع صوت الحيوان وقصّته في القرآن، والعب «منو آني؟»</small></span><span class="go">‹</span>';
  b.onclick=()=>{snd();openHw()};
  const a=$q('#wjLughz')||$q('#wjHafiza')||$q('#wjTalwin');if(a)a.after(b);else{const f=gb.querySelector('.bookcard');gb.insertBefore(b,f||null)}}
card();setTimeout(card,3400);
(window.gExtra=window.gExtra||[]).push(['🐝','حيوانات من القرآن','حيوانات حيوان قرآن نحلة نملة هدهد فيل حوت ناقة قصص','🎮 الألعاب',()=>openHw()]);
const sm=$q('#wjGm small');if(sm)sm.textContent='مسابقة العائلة، التلوين، الذاكرة، لغز الصورة، حيوانات من القرآن';
})();
