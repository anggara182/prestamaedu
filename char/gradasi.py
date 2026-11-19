"""Opsi "gradasi" untuk karakter v7 (19 Nov 2026): setiap bidang warna (fill) diberi gradasi lembut
cahaya dari kiri: terang -> warna dasar -> sedikit gelap keunguan ke kanan (objectBoundingBox, agak miring).
Arah samping dipilih supaya tudung kerudung (kepala) dan rumbai dada (badan) tidak membentuk sambungan.
Garis tebal (lengan/kaki/lengan baju, stroke >= 18) memakai gradasi kiri-kanan selebar tubuh (userSpaceOnUse).
Fitur kecil wajah (mata, mulut, pipi), putih, bayangan lantai, dan latar lingkaran tidak diubah.
Opsi --grain F (19 Nov): bintik halus monokrom di atas gradasi, tanpa mengubah bentuk/tepi. F = frekuensi noise
per unit viewBox; pakai ~0.7 x (piksel per unit saat tampil), mis. 0.7 untuk lembar 1080 px, 0.35 untuk lineup.
Opsi --no-gradient: hanya grain (dipakai untuk panel komik yang gradasinya sudah diberi per tokoh).
Pakai: python3 gradasi.py [--grain F] [--no-gradient] in.svg out.svg [in2.svg out2.svg ...]"""
import re, sys

EXCLUDE = {c.upper() for c in ["#2B201D", "#FFFFFF", "#FFFDF8", "#C8463F", "#EF8A80", "#9A3A33", "#E07A70", "#F2817F",
           "#5A3A1A", "#5A2400", "#E6EFF9", "#FCE9D2", "#E5F2EA", "#F7E4EC", "#ECE8F7", "#FFF0D2", "#E0524E"]}

def rgb(h):
    h = h.lstrip("#")
    if len(h) == 3: h = "".join(ch * 2 for ch in h)
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]

def mix(h, to, t):
    a, b = rgb(h), rgb(to)
    return "#" + "".join(f"{round(x + (y - x) * t):02X}" for x, y in zip(a, b))

def norm(h):
    return "#" + "".join(f"{v:02X}" for v in rgb(h))

def gradientize(svg, light=0.2, dark=0.13):
    fills, strokes = set(), set()
    def tag(m):
        t = m.group(0)
        f = re.search(r'\bfill="(#[0-9A-Fa-f]{3,6})"', t)
        if f and norm(f.group(1)) not in EXCLUDE:
            c = norm(f.group(1)); fills.add(c)
            t = t.replace(f.group(0), f'fill="url(#gf{c[1:]})"', 1)
        s = re.search(r'\bstroke="(#[0-9A-Fa-f]{3,6})"', t)
        w = re.search(r'\bstroke-width="([0-9.]+)"', t)
        if s and w and float(w.group(1)) >= 18 and norm(s.group(1)) not in EXCLUDE:
            c = norm(s.group(1)); strokes.add(c)
            t = t.replace(s.group(0), f'stroke="url(#gs{c[1:]})"', 1)
        return t
    svg = re.sub(r"<(path|ellipse|circle|rect|polygon)\b[^>]*>", tag, svg)
    stops = lambda c: (f'<stop offset="0" stop-color="{mix(c, "#FFFFFF", light)}"/><stop offset="0.5" stop-color="{c}"/>'
                       f'<stop offset="1" stop-color="{mix(c, "#2E2350", dark)}"/>')
    defs = "".join(f'<linearGradient id="gf{c[1:]}" x1="0.05" y1="0.15" x2="0.95" y2="0.65">{stops(c)}</linearGradient>' for c in sorted(fills))
    defs += "".join(f'<linearGradient id="gs{c[1:]}" gradientUnits="userSpaceOnUse" x1="-260" y1="-720" x2="260" y2="-420">{stops(c)}</linearGradient>' for c in sorted(strokes))
    i = svg.index(">", svg.index("<svg")) + 1
    return svg[:i] + f"<defs>{defs}</defs>" + svg[i:]

def add_grain(svg, freq, amt=0.09):
    """Grain monokrom halus: warna x (1 - amt/2 + amt*noise), alpha tetap."""
    f = (f'<filter id="grn" color-interpolation-filters="sRGB">'
         f'<feTurbulence type="fractalNoise" baseFrequency="{freq}" numOctaves="2" seed="7" result="n"/>'
         f'<feColorMatrix in="n" type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1" result="g"/>'
         f'<feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1="{amt * 2:.3f}" k2="{1 - amt:.3f}" k3="0" k4="0" result="t"/>'
         f'<feComposite in="t" in2="SourceGraphic" operator="in"/></filter>')
    i = svg.index("</defs>")
    svg = svg[:i] + f + svg[i:]
    j = svg.index("</defs>") + len("</defs>")
    k = svg.rindex("</svg>")
    return svg[:j] + '<g filter="url(#grn)">' + svg[j:k] + "</g>" + svg[k:]

if __name__ == "__main__":
    a = sys.argv[1:]
    grain, grad = None, True
    while a and a[0].startswith("--"):
        if a[0] == "--grain": grain = float(a[1]); a = a[2:]
        elif a[0] == "--no-gradient": grad = False; a = a[1:]
        else: sys.exit("opsi tidak dikenal: " + a[0])
    for src, dst in zip(a[::2], a[1::2]):
        svg = open(src).read()
        if grad: out = gradientize(svg)
        else:
            i = svg.index(">", svg.index("<svg")) + 1
            out = svg[:i] + "<defs></defs>" + svg[i:]
        if grain: out = add_grain(out, grain)
        open(dst, "w").write(out)
        print(dst)
