# One character (Nisa, SD) drawn in 7 shape languages. Pure SVG, hand-built per style. Output: out/<key>.svg (1080x1350)
import math, os
OUT = os.path.join(os.path.dirname(__file__), "out"); os.makedirs(OUT, exist_ok=True)
SK, SKS, SKL = "#C98A5E", "#A86C45", "#E0A57A"
HAIR, HAIRL = "#1E1513", "#3B2B24"
SH, SHS = "#FBF9F4", "#DCD5C8"
RED, REDS = "#C3262B", "#8E1C22"
ORG, BLU, BLUS = "#F39A1E", "#1F7FC4", "#17649C"
INK = "#24160F"
BG = "#FBF8F3"

def svg(body, defs="", bg=BG):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350"><defs>{defs}</defs><rect width="1080" height="1350" fill="{bg}"/>{body}</svg>'

def cap(a, b, wa, wb=None, fill=SK, extra=""):
    """tapered capsule from a to b"""
    wb = wa if wb is None else wb
    dx, dy = b[0]-a[0], b[1]-a[1]; L = math.hypot(dx, dy) or 1; nx, ny = -dy/L, dx/L
    p = lambda q, w, k: f"{q[0]+nx*w*k:.1f} {q[1]+ny*w*k:.1f}"
    d = f"M{p(a,wa/2,1)} L{p(b,wb/2,1)} L{p(b,wb/2,-1)} L{p(a,wa/2,-1)}Z"
    return f'<g fill="{fill}" {extra}><path d="{d}"/><circle cx="{a[0]}" cy="{a[1]}" r="{wa/2}"/><circle cx="{b[0]}" cy="{b[1]}" r="{wb/2}"/></g>'

def shadow(cx=540, cy=1246, rx=210, ry=26, op=0.1):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#000" opacity="{op}"/>'

def book(x, y, rot, w=120, h=150):
    return (f'<g transform="translate({x} {y}) rotate({rot})">'
            f'<rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="10" fill="{BLU}"/>'
            f'<rect x="{-w/2}" y="{-h/2}" width="18" height="{h}" rx="6" fill="{BLUS}"/>'
            f'<rect x="{-w/2+28}" y="{-h/2+26}" width="{w-48}" height="34" rx="6" fill="#FFF8EC"/></g>')

