"""Bangun board satu minggu: tulis dc.html (placeholder) + render lokal JPEG ke output/posting/."""
import sys, os, json, subprocess, importlib
sys.path.insert(0, os.path.dirname(__file__))
from feedgen import local, R
wk = sys.argv[1]  # minggu3
M = importlib.import_module(wk)
D = f'{R}/canvas-src/{wk}'; os.makedirs(D, exist_ok=True)
TMP = '/tmp/claude-0/-home-user/e64bebd5-222f-518a-ac93-334e00a1dcc8/scratchpad/exp-' + wk; os.makedirs(TMP, exist_ok=True)
pages = []
for p in M.POSTS:
    for name, h in p.get('boards', []):
        open(f'{D}/{name}.dc.html', 'w').write(h)
        f = f'{TMP}/{name}.html'; open(f, 'w').write(local(h, f'{R}/char/out-v7feedg')); pages.append(f)
js = """const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(const f of %s){await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);await p.screenshot({path:f.replace('.html','.png')});}
await b.close()})()""" % json.dumps(pages)
subprocess.run(['node', '-e', js], check=True)
from PIL import Image
os.makedirs(f'{R}/output/posting', exist_ok=True)
ims = []
for f in pages:
    n = os.path.basename(f)[:-5]; im = Image.open(f[:-5] + '.png').convert('RGB'); im.save(f'{R}/output/posting/{n}.jpg', quality=93, subsampling=0); ims.append(im)
W, H, c = 216, 270, 8
sh = Image.new('RGB', (W * c, H * ((len(ims) + c - 1) // c)), 'white')
for i, im in enumerate(ims): sh.paste(im.resize((W, H)), ((i % c) * W, (i // c) * H))
sh.save(f'{TMP}/sheet.jpg'); print(len(pages), 'boards')
