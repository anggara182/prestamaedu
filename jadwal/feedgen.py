"""Generator board feed gaya v2 (set di-blur + karakter v7 tajam + Inter Tight) untuk Minggu 3+.
Board memakai placeholder @@nama untuk gambar; export_local() mengganti ke file lokal, canvas_html() ke /_blob/id."""
import html, os, re
R = '/home/user/prestamadailypost'
HELM = open(R + '/jadwal/v2_helmet.html').read()
BG = {'halaman': '3fc47930849789a691a92a6640c3a530', 'kamar': '5627ce76a98920c8ead1a927fe0c0903', 'kelas': '3aea07213c91d195380630f2795c5a7d',
      'ruangtamu': 'b8b93303806338236f0a32e484b9aa515'[:32], 'teras': 'ef2903ec2ebfcd187658653a0bdd80ca'}
BG['ruangtamu'] = 'b8b9330380633823f0a32e484b9aa515'
BGFILE = {'halaman': 'char/out-v3/bg-halaman.svg', 'kamar': 'char/out-v3/bg-kamar.svg', 'kelas': 'char/out-v3/bg-kelas.svg',
          'ruangtamu': 'char/out-v3/bg-ruangtamu.svg', 'teras': 'char/out-v3/bg-teras.svg'}
LOGO_W, LOGO_C = 'b82c6701e9cf3e412d1358fce5851ece', '07191a03865d84166680b5aa7efebaa8'
LOGOFILE = {LOGO_W: 'assets/logo-white.png', LOGO_C: 'assets/logo-blue-orange.png'}
THEME = {
    'O': dict(cls='s warm', dark=True, ov='radial-gradient(70% 50% at 10% 0%,rgba(255,200,120,.75),rgba(255,200,120,0) 70%),linear-gradient(180deg,rgba(244,150,28,.95) 0%,rgba(243,146,24,.84) 45%,rgba(236,112,10,.62) 100%)',
              key='background:linear-gradient(180deg,#1E78CC 0%,#1259A6 100%);-webkit-background-clip:text;background-clip:text;color:transparent', sub='rgba(255,255,255,.95)', line='rgba(255,255,255,.5)', acc='#0F4E86'),
    'B': dict(cls='s cool', dark=True, ov='linear-gradient(90deg,rgba(14,70,128,.96) 0%,rgba(20,96,168,.88) 45%,rgba(31,127,196,.62) 100%)',
              key='background:linear-gradient(180deg,#FFFFFF 30%,#FFE1B0 100%);-webkit-background-clip:text;background-clip:text;color:transparent', sub='rgba(255,255,255,.9)', line='rgba(255,255,255,.3)', acc='#FFC266'),
    'C': dict(cls='s light', dark=False, ov='linear-gradient(90deg,#FBF8F3 0%,rgba(251,248,243,.97) 45%,rgba(251,248,243,.55) 75%,rgba(251,248,243,.2) 100%)',
              key='background:linear-gradient(95deg,#FFB547 0%,#F39A1E 45%,#E2620C 100%);-webkit-background-clip:text;background-clip:text;color:transparent', sub='#6E6E73', line='rgba(29,29,31,.14)', acc='#E2620C'),
}

def em(t, th):
    """*kata* -> kata kunci bergradasi."""
    return re.sub(r'\*(.+?)\*', lambda m: f'<span style="{THEME[th]["key"]}">{m.group(1)}</span>', html.escape(t).replace('&lt;br&gt;', '<br>'))

