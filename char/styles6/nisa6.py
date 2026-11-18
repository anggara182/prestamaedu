# Nisa in 5 illustration styles, each painted differently on one shared pose skeleton.
# Output: out/<key>.svg 1080x1350 (full body left + face close-up circle right)
import os, math, sys
sys.path.insert(0, os.path.dirname(__file__))
from geom import cr, limb, ell, path, svg, hand_open, f

OUT = os.path.join(os.path.dirname(__file__), "out")

def skeleton(H=1.0, B=1.0, W=1.0, cx=420):
    G = 1240
    Y = lambda y: G - (G - y) * B
    P = lambda x, y: (cx - 420 + x, Y(y))
    S = {}
    S["legL"] = limb([P(395, 860), P(390, 1040), P(386, 1196)], [56 * W, 40 * W, 30 * W])
    S["legR"] = limb([P(448, 860), P(468, 1040), P(486, 1192)], [56 * W, 40 * W, 30 * W])
    S["sockL"] = limb([P(388, 1140), P(386, 1196)], [33 * W, 32 * W])
    S["sockR"] = limb([P(482, 1136), P(486, 1192)], [33 * W, 32 * W])
    ax, ay = P(386, 1200); bx, by = P(488, 1196)
    S["shoeL"] = cr([(ax - 40, ay + 38), (ax - 44, ay + 14), (ax - 22, ay - 2), (ax + 12, ay - 2), (ax + 34, ay + 12), (ax + 44, ay + 30), (ax + 38, ay + 40)])
    S["shoeR"] = cr([(bx - 30, by + 40), (bx - 36, by + 14), (bx - 14, by - 2), (bx + 20, by - 2), (bx + 44, by + 12), (bx + 56, by + 30), (bx + 50, by + 42)])
    S["soleL"] = (ax - 44, ay + 36, ax + 44, ay + 38); S["soleR"] = (bx - 36, by + 38, bx + 56, by + 40)
    w0 = P(378, 788); w1 = P(462, 788); h0 = P(336, 958); h1 = P(514, 952)
    S["skirt"] = f"M{f(w0[0])} {f(w0[1])} L{f(w1[0])} {f(w1[1])} Q{f(w1[0] + 40)} {f((w1[1] + h1[1]) / 2)} {f(h1[0])} {f(h1[1])} Q{f(cx + 5)} {f(h1[1] + 24)} {f(h0[0])} {f(h0[1])} Q{f(w0[0] - 30)} {f((w0[1] + h0[1]) / 2)} {f(w0[0])} {f(w0[1])}Z"
    S["skirtShade"] = f"M{f(w1[0] - 30)} {f(w1[1])} L{f(w1[0])} {f(w1[1])} Q{f(w1[0] + 40)} {f((w1[1] + h1[1]) / 2)} {f(h1[0])} {f(h1[1])} Q{f(h1[0] - 30)} {f(h1[1] + 8)} {f(h1[0] - 56)} {f(h1[1] + 12)}Z"
    S["pleats"] = [(P(404, 806), P(388, 960)), (P(430, 806), P(430, 966)), (P(452, 806), P(474, 960))]
    S["waist"] = (P(376, 784), P(464, 784))
    t = [P(358, 588), P(420, 576), P(482, 588), P(500, 620), P(468, 800), P(372, 800), P(340, 620)]
    S["torso"] = cr(t, True, 0.55)
    S["torsoShade"] = cr([P(452, 584), P(482, 588), P(500, 620), P(468, 800), P(440, 800), P(458, 700)], True, 0.5)
    S["neck"] = cr([P(406, 524), P(434, 524), P(436, 594), P(404, 594)], True, 0.3)
    S["neckShade"] = cr([P(404, 524), P(436, 524), P(436, 552), P(420, 560), P(404, 552)], True, 0.4)
    nx, ny = P(420, 600)
    S["collarL"] = f"M{f(nx)} {f(ny)} L{f(nx - 30)} {f(ny - 16)} L{f(nx - 40)} {f(ny + 14)} Q{f(nx - 18)} {f(ny + 22)} {f(nx)} {f(ny)}Z"
    S["collarR"] = f"M{f(nx)} {f(ny)} L{f(nx + 30)} {f(ny - 16)} L{f(nx + 40)} {f(ny + 14)} Q{f(nx + 18)} {f(ny + 22)} {f(nx)} {f(ny)}Z"
    S["tie"] = f"M{f(nx - 7)} {f(ny + 2)} L{f(nx + 7)} {f(ny + 2)} L{f(nx + 5)} {f(ny + 14)} L{f(nx + 12)} {f(ny + 96 * B)} L{f(nx)} {f(ny + 114 * B)} L{f(nx - 12)} {f(ny + 96 * B)} L{f(nx - 5)} {f(ny + 14)}Z"
    px, py = P(446, 646)
    S["pocket"] = (px, py)
    sl, el, wl = P(360, 606), P(334, 702), P(356, 790)
    sr = P(480, 606); er = (sr[0] + 68, sr[1] - 66 * B); wr = (er[0] + 18, er[1] - 90 * B)
    S["armL"] = limb([sl, el, wl], [36 * W, 29 * W, 24 * W])
    S["armR"] = limb([sr, er, wr], [36 * W, 29 * W, 24 * W])
    S["sleeveL"] = limb([(sl[0] + 4, sl[1] - 6), (sl[0] - 22, sl[1] + 54)], [58 * W, 50 * W])
    S["sleeveR"] = limb([(sr[0] - 4, sr[1] - 6), (sr[0] + 40, sr[1] - 28)], [58 * W, 50 * W])
    S["handR"] = (wr[0] + 4, wr[1] - 30, 1.0 * W, 12)
    S["handL"] = (wl[0] + 2, wl[1] + 6)
    bx2, by2 = P(372, 806)
    S["book"] = (bx2, by2)
    # head
    hcx, hcy = cx, Y(540) - 86 * H
    S["head"] = (hcx, hcy, H)
    return S

