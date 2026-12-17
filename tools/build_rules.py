#!/usr/bin/env python3
# build_rules.py – a Szabálykönyv (RULEBOOK) újraépítése a docs/szabalyok és docs/tervek fájlokból az index.html-be.
# Fejezet: ha van docs/szabalyok/NN_*.md fájl, az kerül be; ha nincs, a „készül” szöveg (WIP).
import json, os, re, sys
R = os.path.join(os.path.dirname(__file__), '..')
P = os.path.join(R, 'index.html')
CH = [
    ('01_bevezetes', 'A játék röviden', 'OP-térkép'),
    ('02_op', 'OP-térkép és napi menet', 'a WEATHER (új nap), a konvoj mozgása, az események, a napi jelentés, az üzemanyag és a kikötők, az NPC-konvojok, a díjak'),
    ('03_taktikai_csata', 'Taktikai csata', ''),
    ('04_mozgasmodok', 'Mozgásmódok', 'irány-kocka, kanyar-kocka, szabad mozgás; sebesség, fordulás, ütközés'),
    ('05_fegyverek', 'Fegyverek és találat', 'löveg, vízibomba, Hedgehog, Squid, torpedó, légvédelem; esélyek, kockák, a mini-játékok'),
    ('06_ellenseg', 'Az ellenség', 'U-boatok (mélység, akkumulátor, torpedók, kilépés, elszakadás), repülők, felszíni hadihajók (Hipper, Z)'),
    ('07_serules', 'Sérülés, javítás, medál, TP', 'modulok és sérülés, napi javítópontok, kikötő és felújítás, medálok és tapasztalat (TP), legénység-mentés'),
    ('08_kampany', 'Kampányok és rang', 'a szintek, a Rang-kampány (rangpontok, előléptetés, befagyasztás, tengernagyi rangok), a flotta és a kiutalás, a bérbeadás'),
    ('09_idojaras', 'Időjárás', 'W0–W4, felhők, eső, villám, köd; sarki időjárás (hó, hóvihar, jégtáblák, jegesedés, sarki fény)'),
]
DOCS = [('rang_kampany_terv', 'Rang-kampány – állapot'), ('zonak_felelosseg_terv', 'Zónák és felelősség'),
        ('szint1_tisztek_terv', '1. szint – Tisztikar'), ('nemet_oldal_terv', 'Német oldal'), ('rendrakas_terv', 'Rendrakás'), ('op_pixel_mozgas_terv', 'Pixeles OP mozgás'), ('menetrend_terv', 'Konvoj-menetrend'), ('novella_terv', 'Elbeszélő jelentés')]
book = []
for i, (f, t, wip) in enumerate(CH):
    fn = os.path.join(R, 'docs/szabalyok', f + '.md')
    d = {'t': t}
    if os.path.exists(fn):
        d['md'] = open(fn, encoding='utf-8').read()
    else:
        d['md'] = '# ' + t + '\n\nEz a fejezet készül. Tartalma: ' + wip + '.'
        d['wip'] = 1
    if i == 0: d['grp'] = 'Szabályok'
    book.append(d)
for i, (f, t) in enumerate(DOCS):
    d = {'t': t, 'md': open(os.path.join(R, 'docs/tervek', f + '.md'), encoding='utf-8').read()}
    if i == 0: d['grp'] = 'Tervek és állapot'
    book.append(d)
s = open(P, encoding='utf-8').read()
new = 'const RULEBOOK = ' + json.dumps(book, ensure_ascii=False) + ';'
s2, n = re.subn(r'^const RULEBOOK = \[.*?\];$', lambda m: new, s, count=1, flags=re.M | re.S)
assert n == 1, 'RULEBOOK sor nem található'
open(P, 'w', encoding='utf-8').write(s2)
print('RULEBOOK:', len(book), 'fejezet,', sum(1 for b in book if b.get('wip')), 'készül')
