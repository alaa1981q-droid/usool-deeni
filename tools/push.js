// 🔔 tools/push.js (v37.5) — يشتغل في GitHub Actions كل ~١٠ دقائق (.github/workflows/push.yml).
// يقرأ push/ من Firebase بحساب الخدمة (FIREBASE_SA) ويرسل إشعارات Web Push (VAPID_PRIVATE):
//  - تذكير الصلاة: إذا دخل وقت صلاة خلال آخر ٤٠ دقيقة (الأوقات يحسبها جهاز الطفل لـ١٤ يومًا — tanbih.js).
//  - تذكير يومي: بعد الساعة h بالتوقيت المحلي، مرة في اليوم، فقط إذا لم يفتح الطفل التطبيق اليوم (sn).
// لا يذكر أي مذهب، ولا يرسل أسماء. الاشتراكات المنتهية (404/410) تُحذف.
const admin = require('firebase-admin');
const webpush = require('web-push');

const PUB = 'BNEU3_fwEQo-xUfk4ORPLDtBz0yUI-0OMAYbOELL8vjPfuwntZmZjMYpAmhkSzPHy93CRKwWWrlkTTt1nFbQBuo';
const DB = 'https://usool-deeni-default-rtdb.europe-west1.firebasedatabase.app';
const NAMES = { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
const RMSG = ['🌳 أشجار مدينتك عطشانة، تعال اسقِها!', '📖 وِردك اليومي ينتظرك، ٥ أسئلة فقط', '🏡 بيتك في الجنة يكبر بأعمالك، تعال نكمل',
  '🤲 هل سجّلت صلواتك اليوم؟', '🎁 صندوق اليوم فيه جواهر لك', '🃏 بطاقة جديدة قريبة، اعمل عملًا صالحًا'];
const WIN = 40; // دقائق

// اختبار محلي: node tools/push.js --dry يطبع ما سيُرسل لعيّنة ثابتة بلا Firebase
function plan(v, uid, nowMin) {
  const out = [], k = v.k || {};
  if (v.pr && v.t) for (const p of Object.keys(v.t)) {
    const arr = Array.isArray(v.t[p]) ? v.t[p] : Object.values(v.t[p] || {});
    for (const m of arr) if (m <= nowMin && m > nowMin - WIN && k.p !== p + m)
      out.push({ key: 'p', val: p + m, msg: { t: '🕌 حان وقت صلاة ' + (NAMES[p] || ''), b: 'مسجدك في جنّتي ينتظرك، الصلاة نور 🤍', g: 'pray' } });
  }
  if (v.h >= 0) {
    const loc = new Date((nowMin + (v.tz || 180)) * 6e4); // التوقيت المحلي للطفل
    const day = loc.getUTCFullYear() + '-' + (loc.getUTCMonth() + 1) + '-' + loc.getUTCDate();
    const hr = loc.getUTCHours();
    if (hr >= v.h && hr < v.h + 3 && v.sn !== day && k.d !== day) {
      const doy = Math.floor(Date.UTC(loc.getUTCFullYear(), loc.getUTCMonth(), loc.getUTCDate()) / 864e5);
      out.push({ key: 'd', val: day, msg: { t: 'جنّتي الصغيرة 🌙', b: RMSG[doy % RMSG.length], g: 'daily' } });
    }
  }
  return dedupe(out);
}
// إشعار واحد لكل نوع في كل دورة (آخر صلاة دخلت، والتذكير اليومي)
function dedupe(out) { const m = {}; out.forEach(o => { m[o.key] = o; }); return Object.values(m); }

async function main() {
  const nowMin = Math.floor(Date.now() / 6e4);
  if (process.argv.includes('--dry')) {
    const s = { h: 17, tz: 180, pr: 1, sn: 'x', t: { maghrib: [nowMin - 5], fajr: [nowMin - 600] } };
    console.log(JSON.stringify(plan(s, 'test', nowMin), null, 1));
    return;
  }
  admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA)), databaseURL: DB });
  webpush.setVapidDetails('https://alaa1981q-droid.github.io/usool-deeni/', PUB, process.env.VAPID_PRIVATE);
  const ref = admin.database().ref('push');
  const all = (await ref.get()).val() || {};
  let sent = 0, gone = 0, fail = 0;
  for (const [uid, v] of Object.entries(all)) {
    let todo; try { todo = plan(v, uid, nowMin); } catch (e) { continue; }
    if (!todo.length) continue;
    let sub; try { sub = JSON.parse(v.s); } catch (e) { await ref.child(uid).remove(); gone++; continue; }
    const upd = {}; let dead = false;
    for (const o of todo) {
      try { await webpush.sendNotification(sub, JSON.stringify(o.msg), { TTL: 3600, urgency: 'normal' }); upd['k/' + o.key] = o.val; sent++; }
      catch (e) {
        if (e.statusCode === 404 || e.statusCode === 410) { await ref.child(uid).remove(); gone++; dead = true; break; }
        fail++; upd['k/' + o.key] = o.val; // لا نعيد المحاولة كل ١٠ دقائق
      }
    }
    if (!dead && Object.keys(upd).length) await ref.child(uid).update(upd).catch(() => {});
  }
  console.log(`subs=${Object.keys(all).length} sent=${sent} removed=${gone} failed=${fail}`);
  process.exit(0);
}
main().catch(e => { console.error(e.message); process.exit(1); });
