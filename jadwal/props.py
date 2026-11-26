"""Objek anak sekolah (SVG inline, 100% kode) untuk board feed. Cahaya dari kiri seperti karakter v7 (gradasi lembut + bayangan).
Setiap fungsi mengembalikan string <svg> dengan lebar w; rot (derajat) dan style tambahan opsional.
Pakai: P('pensil', w=420, rot=-20, style='left:..;top:..') -> elemen absolut siap tempel."""

DEFS = """<defs>
<linearGradient id="pp-yel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD66B"/><stop offset=".5" stop-color="#F7AE2B"/><stop offset="1" stop-color="#DE8A10"/></linearGradient>
<linearGradient id="pp-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9C08A"/><stop offset="1" stop-color="#F6DDB5"/></linearGradient>
<linearGradient id="pp-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2F4F7"/><stop offset=".5" stop-color="#B9C0CA"/><stop offset="1" stop-color="#8E97A3"/></linearGradient>
<linearGradient id="pp-pink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC2CE"/><stop offset="1" stop-color="#EE8EA2"/></linearGradient>
<linearGradient id="pp-ruler" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3FA" stop-opacity=".95"/><stop offset="1" stop-color="#7CC0EE" stop-opacity=".95"/></linearGradient>
<linearGradient id="pp-blue" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3C97DA"/><stop offset="1" stop-color="#17649C"/></linearGradient>
<linearGradient id="pp-orange" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFB547"/><stop offset="1" stop-color="#E2700C"/></linearGradient>
<linearGradient id="pp-green" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#48C987"/><stop offset="1" stop-color="#1F8F55"/></linearGradient>
<linearGradient id="pp-page" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFDF7"/><stop offset="1" stop-color="#EFE6D6"/></linearGradient>
<linearGradient id="pp-dark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A4250"/><stop offset="1" stop-color="#1E232C"/></linearGradient>
</defs>"""
COL = {'blue': ('#3C97DA', '#17649C'), 'orange': ('#FFB547', '#E2700C'), 'green': ('#48C987', '#1F8F55'), 'navy': ('#2A5E95', '#0F3E6E'),
       'pink': ('#F9A8BC', '#D9708A'), 'yellow': ('#FFE27A', '#F3B92A'), 'purple': ('#B9A3E3', '#8768C4'), 'red': ('#F2766B', '#C9443A')}

def _svg(vb, w, inner, rot=0, style='', alt=''):
    vx, vy, vw, vh = vb
    h = round(w * vh / vw)
    tr = f'transform:rotate({rot}deg);' if rot else ''
    lab = f'role="img" aria-label="{alt}"' if alt else 'aria-hidden="true"'
    return (f'<svg class="prop" {lab} viewBox="{vx} {vy} {vw} {vh}" width="{w}" height="{h}" '
            f'style="position:absolute;{tr}{style};filter:drop-shadow(0 18px 22px rgba(29,29,31,.18))">{DEFS}{inner}</svg>')

def pensil(w=420, rot=0, style='', c='yellow'):
    inner = ('<path d="M0 30 L92 4 L92 56 Z" fill="url(#pp-wood)"/><path d="M0 30 L30 21.5 L30 38.5 Z" fill="#2B2F38"/>'
             '<rect x="92" y="4" width="388" height="17.3" fill="#FFD66B"/><rect x="92" y="21.3" width="388" height="17.4" fill="#F7AE2B"/><rect x="92" y="38.7" width="388" height="17.3" fill="#DE8A10"/>'
             '<rect x="480" y="2" width="44" height="56" fill="url(#pp-metal)"/>' + ''.join(f'<rect x="{486 + i * 10}" y="2" width="3" height="56" fill="#8E97A3"/>' for i in range(4)) +
             '<rect x="524" y="4" width="50" height="52" rx="12" fill="url(#pp-pink)"/>')
    return _svg((0, 0, 576, 60), w, inner, rot, style, 'pensil')

def penggaris(w=520, rot=0, style=''):
    ticks = ''.join(f'<rect x="{20 + i * 14}" y="0" width="3" height="{30 if i % 5 == 0 else 16}" fill="#1F5F99"/>' for i in range(41))
    nums = ''.join(f'<text x="{21 + i * 70}" y="52" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="16" fill="#1F5F99">{i}</text>' for i in range(9))
    return _svg((0, 0, 620, 84), w, f'<rect width="620" height="84" rx="10" fill="url(#pp-ruler)" stroke="#5AAEE8" stroke-width="3"/>{ticks}{nums}', rot, style, 'penggaris')

