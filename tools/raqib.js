// 🛰️ (v48.1) مراقب «جنّتي الصغيرة» والتطبيق مغلق: يعمل مع مهمة التذكيرات (push.yml) ويكتب في priv/_raqib {j,t} (المدير فقط يقرؤه).
// نفس أدلة raqib.js. المستودع عام: لا نطبع اسمًا ولا رسالة ولا خطأ مفصّلًا، أعداد فقط.
const fs = require('fs'), path = require('path');
const { hits, dups, old, R, Y } = require('../raqib.js');
const DB = 'https://usool-deeni-default-rtdb.europe-west1.firebasedatabase.app';

// فلتر الأسماء من online.js نفسه حتى لا تصير نسختان مختلفتان
function names() {
  const s = fs.readFileSync(path.join(__dirname, '../online.js'), 'utf8'), a = s.indexOf('const BAD = ['), m = s.indexOf('async function claimNick'), b = s.indexOf('function badNick('), e = s.indexOf('\n  }\n', b);
  if (a < 0 || m < a || b < m || e < b) throw new Error('filter');
  return new Function('NKMAX', s.slice(a, m) + s.slice(b, e + 4) + '\nreturn {key: nickKey, bad: n => /غير لائق/.test(badNick(n, 1) || "")}')(10);
}

async function run(db, now, week) {
  const get = async p => (await db.ref(p).get()).val() || {};
  const C = await get('priv/_raqib');
  if (now - (+C.t || 0) < 50 * 60e3) return 'skip';
  const P = await get('profiles');
  if (!Object.keys(P).length) return 'empty';
  const [L, S, M, A] = await Promise.all(['leader/' + week, 'reports', 'msgs', 'admins'].map(get));
  const { key, bad } = names(), own = {};
  for (const k of Object.keys(dups(P, key)).slice(0, 40)) if (!/[.#$/[\]]/.test(k)) own[k] = (await db.ref('nicks/' + k).get()).val();
  let st = {}; try { st = JSON.parse(C.j) || {}; } catch (e) {}
  const log = (Array.isArray(st.log) ? st.log : []).filter(e => !old(e)), seen = new Set(st.seen || []), ids = Object.keys(P);
  const H = hits(P, { me: Object.keys(A).filter(u => A[u] === true), bad, key, own, L, S, M });
  if (st.n && now - st.nt < 864e5) { const c = ids.length - st.n; if (c >= 25) H.push({ r: 0, u: '*', n: 'حسابات جديدة كثيرة', x: `${c} حسابًا جديدًا خلال أقل من يوم (${new Date(now).toISOString().slice(0, 10)})` }); }
  if (!st.n || now - st.nt >= 864e5) { st.n = ids.length; st.nt = now; }
  let fresh = 0;
  for (const h of H) { const k = h.u === '*' ? '*|' + new Date(now).toISOString().slice(0, 10) : h.u + '|' + h.x; if (seen.has(k)) continue; seen.add(k); log.unshift({ k, a: h.r ? R : Y, n: h.n, x: h.x, t: now }); fresh++; }
  await db.ref('priv/_raqib').set({ t: now, j: JSON.stringify({ log: log.slice(0, 200), seen: [...seen].slice(-3000), n: st.n, nt: st.nt }) });
  return `accounts=${ids.length} new=${fresh}`;
}
module.exports = { run, names };

if (require.main === module) (async () => {
  const admin = require('firebase-admin');
  admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA)), databaseURL: DB });
  console.log(await run(admin.database(), Date.now(), Math.floor((Date.now() - Date.UTC(2024, 0, 5)) / (7 * 864e5))));
  process.exit(0);
})().catch(() => { console.error('watch failed'); process.exit(1); });