def board(title, th, pg, head, sub='', fig=None, bg='kamar', items=None, box=None, num=None, hsize=96, figh=860, figx=400, flip=False, foot=True, extra='', figtop=None):
    T = THEME[th]; fg = '#fff' if T['dark'] else '#1D1D1F'
    logo = LOGO_W if T['dark'] else LOGO_C
    p = [f'<div class="{T["cls"]}" style="color:{fg}">',
         f'<div class="bgi"><img src="@@bg-{bg}" alt=""></div><div class="abs" style="inset:0;background:{T["ov"]}"></div>']
    if fig:
        p.append(f'<img class="fg" src="@@{fig}" alt="Ilustrasi karakter Prestama" style="left:{figx}px;height:{figh}px;{f'top:{figtop}px;bottom:auto;' if figtop is not None else ''}{"transform:scaleX(-1);" if flip else ""}z-index:5">')
    p.append(f'<div class="hd {"on-dark" if T["dark"] else "on-light"}"><img src="@@logo-{"w" if T["dark"] else "c"}" alt="Logo Prestama Education"><div class="wm"><span class="wm1">PRESTAMA</span><span class="wm2">EDUCATION</span></div></div>')
    if pg: p.append(f'<div class="pg" style="color:{fg}">{html.escape(pg)}</div>')
    top = 225
    if num:
        p.append(f'<div class="abs z T" style="left:90px;top:200px;font-size:150px;font-weight:800;{T["key"]}">{num}</div>'); top = 380
    W = 520 if fig else 900
    col = [f'<h1 class="T" style="font-size:{hsize}px;font-weight:800">{em(head, th)}</h1>']
    if sub: col.append(f'<p class="sub" style="margin-top:30px;width:{420 if fig else 820}px;color:{T["sub"]}">{html.escape(sub)}</p>')
    if items:
        rows = ''.join(f'<div style="border-top:1px solid {T["line"]};padding:20px 0;font:600 30px/1.25 Inter;letter-spacing:-.015em">'
                       + (f'<span style="color:{T["acc"]};font-family:\'Inter Tight\';font-weight:800;margin-right:14px">{i+1:02d}</span>' if len(items) > 1 else '')
                       + f'{html.escape(it)}</div>' for i, it in enumerate(items))
        col.append(f'<div style="margin-top:40px;width:{430 if fig else 860}px">{rows}<div style="border-top:1px solid {T["line"]}"></div></div>')
    p.append(f'<div class="abs z" style="left:90px;top:{top}px;width:{W}px">{"".join(col)}</div>')
    if box:
        p.append(f'<div class="{"glass" if T["dark"] else "glassl"} abs z" style="left:96px;right:{500 if fig else 96}px;top:1040px;padding:26px 32px;font:600 26px/1.35 Inter;letter-spacing:-.01em">{html.escape(box)}</div>')
    p.append(extra)
    if foot: p.append(f'<div class="ft" style="color:{fg}">Langkah Pasti Menuju Prestasi</div>')
    p.append('</div>')
    body = '\n'.join(p)
    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>{html.escape(title)}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>{HELM}</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1080,"height":1350}}}}'>
class Component extends DCLogic {{
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''

def resolve(h, ids):
    """ids: nama -> blob id (fig) ; bg/logo diisi otomatis."""
    for k, v in BG.items(): h = h.replace(f'@@bg-{k}', f'/_blob/{v}')
    h = h.replace('@@logo-w', f'/_blob/{LOGO_W}').replace('@@logo-c', f'/_blob/{LOGO_C}')
    for k, v in ids.items(): h = h.replace(f'@@{k}"', f'/_blob/{v}"')
    assert '@@' not in h, re.findall(r'@@[\w-]+', h)
    return h

def local(h, figdir):
    for k, v in BGFILE.items(): h = h.replace(f'@@bg-{k}', f'file://{R}/{v}')
    h = h.replace('@@logo-w', f'file://{R}/assets/logo-white.png').replace('@@logo-c', f'file://{R}/assets/logo-blue-orange.png')
    h = re.sub(r'@@([\w-]+)"', lambda m: f'file://{figdir}/{m.group(1)}.svg"', h)
    helm = re.search(r'<helmet>(.*?)</helmet>', h, re.S).group(1); body = re.search(r'</helmet>(.*?)</x-dc>', h, re.S).group(1)
    return f'<!doctype html><html><head><meta charset="utf-8">{helm}</head><body>{body}</body></html>'
