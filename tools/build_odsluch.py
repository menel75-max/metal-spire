#!/usr/bin/env python3
"""Buduje odsluch/index.html: wszystkie głosy z gry, pogrupowane według postaci.

Źródła: index.html (VOX_QUIPS, HERO_QUIPS, LEKTOR_QUIPS, AUDIO_FILES, FOES, TRASA)
oraz tools/voice_texts.json (teksty nagrań, których nie ma w kodzie gry).
Uruchom po każdej zmianie głosów:  python3 tools/build_odsluch.py
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
extra = json.load(open(os.path.join(ROOT, 'tools', 'voice_texts.json'), encoding='utf8'))
TEXTS, VOICES = extra['texts'], extra['voices']

def js_block(start, end):
    a = src.index(start); return src[a:src.index(end, a)]

files = dict(re.findall(r"(\w+):'(vox/[^']+\.mp3)'", js_block('const AUDIO_FILES', '\n};')))
vq_src = js_block('const VOX_QUIPS={', '};\n')
vox = {}
for key, body in re.findall(r"(?:^|[{,])'?([\wąćęłńóśźżĄĆĘŁŃÓŚŹŻ ]+?)'?:\[((?:\['q\w+', '[^']*'\],?)+)\]", vq_src):
    vox[key] = re.findall(r"\['(q\w+)', '([^']*)'\]", body)
hero_q = re.findall(r"'(q\w+)'", js_block('const HERO_QUIPS=', '];'))
lek_q = re.findall(r"'(q\w+)'", js_block('const LEKTOR_QUIPS=', '];'))
foes = re.findall(r"\n  (\w+):\{name:'([^']+)'", js_block('const FOES={', '\n};'))
foe_name = dict(foes)

def q_text(k):
    for lines in vox.values():
        for kk, t in lines:
            if kk == k: return t
    return TEXTS.get(files.get(k, '').split('/')[-1], '')

def track(path, label, text):
    p = '../assets/' + path
    t = f'<p>„{html.escape(text)}”</p>' if text else ''
    return (f'<section class="track"><h3>{html.escape(label)}</h3>{t}'
            f'<audio controls preload="none" src="{p}"></audio>'
            f'<a href="{p}" download>Pobierz MP3</a><p class="status" role="status"></p></section>')

def group(title, voice, tracks, note=''):
    meta = html.escape(voice) + (' · ' + note if note else '')
    return (f'<details class="who"><summary>{html.escape(title)} <span class="n">{len(tracks)}</span>'
            f'<span class="meta">{meta}</span></summary>' + ''.join(tracks) + '</details>')

def num(k): m = re.search(r'(\d+)$', k); return m.group(1) if m else ''
groups, total = [], 0

# Lektor
lt = [track(f'vox/{f}.mp3', lab, TEXTS.get(f + '.mp3', '')) for f, lab in extra['lektor_new']]
lt += [track(files[k], f'Kwestia nr {num(k)}', q_text(k)) for k in lek_q]
groups.append(group('Lektor – nowa trasa', VOICES['lektor'], lt))
lo = [track(f'vox/{f}.mp3', lab, TEXTS.get(f + '.mp3', '')) for f, lab in extra['lektor_old']]
groups.append(group('Lektor – stara trasa', VOICES['lektor_old'], lo))
# Metalowiec
ht = [track(f'vox/hero-gig-{i}.mp3', f'Okrzyk GIG {i}', TEXTS.get(f'hero-gig-{i}.mp3', '')) for i in range(1, 7)]
ht += [track(files[k], f'Kwestia nr {num(k)}', q_text(k)) for k in hero_q]
groups.append(group('Metalowiec', VOICES['hero'], ht))
# Wrogowie i bossowie nowej trasy (kolejność jak w FOES)
BOSS = extra['boss_files']
for fid, name in foes:
    tr = []
    for f in sorted(x for x in os.listdir(os.path.join(ROOT, 'assets', 'vox')) if re.fullmatch(rf'f-{fid}(-\d)?\.mp3', x)):
        tr.append(track('vox/' + f, 'Okrzyk na wejście', TEXTS.get(f, '')))
    for part, lab in (('spawn', 'Wejście bossa'), ('half', 'Połowa HP'), ('death', 'Śmierć')):
        if fid in BOSS: tr.append(track(f'vox/b-{BOSS[fid]}-{part}.mp3', lab, TEXTS.get(f'b-{BOSS[fid]}-{part}.mp3', '')))
    tr += [track(files[k], f'Kwestia nr {num(k)}', t) for k, t in vox.get(fid, [])]
    if tr: groups.append(group(name + (' (boss)' if fid in BOSS else ''), VOICES.get(fid, '—'), tr))
# Dawni bossowie (Stara Trasa)
for name in extra['old_bosses']:
    tr = [track(files[k], f'Kwestia nr {num(k)}', t) for k, t in vox.get(name, [])]
    if tr: groups.append(group(name + ' (Stara Trasa)', VOICES.get(name, '—'), tr))

total = sum(g.count('class="track"') for g in groups)
head = open(os.path.join(ROOT, 'tools', 'odsluch_head.html'), encoding='utf8').read()
# Sekcja „Do zatwierdzenia” (nagrania z odsluch/audio, jeszcze nie w grze) – utrzymywana ręcznie
def opt(name):
    f = os.path.join(ROOT, 'tools', name); return open(f, encoding='utf8').read() if os.path.exists(f) else ''
pending, pending_js = opt('odsluch_pending.html'), opt('odsluch_pending.js')
PLAYERS_JS = ("const players=[...document.querySelectorAll('audio')];"
    "for(const a of players){a.addEventListener('play',()=>{for(const b of players)if(b!==a)b.pause();});"
    "a.addEventListener('error',()=>{a.closest('.track').querySelector('.status').textContent='Nie udało się odtworzyć. Spróbuj pobrać MP3.';});}")
body = (f'<body><main><header><h1>Metal Spire · Odsłuch</h1><a href="../">Powrót do gry</a></header>'
        + pending +
        f'<h2>W grze</h2><p>Wszystkie głosy z gry: {len(groups)} postaci, {total} nagrań.</p>'
        f'<input id="q" type="search" placeholder="Szukaj postaci lub tekstu…" aria-label="Szukaj">'
        + ''.join(groups) +
        '</main><script>'
        + (pending_js or PLAYERS_JS) +
        "const q=document.getElementById('q'),who=[...document.querySelectorAll('.who')];"
        "q.addEventListener('input',()=>{const s=q.value.trim().toLowerCase();for(const d of who){const hit=!s||d.textContent.toLowerCase().includes(s);d.hidden=!hit;d.open=!!s&&hit;}});"
        '</script></body></html>\n')
open(os.path.join(ROOT, 'odsluch', 'index.html'), 'w', encoding='utf8').write(head + body)
print(f'odsluch/index.html: {len(groups)} postaci, {total} nagrań')
