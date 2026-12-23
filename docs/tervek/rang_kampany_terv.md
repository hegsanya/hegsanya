# Rang-kampány és kísérő-megújítás – állapot (frissítve 2026-12-17, v1.14.933)

## Kész
- Rang-kampány (v1.14.722–747): rangok, tengeri nap 1 pont, repülő 10, min. tengeri napok rangonként, NPC-veszteség: felezés + befagyasztás; NPC-átvétel (zöld/piros jelzés); WAC kiutalás; saját konvoj sorhajóhadnagytól (nem kötelező, nincs NPC-kiegészítés, csak d25 támogatás).
- Új osztályok (v1.14.741–759): Grimsby, Hastings, Egret, Bittern, Castle (saját Squid-készlet 8), Loch (= River), V&W (romboló).
- Szolgálati dátumok: 1939-től Flower, Black Swan, sloopok, H, T, V&W; Flower mod. 1940-06, River és B.S. mod. 1942-01, Castle 1943-09, Loch 1944-03. A még szolgálatba nem állt NPC-kísérők Flowerré alakulnak.
- Fokozatok: 0 Flower / Flower mod. / Castle · 1 Grimsby / Hastings / River / Loch · 2 Black Swan / B.S. mod. / Egret / Bittern · 3 Admiral H (Hunt) / V&W · 4 Admiral T.
- Kísérő-keret (v1.14.749–756): minden kísérőhajó listája valódi nevekkel; nincs pótlás; új NPC csak a havi terv (waPool) növekedésekor.
- Rangpont (v1.14.887): elsüllyesztés fix 100 pont, hazaúton elveszett U-boat 50; ponthatár 100 + 100 / rang; „Utolsó előléptetés visszavonása” gomb.
- Kapcsolódó: U-boat kapcsolattartás (v893), úton lévő U-boat jelentése (v894), együtt bérbe adott hajók (v890), lenyíló ranglista (v865).
- Tengernagyi rangok (v1.14.895): Ellentengernagy (saját konvojok), Altengernagy (+ HX/ON/SC útvonal), Tengernagy (minden konvoj); elvesztett teherhajónként 1 nap befagyasztás (max. 30), alatta nincs rangpont; a medál a hajóé, a játékosé a rangpont + medálonként −1 nap a keret új hajóinak. A Kommodor még kapitányi rang (2026-12-19 döntés: 6 hajós ComEsc – lásd 14. pont).
- Taktikai nap 06:00 → 06:00 (v1.14.899–900), belépés a napszak szerint.

## Nincs még megvalósítva / félbemaradt
1. **Tengernagyi jogkörök:** Ellentengernagy: több saját konvoj, saját támogató csoport · Altengernagy: kísérő-elosztás, megerősítés, kerülőút HF/DF alapján · Tengernagy: új hajók elosztása, kísérő repülőgép-hordozó, nagy hatótávú repülők, Ultra · nyitott: győzelmi mérőszám.
2. **A 2. és 3. szint összevonása** a rangon keresztül – **döntés (2026-12-16):**
   - Az 1. szint legfeljebb tutorial marad (a lényege már benne van a 2. szintben); a 3. szint beolvad a Rang-kampányba.
   - **Új kampány az elért rangban („azonos pálya, más szemszögből”, mint a Diablo 2 Hell fokozata):** új kampányt indíthatsz teljesen elölről, vagy bármelyik egyszer már elért rangban – akár tengernagyként 1939-ben. Csak a rang jön át, se hajó, se medál.
   - A legmagasabb elért rang nem vész el, csak jegelve van: egy későbbi kampány indulásakor újra választható. Ehhez kampányokon átívelő **pályafutás-lap** kell (legmagasabb elért rang, kampányok).
   - Ha a tengernagyi rendszer összeáll, ez lesz a legösszetettebb szint: konvojok x nap múlva indulnak, addigra a kísérőket szervizelni, fejleszteni, odaküldeni kell.
   - Ehhez az NPC-konvojok **menetrend szerint** induljanak (a kvóta szerinti véletlen helyett) – ahol lehet, a történelemre támaszkodva (a HX, SC, ON konvojok fix ciklusban jártak).
