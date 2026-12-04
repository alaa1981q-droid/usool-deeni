# (v31.7) طقس حقيقي مُرصَد (METAR من المطارات) لمدن التطبيق — يشغّله .github/workflows/wx.yml كل ٢٠ دقيقة
# ويكتب wx.json في فرع wx، والتطبيق يقرؤه من raw.githubusercontent.com (يسمح بالقراءة من المتصفح).
import json, math, re, sys, time, urllib.request
src = open('adhan.js', encoding='utf-8').read()
C = [(float(a), float(b)) for a, b in re.findall(r"\['[a-z0-9_]+','[^']+',(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\]", src)]
cells = sorted({(math.floor(la / 4), math.floor(lo / 4)) for la, lo in C})
def km(a, b, c, d):
    p = math.pi / 180
    h = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))
def cover(m):
    raw = m.get('rawOb') or ''
    if re.search(r'\b(CAVOK|CLR|SKC|NSC|NCD)\b', raw): return 0
    v = {'FEW': 20, 'SCT': 45, 'BKN': 75, 'OVC': 100, 'OVX': 100, 'VV': 100}
    cs = [v.get(c.get('cover'), 0) for c in (m.get('clouds') or []) if isinstance(c, dict)]
    return max(cs) if cs else 0
def kind(m):
    w = (m.get('wxString') or '').split()
    w = [t for t in w if not t.startswith('VC')]  # VC = في المنطقة القريبة، لا فوق المحطة
    s = ' '.join(w)
    if re.search(r'SN|SG|PL', s): return 's'
    if 'TS' in s and re.search(r'RA|SH|GR|DZ', s): return 't'
    if re.search(r'RA|DZ|SH|GR|GS|UP', s): return 'r'
    return ''
def recent(m):
    return 1 if re.search(r'\bRE(TS|SH|RA|DZ|SN)', m.get('rawOb') or '') else 0
st = {}
for la, lo in cells:
    b = f"{la*4-1},{lo*4-1},{la*4+5},{lo*4+5}"
    for k in range(3):
        try:
            r = urllib.request.urlopen(urllib.request.Request(
                f"https://aviationweather.gov/api/data/metar?bbox={b}&format=json",
                headers={'User-Agent': 'jannati-weather/1.0'}), timeout=60)
            txt = r.read().decode() or '[]'
            for m in json.loads(txt):
                i, t = m.get('icaoId'), m.get('obsTime') or 0
                if i and m.get('lat') is not None and (i not in st or st[i]['obsTime'] < t): st[i] = m
            break
        except Exception as e:
            print('retry', b, e, file=sys.stderr); time.sleep(3)
    time.sleep(.7)
out = []
for m in st.values():
    la, lo = m['lat'], m['lon']
    if not any(km(la, lo, a, b) < 70 for a, b in C): continue
    tp = m.get('temp')
    out.append([round(la, 3), round(lo, 3), int(m['obsTime']), kind(m), cover(m),
                round(tp) if isinstance(tp, (int, float)) else None, recent(m), m['icaoId']])
json.dump({'t': int(time.time()), 's': out}, open('wx.json', 'w'), separators=(',', ':'))
print(len(C), 'cities', len(cells), 'cells', len(st), 'stations', len(out), 'kept')
