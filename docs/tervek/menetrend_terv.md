# Konvoj-menetrend – terv

*2026-12-17. Állapot: ✅ beépítve – v1.14.931 (ECO.npcSched, alapból 0; a futó kampányban is bekapcsolható). Döntések: a táblázat így jó; az SC új útvonal (Halifax → Liverpool); a konvojok sebessége egyelőre egyforma (a pixeles léptékig); a méret és a kíséret marad kocka; az NPC-kód N jele elmarad (HX66); a saját konvoj egyedi ★ jelet kap (★HX66).*

## Cél
Az NPC-konvojok ne véletlenszerűen induljanak (ma: naponta npcSpawnP % eséllyel, legfeljebb npcMax egyszerre), hanem **történelmi menetrend** szerint: útvonalanként kezdő dátum, évenként változó gyakoriság, sebesség, történelmi sorszám.

Később erre épül: a tengernagyi jogkörök (melyik konvojhoz mennyi kíséret), az izlandi váltás, a pixeles OP mozgás sebességei és a német oldal B-Dienst-felderítése.

## Menetrend-táblázat (a játék útvonalaival)
A gyakoriság a **történelmi** érték; a játékban a „ritkítás” szorzó (alap 50%) ezt nyújtja meg, hogy a konvojok száma kezelhető maradjon.

| Kód | Útvonal a játékban | Kezdet | Gyakoriság (történelmi, nap) | Sebesség | Vég / megjegyzés |
|---|---|---|---|---|---|
| **HX** | Halifax → Liverpool | 1939-09-16 (HX 1) | 1939–41: ~5–6 · 1942 jan–júl: 6–7 · 1942 okt – 1943 márc: 8–10 · 1943 ápr: 5 · 1943 máj – 1944: 6–8 · 1944 okt-tól: 5 | gyors, 9 csomó | a háború végéig (377 konvoj). 1942 szept-től valójában New Yorkból |
| **SC** *(új)* | Halifax → Liverpool (lassú) | 1940-08-15 (SC 1) | ~8–10 · 1943 ápr: 8 · 1943 jún: 11 · 1943 aug: 13 · 1943 dec-től: 15 | lassú, 7 csomó | valójában Sydney (N.S.)-ből, majd New Yorkból indult – a játékban Halifax |
| **ON** | Liverpool → Halifax | 1939-09-07 (OB 1) | OB-korszak (1941 júl-ig): a valóságban ~2 naponta, de ~4 nap kíséret után szétoszlott – a játékban ~5–6 · 1941 júl-tól (ON): a HX-szel azonos ütem | gyors | 1941-07-től ON; a lassú ONS 1943 márciusától – a játékban az ON lassú változataként |
| **OG** | Liverpool → Gibraltár | 1939-10-02 (OG 1) | ~15 | lassú | 1943-10-ig (95 konvoj), utána OS/KMS – a játékban folytatható |
| **HG** | Gibraltár → Liverpool | 1939-09-26 (HG 1) | ~10–12 | lassú | 1942 őszéig (ellenőrizendő), utána MKS – a játékban folytatható |
| **PQ** | Reykjavík → Murmanszk | 1941-08-21 („Dervish”), PQ 1: 1941-09-29 | ~14–20, rendszertelen | – | PQ 18 (1942-09) után szünet; JW-sorozat 1942-12-től (Loch Ewe) – nyáron szünet |
| **QP** | Murmanszk → Reykjavík | 1941-09-28 (QP 1) | a PQ-val párban | – | QP 15 (1942-11) után RA-sorozat |
| LR / RL, LM / ML, LS / SL | parti / összekötő útvonalak | – | marad a mostani véletlen indulás | – | nem történelmi sorozatok |

Források (kerekített adatok): Arnold Hague konvoj-adatbázis (convoyweb.org.uk), U.S. Navy „Convoy and Routing” – Appendix M (indulási időközök 1941–45), Wikipedia: HX, ON/ONS, Gibraltar (OG/HG) convoys.

## Becsült létszám
A történelmi ütemmel egyszerre kb. 8–10 NPC-konvoj lenne úton (ma legfeljebb 4). 50%-os ritkítással kb. 4–5 – közel a mostanihoz.

## Működés a játékban
- **Indulás:** útvonalanként a következő indulás napja = előző + időköz × (100 / ritkítás %), ±1 nap véletlen (időjárás, gyülekezés). Ha az indulási kikötőben nincs elég kész kísérő, a konvoj vár (mint most az epWait).
- **Sorszám a történelem szerint:** a futó kampányban bekapcsolva a sorszám a dátumból becsülve folytatódik (pl. 1940 augusztusában HX ~65). Az úton lévő konvojok a régi kódjukat megtartják.
- **Méret és kíséret:** maradhat a kocka (npcMLo–npcMHi, npcELo–npcEHi), vagy később évenkénti történelmi átlag.
- **Kikötő:** pontos „következő indulás” kiírás (pl. „HX 84 – 3 nap múlva”).
- **Saját konvoj (v1.14.932, cvSched, cvSchedPick):** nincs sorsolás – a kész (vagy bérbe adott) hajóid kikötőjéből a menetrend szerint induló legközelebbi konvoj a tiéd, a menetrend napján indul (a cvLead és a napi cvP ilyenkor nem számít), így előre tudod, hová mész (Murmanszkba kabát kell, Gibraltárba nem). Az NPC-menetrend ezt az indulást kihagyja. Tengernagyig a Konvoj kártyán („📅 Menetrend innen”) másik indulást is választhatsz ugyanabból a kikötőből – tengernagyként a WAC bízza rád az útvonalat (rkAdmRoute, különben a legközelebbi). A futó kampányban a még ki nem futott, sorsolt saját konvoj menetrendire cserélődik. v1.14.933: a menetrend nélküli utak (Methil, Southend, Reykjavík – LM/ML, LS/SL, LR/RL) is a listán vannak ⚓ jellel, egy sorsolt, de onnantól fix indulási nappal (cvLead, alap 3–7); Liverpoolból a konvoj-család súlya (cvMix) dönti el, melyik kerülhet a listára. Az automatikus választás a menetrendi utat részesíti előnyben; parti utat Liverpoolból a Konvoj kártyán választhatsz (Methilből, Southendből az a természetes út).
- **Későbbi hangolás:** a választás egyhangú / túl könnyű-e; a sarkvidéki nyári szünet egy oda-vissza PQ után.
- **Kapcsolók:** npcSched (0/1, alapból 0), npcSchedP (ritkítás %, alap 50), a menetrend-táblázat szerkeszthető szövegként.

## Nyitott kérdések
- A dátumok és időközök ellenőrzése (főleg a HG vége, a PQ/JW szünetek, az OB-korszak játékbeli üteme).
- Az SC új útvonal legyen-e (Halifax → Liverpool, lassú), vagy a HX lassú fele.
- A méret / kíséret: kocka vagy évenkénti átlag.