3. ~~Saját konvoj rangpontja célba ért teherhajónként~~ – kész (rkArrive, 1 pont / teherhajó).
4. **A bérbe adott hajó személyesen csatlakozzon a konvojhoz** – nagyobb OP-térkép kellene.
5. **Izlandi váltás** a rövid hatótávú rombolóknak.
6. **Methilben elakadás** – az ok nincs meg.
7. **U-boatok nappali / éjszakai viselkedése** – részben kész (belépés a napszak szerint).
8. **Élő játékban még nem próbált:** utolsó körös rangpont, legénység-mentés, keleti parti konvoj visszaútja, kapcsolattartás végig, tengernagyi befagyasztás, a keret fogyási üteme hosszú játékban.

9. **GNAT – akusztikus torpedó (Zaunkönig, T5), 1943-tól (ötlet, 2026-12-16; átbeszélni 1943 előtt):**
   - Dátumhoz kötve (1943-09-től, mint a FAT), az U-boat készletében csak 2–4 db.
   - Csak kísérőre megy, teherhajóra nem; nem egyenesen halad, hanem cellánként a lőtt kísérő felé fordul.
   - A találat a kísérő sebességén múlik: gyors hajó (az adott körben 3+ cella) – nagy esély; lassú (1–2 cella) – a torpedó elveszti a nyomot.
   - Brit ellenszerek: **lassú támadás** (döntés: lassan közelítesz, de elszökhet az U-boat) · **Foxer** zajkeltő (kapcsolható a Hajókártyán: a GNAT-ot nagy eséllyel elvonja, de a saját szonárt rontja) · **kúszó támadás** (Walker-módszer: az egyik hajó távolról szonárral vezet, a másik csendben ráúszik).
   - Különösen **szabad mozgásnál** ad érdekes döntést (gyors rárontás vagy óvatos közelítés).

10. **Tengernagyi áttekintő – az NPC lap kiegészítése (ötletgyűjtés, 2026-12-16; még tervezni kell):**
   - Kiinduló alap: az NPC lap Kísérőlistája és az **OP lap alján lévő konvojlista**.
   - ✅ Kész (v1.14.917): üzemanyag és hatótáv oszlop (elég / szűkös / nem ér célba).
   - **Leválási kérés:** a szűkös üzemanyagú (vagy bomba nélküli, sérült) kísérő jelezze, hogy le szeretne válni – a tengernagy dönt: elengedi, vagy marad (kockázat). Most magától válik le.
   - A leválás **oka** a listán (pl. „üzemanyag-tartalékon levált – HXN35”), és a hazatartónál a hatótáv: eléri-e a kikötőt.
   - **Feltöltés jelzése** (a kikötőbe érve feltöltött hajó), **utolsó csata** (pl. −20 bomba).
   - Csoportosítás **konvojonként** (összesítés: kísérők, szűkös üzemanyag, maradék bomba, sérült) · szűrők és rendezés · figyelmeztető jelek (⛽ 💣 🔧 ⚓) · **kikötői készenlét** (kész / mikor lesz kész) · parancsok a listából (leválasztás, hazaküldés, megerősítés).
11. **Csata-jelentés bővítése** – ✅ v1.14.941: elbeszélő jelentés (repStory) a parancs-papíros helyett; a lenti pontokból még nincs kész a hevesség-idővonal és a Rádiónapló „keres / elvesztette” sorai:
   - Írja bele, hogy a kísérő **közelít-e** az U-boat felé, vagy **elvesztette a jelet** és tovább keresi.
   - A **Rádiónapló** jó sorai kerüljenek bele (a „nyugodt szakasz” sokszor valójában lopakodás / keresés).
   - **Hevesség-idővonal** a jelentés tetején: körönként színes csík (csend / érintkezés / támadás).

12. **Évszakos időjárás-effektek (ötlet, 2026-12-17):** lassan külön lesz a téli és a nyári időjárás.
   - **Köd** (új időjárás, a felhasználó hajnali fotója alapján): a távoli cellák elmosódnak; a szemmel figyelés és a légvédelem rövidebb, a radar nem; repülő nem jön; ütközésveszély (pl. Newfoundlandi-padka).
   - **Hajnali / alkonyati égbolt** a fotó színeiből: fent szürkéskék → lila → a horizonton halvány rózsaszín / barack; apró, fodros bárányfelhők (altocumulus) – minta a W1 és a szürkület felhőihez.