def head_pts(hcx, hcy, H, rx=74, ry=86, chin=0.0):
    pts = [(0, -1), (0.62, -0.88), (0.96, -0.42), (1.0, 0.08), (0.86, 0.56), (0.52 - chin, 0.9), (0, 1.02), (-0.52 + chin, 0.9), (-0.86, 0.56), (-1.0, 0.08), (-0.96, -0.42), (-0.62, -0.88)]
    return [(hcx + x * rx * H, hcy + y * ry * H) for x, y in pts]

def hairback(hcx, hcy, H):
    p = [(0, -1.2), (0.78, -1.06), (1.2, -0.5), (1.26, 0.28), (1.16, 0.86), (0.82, 1.0), (0.5, 0.82), (-0.5, 0.82), (-0.82, 1.0), (-1.16, 0.86), (-1.26, 0.28), (-1.2, -0.5), (-0.78, -1.06)]
    return cr([(hcx + x * 74 * H, hcy + y * 86 * H) for x, y in p])

def fringe(hcx, hcy, H):
    p = [(0.25, -1.16), (0.9, -0.96), (1.18, -0.4), (1.12, 0.1), (0.98, -0.3), (0.72, -0.6), (0.3, -0.5), (-0.2, -0.44), (-0.7, -0.34), (-1.04, -0.04), (-1.16, -0.46), (-0.8, -1.0)]
    return cr([(hcx + x * 74 * H, hcy + y * 86 * H) for x, y in p])

def clip_shape(hcx, hcy, H, fill, extra=""):
    x, y = hcx + 0.66 * 74 * H, hcy - 0.82 * 86 * H
    return f'<g transform="translate({f(x)} {f(y)}) rotate(-30) scale({H})"><rect x="-22" y="-7" width="44" height="14" rx="7" fill="{fill}" {extra}/></g>'

def book(bx, by, s, cover, spine, page, extra=""):
    return (f'<g transform="translate({f(bx)} {f(by)}) rotate(-10) scale({s})"><rect x="-44" y="-56" width="88" height="112" rx="8" fill="{cover}" {extra}/>'
            f'<rect x="-44" y="-56" width="14" height="112" rx="5" fill="{spine}" {extra}/><rect x="-20" y="-34" width="50" height="22" rx="4" fill="{page}" {extra}/></g>')

def closeup(gid, S, cx=850, cy=380, r=172, zoom=1.55, ring="#F1E6D8"):
    hcx, hcy, H = S["head"]
    return (f'<clipPath id="cu{gid}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath><circle cx="{cx}" cy="{cy}" r="{r}" fill="{ring}"/>'
            f'<g clip-path="url(#cu{gid})"><use href="#{gid}" transform="translate({cx} {cy + 30}) scale({zoom / H}) translate({-hcx} {-hcy})"/></g>')