# ---------------------------------------------------------------- 1 Bulat Lembut (soft 3D-ish, 1:2.6)
def s_lembut():
    defs = (f'<radialGradient id="sk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E6AD82"/><stop offset=".6" stop-color="{SK}"/><stop offset="1" stop-color="#AE7149"/></radialGradient>'
            f'<radialGradient id="hr" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#4A382F"/><stop offset=".55" stop-color="{HAIR}"/></radialGradient>'
            f'<linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E4DDD0"/></linearGradient>'
            f'<linearGradient id="rd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DA3B3F"/><stop offset="1" stop-color="#9E1E24"/></linearGradient>'
            '<radialGradient id="bl"><stop offset="0" stop-color="#FF7E78" stop-opacity=".55"/><stop offset="1" stop-color="#FF7E78" stop-opacity="0"/></radialGradient>')
    b = shadow()
    # legs + shoes
    b += cap((505, 930), (500, 1150), 54, 46, f'url(#sk)') + cap((585, 930), (618, 1140), 54, 46, f'url(#sk)')
    b += cap((500, 1120), (500, 1170), 50, fill="#fff") + cap((616, 1112), (620, 1160), 50, fill="#fff")
    b += f'<path d="M448 1222 Q446 1168 500 1166 Q560 1166 566 1214 Q568 1232 548 1234 L462 1234 Q448 1234 448 1222Z" fill="#2B2B30"/><rect x="446" y="1222" width="124" height="16" rx="8" fill="#F1EEE7"/>'
    b += f'<path d="M570 1214 Q568 1160 622 1158 Q682 1158 688 1206 Q690 1224 670 1226 L584 1226 Q570 1226 570 1214Z" fill="#2B2B30"/><rect x="568" y="1214" width="124" height="16" rx="8" fill="#F1EEE7"/>'
    # skirt (bell)
    b += '<path d="M418 790 Q540 768 662 790 Q716 890 706 952 Q540 992 374 952 Q364 890 418 790Z" fill="url(#rd)"/>'
    b += '<path d="M470 800 Q458 880 446 960 M610 800 Q622 880 634 962" stroke="#8E1C22" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/>'
    # left arm down (behind book) + torso
    b += cap((446, 652), (414, 760), 74, 60, "url(#sh)")
    b += '<rect x="428" y="600" width="224" height="214" rx="86" fill="url(#sh)"/>'
    b += cap((418, 742), (436, 836), 44, 38, "url(#sk)")
    b += book(452, 872, -12)
    b += '<circle cx="452" cy="842" r="27" fill="url(#sk)"/>'
    # collar + tie + badge
    b += '<path d="M540 614 L500 600 Q492 640 516 660Z M540 614 L580 600 Q588 640 564 660Z" fill="#fff" stroke="#DCD5C8" stroke-width="3" stroke-linejoin="round"/>'
    b += f'<path d="M528 620 L552 620 L548 640 L532 640Z" fill="{REDS}"/><path d="M532 640 L548 640 L560 742 L540 766 L520 742Z" fill="url(#rd)"/>'
    b += f'<rect x="590" y="668" width="40" height="14" rx="4" fill="{RED}"/>'
    # right arm waving
    b += cap((634, 640), (684, 598), 74, 66, "url(#sh)")
    b += cap((690, 596), (744, 518), 44, 40, "url(#sk)") + cap((744, 518), (772, 432), 40, 36, "url(#sk)")
    b += '<ellipse cx="776" cy="410" rx="30" ry="36" fill="url(#sk)" transform="rotate(14 776 410)"/><ellipse cx="748" cy="420" rx="11" ry="16" fill="url(#sk)" transform="rotate(-30 748 420)"/>'
    # head
    b += '<rect x="518" y="560" width="44" height="60" rx="18" fill="#B57A52"/>'
    b += '<path d="M338 452 Q330 236 540 228 Q750 236 742 452 Q748 606 690 640 L390 640 Q332 606 338 452Z" fill="url(#hr)"/>'
    b += f'<ellipse cx="378" cy="486" rx="22" ry="30" fill="{SK}"/><ellipse cx="702" cy="486" rx="22" ry="30" fill="#B57A52"/>'
    b += '<ellipse cx="540" cy="474" rx="166" ry="160" fill="url(#sk)"/>'
    b += f'<path d="M370 440 Q378 264 540 258 Q702 264 710 440 Q672 360 612 340 Q560 404 468 362 Q416 354 370 440Z" fill="url(#hr)"/>'
    b += f'<rect x="604" y="318" width="78" height="26" rx="13" fill="{ORG}" transform="rotate(-24 643 331)"/>'
    b += '<path d="M430 300 Q500 274 570 284" stroke="#fff" stroke-width="12" opacity=".2" fill="none" stroke-linecap="round"/>'
    b += '<ellipse cx="440" cy="540" rx="40" ry="24" fill="url(#bl)"/><ellipse cx="640" cy="540" rx="40" ry="24" fill="url(#bl)"/>'
    for x in (480, 600):
        b += f'<ellipse cx="{x}" cy="482" rx="19" ry="28" fill="{INK}"/><circle cx="{x+7}" cy="469" r="8" fill="#fff"/><circle cx="{x-6}" cy="494" r="3.5" fill="#fff" opacity=".8"/>'
        b += f'<rect x="{x-22}" y="420" width="44" height="13" rx="6.5" fill="{HAIR}" transform="rotate({-6 if x<540 else 6} {x} 426)"/>'
    b += f'<ellipse cx="540" cy="528" rx="10" ry="7" fill="{SKS}"/>'
    b += '<path d="M506 560 Q540 563 574 560 Q570 602 540 606 Q510 602 506 560Z" fill="#5A2219"/><path d="M520 590 Q540 580 560 590 Q552 604 540 605 Q528 604 520 590Z" fill="#EF7F74"/>'
    return svg(b, defs)

