"""Timing kata lokal (MMS forced alignment, gratis) dengan format align.json yang sama seperti ElevenLabs.
Pakai: python align_lokal.py <folder-episode>...   Butuh torch, torchaudio, soundfile. Dipakai saat kuota ElevenLabs habis."""
import json, os, re, subprocess, sys
import soundfile as sf, torch
from torchaudio.pipelines import MMS_FA as B
model = B.get_model(with_star=False).eval(); tok, ali = B.get_tokenizer(), B.get_aligner()
for ep in sys.argv[1:]:
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{ep}/raw.mp3', '-ac', '1', '-ar', str(B.sample_rate), '/tmp/al.wav'], check=True)
    wav = torch.from_numpy(sf.read('/tmp/al.wav', dtype='float32')[0])[None]
    words = open(f'{ep}/script.txt').read().split()
    with torch.inference_mode(): em, _ = model(wav)
    spans = ali(em[0], tok([re.sub(r'[^a-z]', '', w.lower()) for w in words])); k = wav.shape[1] / em.shape[1] / B.sample_rate
    out = [{'text': w, 'start': round(s[0].start * k, 3), 'end': round(s[-1].end * k, 3), 'score': round(sum(x.score * len(x) for x in s) / sum(len(x) for x in s), 3)} for w, s in zip(words, spans)]
    json.dump({'words': out, 'aligner': 'MMS_FA lokal'}, open(f'{ep}/align.json', 'w'), ensure_ascii=False)
    print(ep, 'skor terendah', sorted((o['score'], o['text']) for o in out)[:4])
