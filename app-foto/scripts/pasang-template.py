"""Pasang template desain ke aplikasi: python3 scripts/pasang-template.py <folder template>
Folder berisi template.json dan template-<jenis>-<feed|story>-<warna>.png. Butuh Pillow."""
import shutil, sys
from pathlib import Path
from PIL import Image

src, out = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'public/templates'
out.mkdir(exist_ok=True)
for png in sorted(src.glob('template-*.png')):
    Image.open(png).convert('RGBA').save(out / f'{png.stem}.webp', quality=88, method=4)
shutil.copy(src / 'template.json', out / 'template.json')
print(len(list(out.glob('*.webp'))), 'template terpasang')
