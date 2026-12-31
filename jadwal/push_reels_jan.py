"""Reels 4–10 Januari 2027, HANYA IG @prestamaedu.id. Anti-dobel per slot. Disetujui angga 31 Des 2026.
python3 push_reels_jan.py [--kirim]   (tanpa --kirim: hanya cek)"""
import sys, json, os, re
from datetime import datetime, timezone
J = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(J); sys.path.insert(0, R + '/src')
from repliz_prestama import upload, req, ACC
LOG = J + '/repliz-ids.json'
JAM = {'tn03': '2027-01-04T12:00', 'kk01': '2027-01-05T18:30', 'bs05': '2027-01-07T12:00', 'st01': '2027-01-08T18:30', 'tk03': '2027-01-09T18:30', 'cl01': '2027-01-10T18:30'}
md = open(J + '/REELS-JANUARI.md').read().split('\n## ')[1:]; PLAN = []
for s in md:
    kepala, isi = s.split('\n', 1); v, c = re.search(r'`(output/video/\S+?)`.*`(output/cover-reels/cover-(?:\w+)\.jpg)`', isi).groups()
    ep = c.split('cover-')[-1][:-4]; cap = isi.split('\n', 1)[1]
    cap = re.sub(r'\n\(Jawaban untuk balas komentar.*?\)\n?', '\n', cap).strip()
    d = datetime.fromisoformat(JAM[ep]); assert f"{d.day} Jan · {d:%H.%M} WIB" in kepala, kepala
    PLAN.append((JAM[ep], ep, kepala, f'{R}/{v}', f'{R}/{c}', cap))
assert len(PLAN) == 6
def ada():
    o, page = {}, 1
    while True:
        d = req('GET', f'/schedule?page={page}&limit=100')
        for x in d['docs']:
            if x.get('accountId') == ACC: o[x['scheduleAt'][:16]] = x
        if not d.get('hasNextPage'): return o
        page += 1
utc = lambda w: datetime.fromisoformat(w + ':00+07:00').astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M')
E = ada(); print('jadwal Prestama mulai 1 Jan:', [(k, x.get('type'), x.get('status')) for k, x in sorted(E.items()) if k >= '2026-12-31'])
reel = next((x for x in E.values() if x.get('type') == 'reel'), None); print('contoh reel lama:', json.dumps({k: v for k, v in (reel or {}).items() if k != 'description'})[:1200])
log = json.load(open(LOG))
for when, ep, kepala, v, c, cap in PLAN:
    if utc(when) in E: print('ADA', when, ep); continue
    if '--kirim' not in sys.argv: print('CEK', when, ep, os.path.getsize(v), os.path.getsize(c), len(cap), '|', cap[:50].replace('\n', ' '), '...', cap[-40:].replace('\n', ' ')); continue
    r = req('POST', '/schedule', {'accountId': ACC, 'type': 'reel', 'title': '', 'description': cap, 'scheduleAt': when + ':00+07:00', 'replies': [],
        'medias': [{'type': 'video', 'url': upload(v), 'thumbnail': upload(c), 'customThumbnail': True, 'alt': ''}], 'additionalInfo': {'isShareToFeed': False}})
    log[when] = r.get('scheduleId') or r.get('_id') or r.get('id'); json.dump(log, open(LOG, 'w'), indent=1, ensure_ascii=False); print('OK', when, ep, log[when])
