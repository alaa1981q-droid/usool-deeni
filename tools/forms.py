# للاستعمال: محاكي Firebase (firebase-database-emulator jar) على المنفذ 9111 ثم: python3 tools/forms.py jn database.rules.json t1 — لازم problems=0
# كل نموذج × إدخالات غلط. الاستعمال: forms.py jn|mq ملف_القوانين namespace
import sys,json,urllib.request,urllib.parse,time
app,rf,NS=sys.argv[1:4];B='http://127.0.0.1:9111/';op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
R=json.load(open(rf));EM=json.dumps(R).split("auth.token.email === '")[1].split("'")[0] if app=='mq' else ''
def q(m,p,d=None,u=None):
    tk={'uid':u,'token':{'email':EM if u=='gm' else 'x@x.com','email_verified':True,'auth_time':int(time.time())-100}}
    a='' if u is None else '&auth_variable_override='+urllib.parse.quote(json.dumps(tk))
    r=urllib.request.Request(B+urllib.parse.quote(p)+'.json?ns='+NS+a,None if d is None and m!='PUT' else json.dumps(d).encode(),{'Authorization':'Bearer owner'},method=m)
    try:return op.open(r).status==200
    except urllib.error.HTTPError as e:return False
r=urllib.request.Request(B+'.settings/rules.json?ns='+NS,open(rf).read().encode(),{'Authorization':'Bearer owner'},method='PUT')
try:op.open(r)
except urllib.error.HTTPError as e:print('RULES',e.read().decode()[:600]);sys.exit(1)
TS={'.sv':'timestamp'};L='x'*3000;H='<img src=x>';PH='كلمني 0770 123 4567';PA='٠٧٧٠١٢٣٤٥٦٧';LK='ادخل www.x.com';W='كلام سيئ'
n=[0,0];bad=[]
def F(name,path,meth,good,fields,u,reset=None,extra=()):
    """good لازم يمر، وكل حقل بقيمة غلط لازم ينرفض"""
    def go(b):
        if reset:reset()
        return q(meth,path,b,u)
    n[0]+=1
    if not go(good):bad.append('REFUSED good: '+name)
    for f,vals in fields.items():
        for v in vals:
            b=dict(good)
            if v is None:b.pop(f,None)
            else:b[f]=v
            n[1]+=1
            if go(b):bad.append(f'ALLOWED {name} | {f} = {str(v)[:28]}')
    for lab,b in extra:
        n[1]+=1
        if go(b):bad.append(f'ALLOWED {name} | {lab}')
