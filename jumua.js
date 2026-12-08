/* 🏆 jumua.js (v37.5) — «مسابقة الجمعة» (فكرة وافق عليها الشيخ ٢٠٢٦-١٢-٠٨):
   - كل يوم جمعة: ١٠ أسئلة عامة (أخلاق، أنبياء، قرآن — q.g && !q.sh، بلا أسئلة مذهبية) هي نفسها لكل الأطفال
     (اختيار ثابت من تاريخ الجمعة). محاولة واحدة فقط لكل طفل.
   - النتيجة في jumua/$d/$uid {n,av,st,s,ts}: st وقت البدء و ts وقت الانتهاء من ساعة السيرفر، والترتيب: الأكثر صحًّا ثم الأسرع.
     القواعد تمنع الإعادة وتمنع نتيجة أسرع من ثانية للسؤال.
   - الجائزة: 💎 ٣ لكل جواب صحيح. الأوائل يراهم الكل (الاسم والصورة فقط).
   - المكان: داخل «☰ المزيد / البحث» (لا زر جديد في الواجهة) + تنبيه صغير مرة واحدة يوم الجمعة. */
(function(){
const N=10,K='usul5_jumua_v1';
let J={};try{J=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(J))}catch(e){}};
const $=s=>document.querySelector(s);
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const boy=()=>!window.Cups||Cups.sex!='g',B=(a,b)=>boy()?a:b;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>(n<10?'0':'')+n;
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const isFri=()=>new Date().getDay()===5;
// تاريخ هذه الجمعة (أو آخر جمعة مضت)
function lastFri(){const d=new Date();d.setDate(d.getDate()-((d.getDay()+2)%7));return d}
function nextFri(){const d=new Date();d.setDate(d.getDate()+((5-d.getDay()+7)%7||7));return d}

const css=document.createElement('style');css.textContent=`
.jmq{text-align:center}.jmq .top{display:flex;justify-content:space-between;font-weight:900;color:#7a5a12;margin-bottom:6px}
.jmq .opts{display:grid;gap:8px;margin-top:10px}
.jmq .opts button{font:inherit;font-weight:800;font-size:17px;padding:11px;border-radius:16px;border:2px solid #e6d59a;background:#fffaf0;box-shadow:0 4px 0 #e6d59a;cursor:pointer}
.jmq .opts button.ok{background:#dff5e6;border-color:#5fc08a;box-shadow:0 4px 0 #5fc08a}.jmq .opts button.no{background:#fde6e6;border-color:#e59a9a;box-shadow:0 4px 0 #e59a9a}
.jmb{display:grid;gap:6px;margin:8px 0;text-align:right}.jmb div{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:14px;background:#fff;border:2px solid #f0e2b3;box-shadow:0 3px 0 #f0e2b3}
.jmb div.me{background:#fff4d6;border-color:#e9c75a}.jmb b{min-width:28px;text-align:center}.jmb span.n{flex:1;font-weight:800}.jmb small{color:#7a6a40}
.jmbig{font-size:52px;line-height:1.1}`;document.head.appendChild(css);

// اختيار ثابت: نفس الأسئلة لكل الأجهزة في نفس الجمعة
function rng(seed){let h=2166136261;for(const c of seed){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return ((h>>>0)%1e6)/1e6}}
function questions(d){if(typeof ALLQ=='undefined')return [];
  const pool=ALLQ.filter(q=>q.g&&!q.sh&&!q.gl&&PLAYABLE(q)).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0),R=rng('jumua'+d),out=[];
  const p=pool.slice();while(out.length<N&&p.length)out.push(p.splice(Math.floor(R()*p.length),1)[0]);
  return out.map(q=>{const t=toPlay(q),o=t.o.map((x,k)=>({x,ok:k==t.a}));if(!t.fixed)for(let i=o.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return {...t,opts:o}})}

async function api(){const O=window.OnlineAPI;if(!O)throw 0;await O.init();if(!O.db||!O.me)throw 0;return O}
function wait(t){modal(`<div class="jmbig">🏆</div><p>${t||'جارٍ الاتصال…'}</p>`)}
function fail(){modal(`<div class="jmbig">📶</div><h3 style="margin:2px 0">مسابقة الجمعة</h3><p>تحتاج إنترنت حتى ${B('تدخل','تدخلي')} المسابقة. جرّب مرة ثانية.</p><div class="nav"><button class="btn sec" data-close>إغلاق</button></div>`)}

