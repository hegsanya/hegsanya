# Mozgásmódok

A taktikai csatában háromféleképpen irányíthatod a hajókat. Az első kettő a **sakktábla mód**: mindenki mindent lát, a kockák adják a lehetőségeket. A harmadik a **szabad mozgás**: te döntöd el a lépéseket, de a látótáv és az érzékelők számítanak.

| Mód | Beállítás | Röviden |
|---|---|---|
| Irány-kocka | [[diceMode]] = 0 | lépésenként sorsolt irányok közül választasz |
| Kanyar-kocka | [[diceMode]] = 1 | kanyar-kockákat dobsz (előre, 45°, 90°, STOP), ezekből rakod össze az utat |
| Szabad mozgás | [[turnRule]] = 1 | a sebességig szabadon lépsz, fordulási korláttal |

## Sebesség (mindhárom módban)
- A kör sebessége a hajó legnagyobb sebességéig **véletlen** (1 … max). A kiesett motor eggyel csökkenti a legnagyobb sebességet; a hajó, amelyik nem tud mozogni, nem kap sem irányt, sem kockát.
- Ha az üzemanyag a tartalék alá fogy ({C:fuelReserve}), a hajó nem halad [[fuelReserve]].
- A modulok állapota körönként dől el: a sérült modul sérülés / 6 eséllyel esik ki aznap (lásd: Sérülés és javítás). A kiesett kormánnyal a hajó nem fordul.

## Irány-kocka
- Minden lépéshez **3 irány** jön: az 1. lépésnél a mostani iránytól ±1 (45°), a 2.-nál ±2, a 3.-nál ±3 lépésnyire. Ezek közül választasz lépésenként.
- **Medál:** az 1. és a 2. lépésnél +1 irány, ha a hajónak van legalább annyi medálja (1. lépés: 1 medál, 2. lépés: 2 medál).
- **Érzékelők (Joker):** a radar, a szonár és a HF/DF a minőségük és az időjárás szerint néha plusz irányt ad – legfeljebb ±{C:jokClamp} lépésnyire a hajó irányától [[jokClamp]].
- **U-boat:** az irányok száma a mélységtől függ: {C:uDir3} mélységig 3, {C:uDir2} mélységig 2, alatta 1.
- A hajókártyán **iránytű** mutatja a kapott irányokat gyűrűnként (1–3. lépés) [[dirRose]].
- A lépések között ez a mód „vad fordulót” is adhat (pl. 3 után 7) – a rajzon ilyenkor ív vagy kis hurok látszik [[animArc]].

## Kanyar-kocka
- **Alapkockák:** a kör sebessége + {C:diceSpdPlus} [[diceSpd]]. A gyors hajó több lépéséhez több kocka jár, így egy korvett nem manőverez jobban egy rombolónál.
- **A kocka lapjai** (súly szerint): előre {C:dF}, jobbra 45° {C:dR1}, balra 45° {C:dL1}, jobbra 90° {C:dR2}, balra 90° {C:dL2}, STOP {C:dS} [[dF]].
- A kockákból rakod össze az utat; minden kocka egy lépés (a STOP lépés kimarad – ez is választható).
- **A 90°-os lap csak az első lépés lehet**, utána nincs több lépés, akkor sem, ha maradt kocka [[diceNo90]]. Ugyanez érvényes az U-boatra és az AI-ra.
- **Medál és érzékelők:** plusz kockákat adnak ugyanazokkal a lapokkal; az értékük a több választás. A kockák színe a forrást mutatja: fehér alap, arany medál, zöld radar, kék szonár, lila HF/DF [[diceCol]].
- Kumulált fordulási korlát egy körön belül: {C:diceCap} (0 = nincs) [[diceCap]].
- A kockák a hajókártya grafikájának tetején látszanak, onnan is választhatók [[diceCard]].

## Szabad mozgás
- A kör sebességéig annyit lépsz, amennyit akarsz. **Egyenesen** bármikor mehetsz.
- **45°-os fordulat:** körönként legfeljebb {C:trMax45} [[trMax45]].
- **90°-os fordulat:** csak az első lépésként, utána a hajó nem lép tovább [[trAllow90]].
- **U-boat víz alatt:** 90°-nál helyben fordul, 45°-nál lép [[uSub45]]; az akkumulátor összesen {C:subMax} cella víz alatti haladásra elég, a felszínen töltődik [[subBat]].
- Szabad mozgásban a **látótáv és az érzékelők** döntik el, mit látsz (köd, napszak) – lásd a Taktikai csata fejezetet.

## Ütközés
- **Ellenséggel:** ha két hajó ugyanarra a mezőre lép, ütközés-kockát dobnak: d{C:colDie}, ütközést jelent: {C:colHit} [[colDie]] – mindkét hajó sérül.
- **Saját hajóval nincs ütközés, csak foglalt cella** [[colOwnBlk]]: a cellán álló minden saját oldali hajóra (kísérő, teherhajó; a német oldalon U-boat, felszíni hajó) külön „foglalt-e?” dobás jön (d{C:colDie}, foglalt: {C:colHit}). Sérülés nincs.
  - **Szabad:** a hajó beléphet – egy cellán több saját hajó is állhat (kattintással váltasz köztük).
  - **Foglalt:** kézi irányításnál a lépés nem vész el, másik irányt választhatsz (a kanyar-kocka visszajár), vagy befejezed a lépést (Kész). Ebben a körben ez a cella foglalt marad. Az AI-hajó helyben marad, csak fordul.
- Az U-boat csak {C:colDepth} mélységig ütközik (0 = csak a felszínen; mélyebben alatta halad el) [[colDepth]].
- Automata kíséretnél a kísérők nem ütköznek egymással [[autoNoCol]], és kerülik a foglalt mezőket.

## Kísérők zónái
Az AI-kísérők pozíció- és harci zónában dolgoznak; a felelősség (ki melyik U-boatra megy), a póráz és a felzárkózási parancs részletei a **Tervek és állapot → Zónák és felelősség** lapon vannak.