# ---------------------------------------------------------------- 2 Geometrik Tegas (mid-century, angular)
def s_geo():
    b = '<circle cx="540" cy="560" r="330" fill="#FBE3BF"/>' + shadow(op=.08)
    k = 'stroke-linejoin="miter"'
    # legs: thin straight sticks
    b += f'<path d="M512 930 L506 1196" stroke="{SK}" stroke-width="18"/><path d="M572 930 L612 1186" stroke="{SKS}" stroke-width="18"/>'
    b += f'<path d="M506 1150 L506 1196" stroke="#fff" stroke-width="22"/><path d="M606 1140 L612 1186" stroke="#fff" stroke-width="22"/>'
    b += f'<path d="M470 1222 L496 1190 L536 1190 L542 1222Z" fill="#2B2B30"/><path d="M582 1214 L604 1182 L646 1182 L656 1214Z" fill="#2B2B30"/>'
    # skirt: big trapezoid
    b += f'<path d="M462 790 L618 790 L700 950 L380 950Z" fill="{RED}"/><path d="M540 790 L618 790 L700 950 L590 950Z" fill="{REDS}" opacity=".5"/>'
    # torso: trapezoid with square shoulders
    b += f'<path d="M430 620 L650 620 L620 800 L460 800Z" fill="{SH}"/><path d="M540 620 L650 620 L620 800 L540 800Z" fill="{SHS}" opacity=".6"/>'
    b += f'<path d="M506 620 L540 668 L574 620Z" fill="{SK}"/><path d="M500 616 L540 668 L520 676Z M580 616 L540 668 L560 676Z" fill="#fff" stroke="{SHS}" stroke-width="3"/>'
    b += f'<path d="M533 664 L547 664 L560 760 L540 784 L520 760Z" fill="{RED}"/>'
    # left arm: angular, book
    b += f'<path d="M438 632 L404 742 L440 838" stroke="{SH}" stroke-width="40" fill="none" stroke-linejoin="miter"/>'
    b += f'<path d="M412 712 L404 742 L440 838" stroke="{SK}" stroke-width="18" fill="none" stroke-linejoin="miter"/>'
    b += f'<g transform="translate(456 872) rotate(-8)"><rect x="-58" y="-74" width="116" height="148" fill="{BLU}"/><rect x="-58" y="-74" width="16" height="148" fill="{BLUS}"/></g>'
    b += f'<path d="M430 830 L462 822 L456 852Z" fill="{SK}"/>'
    # right arm: zig-zag wave
    b += f'<path d="M640 632 L716 586" stroke="{SH}" stroke-width="40"/><path d="M700 596 L742 506 L770 420" stroke="{SK}" stroke-width="18" fill="none" stroke-linejoin="miter"/>'
    b += f'<path d="M752 420 L770 376 L792 420 L780 434Z" fill="{SK}"/>'
    # head: hexagonal, sharp helmet hair
    b += f'<path d="M526 560 L554 560 L554 626 L526 626Z" fill="{SKS}"/>'
    b += f'<path d="M378 300 L540 236 L702 300 L716 520 L640 600 L440 600 L364 520Z" fill="{HAIR}"/>'
    b += f'<path d="M410 380 L670 380 L686 500 L620 580 L460 580 L394 500Z" fill="{SK}"/>'
    b += f'<path d="M396 380 L430 300 L480 360 L530 290 L580 362 L640 296 L684 380Z" fill="{HAIR}"/>'
    b += f'<path d="M640 300 L690 280 L700 300 L650 318Z" fill="{ORG}"/>'
    for x in (490, 590):
        b += f'<rect x="{x-7}" y="430" width="14" height="30" fill="{INK}"/><path d="M{x-22} {412 if x<540 else 404} L{x+22} {404 if x<540 else 412}" stroke="{INK}" stroke-width="7"/>'
    b += f'<path d="M540 470 L552 504 L534 504Z" fill="{SKS}"/><path d="M510 528 L570 528 L540 556Z" fill="#5A2219"/>'
    b += f'<circle cx="452" cy="512" r="14" fill="#E9796C" opacity=".55"/><circle cx="628" cy="512" r="14" fill="#E9796C" opacity=".55"/>'
    return svg(b)

