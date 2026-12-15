#!/usr/bin/env python3
"""Generuje precache.json – listę plików gry do trybu offline ze skrótem treści.
Uruchom po każdej zmianie index.html lub plików w assets/:  python3 tools/precache.py"""
import hashlib, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = {}
for p in ['index.html', 'manifest.webmanifest']:
    files[p] = None
for d, _, fs in os.walk(os.path.join(ROOT, 'assets')):
    for f in fs:
        if f.startswith('.'): continue
        files[os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, '/')] = None
for p in list(files):
    with open(os.path.join(ROOT, p), 'rb') as fh: files[p] = hashlib.sha1(fh.read()).hexdigest()[:10]
files = dict(sorted(files.items()))
ver = hashlib.sha1(json.dumps(files).encode()).hexdigest()[:10]
with open(os.path.join(ROOT, 'precache.json'), 'w') as fh: json.dump({'version': ver, 'files': files}, fh, indent=0)
size = sum(os.path.getsize(os.path.join(ROOT, p)) for p in files)
print(f'precache.json: {len(files)} plików, {size/1e6:.1f} MB, wersja {ver}')