AV=[W,'abc',H,L,5]
if app=='jn':
    q('PUT','admins/boss',True)
    for k,nm in(('a','علي'),('b','نور')):q('PUT','nicks/'+nm,k);q('PUT','profiles/'+k,{'nick':nm,'av':'👦','tg':1})
    q('PUT','friends/b/a',True);q('PUT','classes/12345',{'n':'الصف','t':'b'})
    D=lambda p:lambda:q('DELETE',p)
    q('PUT','nicks/سعد','a')
    F('اسمي وصورتي','profiles/a','PUT',{'nick':'سعد','av':'~b03','sx':'b','flg':'🇮🇶','tg':TS,'tt':'📚 متفوّق بالعقيدة والصلاة','lv':3},{'nick':[None,'',H,PH,PA,L,7,'نور','انستا@x'],'av':[None]+AV,'flg':[W,H,L],'tt':[H,L,PH,LK,5],'lv':[-1,999,'x']},'a',lambda:q('DELETE','profiles/a'))
    q('PUT','profiles/a',{'nick':'علي','av':'👦','tg':1})
    F('طلب تغيير الاسم','nreq/a','PUT',{'from':'علي','to':'بطل ٧','av':'🧕🏽','t':TS},{'to':[None,H,PH,PA,LK,L,'👑 مدير',5],'from':[None,H,L],'av':AV,'z':[1]},'a',D('nreq/a'))
    F('رسالة للإدارة','msgs/a/154','PUT',{'k':'p','m':'عندي 3 مشاكل بالمرحلة 12 😀','n':'علي','a':'👦','t':TS},{'m':[None,'','x',H,PH,PA,LK,'https://x.y',L,5],'k':[None,L],'n':[None,H,L],'a':AV,'t':[None,'x',9e15],'z':[1]},'a',D('msgs/a'))
    F('إنشاء صف','classes/54321','PUT',{'n':'الصف الثالث - أ','t':'a','ts':1},{'n':[None,'',H,PH,LK,L,5],'t':[None,'b']},'a',D('classes/54321'))
    F('الانضمام لصف','classm/12345/a','PUT',{'n':'علي','a':'👦','x':5,'l':2,'ts':1},{'n':[None,'نور',H],'a':AV,'x':[None,'x']},'a',D('classm/12345'),[])
    n[1]+=1; bad+=['ALLOWED صف غير موجود'] if q('PUT','classm/99999/a',{'n':'علي','x':1},'a') else []
    F('بلاغ','reports/b/a','PUT',{'n':'نور','t':TS},{'n':[None,H,L,5],'t':[None,9e15],'z':[1]},'a',D('reports'))
    F('هدية','gifts/b','POST',{'f':'a','n':'علي','a':'👦','g':'g1','t':TS},{'n':[None,'نور',H],'a':AV,'g':[None,H,L,5],'f':['b',None]},'a')
    F('زيارة','hvisit/b/a','PUT',{'n':'علي','a':'👦','t':TS},{'n':[None,'نور'],'a':AV},'a')
    F('دعوة','invites/b/a','PUT',{'kind':'fr','nick':'علي','av':'👦','t':TS},{'nick':[None,'نور'],'av':[None]+AV,'kind':[L],'room':[L],'t':[None,'x'],'z':[1]},'a')
    F('مسابقة الجمعة','jumua/2026-12-25/a','PUT',{'n':'علي','av':'👦','st':TS},{'n':[None,'نور',H],'av':AV,'st':[None,5],'s':[10],'z':[1]},'a',D('jumua'))
    F('بيتي','houses/a','PUT',{'f':3,'i':'a,b','n':'علي','a':'👦','t':TS},{'f':[None,'x'],'i':[None,L,5],'n':[None,'نور'],'a':AV},'a')
    F('أبطال','leader/155/a','PUT',{'nick':'علي','av':'👦','xp':100,'lv':3,'flg':'🇮🇶','tx':TS},{'nick':['نور',H],'av':AV,'xp':[-1,99999,'x'],'flg':[W,H],'lv':['x',999],'wins':[50]},'a',D('leader'))
    F('عمري ومدينتي','priv/a','PUT',{'by':2016,'cty':'البصرة'},{'by':['x',5,9999],'cty':[H,L,5],'z':[1]},'a')
    F('التذكير','push/a','PUT',{'s':'{}','h':17,'tz':180},{'s':[None,L,5],'h':[None,'x'],'tz':['x'],'z':[1]},'a')
    F('رمز الحفظ','saves/a','PUT',{'d':'{}','t':TS,'v':'48.2'},{'d':[None,5,'x'*800001],'t':['x'],'z':[1]},'a')
    F('غرفة لعب','rooms/r1','PUT',{'host':'a','state':'wait','t':TS,'max':2,'players':{'a':{'nick':'علي','av':'👦','ms':1,'md':'j','on':True}}},{'host':['b',None],'players':[{'a':{'nick':'نور','av':'👦'}},{'a':{'nick':'علي','av':W}}],'z':[1]},'a',D('rooms'))
    q('PUT','rooms/r1',{'host':'a','guest':'b','state':'wait'})
    F('تشجيع','rooms/r1/cheer/a','PUT',{'e':'👏','t':TS},{'e':[None]+AV,'t':[None,'x']},'a')
    A=[('خبر للجميع','news/x',{'title':'a','msg':'b','j':1},{'j':[501,'x',None],'msg':[None,L]}),('هدية المدير','prizes/a/x',{'msg':'a','j':5},{'j':[1001,None],'msg':[None,L]}),('حظر','bans/b',{'until':5},{'until':['x']})]
    for nm,p,g,f in A:
        F(nm,p,'PUT',g,f,'boss',D(p));q('DELETE',p);n[1]+=1
        if q('PUT',p,g,'a'):bad.append('ALLOWED kid does admin: '+nm)