# ---------------------------------------------------------------- 3 Karet (rubber-hose: noodle limbs, thick outline, bouncy)
def s_karet():
    o = f'stroke="{INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"'
    def noodle(d, w=34, c=SK):
        return f'<path d="{d}" stroke="{INK}" stroke-width="{w+14}" fill="none" stroke-linecap="round"/><path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round"/>'
    b = shadow(rx=230, op=.1)
    b += noodle("M510 930 C480 1020 540 1080 500 1170") + noodle("M580 930 C620 1010 560 1090 626 1160")
    b += f'<path d="M430 1214 Q428 1150 500 1150 Q578 1150 584 1206 Q586 1232 556 1232 L452 1232 Q430 1232 430 1214Z" fill="#2B2B30" {o}/>'
    b += f'<path d="M560 1206 Q558 1142 630 1142 Q708 1142 714 1198 Q716 1224 686 1224 L582 1224 Q560 1224 560 1206Z" fill="#2B2B30" {o}/>'
    b += f'<path d="M414 800 Q540 760 666 800 Q740 900 712 960 Q540 1010 368 960 Q340 900 414 800Z" fill="{RED}" {o}/>'
    b += noodle("M446 660 C380 720 420 800 450 846")
    b += f'<path d="M440 616 Q540 586 640 616 Q690 720 650 812 Q540 836 430 812 Q390 720 440 616Z" fill="{SH}" {o}/>'
    b += f'<path d="M532 630 L548 630 L560 740 L540 764 L520 740Z" fill="{RED}" {o}/>'
    b += book(462, 880, -14) + f'<circle cx="460" cy="850" r="30" fill="{SK}" {o}/>'
    b += noodle("M636 650 C720 640 700 520 770 440")
    b += f'<circle cx="778" cy="418" r="38" fill="{SK}" {o}/><path d="M748 400 q-16 -20 -4 -36" fill="none" {o}/>'
    b += f'<ellipse cx="540" cy="452" rx="200" ry="186" fill="{HAIR}" {o}/>'
    b += f'<ellipse cx="540" cy="482" rx="164" ry="150" fill="{SK}" {o}/>'
    b += f'<path d="M378 440 Q392 290 540 284 Q690 290 704 440 Q650 350 540 372 Q450 352 378 440Z" fill="{HAIR}"/>'
    b += f'<circle cx="650" cy="320" r="22" fill="{ORG}" {o}/>'
    for x in (488, 594):
        b += f'<ellipse cx="{x}" cy="478" rx="30" ry="40" fill="#fff" {o}/><ellipse cx="{x+6}" cy="488" rx="14" ry="20" fill="{INK}"/><circle cx="{x+11}" cy="480" r="5" fill="#fff"/>'
    b += f'<path d="M490 548 Q540 610 594 548 Q540 566 490 548Z" fill="#5A2219" {o}/>'
    b += f'<circle cx="430" cy="538" r="16" fill="#F28B86" opacity=".7"/><circle cx="652" cy="538" r="16" fill="#F28B86" opacity=".7"/>'
    return svg(b)

# ---------------------------------------------------------------- 4 Infografis (tiny features, flat, half-shade, clean)
def s_info():
    def half(d, base, shade, cid):
        return f'<clipPath id="{cid}"><path d="{d}"/></clipPath><path d="{d}" fill="{base}"/><rect x="540" y="0" width="600" height="1350" fill="{shade}" opacity=".45" clip-path="url(#{cid})"/>'
    b = f'<circle cx="540" cy="700" r="420" fill="#E3EFF8"/>' + shadow(op=.08)
    b += cap((512, 900), (508, 1180), 40, 34, SK) + cap((568, 900), (600, 1176), 40, 34, SKS)
    b += f'<rect x="478" y="1176" width="64" height="30" rx="15" fill="#2B2B30"/><rect x="574" y="1170" width="64" height="30" rx="15" fill="#2B2B30"/>'
    b += half("M450 780 L630 780 L668 920 Q540 940 412 920Z", RED, REDS, "i1")
    b += cap((452, 650), (436, 800), 36, 32, SK)
    b += half("M450 600 Q540 586 630 600 L640 800 L440 800Z", SH, SHS, "i2")
    b += f'<path d="M533 612 L547 612 L554 700 L540 716 L526 700Z" fill="{RED}"/>'
    b += f'<rect x="404" y="790" width="96" height="120" rx="8" fill="{BLU}" transform="rotate(-6 452 850)"/>'
    b += cap((628, 640), (700, 560), 36, 32, SK) + cap((700, 560), (736, 460), 32, 28, SK) + '<circle cx="740" cy="448" r="24" fill="#C98A5E"/>'
    b += f'<rect x="526" y="540" width="28" height="64" fill="{SKS}"/>'
    b += half("M420 420 A120 120 0 1 1 660 420 A120 120 0 1 1 420 420Z", SK, SKS, "i3")
    b += f'<path d="M412 430 Q404 290 540 286 Q676 290 668 430 Q668 520 650 560 L640 440 Q600 380 540 384 Q480 380 440 440 L430 560 Q412 520 412 430Z" fill="{HAIR}"/>'
    b += f'<rect x="608" y="326" width="44" height="16" rx="8" fill="{ORG}" transform="rotate(-24 630 334)"/>'
    b += f'<circle cx="504" cy="452" r="8" fill="{INK}"/><circle cx="576" cy="452" r="8" fill="{INK}"/><path d="M522 494 Q540 506 558 494" stroke="{INK}" stroke-width="6" fill="none" stroke-linecap="round"/>'
    return svg(b)

