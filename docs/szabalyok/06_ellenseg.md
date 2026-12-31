# Az ellenség

## U-boat

### Mélység
- A mélység 0 (felszín) és 8 között van; sekély cellában kevesebb [[shOn]]. Felszínen gyors, ágyúval is lőhet; víz alatt lassú, és az akkumulátorból él: szabad mozgásban összesen {C:subMax} cella, sakktábla módban {C:subMaxC} víz alatti lépés [[subAll]]; a felszínen körönként +{C:subRech} töltődik [[subBat]]. Kimerült akkuval víz alatt nem léphet, fel kell jönnie.
- Belépéskor a mélysége véletlen 0 és {C:uEntDep} között [[uEntDep]].
- A sérült **Merülés** modullal (6/6) nem mehet mélyebbre, a sérült **Emelkedés** modullal nem jöhet feljebb.
- Az AI-U-boat felszínre csak 1/8-ról jön (előbb körülnéz a periszkóppal) [[aiPeri]]; ismert kísérő közelében nem jön fel [[aiNoSurfK]]. Ha {C:aiSafe} cellán belül nincs kísérő, felszínre emelkedhet és ágyúzhat [[aiSafe]].
- A kapcsolattartás miatt a felszín felé is törekszik, ha a közelben nincs kísérő [[uShSurf]] – lásd a Taktikai csata fejezetet.

### Sérülés és javítás
- Az U-boat a csatában a **Legénység 6/6**-tal pusztul el, vagy ha az **Emelkedés 6/6 a víz alatt**, és a vészhelyzetből nincs kiút. A többi modul mind lehet 6/6 – a U-boatok legendásan szívósak voltak.
- **Vészhelyzet – Emelkedés 6/6 a víz alatt** [[uEmSurf]]:
  - Ha a hajó **halad** (van akku-töltés, és az akku modul ma működik): minden kör elején **negatív joker** – az új mélység véletlen 0 és a mostani mélység között, és ezt kötelező végrehajtani. Feljebb a javítás könnyebb, de a vízibombák is jobban találnak.
  - Ha **nem halad**: a helyzet **vészemelkedést** ad (csatánként egyszer) – azonnal a felszínre jön, és a csata végéig nem merülhet le. Ha már elhasználta, elveszett.
  - Ha az Emelkedést 5/6-ra javítja, a vészhelyzet megszűnik. Lemerülhet, de 6/6-tal a következő körben újra felfelé dobja a joker.
  - **Javítás feljebb:** az Emelkedés javítása +{C:uEmRepU}%, ha a mélység kisebb a sérülésnél, a felszínen +{C:uEmRepS}% [[uEmRepU]].
  - **A csata végén:** ha halad, feljön és sérülten hazaindul; ha nem, vészemelkedés vagy pusztulás.
- **Kényszerű emelkedés:** ha az Emelkedés 5/6, körönként {E:uForceUp}% eséllyel egy szinttel feljebb kerül, akármit akar a kapitány (abban a körben nem választhat mélységet) [[uForceUp]].
- **Javítókészlet (a legénység fáradása; alapból ki):** a víz alatt csatánként {E:uFixBase} + medálonként {E:uFixMed} **sikeres** javítás (a sikertelen kísérlet nem fogy). Ha elfogy, csak a felszínen javíthat, ahol körönként 1 visszajön a csata eleji keretig. Másnap újra teljes. Az ágyút (G1) víz alatt nem lehet javítani [[uFixPool]].
- Az AI javítási sorrendje: Legénység → Emelkedés → Merülés → Akkumulátor → Kormány → Diesel → Torp (az ágyú csak a felszínen).

### Torpedók és támadás
- Induló torpedókészlet: {C:uTpLo}–{C:uTpHi} (sorsolt) [[uTpLo]]. Legfeljebb 2 torpedóval hazaindul.
- A torpedó találati esélye a TDC-n múlik; a sérülés-kártyán a „TDC esély X%” látszik.
- **Csali:** {C:decoyFrom}-tól az U-boat csalit dobhat (csatánként {C:decoyN}, {C:decoyTurns} körig él); az AI {C:decoyAiP}% eséllyel dob, ha kísérő van a közelében [[decoyN]].