# ======================================================================= 1 CORPORATE FLAT
def corporate():
    S = skeleton(H=0.98, B=1.0, W=0.92)
    skin, skinS, hair = "#F1BE9C", "#DB9B79", "#22233A"
    red, redS, white, whiteS, ink = "#E5484D", "#C2353A", "#FFFFFF", "#E2E6EF", "#22233A"
    hcx, hcy, H = S["head"]
    b = ""
    b += path(S["legL"], fill=skin) + path(S["legR"], fill=skinS)
    b += path(S["sockL"], fill=white) + path(S["sockR"], fill=whiteS)
    b += path(S["shoeL"], fill="#1F2235") + path(S["shoeR"], fill="#1F2235")
    b += path(S["skirt"], fill=red) + path(S["skirtShade"], fill=redS, opacity=".7")
    for a, c in S["pleats"]:
        b += f'<path d="M{f(a[0])} {f(a[1])} L{f(c[0])} {f(c[1])}" stroke="{redS}" stroke-width="4" stroke-linecap="round"/>'
    b += path(S["armL"], fill=skinS)
    b += path(S["neck"], fill=skin) + path(S["neckShade"], fill=skinS)
    b += path(S["torso"], fill=white) + path(S["torsoShade"], fill=whiteS)
    w0, w1 = S["waist"]
    b += f'<rect x="{f(w0[0])}" y="{f(w0[1])}" width="{f(w1[0]-w0[0])}" height="12" rx="6" fill="{redS}"/>'
    b += path(S["collarL"], fill=white, stroke=whiteS, stroke_width=3) + path(S["collarR"], fill=white, stroke=whiteS, stroke_width=3)
    b += path(S["tie"], fill=red)
    px, py = S["pocket"]
    b += f'<path d="M{f(px)} {f(py)} h28 v24 q-14 6 -28 0Z" fill="none" stroke="{whiteS}" stroke-width="3"/>'
    b += path(S["sleeveL"], fill=white)
    bx, by = S["book"]
    b += book(bx, by, 1.0, "#2F6FE0", "#2457BA", "#FFF6E8")
    hx, hy = S["handL"]
    b += ell(hx, hy, 20, 15, -20, fill=skin)
    b += path(S["armR"], fill=skin) + path(S["sleeveR"], fill=white)
    x, y, s, r = S["handR"]
    b += hand_open(x, y, 1.08, r, skin)
    # head
    b += path(hairback(hcx, hcy, H), fill=hair)
    b += ell(hcx - 72 * H, hcy + 6, 11, 16, fill=skinS) + ell(hcx + 72 * H, hcy + 6, 11, 16, fill=skinS)
    b += path(cr(head_pts(hcx, hcy, H)), fill=skin)
    b += path(fringe(hcx, hcy, H), fill=hair)
    b += clip_shape(hcx, hcy, H, "#F39A1E")
    # minimal face
    for sx in (-1, 1):
        b += ell(hcx + sx * 25 * H, hcy + 12, 5, 7, fill=ink)
        b += f'<path d="M{f(hcx + sx*25*H - 10)} {f(hcy - 10)} q10 -5 20 0" stroke="{hair}" stroke-width="4" fill="none" stroke-linecap="round"/>'
        b += ell(hcx + sx * 40 * H, hcy + 40, 11, 7, fill="#F28C7C", opacity=".45")
    b += f'<path d="M{f(hcx+2)} {f(hcy+20)} l6 18 l-8 2" stroke="{skinS}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    b += f'<path d="M{f(hcx-14)} {f(hcy+56)} q14 12 28 0" stroke="#9B3B33" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
    defs = f'<g id="c1">{b}</g>'
    bg = '<path d="M150 540 C150 330 330 230 520 260 C760 300 820 520 790 760 C760 1000 640 1180 420 1190 C220 1200 150 1000 160 820Z" fill="#E4EEF9"/>'
    plant = ('<g transform="translate(870 1240)"><path d="M-58 0 L-48 -96 L48 -96 L58 0Z" fill="#F39A1E"/><rect x="-54" y="-108" width="108" height="18" rx="6" fill="#E2870F"/>'
             '<path d="M0 -108 C-10 -200 -70 -250 -96 -300 C-40 -280 0 -220 0 -108Z" fill="#2E8B6A"/><path d="M0 -108 C10 -220 70 -280 104 -320 C90 -250 40 -170 0 -108Z" fill="#46A57F"/>'
             '<path d="M0 -108 C-4 -180 -2 -260 14 -340 C30 -260 20 -170 0 -108Z" fill="#3B9874"/></g>')
    body = bg + plant + '<ellipse cx="430" cy="1246" rx="150" ry="16" fill="#1F2235" opacity=".1"/><use href="#c1"/>' + closeup("c1", S, ring="#E4EEF9")
    return svg(body, defs)