def penghapus(w=170, rot=0, style=''):
    return _svg((0, 0, 170, 80), w, '<rect y="4" width="170" height="72" rx="16" fill="url(#pp-pink)"/><rect x="62" y="0" width="108" height="80" rx="10" fill="url(#pp-blue)"/><rect x="78" y="34" width="76" height="8" rx="4" fill="#fff" opacity=".7"/>', rot, style, 'penghapus')

def rautan(w=120, rot=0, style=''):
    return _svg((0, 0, 120, 96), w, '<rect y="10" width="120" height="86" rx="18" fill="url(#pp-green)"/><rect x="18" y="0" width="84" height="22" rx="5" fill="url(#pp-metal)"/><circle cx="60" cy="56" r="20" fill="#14462B"/><circle cx="60" cy="56" r="9" fill="#2B2F38"/>', rot, style, 'rautan')

def buku(w=220, rot=0, style='', c='blue', judul=''):
    a, b = COL[c]
    t = f'<text x="128" y="120" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="30" fill="#fff">{judul}</text>' if judul else '<rect x="66" y="96" width="124" height="14" rx="7" fill="#fff" opacity=".85"/><rect x="66" y="122" width="84" height="10" rx="5" fill="#fff" opacity=".6"/>'
    inner = (f'<rect x="20" y="10" width="226" height="316" rx="10" fill="url(#pp-page)"/>'
             f'<linearGradient id="bk{c}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
             f'<rect x="0" y="0" width="236" height="320" rx="12" fill="url(#bk{c})"/><rect x="0" y="0" width="34" height="320" rx="10" fill="{b}" opacity=".55"/>{t}')
    return _svg((0, 0, 248, 330), w, inner, rot, style, 'buku')

def tumpukan(w=360, rot=0, style='', cs=('blue', 'orange', 'green')):
    inner = ''
    for i, c in enumerate(cs):
        a, b = COL[c]; y = 160 - i * 58; x = [0, 26, 10][i % 3]
        inner += (f'<rect x="{x + 14}" y="{y + 6}" width="300" height="50" rx="8" fill="url(#pp-page)"/>'
                  f'<rect x="{x}" y="{y}" width="320" height="56" rx="10" fill="{a}"/><rect x="{x}" y="{y + 40}" width="320" height="16" rx="6" fill="{b}" opacity=".6"/>'
                  f'<rect x="{x + 300}" y="{y + 8}" width="14" height="40" fill="url(#pp-page)"/><rect x="{x + 40}" y="{y + 20}" width="110" height="10" rx="5" fill="#fff" opacity=".75"/>')
    return _svg((0, 0, 350, 220), w, inner, rot, style, 'tumpukan buku')

def bukuterbuka(w=420, rot=0, style=''):
    lines = ''.join(f'<rect x="{40 if s == 0 else 232}" y="{70 + i * 26}" width="{150 - (i % 3) * 22}" height="7" rx="3.5" fill="#D9CDB8"/>' for s in (0, 1) for i in range(6))
    inner = ('<path d="M10 40 Q110 20 210 46 L210 260 Q110 236 10 256 Z" fill="url(#pp-page)" stroke="#E2D6C2" stroke-width="3"/>'
             '<path d="M410 40 Q310 20 210 46 L210 260 Q310 236 410 256 Z" fill="#FFFDF7" stroke="#E2D6C2" stroke-width="3"/>'
             '<path d="M0 50 Q105 34 210 60 Q315 34 420 50 L420 270 Q315 252 210 276 Q105 252 0 270Z" fill="url(#pp-blue)" opacity=".95" transform="translate(0 6)" style="mix-blend-mode:multiply" visibility="hidden"/>'
             f'{lines}<path d="M210 46 L210 262" stroke="#CBBFA9" stroke-width="4"/>')
    return _svg((0, 0, 420, 290), w, inner, rot, style, 'buku terbuka')

