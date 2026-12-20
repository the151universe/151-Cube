#!/usr/bin/env python3
"""Scarica da speedcubedb.com le liste 2x2 (CLL, EG1, EG2) e ne tiene, per ogni caso, i 3 algoritmi più votati.
Scrive tools/fonti/<set>.json (url, data, casi). L'app non li legge: cases.js li copia e i test li verificano col modello.
Uso: python3 tools/prendi-algoritmi.py"""
import json, os, re, sys, time, urllib.request, html

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
QUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonti')
os.makedirs(QUI, exist_ok=True)

for nome in ('CLL', 'EG1', 'EG2'):
    url = 'https://www.speedcubedb.com/a/2x2/' + nome
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    t = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
    casi = []
    for b in re.split(r'class="row singlealgorithm', t)[1:]:
        caso = re.search(r'data-alg="([^"]+)"', b).group(1)
        gruppo = re.search(r'data-subgroup="([^"]+)"', b).group(1)
        testo = html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', b)))
        algs = re.findall(r"(?:2x2 - [^-]+? - \S+ |Face Moves: \S+ \([^)]*\) )(.*?) Community Votes: fa-thumbs-up me-1'> (\d+)", testo)
        if not algs:
            sys.exit(f'{nome}: nessun algoritmo letto per {caso}')
        casi.append({'caso': caso, 'gruppo': gruppo, 'algoritmi': [{'alg': a.strip(), 'voti': int(v)} for a, v in algs[:3]]})
    tmp = os.path.join(QUI, f'.{nome}.{os.getpid()}.json')
    json.dump({'url': url, 'preso': time.strftime('%Y-%m-%d'), 'casi': casi}, open(tmp, 'w'), indent=1, ensure_ascii=False)
    os.replace(tmp, os.path.join(QUI, nome + '.json'))
    print(nome, len(casi), 'casi')