# ======================================================================= 2 BUKU CERITA ANAK (picture book: colored wobbly lines, gouache grain)
def kidsbook():
    S = skeleton(H=1.42, B=0.8, W=1.15)
    hcx, hcy, H = S["head"]
    C = dict(skin=("#F8D3B3", "#C98563"), skinS=("#EDB08C", "#C98563"), hair=("#3B2B2E", "#221719"), shirt=("#FFFBF2", "#CDBB9E"),
             red=("#E2574A", "#A9372D"), redS=("#C7443A", "#A9372D"), sock=("#FFFFFF", "#CDBB9E"), shoe=("#3D3B4E", "#24222F"), blue=("#4B92DA", "#2C6CAF"))
    def p(d, c, w=6, **a):
        fill, line = C[c]
        return path(d, fill=fill, stroke=line, stroke_width=w, stroke_linejoin="round", **a)
    b = p(S["legL"], "skin") + p(S["legR"], "skinS") + p(S["sockL"], "sock") + p(S["sockR"], "sock") + p(S["shoeL"], "shoe") + p(S["shoeR"], "shoe")
    b += p(S["skirt"], "red")
    for a_, c_ in S["pleats"]:
        b += f'<path d="M{f(a_[0])} {f(a_[1]+6)} L{f(c_[0])} {f(c_[1]-6)}" stroke="#A9372D" stroke-width="4" stroke-linecap="round" opacity=".6"/>'
    b += p(S["armL"], "skinS") + p(S["neck"], "skin") + p(S["torso"], "shirt")
    b += path(S["torsoShade"], fill="#F1E6D2")
    b += p(S["collarL"], "shirt", 4) + p(S["collarR"], "shirt", 4) + p(S["tie"], "red", 4)
    b += p(S["sleeveL"], "shirt")
    bx, by = S["book"]
    b += book(bx, by, 1.08, "#4B92DA", "#2C6CAF", "#FFF6E8", 'stroke="#2C6CAF" stroke-width="5"')
    hx, hy = S["handL"]
    b += ell(hx, hy, 22, 17, -20, fill="#F8D3B3", stroke="#C98563", stroke_width=5)
    b += p(S["armR"], "skin") + p(S["sleeveR"], "shirt")
    x, y, s_, r = S["handR"]
    b += hand_open(x, y + 8, 1.12, r, "#F8D3B3", stroke="#C98563", stroke_width=5)
    # head: big round
    hb = cr([(hcx + x_ * 74 * H, hcy + y_ * 86 * H) for x_, y_ in [(0, -1.16), (0.8, -1.02), (1.18, -0.42), (1.2, 0.3), (1.08, 0.78), (0.6, 0.86), (-0.6, 0.86), (-1.08, 0.78), (-1.2, 0.3), (-1.18, -0.42), (-0.8, -1.02)]])
    b += path(hb, fill="#3B2B2E", stroke="#221719", stroke_width=6)
    face = cr([(hcx + x_ * 76 * H, hcy + y_ * 80 * H) for x_, y_ in [(0, -0.96), (0.7, -0.8), (1.0, -0.2), (0.96, 0.4), (0.66, 0.84), (0, 1.0), (-0.66, 0.84), (-0.96, 0.4), (-1.0, -0.2), (-0.7, -0.8)]])
    b += ell(hcx - 76 * H, hcy + 10, 13, 18, fill="#F8D3B3", stroke="#C98563", stroke_width=5) + ell(hcx + 76 * H, hcy + 10, 13, 18, fill="#EDB08C", stroke="#C98563", stroke_width=5)
    b += path(face, fill="#F8D3B3", stroke="#C98563", stroke_width=6)
    fr = cr([(hcx + x_ * 76 * H, hcy + y_ * 82 * H) for x_, y_ in [(0.1, -1.12), (0.9, -0.94), (1.1, -0.4), (0.96, -0.12), (0.7, -0.5), (0.2, -0.42), (-0.4, -0.36), (-0.9, -0.2), (-1.08, -0.5), (-0.8, -1.0)]])
    b += path(fr, fill="#3B2B2E", stroke="#221719", stroke_width=6)
    b += f'<path d="M{f(hcx-60*H)} {f(hcy-70*H)} Q{f(hcx)} {f(hcy-100*H)} {f(hcx+50*H)} {f(hcy-80*H)}" stroke="#8A5E6B" stroke-width="{f(9*H)}" fill="none" stroke-linecap="round" opacity=".8"/>'
    b += clip_shape(hcx, hcy, H, "#F6A23A", 'stroke="#C9741A" stroke-width="4"')
    for sx in (-1, 1):
        ex, ey = hcx + sx * 30 * H, hcy + 14 * H
        b += ell(ex, ey, 8.5 * H, 10 * H, fill="#2A1F22") + f'<circle cx="{f(ex+3*H)}" cy="{f(ey-4*H)}" r="{f(3.4*H)}" fill="#fff"/>'
        b += ell(hcx + sx * 50 * H, hcy + 40 * H, 13 * H, 9 * H, fill="#F59B8C", opacity=".75")
    b += ell(hcx, hcy + 30 * H, 3.5 * H, 2.6 * H, fill="#D98C6C")
    b += f'<path d="M{f(hcx-14*H)} {f(hcy+46*H)} Q{f(hcx)} {f(hcy+64*H)} {f(hcx+14*H)} {f(hcy+46*H)}Z" fill="#9E3A31" stroke="#7A2A22" stroke-width="3" stroke-linejoin="round"/>'
    b += ell(hcx, hcy + 56 * H, 6 * H, 3.5 * H, fill="#F07C6E")
    defs = ('<filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G" result="w"/>'
            '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 -1.6 1.0" result="ga0"/><feComponentTransfer in="ga0" result="ga"><feFuncA type="linear" slope="0.28"/></feComponentTransfer><feComposite in="ga" in2="w" operator="in" result="gr"/>'
            '<feMerge><feMergeNode in="w"/><feMergeNode in="gr"/></feMerge></filter>'
            f'<g id="c2"><g filter="url(#wob)">{b}</g></g>')
    bg = ('<path d="M120 700 C120 470 300 330 520 360 C740 390 840 560 820 780 C800 1000 660 1150 440 1160 C240 1170 120 960 120 700Z" fill="#FCE7C2" opacity=".9"/>'
          '<path d="M180 380 l10 22 24 4 -18 16 4 24 -20 -12 -20 12 4 -24 -18 -16 24 -4Z" fill="#F6C453"/><circle cx="760" cy="760" r="14" fill="#9CC8EE"/><circle cx="200" cy="1060" r="10" fill="#F59B8C"/>'
          '<path d="M700 1000 q20 -20 40 0 t40 0" stroke="#9CC8EE" stroke-width="7" fill="none" stroke-linecap="round"/>')
    body = bg + '<ellipse cx="430" cy="1244" rx="160" ry="18" fill="#3D3B4E" opacity=".12"/><use href="#c2"/>' + closeup("c2", S, ring="#FCE7C2", zoom=1.5)
    return svg(body, defs, bg="#FFFBF3")