# ---------------------------------------------------------------- 5 Ilustrasi Startup (long limbs, small head, big hands/feet)
def s_startup():
    b = f'<path d="M180 1240 Q200 700 540 640 Q900 700 920 1240Z" fill="#FDE7C8"/>' + shadow(rx=260, op=.08)
    b += f'<path d="M500 820 C490 960 470 1080 440 1196 L500 1200 C540 1080 548 960 556 840Z" fill="{SK}"/>'
    b += f'<path d="M560 840 C600 960 650 1060 690 1180 L744 1170 C720 1060 650 940 620 820Z" fill="{SKS}"/>'
    b += f'<path d="M380 1212 Q390 1176 450 1180 L520 1186 Q540 1214 520 1226 L392 1226Z" fill="#2B2B30"/><path d="M660 1190 Q690 1160 750 1164 L800 1176 Q812 1204 790 1214 L670 1212Z" fill="#2B2B30"/>'
    b += f'<path d="M470 700 L630 700 L700 900 Q580 930 420 900Z" fill="{RED}"/>'
    b += f'<path d="M480 470 Q540 450 610 470 L640 720 L456 720Z" fill="{SH}"/>'
    b += f'<path d="M490 480 C420 560 380 680 420 780" stroke="{SK}" stroke-width="40" fill="none" stroke-linecap="round"/>'
    b += f'<g transform="translate(420 812) rotate(-10)"><rect x="-70" y="-60" width="140" height="120" rx="8" fill="{BLU}"/></g>'
    b += f'<ellipse cx="430" cy="790" rx="36" ry="28" fill="{SK}"/>'
    b += f'<path d="M604 484 C680 450 720 380 740 280" stroke="{SK}" stroke-width="40" fill="none" stroke-linecap="round"/>'
    b += f'<path d="M712 262 Q716 206 750 210 Q784 214 780 262 Q790 300 752 306 Q714 302 712 262Z" fill="{SK}"/>'
    b += f'<path d="M530 400 L556 400 L560 470 L526 470Z" fill="{SKS}"/>'
    b += f'<ellipse cx="545" cy="350" rx="58" ry="66" fill="{SK}"/>'
    b += f'<path d="M486 350 Q480 270 548 268 Q614 270 610 340 Q600 300 556 298 Q520 320 486 350Z M486 350 Q470 420 500 440 L494 360Z" fill="{HAIR}"/>'
    b += f'<path d="M532 360 Q536 372 528 376" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M546 394 Q560 402 572 392" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    return svg(b)

