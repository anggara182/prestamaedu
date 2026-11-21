"""Repliz helper KHUSUS akun Instagram Prestama (@prestamaedu.id). Tidak pernah menyentuh akun lain.
upload(path) -> url storage; schedule(medias, caption, when_iso, kind) -> dokumen jadwal."""
import json, os, sys, base64, mimetypes, urllib.request
ACC = "6b014746fc43f81b78b16870"  # IG @prestamaedu.id
BASE = "https://api.repliz.com/public"
AUTH = "Basic " + base64.b64encode(f"{os.environ['REPLIZ_ACCESS_KEY']}:{os.environ['REPLIZ_SECRET_KEY']}".encode()).decode()

def req(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(BASE + path, data=data, method=method, headers={"Authorization": AUTH, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(r) as f:
            t = f.read().decode(); return json.loads(t) if t else {}
    except urllib.error.HTTPError as e:
        raise SystemExit(f"{method} {path} -> {e.code}: {e.read().decode()[:400]}")

def upload(path):
    size = os.path.getsize(path); mt = mimetypes.guess_type(path)[0]
    init = req("POST", "/storage/file/init", {"filename": os.path.basename(path), "size": size, "mimetype": mt})
    put = urllib.request.Request(init["upload"], data=open(path, "rb").read(), method="PUT", headers={"Content-Type": mt})
    urllib.request.urlopen(put).read()
    req("POST", f"/storage/file/{init['id']}/complete")
    return "https://storage.repliz.com/" + init["key"]

def schedule(medias, caption, when, kind):
    body = {"accountId": ACC, "type": kind, "title": "", "description": caption, "medias": medias, "scheduleAt": when, "additionalInfo": {}}
    return req("POST", "/schedule", body)
