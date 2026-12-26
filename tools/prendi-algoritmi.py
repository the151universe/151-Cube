#!/usr/bin/env python3
"""Scarica da speedcubedb.com le liste 2x2 (CLL, EG1, EG2: i 3 algoritmi più votati per caso) e 3x3 (PLL, OLL, F2L, CMLL: i 4 più votati).
Scrive tools/fonti/<set>.json e tools/fonti/3x3-<set>.json (url, data, casi). L'app non li legge: cases.js li copia e i test li verificano col modello.
Nel 3x3 ogni caso ha anche `setup` (la preparazione del sito); dell'F2L si tiene solo lo slot davanti a destra, quello del setup.
Uso: python3 tools/prendi-algoritmi.py [lista ...]   es. 3x3-PLL 3x3-OLL; senza argomenti = tutte"""
import json, os, re, sys, time, urllib.request, html

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
QUI = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonti')
LISTE = {n: '2x2/' + n for n in ('CLL', 'EG1', 'EG2')} | {'3x3-' + n: '3x3/' + n for n in ('PLL', 'OLL', 'F2L', 'CMLL')}


def pulito(s):
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s))).strip()


def algoritmi_2x2(b):
    return re.findall(r"(?:2x2 - [^-]+? - \S+ |Face Moves: \S+ \([^)]*\) )(.*?) Community Votes: fa-thumbs-up me-1'> (\d+)", pulito(b))[:3]


def algoritmi_3x3(b):
    # data-ori = slot (solo l'F2L ne ha più di uno): 0 = davanti a destra
    primo = re.split(r"<div data-ori='", b)[1:2]
    voci = re.split(r"<li class='list-group-item'>", primo[0])[1:] if primo else []
    algs = []
    for v in voci:
        a = re.search(r'class="formatted-alg">(.*?)</div>', v, re.S)
        n = re.search(r"fa-thumbs-up me-1'></i>(-?\d+)", v)
        if not a or not n or not pulito(a.group(1)):
            return []
        algs.append((pulito(a.group(1)), n.group(1)))
    return sorted(algs, key=lambda x: -int(x[1]))[:4]


scelte = sys.argv[1:] or list(LISTE)
ignote = [n for n in scelte if n not in LISTE]
if ignote:
    sys.exit(f'liste sconosciute: {", ".join(ignote)} (ci sono: {", ".join(LISTE)})')
os.makedirs(QUI, exist_ok=True)

for nome in scelte:
    url = 'https://www.speedcubedb.com/a/' + LISTE[nome]
    tre = nome.startswith('3x3-')
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    t = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
    if not t.rstrip().endswith('</html>'):
        sys.exit(f'{nome}: pagina troncata')
    casi = []
    for b in re.split(r'class="row singlealgorithm', t)[1:]:
        caso = re.search(r'data-alg="([^"]+)"', b).group(1)
        gruppo = re.search(r'data-subgroup="([^"]+)"', b).group(1)
        algs = algoritmi_3x3(b) if tre else algoritmi_2x2(b)
        if not algs:
            sys.exit(f'{nome}: nessun algoritmo letto per {caso}')
        voce = {'caso': caso, 'gruppo': gruppo}
        if tre:
            setup = re.search(r'class="setup-case[^>]*><div>setup:</div>([^<]+)</div>', b)
            if setup:
                voce['setup'] = pulito(setup.group(1))
        voce['algoritmi'] = [{'alg': a.strip(), 'voti': int(v)} for a, v in algs]
        casi.append(voce)
    if not casi:
        sys.exit(f'{nome}: nessun caso nella pagina')
    tmp = os.path.join(QUI, f'.{nome}.{os.getpid()}.json')
    with open(tmp, 'w') as f:
        json.dump({'url': url, 'preso': time.strftime('%Y-%m-%d'), 'casi': casi}, f, indent=1, ensure_ascii=False)
    os.replace(tmp, os.path.join(QUI, nome + '.json'))
    print(nome, len(casi), 'casi')
