# Sérülés, javítás, medál, TP

## Modulok és sérülés
- Minden hajó modulokból áll (motor, kormány, löveg, szonár, radar, vízibomba, legénység …). A sérülés modulonként 0-tól a modul maximumáig (pl. 6/6) nő.
- **Körönkénti állapot** [[stNew]]: a sérült modul minden körben dob 1 … élettartam (6); ha a dobás ≤ a sérülés, aznap kiesik. A kiesés esélye tehát sérülés / 6: 1/6 → 17%, 3/6 → 50%, 5/6 → 83%. (A régi számítás, stNew = 0: 0 … sérülés, csak 0-nál működik – 1/6 → 50%.) A teljesen sérült (6/6) modul kiesett.
- A teherhajó sérülése rakomány-pontban számít; ha elfogy, elsüllyed. A megállt teherhajó a csata után lemaradhat: a stragDie dobás dönti el a sorsát.

## Javítás a tengeren
- **Napi javítópontok** [[dcOn]]: hajónként naponta d{E:dcDie} + medál + TP/10 − a legénység sérülése. Egy pont = egy nem 6/6-os modul −1.
- A saját hajóid pontjait az OP lapon te osztod szét (a Konvoj / TF kártya 🔧 sorában); a maradékot napváltáskor a gép.
- A 6/6-os sérülés a tengeren nem javul – kikötő vagy javítóhajó kell.

## Kikötő és felújítás
- A kikötőben a sérült modulok javulnak; az **OP javító kártya** naponta {E:rcN} javító dobást ad [[rcOn]].
- **Felújítás** (a kopás visszaállítása): napi {E:svcP}% esély, + {E:svcMedP}% medálonként, + {E:svcTpP}% TP-nként [[svcP]]. A felújítás nem biztos; a felső határ minden felújítással csökken.
- **NPC-kopás egy szabállyal** [[npcAge]]: az NPC-kísérő állapota (%) úgy romlik, mint a saját hajóé – a tengeren naponta a cella időjárása szerint ({E:ageW3}% esély W3-ban, {E:ageW4}% W4-ben), csatában FULL sebességnél körönként {E:ageP}% eséllyel; {E:ageThr}% alatt a modulok is kopnak. Nincs utankénti kopás és nincs kötelező rövid karbantartás. Ha az állapot ≤ {E:epOvh}%: nagyjavítás ({E:epOvhDays} nap), az állapot a felső határig áll vissza, a felső határ −{E:ageCapDrop} pont (a saját hajónál is).
- **NPC-kísérő felújítása:** automatikusan, ha a kopás felső határa {E:epOvh}% alá esik ({E:epOvhDays} nap, +{E:epOvhGain}%). **Kézi küldés** [[ovhMan]]: a Kísérőlistában a kész NPC-kísérőket kijelölve te is felújításra küldheted – ingyenes, ugyanannyi nap, a végén az időszak legjobb felszerelése (pl. Hedgehog); javító kikötő nélkül a hajó előbb a legközelebbi javító kikötőbe hajózik.
- **NPC-átépítés** [[ovhRf]]: az átépíthető NPC-rombolóknál (T, H, V&W) a felújításhoz két választó: *Lövegek* – mind 2×4″ / 2×4″ és a G5 helyén vízibomba / eredeti; *Torpedóvetők* – mindkettő vízibomba / egy vízibomba + egy üzemanyag / mindkettő üzemanyag / eredeti. Alatta az eredmény (új név, Hedgehog, vízibomba, üzemanyag, torpedó). A már átépített hely nem változik; a Hedgehog (1941-től) a G1 helyére kerül – a 4×5″ rombolóból így 6×4″ + Hedgehog lesz. A felújítás végén lép életbe, ingyenes.
- **Tengernagyként ingyen** [[admFree]]: a tengernagyi rangokon a saját hajók fejlesztése, felszerelése és átépítése nem kerül EGp-be, csak időbe.

## Medál
- Medált a csatában elért eredmény ad: elsüllyesztés, súlyos találat (pl. kormány / dízel 6/6), a hazaúton elveszett U-boat [[medLost]].
- A medál a mozgásnál plusz irányt / kockát ad, és javítja a javítást és a felújítást.
- A Rang-kampányban a medál a **kapitányé** (veled jön új hajóra); tengernagyként a **hajóé**.
- Az U-boat medálja a süllyesztett tonnából: {C:medalT} tonnánként egy.

## Tapasztalat (TP)
- A TP hajónként gyűlik a tengeren és a csatában [[tpOn]]; legfeljebb {E:tpMax}. Minden TP +1% esély (felújítás, támogatás belépése, pótlás). A csatában a „második esély” (medál + TP) alapból **ki** van kapcsolva – túl erős volt [[tpHit]].
- **TP-újradobás** [[tpReroll]]: a fegyver (vízibomba, löveg, légvédelem, torpedó – az U-boaté is) elhibázott találata TP-nként {E:tpRrPct}% eséllyel **újradobható** (20 TP = 10%), ugyanazzal a tiszta kockával (módosító nélkül, pl. 1/8). Automatikus, amíg van TP; minden újradobás – sikertől függetlenül – 1 TP-be kerül [[tpRrEvery]]. Ha a TP elfogy, marad az egyszeri eredeti esély. A medál a mozgásnál és a javításnál ad előnyt.
- A megmentett legénység viszi a TP-t; mentésenként +{E:tpResc} a mentő hajónak [[tpResc]].
- Egységes szabály [[xpUni]]: a legénység sérülése {E:xpCrewP}%-onként csökkenti a medál + TP hatását.

## Legénység-mentés
- Az elsüllyedt hajó legénységét a csatában vagy utána lehet kimenteni: a csata végén kísérőnként esély, a kikötő közelsége számít [[rescEnd]].
- A roncsnál az esély napról napra fogy (rossz időben és télen gyorsabban) [[rescSurv]].
- A WAC engedélyt ad a mentésre, ha legalább {E:rescMinEsc} kísérő a konvojnál marad [[rescMinEsc]].
