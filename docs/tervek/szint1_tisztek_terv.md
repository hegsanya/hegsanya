# Szint1 – Tisztikar (állapot: v1.14.789, 2026-12-10)

Cél: az 1. szinten a hajó legénységének képzése, beosztása és fáradása legyen a játék – kevés, de súlyos döntéssel. Csak a játékos KÉZZEL irányított saját hajóján hat; az AI (NPC kísérők, ellenfél, automata kíséret) mindig ×1,00. WAC (Szint3): nincs tisztikar.

## Tisztek (9)
Kapitány, Elsőtiszt, Jelzőtiszt, Tüzér, Navigátor, Gépész, Torpedós, Orvos, Kormányos (a Coxswain valójában rangidős altiszt).
- Induló képesség: az első képzés ECO.offStart (50%). Képzés nyugodt napon (kikötő vagy ≤ W2), naponta +2%, bármikor megszakítható; 30%-tól beosztható; a következő képzés az előző 50%-ától nyílik; szolgálatban +1%/nap; felső határ 90%.
- Képzési sorrend: Kapitány Őrség → Radar → Szonár → Löveg · Elsőtiszt Őrség → Legénység → Szonár → Radar · Jelzőtiszt Szonár → Radar → Őrség · Tüzér Löveg → Radar → Őrség → Torpedó · Navigátor Radar → Szonár → Őrség → Gépház · Gépész Gépház → Legénység → Őrség · Torpedós Torpedó → Őrség → Löveg → Szonár · Orvos Legénység → Szonár → Őrség · Kormányos Őrség → Legénység.

## Szorzó (készenlét)
- Szorzó = (tudás + frissesség) / 150. A kezdő, kipihent tiszt (50 + 100) = ×1,00 = AI-szint; legjobb (90 + 100) ×1,27; fáradt kezdő (50 + 50) ×0,67.
- Riadóban +10% (offAlarmP), de offAlarmX (2)-szeres fáradás.

## Híd (v1.14.785)
- Csak a hídon kell mindig tiszt: őrségenként 3 poszt – Kormány (Őrség képesség), Radar, Szonár (+HF/DF). Táblázatban őrség × poszt.
- 2 vagy 3 őrség hajónként (a játékos választja; ha a C őrség nem tölthető fel, 2-vel indul). A C őrség kiképzése a játékos feladata.
- Új hajó alap-beosztása: A: Kormányos / Navigátor / Jelzőtiszt; B: Elsőtiszt / (Tüzér – Radar képzés után) / (Orvos – Szonár képzés után).
- Ha a poszton álló tiszt riadó / készültség miatt a moduljához megy, a posztja megüresedik.

## Szint (ECO.offLevel, v1.14.786)
- NORMÁL (alap): tiszt nélkül a modul gyengébben működik (körönként véletlen ×0,6–1,0).
- HALADÓ: tiszt nélkül a modul nem működik – üres kormány: egyenesen megy; üres szenzor-poszt: nincs szenzor-kocka és nem érzékel; fegyver legénységgel: nem lő / nem élesedik (készültség / riadó kell).

## Kockák (A változat)
- Minden kanyar-kocka külön ellenőrzés: (1 − szorzó) eséllyel áthúzott; ha mind elveszett és van sebesség: kormányhiba, egyenesen.
- Szorzó > 1: (szorzó − 1) esély egy plusz türkiz tiszt-kockára; a helye mindig látszik (áthúzva, ha most nem jött).
- Szenzor-kocka: a poszt szorzója < 1 → (1 − szorzó) eséllyel elvész.
- A medál (biztos kocka), a vihar / sebesség (kockaszám) és a TP (javítás) a régi szabály szerint, külön látszik.

## Modulok és fegyverek (v1.14.784–789)
- Mód modulonként: legénység / ⏱ készültség (a felelős tiszt a helyén) / 🔔 riadó (+10%, 2× fáradás). A riadó gomb mindet riadóba állítja, utána egyenként mérsékelhető (pl. repülő ellen a szonár és a vízibomba nem kell).
- Eltolás esélye = |szorzó − 1|, legfeljebb 30% (offWpnMax), fel és le egyformán:
  - Löveg: +1 → eggyel kevesebb mellé-lehetőség (1:4 az 1:5 helyett), −1 → eggyel több (1:6); a játékos tippel továbbra is.
  - Célzó lövés (gunMark): +1 → a szomszéd cellában lévő cél is találat; −1 → a találat elcsúszik.
  - Légvédelem és repülőre lövés: 1:2 → 1:1 (+1, biztos lelövés) / 1:3 (−1).
  - Vízibomba: csak a teljes mélység-tartományban (1–8) dobott bombánál – a mellé ment bomba ±1-gyel a cél felé csúszik; fáradtnál a találat elcsúszik. Szűkített sávnál nincs hatás.
  - Torpedó (TDC hadihajóra 1:N): 1:(N − 1) / 1:(N + 1).
  - Radar és aktív szonár: hatótáv ±1 cella (körönként sorsolva).

## Gépész és Orvos
- Gépész: nem áll őrséget – a gépnél van (fárad) vagy pihen. A motor-javítás siker-sávja az ő szorzójával; pihenőn × offEngRest (0,5).
- Orvos: a Legénység javításának siker-sávja az ő szorzójával (mindig a fedélzeten).

## Fáradás
- Taktikai kör: szolgálatban −2%, pihenőn +1%, mindkettő 50% eséllyel (offRndP) – nem mindenki egyformán. W3 ×1,5, W4 ×2 (pihenés ×0,5). A Legénység modul sérülése gyorsítja (×(1 + sérülés aránya)).
- OP-nap: a híd-szolgálat 3 / nW arányban fáraszt (2 őrségnél másfélszer annyi), a Gépész a gépnél is; a pihenő +15%, kikötőben ×3.

## Megjelenítés
- Hajókártya „🎓 Tisztikar” lap: fejléc (riadó, őrség-rendszer, most szolgálatban lévő őrség, Gépész), Híd-táblázat szorzókkal, Modulok (felelős, mód, szorzó), Tisztek (beosztás, frissesség, képzési terv).
- Irányítás lapon tisztikar-sáv: őrség, riadó, Kormány / Radar / Szonár / löveg / vízibomba / gép szorzója (⚠ üres, 🔔 riadó, ⏱ készültség, 💤 pihen).
- A Flotta lapon a hajó-részletben is.

## Nyitott
- Elvek (doktrínák) a többi saját hajónak (4. lépés).
- A passzív hallgatózás (propeller zaj) és a HF/DF még nem függ a tisztikartól.
- Hosszabb valódi játékteszt: a fáradás tempója, a 2 / 3 őrség terhelése, a fegyver-eltolás erőssége.