# ======================================================================= 3 3D CLAY (gradients, speculars, AO, glossy eyes, chibi)
def clay():
    S = skeleton(H=1.5, B=0.74, W=1.3)
    hcx, hcy, H = S["head"]
    def rg(id_, a, b_, c, cx=".35", cy=".3", r=".85"):
        return f'<radialGradient id="{id_}" cx="{cx}" cy="{cy}" r="{r}"><stop offset="0" stop-color="{a}"/><stop offset=".55" stop-color="{b_}"/><stop offset="1" stop-color="{c}"/></radialGradient>'
    defs = (rg("gSk", "#FFE3CC", "#F6C7A3", "#D9926B") + rg("gSkD", "#F3C29E", "#E0A47E", "#B8754F") + rg("gHr", "#5A4650", "#2A1E24", "#120C10", ".3", ".2") +
            rg("gSh", "#FFFFFF", "#F2EEE8", "#C9C2B6") + rg("gRd", "#FF7B70", "#E2453D", "#9E1F1C") + rg("gBl", "#7DB8F5", "#3A84D6", "#1F5BA6") +
            rg("gShoe", "#6B6A7E", "#33323F", "#15141C") + rg("gWh", "#FFFFFF", "#F4F1EC", "#D6D0C6") + rg("gIr", "#C98A52", "#7A4426", "#3A1C10", ".5", ".75", ".8") +
            '<filter id="bl8"><feGaussianBlur stdDeviation="8"/></filter><filter id="bl4"><feGaussianBlur stdDeviation="4"/></filter><filter id="bl16"><feGaussianBlur stdDeviation="16"/></filter>'
            '<linearGradient id="bg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCEBFA"/><stop offset=".7" stop-color="#F6EFE6"/><stop offset="1" stop-color="#EFE3D3"/></linearGradient>')
    spec = lambda x, y, rx, ry, op=.7, rot=-20: ell(x, y, rx, ry, rot, fill="#fff", opacity=op, filter="url(#bl4)")
    b = ""
    b += path(S["legL"], fill="url(#gSk)") + path(S["legR"], fill="url(#gSkD)") + path(S["sockL"], fill="url(#gWh)") + path(S["sockR"], fill="url(#gWh)")
    b += path(S["shoeL"], fill="url(#gShoe)") + path(S["shoeR"], fill="url(#gShoe)")
    for k in ("soleL", "soleR"):
        x0, y0, x1, y1 = S[k]; b += spec((x0 + x1) / 2 - 10, y0 - 22, 14, 6, .55, 0)
    b += path(S["skirt"], fill="url(#gRd)")
    w0, w1 = S["waist"]
    b += ell((w0[0] + w1[0]) / 2, w0[1] + 30, 60, 18, fill="#7A1210", opacity=".35", filter="url(#bl8)")
    b += path(S["armL"], fill="url(#gSkD)") + path(S["neck"], fill="url(#gSkD)") + path(S["torso"], fill="url(#gSh)")
    b += path(S["collarL"], fill="url(#gWh)") + path(S["collarR"], fill="url(#gWh)") + path(S["tie"], fill="url(#gRd)")
    b += ell(hcx, hcy + 100 * H, 70 * H, 22 * H, fill="#5A3A2A", opacity=".35", filter="url(#bl16)")
    b += path(S["sleeveL"], fill="url(#gSh)")
    bx, by = S["book"]
    b += book(bx, by, 1.15, "url(#gBl)", "#1F5BA6", "#FFF6E8")
    hx, hy = S["handL"]
    b += ell(hx, hy, 24, 19, -20, fill="url(#gSk)") + spec(hx - 6, hy - 6, 8, 4, .6)
    b += path(S["armR"], fill="url(#gSk)") + path(S["sleeveR"], fill="url(#gSh)")
    x, y, s_, r = S["handR"]
    b += hand_open(x, y + 6, 1.25, r, "url(#gSk)")
    # head
    hb = cr([(hcx + x_ * 74 * H, hcy + y_ * 86 * H) for x_, y_ in [(0, -1.14), (0.82, -1.0), (1.2, -0.4), (1.2, 0.36), (1.02, 0.76), (0.56, 0.8), (-0.56, 0.8), (-1.02, 0.76), (-1.2, 0.36), (-1.2, -0.4), (-0.82, -1.0)]])
    b += path(hb, fill="url(#gHr)")
    b += ell(hcx - 74 * H, hcy + 12, 14 * H / 1.2, 19 * H / 1.2, fill="url(#gSkD)") + ell(hcx + 74 * H, hcy + 12, 14 * H / 1.2, 19 * H / 1.2, fill="url(#gSkD)")
    face = cr([(hcx + x_ * 76 * H, hcy + y_ * 80 * H) for x_, y_ in [(0, -0.98), (0.72, -0.8), (1.0, -0.18), (0.96, 0.42), (0.64, 0.86), (0, 1.0), (-0.64, 0.86), (-0.96, 0.42), (-1.0, -0.18), (-0.72, -0.8)]])
    b += path(face, fill="url(#gSk)")
    fr = cr([(hcx + x_ * 76 * H, hcy + y_ * 82 * H) for x_, y_ in [(0.1, -1.12), (0.92, -0.92), (1.12, -0.36), (0.98, -0.1), (0.72, -0.48), (0.2, -0.4), (-0.4, -0.34), (-0.92, -0.18), (-1.1, -0.48), (-0.82, -1.0)]])
    b += ell(hcx, hcy - 26 * H, 70 * H, 16 * H, fill="#6B3A22", opacity=".35", filter="url(#bl8)")
    b += path(fr, fill="url(#gHr)")
    b += f'<path d="M{f(hcx-58*H)} {f(hcy-72*H)} Q{f(hcx)} {f(hcy-98*H)} {f(hcx+48*H)} {f(hcy-80*H)}" stroke="#fff" stroke-width="{f(10*H)}" fill="none" stroke-linecap="round" opacity=".45" filter="url(#bl4)"/>'
    b += clip_shape(hcx, hcy, H, "#F7A43B")
    b += spec(hcx + 0.6 * 74 * H, hcy - 0.86 * 86 * H, 7 * H, 3 * H, .8, -30)
    for sx in (-1, 1):
        ex, ey = hcx + sx * 31 * H, hcy + 14 * H
        b += ell(ex, ey, 15 * H, 18 * H, fill="url(#gWh)")
        b += ell(ex + 1.5 * H, ey + 1 * H, 12 * H, 15 * H, fill="url(#gIr)")
        b += ell(ex + 1.5 * H, ey + 1 * H, 6 * H, 8 * H, fill="#140A06")
        b += ell(ex + 5 * H, ey - 6 * H, 4.5 * H, 5 * H, fill="#fff") + f'<circle cx="{f(ex-3*H)}" cy="{f(ey+7*H)}" r="{f(2*H)}" fill="#fff" opacity=".85"/>'
        b += f'<path d="M{f(ex-16*H)} {f(ey-6*H)} Q{f(ex)} {f(ey-22*H)} {f(ex+16*H)} {f(ey-8*H)}" stroke="#2A1810" stroke-width="{f(4.5*H)}" fill="none" stroke-linecap="round"/>'
        b += f'<path d="M{f(ex+sx*14*H)} {f(ey-9*H)} q{f(sx*5*H)} {f(-2*H)} {f(sx*7*H)} {f(-6*H)}" stroke="#2A1810" stroke-width="{f(3*H)}" fill="none" stroke-linecap="round"/>'
        b += ell(hcx + sx * 52 * H, hcy + 40 * H, 16 * H, 10 * H, fill="#FF8A7E", opacity=".55", filter="url(#bl8)")
    b += ell(hcx, hcy + 30 * H, 6 * H, 4 * H, fill="#D9926B", opacity=".7", filter="url(#bl4)") + spec(hcx - 1 * H, hcy + 27 * H, 2.5 * H, 1.5 * H, .8, 0)
    b += f'<path d="M{f(hcx-15*H)} {f(hcy+46*H)} Q{f(hcx)} {f(hcy+48*H)} {f(hcx+15*H)} {f(hcy+46*H)} Q{f(hcx+12*H)} {f(hcy+64*H)} {f(hcx)} {f(hcy+65*H)} Q{f(hcx-12*H)} {f(hcy+64*H)} {f(hcx-15*H)} {f(hcy+46*H)}Z" fill="#8E2A22"/>'
    b += ell(hcx, hcy + 58 * H, 7 * H, 4 * H, fill="#FF8A7E") + f'<path d="M{f(hcx-11*H)} {f(hcy+47*H)} L{f(hcx+11*H)} {f(hcy+47*H)} L{f(hcx+10*H)} {f(hcy+51*H)} L{f(hcx-10*H)} {f(hcy+51*H)}Z" fill="#fff"/>'
    b += spec(hcx - 40 * H, hcy - 40 * H, 26 * H, 14 * H, .45)
    defs += f'<g id="c3">{b}</g>'
    body = ('<rect width="1080" height="1350" fill="url(#bg3)"/><ellipse cx="430" cy="1250" rx="210" ry="34" fill="#5A4636" opacity=".22" filter="url(#bl16)"/>'
            '<use href="#c3"/>' + closeup("c3", S, ring="#DCEBFA", zoom=1.5))
    return svg(body, defs)

