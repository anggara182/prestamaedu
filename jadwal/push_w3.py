"""Jadwalkan Minggu 3 (minggu3.POSTS) ke Repliz, HANYA IG @prestamaedu.id. Anti-dobel per slot. Carousel = album video motion.
Usage: python3 push_w3.py [--dry]"""
import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src'))
import minggu3 as M
from repliz_prestama import upload, req, ACC
from datetime import datetime, timezone
R = '/home/user/prestamadailypost'; LOG = R + '/jadwal/repliz-ids.json'
log = json.load(open(LOG)); dry = '--dry' in sys.argv
existing, page = {}, 1
while True:
    d = req("GET", f"/schedule?page={page}&limit=100")
    for x in d['docs']:
        if x.get('accountId') == ACC: existing[x['scheduleAt'][:16]] = x['_id']
    if not d.get('hasNextPage'): break
    page += 1
utc = lambda w: datetime.fromisoformat(w + ':00+07:00').astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M')
for p in M.POSTS:
    key = p['when']
    if utc(key) in existing: print('ADA', key, p['slug'], existing[utc(key)]); continue
    if p['kind'] == 'reel':
        files = [f"{R}/output/video/{p['video']}.mp4", f"{R}/output/cover-reels/{p['cover']}.jpg"]
    elif p['kind'] == 'carousel':
        files = [f"{R}/output/video/carousel-w3/{n}.mp4" for n, _ in p['boards']]
    else:
        files = [f"{R}/output/posting/{n}.jpg" for n, _ in p['boards']]
    assert all(os.path.exists(f) for f in files), files
    if dry: print('DRY', key, p['kind'], len(files), p['slug']); continue
    if p['kind'] == 'reel':
        medias = [{"type": "video", "url": upload(files[0]), "thumbnail": upload(files[1]), "customThumbnail": True}]
        kind, add = 'reel', {"isShareToFeed": False}
    elif p['kind'] == 'carousel':
        medias = [{"type": "video", "url": upload(f), "thumbnail": "", "customThumbnail": False, "alt": ""} for f in files]
        kind, add = 'album', {}
    else:
        medias = [{"type": "image", "url": upload(files[0]), "alt": f"Prestama Education · {p['slug']}"}]
        kind, add = 'image', {}
    r = req("POST", "/schedule", {"accountId": ACC, "type": kind, "title": "", "description": p['caption'], "medias": medias,
                                   "scheduleAt": key + ':00+07:00', "additionalInfo": add, "replies": []})
    sid = r.get('scheduleId') or r.get('_id') or r.get('id')
    log[key] = sid; json.dump(log, open(LOG, 'w'), indent=1, ensure_ascii=False)
    print('OK', key, kind, len(medias), p['slug'], sid)
