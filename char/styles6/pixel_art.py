# Pixel art board from pixsrc.png (flat chibi source): 15px grid, locked palette, 1px dark outline, blocky scene.
import os
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__))
P = 15
src = Image.open(os.path.join(D, "pixsrc.png")).convert("RGBA")
W, H = 1080 // P, 1350 // P
PAL = ["#F6C7A1", "#E3A985", "#FFFFFF", "#E8E8F0", "#2B2B3C", "#E43B44", "#A82633", "#C0CBDC", "#3E8EDE", "#2462A8", "#262038", "#F7A33B", "#1A1424", "#F08A8A", "#8E2A30"]
rgb = [tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in PAL]
grid = [[None] * W for _ in range(H)]
for gy in range(H):
    for gx in range(W):
        cell = src.crop((gx * P, gy * P, gx * P + P, gy * P + P))
        px = list(cell.getdata())
        op = [p for p in px if p[3] > 128]
        if len(op) < P * P * 0.45:
            continue
        # majority color in the cell, snapped to palette
        from collections import Counter
        snap = lambda p: min(range(len(rgb)), key=lambda i: sum((p[k] - rgb[i][k]) ** 2 for k in range(3)))
        cnt = Counter(snap(p) for p in op[:: max(1, len(op) // 40)])
        grid[gy][gx] = PAL[cnt.most_common(1)[0][0]]
OUTL = "#1A1424"
out = [[c for c in row] for row in grid]
for gy in range(H):
    for gx in range(W):
        if grid[gy][gx] is None and any(0 <= gy + dy < H and 0 <= gx + dx < W and grid[gy + dy][gx + dx] not in (None,) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            out[gy][gx] = OUTL
rects = []
for gy in range(H):
    gx = 0
    while gx < W:
        c = out[gy][gx]
        if c is None:
            gx += 1; continue
        x0 = gx
        while gx < W and out[gy][gx] == c:
            gx += 1
        rects.append(f'<rect x="{x0*P}" y="{gy*P}" width="{(gx-x0)*P}" height="{P}" fill="{c}"/>')
char = "".join(rects)
# blocky scene: banded sky, pixel clouds, grass + dirt
sky = "".join(f'<rect x="0" y="{i*90}" width="1080" height="90" fill="{c}"/>' for i, c in enumerate(["#6EC6FF", "#7FCEFF", "#91D6FF", "#A3DEFF", "#B5E5FF", "#C7ECFF", "#D7F2FF", "#E3F6FF", "#EEFAFF", "#F5FCFF", "#F5FCFF", "#F5FCFF", "#F5FCFF", "#F5FCFF", "#F5FCFF"]))
def cloud(x, y):
    cells = [(1, 0), (2, 0), (3, 0), (0, 1), (1, 1), (2, 1), (3, 1), (4, 1), (5, 1), (0, 2), (1, 2), (2, 2), (3, 2), (4, 2), (5, 2), (6, 2)]
    return "".join(f'<rect x="{x+cx*P*2}" y="{y+cy*P*2}" width="{P*2}" height="{P*2}" fill="#FFFFFF"/>' for cx, cy in cells)
ground = '<rect x="0" y="1245" width="1080" height="105" fill="#7A4E2D"/><rect x="0" y="1230" width="1080" height="30" fill="#5DBB4A"/>' + "".join(f'<rect x="{x}" y="1260" width="{P}" height="{P}" fill="#8C5D38"/>' for x in range(0, 1080, P * 4))
stars = "".join(f'<rect x="{x}" y="{y}" width="{P}" height="{P}" fill="#FFE066"/>' for x, y in [(150, 450), (165, 435), (165, 465), (180, 450), (720, 840), (735, 825), (735, 855), (750, 840)])
hcx, hcy = 420, None
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" shape-rendering="crispEdges"><defs><g id="c9">{char}</g>'
       '<clipPath id="cu9"><rect x="690" y="220" width="330" height="330"/></clipPath></defs>'
       f'{sky}{cloud(120, 120)}{cloud(700, 640)}{ground}{stars}<use href="#c9"/>'
       '<rect x="682" y="212" width="346" height="346" fill="#1A1424"/><rect x="690" y="220" width="330" height="330" fill="#FFE9B8"/>'
       '<g clip-path="url(#cu9)"><use href="#c9" transform="translate(855 400) scale(1.5) translate(-420 -630)"/></g></svg>')
open(os.path.join(D, "out", "pixel.svg"), "w").write(svg)
print("cells", sum(1 for r in out for c in r if c), "rects", len(rects))
