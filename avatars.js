/* (v39.9) صور الأطفال المرسومة: ٢٨ صورة (١٤ ولد، ١٤ بنت) — رأس وكتفان بأزياء مختلفة: خليجي، عراقي، كردي، قاط، مدرسة، طبيب…
   الصورة تُحفظ رمزًا قصيرًا مثل «~b03» (≤٨ حروف، قاعدة Firebase لا تتغيّر)، وكل مكان يعرض الصورة نصًّا يتحوّل وحده إلى رسمة
   (MutationObserver يبدّل كل «~b01…~g14» في الصفحة بصورة img بحجم الخط، فلا حاجة لتعديل كل شاشة). البنات بالحجاب دائمًا. */
(function(){
const SK=['#f9dcc4','#f1c49c','#e0a878','#c68a5c','#9c6a45','#6f4a30'];
const svgW=b=>`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100">${b}</svg>`;
// ألوان الشماغ: نقوش
const DEFS=`<defs><pattern id="rw" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="3" height="3" fill="#d4232f"/><rect x="3" y="3" width="3" height="3" fill="#d4232f"/></pattern>
<pattern id="bw" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><rect width="3" height="3" fill="#1d1d1d"/><rect x="3" y="3" width="3" height="3" fill="#1d1d1d"/></pattern>
<pattern id="fl" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#3f7fd6"/><circle cx="3" cy="3" r="1.8" fill="#fff"/><circle cx="9" cy="9" r="1.8" fill="#ffd34d"/></pattern>
<pattern id="kd" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#7a1f3d"/><path d="M0 4h8M4 0v8" stroke="#f0c24a" stroke-width="1.2"/></pattern>
<pattern id="kd2" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#2f2f2f"/><path d="M0 4h8M4 0v8" stroke="#e8e8e8" stroke-width="1.2"/></pattern>
<clipPath id="cc"><circle cx="50" cy="50" r="50"/></clipPath></defs>`;
const body=(c,x='')=>`<path d="M12 104C12 82 28 71 50 71C72 71 88 82 88 104Z" fill="${c}"/>${x}`;
const neck=s=>`<rect x="43" y="56" width="14" height="17" rx="5" fill="${s}"/>`;
const head=s=>`<circle cx="31.5" cy="45" r="4.5" fill="${s}"/><circle cx="68.5" cy="45" r="4.5" fill="${s}"/><circle cx="50" cy="42" r="19" fill="${s}"/>`;
const face=(y=0)=>`<g transform="translate(0 ${y})"><path d="M40 37.5q3-2.5 6 0M54 37.5q3-2.5 6 0" stroke="#3a2a20" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<ellipse cx="43" cy="44" rx="2.6" ry="3.2" fill="#2a1d16"/><ellipse cx="57" cy="44" rx="2.6" ry="3.2" fill="#2a1d16"/><circle cx="44" cy="43" r=".9" fill="#fff"/><circle cx="58" cy="43" r=".9" fill="#fff"/>
<circle cx="38" cy="51" r="3.2" fill="#ff7b8a" opacity=".35"/><circle cx="62" cy="51" r="3.2" fill="#ff7b8a" opacity=".35"/><path d="M44 52.5q6 5 12 0" stroke="#a6403a" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
const hair=c=>`<path d="M31 42C29 22 46 17 56 20C66 22 71 31 69 42C66 34 60 29 50 30C42 30 35 34 31 42Z" fill="${c}"/>`;
// ثياب
const thobe=c=>body(c,`<path d="M44 71L50 84L56 71" fill="none" stroke="#0002" stroke-width="1.5"/><circle cx="50" cy="88" r="1.3" fill="#0003"/>`);
const shirtTie=(sh,tie,ex='')=>body(sh,`<path d="M42 71L50 80L58 71" fill="#fff"/><path d="M48 78h4l2 18h-8z" fill="${tie}"/><path d="M47 75h6l-1 4h-4z" fill="${tie}"/>${ex}`);
const suit=(j,tie)=>body(j,`<path d="M40 72L50 100L60 72Z" fill="#fff"/><path d="M48 77h4l2 16-4 5-4-5z" fill="${tie}"/><path d="M40 72L46 88L50 100M60 72L54 88L50 100" stroke="#0004" stroke-width="1.6" fill="none"/>`);
const straps=c=>`<path d="M26 76C30 84 31 94 31 104M74 76C70 84 69 94 69 104" stroke="${c}" stroke-width="5" fill="none"/>`;
const coat=(inn)=>body('#ffffff',`<path d="M42 71L50 84L58 71" fill="${inn}"/><path d="M42 71L48 104M58 71L52 104" stroke="#cfd6de" stroke-width="1.6"/><path d="M36 78C34 90 44 92 46 86" stroke="#4a5563" stroke-width="2.4" fill="none"/><circle cx="46" cy="86" r="2.4" fill="#9aa3ad"/><rect x="60" y="84" width="9" height="7" rx="1.5" fill="#e6f0fa" stroke="#9fb3c8"/>`);
const vest=c=>body(c,`<path d="M38 74h24l3 30H35z" fill="#ff8a1e"/><path d="M38 86h24M37 94h26" stroke="#f4f4f4" stroke-width="2.6"/>`);
const gown=c=>body(c,`<path d="M42 71L50 82L58 71" fill="#fff"/><path d="M30 76C40 82 60 82 70 76" stroke="#f2c230" stroke-width="3" fill="none"/>`);
const jersey=(c,n)=>body(c,`<path d="M42 71L50 78L58 71" fill="none" stroke="#fff" stroke-width="3"/><text x="50" y="97" font-size="15" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial">${n}</text>`);
const kurd=(j,band)=>body(j,`<path d="M42 71L50 80L58 71" fill="#f3efe4"/><rect x="18" y="91" width="64" height="10" fill="url(#${band})"/>`);
// أغطية الرأس للأولاد
const ghutra=f=>`<path d="M29 47C26 18 74 18 71 47L79 84L66 80L65 48C60 33 40 33 35 48L34 80L21 84Z" fill="${f}" stroke="#0002" stroke-width=".8"/><ellipse cx="50" cy="29.5" rx="20.5" ry="5.4" fill="none" stroke="#151515" stroke-width="3.2"/><ellipse cx="50" cy="26" rx="19" ry="4.6" fill="none" stroke="#151515" stroke-width="2.4"/>`;
const kturban=f=>`<path d="M29 38C28 19 72 19 71 38C64 33 36 33 29 38Z" fill="url(#${f})"/><ellipse cx="50" cy="35" rx="22" ry="6.5" fill="url(#${f})"/><path d="M68 36l5 12M71 35l6 10M66 38l3 12" stroke="#222" stroke-width="1.4"/>`;
const kufi=c=>`<path d="M31 37C31 20 69 20 69 37Z" fill="${c}"/><path d="M31 37h38" stroke="#d6d6d6" stroke-width="2"/><path d="M38 30h24M36 34h28" stroke="#e3e3e3" stroke-width="1"/>`;
const pilot=`<path d="M28 34C28 20 72 20 72 34Z" fill="#1d3557"/><rect x="27" y="33" width="46" height="5" rx="2.5" fill="#111"/><path d="M30 38q20 6 40 0" fill="#111"/><circle cx="50" cy="28" r="3.5" fill="#f2c230"/><path d="M43 28h-6M57 28h6" stroke="#f2c230" stroke-width="2"/>`;
const hard=`<path d="M27 37C27 15 73 15 73 37Z" fill="#ffcc1a"/><rect x="23" y="35" width="54" height="5" rx="2.5" fill="#f2b400"/><rect x="47" y="17" width="6" height="19" rx="2" fill="#f7d65a"/>`;
const mortar=`<path d="M50 14L80 24L50 34L20 24Z" fill="#1f2937"/><rect x="38" y="26" width="24" height="8" fill="#1f2937"/><path d="M78 24v14" stroke="#f2c230" stroke-width="1.6"/><circle cx="78" cy="39" r="2.4" fill="#f2c230"/>`;
// الحجاب
const hijab=(c,edge,ex='')=>`<path d="M27 50C24 18 76 18 73 50C74 60 75 67 74 74Q50 86 26 74C25 67 26 60 27 50Z" fill="${c}"/><ellipse cx="50" cy="45" rx="16.5" ry="19" fill="none" stroke="${edge}" stroke-width="2.4"/>${ex}`;
const gface=s=>`<ellipse cx="50" cy="45" rx="15.5" ry="18" fill="${s}"/>`;
const dress=(c,ex='')=>body(c,ex);
const B=(bg,sk,parts)=>svgW(DEFS+`<g clip-path="url(#cc)"><circle cx="50" cy="50" r="50" fill="${bg}"/>${parts}</g>`);
const boy=(bg,s,cloth,top,hr)=>B(bg,s,cloth+neck(s)+head(s)+(hr?hair(hr):'')+face()+(top||''));
const girl=(bg,s,cloth,hj,top)=>B(bg,s,cloth+hj+gface(s)+face(1)+(top||''));
const A={
 b01:['خليجي بغترة بيضاء',()=>boy('#cfe8ff',SK[1],thobe('#ffffff'),ghutra('#ffffff'))],
 b02:['شماغ أحمر',()=>boy('#ffe3d6',SK[2],thobe('#fbfbfb'),ghutra('url(#rw)'))],
 b03:['عراقي بالچفية',()=>boy('#dff3e4',SK[2],thobe('#b9c0c7'),ghutra('url(#bw)'))],
 b04:['كردي بالشال والشابك',()=>boy('#fff2c9',SK[0],kurd('#a58e66','kd'),kturban('kd2'))],
 b05:['كردي بلون آخر',()=>boy('#e3f6ff',SK[1],kurd('#6b7a8f','kd'),kturban('kd'))],
 b06:['بالقاط وربطة العنق',()=>boy('#eef0ff',SK[1],suit('#1f2b4d','#c8202f'),'', '#2b1d14')],
 b07:['تلميذ بحقيبة المدرسة',()=>boy('#fff6d6',SK[3],shirtTie('#ffffff','#1d3a8a',straps('#e0473c')),'','#1d140e')],
 b08:['تلميذ بالسترة',()=>boy('#e6f7ef',SK[0],body('#7b8794',`<path d="M42 71L50 82L58 71" fill="#cfe4ff"/><path d="M50 82v22" stroke="#5f6b78" stroke-width="1.4"/>`),'','#6b4a2b')],
 b09:['بالطاقية البيضاء',()=>boy('#e9f9f2',SK[4],thobe('#ffffff'),kufi('#ffffff'),'#1a120c')],
 b10:['لاعب كرة',()=>boy('#e0ffe6',SK[2],jersey('#1f9d55','10'),'','#2a1a10')],
 b11:['طبيب صغير',()=>boy('#e7f2ff',SK[1],coat('#7fb2e8'),'','#3b2a1c')],
 b12:['طيّار',()=>boy('#dfe9ff',SK[3],suit('#1d3557','#1d3557'),pilot,'#1d140e')],
 b13:['مهندس',()=>boy('#fff4da',SK[5],vest('#4a6fa5'),hard,'#120c08')],
 b14:['خرّيج',()=>boy('#f1e8ff',SK[2],gown('#1f2937'),mortar,'#241810')],
 g01:['تلميذة بالحجاب الوردي',()=>girl('#ffe6f0',SK[1],dress('#24407a',`<path d="M40 71L50 80L60 71" fill="#fff"/>`),hijab('#ff8fb8','#e86a99'))],
 g02:['تلميذة بالحجاب الأبيض',()=>girl('#e6f0ff',SK[2],dress('#6b7785',`<path d="M40 71L50 80L60 71" fill="#fff"/>`+straps('#7c4dff')),hijab('#ffffff','#d7dbe2'))],
 g03:['كردية بالزيّ الملوّن',()=>girl('#fff1d1',SK[0],dress('#8a2be2',`<path d="M30 84h40" stroke="#f2c230" stroke-width="3"/><circle cx="40" cy="92" r="2" fill="#f2c230"/><circle cx="50" cy="94" r="2" fill="#f2c230"/><circle cx="60" cy="92" r="2" fill="#f2c230"/>`),hijab('#ff5c8a','#f2c230',`<path d="M35 31q15-6 30 0" stroke="#f2c230" stroke-width="2.4" fill="none" stroke-dasharray="2 2"/>`))],
 g04:['كردية بالأحمر والذهبي',()=>girl('#e9fbe8',SK[1],dress('#d4232f',`<path d="M38 74L50 100L62 74" fill="#f2c230" opacity=".85"/>`),hijab('#2fa36b','#1d7a4d'))],
 g05:['خليجية بالشيلة والعباية',()=>girl('#f5ecdc',SK[2],dress('#141414',`<path d="M50 74v30" stroke="#d8b04a" stroke-width="2.2"/><path d="M14 98C30 90 70 90 86 98" stroke="#d8b04a" stroke-width="1.6" fill="none"/>`),hijab('#1b1b1b','#d8b04a'))],
 g06:['حجاب مزهّر',()=>girl('#e2f1ff',SK[3],dress('#f4f4f4',`<path d="M36 80q14 8 28 0" stroke="#3f7fd6" stroke-width="2" fill="none"/>`),hijab('url(#fl)','#2d64b3'))],
 g07:['بالحجاب البنفسجي والسترة',()=>girl('#f3ebff',SK[0],dress('#f6e7a8',`<path d="M40 72L46 104M60 72L54 104" stroke="#d5c27a" stroke-width="2"/><circle cx="50" cy="90" r="1.6" fill="#b49a3a"/>`),hijab('#a77de0','#8a5cc9'))],
 g08:['طبيبة صغيرة',()=>girl('#e7f6ff',SK[2],coat('#ff9fb6'),hijab('#ffffff','#cfd6de'))],
 g09:['مهندسة',()=>girl('#fff5dc',SK[4],vest('#3f7fd6'),hijab('#2f5aa8','#21437e'),hard)],
 g10:['خرّيجة',()=>girl('#f1e8ff',SK[1],gown('#2a2350'),hijab('#ffffff','#d7dbe2'),mortar)],
 g11:['رياضية',()=>girl('#dff8f5',SK[3],dress('#14a3a3',`<path d="M40 71L50 80L60 71" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M24 80v24M76 80v24" stroke="#fff" stroke-width="2.5"/>`),hijab('#0f6f78','#0a5058'))],
 g12:['بالحجاب الخوخي والوردة',()=>girl('#fff4e6',SK[1],dress('#ffd34d'),hijab('#ffb28a','#f09468',`<circle cx="66" cy="31" r="4" fill="#ff5c8a"/><circle cx="66" cy="31" r="1.6" fill="#fff3a0"/>`))],
 g13:['قارئة بكتابها',()=>girl('#ffeede',SK[5],dress('#2b4a8a',`<rect x="36" y="84" width="28" height="18" rx="2" fill="#2aa56b"/><path d="M50 84v18" stroke="#fff" stroke-width="1.5"/>`),hijab('#1f2f5c','#15214a'))],
 g14:['طيّارة',()=>girl('#dfe9ff',SK[2],suit('#1d3557','#1d3557'),hijab('#ffffff','#cfd6de'),pilot)],
};
const RX=/~[bg]\d\d/g,cache={};
const url=c=>{if(!A[c])return '';if(!cache[c])cache[c]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(A[c][1]());return cache[c]};
const isCode=s=>typeof s=='string'&&/^~[bg]\d\d$/.test(s)&&!!A[s];
const LIST={b:Object.keys(A).filter(k=>k[0]=='b').map(k=>'~'+k),g:Object.keys(A).filter(k=>k[0]=='g').map(k=>'~'+k)};
Object.keys(A).forEach(k=>{A['~'+k]=A[k]});
const st=document.createElement('style');st.textContent='img.avp{width:1.25em;height:1.25em;vertical-align:-.25em;border-radius:50%;display:inline-block;box-shadow:0 1px 3px #0003}';document.head.appendChild(st);
// تبديل الرموز في الصفحة بالصورة
function fix(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue&&n.nodeValue.indexOf('~')>=0&&RX.test(n.nodeValue)?(RX.lastIndex=0,1):(RX.lastIndex=0,2)});const L=[];let n;while((n=w.nextNode()))L.push(n);
  L.forEach(t=>{const p=t.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|TITLE|OPTION)$/.test(p.nodeName))return;const s=t.nodeValue,fr=document.createDocumentFragment();let last=0;s.replace(RX,(m,i)=>{if(i>last)fr.appendChild(document.createTextNode(s.slice(last,i)));if(A[m]){const im=document.createElement('img');im.className='avp';im.src=url(m);im.alt=A[m][0];fr.appendChild(im)}else fr.appendChild(document.createTextNode(m));last=i+m.length;return m});
    if(last<s.length)fr.appendChild(document.createTextNode(s.slice(last)));p.replaceChild(fr,t)})}