def bukutulis(w=260, rot=0, style='', c='blue'):
    a, b = COL[c]
    rings = ''.join(f'<rect x="{30 + i * 28}" y="-10" width="10" height="34" rx="5" fill="url(#pp-metal)"/>' for i in range(8))
    inner = (f'<rect x="8" y="12" width="254" height="340" rx="14" fill="url(#pp-page)"/><rect x="0" y="6" width="254" height="340" rx="14" fill="{a}"/>'
             f'<rect x="0" y="300" width="254" height="46" rx="12" fill="{b}" opacity=".5"/><rect x="40" y="110" width="174" height="80" rx="10" fill="#fff"/>'
             f'<rect x="58" y="134" width="120" height="9" rx="4.5" fill="#D9CDB8"/><rect x="58" y="158" width="84" height="9" rx="4.5" fill="#D9CDB8"/>{rings}')
    return _svg((0, -12, 264, 368), w, inner, rot, style, 'buku tulis')

def tas(w=300, rot=0, style=''):
    inner = ('<path d="M95 60 Q95 10 150 10 Q205 10 205 60" fill="none" stroke="#C25A08" stroke-width="16" stroke-linecap="round"/>'
             '<rect x="20" y="50" width="260" height="320" rx="70" fill="url(#pp-orange)"/>'
             '<rect x="52" y="210" width="196" height="140" rx="36" fill="#D0660A"/><path d="M70 244 H230" stroke="#FFC266" stroke-width="6" stroke-linecap="round"/>'
             '<rect x="140" y="236" width="20" height="16" rx="4" fill="url(#pp-metal)"/><rect x="40" y="100" width="34" height="200" rx="17" fill="#C25A08" opacity=".35"/>')
    return _svg((0, 0, 300, 380), w, inner, rot, style, 'tas sekolah')

def kalkulator(w=200, rot=0, style=''):
    keys = ''.join(f'<rect x="{22 + c * 40}" y="{112 + r * 38}" width="32" height="30" rx="8" fill="{"#F39A1E" if c == 3 else "#58606E"}"/>' for r in range(4) for c in range(4))
    return _svg((0, 0, 200, 270), w, f'<rect width="200" height="270" rx="24" fill="url(#pp-dark)"/><rect x="20" y="22" width="160" height="66" rx="10" fill="#BFD9C6"/><text x="168" y="70" text-anchor="end" font-family="Inter Tight" font-weight="800" font-size="34" fill="#2B3A30">87</text>{keys}', rot, style, 'kalkulator')

def krayon(w=260, rot=0, style=''):
    cs = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA']
    cr = ''.join(f'<path d="M{20 + i * 38} 70 L{38 + i * 38} 20 L{56 + i * 38} 70 Z" fill="{c}"/><rect x="{20 + i * 38}" y="70" width="36" height="90" rx="4" fill="{c}"/>' for i, c in enumerate(cs))
    return _svg((0, 0, 270, 260), w, f'{cr}<rect x="6" y="120" width="258" height="138" rx="14" fill="url(#pp-yel)"/><rect x="30" y="160" width="210" height="50" rx="10" fill="#fff" opacity=".9"/><text x="135" y="195" text-anchor="middle" font-family="Inter Tight" font-weight="900" font-size="28" fill="#E2620C">KRAYON</text>', rot, style, 'krayon')

def stabilo(w=300, rot=0, style='', c='#FFE14D'):
    return _svg((0, 0, 330, 70), w, f'<rect x="60" y="6" width="250" height="58" rx="18" fill="{c}"/><rect x="230" y="6" width="80" height="58" rx="18" fill="#2B2F38" opacity=".15"/><path d="M0 35 L60 14 L60 56 Z" fill="#F3C200"/><rect x="0" y="27" width="16" height="16" fill="#F3C200"/>', rot, style, 'stabilo')

def klip(w=90, rot=0, style=''):
    return _svg((0, 0, 60, 150), w, '<path d="M40 40 V120 a15 15 0 0 1 -30 0 V30 a22 22 0 0 1 44 0 V110 a8 8 0 0 1 -16 0 V45" fill="none" stroke="url(#pp-metal)" stroke-width="7" stroke-linecap="round"/>', rot, style, 'klip kertas')