# ======================================================================= 4 LINE ART MINIMAL (ink monoline + offset spot color)
def lineart():
    S = skeleton(H=1.05, B=0.98, W=0.95)
    hcx, hcy, H = S["head"]
    INK = "#1D1D1F"
    def part(d, spot=None, white=True, sw=5):
        g = ""
        if white:
            g += path(d, fill="#FFFFFF")
        if spot:
            g += f'<g transform="translate(10 8)">' + path(d, fill=spot, style="mix-blend-mode:multiply") + "</g>"
        g += path(d, fill="none", stroke=INK, stroke_width=sw, stroke_linejoin="round", stroke_linecap="round")
        return g
    b = part(S["legL"]) + part(S["legR"]) + part(S["sockL"]) + part(S["sockR"]) + path(S["shoeL"], fill=INK) + path(S["shoeR"], fill=INK)
    b += part(S["skirt"], "#F25C54")
    for a_, c_ in S["pleats"]:
        b += f'<path d="M{f(a_[0])} {f(a_[1]+10)} L{f(c_[0])} {f(c_[1]-14)}" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
    b += part(S["armL"]) + part(S["neck"]) + part(S["torso"])
    b += part(S["collarL"], sw=4) + part(S["collarR"], sw=4) + part(S["tie"], "#F25C54", sw=4)
    px, py = S["pocket"]
    b += f'<path d="M{f(px)} {f(py)} h28 v24 q-14 6 -28 0Z" fill="none" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>'
    b += part(S["sleeveL"])
    bx, by = S["book"]
    b += f'<g transform="translate(10 8)">' + book(bx, by, 1.0, "#3A86E0", "#3A86E0", "#3A86E0", 'style="mix-blend-mode:multiply"') + "</g>"
    b += book(bx, by, 1.0, "none", "none", "none", f'stroke="{INK}" stroke-width="5"')
    hx, hy = S["handL"]
    b += ell(hx, hy, 20, 15, -20, fill="#fff", stroke=INK, stroke_width=5)
    b += part(S["armR"]) + part(S["sleeveR"])
    x, y, s_, r = S["handR"]
    b += hand_open(x, y, 1.08, r, "#fff", stroke=INK, stroke_width=4.5)
    b += path(hairback(hcx, hcy, H), fill=INK)
    b += ell(hcx - 72 * H, hcy + 6, 11, 16, fill="#fff", stroke=INK, stroke_width=5) + ell(hcx + 72 * H, hcy + 6, 11, 16, fill="#fff", stroke=INK, stroke_width=5)
    b += part(cr(head_pts(hcx, hcy, H)))
    b += f'<g transform="translate(9 7)">' + ell(hcx - 40 * H, hcy + 40, 14, 9, fill="#F9B4A6", style="mix-blend-mode:multiply") + ell(hcx + 40 * H, hcy + 40, 14, 9, fill="#F9B4A6", style="mix-blend-mode:multiply") + "</g>"
    b += path(fringe(hcx, hcy, H), fill=INK)
    b += f'<path d="M{f(hcx-40*H)} {f(hcy-78*H)} Q{f(hcx)} {f(hcy-96*H)} {f(hcx+34*H)} {f(hcy-84*H)}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'
    b += f'<g transform="translate(6 5)">' + clip_shape(hcx, hcy, H, "#F39A1E", 'style="mix-blend-mode:multiply"') + "</g>" + clip_shape(hcx, hcy, H, "none", f'stroke="{INK}" stroke-width="4"')
    for sx in (-1, 1):
        b += f'<path d="M{f(hcx+sx*25*H-9)} {f(hcy+14)} q9 -10 18 0" stroke="{INK}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    b += f'<path d="M{f(hcx+2)} {f(hcy+20)} q8 14 -2 20" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    b += f'<path d="M{f(hcx-16)} {f(hcy+52)} q16 18 32 0Z" fill="#fff" stroke="{INK}" stroke-width="4.5" stroke-linejoin="round"/>'
    defs = ('<filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="3.5" xChannelSelector="R" yChannelSelector="G"/></filter>'
            f'<g id="c4"><g filter="url(#ink)">{b}</g></g>')
    bg = ('<circle cx="250" cy="520" r="120" fill="#FDE3BE"/><path d="M640 1060 q30 -40 60 0 t60 0 t60 0" stroke="#3A86E0" stroke-width="7" fill="none" stroke-linecap="round"/>'
          '<path d="M180 1000 l28 0 M194 986 l0 28" stroke="#F25C54" stroke-width="7" stroke-linecap="round"/><circle cx="700" cy="760" r="16" fill="none" stroke="#1D1D1F" stroke-width="5"/>')
    body = bg + '<path d="M300 1250 L560 1250" stroke="#1D1D1F" stroke-width="5" stroke-linecap="round"/><use href="#c4"/>' + closeup("c4", S, ring="#FFF1DE")
    return svg(body, defs, bg="#FFFFFF")

