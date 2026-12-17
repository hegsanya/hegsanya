# Folyamatos (pixeles) mozgás az OP térképen – terv

*Ötlet: 2026-12-17. Állapot: félretéve – a mostani rétegek (tengernagyi NPC lap, csata-jelentés) után kerül sorra. Semmi nincs még megvalósítva.*

## Az ötlet
Az OP térkép mérete marad, de a hajók nem cellánként lépnek, hanem **valódi sebességük szerint** (pixel / tengeri mérföld). Minden egységnek pontos helye van.

## Miért jó
- **A kis sebességkülönbségek is számítanak:** 9 csomós HX és 7 csomós SC konvoj; a 17 csomóval üldöző U-boat a 7,5 csomós konvoj mögött; a gazdaságos és a maximális sebesség közti döntés (üzemanyag!).
- **Több egység követhető**, a térkép **nagyítható**.
- **Belépés, kilépés, utolérés** jobban átvihető a taktikai lapra: az irány és a késés a valódi helyzetből jön.

## Ami kell hozzá
- Minden hajónak (kísérő, NPC, U-boat, felszíni egység) **pontos sebesség**: maximális és gazdaságos (csomó).
- Az OP cellás mozgás átalakítása (a legnagyobb munka – események, zónák, NPC-útvonalak, járőrök, felderítés, vészjelzés ma mind cellás).

## Számolási igény – kezelhető
- **Útvonaltervező nem kell mindenkinek:** a mai cellás útvonalakból **útpontok** lesznek (pl. cellaközepek); a hajó egyenesen halad útponttól útpontig. A szárazföld kikerülése így már az útvonalban van – nincs keresés.
- **Találkozás:** napi távolságmérés (pl. 60 U-boat × 20 konvoj = 1200 mérés – egy ezredmásodperc).
- **Észlelési sugár** (példa): konvoj 60 tmf, TF 30 tmf.

## A bizonytalanság megmarad (ez a feltétel!)
Az OP-találkozás nem veheti el a taktikai pálya bizonytalanságát. Ezért:
1. **A sugáron belül csak esély**, nem biztos észlelés – az időjárás, az éjszaka, a radar és a légifedezet módosítja (mint ma a d25).
2. **A belépés iránya a geometriából, a többi kockából:** az U-boat onnan jön, ahol az OP-n volt; a belépés köre és pontos helye továbbra is kocka – a távolság csak eltolja (közelről hamarabb, messziről később vagy egyáltalán nem).
3. **A térkép sem pontos:** az ellenfél csak **becsült helyként** látszik, hibakörrel – brit oldalon rádióiránymérés (Huff-Duff), elfogott üzenet; német oldalon a B-Dienst becslése. A pontos hely csak a csatában derül ki.

## Javasolt lépések (mindegyik kapcsolható)
1. **Cellán belüli pontos hely:** tört koordináta + valódi sebesség (csomó); 1 OP-nap = 24 óra × csomó. A cella marad a szabályok egysége – csak a térképen látszik pontosan, hol tart a hajó.
2. **Találkozás távolság alapján:** az esemény akkor jön, ha az U-boat és a konvoj X tmf-en belül van; a taktikai belépés oldala és köre ebből (+ kocka).
3. **Nagyítható térkép**, finomabb rajzzal; becsült helyek hibakörrel.

## Nyitott kérdések
- Mekkora egy cella tengeri mérföldben? (Ebből jön, hány cellát tesz meg naponta egy 7 csomós konvoj.)
- Marad-e az egynapos lépés, vagy rövidebb (pl. 6 órás) – pontosabb, de négyszer annyi lépés.
- Pontos sebességtáblázat osztályonként (max / gazdaságos), az U-boatnál felszínen és víz alatt.
