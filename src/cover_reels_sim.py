import re, json, subprocess, sys
SC,G,R=sys.argv[1:4]; C=SC+'/canvas/project'
M={'b82c6701e9cf3e412d1358fce5851ece':'assets/logo-white.png','5ab6fb1a8223d874f1ee032cf6aed74c':'assets/logo-blue.png',
'f61536a6292c151bf93aab5f2f917067':'assets/char/sd-boy-think-close.svg','5ccc517f3f9c3565a6d9b9524fddff36':'char/out-w2/scene-donat.svg',
'e7b321e21f119cdd0c2dc3f588688401':'assets/char/smp-boy-book-med.svg'}
def page(name, extra_css='', swap_logo=False):
    s=open(f'{C}/{name}.dc.html').read()
    helm=re.search(r'<helmet>(.*?)</helmet>',s,re.S).group(1)
    body=re.search(r'</helmet>(.*?)</x-dc>',s,re.S).group(1)
    if swap_logo: body=body.replace('5ab6fb1a8223d874f1ee032cf6aed74c','b82c6701e9cf3e412d1358fce5851ece')
    h=f'<!doctype html><html><head><meta charset="utf-8">{helm}<style>{extra_css}</style></head><body>{body}</body></html>'
    for k,v in M.items(): h=h.replace(f'/_blob/{k}','file://'+R+'/'+v)
    assert '/_blob/' not in h, (name, re.findall(r'/_blob/\w+',h)[:3])
    return h
ORANGE='.slide{background:radial-gradient(120% 90% at 85% 8%,#F8B04A 0%,#F39A1E 55%,#E8860C 100%)!important;color:#fff!important}.wm1,.wm2,.wm{color:#fff!important}.eyebrow{color:#fff!important;opacity:.92}.h1{color:#fff}.h1 em{color:#0F4E86!important}.lead{color:rgba(255,255,255,.92)!important}.footer{color:#fff}.ask{color:#fff!important}'
pages={'W1-JUM-1-orange':page('W1-JUM-1',ORANGE,True),'W2-RAB-orange':page('W2-RAB',ORANGE,True)}
FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter+Tight:wght@600;700;800&family=Montserrat:wght@800&display=swap">'
def cover(theme, label, kicker, title_html, chars, size=150):
    T={'O':('radial-gradient(120% 80% at 85% 5%,#F8B04A 0%,#F39A1E 55%,#E8860C 100%)','#fff','#0F4E86','#fff','#C96F00','logo-white.png',('#fff','#fff')),
       'B':('radial-gradient(120% 80% at 85% 5%,#3497DC 0%,#1F7FC4 55%,#166AAA 100%)','#fff','#FFC266','#fff','#0F4E86','logo-white.png',('#fff','#fff')),
       'W':('radial-gradient(120% 70% at 50% 0%,#FFFFFF 0%,#FBF8F3 60%,#F5EEE3 100%)','#1D1D1F','#1F7FC4','#F39A1E','#fff','logo-blue.png',('#F39A1E','#1F7FC4'))}[theme]
    bg,fg,em,pb,pf,logo,wm=T
    imgs=''.join(f'<img src="file://{R}/char/out-cast/{c}.svg" style="position:absolute;left:{x}px;bottom:{b}px;height:{h}px">' for c,x,b,h in chars)
    return f'''<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>
body{{margin:0}}.c{{position:relative;width:1080px;height:1920px;overflow:hidden;background:{bg};color:{fg};font-family:'Inter Tight',sans-serif}}
.pill{{position:absolute;left:72px;top:270px;padding:16px 26px;border-radius:999px;background:{pb};color:{pf};font:700 30px 'Inter Tight';letter-spacing:.02em}}
.wm{{position:absolute;right:72px;top:264px;display:flex;align-items:center;gap:12px}}.wm img{{height:46px}}.wm div{{display:flex;flex-direction:column;font-family:Montserrat;font-weight:800;line-height:.92}}
.k{{position:absolute;left:72px;top:380px;font:600 36px 'Inter Tight';opacity:.9}}
.t{{position:absolute;left:66px;right:60px;top:440px;font:800 {size}px/.98 'Inter Tight';letter-spacing:-.05em}}
.t em{{font:italic 400 1.02em/1 'DM Serif Display';letter-spacing:-.01em;color:{em}}}
</style></head><body><div class="c"><div class="pill">{label}</div>
<div class="wm"><img src="file://{R}/assets/{logo}"><div><span style="font-size:24px;color:{wm[0]}">PRESTAMA</span><span style="font-size:19.4px;letter-spacing:.035em;color:{wm[1]}">EDUCATION</span></div></div>
<div class="k">{kicker}</div><div class="t">{title_html}</div>{imgs}</div></body></html>'''
covers={
 'cover-bs01':cover('B','BAHAS SOAL #1','TKA SD · Pecahan','2½ − ¾<br><em>= berapa?</em>',[('sd-nisa-think-med',250,150,860)]),
 'cover-bs02':cover('B','BAHAS SOAL #2','TKA SD · Bahasa Indonesia','Gagasan utama <em>di mana?</em>',[('sd-aisyah-book-med',250,150,820)]),
 'cover-bs03':cover('B','BAHAS SOAL #3','TKA SD · Soal cerita','Ada “sisa”, <em>pasti dikurangi?</em>',[('sd-dimas-think-med',250,150,820)],140),
 'cover-tn01':cover('O','TIPS NGAJAR #1','Tips ngajar di rumah','3 langkah <em>soal cerita</em>',[('ortu-bunda-point-med',40,150,880),('sd-bayu-book-med',520,150,700)]),
 'cover-tk01':cover('W','TRIK KILAT #1','Trik kilat · Matematika SD','Perkalian 9 <em>pakai jari!</em>',[('sd-tari-cheer-med',230,150,860)]),
}
paths=[]
for n,h in pages.items():
    p=f'{G}/png/{n}.html'; open(p,'w').write(h); paths.append((p,1080,1350))
import os; os.makedirs(f'{G}/covers2',exist_ok=True)
for n,h in covers.items():
    p=f'{G}/covers2/{n}.html'; open(p,'w').write(h); paths.append((p,1080,1920))
js="""const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();
for(const [f,w,h] of %s){const p=await b.newPage({viewport:{width:w,height:h}});await p.goto('file://'+f);await p.waitForTimeout(900);await p.screenshot({path:f.replace('.html','.png')});await p.close();}
await b.close()})()""" % json.dumps(paths)
subprocess.run(['node','-e',js],check=True)
print('ok',len(paths))
