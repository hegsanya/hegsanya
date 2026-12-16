# CEG – Német oldal (terv, 2026-11-27)

Állapot: **elmélet / irány** (azóta a 2. szint kipróbálható). Cél: a fejlesztések (kísérők, parancsok, jelentések) úgy készüljenek, hogy a német oldal is használhassa őket.

## 0. Döntések (2026-11-27)
- **Szint 1:** mindkét oldalon hasonló – egyelőre nem fejlesztjük.
- **Szint 3:** egyelőre nem fejlesztjük.
- **Szint 2 (német):** a játékos a bázison lévő **teljes flottát** vezeti – először Wilhelmshaven, később Lorient.
- A játékos mondja meg, melyik U-boat **merre és mikor** menjen. Parancs nélkül a kikötőben **Kész** állapotban várnak (a feltöltést az AI intézi).
- Parancsra elindulnak és **„eltűnnek”** – a helyük ismeretlen, amíg nem jelentenek.
- **Veszteség-információ:** úton 50% eséllyel jelenti az elsüllyedését (SOS); a járőrterületen 100%.
- A német oldalon a **repülőket és a hadihajókat az AI irányítja**; a játékos csak az U-boatokat.
- Ha egy repülő felderít / megtámad egy U-boatot, **az U-boat is jelenti**.

## Elkészült alapok
- v1.14.602: oldal-segédfüggvények (ECO.side, sideOf / own / foe), közös jelentés-napló (CAMP.rep, ki mit tud: biztos / feltételezett).
- v1.14.603: közös parancs-szerkezet (CAMP.ord: egység + fajta + cella + AI / játékos).

## 1. Szintek

| Szint | Brit oldal | Német oldal | Mit irányít a játékos |
|---|---|---|---|
| 1 | Hajóparancsnok (korvett) | U-boat parancsnok | egy hajó |
| 2 | Kíséretparancsnok (WAC) | Farkasfalka / BdU-tiszt | célterületek, rádió-döntések, a csaták vezénylése |
| 3 | Western Approaches | BdU (Dönitz) | mint a 2-es, de a csata csak megfigyelés |

## 2. Szint 2 – a játékos döntései (U-boat)
1. **Járőrterület kiadása.** Az odautat az AI viszi.
2. **Úton nincs információ.** Amíg nem ért oda vagy nem rádiózott, nem látszik a térképen.
3. **Megérkezés:** jelent, és felbukkan a térképen.
4. **Célpontot talál** → „Jelentse rádión?” – Igen: a helye felfedődik (HF/DF), de a többi U-boat odaküldhető (farkasfalka). Nem: semmi nem derül ki.
5. **„Támadhatok?”** – Nem / Igen (taktikai csata) / **Követés** (kapcsolattartás; a falka a következő napra odaérhet).
6. **Átirányítás / hazahívás.**

## 3. Közös szerkezet
- **Parancs:** egység + fajta (járőr / odamenés / haza / kíséret / követés) + cella.
- **Jelentés:** egység + esemény + a jelentés módja.
- **Rádió-szimmetria:** brit: rádiócsend → −1 TP; német: jelentés → HF/DF bemérés kockázata.
- **Köd az OP-n:** a brit oldalon az U-boatok, a német oldalon a konvojok csak felderítve látszanak.

## 6. Nyitott kérdések
- Rádió nélkül lehet-e más U-boatot átirányítani?
- A HF/DF kockázat évenkénti értéke.
- Pontozás: tonna (Lovagkereszt 100 000 t), veszteségek, új U-boatok a történelmi gyártás szerint.