# ======================================================================= 5 ANIME / WEBTOON (lineart + cel shading + big eyes)
def anime():
    S = skeleton(H=1.22, B=0.94, W=0.9)
    hcx, hcy, H = S["head"]
    LN = "#3A2824"
    def p(d, fill, sw=3.5, **a):
        return path(d, fill=fill, stroke=LN, stroke_width=sw, stroke_linejoin="round", **a)
    def cel(d, fill, op=1):
        return path(d, fill=fill, opacity=op)
    b = p(S["legL"], "#FBE0CB") + p(S["legR"], "#F2C8AC") + p(S["sockL"], "#FFFFFF") + p(S["sockR"], "#EEF0F6") + p(S["shoeL"], "#2C2A38") + p(S["shoeR"], "#2C2A38")
    b += p(S["skirt"], "#E0414A") + cel(S["skirtShade"], "#B32A35")
    for a_, c_ in S["pleats"]:
        b += f'<path d="M{f(a_[0])} {f(a_[1]+8)} L{f(c_[0])} {f(c_[1]-4)}" stroke="#8E1E28" stroke-width="3" stroke-linecap="round"/>'
    b += p(S["armL"], "#F2C8AC") + p(S["neck"], "#FBE0CB") + cel(S["neckShade"], "#E9B596")
    b += p(S["torso"], "#FFFFFF") + cel(S["torsoShade"], "#DCE1EE")
    b += p(S["collarL"], "#FFFFFF", 3) + p(S["collarR"], "#FFFFFF", 3) + p(S["tie"], "#E0414A", 3)
    b += p(S["sleeveL"], "#FFFFFF")
    bx, by = S["book"]
    b += book(bx, by, 1.0, "#3E7FD6", "#2A5DA8", "#FFF8EE", f'stroke="{LN}" stroke-width="3.5"')
    hx, hy = S["handL"]
    b += ell(hx, hy, 19, 14, -20, fill="#FBE0CB", stroke=LN, stroke_width=3.5)
    b += p(S["armR"], "#FBE0CB") + p(S["sleeveR"], "#FFFFFF")
    x, y, s_, r = S["handR"]
    b += hand_open(x, y, 1.0, r, "#FBE0CB", stroke=LN, stroke_width=3.2)
    HAIR, HAIRS, HL = "#2B1F26", "#1A1217", "#5E5A7A"
    # back hair with strands
    hb = cr([(hcx + x_ * 74 * H, hcy + y_ * 86 * H) for x_, y_ in [(0, -1.18), (0.8, -1.04), (1.16, -0.46), (1.18, 0.4), (1.12, 0.98), (0.96, 0.84), (0.86, 1.06), (0.6, 0.8), (-0.6, 0.8), (-0.86, 1.06), (-0.96, 0.84), (-1.12, 0.98), (-1.18, 0.4), (-1.16, -0.46), (-0.8, -1.04)]], True, 0.8)
    b += p(hb, HAIR)
    face = cr([(hcx + x_ * 70 * H, hcy + y_ * 84 * H) for x_, y_ in [(0, -0.98), (0.74, -0.78), (1.0, -0.18), (0.94, 0.36), (0.6, 0.82), (0.06, 1.04), (-0.56, 0.84), (-0.94, 0.36), (-1.0, -0.18), (-0.74, -0.78)]], True, 0.9)
    b += p(face, "#FBE0CB")
    b += f'<clipPath id="af"><path d="{face}"/></clipPath><g clip-path="url(#af)">' + ell(hcx, hcy - 30 * H, 90 * H, 34 * H, fill="#EDB99A") + ell(hcx + 80 * H, hcy + 20 * H, 26 * H, 90 * H, fill="#EDB99A") + "</g>"
    # anime bangs: one piece hanging from the crown, pointed locks pointing down over the forehead
    bang = [(-1.14, -0.42), (-0.98, 0.02), (-0.8, -0.4), (-0.6, 0.06), (-0.4, -0.42), (-0.12, 0.0), (0.12, -0.44), (0.38, 0.04), (0.6, -0.4), (0.84, 0.06), (1.14, -0.4), (1.06, -0.86), (0.6, -1.14), (0, -1.24), (-0.62, -1.14), (-1.08, -0.86)]
    b += p(cr([(hcx + x_ * 74 * H, hcy + y_ * 86 * H) for x_, y_ in bang], True, 0.55), HAIR)
    for x_ in (-0.6, -0.12, 0.38):
        b += f'<path d="M{f(hcx+(x_-0.02)*74*H)} {f(hcy-0.7*86*H)} L{f(hcx+x_*74*H)} {f(hcy-0.1*86*H)}" stroke="{HAIRS}" stroke-width="{f(2.4*H)}" stroke-linecap="round" opacity=".8"/>'
    b += f'<path d="M{f(hcx-62*H)} {f(hcy-66*H)} Q{f(hcx)} {f(hcy-88*H)} {f(hcx+58*H)} {f(hcy-70*H)}" stroke="{HL}" stroke-width="{f(6*H)}" fill="none" stroke-linecap="round" opacity=".75"/>'
    b += clip_shape(hcx, hcy, H, "#F6A03A", f'stroke="{LN}" stroke-width="3"')
    for sx in (-1, 1):
        ex, ey = hcx + sx * 28 * H, hcy + 18 * H
        eye = f"M{f(ex-15*H)} {f(ey-2*H)} C{f(ex-13*H)} {f(ey-20*H)} {f(ex+13*H)} {f(ey-20*H)} {f(ex+15*H)} {f(ey-4*H)} C{f(ex+13*H)} {f(ey+15*H)} {f(ex-13*H)} {f(ey+16*H)} {f(ex-15*H)} {f(ey-2*H)}Z"
        b += path(eye, fill="#FFFFFF")
        b += f'<clipPath id="ae{sx}"><path d="{eye}"/></clipPath><g clip-path="url(#ae{sx})">'
        b += f'<linearGradient id="ig{sx}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A160E"/><stop offset=".55" stop-color="#7A4524"/><stop offset="1" stop-color="#D49650"/></linearGradient>'
        b += ell(ex + sx * 1 * H, ey + 2 * H, 11 * H, 15 * H, fill=f"url(#ig{sx})") + ell(ex + sx * 1 * H, ey + 1 * H, 5.5 * H, 8 * H, fill="#140A06")
        b += ell(ex + 5 * H, ey - 6 * H, 4.5 * H, 6 * H, fill="#fff") + f'<circle cx="{f(ex-4*H)}" cy="{f(ey+9*H)}" r="{f(2.2*H)}" fill="#fff"/></g>'
        b += f'<path d="M{f(ex-19*H)} {f(ey-1*H)} C{f(ex-15*H)} {f(ey-22*H)} {f(ex+15*H)} {f(ey-22*H)} {f(ex+19*H)} {f(ey-5*H)}" stroke="#1E120E" stroke-width="{f(4.5*H)}" fill="none" stroke-linecap="round"/>'
        b += f'<path d="M{f(ex+sx*18*H)} {f(ey-5*H)} l{f(sx*5*H)} {f(-3*H)}" stroke="#1E120E" stroke-width="{f(3*H)}" stroke-linecap="round"/>'
        b += f'<path d="M{f(ex-14*H)} {f(ey-27*H)} q{f(14*H)} {f(-6*H)} {f(28*H)} {f(-1*H)}" stroke="{HAIRS}" stroke-width="{f(3*H)}" fill="none" stroke-linecap="round"/>'
        for k in range(3):
            b += f'<path d="M{f(hcx+sx*44*H-8*H+k*6*H)} {f(hcy+44*H)} l{f(4*H)} {f(-7*H)}" stroke="#E86A6A" stroke-width="{f(1.8*H)}" stroke-linecap="round"/>'
        b += ell(hcx + sx * 44 * H, hcy + 41 * H, 13 * H, 6 * H, fill="#F7A3A0", opacity=".5")
    b += f'<path d="M{f(hcx+1*H)} {f(hcy+32*H)} l{f(-2*H)} {f(5*H)}" stroke="#C98C70" stroke-width="{f(2.2*H)}" stroke-linecap="round"/>'
    b += f'<path d="M{f(hcx-9*H)} {f(hcy+50*H)} Q{f(hcx)} {f(hcy+61*H)} {f(hcx+9*H)} {f(hcy+50*H)}Z" fill="#9E3434" stroke="{LN}" stroke-width="{f(2*H)}" stroke-linejoin="round"/>' + ell(hcx, hcy + 56 * H, 4 * H, 2.4 * H, fill="#F28E86")
    defs = (f'<g id="c5">{b}</g><linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDE6EE"/><stop offset="1" stop-color="#DDEBFB"/></linearGradient>')
    spark = lambda x, y, s_: f'<path transform="translate({x} {y}) scale({s_})" d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20Z" fill="#fff"/>'
    body = ('<rect width="1080" height="1350" fill="url(#bg5)"/><circle cx="430" cy="640" r="330" fill="#fff" opacity=".45"/>' + spark(170, 420, 1.4) + spark(700, 900, 1) + spark(250, 980, .8) +
            '<ellipse cx="430" cy="1246" rx="150" ry="14" fill="#3A2824" opacity=".12"/><use href="#c5"/>' + closeup("c5", S, ring="#FFFFFF", zoom=1.5))
    return svg(body, defs)

STY = [("corporate", corporate), ("kidsbook", kidsbook), ("clay", clay), ("lineart", lineart), ("anime", anime)]
if __name__ == "__main__":
    for k, fn in STY:
        open(os.path.join(OUT, f"{k}.svg"), "w").write(fn())
    print("ok")
