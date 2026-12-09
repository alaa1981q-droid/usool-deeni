/* 👨‍👩‍👧 تقرير الأهل: يسجّل عدد الأسئلة وصحّتها كل يوم (على هذا الجهاز فقط)، ويعرض للأهل ملخّص آخر ٧ أيام.
   الزر في أسفل الرئيسية، ويحميه سؤال حساب بسيط حتى لا يفتحه الطفل بالغلط. لا يرسل شيئًا إلى الإنترنت. */
(function(){
// v25.3: «📺 أحدث فيديو» يضعه المدير من الإدارة (voices/yt = 'yt:<id>|<عنوان>')
function ytLast(){const el=document.getElementById('pgYt');if(!el)return;const A=window.OnlineAPI;if(!A||!A.db)return;
  A.db.ref('voices/yt').get().then(s=>{const v=s.val();if(!v||typeof v.a!='string'||!v.a.startsWith('yt:'))return;const [id,t]=v.a.slice(3).split('|');if(!/^[\w-]{11}$/.test(id))return;
    const e=x=>String(x||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    el.innerHTML=`<a class="pyv" href="https://youtu.be/${id}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy"><span><small>🆕 أحدث فيديو من قناتنا</small><b>${e(t)}</b><i>▶️ شاهده الآن</i></span></a>`}).catch(()=>{})}
/* v28.4 «المذاهب الخمسة» — المرحلة الأولى: الأهل يختارون طريقة صلاة العائلة (خلف قفل الحساب).
   الافتراضي 'j' = الطريقة الحالية في التطبيق. المحتوى الخاص بكل مذهب يُضاف في المراحل القادمة. */
const MDH=[['j','الجعفري','🕌'],['h','الحنفي','📗'],['m','المالكي','📘'],['s','الشافعي','📙'],['b','الحنبلي','📕']];
const mGet=()=>MDH.some(x=>x[0]===state.mdh)?state.mdh:'j';
const mName=k=>(MDH.find(x=>x[0]===(k||mGet()))||MDH[0])[1];
function mSet(k){if(!MDH.some(x=>x[0]===k))return;state.mdh=k;save();
  try{const A=window.OnlineAPI,u=A&&A.auth&&A.auth.currentUser;if(A&&A.db&&u&&A.profile&&A.profile.nick)A.db.ref('profiles/'+u.uid+'/mdh').set(k).catch(()=>{})}catch(e){}}
function mPick(done){const c=mGet();
  modal(`<div style="font-size:44px">🕌</div><h3 style="margin:2px 0">على أي طريقة تصلّي عائلتكم؟</h3>
    <p style="font-size:14.5px;margin:4px 0 10px">نختار للطفل الوضوء والصلاة والأسئلة على طريقة عائلته.</p>
    <div class="mdhg">${MDH.map((x,i)=>`<button class="mdht${x[0]===c?' on':''}" data-m="${x[0]}" style="--c:${['#e3f6e9','#e5f0fd','#fde7ef','#fff4d6','#efe8fb'][i]};--d:${['#a9dcb8','#b4cdee','#f1b8cb','#efd48a','#cdbdf0'][i]}"><span>${x[2]}</span>المذهب ${x[1]}${x[0]===c?'<small>✔ المختار</small>':''}</button>`).join('')}</div>
    <p style="font-size:12.5px;color:var(--muted);margin:8px 0 2px">المذهب الجعفري يدرس كتاب «أصول ديني الخمسة»، وبقية المذاهب تدرس أركان الإيمان والإسلام. ويمكنكم التغيير في أي وقت من هنا.</p>
    <div class="nav"><button class="btn sec" data-close>رجوع</button></div>`,
    ()=>{document.querySelectorAll('.mdht').forEach(b=>b.onclick=()=>{const was=mGet()!=='j';mSet(b.dataset.m);closeModal();
      const soon=b.dataset.m!=='j',rl=soon!==was;
      modal(`<div style="font-size:44px">✅</div><h3 style="margin:2px 0">تم الحفظ: المذهب ${mName()}</h3>${soon?'<p style="font-size:14.5px">صارت دروسه وأسئلته على طريقة أهل السنة: أركان الإيمان، والتوحيد، وأركان الإسلام، والنبوّة، والخلفاء الراشدون والصحابة، والمعاد. والوضوء والصلاة على طريقة أهل السنة مع ملاحظات مذهبكم، وأوقات الأذان الخمسة.</p>':''}<div class="nav"><button class="btn gold" data-close>تمام</button></div>`,()=>{document.querySelector('#modalIn [data-close]').addEventListener('click',()=>{if(rl){location.reload();return}done&&setTimeout(done,50)})})})})}
window.Madhhab={get:mGet,set:mSet,name:mName,pick:mPick,list:MDH};
const DAY=864e5,KEEP=21;
state.act=state.act||{};state.stat=state.stat||{};
const dkey=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const esc2=s=>String(s).replace(/[<>&]/g,'');
const prev=window.onAnswer;
window.onAnswer=function(q,ok,mode){
  try{const k=dkey(),a=state.act[k]=state.act[k]||{q:0,ok:0};a.q++;if(ok)a.ok++;
    const ks=Object.keys(state.act);if(ks.length>KEEP){ks.sort((x,y)=>new Date(x)-new Date(y));ks.slice(0,ks.length-KEEP).forEach(x=>delete state.act[x])}
    if(q&&typeof q.st=='number'&&!q.g){const s=state.stat[q.st]=state.stat[q.st]||{q:0,ok:0};s.q++;if(ok)s.ok++}
    save()}catch(e){}
  return prev&&prev.apply(this,arguments)};

const css=document.createElement('style');
css.textContent=`
.pgate{display:flex;gap:8px;justify-content:center;margin:12px 0}.pgate input{width:110px;text-align:center;font-size:22px;border:2px solid var(--line);border-radius:14px;padding:8px}
.prow{display:flex;justify-content:space-between;gap:8px;padding:9px 4px;border-bottom:1px dashed var(--line);font-size:16px}.prow b{color:var(--ink);direction:rtl;unicode-bidi:isolate}
.pbars{display:flex;gap:5px;justify-content:center;align-items:flex-end;height:70px;margin:8px 0 2px}.pbars span{flex:1;max-width:34px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:11px;color:var(--muted);height:100%}
.pbars i{display:block;width:100%;border-radius:8px 8px 3px 3px;background:#c9d8cf;min-height:4px}.pbars span.on i{background:linear-gradient(#3fbf6f,#14794f)}
.pyv{display:flex;gap:10px;align-items:center;margin:10px 0 4px;padding:8px;border-radius:16px;background:#fff;border:2px solid #ffd0cc;text-decoration:none;color:#3a2a2a;box-shadow:0 4px 0 #f0b4ae,0 8px 14px #0002,inset 0 2px 0 #fff}.pyv img{width:120px;aspect-ratio:16/9;object-fit:cover;border-radius:10px;flex:none;background:#eee}.pyv span{display:flex;flex-direction:column;gap:2px;min-width:0;text-align:right}.pyv small{font-size:12px;font-weight:800;color:#e2231a}.pyv b{font-size:15px;font-weight:900;line-height:1.35}.pyv i{font-style:normal;font-size:13px;font-weight:800;color:#e2231a}
.modal:has(#pgFull){padding:0}.modal:has(#pgFull) .in{max-width:520px;max-height:none;height:100vh;height:100dvh;border-radius:0;padding:0 14px 18px;background:#f4faf6;text-align:right}
#pgFull .nav:last-child{position:sticky;bottom:-18px;background:linear-gradient(rgba(244,250,246,.85),#f4faf6 30%);margin:10px -14px -18px;padding:10px 14px 14px;z-index:2}
.phd{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:10px;margin:0 -14px 12px;padding:12px 14px;background:linear-gradient(160deg,#1f9a66,#0e5a3a);color:#fff;box-shadow:0 4px 14px #0e5a3a44}
.phx{flex:none;width:38px;height:38px;border:0;border-radius:12px;background:#ffffff2e;color:#fff;font:inherit;font-size:20px;font-weight:900;cursor:pointer}
.pht{flex:1;min-width:0}.pht b{display:block;font-size:19px}.pht small{display:block;font-size:12.5px;font-weight:700;opacity:.9}.phe{font-size:30px;flex:none}
.prep{display:flex;align-items:center;gap:12px;width:100%;font:inherit;text-align:right;cursor:pointer;padding:14px;border-radius:20px;border:0;color:#fff;background:linear-gradient(160deg,#3fbf6f,#14794f);box-shadow:0 5px 0 #0e5a3a,0 10px 18px #14794f33,inset 0 2px 0 #ffffff55}
.prep .pi{font-size:38px}.prep .pt{flex:1}.prep b{display:block;font-size:18px}.prep small{display:block;font-size:13px;font-weight:700;opacity:.92}.prep .pa{font-size:30px;font-weight:900}.prep:active{transform:translateY(3px);box-shadow:0 2px 0 #0e5a3a}
.psec{margin:18px 2px 8px;font-weight:900;font-size:16px;color:#0e5a3a}
.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pgrid .wide{grid-column:1/-1}
.ptile{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 8px;border-radius:18px;border:2px solid var(--d);background:var(--c);font:inherit;font-weight:900;font-size:15.5px;color:#2c3a33;cursor:pointer;text-align:center;box-shadow:0 4px 0 var(--d),inset 0 2px 0 #fff}
.ptile span{font-size:30px}.ptile small{font-size:12px;font-weight:700;color:#5d6f66}.ptile:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}
.plist{background:#fff;border:2px solid var(--line);border-radius:18px;overflow:hidden}
.psw{display:flex;align-items:center;gap:10px;width:100%;padding:11px 12px;border:0;background:#fff;font:inherit;text-align:right;cursor:pointer;color:var(--ink)}.psw+.psw{border-top:1px dashed var(--line)}
.psw .pi{font-size:24px}.psw .pt{flex:1;min-width:0}.psw b{display:block;font-size:15px}.psw small{display:block;font-size:12px;font-weight:700;color:var(--muted)}
.psw i{flex:none;font-style:normal;font-size:12.5px;font-weight:900;padding:4px 10px;border-radius:999px;background:#eef1ef;color:#6b7c72}.psw i.on{background:#1fa463;color:#fff}
.plk{display:flex;flex-direction:column;align-items:center;gap:1px;padding:12px 6px;border-radius:18px;background:linear-gradient(160deg,var(--g));color:#fff;font-weight:900;font-size:15px;text-decoration:none;text-align:center;box-shadow:0 4px 0 var(--s),0 8px 14px #0002,inset 0 2px 0 #ffffff44}
.plk span{font-size:28px}.plk small{font-size:11.5px;font-weight:700;opacity:.9;direction:rtl}.plk:active{transform:translateY(3px);box-shadow:0 1px 0 var(--s)}
.pkb{background:#eef3ff;border:2px solid #c7d4f3;border-radius:14px;padding:10px 12px;font-size:14px;font-weight:700;color:#2b3a72;margin:4px 0 10px;line-height:1.7}
.pls{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:16px;background:#fff;border:2px solid #c7d4f3;box-shadow:0 4px 0 #c7d4f3;text-decoration:none;color:#24336e;font-size:16px}.pls b{flex:1}.pls .pn{min-width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#3a5fb0,#24336e);color:#fff;font-weight:900}.pls .pa{font-size:24px;font-weight:900;color:#8a9bc8}.pls:active{transform:translateY(3px);box-shadow:0 1px 0 #c7d4f3}
.ppriv{display:block;text-align:center;font-size:13.5px;font-weight:700;color:var(--muted);margin:14px 0 2px}
.pstats{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pstats div{background:var(--c);border-radius:18px;padding:12px 8px;text-align:center;font-weight:800;font-size:13.5px;color:#3a4a42;border-bottom:4px solid var(--d)}
.pstats b{display:block;font-size:30px;line-height:1.2;color:var(--d)}.pstats b small{font-size:15px}
.pcard{background:#fff;border:2px solid var(--line);border-radius:18px;padding:8px 12px;margin-top:12px}.pcard .prow:last-child{border-bottom:0}
.pct{font-weight:900;color:#0e5a3a;margin:4px 0 2px}
.pnote{font-size:12px;color:var(--muted);margin:10px 0 0;text-align:center}
.mdhg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mdht{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border-radius:16px;border:2px solid var(--d);background:var(--c);font:inherit;font-weight:900;font-size:16px;color:#2c3a33;cursor:pointer;box-shadow:0 4px 0 var(--d),0 8px 14px #0001,inset 0 2px 0 #fff}.mdht span{font-size:26px}.mdht small{font-size:12px;color:#14794f}.mdht.on{outline:3px solid #1fa463}.mdht:active{transform:translateY(3px);box-shadow:0 1px 0 var(--d)}.mdht:first-child{grid-column:1/-1}
.ptip{background:#fff8e6;border:2px solid #f2d88a;border-radius:16px;padding:10px 12px;margin:10px 0;font-size:15px;line-height:1.8;text-align:right}
`;
document.head.appendChild(css);

function data(){
  const L=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'],days=[];let q=0,ok=0,active=0;
  const pray=(window.Aamal&&Aamal.d.pray)||{},wd=(state.wird&&state.wird.days)||[];let prayN=0,wirdN=0;
  for(let k=6;k>=0;k--){const t=Date.now()-k*DAY,key=dkey(t),a=state.act[key]||{q:0,ok:0},p=(pray[key]||[]).filter(Boolean).length;
    q+=a.q;ok+=a.ok;if(a.q)active++;prayN+=p;if(wd.includes(new Date(t).toDateString()))wirdN++;days.push({n:L[new Date(t).getDay()],q:a.q})}
  const weak=Object.entries(state.stat).filter(([i,s])=>s.q>=5&&STAGES[i]).map(([i,s])=>({t:STAGES[i].title,p:Math.round(100*s.ok/s.q)})).sort((a,b)=>a.p-b.p)[0];
  const A=(window.Aamal&&Aamal.d)||{};
  return {days,q,ok,acc:q?Math.round(100*ok/q):0,active,prayN,wirdN,weak,
    done:STAGES.filter(s=>state.stars[s.id]>0).length,stars:Object.values(state.stars).reduce((a,b)=>a+b,0),
    miss:Object.keys(state.miss||{}).length,streak:(state.wird&&state.wird.streak)||0,
    hifz:Object.keys(A.surOk||{}).length,qisas:window.Qisas?Object.keys(Qisas.done).length:0,sal:A.sal||0,tas:A.tas||0,name:(window.myName&&myName())||state.nick||state.name||'طفلكم'}}

/* (v26.7) «ميادين النصر» في تقرير الأهل: ماذا تعلّم طفلكم من غزوات النبيّ ﷺ */
const MYV=[['badr','بدر','💧','الشورى والأخذ بالمشورة'],['uhud','أُحُد','🛡️','طاعة القائد والثبات'],['khandaq','الخندق','⛏️','التعاون والتخطيط'],
  ['khaybar','خيبر','🚩','الصبر والثقة بالقائد'],['hunayn','حُنَين','📣','لا نغترّ بالكثرة، والرجوع بعد الخطأ'],['fath','فتح مكة','🕊️','الرحمة والعفو']];
function myd(){const S=window.Maydan&&Maydan.summary&&Maydan.summary();if(!S)return null;const st={};String(S.ms||'').split(',').forEach(x=>{const [k,n]=x.split(':');if(k)st[k]=n|0});return {st,mn:S.mn,mh:S.mh,mt:S.mt}}
function mydHTML(){const m=myd(),age=window.AppAge?AppAge.age:0;
  if(!m||!m.mn)return `<div class="prow"><span>⚔️ ميادين النصر</span><b>${age&&age<9?'من ٩ سنين فما فوق':'لم يلعبها بعد'}</b></div>`;
  return `<div style="margin:8px 0 4px;font-weight:800;color:#8a5a00">⚔️ ما تعلّمه من غزوات النبيّ ﷺ («ميادين النصر»)</div>`+
    MYV.map(([k,n,e,v])=>`<div class="prow"><span>${e} ${n}: ${v}</span><b>${m.st[k]?'⭐'.repeat(m.st[k]):'—'}</b></div>`).join('')+
    `<div class="prow"><span>🃏 بطاقات الأبطال التي جمعها</span><b>${ar(m.mh)}</b></div>`+(m.mt?`<div class="prow"><span>آخر مرة لعبها</span><b>${new Date(m.mt).toLocaleDateString('ar-IQ')}</b></div>`:'')+
    `<div class="ptip" style="background:#fff6e2">• اسألوه: ماذا فعل الحُباب يوم بدر؟ ولماذا لم ينتصر المسلمون في أُحُد؟ الحديث معه عن القصة يثبّت الدرس 🌱</div>`}
function text(d){
  const m=myd(),mt=m&&m.mn?`• ميادين النصر: ⭐ ${ar(m.mn)} — تعلّم: ${MYV.filter(x=>m.st[x[0]]).map(x=>x[3]).join('، ')}\n`:'';
  return `تقرير «جنّتي الصغيرة» لهذا الأسبوع 🌙\nالطفل: ${d.name}\n`+mt+
    `• أيام النشاط: ${ar(d.active)} من ٧\n• الأسئلة: ${ar(d.q)} (الصحيح ${ar(d.acc)}٪)\n• أيام الورد اليومي: ${ar(d.wirdN)}\n• الصلوات المسجّلة: ${ar(d.prayN)}\n`+
    `• المراحل المكتملة: ${ar(d.done)} من ${ar(STAGES.length)}\n• سور محفوظة: ${ar(d.hifz)}\n`+(d.weak?`• يحتاج مراجعة: ${d.weak.t}\n`:'');
}
function tips(d){
  const t=[];
  if(!d.active)t.push('لم يفتح التطبيق هذا الأسبوع. ١٠ دقائق كل يوم تكفي، اجلسوا معه مرة وشجّعوه 🌱');
  else if(d.active<4)t.push('نشاطه قليل هذا الأسبوع ('+ar(d.active)+' من ٧ أيام). ذكّروه بالورد اليومي قبل النوم 🌙');
  else t.push('ما شاء الله، مواظب على التعلّم. اشكروه وامدحوا جهده 🌟');
  if(d.q>=10&&d.acc<60)t.push('أخطأ بأسئلة كثيرة. اقرؤوا معه الدرس من الكتاب ثم ليجرّب «أراجع أخطائي» 📖');
  if(d.weak)t.push('أضعف مرحلة عنده: «'+esc2(d.weak.t)+'». راجعوها معه بهدوء.');
  if(d.prayN==0)t.push('لم يسجّل صلوات هذا الأسبوع. يمكنكم تشجيعه على «سجلّ صلاتي».');
  return t;
}
/* v34.6 صفحة الأهل بملء شاشة الموبايل: واجهة مرتّبة بمربعات، وتفاصيل التقرير داخل «📊 تقرير الأسبوع» فقط */
const LIB='https://alaa1981q-droid.github.io/usool-deeni/maktaba/',WEB='https://alaa1981q-droid.github.io/usool-deeni/mawqi/';
const pHead=(t,sub,back)=>`<div class="phd">${back?'<button class="phx" id="pgBack" aria-label="رجوع">→</button>':'<button class="phx" data-close aria-label="إغلاق">✕</button>'}<div class="pht"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div><span class="phe">👨‍👩‍👧</span></div>`;
function home(){
  const d=data(),gps=window.Adhan&&Adhan.gps,low=window.isLow&&isLow();
  modal(`<div id="pgFull">${pHead('صفحة الأهل','لمتابعة '+esc2(d.name)+' وإعدادات التطبيق')}
    <button class="prep" id="pgRep"><span class="pi">📊</span><span class="pt"><b>تقرير ${esc2(d.name)} هذا الأسبوع</b><small>النشاط، الأسئلة، الصلاة، الحفظ، ونصائح لكم</small></span><span class="pa">‹</span></button>
    <div class="psec">🌱 لطفلي</div>
    <div class="pgrid">
      <button class="ptile" id="pgTask" style="--c:#fff4d6;--d:#efd48a"><span>📝</span>مهمة لطفلي<small>اكتبوا له مهمة اليوم</small></button>
      <button class="ptile" id="pgRem" style="--c:#e5f0fd;--d:#b4cdee"><span>🔔</span>تذكير يومي<small>بوقت يناسبكم</small></button>
      <button class="ptile wide" id="pgMdh" style="--c:#e3f6e9;--d:#a9dcb8"><span>🕌</span>طريقة صلاة العائلة: المذهب ${mName()}<small>الوضوء والصلاة والأسئلة على طريقة عائلتكم ✏️</small></button>
    </div>
    <div class="psec">📖 للكبار</div>
    <button class="prep" id="pgKib" style="background:linear-gradient(160deg,#3a5fb0,#24336e);box-shadow:0 5px 0 #18224d,0 10px 16px #0003"><span class="pi">📖</span><span class="pt"><b>دروس في العقيدة</b><small>11 فصلًا تشرح الأصول الخمسة — اقرؤوها من هنا</small></span><span class="pa">‹</span></button>
    <div class="psec">⚙️ الإعدادات</div>
    <div class="plist">
      <button class="psw" id="pgGps"><span class="pi">📍</span><span class="pt"><b>تحديد المدينة تلقائيًا (GPS)</b><small>لأوقات الصلاة والقبلة أينما سافرتم</small></span><i class="${gps?'on':''}">${gps?'شغّال':'مطفأ'}</i></button>
      <button class="psw" id="pgLow"><span class="pi">📱</span><span class="pt"><b>وضع التلفونات البسيطة</b><small>إذا التطبيق يعلّق: يخفّف الحركات</small></span><i class="${low?'on':''}">${low?'شغّال':'مطفأ'}</i></button>
    </div>
    <div class="psec">🔗 تابعونا</div>
    <div id="pgYt"></div>
    <div class="pgrid">
      <a class="plk" href="https://www.youtube.com/@jannati-kids" target="_blank" rel="noopener" style="--g:#ff5a4f,#e2231a;--s:#a5140e"><span>📺</span>قناتنا على YouTube<small>شرح التطبيق ودروس الكتاب</small></a>
      <a class="plk" href="${LIB}" target="_blank" rel="noopener" style="--g:#24336e,#0d1530;--s:#050a1c;color:#e3bf6a"><span>📚</span>مكتبة الشيخ<small>كتب للقراءة والتحميل مجانًا</small></a>
      <a class="plk" href="${WEB}" target="_blank" rel="noopener" style="--g:#3bb46e,#1f8a4c;--s:#14603a"><span>🌐</span>موقع الشيخ<small>دروس وأعمال الشيخ</small></a>
      <a class="plk" href="https://www.instagram.com/alaa.almotory" target="_blank" rel="noopener" style="--g:#f9a03f,#e1306c 55%,#8a3ab9;--s:#8e1f50"><span>📸</span>انستغرام<small>alaa.almotory</small></a>
      <a class="plk wide" href="https://www.tiktok.com/@jannati_iq.5" target="_blank" rel="noopener" style="--g:#3a3a3a,#111;--s:#000"><span>🎵</span>تيك توك<small>jannati_iq.5</small></a>
    </div>
    <a href="privacy.html" target="_blank" rel="noopener" class="ppriv">🔒 سياسة الخصوصية</a>
    <div class="nav"><button class="btn sec" data-close>إغلاق</button></div></div>`,
    ()=>{$('#modalIn').scrollTop=0;ytLast();$('#pgRep').onclick=report;$('#pgKib').onclick=kibar;$('#pgMdh').onclick=()=>mPick(home);$('#pgTask').onclick=()=>{if(window.Hamas)Hamas.parentTask()};$('#pgRem').onclick=()=>{if(window.Hamas)Hamas.reminder()};
      $('#pgGps').onclick=()=>{if(window.Adhan)Adhan.gpsAsk(null,1)};
      $('#pgLow').onclick=()=>{const on=!(window.isLow&&isLow());try{localStorage.setItem('jannah_lowfx',on?'1':'0');localStorage.removeItem('usul5_m3lite')}catch(e){}
        document.documentElement.classList.toggle('lowfx',on);const i=$('#pgLow i');i.textContent=on?'شغّال':'مطفأ';i.className=on?'on':''}})}
/* v40.0 (owner): «للكبار» — دروس في العقيدة (11 فصلًا، موقع الشيخ) تُقرأ من الرابط، لا PDF. كل فصل يفتح الموقع على الدرس نفسه (#aqida-N). */
const AQD=['الدين بين الأصول والفروع','إثبات وجود الله تعالى','التوحيد','التوحيد والعبادة','معرفة المعبود وعوالم الوجود','الواحد والأحد','الوحدانية بين الكفر والشرك','العدل','النبوّة','الإمامة','المعاد'];
function kibar(){
  modal(`<div id="pgFull">${pHead('📖 دروس في العقيدة','للكبار — شرح الأصول الخمسة، تأليف الشيخ علاء المطوري',1)}
    <div class="pkb">اقرؤوها من هنا مباشرة، ما تحتاج تحميل. اضغط على أي فصل فينفتح في موقع الشيخ، وبيه «التالي» و«السابق».</div>
    <div class="plist">${AQD.map((t,i)=>`<a class="pls" href="${WEB}#aqida-${i+1}" target="_blank" rel="noopener"><span class="pn">${i+1}</span><b>${t}</b><span class="pa">‹</span></a>`).join('')}</div>
    <div class="nav"><button class="btn sec" id="pgBack2">رجوع</button></div></div>`,
    ()=>{$('#modalIn').scrollTop=0;$('#pgBack').onclick=home;$('#pgBack2').onclick=home})}
function report(){
  const d=data(),mx=Math.max(1,...d.days.map(x=>x.q));
  const row=(a,b)=>`<div class="prow"><span>${a}</span><b>${b}</b></div>`;
  modal(`<div id="pgFull">${pHead('تقرير '+esc2(d.name),'آخر ٧ أيام',1)}
    <div class="pstats">
      <div style="--c:#e3f6e9;--d:#1fa463"><b>${ar(d.active)}<small>/٧</small></b>أيام النشاط</div>
      <div style="--c:#e5f0fd;--d:#2f6fc0"><b>${ar(d.q)}</b>سؤال أجاب عنه</div>
      <div style="--c:#fff4d6;--d:#b9851a"><b>${d.q?ar(d.acc)+'٪':'—'}</b>إجابات صحيحة</div>
      <div style="--c:#efe8fb;--d:#7a52c7"><b>${ar(d.prayN)}</b>صلاة مسجّلة</div>
    </div>
    <div class="pcard"><div class="pct">📈 عدد الأسئلة كل يوم</div>
      <div class="pbars" dir="ltr">${d.days.map(x=>`<span class="${x.q?'on':''}"><i style="height:${Math.round(8+x.q/mx*52)}px"></i>${x.q?ar(x.q):''}<small>${x.n}</small></span>`).join('')}</div></div>
    <div class="ptip"><b>💡 نصائح لكم</b><br>${tips(d).map(x=>'• '+x).join('<br>')}</div>
    <div class="pcard"><div class="pct">📖 التعلّم</div>
      ${row('المراحل المكتملة',ar(d.done)+' من '+ar(STAGES.length))}${row('سور محفوظة',ar(d.hifz))}${row('قصص أنبياء قرأها',ar(d.qisas))}${row('أسئلة تنتظر المراجعة',ar(d.miss))}</div>
    <div class="pcard"><div class="pct">🤲 العبادة والذكر</div>
      ${row('أيام الورد اليومي',ar(d.wirdN)+' من ٧')}${row('أيام متتالية بالورد',ar(d.streak))}${window.Hijab&&Hijab.girl()?row('🧕 أيام مهمة الحجاب',ar(Hijab.st.n|0)):''}${row('الصلاة على النبي (المجموع)',ar(d.sal))}${row('التسبيح (المجموع)',ar(d.tas))}</div>
    <div class="pcard">${mydHTML()}</div>
    <p class="pnote">الأرقام محفوظة على هذا الجهاز فقط، وتبدأ من يوم تحديث التطبيق.</p>
    <div class="nav"><button class="btn gold" id="pgSend">📤 أرسل التقرير</button><button class="btn sec" id="pgBack2">رجوع</button></div></div>`,
    ()=>{$('#modalIn').scrollTop=0;$('#pgBack').onclick=home;$('#pgBack2').onclick=home;$('#pgSend').onclick=()=>{const t=text(d);
      if(navigator.share)navigator.share({text:t}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}})}
function gate(next){
  const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);
  modal(`<div style="font-size:46px">👨‍👩‍👧</div><h3 style="margin:2px 0">للأهل فقط</h3><p>اكتب الجواب حتى تكمل:<br><b style="font-size:24px">${ar(a)} × ${ar(b)} = ؟</b></p>
    <div class="pgate"><input id="pgIn" inputmode="numeric" autocomplete="off"></div><div class="fb" id="pgMsg"></div>
    <div class="nav"><button class="btn gold" id="pgOk">افتح</button><button class="btn sec" data-close>رجوع</button></div>`,
    ()=>{const go=()=>{const v=String($('#pgIn').value).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).trim();
      if(+v===a*b){closeModal();typeof next=='function'?setTimeout(next,60):home()}else{$('#pgMsg').className='fb bad';$('#pgMsg').textContent='جواب غير صحيح، جرّب مرة ثانية'}};
      $('#pgOk').onclick=go;$('#pgIn').onkeydown=e=>{if(e.key=='Enter')go()}})}
const btn=document.createElement('button');btn.className='link-btn';btn.id='parentBtn';btn.textContent='👨‍👩‍👧 للأهل';btn.onclick=gate;
const foot=document.querySelector('#home .footer-links');if(foot)foot.appendChild(btn);
/* v28.9 الشيخ: «الأب لازم يعرف أكو مذاهب» — شريط للأهل تحت الواجهة حتى يختاروا طريقة صلاة العائلة (أو «لاحقًا» ٣ أيام) */
const mnCss=document.createElement('style');mnCss.textContent=`#mdhNote{grid-column:1/-1;display:flex;align-items:center;gap:10px;width:100%;font:inherit;text-align:right;cursor:pointer;padding:9px 12px;border-radius:18px;color:#0b4d31;
 border:2px solid #1fa463;background:linear-gradient(160deg,#fff,#e6f6ec);box-shadow:0 4px 0 #9fd3aa,0 8px 16px rgba(31,164,99,.15),inset 0 2px 0 #fff;margin:0 0 8px}
#mdhNote .e{font-size:30px;flex:none}#mdhNote .t{flex:1;min-width:0}#mdhNote b{display:block;font-size:15.5px}#mdhNote small{display:block;font-size:12.5px;font-weight:700;color:#2d6a4b;line-height:1.6}#mdhNote.sm{padding:6px 12px}#mdhNote.sm .e{font-size:24px}#mdhNote.sm b{font-size:14px}#mdhNote.sm small{font-size:12px}
#mdhNote .x{flex:none;border:0;background:#fff;border-radius:10px;padding:4px 8px;font:inherit;font-size:12px;font-weight:800;color:#6b7c72;box-shadow:0 2px 0 #cfe3d6}`;
document.head.appendChild(mnCss);
function mNote(){let el=document.getElementById('mdhNote');const later=+(localStorage.getItem('usul5_mdhLater')||0);
  const h=document.querySelector('#home .hero');if(!h)return;
  if(!el){el=document.createElement('div');el.id='mdhNote';el.setAttribute('role','button')}
  if(el.previousElementSibling!==h)h.after(el);
  const sm=!!state.mdh||Date.now()<later,k=sm?'s'+mGet():'f';if(el.dataset.k===k)return;el.dataset.k=k;el.classList.toggle('sm',sm);
  el.innerHTML=sm?`<span class="e">🕌</span><span class="t"><b>التطبيق لكل المذاهب الإسلامية الخمسة</b><small>للأهل: اختر المذهب</small></span>`
   :`<span class="e">🕌</span><span class="t"><b>للأهل: التطبيق لكل المذاهب الإسلامية</b><small>الجعفري، الحنفي، المالكي، الشافعي، الحنبلي — اضغطوا هنا واختاروا طريقة عائلتكم، فتتغيّر الدروس والوضوء والصلاة والأسئلة.</small></span><button class="x" aria-label="لاحقًا">لاحقًا</button>`;
  el.onclick=e=>{if(e.target.closest('.x')){e.stopPropagation();localStorage.setItem('usul5_mdhLater',Date.now()+3*864e5);mNote();return}
    gate(()=>mPick(()=>{el.dataset.k='';mNote()}))}}
setTimeout(mNote,1200);setInterval(mNote,4000);
window.Parent={home,report,gate,mNote};
})();
