#!/usr/bin/env bash
# Aset karakter board v2 (gaya v7 gradasi + grain). Jalankan dari folder char/ setelah render-v7-*.tsx.
# Frekuensi grain per aset (out-v7g/grain.json) = 0,7 x skala tampil aset di board (diukur dari board live, 19 Nov 2026).
set -e
cd "$(dirname "$0")"
python3 - <<'EOF'
import json, subprocess, os
for src, f in json.load(open("out-v7g/grain.json")).items():
    src = os.path.relpath(os.path.join("..", src))
    subprocess.run(["python3", "gradasi.py", "--grain", str(f), src, "out-v7g/" + os.path.basename(src)], check=True)
EOF
