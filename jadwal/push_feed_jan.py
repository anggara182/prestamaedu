"""Post feed 4-10 Januari 2027, HANYA IG @prestamaedu.id. Anti-dobel per slot. Disetujui angga 1 Jan 2027.
python3 push_feed_jan.py [--kirim]   (tanpa --kirim: hanya cek). Isi dari desain-3d/minggu5.py."""
import sys, json, os, re
from datetime import datetime, timezone
J = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(J); sys.path[:0] = [R + '/src', R + '/desain-3d']
from repliz_prestama import upload, req, ACC
from minggu5 import POST, B, O, nama
LOG = J + '/repliz-ids.json'; log = json.load(open(LOG)); md = open(O + '/caption-dan-jadwal.md').read()
utc = lambda w: datetime.fromisoformat(w + ':00+07:00').astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M')
def ada():
    o, page = {}, 1
    while True:
        d = req('GET', f'/schedule?page={page}&limit=100')
        for x in d['docs']:
            if x.get('accountId') == ACC: o[x['scheduleAt'][:16]] = x
        if not d.get('hasNextPage'): return o
        page += 1
E = ada(); beres = True
for k, hari, jam, judul, w, cap, tag in POST:
    when = f"2027-01-{int(re.search(r'(\d+) Jan', hari).group(1)):02d}T{jam.replace('.', ':')}"; isi = f'{cap}\n\n{tag}'; berkas = [f'{O}/{nama(k, i)}' for i in range(len(B[k]))]
    assert isi in md and all(os.path.getsize(f) for f in berkas), k  # sama dengan yang disetujui
    x = E.get(utc(when))
    if x:
        sama = x['description'] == isi and len(x['medias']) == len(berkas); beres &= sama; print('ADA', when, x['type'], len(x['medias']), x['status'], 'isi sama' if sama else 'ISI BERBEDA', judul); continue
    beres = False
    if '--kirim' not in sys.argv: print('CEK', when, len(berkas), 'gambar', len(isi), 'karakter', judul); continue
    r = req('POST', '/schedule', dict(accountId=ACC, type='album' if len(berkas) > 1 else 'image', title='', description=isi, scheduleAt=when + ':00+07:00', replies=[], additionalInfo={},
        medias=[dict(type='image', url=upload(f), alt=f'Prestama Education · {judul}') for f in berkas]))
    log[when] = r.get('scheduleId') or r.get('_id') or r.get('id'); json.dump(log, open(LOG, 'w'), indent=1, ensure_ascii=False); print('OK', when, judul, log[when])
print('semua terjadwal' if beres else 'belum lengkap / baru dikirim, jalankan lagi tanpa --kirim untuk cek')