13. **Tengernagyi feladatkör és állomány (döntés, 2026-12-17; az 1. pont pontosítása – kódolni majd a tengernagyi rang közelében):**
   - **Feladatok rangonként** (a mostani adm 1–3 felelősségi kör ehhez igazodik majd):
     - **Ellentengernagy:** egy teljes útvonal (Liverpool–Halifax: HX/ON/SC · Gibraltár: OG/HG · Sarkvidék: LR/RL + PQ/QP) a kiutalt állománnyal + a saját hajóid. (Saját konvoj már kapitányi rangtól van.)
     - **Altengernagy:** a WAC – a Western Approaches egésze.
     - **Tengernagy:** minden konvoj és minden hajó; ide tartozik a távoli fedezet is (cirkálók, TF a portyázók ellen, támogató csoport a résben).
   - **Állomány:** a WAC kiutalja a létszámot az útvonalra; a saját hajóid ezen felüli bónusz. A kiutalt egységek **véletlenszerűek** (bizonytalan típus és állapot). A felesleget a WAC **nem veszi el** – ebből lehet vadász-csoport.
   - **Saját keret:** nem sok hajó kell, hanem a legjobbak – utána sok. Az EGp erre gyűlik a kampány elejétől (vásárlás, átépítés), de nem feltétele a tengernagyi szintnek.
   - **Konvoj-összetétel:** az útvonalat kapod, a kíséretet te állítod össze – akár 6–8 kísérő egy PQ-hoz, kettőt Murmanszkban (vagy Izlandon) hagyva, hogy onnan is segíthessék a konvojt.
   - **Bérbeadás:** marad, ahogy most – a WAC oda osztja be a hajót, ahová akarja; választani csak a saját konvojnál lehet.
   - **Lépték (2026-12-17):** maradunk a mostani léptéknél, nem lesz „1000 hajós” változat. Ha a taktikai pályának sok a 10–12 kísérő, a 6 feletti rész TF-be kerül, és külön közlekedik, mint a távoli fedezet.
   - A rangonkénti felosztás még csak elképzelés: a WAC = az Atlanti-óceán, „minden hajó” = minden konvoj. Finomítandó.
   - **Konvojok összevonása (tengernagyi jog, ötlet):** kevés teherhajó esetén a konvoj megvárja a következőt, és egyben indulnak. (Ma a teherhajók száma kockán dől el: saját 20–50, kelet-part 20–30, NPC 15–40.)
   - Nyitott: a kiutalt létszám nagysága útvonalanként (a waPool történelmi részesedéséből?).

14. **Kommodor = ComEsc (döntés, 2026-12-19):** a regények szóhasználata szerint ComCon = a konvoj parancsnoka (a teherhajók „Commodore”-ja a csatában), ComEsc = a kísérőhajók parancsnoka. A Kommodor rang egy **6 hajós kísérőcsoport parancsnoka** – „felplusszolt sorhajókapitány”; utána jönnek a tengernagyok és az útvonalak. Új szabályokat igényel. **1. lépcső kész (v1.14.964):** rkFill (Kommodornál két hajó), rkComEsc (saját konvoj vesztesége befagyaszt), ComCon név (CFG.cmdName). A 2. (kijelölt hajók egy konvojba) és a 3. (saját konvojban nincs felzárkózási parancs) már így működött. Az eredeti javaslat:
   - Az előléptetés a keretet **feltölti** (Kommodornál 4 → 6: két hajó), ne maradjon vásárlásra a hatodik.
   - **Saját csoport:** a hat hajó egy csoportként indul (saját konvoj vagy együttes bérbeadás), egy NPC-konvojhoz is csoportként adható bérbe – ott te vagy a ComEsc.
   - **Parancsok:** a csoportodnál a felzárkózási parancsot nem a ComCon adja, hanem te: zónák, póráz hossza, „üldözheti” engedély.
   - **Felelősség:** a csoportod által kísért konvoj elvesztett teherhajói számítanak (ahogy ma az ellentengernagynál – ez lejjebb kerül a Kommodorhoz).
   - A jelentésben és a naplóban a csata „Commodore”-ja → **ComCon** (a félreértés ellen).

