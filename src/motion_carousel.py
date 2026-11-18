"""Convert canvas carousel slides (.dc.html) into Remotion motion modules.

Each slide keeps its exact canvas design; elements get CSS keyframe animations driven by a
paused-animation clock (--t), so every frame is deterministic in Remotion.
Usage: python3 src/motion_carousel.py <out.ts> <slide.dc.html>...
"""
import json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup

BLOB = {  # canvas blob id -> file in video/public/v3
    '31775c70662e6e7deca0da4119779fa7': 'layer-belajar20-bg.svg',
    'f4dc85ad147a84e05fbe2dd8f50c2a9e': 'full-anak-tablet.svg',
    '72c44de8a440a0fe190b3f010a1a8b18': 'fg-dimas-pensil.svg',
    'ca0a96c26c7081b74396278f2a459a8f': 'lineup-aisyah.svg',
    '8b6c2533476bcd7fb89c2c1c46283ec4': 'full-tentor-datang.svg',
    '19cd9fef575a6cdf23bcab0f077bc6eb': 'fg-bayu-balok.svg',
    '1aef67736892ecb02c81d08819d07f66': 'lineup-bayu.svg',
    '2ddfe8f37b20846b28342f5288a8ecb0': 'layer-belajar20-fg.svg',
    'a9d42578174ed9abbfcc0ad5ae217de1': 'layer-lesDiRumah-bg.svg',
    'd7d6ad79e751b2fad7523db3b57aa000': 'layer-lesDiRumah-fg.svg',
    '1fe3424e8360e33610948a72c8896526': 'layer-prSulit-bg.svg',
    '3b1c7fedadef82d487cf9d892752afb5': 'layer-prSulit-fg.svg',
    'f430a19dad2491e7bc72b1c69fbd48a5': 'layer-selesai-bg.svg',
    '236ac953ca7d5eb8d35078fede4b66e2': 'layer-selesai-fg.svg',
    '875f59971f3e20c7c05998286205615b': 'layer-tanda1-bg.svg',
    'c3612080d99ce5f48203e575d98b36d0': 'layer-tanda1-fg.svg',
    '33924334c54b5aeb3e2a3157f5f9e33d': 'layer-tanda2-bg.svg',
    'c3b439b559000924629e5f7d7b3b14d3': 'layer-tanda2-fg.svg',
    '7d612eff00829c7d9ef5c8e8fb9ae3fe': 'layer-tanda3-bg.svg',
    '631a4563ece1e4d2bf4ffdc998ad6b23': 'layer-tanda3-fg.svg',
    'ba5828c19960ddcb20a21708f7505fb7': 'layer-tanda4-bg.svg',
    'a25e1bf56ce9a5479d02a8f0d6b90383': 'layer-tanda4-fg.svg',
    'd061b5146164e14ebd2c36b8f79c6779': 'layer-tanda5-bg.svg',
    '725ee7ea997fb14314ec98dab9645a12': 'layer-tanda5-fg.svg',
    '498a94ead541381616a1bbe1732d9e1e': 'layer-tentorDatang-bg.svg',
    '7bf47bd4837d2e5d47085cd5b5b70988': 'layer-tentorDatang-fg.svg',
    'b9c8bd20a9db40908fdc654225c6e091': 'fg-salma-buku.svg',
  # canvas blob id -> file in video/public/v3
    'b82c6701e9cf3e412d1358fce5851ece': 'logo-white.png', '07191a03865d84166680b5aa7efebaa8': 'logo-blue-orange.png',
    '3fc47930849789a691a92a6640c3a530': 'bg-halaman.svg', '5627ce76a98920c8ead1a927fe0c0903': 'bg-kamar.svg',
    '3aea07213c91d195380630f2795c5a7d': 'bg-kelas.svg', 'b8b9330380633823f0a32e484b9aa515': 'bg-ruangtamu.svg',
    'ef2903ec2ebfcd187658653a0bdd80ca': 'bg-teras.svg', '37e8a60e362990f300c7cac5080cf8f0': 'fg-aisyah-dengar.svg',
    '0f040e75ed2048d6c5dafac56232f32e': 'fg-arya-silang.svg', '471840f4b9f8bacadc96fe283691b363': 'fg-bayu-balok.svg',
    '473fed9b4ccfa8fc127c2e387a2dfa69': 'fg-dimas-pensil.svg', '40cffef28fc25317e37358b6a9c8873a': 'fg-dinda-lambai.svg',
    'd014864ea957014b51b640dd725d098d': 'fg-fajar-tunjuk.svg', '70b7d3dfafb9714316b93907af696297': 'fg-laila-tunjuk.svg',
    'c747de514732dad8653f6512eb887a1d': 'fg-nisa-senang.svg', '8f3fdd85a16cdd028ca3502d31729189': 'fg-nisa-tunjuk.svg',
    '75d78fbea7f010fc43fcb3152d7d3a7f': 'fg-salma-buku.svg', 'e2df65a925e30fc7b5bcbcd3ff4ed838': 'fg-tari-mindmap.svg',
    'cdc315a4f703594663543e44a440f047': 'fg-zahra-pipi.svg', '5bdf727d5b16fba9a0569452585cf0ad': 'lineup-tari.svg',
    '40b1163e3efaada81cee4423153f771d': 'lineup-aisyah.svg', '0ce91e4bf629183e59e6d62537adacb8': 'lineup-bayu.svg',
    '4e8022f0c472e33a58a461eb766ca808': 'fg-sekar-buku.svg', '645540df1f3d66bf5bc5e80a0e99a357': 'full-tentor-datang.svg',
    '37e4e529d96fa96cb0890a6b69717cab': 'full-anak-tablet.svg', 'b57ab1426ca1b720f20df0de6f530128': 'scene-lesDiRumah-bg.svg',
    'feeba60a35a9bd32c66eb9375b025b1b': 'scene-lesDiRumah-fg.svg', '5834b3f2e44c481b82f448a64a339242': 'scene-lesDiRumah.svg',
}
TEXT_CLASSES = {'T', 'eb', 'sub', 'pg', 'ft'}