### Kilépés és elszakadás
- **Nincs véletlen kilépés** [[uExitDie]]: az U-boatnak egy napja van a támadásra. Csak akkor megy ki, ha harcképtelen (nincs torpedó), súlyosan sérült (Kormány, Diesel vagy Merülés 6/6, Legénység ≥ 4) [[uHurtOut]], lemaradt, vagy a konvoj elérhetetlen. (Bekapcsolva a régi szabály: körönként d{C:uDie} kilépő kocka, a maximumnál elszakad [[uDieOutPlus]].)
- **Elszakadás:** nem tűnik el, hanem abbahagyja a támadást, a legközelebbi pályaszél felé tart, és ott lép ki – közben látható és vadászható [[uBreak]].
- A sérült U-boat (torpedó nélkül, kormány vagy dízel 6/6, legénység ≥ 4) kifelé tart; a {C:uChaseMax} cellánál jobban lemaradt feladja [[uChaseMax]].
- **A kilépett U-boat feladta:** ebben a csatában nem jön vissza [[uNoReturn]]. (Kikapcsolva a régi szabály: d{C:uDie} + {C:uDieRePlus}, a kilépés helyének közelében.)
- **Elérhetetlen konvoj** (ha {C:aiB2GiveN} körön át sem kerül közelebb): nem lép ki, hanem a felszínen, a konvoj oldalszélén túl, a pálya széle mentén próbál a konvoj elé kerülni [[uEndRun]]. Ha közelebb ér, újra rendesen támad; ha a csata végén a felszínen és a pályán van, másnap követheti a konvojt. A VIIC felszíni sebessége 1–2 cella körönként, a konvojé 1 – ezért ilyenkor **FULL speedet** kér.
- **FULL speed (U-boat)** [[uFull]]: a felszínen kérésre (dobás nélkül) megkapja – a következő körtől mindig a legnagyobb sebességgel halad, de büntetésből csak **1 merülés-kockát** kap. Ha lemerül vagy kikapcsolja, megszűnik, és visszakapja az összes merülés-kockát. A kapcsoló az U-boat kártyáján van.
- A te irányításod alatt álló U-boat nem dob kilépő kockát – te döntesz.

### Bázisok és áttelepítés
- Bázisok [[uBases]]: Wilhelmshaven (1939-től), Narvik (1940-06-10), Lorient (1940-08-01). A még nem működő bázis halványan látszik a térképen.
- **Az új U-boatok** (gyártás, pótlás) a működő bázisok között évenként súlyozva oszlanak el [[uBaseW]]: 1941-től kb. 70% Lorient, 1942-től több Narvik (sarkvidéki konvojok).
- **Áttelepítés** [[uReOn]]: a brit oldalon a BdU a wilhelmshaveni U-boatokat kifutás előtt {E:uReP}% eséllyel Lorient-be vezényli, havonta legfeljebb {E:uReMax} darabot; az U-boat átkel a bázisok között (közben nem járőrözik). A német oldalon te vezényelsz (a „haza” parancs másik bázissal).

### A csata után
- A 6/6-os sérüléssel vagy legfeljebb 2 torpedóval az U-boat hazaindul. Kormány / dízel 6/6 esetén a hazaúton el is veszhet (elsüllyesztésnek számít, a találatot adó hajó medált kap).
- Aki a csata végén mélyen a víz alatt van (5/8 alatt), elveszti a konvojt; aki a felszínen, a pályán maradt, másnap követheti (kapcsolattartás).

## Repülők
- **Belépés:** csak nappal, d{C:airDie}; {C:airLo}–{C:airHi} gép egy kötelékben [[airTod]]. W4-ben: [[airW4]].
- **Sebesség:** {C:airSpLo}–{C:airSpHi} cella / kör.
- **Torpedós repülők:** a kötelékek {C:airTorp}%-a [[airTorp]]; lassabbak ({C:airTpLo}–{C:airTpHi} cella), 1 cellára közelítik a célt, gépenként 1 torpedó.
- **Célpont:** {C:airMerchP}% eséllyel teherhajó, különben kísérő hadihajó [[airMerchP]].
- **Bomba:** teherhajón 1–{C:bmbHi} sérülés; hadihajón d(1–{C:bmbHiE}) sebzéspont, modulonként elosztva [[bmbBudget]].
- A teherhajók légvédelme körönként újratölt; besötétedéskor a repülők hazafelé fordulnak: a legközelebbi pályaszél felé repülnek és ott kilépnek – már nem támadnak, de közben még lelőhetők [[airNightOut]].

## Felszíni hadihajók (Hipper, Z-rombolók)
- **Belépés:** d{C:zDie}, a napszaktól függetlenül [[zDie]].
- **Kilépés:** minden körben kilépő dobás – kilép (elszakad), ha a dobás kisebb, mint {C:zLeave} [[zLeave]].
- **Félelem:** a kilépő küszöb nő minden 25% sérülésért (+{C:zFearDmg}), ha brit cirkáló van a pályán (+{C:zFearCr}), és ha egy német társa elsüllyedt (+{C:zFearMate}) [[zFearDmg]].
- **Elszakadás:** az elszakadó hajó visszalő a kísérőkre [[zBrkFire]]; a kilépett nem jön vissza [[zNoRe]]; lemaradva {C:zLagT} kör után kilép.
- **Befejezés:** a megkezdett teherhajót lövi, amíg el nem süllyed vagy el nem éri a {C:zFocusP}% sérülést [[zFocus]].
- A német oldalon a felszíni hajók is átvehetők a csatában.

### Belépési mélység (v1.14.955)
A belépő U-boat mélysége kockával dől el: 0…`uEntDep` (alap 4) és további `uEntSurf` (alap 2) oldal, amely ismét felszínt jelent – alapból d7, 0–4 mélység, 5–6 felszín, így kb. 43% érkezik a felszínen.