# ---------------------------------------------------------------- 6 Anime Cel (1:4.5, line art + hard cel shadow)
def s_anime():
    L = f'stroke="#3A2A22" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'
    b = shadow(rx=170, op=.1)
    b += f'<path d="M510 860 L500 1170 L532 1170 L548 860Z" fill="{SK}" {L}/><path d="M568 860 L604 1160 L636 1156 L606 860Z" fill="{SK}" {L}/>'
    b += f'<path d="M500 1110 L500 1170 L532 1170 L534 1110Z M602 1100 L606 1160 L636 1156 L632 1098Z" fill="#fff" {L}/>'
    b += f'<path d="M474 1196 Q476 1166 506 1166 L536 1166 Q552 1190 544 1204 L478 1204Z" fill="#2B2B30" {L}/><path d="M590 1186 Q594 1156 622 1156 L650 1154 Q664 1178 656 1194 L594 1194Z" fill="#2B2B30" {L}/>'
    b += f'<path d="M466 740 L614 740 L668 880 Q540 904 412 880Z" fill="{RED}" {L}/><path d="M560 740 L614 740 L668 880 Q620 890 590 892Z" fill="{REDS}"/>'
    b += f'<path d="M472 560 L608 560 L620 750 L460 750Z" fill="{SH}" {L}/><path d="M560 560 L608 560 L620 750 L572 750Z" fill="{SHS}"/>'
    b += f'<path d="M520 560 L540 600 L560 560" fill="none" {L}/><path d="M533 596 L547 596 L556 690 L540 708 L524 690Z" fill="{RED}" {L}/>'
    b += f'<path d="M470 570 L438 680 L452 790" stroke="#3A2A22" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M470 570 L438 680 L452 790" stroke="{SK}" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    b += f'<path d="M456 566 Q428 600 432 640 L476 640 Z" fill="{SH}" {L}/>'
    b += f'<g transform="translate(466 820) rotate(-10)"><rect x="-50" y="-66" width="100" height="132" rx="6" fill="{BLU}" {L}/></g>'
    b += f'<path d="M606 572 L690 520 L716 420" stroke="#3A2A22" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M606 572 L690 520 L716 420" stroke="{SK}" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    b += f'<path d="M604 562 Q646 552 664 580 L628 606Z" fill="{SH}" {L}/><ellipse cx="720" cy="400" rx="22" ry="28" fill="{SK}" {L}/>'
    b += f'<path d="M526 500 L554 500 L556 566 L524 566Z" fill="{SKS}" {L}/>'
    # head 1:4.5
    b += f'<path d="M420 380 Q410 250 540 240 Q670 250 660 380 Q668 500 640 560 L440 560 Q412 500 420 380Z" fill="{HAIR}" {L}/>'
    b += f'<path d="M444 370 Q444 470 486 512 Q514 540 540 542 Q566 540 594 512 Q636 470 636 370 Q540 330 444 370Z" fill="{SK}" {L}/>'
    b += f'<path d="M600 380 Q636 380 636 400 Q636 470 594 512 Q610 450 600 380Z" fill="{SKS}" opacity=".6"/>'
    b += f'<path d="M430 390 L452 300 L480 360 L510 286 L540 356 L576 288 L600 360 L630 300 L650 392 Q640 290 540 268 Q440 290 430 390Z" fill="{HAIR}" {L}/>'
    b += f'<path d="M470 300 Q520 282 570 292" stroke="#6A5A54" stroke-width="8" fill="none" stroke-linecap="round"/>'
    b += f'<rect x="604" y="300" width="40" height="14" rx="7" fill="{ORG}" {L} transform="rotate(-30 624 307)"/>'
    for x in (500, 580):
        b += f'<path d="M{x-22} 424 Q{x} 398 {x+22} 424 L{x+20} 452 Q{x} 462 {x-20} 452Z" fill="#fff" {L}/>'
        b += f'<ellipse cx="{x+2}" cy="436" rx="12" ry="16" fill="#6B3E26"/><ellipse cx="{x+2}" cy="438" rx="6" ry="9" fill="#1A0D08"/><circle cx="{x+7}" cy="428" r="4.5" fill="#fff"/>'
        b += f'<path d="M{x-26} 422 Q{x} 392 {x+26} 418" stroke="#24160F" stroke-width="7" fill="none" stroke-linecap="round"/>'
    b += f'<path d="M541 470 L536 486 L544 486" stroke="{SKS}" stroke-width="3" fill="none"/><path d="M522 504 Q540 520 558 504" fill="#7A2E24" {L}/>'
    b += f'<ellipse cx="478" cy="478" rx="18" ry="8" fill="#F28B86" opacity=".5"/><ellipse cx="602" cy="478" rx="18" ry="8" fill="#F28B86" opacity=".5"/>'
    return svg(b)