15. **Tengernagyi parancsmód – döntés (2026-12-20):** a tengernagy nem irányít minden hajót egyesével („a hadnagyi rang fordítottja”) – legfeljebb a zászlóshajót, a többinek utasítást ad, és azok NPC-módban hajtják végre.
   - **Nincs külön mini térkép:** a taktikai térkép maga a parancsnoki asztal. Hajó kijelölése → **„Zónaközép”** gomb → cella: a zóna közepe odaugrik (a méret marad), a hajó NPC-ként odamegy, és ha kell, harcol.
   - **Két zónafajta:** az **őrjárat-zóna** a konvojhoz kötött, vele mozog (mint most); a **kutatási zóna** a tengerhez kötött, helyben marad – a hajó ott keres, **amíg vissza nem hívod** („Vissza a helyedre”); magától nem tér vissza.
   - **Rang:** a tengernagyi rangtól; alatta (Kommodorig) a hajókat kézzel kell irányítani.
   - ✅ **1. lépcső kész (v1.14.971):** Zónaközép → kutatási zóna, Vissza a helyedre, kézi / parancs alatt váltó, tengernagyi rangtól, a zászlóshajó kézi (admCmd).
   - Következő lépcsők: a rádióparancs késleltetése (a következő körben hat) és az engedelmesség a tisztek szerint; a 13. pont (útvonal rangonként, állomány, TF 6 felett, konvoj-összevonás).

