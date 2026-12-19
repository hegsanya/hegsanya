# Elbeszélő csata-jelentés („novella”) – terv és állapot

*2026-12-17. A csata végi jelentés regényes szövegben, a parancs-papíros tárgyilagos jelentés helyett (CFG.repStory). Cél: a jelentés a játék „ajánlója” – minden csata kicsit más, és a játékos tanul belőle: a narrátor elmondja azt is, amit a brit oldal nem láthatott.*

## Döntések (a felhasználó, 2026-12-17)
- Egy taktikai cella **3,5 tmf** (48 körös pálya) – a távolságok tmf-ben (repNmCell).
- **Mindentudó narrátor:** amit a játékos nem tudhat (a belépés helye, az U-boat torpedói, mélysége, javítása, rádiója), azt a narrátor mondja el – tanítsuk a játékost a csatára.
- Az új mondatok a **Rádiónaplóba és a jelentésbe** is kerüljenek.
- A kíséret bemutatása az elején (szám – név – osztály), utána csak a számukkal.
- Kitalált német parancsnok-nevek (keresztnév + vezetéknév, az U-boat számából mindig ugyanaz).

## Kész
- v1.14.941–943: elbeszélő jelentés (szakaszok napszakkal, mondatváltozatok, mérleg), Rádiónapló a szövegben, 📋 másoló gomb, nevek olvasási sorrendben, összevont találatok.
- v1.14.944–946: bemutatás, mélységváltások, célváltás, hajsza órái, lemaradás és védtelen konvoj (körönkénti távolság), maradék bomba, összecsapás-összefoglalók (keresés → támadás → bombák → eredmény → az U-boat állapota), közös támadás.
- v1.14.947: harci riadó (ki rendelte el / fújta le).
- v1.14.948: narrátor – belépés helyzete a konvojhoz képest (ideális helyzet / előtte, hosszú megközelítés / mögötte, felzárkózás / oldalt), torpedó és mélység, parancsnok neve, BdU-jelentés és falka; U-boat javítás odalent; kifordulás a bombák alól; „Elvesztettem a kontaktot, tovább keresem”; rádió kontakt iránnyal és távolsággal; a sérülés súlyossága szavakban (6/6 kiégett, 5/6 „már csak a szerencse tartja egyben”).

- v1.14.949: a felderítő jelentése és hívása, a csatlakozó U-boat szavai, a közös támadás összesítője az U-boat modulonkénti állapotával, az U-boat mérlege és jelentése a BdU-nak.
- v1.14.950: a konvoj közepén belépő nem jelent (nincs idő), gyors jelentés a BdU-nak, a felderítő előtt belépő is jelenthet, riadómerülés / brit riadó és tűzparancs, ágyútalálatok összevonva.
- v1.14.951: a belépés és a kilépés üzenetei élőben is a Rádiónaplóba (rLogNovel).
- v1.14.953: lemaradások összevonása (repFarJoin), tmf mindenhol, közös támadás egy időponttal, Mérleg kezdő bomba-készlettel.
- v1.14.958: MONDATTÁR (repPhr) – saját mondatok 23 helyzetre, a beépítettek mellé; szerkesztő ablak.
- v1.14.959: A NÉMET OLDAL (repGer) – sortűz, találat / mellé, bombázás a mélyből, megmenekülés, időrendbe fésülve.
- v1.14.963: 📖 NOVELLA-NÉZET (repTale) – cím, felvezetés, kíséret jellemzéssel, rövid bekezdések, párbeszéd, Hadműveleti utójelentés (a felhasználó HG61-mintája alapján). Hátra: jelenetekbe rendezés (kontakt → támadás → menekülés), több osztály-jellemzés.
- v1.14.965: 📄 HIVATALOS JELENTÉS (repOff) – a kísérőcsoport parancsnokának jelentése a WAC-nak (a felhasználó ON77-mintája alapján). 
- v1.14.966: 📄 KAMPFBERICHT (repKtb) – a német oldal hivatalos jelentése a BdU-nak.

## Még hátra
- **Felszíni csata – „darálógép”:** hosszú megközelítés egy mondatban, a tűzváltás körönként és hajópáronként összevonva („a Hipper és a Sheffield 7 találatot váltott”), utána az állapot: mozdulatlan (gép 6/6) / vánszorog / irányíthatatlan (kormány 6/6) / füstölve küzd a túlélésért.
- **Riadó iránnyal:** a riadót elrendelő hajó mondja meg, hol és mivel látta az ellenséget („jobbra elöl, 21 tmf, radar”).
- **Élő rádió:** a kifordulás és az elvesztett kontakt a csata közben is a Rádiónaplóba.
- **Mondattár:** a felhasználó mintamondatai (amiket a játékban biztosan lát) szerkeszthető mondattárba – helyzetenként blokk, `{hajó}`, `{irány}`, `{táv}` helyőrzőkkel; kódolás nélkül bővíthető.
- **Német oldal:** elbeszélés a BdU szemszögéből.