async function board(d){const O=await api();const v=(await O.db.ref('jumua/'+d).get()).val()||{};
  const L=Object.entries(v).filter(([,x])=>typeof x.s=='number').map(([u,x])=>({u,n:x.n,av:x.av||'🙂',s:x.s,t:(x.ts||0)-(x.st||0)}))
    .sort((a,b)=>b.s-a.s||a.t-b.t);
  return {L,me:O.me,mine:v[O.me]}}
function boardHTML(b,max){const M=['🥇','🥈','🥉'],i=b.L.findIndex(x=>x.u===b.me);
  const row=(x,k)=>`<div class="${x.u===b.me?'me':''}"><b>${M[k]||AR(k+1)}</b><span>${esc(x.av)}</span><span class="n">${esc(x.n)}</span><small>${AR(x.s)}/${AR(N)} · ${AR(Math.max(1,Math.round(x.t/1000)))} ث</small></div>`;
  if(!b.L.length)return '<p>لا أحد بعد… كن الأول! 🌟</p>';
  return `<div class="jmb">${b.L.slice(0,max).map(row).join('')}${i>=max?'<div style="background:none;border:0;box-shadow:none;justify-content:center">…</div>'+row(b.L[i],i):''}</div><p style="font-size:14px;margin:2px 0">${AR(b.L.length)} ${b.L.length>10?'طفلًا':'أطفال'} شاركوا</p>`}

async function open(){wait();let O;try{O=await api()}catch(e){return fail()}
  if(O.banned)return modal(`<div class="jmbig">⛔</div><p>المسابقات موقوفة مؤقتًا.</p><div class="nav"><button class="btn sec" data-close>إغلاق</button></div>`);
  if(!O.profile)return modal(`<div class="jmbig">🏆</div><h3 style="margin:2px 0">مسابقة الجمعة</h3><p>${B('اكتب','اكتبي')} اسمك أولًا حتى يظهر في لوحة الأوائل.</p><div class="nav"><button class="btn gold" id="jmName">✏️ اسمي</button><button class="btn sec" data-close>إغلاق</button></div>`,()=>{$('#jmName').onclick=()=>{closeModal();O.editProfile(()=>{show('home');setTimeout(open,300)})}});
  if(!isFri()){const d=ymd(lastFri());let b;try{b=await board(d)}catch(e){return fail()}
    return modal(`<div class="jmbig">🏆</div><h3 style="margin:2px 0">مسابقة الجمعة</h3><p>تفتح المسابقة يوم <b>الجمعة</b> القادم (${nextFri().toLocaleDateString('ar-IQ',{day:'numeric',month:'long'})}): ١٠ أسئلة، ومحاولة واحدة 🤍</p>
      <p class="hscap" style="font-weight:900;margin:6px 0 0">🏅 أوائل الجمعة الماضية</p>${boardHTML(b,5)}<div class="nav"><button class="btn sec" data-close>إغلاق</button></div>`)}
  const d=ymd(new Date());let b;try{b=await board(d)}catch(e){return fail()}
  if(b.mine&&typeof b.mine.s=='number')return result(d,b);
  if(b.mine&&b.mine.st)return modal(`<div class="jmbig">🏆</div><p>${B('بدأتَ','بدأتِ')} المسابقة اليوم ولم ${B('تكملها','تكمليها')}، والمحاولة واحدة فقط. ${B('ارجع','ارجعي')} الجمعة القادمة إن شاء الله 🌟</p>${boardHTML(b,5)}<div class="nav"><button class="btn sec" data-close>إغلاق</button></div>`);
  modal(`<div class="jmbig">🏆</div><h3 style="margin:2px 0">مسابقة الجمعة</h3><p>١٠ أسئلة، نفسها لكل الأطفال اليوم.<br>الأكثر صحًّا ثم الأسرع يكون الأول.<br><b>محاولة واحدة فقط</b> — ${B('ركّز','ركّزي')} 🤍</p>
    <div class="nav"><button class="btn gold" id="jmGo">🚀 ${B('ابدأ','ابدئي')}</button><button class="btn sec" data-close>لاحقًا</button></div>`,()=>{$('#jmGo').onclick=()=>play(d,O)})}