# ---------------------------------------------------------------- 7 Potongan Kertas (paper cut layers with drop shadows + texture)
def s_kertas():
    defs = ('<filter id="pp" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#5A3A20" flood-opacity=".28"/></filter>'
            '<filter id="tx"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .08 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>')
    F = 'filter="url(#pp)"'
    def wob(cx, cy, rx, ry, n=36, amp=4, seed=1):
        pts = []
        for i in range(n):
            t = 2*math.pi*i/n
            r = 1 + amp/100*math.sin(5*t+seed)*math.cos(3*t-seed)
            pts.append(f"{cx+rx*r*math.cos(t):.1f} {cy+ry*r*math.sin(t):.1f}")
        return "M" + " L".join(pts) + "Z"
    b = f'<path d="{wob(540,700,430,430,60,3,2)}" fill="#F6E3C9" {F}/>' + shadow(op=.1)
    b += f'<g {F}>' + cap((506, 930), (502, 1170), 50, 44, SK) + '</g><g ' + F + '>' + cap((582, 930), (612, 1160), 50, 44, SKS) + '</g>'
    b += f'<path d="M450 1220 Q448 1170 502 1168 Q560 1168 566 1212 L566 1226 L452 1226Z" fill="#2B2B30" {F}/><path d="M562 1210 Q560 1160 614 1158 Q672 1158 678 1202 L678 1216 L564 1216Z" fill="#2B2B30" {F}/>'
    b += f'<path d="M420 792 L470 784 L540 788 L610 784 L660 792 L700 950 L620 962 L540 958 L460 962 L380 950Z" fill="{RED}" {F}/>'
    b += f'<g {F}>' + cap((446, 654), (416, 760), 70, 58, SH) + '</g>'
    b += f'<path d="M432 612 Q540 590 648 612 L654 812 L426 812Z" fill="{SH}" {F}/>'
    b += f'<path d="M533 628 L547 628 L560 740 L540 764 L520 740Z" fill="{RED}" {F}/>'
    b += f'<g {F}>' + cap((418, 742), (438, 836), 42, 36, SK) + '</g>' + f'<g {F}>' + book(452, 872, -12) + f'</g><circle cx="452" cy="842" r="26" fill="{SK}" {F}/>'
    b += f'<g {F}>' + cap((634, 640), (686, 598), 70, 62, SH) + '</g>' + f'<g {F}>' + cap((690, 596), (744, 518), 42, 38, SK) + cap((744, 518), (772, 432), 38, 34, SK) + f'</g><circle cx="776" cy="412" r="32" fill="{SK}" {F}/>'
    b += f'<path d="{wob(540,440,204,198,48,3,4)}" fill="{HAIR}" {F}/>'
    b += f'<path d="{wob(540,478,162,152,48,2.5,1)}" fill="{SK}" {F}/>'
    b += f'<path d="M376 440 L392 330 L460 280 L540 268 L620 280 L690 330 L706 440 L650 372 L600 352 L560 398 L470 362 L420 372Z" fill="{HAIR}" {F}/>'
    b += f'<path d="M612 314 L680 290 L688 312 L620 336Z" fill="{ORG}" {F}/>'
    for x in (482, 598):
        b += f'<ellipse cx="{x}" cy="484" rx="18" ry="24" fill="{INK}" {F}/><circle cx="{x+6}" cy="474" r="6" fill="#fff"/>'
    b += f'<path d="M506 556 L574 556 L556 596 L524 596Z" fill="#5A2219" {F}/>'
    b += f'<circle cx="436" cy="540" r="20" fill="#F28B86" opacity=".7"/><circle cx="644" cy="540" r="20" fill="#F28B86" opacity=".7"/>'
    b += '<rect width="1080" height="1350" filter="url(#tx)" fill="#000" opacity="1"/>'
    return svg(b, defs)

STY = [("lembut", s_lembut), ("geometrik", s_geo), ("karet", s_karet), ("infografis", s_info), ("startup", s_startup), ("anime", s_anime), ("kertas", s_kertas)]
for k, f in STY:
    open(os.path.join(OUT, f"{k}.svg"), "w").write(f())
print("ok", len(STY))
