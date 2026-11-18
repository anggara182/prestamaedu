# Usage: python3 mv_w1.py <project_dir> <ids.json>  -> writes MV-W1-*.dc.html + patches canvas.json
import json, sys
A, idsf = sys.argv[1], sys.argv[2]
blobs = json.load(open(idsf))  # {"SEL-1": "<blob id>", ...}
SL = [
 ("SEL-1","Selasa · 5 tanda 1/7 · Cover · 5 tanda anak butuh bantuan belajar"),
 ("SEL-2","Selasa · 5 tanda 2/7 · Tanda 1 · PR selesai jauh lebih lama"),
 ("SEL-3","Selasa · 5 tanda 3/7 · Tanda 2 · Menghindari pelajaran tertentu"),
 ("SEL-4","Selasa · 5 tanda 4/7 · Tanda 3 · Nilai turun tiba-tiba"),
 ("SEL-5","Selasa · 5 tanda 5/7 · Tanda 4 · Sering bilang aku nggak bisa"),
 ("SEL-6","Selasa · 5 tanda 6/7 · Tanda 5 · Gampang frustrasi"),
 ("SEL-7","Selasa · 5 tanda 7/7 · Ajakan · Cari tahu penyebabnya dulu"),
 ("JUM-1","Jumat · Mitos 1/2 · Les privat cuma buat anak yang nilainya jelek"),
 ("JUM-2","Jumat · Fakta 2/2 · Les privat untuk setiap anak"),
 ("SAB-1","Sabtu · Kisi-kisi TKA 1/3 · Cover"),
 ("SAB-2","Sabtu · Kisi-kisi TKA 2/3 · Matematika"),
 ("SAB-3","Sabtu · Kisi-kisi TKA 3/3 · Bahasa Indonesia"),
]
TPL = '''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{{margin:0}}
</style>
</helmet>
<div style="width:1080px;height:1350px;background:#FBF8F3;overflow:hidden">
  <video src="/_blob/{blob}" autoplay muted loop controls playsinline preload="auto" aria-label="Motion carousel Minggu 1, {label}" style="width:1080px;height:1350px;display:block;object-fit:cover"></video>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1080,"height":1350}}}}'>
class Component extends DCLogic {{
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
c = json.load(open(f"{A}/canvas.json"))
sel = jum = 0
for sid, label in SL:
    name = f"MV-W1-{sid}.dc.html"
    title = f"Motion W1 · {label}"
    open(f"{A}/{name}", "w").write(TPL.format(title=title, blob=blobs[sid], label=label))
    if sid.startswith("SEL"):
        x, y = sel * 1160, 1900; sel += 1
    else:
        x, y = jum * 1160, 3800; jum += 1
    c["boards"][name] = {"h": 1350, "is_interactive": True, "page": "carousel-motion", "title": title + " (video 7 dtk)", "w": 1080, "x": x, "y": y}
    if name not in c["order"]: c["order"].append(name)
c["notes"]["mvt2"] = {"kind": "title1", "maxW": 8000, "page": "carousel-motion", "text": "Motion · Minggu 1 v2 · Selasa · 5 tanda anak butuh bantuan belajar (7 slide)", "w": 240, "x": 0, "y": 1620}
c["notes"]["mvt3"] = {"kind": "title1", "maxW": 5720, "page": "carousel-motion", "text": "Motion · Minggu 1 v2 · Jumat Mitos/Fakta (2 slide) · Sabtu Kisi-kisi TKA SD (3 slide)", "w": 240, "x": 0, "y": 3520}
c["notes"]["mvn1"]["text"] = ("Semua slide mode ambient: desain lengkap dari frame pertama (thumbnail grid utuh), tanpa transisi. "
  "Yang bergerak hanya karakter, animate on 2 (12 gambar/detik), loop mulus 7 dtk.\n"
  "Sumber: desain v2 di kanvas, dikonversi otomatis (src/motion_carousel.py + video/src/MotionSlide.tsx).")
for k in ("mvt2", "mvt3"):
    if "noteOrder" in c and k not in c["noteOrder"]: c["noteOrder"].append(k)
json.dump(c, open(f"{A}/canvas.json", "w"), ensure_ascii=False, indent=2)
print("ok", sel, jum)