else:
    P={'n':'نور البصرة','b':'علي','sx':'m','ag':40,'l':28,'dy':9,'bl':3,'d':'IQ-1-4','dn':'البصرة — القرنة','j':False,'t':TS,'s':'{}'}
    D=lambda p:lambda:q('DELETE',p)
    F('اسم الشركة والمدير','pub/a','PUT',P,{'n':[None,'',H,PH,PA,LK,L,5],'b':[None,'',H,PH,LK,L,5],'sx':[L,5],'ag':[-1,999,'x'],'l':[0,-5,101,'x',H],'bl':[-1,999,'x'],'dy':[-1,'x'],'d':[L,5],'dn':[L,5],'s':[None,5,'x'*200001],'z':[1]},'a',D('pub/a'))
    q('PUT','pub/a',dict(P,t=1));q('PUT','pub/b',dict(P,n='سومر',b='حسن',t=1))
    C={'u':'a','n':'نور البصرة','b':'علي','x':'سلام','t':TS}
    F('الدردشة','msg/IQ-1-4','POST',C,{'x':[None,'',L,5],'n':[None,'سومر'],'b':[None,'حسن'],'u':[None,'b'],'t':[None,5],'rq':[L,5],'z':[1]},'a')
    B1=dict(C,k='p',v='322',l=28,d='Mozilla')
    F('راسل صاحب اللعبة','fb','POST',B1,{'x':[None,'',L,5],'n':['سومر',H,L],'b':['حسن',L],'u':[None,'b'],'k':[L,5],'v':[L],'l':['x'],'d':[L],'t':[5,'x'],'r':[1],'rp':['رد مزوّر'],'z':[1]},'a')
    n[0]+=3
    if not q('POST','fb',dict(B1,u='new',n='',b=''),'new'):bad.append('REFUSED fb before company')
    q('PUT','fb/m1',dict(B1,t=1))
    if not q('PATCH','fb/m1',{'r':1,'rp':'شكرًا'},'gm'):bad.append('REFUSED admin reply')
    q('PATCH','pub/a',{'n':'اسم جديد'})
    if not q('PATCH','fb/m1',{'r':1,'rp':'تم'},'gm'):bad.append('REFUSED admin reply after rename')
    q('PATCH','pub/a',{'n':'نور البصرة'})
    D1={'f':'a','fn':'نور البصرة','fb':'علي','k':'buy','d':'{}','t':TS}
    F('صفقة','deal/b','POST',D1,{'f':['b',None],'fn':['سومر',None],'fb':['حسن',None],'k':[None,L],'d':[None,'x'*3001,5],'t':[None,'x'],'z':[1]},'a')
    F('المكان','gp/a','PUT',{'ty':'البصرة','ta':'القرنة','p':'البصرة','a':'القرنة','r':'ok','ok':True,'t':TS},{'ty':[L,5],'p':[L],'r':[L,5],'ok':['x'],'z':[1]},'a')
    F('نسخة الحساب','bk/a','PUT',{'t':TS,'l':28,'n':'نور','dy':9,'dv':'d','u':1,'j':'{}'},{'j':[None,5,'x'*900001],'l':['x'],'n':[L],'z':[1]},'a')
    F('حجز الاسم','names/كوثر','PUT','a',{},'a');n[1]+=1
    if q('PUT','names/كوثر','b','b'):bad.append('ALLOWED steal name')
    F('ترتيب','live/rq/a','PUT',{'n':'نور البصرة','b':'علي','l':28,'e':500,'t':TS},{'l':[0,999,'x'],'e':[-1,9e12,'x'],'n':[None,L]},'a')
    F('مكافأة المدير','gift/a','POST',{'a':100,'x':'هلا','t':TS},{'a':[None,-1,50001,'x'],'x':[L,5]},'gm')
    F('إعلان شاشة','ads/idx/x','PUT',{'k':'t','on':True,'x':'اعلان','t':TS},{'k':[None,'z'],'u':['http://x','javascript:1'],'x':[L],'ph':[L],'z':[1]},'gm')
    for p,b in(('gift/a/q',{'a':1}),('ads/idx/q',{'k':'t','on':True}),('bans/b',{'u':0}),('bx/b',0),('alog/q',{'a':'x','t':1})):
        n[1]+=1
        if q('PUT',p,b,'a'):bad.append('ALLOWED player does admin: '+p)
print(f'{app} {rf.split("/")[-1]}: good={n[0]} wrong={n[1]} problems={len(bad)}');print('\n'.join('  '+b for b in bad))
