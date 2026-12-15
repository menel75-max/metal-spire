#!/usr/bin/env python3
"""Buduje assets/fonts/metal-mania-pl.woff2: krój Metal Mania (OFL) z dobudowanymi polskimi literami.
Oryginał nie ma Ą Ć Ę Ś Ź Ż Ń (i małych) – składamy je z liter bazowych, akcentu ostrego,
odwróconej cedylli (ogonek) i kropki. Źródło: @fontsource/metal-mania (npm), podzbiór latin.
Użycie: python3 tools/build_font_pl.py <ścieżka do metal-mania-latin-400-normal.woff2>"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'fonts', 'metal-mania-pl.woff2')
f = TTFont(SRC); g = f['glyf']; hm = f['hmtx']

def bb(n):
    x = g[n]; x.recalcBounds(g); return x.xMin, x.yMin, x.xMax, x.yMax

def comp(name, x, y, flip=False):
    c = GlyphComponent(); c.glyphName = name; c.x = int(round(x)); c.y = int(round(y)); c.flags = 0x4
    if flip: c.transform = [[-1, 0], [0, 1]]
    return c

AC = bb('acute'); AC_W = AC[2] - AC[0]
DOT = bb('period'); CED = bb('cedilla')
DOT_SCALE = 0.85
OG_SCALE, OG_IN, OG_Y = 1.05, 25, 75

def add(newname, code, base, mark):
    x0, y0, x1, y1 = bb(base); cx = (x0 + x1) / 2
    upper = base[0].isupper()
    comps = [comp(base, 0, 0)]
    if mark == 'acute':   # jak w Ó / ó: odstęp nad literą, przesunięcie w prawo (pochylenie kroju)
        comps.append(comp('acute', cx + (70 if upper else 52) - (AC[0] + AC_W / 2), y1 + (16 if upper else 25) - AC[1]))
    elif mark == 'dot':
        c = comp('period', 0, 0); c.transform = [[DOT_SCALE, 0], [0, DOT_SCALE]]
        dw = (DOT[2] - DOT[0]) * DOT_SCALE
        c.x = int(round(cx + (60 if upper else 45) - DOT[0] * DOT_SCALE - dw / 2)); c.y = int(round(y1 + (22 if upper else 30) - DOT[1] * DOT_SCALE))
        comps.append(c)
    elif mark == 'ogonek':  # cedylla odbita w poziomie i powiększona, zaczepiona o prawy dolny róg litery
        k = OG_SCALE if upper else OG_SCALE * .85
        c = comp('cedilla', 0, 0); c.transform = [[-k, 0], [0, k]]
        # po odbiciu x' = -k*x: prawa krawędź ogonka = -k*CED[0]; ustawiamy ją przy prawej krawędzi litery
        c.x = int(round(x1 - (OG_IN if upper else OG_IN * .8) + k * CED[0]))
        c.y = int(round((OG_Y if upper else OG_Y * .8) - k * CED[3]))
        comps.append(c)
    gl = Glyph(); gl.numberOfContours = -1; gl.components = comps
    g.glyphs[newname] = gl; f.getGlyphOrder().append(newname) if newname not in f.getGlyphOrder() else None
    hm[newname] = hm[base]
    for t in f['cmap'].tables:
        if t.isUnicode(): t.cmap[code] = newname

for nm, cp, base, mark in [
    ('Aogonek', 0x104, 'A', 'ogonek'), ('aogonek', 0x105, 'a', 'ogonek'),
    ('Eogonek', 0x118, 'E', 'ogonek'), ('eogonek', 0x119, 'e', 'ogonek'),
    ('Cacute', 0x106, 'C', 'acute'), ('cacute', 0x107, 'c', 'acute'),
    ('Nacute', 0x143, 'N', 'acute'), ('nacute', 0x144, 'n', 'acute'),
    ('Sacute', 0x15A, 'S', 'acute'), ('sacute', 0x15B, 's', 'acute'),
    ('Zacute', 0x179, 'Z', 'acute'), ('zacute', 0x17A, 'z', 'acute'),
    ('Zdotaccent', 0x17B, 'Z', 'dot'), ('zdotaccent', 0x17C, 'z', 'dot')]:
    add(nm, cp, base, mark)

f.setGlyphOrder(f.getGlyphOrder()); f['maxp'].numGlyphs = len(f.getGlyphOrder())
f['maxp'].maxComponentElements = max(f['maxp'].maxComponentElements, 2)
if 'post' in f: f['post'].formatType = 3.0
os.makedirs(os.path.dirname(OUT), exist_ok=True)
f.flavor = 'woff2'; f.save(OUT)
print('zapisano', OUT, os.path.getsize(OUT), 'B')