def tag(el, kind, d):
    el['class'] = el.get('class', []) + [f'a-{kind}']
    el['style'] = (el.get('style', '').rstrip(';') + f';--d:{d:.2f}s').lstrip(';')

def convert(path):
    src = Path(path).read_text()
    css = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
    soup = BeautifulSoup(re.search(r'</helmet>(.*?)</x-dc>', src, re.S).group(1), 'html.parser')
    root = soup.find('div', class_='s')
    t_text, t_fg = 0.25, 0.45
    for el in root.find_all(True):
        cls = set(el.get('class', []))
        if any('a-' in c for p in el.parents if p is not None and p.get('class') for c in p.get('class', [])):
            continue  # an ancestor already animates
        style = el.get('style', '').replace(' ', '')
        if 'bgi' in cls:
            tag(el, 'kb', 0)
        elif 'hd' in cls:
            tag(el, 'fade', 0.05)
        elif 'fg' in cls or (el.name == 'img' and 'z-index:11' in style):
            tag(el, 'rise', t_fg); t_fg += 0.16
        elif cls & TEXT_CLASSES or 'glassl' in cls or 'display:flex;gap:20px' in style or (el.name == 'div' and style.startswith('text-align:center') and el.parent.get('style', '').replace(' ', '').find('grid-template-columns') >= 0):
            tag(el, 'blur', t_text); t_text += 0.11
    for img in root.find_all('img'):
        m = re.search(r'/_blob/([0-9a-f]{32})', img.get('src', ''))
        if m:
            img['src'] = '@@' + BLOB[m.group(1)]
    css = re.sub(r'@import[^;]+;', '', css)
    return {'css': css, 'html': str(root)}

out, slides = sys.argv[1], sys.argv[2:]
mods = [convert(p) for p in slides]
Path(out).write_text('// Generated by src/motion_carousel.py from the canvas slides. Do not edit by hand.\nexport const SLIDES: { css: string; html: string }[] = ' + json.dumps(mods, ensure_ascii=False) + ';\n')
print('slides', len(mods))