let q=null,P=new Set();const run=()=>{q=null;const L=[...P];P.clear();L.forEach(n=>{if(n.isConnected)fix(n.nodeType==3?n.parentNode:n)})};
const mo=new MutationObserver(R=>{R.forEach(r=>{if(r.type=='characterData')P.add(r.target);else r.addedNodes.forEach(n=>P.add(n))});if(P.size&&!q)q=setTimeout(run,0)});
const go=()=>{fix(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
// تحميل الصورة للرسم على canvas (لوحات الأبطال في المدينة)
const img=(c,cb)=>{if(!isCode(c))return null;const im=new Image();im.onload=()=>cb&&cb(im);im.src=url(c);return im};
// للمدينة المجسّمة: لون البشرة وغطاء الرأس
const look=c=>{if(!isCode(c))return null;const k=c.slice(1),src=A[k][1].toString(),si=(src.match(/SK\[(\d)\]/)||[0,1])[1]|0;
  const hd=k[0]=='g'?(/'#ffffff','#d7dbe2'|'#ffffff','#cfd6de'/.test(src)?'hj':'hjp'):/ghutra|kufi|kturban/.test(src)?'kufi':/pilot|hard|mortar/.test(src)?'cap':'hair';
  return {skin:parseInt(SK[si].slice(1),16),em:[.35,.3,.22,.18,.14,.12][si],hd}};
window.Avatar={isCode,url,img,look,list:LIST,name:c=>A[c]?A[c][0]:'',sex:c=>isCode(c)?c[1]:''};
})();