async function play(d,O){const qs=questions(d);if(qs.length<N)return fail();
  const prof=O.profile||{};
  try{await O.db.ref('jumua/'+d+'/'+O.me).set({n:String(prof.nick||'بطل').slice(0,40),av:String(prof.av||'🙂').slice(0,8),st:firebase.database.ServerValue.TIMESTAMP})}catch(e){return fail()}
  J.d=d;sv();let i=0,s=0;
  const step=()=>{const p=qs[i];modal(`<div class="jmq"><div class="top"><span>🏆 ${AR(i+1)} / ${AR(N)}</span><span>✅ ${AR(s)}</span></div>${qHead(p)}
    <div class="opts">${p.opts.map((o,k)=>`<button data-k="${k}">${o.x}</button>`).join('')}</div></div>`,()=>{
      let done=false;document.querySelectorAll('#modalIn .opts button').forEach(b=>b.onclick=()=>{if(done)return;done=true;const o=p.opts[+b.dataset.k];
        if(o.ok){s++;b.classList.add('ok')}else{b.classList.add('no');const r=[...document.querySelectorAll('#modalIn .opts button')][p.opts.findIndex(x=>x.ok)];r&&r.classList.add('ok')}
        try{typeof tone=='function'&&tone(o.ok?784:220,.15,'triangle',.12)}catch(e){}
        setTimeout(()=>{i++;i<N?step():end()},o.ok?650:1300)})})};
  const end=async()=>{wait('نحفظ نتيجتك…');
    try{await O.db.ref('jumua/'+d+'/'+O.me).update({s,ts:firebase.database.ServerValue.TIMESTAMP})}catch(e){}
    const j=s*3;if(j&&!J['p'+d]){J['p'+d]=1;sv();try{window.Deco&&Deco.addJ(j)}catch(e){}}
    let b;try{b=await board(d)}catch(e){b={L:[],me:O.me}}result(d,b,s)};
  step()}

function result(d,b,fresh){const i=b.L.findIndex(x=>x.u===b.me),me=b.L[i],s=me?me.s:(fresh|0);
  modal(`<div class="jmbig">${s>=9?'🌟':s>=6?'👏':'🤍'}</div><h3 style="margin:2px 0">${s>=9?'ما شاء الله!':'أحسنت!'} ${AR(s)} من ${AR(N)}</h3>
    ${i>=0?`<p style="margin:2px 0">ترتيبك اليوم: <b>${AR(i+1)}</b> من ${AR(b.L.length)}</p>`:''}${fresh!=null&&s?`<p style="margin:2px 0">💎 +${AR(s*3)} جواهر لبيتك في الجنة</p>`:''}
    <p class="hscap" style="font-weight:900;margin:6px 0 0">🏅 أوائل هذه الجمعة</p>${boardHTML(b,10)}
    <div class="nav"><button class="btn sec" data-close>إغلاق</button></div>`)}

// تنبيه صغير مرة واحدة يوم الجمعة عند فتح الرئيسية
function nudge(){if(!isFri())return;const d=ymd(new Date());if(J.n===d||J.d===d)return;const h=$('#home');if(!h||!h.classList.contains('on'))return;
  J.n=d;sv();const t=document.createElement('button');t.innerHTML='🏆 <b>مسابقة الجمعة</b> بدأت! اضغط وشارك';t.style.cssText='position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:40;background:#fff4d6;border:2px solid #e9c75a;border-radius:18px;padding:10px 16px;font:inherit;font-weight:800;box-shadow:0 4px 0 #e9c75a';
  t.onclick=()=>{t.remove();open()};document.body.appendChild(t);setTimeout(()=>t.remove(),9000)}
setTimeout(nudge,4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(nudge,1500)});

(window.gExtra=window.gExtra||[]).push(['🏆','مسابقة الجمعة','مسابقة الجمعة اسئلة جمعة اوائل تحدي','🎮 الألعاب',()=>open()]);
window.Jumua={open,_q:questions,_board:board};
})();
