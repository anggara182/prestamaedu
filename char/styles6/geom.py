# shared helpers for hand-built style studies
import math

def f(v):
    return f"{v:.1f}"

def cr(pts, closed=True, k=1.0):
    """Catmull-Rom spline through points -> cubic bezier path (smooth organic shapes)."""
    n = len(pts)
    if n < 3:
        return "M" + " L".join(f"{f(x)} {f(y)}" for x, y in pts)
    P = (lambda i: pts[i % n]) if closed else (lambda i: pts[max(0, min(n - 1, i))])
    d = f"M{f(pts[0][0])} {f(pts[0][1])}"
    rng = range(n) if closed else range(n - 1)
    for i in rng:
        p0, p1, p2, p3 = P(i - 1), P(i), P(i + 1), P(i + 2)
        c1 = (p1[0] + (p2[0] - p0[0]) / 6 * k, p1[1] + (p2[1] - p0[1]) / 6 * k)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6 * k, p2[1] - (p3[1] - p1[1]) / 6 * k)
        d += f" C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}"
    return d + ("Z" if closed else "")

def limb(pts, widths):
    """tapered limb through joint points with per-point widths -> closed smooth outline"""
    L, R = [], []
    n = len(pts)
    for i, (x, y) in enumerate(pts):
        a = pts[max(0, i - 1)]; b = pts[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]; l = math.hypot(dx, dy) or 1
        nx, ny = -dy / l, dx / l
        w = widths[i] / 2
        L.append((x + nx * w, y + ny * w)); R.append((x - nx * w, y - ny * w))
    # round caps: add a point beyond each end
    def cap(p, q, w):
        dx, dy = p[0] - q[0], p[1] - q[1]; l = math.hypot(dx, dy) or 1
        return (p[0] + dx / l * w * 0.55, p[1] + dy / l * w * 0.55)
    end = cap(pts[-1], pts[-2], widths[-1] / 2); start = cap(pts[0], pts[1], widths[0] / 2)
    ring = L + [end] + R[::-1] + [start]
    return cr(ring, True)

def ell(cx, cy, rx, ry, rot=0, **a):
    at = " ".join(f'{k.replace("_", "-")}="{v}"' for k, v in a.items())
    return f'<ellipse cx="{f(cx)}" cy="{f(cy)}" rx="{f(rx)}" ry="{f(ry)}" transform="rotate({rot} {f(cx)} {f(cy)})" {at}/>'

def path(d, **a):
    at = " ".join(f'{k.replace("_", "-")}="{v}"' for k, v in a.items())
    return f'<path d="{d}" {at}/>'

def svg(body, defs="", w=1080, h=1350, bg="#FBF8F3"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><defs>{defs}</defs><rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>'

def hand_open(cx, cy, s, rot, fill, **a):
    """open palm with 4 fingers + thumb, fingers point up at rot=0"""
    g = f'<g transform="translate({f(cx)} {f(cy)}) rotate({rot}) scale({s})">'
    g += path(cr([(-22, 6), (-24, -18), (-14, -30), (14, -30), (24, -18), (22, 8), (12, 24), (-12, 24)]), fill=fill, **a)
    for x, l, r in ((-17, 30, -10), (-6, 38, -3), (6, 37, 3), (16, 30, 9)):
        g += f'<g transform="translate({x} -24) rotate({r})">' + path(cr([(-5.5, 2), (-5.5, -l + 6), (0, -l), (5.5, -l + 6), (5.5, 2)], True), fill=fill, **a) + "</g>"
    g += f'<g transform="translate(-20 6) rotate(-50)">' + path(cr([(-6, 2), (-6, -22), (0, -28), (6, -22), (6, 2)]), fill=fill, **a) + "</g>"
    return g + "</g>"
