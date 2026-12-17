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

## Méretarány: 1 cella = 160 tmf (az OP lap erre van hangolva)
- **1 cella / nap = 160 tmf / 24 óra ≈ 6,7 csomó** – a mai cellás lépés tehát egy lassú (SC-szerű) konvoj sebessége.
- Napi út cellában (24 óra × csomó ÷ 160):

| Egység | Sebesség | Napi út | Cella / nap |
|---|---|---|---|
| Lassú konvoj (SC) | 7 csomó | 168 tmf | ≈ 1,05 |
| Gyors konvoj (HX) | 9 csomó | 216 tmf | ≈ 1,35 |
| Flower, gazdaságos | 10 csomó | 240 tmf | 1,5 |
| Romboló, gazdaságos | 15 csomó | 360 tmf | 2,25 |
| U-boat felszínen, gazdaságos | 10 csomó | 240 tmf | 1,5 |
| U-boat felszínen, maximális | 17 csomó | 408 tmf | ≈ 2,55 |
| U-boat víz alatt | 4 csomó | 96 tmf | 0,6 |

- **Észlelési sugár cellában:** konvoj 60 tmf ≈ 0,38 cella; TF 30 tmf ≈ 0,19 cella – tehát a találkozás jóval a cellán belül dől el.
- **Pixel ↔ tmf:** ha egy cella S képpont, akkor 1 tmf = S / 160 képpont (nagyításkor S nő, a tmf-ben számolt szabályok nem változnak).

## Megállapodások (2026-12-17)
- **Cellaméret:** az üzemanyag miatt lehet **7 × 24 = 168 tmf / cella** (7 csomós konvoj = 1 cella / nap) – csak megállapodás kérdése, csak a fogyasztásra hat. (Szóba került a 24 × 8 = 192 tmf is – szint1-hez: 1 taktikai cella = 8 tmf, 1 kör = 1 óra.)
- **Kifogyott üzemanyag:** az üres tankú hajó ingyen haladhat 4–5 tmf/óra (csomó) sebességgel (ötlet).
- ✅ **A térkép nagyítása** (csak grafika) elkészült: v1.14.928 (CFG.opZoom).
- **Taktikai pálya fél órás körökkel:** 48 kör = 1 nap, 1 taktikai cella = 3,5 tmf, 48 cella = 168 tmf = 1 OP cella. Pálya kb. 74 × 74 (boardN / playN), maxT 48 – most is kipróbálható.
- ✅ **A fogyasztás a csata hosszához igazítva:** v1.14.929 (CFG.fuelTScale: × 35 / maxT – 48 körnél ×0,73, a napi fogyasztás nem nő).

## Időjárás: marad cellaszinten – a pixel csak a rajz kérdése
- Az időjárás amúgy is **tartományokat** fed le: egy front, egy viharzóna több száz tmf – a 160 tmf-es cella ehhez a léptékhez illik. **Pixelekre bontani a szabályt nem kell.**
- **Szabály:** az egység az időjárást abból a cellából kapja, amelyikben a pontos helye éppen van (a csatát az a cella adja, ahol a találkozás történik). Ha egy nap alatt átlép a cellahatáron, a csata pillanatában érvényes cella számít.
- **Rajz (csak nagyítás kérdése):** a cellaszinten generált időjárás átvihető a pixelekre – nagyításkor a cellák közepe közti **lágy átmenettel** (interpoláció) rajzolva nem lesznek éles cellahatárok, a front „folyik”. Ez csak látvány, a szabály a cella értéke marad.
- A mostani effektek (felhők, eső, hó, köd, jégtábla) ugyanígy cellánként maradnak; a nagyított térképen az átmenetük finomabb.

## Javasolt lépések (mindegyik kapcsolható)
1. **Cellán belüli pontos hely:** tört koordináta + valódi sebesség (csomó); 1 OP-nap = 24 óra × csomó. A cella marad a szabályok egysége – csak a térképen látszik pontosan, hol tart a hajó.
2. **Találkozás távolság alapján:** az esemény akkor jön, ha az U-boat és a konvoj X tmf-en belül van; a taktikai belépés oldala és köre ebből (+ kocka).
3. **Nagyítható térkép**, finomabb rajzzal; becsült helyek hibakörrel.

## Nyitott kérdések
- ~~Mekkora egy cella tengeri mérföldben?~~ → **160 tmf** (lásd a méretarányt).
- Marad-e az egynapos lépés, vagy rövidebb (pl. 6 órás) – pontosabb, de négyszer annyi lépés.
- Pontos sebességtáblázat osztályonként (max / gazdaságos), az U-boatnál felszínen és víz alatt.
