"""Bangun board Minggu 3 versi ulang: dc.html (placeholder) ke canvas-src/<wk>v3/ + JPEG ke output/posting/. Usage: python3 build_v3.py minggu3 [nama...]"""
import sys, os, json, subprocess, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from feedv3 import resolve_local, R
wk = sys.argv[1]; only = set(sys.argv[2:])
M = importlib.import_module(wk)
D = f'{R}/canvas-src/{wk}'; os.makedirs(D, exist_ok=True)
TMP = '/tmp/claude-0/-home-user/e64bebd5-222f-518a-ac93-334e00a1dcc8/scratchpad/v3-' + wk; os.makedirs(TMP, exist_ok=True)
pages = []
for p in M.POSTS:
    for name, h in p.get('boards', []):
        if only and not any(name.startswith(o) for o in only): continue
        open(f'{D}/{name}.dc.html', 'w').write(h)
        f = f'{TMP}/{name}.html'; open(f, 'w').write(resolve_local(h)); pages.append(f)
js = """const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const f of %s){await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);await p.screenshot({path:f.replace('.html','.png')});}
await b.close()})()""" % json.dumps(pages)
subprocess.run(['node', '-e', js], check=True)
from PIL import Image
ims = []
for f in pages:
    n = os.path.basename(f)[:-5]; im = Image.open(f[:-5] + '.png').convert('RGB'); im.save(f'{R}/output/posting/{n}.jpg', quality=93, subsampling=0); ims.append(im)
W, H, c = 360, 450, 4
for k in range(0, len(ims), 8):
    part = ims[k:k + 8]
    sh = Image.new('RGB', (W * c, H * ((len(part) + c - 1) // c)), 'white')
    for i, im in enumerate(part): sh.paste(im.resize((W, H)), ((i % c) * W, (i // c) * H))
    sh.save(f'{TMP}/sheet{k // 8}.jpg')
print(len(pages), 'boards')
