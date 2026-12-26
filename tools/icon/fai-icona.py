#!/usr/bin/env python3
"""L'icona: un cubo 2x2 in prospettiva isometrica coi colori dello schema candy (sopra giallo, sinistra arancio,
destra verde acqua). Scrive i due vettoriali Android (a colori e monocromo).
I colori si leggono da style.css (la loro unica casa). Uso: python3 tools/icon/fai-icona.py [cartella di uscita]"""
import math, os, re, sys
QUI = os.path.dirname(os.path.abspath(__file__))
RES = sys.argv[1] if len(sys.argv) > 1 else os.path.join(QUI, '..', '..', 'app/src/main/res/drawable')
CSS = open(os.path.join(QUI, '..', '..', 'app/src/main/assets/web/style.css')).read()
def var(n): return re.search(r'--' + n + r':\s*(#[0-9a-fA-F]{6})', CSS).group(1).upper()
c, r = (54.0, 55.0), 27.0
dx, dy = r * math.cos(math.radians(30)), r * 0.5
P = {'T': (c[0], c[1] - r), 'UR': (c[0] + dx, c[1] - dy), 'LR': (c[0] + dx, c[1] + dy), 'B': (c[0], c[1] + r),
     'LL': (c[0] - dx, c[1] + dy), 'UL': (c[0] - dx, c[1] - dy), 'C': c}
FACES = [(('UL', 'T', 'UR', 'C'), var('c-yellow')), (('UL', 'C', 'B', 'LL'), var('c-orange')), (('C', 'UR', 'LR', 'B'), var('c-teal'))]

def lerp(a, b, t): return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
def quad(o, u, v, s0, s1, t0, t1):
    # un adesivo: il parallelogramma o + s·u + t·v
    pts = [(o[0] + s * u[0] + t * v[0], o[1] + s * u[1] + t * v[1]) for s, t in ((s0, t0), (s1, t0), (s1, t1), (s0, t1))]
    return 'M' + 'L'.join(f'{x:.2f},{y:.2f}' for x, y in pts) + 'z'

def paths(mono):
    out = []
    body = 'M' + 'L'.join(f'{P[k][0]:.2f},{P[k][1]:.2f}' for k in ('T', 'UR', 'LR', 'B', 'LL', 'UL')) + 'z'
    if not mono:
        out.append(f'    <path android:fillColor="{var('c-body')}" android:pathData="{body}"/>')
    g = 0.07
    for (a, b, cc, d), col in FACES:
        o, u, v = P[a], (P[b][0] - P[a][0], P[b][1] - P[a][1]), (P[d][0] - P[a][0], P[d][1] - P[a][1])
        data = ''.join(quad(o, u, v, s, s + 0.5 - 2 * g, t, t + 0.5 - 2 * g) for s in (g, 0.5 + g) for t in (g, 0.5 + g))
        out.append(f'    <path android:fillColor="{"#FFFFFF" if mono else col}" android:pathData="{data}"/>')
    return '\n'.join(out)

for name, mono in (('ic_launcher_foreground', False), ('ic_launcher_monochrome', True)):
    xml = ('<?xml version="1.0" encoding="utf-8"?>\n<!-- Generato da tools/icon/fai-icona.py: un cubo 2x2 coi colori dello schema candy. -->\n'
           '<vector xmlns:android="http://schemas.android.com/apk/res/android"\n'
           '    android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">\n'
           + paths(mono) + '\n</vector>\n')
    open(os.path.join(RES, name + '.xml'), 'w').write(xml)
print('ok')
