"""Jadwal Minggu 4 versi pasca-ASAS (11–15 Des 2026), HANYA IG @prestamaedu.id. Anti-dobel per slot.
Usage: python3 push_w4.py [--dry] [--carousel]   (tanpa --carousel: hanya single post)"""
import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src'))
import minggu4 as M
from repliz_prestama import upload, req, ACC
from datetime import datetime, timezone
R = '/home/user/prestamadailypost'; LOG = R + '/jadwal/repliz-ids.json'
PLAN = [('2026-12-11T12:00', 'W4-120812'), ('2026-12-11T15:00', 'W4-120718'), ('2026-12-11T18:30', 'W4-120818'),
        ('2026-12-12T12:00', 'W4-120815'), ('2026-12-12T15:00', 'W4-121015'), ('2026-12-12T18:30', 'W4-121212'),
        ('2026-12-13T12:00', 'W4-121112'), ('2026-12-13T15:00', 'W4-120918'), ('2026-12-13T18:30', 'W4-121315'),
        ('2026-12-14T12:00', 'W4-120912'), ('2026-12-14T15:00', 'W4-121215'), ('2026-12-14T18:30', 'W4-121115'),
        ('2026-12-15T12:00', 'W4-121018'), ('2026-12-15T15:00', 'W4-121312')]
BY = {p['boards'][0][0].rsplit('-', 1)[0] if p['kind'] == 'carousel' else p['boards'][0][0]: p for p in M.POSTS if p['kind'] != 'reel'}
dry, car = '--dry' in sys.argv, '--carousel' in sys.argv
log = json.load(open(LOG)); existing, page = {}, 1
while True:
    d = req("GET", f"/schedule?page={page}&limit=100")
    for x in d['docs']:
        if x.get('accountId') == ACC: existing[x['scheduleAt'][:16]] = x['_id']
    if not d.get('hasNextPage'): break
    page += 1
utc = lambda w: datetime.fromisoformat(w + ':00+07:00').astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M')
for when, key in PLAN:
    p = BY[key]
    if (p['kind'] == 'carousel') != car: continue
    if utc(when) in existing: print('ADA', when, key); continue
    files = [f"{R}/output/video/carousel-w4/{n}.mp4" for n, _ in p['boards']] if car else [f"{R}/output/posting/{key}.jpg"]
    assert all(os.path.exists(f) for f in files), files
    if dry: print('DRY', when, p['kind'], len(files), p['slug']); continue
    if car:
        medias = [{"type": "video", "url": upload(f), "thumbnail": "", "customThumbnail": False, "alt": ""} for f in files]; kind = 'album'
    else:
        medias = [{"type": "image", "url": upload(files[0]), "alt": f"Prestama Education · {p['slug']}"}]; kind = 'image'
    r = req("POST", "/schedule", {"accountId": ACC, "type": kind, "title": "", "description": p['caption'], "medias": medias,
                                   "scheduleAt": when + ':00+07:00', "additionalInfo": {}, "replies": []})
    sid = r.get('scheduleId') or r.get('_id') or r.get('id')
    log[when] = sid; json.dump(log, open(LOG, 'w'), indent=1, ensure_ascii=False)
    print('OK', when, kind, len(medias), p['slug'], sid)
