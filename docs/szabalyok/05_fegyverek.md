# Fegyverek és találat

Minden lövés kockával dől el. Ahol mini-játék van (célkereszt, a célhajó képe, mélység-tábla), ott a játék a kocka helyett ezt mutatja – **pontosan ugyanazzal az eséllyel**, csak látványosabban.

## Löveg (ágyú)
- A lövés célja hajó, U-boat (a felszínen) vagy repülő; a lőtávot a löveg adja.
- **Sérülés:** teherhajón 1 – kaliber × {C:gunMerchMul} rakomány-pont, hajón és U-boaton 1 – kaliber × {C:gunShipMul} modul-sérülés [[gunShipMul]].
- **„Hol a találat?”:** a célhajó képe részekre oszlik; a rejtett találati részek a kocka nyerő értékei [[gunPick]].
- A tisztikar (1. szint) eltolhatja az esélyt eggyel fel vagy le (lásd: Tervek → 1. szint – Tisztikar).

## Légvédelem
- A kísérők AA modulja is lő a bombázóra, ha a modul működik [[aaMod]]. Lőtáv: {C:aaRng} cella; a dobás d(0 – táv) = a repülő távolsága → lelövi; modulonként körönként egyszer [[aaRng]].
- **„Hol a repülő?”:** a kocka helyett célkereszt – a gép az egyik kiválasztó körbe rejti a repülőt [[aaPick]]. A körök helye lövésenként véletlen – átlósan, egymás mellett, középen vagy a szélen –, az esély ugyanaz [[aaLive]].

## Vízibomba
- Egy lépéssorozatban legfeljebb {C:bombMax} bomba [[bombMax]]. A robbanási mélység {C:bdLo}–{C:bdHi} között; a sérülés-kocka 1–{C:bdDmg} [[bdDmg]].
- **Szabad mozgásban** a mélység-tartomány választható (sekély 1–3, közepes 4–6, mély 7–8) [[bdBand]], és a találathoz a robbanás mélységének közel kell lennie az U-boatéhoz [[bdRule]].
- Egy bomba egy U-boatra csak egyszer hat [[bombOnce]].
- **Mélység-tábla:** a kártyán sorok = mélységek, oszlopok = bombák; látszik a robbanás és az U-boat helye, alatta a sérülés [[hcBomb]].

## Hedgehog és Squid
- **Hedgehog** (1941-től): előre vetett töltetsor, csak találatra robban; átépítéssel kerülhet a hajóra.
- **Squid** (1943-tól): kétcsöves vető, a Castle és a Loch alapfelszerelése; a Castle saját, kisebb készlettel (kb. 8 sorozat).

## Torpedó (U-boat)
- A sebzés teherhajón {C:tdLo}–{C:tdHi} [[tdLo]]; egy torpedótalálat a cirkálónál kisebb hadihajót elsüllyeszti.
- A találati esély a TDC-n múlik (a sérülés-kártyán „TDC esély X%”).
- **FAT** ({C:fatFrom}-tól): egyenes szakasz után cikkcakk [[fatOn]]. **LUT** ({C:lutFrom}-tól): hosszabb, szélesebb cikkcakk, nagyobb esély [[lutOn]].

## Második esély: TP és medál
- A saját kísérő elhibázott lövése, légvédelmi lövése vagy közeli vízibombája TP-nként +1% eséllyel mégis talál.
- A medál a mozgásnál plusz irányt / kockát ad (lásd: Mozgásmódok).

## Találat-lap
- Akciónként a célok sérülés-rajza: új sérülés narancs, régi piros, a mellé ment lövések egy sorban [[hitCard]].
