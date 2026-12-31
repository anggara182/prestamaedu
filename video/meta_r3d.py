"""Kumpulkan public/r3d/*/meta.json menjadi src/r3d-meta.json."""
import json,glob,os
m={os.path.basename(os.path.dirname(f)):json.load(open(f)) for f in sorted(glob.glob('public/r3d/*/meta.json'))}
json.dump(m,open('src/r3d-meta.json','w'),indent=0);print(len(m),list(m))