def weker(w=200, rot=0, style='', jam=(7, 0)):
    import math
    h, m = jam; ah = math.radians((h % 12 + m / 60) * 30 - 90); am = math.radians(m * 6 - 90)
    return _svg((0, 0, 220, 240), w, ('<circle cx="52" cy="40" r="30" fill="#E2620C"/><circle cx="168" cy="40" r="30" fill="#E2620C"/><path d="M40 210 L24 236 M180 210 L196 236" stroke="#C25A08" stroke-width="12" stroke-linecap="round"/>'
                                      '<circle cx="110" cy="130" r="98" fill="url(#pp-orange)"/><circle cx="110" cy="130" r="78" fill="#FFFDF7"/>'
                                      + ''.join(f'<circle cx="{110 + 64 * math.cos(math.radians(i * 30))}" cy="{130 + 64 * math.sin(math.radians(i * 30))}" r="{5 if i % 3 == 0 else 3}" fill="#1D1D1F"/>' for i in range(12))
                                      + f'<line x1="110" y1="130" x2="{110 + 38 * math.cos(ah)}" y2="{130 + 38 * math.sin(ah)}" stroke="#1D1D1F" stroke-width="9" stroke-linecap="round"/>'
                                      + f'<line x1="110" y1="130" x2="{110 + 58 * math.cos(am)}" y2="{130 + 58 * math.sin(am)}" stroke="#1D1D1F" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="130" r="8" fill="#1F7FC4"/>'), rot, style, 'jam weker')

def sticky(w=220, rot=0, style='', c='#FFE27A', teks=''):
    t = f'<text x="20" y="80" font-family="Caveat, cursive" font-weight="700" font-size="42" fill="#1D1D1F">{teks}</text>' if teks else ''
    return _svg((0, 0, 220, 220), w, f'<path d="M0 0 H220 V170 L170 220 H0 Z" fill="{c}"/><path d="M170 220 L170 170 H220 Z" fill="#000" opacity=".12"/>{t}', rot, style, 'catatan tempel')

def segitiga(w=300, rot=0, style=''):
    return _svg((0, 0, 300, 300), w, '<path d="M10 290 L10 10 L290 290 Z" fill="url(#pp-ruler)" stroke="#5AAEE8" stroke-width="4"/><path d="M60 240 L60 130 L170 240 Z" fill="#fff" opacity=".55"/>' + ''.join(f'<rect x="10" y="{30 + i * 25}" width="{16 if i % 2 else 26}" height="3" fill="#1F5F99"/>' for i in range(11)), rot, style, 'penggaris segitiga')

def botol(w=130, rot=0, style=''):
    return _svg((0, 0, 130, 300), w, '<rect x="35" y="0" width="60" height="40" rx="10" fill="#1F7FC4"/><rect x="10" y="34" width="110" height="262" rx="34" fill="url(#pp-blue)"/><rect x="24" y="90" width="22" height="150" rx="11" fill="#fff" opacity=".35"/><rect x="10" y="150" width="110" height="60" fill="#FFC266"/>', rot, style, 'botol minum')

def tempatpensil(w=380, rot=0, style=''):
    return _svg((0, 0, 400, 170), w, ('<rect x="30" y="0" width="22" height="90" rx="4" fill="#1E88E5" transform="rotate(-12 41 45)"/><rect x="90" y="-10" width="22" height="100" rx="4" fill="#E53935" transform="rotate(8 101 40)"/>'
                                      '<rect x="0" y="40" width="400" height="130" rx="50" fill="url(#pp-blue)"/><path d="M40 70 H360" stroke="#FFC266" stroke-width="7" stroke-dasharray="14 10"/><circle cx="356" cy="70" r="12" fill="url(#pp-metal)"/>'), rot, style, 'tempat pensil')

LIB = dict(pensil=pensil, penggaris=penggaris, penghapus=penghapus, rautan=rautan, buku=buku, tumpukan=tumpukan, bukuterbuka=bukuterbuka, bukutulis=bukutulis,
           tas=tas, kalkulator=kalkulator, krayon=krayon, stabilo=stabilo, klip=klip, weker=weker, sticky=sticky, segitiga=segitiga, botol=botol, tempatpensil=tempatpensil)
def P(name, x, y, w=None, rot=0, z=6, **kw):
    """Objek di posisi absolut (left x, top y)."""
    f = LIB[name]
    args = dict(rot=rot, style=f'left:{x}px;top:{y}px;z-index:{z}', **kw)
    if w: args['w'] = w
    return f(**args)
