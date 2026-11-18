import sys, re, glob
L = sys.argv[1]
OLD = ".T{font-family:'Inter Tight',sans-serif;letter-spacing:-.045em;line-height:.95}"
NEW = ".T{font-family:'Inter Tight',sans-serif;letter-spacing:0;line-height:1.05}"
def soften(m):
    v = float(m.group(1))
    return f"letter-spacing:-{min(v, .015):.3f}em".replace('-0.', '-.')
for f in sorted(glob.glob(f'{L}/V2-*.dc.html') + glob.glob(f'{L}/W1V2-*.dc.html')):
    s = open(f).read()
    s = s.replace(OLD, NEW)
    # inline tight tracking on Inter Tight elements (class contains T) -> at most -.015em
    def tag(m):
        t = m.group(0)
        if not re.search(r'class="[^"]*\bT\b', t): return t
        return re.sub(r'letter-spacing:\s*-(\.?\d*\.?\d+)em', soften, t)
    s = re.sub(r'<(?:h1|h2|h3|div|span)\b[^>]*>', tag, s)
    s = s.replace('font-weight: 800; line-height: 1; position: absolute', 'font-weight: 800; line-height: 1.05; position: absolute')
    open(f, 'w').write(s)
    print(f.split('/')[-1], s.count(NEW))
