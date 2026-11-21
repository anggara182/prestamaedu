"""Jadwalkan posting_plan.P ke Repliz (HANYA IG @prestamaedu.id). Anti-dobel: lewati slot yang sudah ada jadwal Prestama.
Log id: jadwal/repliz-ids.json."""
import sys, json, os
sys.path.insert(0, os.path.dirname(__file__)); sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))
from posting_plan import P
from repliz_prestama import upload, schedule, req, ACC
R = '/home/user/prestamadailypost'
LOG = R + '/jadwal/repliz-ids.json'
log = json.load(open(LOG)) if os.path.exists(LOG) else {}
existing = {}
page = 1
while True:
    d = req("GET", f"/schedule?page={page}&limit=100")
    for x in d['docs']:
        if x.get('accountId') == ACC: existing[x['scheduleAt'][:16]] = x['_id']
    if not d.get('hasNextPage'): break
    page += 1
from datetime import datetime, timezone, timedelta
def utc(w): return datetime.fromisoformat(w + ':00+07:00').astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M')
urls = log.get('_urls', {})
def up(path):
    if path not in urls: urls[path] = upload(path); log['_urls'] = urls; json.dump(log, open(LOG, 'w'), indent=1, ensure_ascii=False)
    return urls[path]
only = set(sys.argv[1:])
for p in P:
    key = p['when']
    if only and key not in only: continue
    if utc(key) in existing:
        print('ADA', key, p['slug'], existing[utc(key)]); log.setdefault(key, existing[utc(key)]); continue
    if p['kind'] == 'reel':
        vid = [b.split(':', 1)[1] for b in p['boards'] if b.startswith('video:')][0]
        cov = [b.split(':', 1)[1] for b in p['boards'] if b.startswith('cover:')][0]
        medias = [{"type": "video", "url": up(f'{R}/output/video/{vid}.mp4'), "thumbnail": up(f'{R}/output/cover-reels/{cov}.jpg'), "customThumbnail": True}]
        kind, add = 'reel', {"isShareToFeed": False}
    else:
        medias = [{"type": "image", "url": up(f'{R}/output/posting/{b}.jpg'), "alt": f"Prestama Education · {p['slug']}"} for b in p['boards']]
        kind, add = ('album' if len(medias) > 1 else 'image'), {}
    body = {"accountId": ACC, "type": kind, "title": "", "description": p['caption'], "medias": medias, "scheduleAt": key + ':00+07:00', "additionalInfo": add, "replies": []}
    r = req("POST", "/schedule", body)
    sid = r.get('scheduleId') or r.get('_id') or r.get('id')
    log[key] = sid; json.dump(log, open(LOG, 'w'), indent=1, ensure_ascii=False)
    print('OK', key, kind, len(medias), p['slug'], sid)
