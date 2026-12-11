/* 📚 قصص الأنبياء للصغار: قصة قصيرة لكل نبي، مشاهد مرسومة بلا وجوه (رموز وألوان فقط)، ثم ٣ أسئلة وجائزة 💎.
   المحتوى كتبه المساعد للمراجعة وليس من الكتاب: لا يظهر للأطفال إلا ما وافق عليه الشيخ (حقل ok:true).
   لا آيات في المتن حاليًا. إن أُضيفت آية فتُنقل حرفيًا من المصحف بعد تدقيق الشيخ. */
(function(){
const QKEY='usul5_qisas_v1';
let qs={done:{}};try{const s=JSON.parse(localStorage.getItem(QKEY)||'null');if(s&&s.done)qs=s}catch(e){}
const qsave=()=>{try{localStorage.setItem(QKEY,JSON.stringify(qs))}catch(e){}};
const boy=()=>!window.Cups||Cups.sex!='g';

/* مشهد: خلفية متدرّجة + رموز (رمز، x، y، حجم) على لوحة ٣٠٠×١٦٠ */
function art(c1,c2,items){return `<svg viewBox="0 0 300 160" class="qsart" role="img" aria-hidden="true"><defs><linearGradient id="g${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <rect width="300" height="160" rx="18" fill="url(#g${c1.slice(1)})"/>${items.map(([e,x,y,s])=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`).join('')}</svg>`}

const STORIES=[
 {id:'adam',k:1,n:'آدم',e:'🌍',col:'#8a5a2b',ok:true,
  scenes:[
   {a:art('#7ec8f5','#d9f0ff',[['☀️',250,45,40],['☁️',60,50,44],['🌍',150,115,70],['⭐',100,30,18],['🌊',40,140,34],['🌳',260,140,34]]),
    t:'خلق الله كل شيء جميل: السماء والأرض والشمس والنجوم والبحار والأشجار. وكل ما في الكون يسبّح الله ويطيعه.'},
   {a:art('#ffe29a','#fff6d8',[['✨',80,60,34],['✨',220,50,30],['🌍',150,110,64],['🌿',60,140,32],['🌿',240,140,32]]),
    t:'وأراد الله أن يجعل في الأرض إنسانًا يعمّرها ويكون خليفةً فيها، وأخبر الملائكة بذلك.'},
   {a:art('#d9b38c','#f4e4d2',[['🟤',150,110,60],['✨',90,50,30],['✨',210,55,30],['💧',60,120,30],['🌱',240,130,36]]),
    t:'فخلق الله آدم من طين، ونفخ فيه من روحه، فصار إنسانًا يسمع ويرى ويفكّر ويتكلّم.'},
   {a:art('#b9e6c4','#eafaf0',[['📚',70,60,38],['💡',150,50,38],['🐘',60,130,40],['🦁',130,135,36],['🌳',200,130,38],['🌊',260,135,36]]),
    t:'وعلّم الله آدم أسماء الأشياء كلّها. فعرف الملائكة أن العلم نعمة كبيرة، وأن الله هو العليم الحكيم.'},
   {a:art('#2b2d6e','#5a4a9a',[['🌙',240,40,36],['✨',70,50,26],['🔥',90,125,56],['🚫',200,115,48]]),
    t:'وأمر الله الملائكة أن يسجدوا لآدم تكريمًا له، فأطاعوا كلّهم. أمّا إبليس فتكبّر وقال: أنا خير منه! فعصى أمر الله، فطرده الله من رحمته. فلنتعلّم أن التكبّر يُبعدنا عن الله.'},
   {a:art('#9fe0a8','#e6f8d9',[['🌴',50,70,44],['⛲',150,60,40],['🦋',230,60,30],['🌳',90,135,46],['🍎',150,135,36],['🚫',215,135,34]]),
    t:'وسكن آدم وزوجته حوّاء في الجنة، وكان لهما فيها كل ما يحبّان، ونصحهما الله ألا يقتربا من شجرة واحدة. فوسوس لهما إبليس وهو يريد أن يُحزنهما، فنسيا نصيحة ربّهما.'},
   {a:art('#8fb8e8','#e4f0ff',[['🤲',150,95,64],['🌧️',70,45,38],['🌈',230,60,40],['💚',150,145,28]]),
    t:'فحزن آدم وحوّاء، وطلبا من الله أن يغفر لهما، وقبل الله توبتهما لأنه التوّاب الرحيم.'},
   {a:art('#ffd0a0','#fff0dc',[['🏔️',70,75,50],['🌅',230,60,46],['🌾',60,140,36],['🏡',150,130,46],['🌳',250,140,36]]),
    t:'ثم عاش آدم وحوّاء على الأرض، وعلّم آدم أولاده الخير وعبادة الله. ومن قصّته نتعلّم: نطلب العلم، ولا نتكبّر، وإذا أخطأنا نتوب ونعتذر ونرجع إلى الله.'}],
  q:[{q:'من الذي رفض السجود لآدم تكبّرًا؟',o:['جبريل','إبليس','حوّاء'],a:1},
     {q:'ماذا علّم الله آدم؟',o:['أسماء الأشياء كلّها','الطيران','بناء السفن'],a:0},
     {q:'ماذا نفعل إذا أخطأنا؟',o:['نُخفي الخطأ','نغضب','نتوب ونعتذر ونرجع إلى الله'],a:2}]},
 {id:'nuh',k:3,n:'نوح',e:'🚢',col:'#2f6fd0',ok:true,
  scenes:[
   {a:art('#ffd9a8','#fff1dc',[['🏘️',150,100,60],['🗿',60,125,40],['🗿',240,125,40],['☀️',250,40,32]]),
    t:'كان قوم نوح يعبدون تماثيل من حجر لا تسمع ولا تنفع. فأرسل الله إليهم نوحًا ليقول لهم: اعبدوا الله وحده، فهو خالقكم ورازقكم.'},
   {a:art('#b9d8f5','#eaf4ff',[['📣',80,95,48],['⏳',220,95,48],['🌿',150,140,34],['☁️',150,40,40]]),
    t:'دعا نوح قومه سنين طويلة جدًا، بالليل وبالنهار، بلطف وصبر. فآمن به قليلون، وأمّا أكثرهم فسخروا منه وأعرضوا.'},
   {a:art('#c9e8c0','#f0fbea',[['🪵',70,120,46],['🔨',150,105,46],['🪚',230,120,42],['🌲',40,60,40],['🌲',265,60,40]]),
    t:'ثم أمر الله نوحًا أن يصنع سفينة كبيرة. فجمع الخشب وبدأ العمل، وكلّما مرّ عليه قومه ضحكوا منه. وهو صابر، لأنه يثق بربّه.'},
   {a:art('#8a9bb0','#c9d3df',[['🌧️',90,55,50],['⛈️',210,55,50],['🌊',150,135,60],['🚢',150,100,44]]),
    t:'وجاء أمر الله، فنزل المطر بقوّة، وفار الماء من الأرض، وصارت الأرض كلّها ماءً.'},
   {a:art('#a7d8f0','#e4f6ff',[['🚢',150,95,70],['🐘',60,140,34],['🐘',90,140,34],['🐑',200,140,34],['🐑',230,140,34],['🕊️',250,50,32]]),
    t:'وحمل نوح في السفينة المؤمنين، وزوجين اثنين من كل نوع من الحيوانات، فنجوا بإذن الله.'},
   {a:art('#e9d5ff','#f8f0ff',[['🌊',150,120,70],['⛰️',60,70,44],['💔',240,70,40]]),
    t:'ونادى نوح ابنه أن يركب معهم، لكنه رفض وقال: سألجأ إلى جبل يحميني! فلا شيء ينجّي إلا أمر الله. فحزن نوح، وتعلّمنا أن الإيمان يكون بالقلب والعمل وليس بالنسب فقط.'},
   {a:art('#ffe9a8','#fff9e0',[['⛰️',150,100,70],['🚢',150,75,38],['☀️',240,40,38],['🕊️',70,50,34]]),
    t:'ثم أمر الله الماء أن ينزل، وتوقف المطر، واستقرّت السفينة على جبل. وخرج نوح ومن معه إلى الأرض الجديدة وهم يشكرون الله.'},
   {a:art('#ffd0a0','#fff0dc',[['🌈',150,70,70],['🌳',60,135,40],['🌷',230,140,34],['🏡',150,135,40]]),
    t:'ومن قصّة نوح نتعلّم: أن نصبر على الدعوة إلى الخير، وألا نتأثر بسخرية الناس إذا كنا على الحق، وأن الله ينصر عباده المؤمنين.'}],
  q:[{q:'ماذا أمر الله نوحًا أن يصنع؟',o:['قصرًا','سفينة','جسرًا'],a:1},
     {q:'ماذا حمل نوح في السفينة؟',o:['المؤمنين وزوجين من كل نوع من الحيوانات','الذهب والفضة فقط','أصنام قومه'],a:0},
     {q:'ماذا نتعلّم من صبر نوح؟',o:['نترك الخير إذا سخر منا الناس','أن نصبر على الحق ولا نتأثر بالسخرية','أن نغضب بسرعة'],a:1}]},
 {id:'ibrahim',k:6,n:'إبراهيم',e:'⭐',col:'#d98a00',ok:true,
  scenes:[
   {a:art('#ffd9a8','#fff1dc',[['🗿',70,110,44],['🗿',150,110,50],['🗿',230,110,44],['🏘️',150,45,36]]),
    t:'عاش إبراهيم بين قوم يعبدون الأصنام. وكان إبراهيم يفكّر ويسأل: كيف تنفعنا حجارة لا تسمع ولا تتكلم؟'},
   {a:art('#1b1f4a','#3a3f8a',[['🌟',70,60,34],['🌙',160,60,40],['☀️',250,50,38],['⛰️',150,140,50]]),
    t:'ونظر إبراهيم إلى الكوكب والقمر والشمس، فرآها كلّها تغيب. فعرف أن الرب الحقيقي هو الله الذي لا يغيب ولا يزول، وهو الذي خلق كل شيء.'},
   {a:art('#ffe0b0','#fff6e6',[['🗿',70,115,36],['🗿',130,115,36],['🔨',200,95,40],['🗿',250,125,56]]),
    t:'وأراد إبراهيم أن يُري قومه أن أصنامهم لا تنفع، فكسّرها وترك الصنم الكبير، وقال لهم: اسألوه! فعرفوا أنه لا يتكلّم.'},
   {a:art('#ff9a52','#ffd9a0',[['🔥',80,115,66],['🔥',150,125,76],['🔥',225,115,66],['🌟',150,45,26]]),
    t:'فغضب القوم وأوقدوا نارًا عظيمة ليحرقوه. ولكن إبراهيم كان واثقًا بالله.'},
   {a:art('#bfe9ff','#f0faff',[['❄️',70,60,34],['🌿',150,115,60],['💚',230,60,34],['❄️',230,125,30]]),
    t:'فأمر الله النار أن تكون بردًا وسلامًا على إبراهيم، فلم تحرقه. ونجّاه الله بقدرته.'},
   {a:art('#ffe9a8','#fff9e0',[['🏜️',150,110,70],['💧',70,120,38],['🌴',240,115,44],['☀️',240,40,32]]),
    t:'ثم عاش إبراهيم في أرض بعيدة، وأسكن ابنه إسماعيل وأمّه هاجر قرب مكّة، فنبع لهما الماء، وصار المكان مباركًا.'},
   {a:art('#d9d2c5','#f4efe6',[['🕋',150,100,70],['🧱',70,135,34],['🧱',230,135,34],['🤲',150,148,26]]),
    t:'وبنى إبراهيم وابنه إسماعيل الكعبة المشرّفة بيتًا لعبادة الله وحده، وهم يدعون الله أن يتقبّل منهم.'},
   {a:art('#ffd0a0','#fff0dc',[['⭐',150,75,60],['🕋',70,135,40],['💚',240,135,36]]),
    t:'ومن قصّة إبراهيم نتعلّم: أن نفكّر ونسأل، ونقول الحق بشجاعة، ونثق بالله في كل حال.'}],
  q:[{q:'ماذا رأى إبراهيم في الكوكب والقمر والشمس؟',o:['أنها لا تنتهي أبدًا','أنها تغيب، فالرب الحقيقي هو الله الذي لا يغيب','أنها آلهة'],a:1},
     {q:'ماذا فعل الله بالنار التي أُلقي فيها إبراهيم؟',o:['جعلها بردًا وسلامًا','زادها اشتعالًا','أطفأها الناس'],a:0},
     {q:'من بنى الكعبة مع إبراهيم؟',o:['نوح','إسماعيل','موسى'],a:1}]},
 {id:'musa',k:14,n:'موسى',e:'🌊',col:'#0e7fa6',ok:true,
  scenes:[
   {a:art('#ffe0b0','#fff6e6',[['🏛️',150,95,70],['👑',70,50,38],['⚔️',240,60,34],['🌴',40,135,36]]),
    t:'كان فرعون ملكًا ظالمًا في مصر، يتكبّر على الناس ويظلم بني إسرائيل ويقول: أنا ربّكم! وكان الناس يخافون منه.'},
   {a:art('#9fd8f0','#e0f4ff',[['🌊',150,125,70],['🧺',150,85,50],['🌿',50,130,34],['🌿',250,130,34]]),
    t:'وولد موسى في ذلك الزمان، فخافت أمّه عليه، وألهمها الله أن تضعه في سلّة صغيرة وتتركها على النهر، ووعدها الله أن يردّه إليها.'},
   {a:art('#ffd9a8','#fff1dc',[['🏛️',150,95,64],['🧺',70,135,36],['💛',240,60,36]]),
    t:'فأخذته أسرة فرعون من النهر، وأحبّوه وربّوه في القصر. ثم ردّه الله إلى أمّه لترضعه، فتحقق وعد الله.'},
   {a:art('#e8c88a','#f8e9c4',[['🏜️',150,105,66],['🐑',70,135,34],['🐑',110,140,30],['⛰️',240,100,50]]),
    t:'وكبر موسى، وخرج من مصر إلى أرض مدين، وعمل راعيًا للأغنام، وتزوّج هناك وعاش مع أهله.'},
   {a:art('#2b2d6e','#5a4a9a',[['⛰️',150,110,70],['🔥',150,80,40],['🌿',70,140,30],['✨',230,55,30]]),
    t:'وفي ليلة رأى موسى نارًا عند الجبل، وسمع نداء الله له، وأخبره الله أنه اختاره نبيًّا، وأمره أن يذهب إلى فرعون ويدعوه إلى الله باللطف.'},
   {a:art('#d9ecc8','#f4fbea',[['🪄',100,100,54],['🐍',200,110,52],['✨',150,50,30],['🌿',40,140,30]]),
    t:'وأعطاه الله معجزات، منها عصاه التي تصبح حيّة بإذن الله. وذهب موسى وأخوه هارون إلى فرعون، لكنه تكبّر ورفض.'},
   {a:art('#7fbfe8','#e6f4ff',[['🌊',70,100,60],['🌊',230,100,60],['🛤️',150,125,52],['✨',150,45,30]]),
    t:'وأمر الله موسى أن يخرج ببني إسرائيل ليلًا. ولما وصلوا إلى البحر، أمره الله أن يضرب البحر بعصاه، فانفلق وصار فيه طريق يابس، فعبروا بسلام.'},
   {a:art('#ffe9a8','#fff9e0',[['☀️',150,60,44],['🌊',150,130,56],['💚',70,70,32],['💚',240,70,32]]),
    t:'ولما لحق فرعون بجنوده غرق في البحر. ومن قصّة موسى نتعلّم: أن الله ينصر المظلوم، وأن الظلم والتكبّر عاقبتهما سيئة، وأن نثق بالله حتى في الأوقات الصعبة.'}],
  q:[{q:'أين وضعت أم موسى ابنها وهو صغير؟',o:['في سلّة على النهر','في قصر فرعون','في الجبل'],a:0},
     {q:'ماذا حدث للبحر عندما ضرب موسى بعصاه؟',o:['جفّ كله','انفلق وصار فيه طريق','فاض على الأرض'],a:1},
     {q:'ماذا تعلّمنا من قصّة موسى؟',o:['أن الظلم ينتصر دائمًا','أن الله ينصر المظلوم','أن نخاف من الظالمين'],a:1}]},
 {id:'yusuf',k:11,n:'يوسف',e:'🌙',col:'#7c4dc4',ok:true,
  scenes:[
   {a:art('#1b1f4a','#4a3f9a',[['🌟',60,50,24],['🌟',100,80,24],['🌟',140,45,24],['🌟',180,85,24],['🌟',220,55,24],['🌙',250,100,34],['☀️',40,110,34]]),
    t:'رأى يوسف في منامه أحد عشر كوكبًا والشمس والقمر ساجدين له. فحكى الرؤيا لأبيه يعقوب، فقال له أبوه: لا تحكها لإخوتك، فقد يحسدونك.'},
   {a:art('#ffd9a8','#fff1dc',[['🏘️',150,95,60],['💛',70,140,34],['💔',240,140,34]]),
    t:'وكان أبوه يحبّه كثيرًا، فغار إخوته منه وقالوا: لنأخذه ونبعده عن أبينا.'},
   {a:art('#6a5a4a','#a89a8a',[['🕳️',150,120,60],['🌿',60,135,30],['🌙',240,45,32]]),
    t:'فأخذوه إلى الصحراء، وألقوه في بئر عميقة، ورجعوا إلى أبيهم وقالوا له كذبًا: أكله الذئب! فحزن يعقوب حزنًا شديدًا وصبر.'},
   {a:art('#ffe0a0','#fff6d8',[['🐪',70,115,48],['🐪',150,115,48],['🐪',230,115,48],['🏜️',150,150,30],['☀️',250,40,32]]),
    t:'ومرّت قافلة بالبئر، فأخرجوا يوسف، وأخذوه إلى مصر، وهناك حفظه الله وجعله في بيت رجل كريم.'},
   {a:art('#7a7a8a','#b5b5c5',[['🏰',150,100,60],['⛓️',70,120,34],['🌙',240,45,32],['🤲',150,148,26]]),
    t:'وعاش يوسف أمينًا صادقًا يخاف الله، وحين ظلموه وسُجن صبر ولم يترك الأمانة. وكان يدعو الناس في السجن إلى عبادة الله وحده.'},
   {a:art('#ffe9a8','#fff9e0',[['🌾',70,110,44],['🐄',150,100,44],['🌾',230,110,44],['💭',150,45,34]]),
    t:'ورأى الملك حلمًا غريبًا، فلم يعرف أحد تفسيره. فأخبره يوسف أن سبع سنين ستأتي فيها خيرات كثيرة ثم سبع سنين جافة، وطلب منهم أن يدّخروا الطعام.'},
   {a:art('#d9ecc8','#f4fbea',[['🏛️',150,95,60],['🌾',70,135,40],['🌾',230,135,40],['💚',150,145,26]]),
    t:'فأعجب الملك بعلمه وأمانته، وجعله مسؤولًا عن مخازن الطعام. وحفظ يوسف الطعام للناس حتى لا يجوعوا.'},
   {a:art('#ffd0a0','#fff0dc',[['💚',150,95,64],['🕊️',70,60,34],['🌹',240,70,32],['🏡',150,142,34]]),
    t:'ثم جاء إخوته يطلبون الطعام، فعرفهم يوسف، وسامحهم وقال: لا لوم عليكم اليوم. واجتمع بأبيه يعقوب، وفرح الجميع. ومن قصّته نتعلّم: الصبر والأمانة والعفو عند المقدرة.'}],
  q:[{q:'ماذا فعل إخوة يوسف به؟',o:['أكرموه','ألقوه في البئر','أخذوه إلى القصر'],a:1},
     {q:'ما الصفة التي ظهرت في يوسف حتى في السجن؟',o:['الأمانة والصبر','الغضب','الكسل'],a:0},
     {q:'ماذا فعل يوسف حين عاد إخوته إليه؟',o:['عاقبهم','تركهم','سامحهم'],a:2}]},
 {id:'muhammad',k:25,n:'محمد صلى الله عليه وآله',sal:(window.Sunna&&Sunna.on)?'صلّى الله عليه وآله وسلم':'صلّى الله عليه وآله',e:'🕌',col:'#0b6b4d',ok:true,
  scenes:[
   {a:art('#ffe0a0','#fff6d8',[['🕋',150,100,66],['🏜️',70,140,34],['🌟',240,50,32],['🌙',70,50,32]]),
    t:'وُلد محمد صلى الله عليه وآله في مكّة المكرّمة. وكان يتيمًا، ربّاه جدّه ثم عمّه أبو طالب بحبّ وعناية.'},
   {a:art('#ffd9a8','#fff1dc',[['🏘️',150,95,56],['🤝',70,140,40],['💛',240,140,36],['⭐',240,50,30]]),
    t:'وعُرف بين الناس بالصادق الأمين، لأنه لا يكذب أبدًا، ويحفظ الأمانات، ويساعد الفقراء ويحسن إلى الجميع.'},
   {a:art('#2b2d6e','#5a4a9a',[['⛰️',150,105,70],['🌙',240,45,34],['✨',70,50,28],['🤲',150,148,26]]),
    t:'وكان يذهب أحيانًا إلى غار حراء في الجبل ليتفكّر ويعبد الله. وفي ليلة مباركة نزل عليه الوحي بالقرآن، وكانت أول كلمة: اقرأ.'},
   {a:art('#d9ecc8','#f4fbea',[['📖',150,95,60],['✨',70,55,30],['✨',230,55,30],['🌿',150,145,28]]),
    t:'فبدأ النبي صلى الله عليه وآله يدعو الناس إلى عبادة الله وحده، وإلى الصدق والعدل والرحمة. فآمن به أناس، وعارضه آخرون وآذوه، وصبر صلى الله عليه وآله.'},
   {a:art('#ffe9a8','#fff9e0',[['🐪',70,115,44],['🏜️',150,140,36],['🌴',230,100,46],['☀️',240,40,32]]),
    t:'ثم هاجر النبي صلى الله عليه وآله من مكّة إلى المدينة المنوّرة، فاستقبله أهلها بالفرح والأناشيد، وصارت المدينة بيت الإسلام.'},
   {a:art('#c9e8c0','#f0fbea',[['🕌',150,100,66],['🤝',70,140,38],['💚',240,140,34],['🌿',240,60,30]]),
    t:'وعلّمنا صلى الله عليه وآله بأخلاقه: أن نكون رحماء، وأن نحبّ الجيران، ونعفو عمّن أخطأ، ونساعد المحتاج، ونتعاون على الخير.'},
   {a:art('#b9d8f5','#eaf4ff',[['🌹',150,100,56],['🤲',70,135,40],['💚',240,135,34],['⭐',150,45,26]]),
    t:'وهو خاتم الأنبياء، وهو رحمة للعالمين. ونحن نحبّه، ونصلّي عليه وعلى آله، ونحاول أن نكون مثله في الصدق والأمانة والرحمة.'}],
  q:[{q:'بماذا عُرف النبي محمد صلى الله عليه وآله بين الناس قبل النبوّة؟',o:['بالصادق الأمين','بالقوي','بالغني'],a:0},
     {q:'أين نزل عليه الوحي أول مرة؟',o:['في غار حراء','في المدينة','في السفينة'],a:0},
     {q:'إلى أي مدينة هاجر النبي صلى الله عليه وآله من مكّة؟',o:['الشام','المدينة المنوّرة','مصر'],a:1}]}];

// (v45.7) أنبياء القرآن الخمسة والعشرون + قصص أهل البيت عليهم السلام (qisas2.js)
const POS=[[150,108,66],[62,52,34],[240,50,34],[252,138,30],[48,138,30]];
const mk=x=>Object.assign({ok:true},x,{scenes:x.scenes.map(c=>c.a?c:{a:art(c.c[0],c.c[1],c.em.map((e,i)=>[e].concat(POS[i]||POS[4]))),t:c.t})});
(window.QISAS_MORE||[]).forEach(x=>STORIES.push(mk(x)));STORIES.sort((p,q)=>(p.k||99)-(q.k||99));
const AHL=(window.QISAS_AHL||[]).map(mk);
const isJ=()=>!(window.Sunna&&Sunna.on); // قصص أهل البيت لأطفال المذهب الجعفري فقط
const ALL=()=>STORIES.concat(isJ()?AHL:[]);
let view='P';
const css=document.createElement('style');
css.textContent=`
.qscard{border-color:#8a5a2b!important;box-shadow:0 5px 0 #e3cfae!important}.qscard .cup{font-size:44px;width:62px;text-align:center;flex:none}
.qshead{text-align:center;background:linear-gradient(180deg,#fff3dc,#fff);border:3px solid #8a5a2b;border-radius:24px;padding:12px 14px;margin-bottom:12px}
.qshead .em{font-size:50px;line-height:1.2}.qshead h2{margin:2px 0;color:#6b4519;font-size:22px}.qshead p{margin:2px 0;font-size:15px;color:var(--muted);line-height:1.7}
.qsgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.qst{background:#fff;border:2px solid #e3cfae;border-radius:18px;padding:14px 8px;text-align:center;color:inherit;box-shadow:0 4px 0 #e3cfae;position:relative}
.qst:active{transform:translateY(3px);box-shadow:0 1px 0 #e3cfae}.qst .e{font-size:40px;display:block}.qst b{font-size:20px;color:#6b4519}.qst small{display:block;color:var(--muted);font-size:13px}
.qst.soon{opacity:.55;box-shadow:none}.qst.done{border-color:var(--gold);background:#fffbef}.qst .ok{position:absolute;top:-8px;left:-6px;font-size:24px}
.qsart{width:100%;display:block;border-radius:18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}
.qstxt{font-size:21px;line-height:2.1;color:#0b3d27;background:#fff;border:2px solid #efe3cc;border-radius:18px;padding:12px 14px;margin:12px 0;text-align:right;font-weight:600}
.qsdots{display:flex;gap:6px;justify-content:center;margin:6px 0}.qsdots i{width:10px;height:10px;border-radius:50%;background:#e3cfae}.qsdots i.on{background:#8a5a2b;transform:scale(1.25)}
.qsopt{display:block;width:100%;text-align:right;background:#fff;border:3px solid var(--line);border-radius:16px;padding:12px 14px;margin:8px 0;font-size:19px;font-weight:700;color:var(--ink)}
.qsopt.ok{background:#e3f7ea;border-color:#1fa463}
.qsec{padding:16px 10px}.qsec b{font-size:22px}.qsinfo{background:linear-gradient(180deg,#eefaf3,#fff);border:2px solid #b9e3cf;border-radius:18px;padding:8px 12px;margin:10px 0 0;box-shadow:0 4px 0 #cdeedd}.qsih{font-weight:800;color:#13603f;font-size:18px;text-align:center;margin-bottom:4px}.qsir{display:flex;gap:8px;justify-content:space-between;align-items:baseline;border-top:1px dashed #cfe9dc;padding:5px 0;font-size:15.5px}.qsir:first-of-type{border-top:0}.qsir span{color:#4d6b5c;flex:none}.qsir b{color:#0b3d27;text-align:left}.qsopt.no{background:#fde7e7;border-color:#d64545}
`;
document.head.appendChild(css);

const sec=document.createElement('section');sec.className='screen';sec.id='qisas';
sec.innerHTML=`<div class="bar"><button class="back" id="qsBack">›</button><div class="ttl" id="qsTitle">📚 قصص الأنبياء</div></div><div id="qsBody" style="flex:1;display:flex;flex-direction:column"></div>`;
document.querySelector('.app').appendChild(sec);
const card=document.createElement('button');card.className='bookcard qscard';card.id='openQisas';
card.innerHTML=`<span class="cup">📚</span><span><b>القصص</b><small id="qsLine">قصص الأنبياء${isJ()?' وأهل البيت عليهم السلام':''}</small></span><span class="go">‹</span>`;
const anchor=$('#openHifz')||$('#openBook');anchor.after(card);
const body=()=>$('#qsBody');
let inStory=false;
function line(){const L=ALL().filter(s=>s.ok),n=L.filter(s=>qs.done[s.id]).length;$('#qsLine').textContent=n?`قرأتَ ${ar(n)} من ${ar(L.length)} قصة. ما شاء الله 🌟`:(isJ()?'قصص الأنبياء وأهل البيت عليهم السلام':'قصص الأنبياء الخمسة والعشرين')}
line();
card.onclick=()=>{isJ()?menu():list('P');show('qisas')};
let inList=false;$('#qsBack').onclick=()=>{if(inStory){list(view)}else if(inList&&isJ()){menu()}else{renderHome&&renderHome();show('home')}};

function menu(){inStory=false;inList=false;$('#qsTitle').textContent='📚 القصص';const c=L=>L.filter(s=>qs.done[s.id]).length;
  body().innerHTML=`<div class="qshead"><div class="em">📚</div><h2>القصص</h2><p>${boy()?'اختر':'اختاري'} القسم 🌷</p></div>
   <div class="qsgrid" style="grid-template-columns:1fr"><button class="qst qsec" data-v="P"><span class="e">🕌</span><b>قصص الأنبياء</b><small>أنبياء القرآن الخمسة والعشرون عليهم السلام · قرأتَ ${ar(c(STORIES))} من ${ar(STORIES.length)}</small></button>
   <button class="qst qsec" data-v="A" style="border-color:#2f8f6a;box-shadow:0 4px 0 #b9e3cf"><span class="e">🌟</span><b>قصص أهل البيت عليهم السلام</b><small>المعصومون: مولد كل إمام وشهادته وشيء من حياته · قرأتَ ${ar(c(AHL))} من ${ar(AHL.length)}</small></button></div>`;
  body().querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>list(b.dataset.v));window.scrollTo(0,0)}
function list(v){v=v==='A'&&isJ()?'A':'P';view=v;inStory=false;inList=true;const LS=v==='A'?AHL:STORIES;$('#qsTitle').textContent=v==='A'?'🌟 قصص أهل البيت':'📚 قصص الأنبياء';
  body().innerHTML=`<div class="qshead"><div class="em">${v==='A'?'🌟':'📚'}</div><h2>${v==='A'?'قصص أهل البيت عليهم السلام':'قصص الأنبياء'}</h2><p>${boy()?'اختر':'اختاري'} قصة، واقرأها، ثم أجب عن ٣ أسئلة واربح 💎</p></div>
   <div class="qsgrid">${LS.map(s=>`<button class="qst ${s.ok?'':'soon'} ${qs.done[s.id]?'done':''}" data-s="${s.id}"><span class="e">${s.e}</span><b>${s.n}</b><small>${s.ok?(qs.done[s.id]?'قرأتها ✓':'ابدأ القصة'):'قريبًا 🔒'}</small>${qs.done[s.id]?'<span class="ok">✅</span>':''}</button>`).join('')}</div>`;
  body().querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=LS.find(x=>x.id==b.dataset.s);if(!s.ok){modal(`<div style="font-size:50px">${s.e}</div><h3 style="margin:4px 0">قصة ${s.n}</h3><p>قريبًا إن شاء الله 🌙</p><div class="nav"><button class="btn gold" data-close>حسنًا</button></div>`);return}read(s,0)});
  window.scrollTo(0,0)}

function infoH(s){const I=s.info,R=(k,v)=>`<div class="qsir"><span>${k}</span><b>${v}</b></div>`;return `<div class="qsinfo"><div class="qsih">${s.e} ${s.n} ${s.sal}</div>${R('🌙 وُلد',I.b)}${R('📍 مكان الولادة',I.bp)}${R(s.id==='a_mahdi'?'🌟 اليوم':(s.id==='a_fatima'?'🕊️ استشهادها':'🕊️ استشهاده'),I.d)}${I.m!=='—'?R('🕌 المرقد',I.m):''}${R('⭐ اللقب',I.l)}</div>`}
function read(s,i){inStory=true;const sc=s.scenes[i],last=i==s.scenes.length-1;$('#qsTitle').textContent=s.e+' قصة '+s.n;view=s.ahl?'A':'P';
  body().innerHTML=`<div class="qsdots">${s.scenes.map((_,k)=>`<i class="${k==i?'on':''}"></i>`).join('')}</div>${sc.a}${(i==0&&s.info)?infoH(s):''}<div class="qstxt">${sc.t}</div>
   <div class="nav">${i?'<button class="btn sec" id="qsPrev">‹ السابق</button>':''}<button class="btn gold" id="qsNext">${last?'الأسئلة 📝':'التالي ›'}</button></div>`;
  if(i)$('#qsPrev').onclick=()=>read(s,i-1);
  $('#qsNext').onclick=()=>{(typeof tone=='function')&&tone(660,.06,'sine',.1);last?quiz(s,0,0):read(s,i+1)};window.scrollTo(0,0)}

function quiz(s,i,score){const q=s.q[i];$('#qsTitle').textContent='📝 أسئلة قصة '+s.n;
  body().innerHTML=`<div class="qsdots">${s.q.map((_,k)=>`<i class="${k==i?'on':''}"></i>`).join('')}</div><div class="qstxt" style="font-size:22px">${q.q}</div>
   ${q.o.map((o,k)=>`<button class="qsopt" data-k="${k}">${o}</button>`).join('')}<div class="fb" id="qsFb"></div>`;
  let locked=false;
  body().querySelectorAll('.qsopt').forEach(b=>b.onclick=()=>{if(locked)return;locked=true;const k=+b.dataset.k,ok=k==q.a;
    b.classList.add(ok?'ok':'no');if(!ok)body().querySelectorAll('.qsopt')[q.a].classList.add('ok');
    $('#qsFb').className='fb '+(ok?'ok':'bad');$('#qsFb').textContent=ok?'أحسنت! 🌟':'الجواب الصحيح باللون الأخضر 💪';
    try{window.onAnswer&&onAnswer({id:'qisas:'+s.id+':'+i,g:1,q:q.q},ok,'qisas')}catch(e){}
    setTimeout(()=>{i+1<s.q.length?quiz(s,i+1,score+(ok?1:0)):finish(s,score+(ok?1:0))},1100)})}

function finish(s,score){inStory=false;const first=!qs.done[s.id];let jw='';qs.nt=new Date().toDateString();qsave();
  if(first){qs.done[s.id]=1;qsave();if(window.Deco&&Deco.addJ){Deco.addJ(10+score*5);jw=`<div class="cupbox win" style="border-color:#9fd3f0;background:linear-gradient(160deg,#eaf6ff,#fff);color:#1d4e9e"><b>💎 +${ar(10+score*5)}</b>جواهر لبيتك في الجنة!</div>`}
    try{window.Aamal&&Aamal.grow('dars')}catch(e){}}
  line();try{typeof tone=='function'&&[523,659,784].forEach((f,k)=>tone(f,.15,'triangle',.14,k*.12))}catch(e){}
  body().innerHTML=`<div class="qshead"><div class="em">${score==s.q.length?'🌟':'👏'}</div><h2>${score==s.q.length?'ما شاء الله! أجبتَ على كل الأسئلة':'أحسنت! ('+ar(score)+' من '+ar(s.q.length)+')'}</h2><p>${boy()?'أنهيتَ':'أنهيتِ'} قصة ${s.n} ${s.sal||'عليه السلام'}</p></div>${jw}
   <div class="nav"><button class="btn gold" id="qsAgain">أقرأها مرة ثانية 📖</button><button class="btn sec" id="qsList">كل القصص</button></div>`;
  $('#qsAgain').onclick=()=>read(s,0);$('#qsList').onclick=()=>list(s.ahl?'A':'P');window.scrollTo(0,0)}
// (v37.5) 🌙 قصة قبل النوم: مهام اليوم (mahami.js) تفتح قصة لم تُقرأ بعد، وتُحسب إذا أنهى قصة اليوم
function open(id){const L=ALL().filter(s=>s.ok),s=L.find(x=>x.id===id)||L.find(x=>!qs.done[x.id])||L[Math.floor(Math.random()*L.length)];if(!s)return;show('qisas');read(s,0)}
window.Qisas={stories:STORIES,get done(){return qs.done},open,get tonight(){return qs.nt===new Date().toDateString()}};
})();
