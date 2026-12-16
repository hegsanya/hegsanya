# Zónák, felelősség, felzárkózás (állapot: v1.14.804, 2026-12-11)

## Zónarács (v1.14.803, CFG.zGrid = 1)
A felhasználó 12 × 7-es rajza, szimmetrikusan, a konvoj tényleges méretéhez igazítva:
- oszlop: 1–2 bal sáv | 3–10 a konvoj (8 oszlop) | 11–12 jobb sáv (a sáv = a konvoj szélességének negyede, legalább zSideMin)
- sor: 1–3 előtte | 4–5 a konvoj | 6–7 mögötte (egy sor = a konvoj hosszának fele, legalább zRowMin)
- A B C (elöl): oszlop 1–4 / 5–8 / 9–12, sor 1–4 · F G H (hátul): ugyanígy, sor 5–7 · D E (oldalt): a sáv + a szélső konvoj-oszlop, végig (átfed A/F, C/H).
- zGrid = 0: a régi 7 × 6-os rács (ahhoz zWidth 50 ajánlott). Szimulációban (12 csata, csak AI) az új rács gyengébb volt: 3 kísérő 7 → 12, 6 kísérő 15 → 19 elsüllyedt teherhajó; a két zónával (v804) 6 kísérőnél 16.

## Létszám szerinti állások
- zLayO (óceáni): 1: B · 2: B,G · 3: A,C,G · 4: A,C,F,H · 5: A,B,C,F,H · 6: A,B,C,F,G,H · 7: +D · 8: +E
- zLayC (part menti, keskeny hosszú konvoj): 1: B · 2: B,G · 3: A,D,E · 4: A,C,D,E · 5: A,B,D,E,G · 6: A,B,D,E,F,H · 7: +G · 8: +C
- zSpd: lassúak előre / oldalra (B A C D E), gyorsak hátra (F H), sok lassúnál G.
- zShare (v800): az üres állásokat a gyűrűn (A B C E H G F D) legközelebbi kísérő kapja – kevés kísérőnél nagyobb harci zóna (1 kísérő: az egész).

## Két zóna (v1.14.804, CFG.zPos)
- POZÍCIÓ-zóna: 7 × 5 (elöl / hátul 7 széles, 5 mély; oldalt 5 × 7) a saját állás közepén – nyugalomban itt cirkál, ide tér vissza. A kijelölt kísérőnél zöld keret.
- HARCI zóna: a létszám szerint szétosztott nagy zóna – a vadászterület és a póráz alapja.
- Állomásból harc: a U-boat belép a harci zónájába, és ő az illetékes. Sakktábla módban a harci zónájában lévő U-boatot ismeri (észlelés = max(npcDetect, a zóna széle)); szabad mozgásnál csak a szenzorok.
- Harcból vissza: a U-boat elsüllyedt / a kontakt elveszett / kilépett a harci zónájából és más vette át / a póráz visszahívta.

## A szabályok sorrendje (a felsőbb nyer)
1. Önvédelem: 3 cellán belül (npcClose) bárki támad.
2. Saját harci zóna: a harci zónájában lévő U-boatért felel; ha többen: a legközelebbi.
3. Egy U-boat – egy kísérő (a 20. körig): ha az üldöző a saját harci zónájában van vele, más nem megy; ha kilépett a zónájából (de még harcol), annak a kísérőnek, akinek a harci zónájában a U-boat most van, szabad csatlakozni. A harci zónán kívülit nem üldözi („látom, de nem az enyém”). Kevés kísérőnél is ugyanez – ott a zónák nagyobbak.
4. Póráz: a harci zóna szélétől rclTab „szabad-biztos” = 2-8 (2 celláig szabad, 8-nál biztos, köztük arányosan; legfeljebb 15). +rclMore 15% / további kint járó kísérő; −rclHeavy 20%, ha a U-boat egy modulja teljesen sérült.
5. Visszatérés a pozíció-zónába.
- Késői szakasz (zLate = 20. kör a 35-ből): nincs visszahívás, nincs üldözési korlát (npcChase), egy U-boatra aiResp (2) kísérő mehet.
- Támogató romboló (sup): szabad vadász – nincs zónája, a konvoj teljes környékén járőrözik, minden ismert U-boat az övé, nem vonatkozik rá a póráz.
- Kivezetett / alárendelt: rclHunt (v796) alap 0 – a két zóna váltja fel; aiFew nem használt a két zónával; npcLeash csak rclOn = 0-nál.

## Felzárkózási parancs megjelenítése
- Villogó ⚑ FELZÁRKÓZÁS lámpa a Hajókártya grafikáján (rclLamp), kattintásra a parancs-sávhoz ugrik.
- A játékos hajóján NPC-konvojban: távolodó lépésért 50% eséllyel −1 rangpont (rclPen).

## Elhagyott zóna (v780; v804: zEmpD 2)
- Ha egy U-boat egy kísérő harci zónájából lő torpedót, miközben az a kísérő 2 cellánál messzebb jár a harci zónájától: jelentés, a játékos hajójánál −2 rangpont (zEmpPen). Csak 4+ kísérőnél.

## Támadási parancs jelölése (v781, atkMark)
- A játékos kézi hajójának kiosztott U-boat piros célkereszt „⚔ támadás”; felzárkózási parancs alatt szürke „⚑ előbb felzárkózás”. A felelősségi szabályt követi.
