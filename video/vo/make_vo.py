"""VO Siti lewat ai33 + timing kata (ElevenLabs forced alignment).
Pakai: python3 make_vo.py <folder-episode>   (folder berisi lines.json + script.txt)
Patuh antrean ai33 bersama: cek task pending dulu (>=4 -> tunggu)."""
import json, os, re, subprocess, sys, time

EP = sys.argv[1]
KEY, EL = os.environ['AI33_API_KEY'], os.environ['ELEVENLABS_API_KEY']
VOICE = 'elevenlabs_WAotVoK2Yv2ufjocfYYs'  # Siti
os.chdir(EP)

def curl(*a):
    return subprocess.run(['curl', '-sS', *a], check=True, capture_output=True, text=True).stdout

def pending():
    d = json.loads(curl('-H', f'xi-api-key: {KEY}', 'https://api.ai33.pro/v3/tasks?page=1&limit=20'))
    items = d.get('data') or d.get('tasks') or d.get('items') or []
    return sum(1 for x in items if str(x.get('status', '')).lower() not in ('done', 'error', 'failed', 'completed'))

if not os.path.exists('raw.mp3'):
    for _ in range(40):
        n = pending()
        if n < 4: break
        print('antrean ai33', n, '-> tunggu'); time.sleep(20)
    text = open('script.txt').read()
    for attempt in range(5):
        r = json.loads(curl('-H', f'xi-api-key: {KEY}', '-X', 'POST', 'https://api.ai33.pro/v3/text-to-speech',
                            '--form-string', f'text={text}', '--form-string', f'voice_id={VOICE}', '--form-string', 'speed=1.05'))
        tid = r.get('task_id')
        if tid: break
        print('submit ditolak:', str(r)[:200]); time.sleep(30 * (attempt + 1))
    print('task', tid)
    for _ in range(150):
        time.sleep(4)
        s = json.loads(curl('-H', f'xi-api-key: {KEY}', f'https://api.ai33.pro/v1/task/{tid}'))
        if s.get('status') in ('done', 'error'): break
    json.dump(s, open('result.json', 'w'))
    assert s.get('status') == 'done', s
    curl('-L', '-o', 'raw.mp3', s['metadata']['audio_url'])
    print('credits', s.get('credit_cost'))

if not os.path.exists('align.json'):
    curl('-X', 'POST', 'https://api.elevenlabs.io/v1/forced-alignment', '-H', f'xi-api-key: {EL}',
         '-F', 'file=@raw.mp3', '--form-string', f"text={open('script.txt').read()}", '-o', 'align.json')

norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
lines = json.load(open('lines.json'))
al = [w for w in json.load(open('align.json'))['words'] if norm(w['text'])]
words, segs, k = [], [], 0
for l in lines:
    first = None
    for tok in l['text'].split():
        target, acc, s0 = norm(tok), '', None
        while acc != target:
            w = al[k]; k += 1
            s0 = w['start'] if s0 is None else s0
            acc += norm(w['text'])
            assert target.startswith(acc), (tok, acc)
        words.append({'w': tok, 's': round(s0, 3), 'e': round(w['end'], 3), 'line': l['id']})
        first = first or words[-1]
    segs.append({'id': l['id'], 'start': first['s'], 'end': words[-1]['e']})
total = round(segs[-1]['end'] + 1.8, 3)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'raw.mp3', '-af', f'apad=whole_dur={total},loudnorm=I=-14:TP=-1.5:LRA=11',
                '-ar', '48000', '-ac', '2', 'vo.wav'], check=True)
json.dump({'total': total, 'segments': segs, 'words': words, 'voice': f'ai33 {VOICE} (Siti)'}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
print(EP, 'total', total, 'detik')
for s in segs: print(' ', s['id'], s['start'], '-', s['end'])
