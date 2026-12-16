# CEG – Rendrakás (2026-11-27 – lezárva v1.14.619)

Elv: **új funkció nélkül**, a játékmenet nem változik; minden lépés után a tesztek + azonos véletlenszámmal lejátszott csaták összevetése.

## Döntések
- **A sok beállítás a játék erőssége – NEM véglegesítjük őket.** A ritkán használt / régi kapcsolók a Beállítások végén: **🔧 Fejlesztői kapcsolók**.
- **Törlés csak akkor:** ha egy beállítást vagy kódrészt már semmi nem hív meg (halott kód / halott kulcs).
- Amíg a rendrakás tart, semmilyen szabályon vagy megjelenésen nem változtatunk.

## Elkészült
- 22 regressziós teszt; `tests/compare.js`: két verzió ugyanazzal a véletlenszám-maggal.
- v1.14.613: halott kód törölve. v1.14.614: Fejlesztői kapcsolók szakasz. v1.14.615: csoportnevek, rögzített véletlenszámú tesztek.
- v1.14.616: a teljes kód kibontva és tagolva (10 494 → 45 801 sor).
- v1.14.617: a verziótörténet kiszervezve (VALTOZASOK.md); tartalomjegyzék a fájl elején.
- v1.14.618: a „Tengely-oldali-e” feltételek a sideOf() segédre cserélve.

## Későbbre felírt tervek
- **Lemaradt teherhajó célpontként a hadműveleti térképen („straggler”):** a csata végén megállt teherhajó néhány napig a térképen marad; U-boat elsüllyesztheti, a britek vontatót vagy kísérőt küldhetnek érte.
- **Konvoj-kísérők felderítése (cvSweep):** a hazatérő / kifutó / veszteglő U-boat felderítése a konvoj cellájában – egyelőre marad a mai szabály („a konvoj elől egy U-boat ki tud térni, de a rá vadászó TF elől nem”). Azóta: az úton lévő U-boat jelentheti a konvojt (v1.14.894).
- A régi üzenetcsatornák (UT.msg, WAC-üzenetek) átvezetése a közös jelentés-naplóba.