16. **Ellentengernagy – útvonal-parancsnok (döntések, 2026-12-21):**
   - **Az útvonalat a WAC adja** (nem a játékos választja).
   - **Állomány:** a WAC az útvonal hajóit adja át, és ezek az NPC lapon látszanak (az útvonal-állomány).
   - **Kíséret-beosztás: a játékos osztja be** – a konvojok kíséretének összetétele az ő feladata.
   - **Az AI segít:** a javításokat és a feltöltéseket intézi. A játékos a fejlesztésbe és az idő előtti felújításba szól bele – a hajók elosztása miatt (pl. inkább három hajót felújít most, hogy ne egyszerre essen ki mindenki).
   - **Innentől szerepe lesz a támogató TF-eknek**; mivel az U-boat-létszám fix, egy útközben elsüllyesztett U-boat a többi konvojnak is jót tesz.
   - Javaslat (Claude, megvitatandó): menetrend-lap (indulások 10–15 napra), beosztási gombok konvojonként, figyelmeztetés kíséret nélküli indulásra, „felújításra küld” parancs a kopott hajókra.
   - **Átvétel (2026-12-21):** élő állomány – a kinevezés pillanatában, bárhol is van a saját hajó; a tengeren lévő hajók az útjuk végéig a konvojuknál maradnak, a kikötőiek azonnal beoszthatók, a javításon lévőknél látszik, mikor lesznek készek; átadó jelentés az NPC lapon.
   - **Egy lista:** a saját hajók **beolvadnak** az útvonal állományába (egy nagy lista, szűrővel). A hajókat a játékos **csoportokba** osztja (kísérőcsoport / TF), a csoport együtt mozog, és csoportként rendeli a konvojokhoz – **a kíséret létszámát a játékos határozza meg**.
   - **Minden útvonal más:** Halifax messze van (hosszú forduló, üzemanyag), Gibraltár veszélyes (repülők, U-boatok, portyázók) – a kíséretet útvonalanként kell kikalkulálni (forduló ÷ indulási köz × kísérő / konvoj + javításon lévők).
   - **Felelősség – a befagyasztás helyett (javaslat):** az elveszett rakomány a következő rang ponthatárát emeli („mozgó kinevezés”) – a kivédhetetlen veszteségek is beleférnek, csak lassítanak. Arány: még eldöntendő.
   - **Döntés (2026-12-21, később):** a befagyasztás helyett a mozgó ponthatár **csak a Kommodortól felfelé** (a kapitányi rangok alatta maradnak, ahogy most); **csoport legfeljebb 6 hajó**, a fölötte lévők 6 hajós TF-be rendezve. Nyitott: a rakomány- / tömegpont aránya a célba érés rangpontjához mérten.
   - ✅ **Kész (v1.14.998):** mozgó ponthatár (`rkMoveNeed`; 25 rakománypont = +1, a Kommodortól felfelé, befagyasztás helyett), útvonal-pont (`rkRouteArr` 0,2 / célba ért NPC-teherhajó), az ellentengernagy is megkapja az útvonalat (`rkRoute1`, alap HX,ON,SC). Következő: útvonal-állomány az NPC lapon (egy lista, csoportok ≤6, szűrő) → átadó jelentés → beosztási lap.
   - **Döntés (2026-12-22):** tengernagyként **nincs saját konvoj** – csak az útvonal konvojai („a konvojaim”); a hajók csoportokban az útvonal konvojaihoz vannak rendelve.
   - **Döntés (2026-12-22):** az átmenet jó (az úton lévő saját konvoj végigmegy, kikötőben azonnal); a csoport csatáját **a játékos irányítja** – egyelőre személyes átvétellel, de már a zóna-tologatással (tengernagyi parancsmód). Az OP napok léptetése nem a saját konvojhoz kötött (hadnagyként sincs saját konvoj) – nincs teendő.
   - ✅ **Kész (v1.14.999):** útvonal-állomány az NPC lapon (`rtList`): egy lista, szűrő, B-csoportok ≤6. Következő: csoport → konvoj hozzárendelés (beosztási lap), átadó jelentés.
   - ✅ **Kész (v1.15.000):** kijelölt útvonal (Halifax / Gibraltár / Izland–Murmanszk / Keleti part; a többi NPC), tervezett konvojok (`rtPlan` 21 nap, menetrendből) az NPC lapon és a tervező táblában csoport-hozzárendeléssel. Következő: a beosztott csoport átadása induláskor (a csoport a konvoj kísérete lesz), átadó jelentés.
   - ✅ **Kész (v1.15.001):** kíséret átadása induláskor (`rtHand`): a beosztott csoport kész NPC-tagjai a kíséret; a csoportos hajó foglalt; átadási jelentés. Következő: a saját hajók is kísérhessenek NPC-konvojt (a csoporttal), a csoport hazatérése / új beosztás.
   - **Döntés (2026-12-22):** a kíséretet **indulásonként, apránként** választom (4–6 hajó a listából, a többi szabad); látnom kell, mennyi marad a többi konvojnak. Rövid hatótávú hajó: helyi kíséretként mehet (leválik, hazafordul) vagy nem jelölöm ki.
   - ✅ **Kész (v1.15.002):** „Kíséret ▶” → jelölőnégyzet a Kísérőlistában, kikötői mérleg, `rtShortOk`, célba éréskor szabad; egy lista (saját hajók is). Következő: saját hajók a kíséretben.
   - ✅ **Kész (v1.15.003):** saját hajók a kíséretben (válogatás, u.mine, célba éréskor szabad). Döntés (2026-12-22): a tisztikar tengernagyként is marad a saját hajókon; az automatikus beosztás/váltás és riadó (O.auto, offAlAuto) már megvan – nincs új teendő.
   - ✅ **Kész (v1.15.004):** kézi átvezénylés (`rtSend`, `rtSendHold` 14). Sorrend tovább: 2. „Javaslat” gomb a válogatásnál, 3. átadó jelentés a kinevezéskor.
   - ✅ **Kész (v1.15.005):** „🤖 Javaslat” a válogatásnál (`rtSuggest`). Következő: 3. átadó jelentés a kinevezéskor.
   - ✅ **Kész (v1.15.006):** átadó jelentés (`rtHandover`). Az ellentengernagyi alaprendszer (útvonal, válogatás, átadás, átvezénylés, javaslat, jelentés) kész – a játékos tapasztalatai alapján finomítás.
   - **Ötlet (2026-12-22), a tengernagy a csatában:** a zónák áthelyezése már megvan. JELZÉSEK (kódszavas manőverek: Raspberry, „vissza a zónába”, vadászcsoport, szoros kíséret) → a SZABAD MOZGÁS módba (sakktáblás módban az irányok egymásra hatnak, ott nem illik). Sakktáblás módra: döntési pontok (WAC-papír a csata kulcspillanataiban) és/vagy a zászlóshajó (SOE) kézben – a felhasználó dönt.
   - **Visszajelzés (2026-12-22):** a tengernagy most kevesebb játék, mint a kapitány – „aktakukac az íróasztalnál”; a saját csatájában is néző; az OP napok léptetése elviszi a figyelmet a szervezésről. A kíséretbe beleszólás jó előrelépés, de valami hiányzik (ahogy a konvojkísérés is kevés volt, ezért jött a tisztikar). A játékot addig „megállítja”. Javasolt irányok: zászlóshajó (a tengernagy a hajón), konvoj-terelés felderítés alapján, törzskar (a papírmunka és a felderítés, mint a tisztikar), léptetés a következő döntésig, támogató csoport közvetlen vezetése.
   - **Döntés (2026-12-22):** a tengernagyi újdonság a KÍSÉRŐK KIVÁLASZTÁSA (a készenlétet a kopás, javítás, selejtezés, felújítás, veszteség alakítja – ez maga a gazdálkodás). A csatát nézheti, vagy minden hajót irányíthat, mint eddig; NPC-konvojnál jellemzően 1–2 hajót vett át, amelyik akció-lehetőséget kapott. Izgalmas volt: a konvoj közelében járó 4 saját rombolója belecsöppent egy csatába, és ők dobták az összes bombát. Javasolt következő: indulási döntés (törzs-figyelmeztetés), akció-jelzés + gyors átvétel a csatában, „csata a közelben” jelzés a saját TF-eknek.
   - **Döntés (2026-12-23):** a „saját hajóim” = a flottám + a HX/ON/SC útvonalra beosztott kísérők (átmenetileg, a felújításig; kis javítás belefér); a többi útvonal NPC, csak átvehető. Türelmi idő 7 nap. Változó útvonal-keret (igény × év, WA-arány), üzenet a változásról; csökkenéskor a WAC kér vissza hajót határidővel. A saját (Admiral) hajók a kereten felül. Sebesség: véletlen a hajó maximumáig. A kölcsönhajók az NPC lapon (🔖 szűrő) és a Flotta lapon is (TF).
   - ✅ **Kész (v1.15.011):** kölcsönhajók (🔖, rtLoan), keret (rtQuota), 🔓, „🔖 az enyém”. Következő: 2. a kölcsönhajó a TF-rendszerben (leválasztás, csatlakozás, kikötő, véletlen sebesség), 3. a keret csökkenésének visszaadási határideje.
   - ✅ **Kész (v1.15.012):** ⚓ Flottába / ↩ vissza a WAC-hoz (rtToFleet / rtToNpc). Következő: 3. a keret csökkenésének visszaadási határideje.
   - ✅ **Kész (v1.15.013):** visszaadási határidő (`rtDue` 7). A kölcsönhajó-rendszer (keret, 🔖, ⚓ Flottába, ↩, határidő) kész; a TF-ben a kölcsönhajó ugyanúgy véletlen sebességgel (1–3 cella / nap) mozog, mint a saját.
   - **Pótlás:** ahogy most – az elveszett kísérő helyére a pótlásig várni kell (a havi ütemezés szerint); a németek is így gazdálkodnak.
   - **Taktikai átvétel:** minden NPC-konvoj csatája átvehető az AI-tól (ellentengernagyként egyszerre 8 hajó, minden kísérő-osztály a rangon belül).
   - Megfigyelés (OG51, 2026-12-21): két felszíni támadó – az egyik lefoglalja a kíséretet, a másik a konvojt támadja (Z24 akadálytalanul átment); erre nincs szabály, a szabályokból adódott; a felhasználó szerint ez rendben van („darálógép”).

## Szabad mozgás – a szabályok most maradnak
Feljegyzés, mely újdonságok adhatnak alkalmat a hangolásra: napszak (látótáv-szorzó), hó / hóvihar (bizonytalan látótáv), jégtáblák (akadály?), jegesedés (lassítás?), sarki éjszaka / éjféli nap, felszín felé törekvő U-boat és kapcsolattartás.

## Ötletek a szabálykönyv utánra
- ✅ **Kész (v1.14.907, aaLive) – Élő célzás a légvédelmi célkeresztben (2026-12-16):** a lehetséges találatok (kiválasztó körök) véletlen helyen legyenek a célkeresztben – átlósan, szomszédok, egymás mellett, középen vagy a szélen, bárhol. A találat esélye marad, amit a szabály ad; csak a helyük változik, ettől élőbb a célzás.
