# Taktikai csata

## A nap és a körök
- Egy taktikai csata egy OP-nap. Legfeljebb **{C:maxT} kör**; a pontos szám attól függ, mennyi idő alatt halad át a konvoj a táblán. Egy kör = 24 óra / a csata köreinek száma (35 körnél kb. 41 perc).
- A csata **{C:todStartH} órakor indul**, és legkésőbb másnap ugyanekkor ér véget [[todStart]]. Reggel és délelőtt a közeledés, a követés és a repülők ideje; este és éjjel a falka támad; a hajnal menti meg a konvojt.
- Az óra a tábla fölött látszik (☀ nappal, 🌅 szürkület, 🌙 éjszaka); éjfél után „(+1)” jelzi, hogy a csata már a következő napon jár.
- **A csata vége:** a konvoj átért a táblán, vagy te zárod le („Csata vége → OP”), vagy egy csak repülős esemény után nincs több repülő a pályán.

## Napszak
- A nap állását a dátum és a csata **szélessége** adja: a csata OP-cellájának sora (pl. T12 → 53,5°) [[todLatCell]]. Murmanszknál télen sarki éjszaka, nyáron éjféli nap.
- **Sakktáblán** a napszak a látványra (ég, éjszaka, hó, sarki fény) és a **belépő kockákra** hat. **Szabad mozgásban** a látótávot is csökkenti: éjjel −{C:todNightP}%, szürkületben −{C:todTwP}% [[todVis]].

## Ki lép be és mikor
Az esemény csak **lehetőség**: minden ellenség körönként dob, és akkor lép be, ha a legnagyobb számot dobja (d25-en a 25-öt). A kedvező napszakban nagyobb az esély, de semmi sem biztos.

| Ki | Nappal | Este és éjjel | Megjegyzés |
|---|---|---|---|
| U-boat | d{C:uDie} | d{C:uDieNightD} | [[uDieTod]] |
| A konvojt felderítő U-boat | d{C:uDieRecon} | d{C:uDieRecon} | aki maga találta meg a konvojt [[uDieRecon]] |
| Kilépett U-boat | – | – | feladta: ebben a csatában nem jön vissza [[uNoReturn]] (kikapcsolva: + {C:uDieRePlus} a kockán [[uDieRePlus]]) |
| Repülő | d{C:airDie} | nem jön | {C:airLo}–{C:airHi} gép; besötétedéskor hazafelé fordulnak: a pálya széle felé repülnek, már nem támadnak, de még lelőhetők [[airNightOut]] |
| Felszíni hadihajó | d{C:zDie} | d{C:zDie} | a napszak nem számít [[zDie]] |

A felszíni hadihajó minden körben kilépő dobást is tesz [[zLeave]]; a sérülés, egy brit cirkáló megjelenése és egy elsüllyedt társ növeli a kilépés esélyét (félelem).

## Honnan jön az U-boat (az OP-térképen)
- **Felderítés:** a konvoj cellájában járőröző U-boat {E:uConvDet}% eséllyel találja meg a konvojt, időjárás szerint módosítva; nagy konvojnál (30+ teherhajó) +{E:uBigConv} [[uConvDet]].
- **Kapcsolat tartása:** ha előző nap is kapcsolatban volt ugyanazzal a konvojjal: {E:uKeep}%, mínusz 5 minden kísérő után 4 fölött [[uKeep]].
- **Rádió és farkasfalka:** a felderítő rádiózhat; a környező, járőröző U-boatok odamennek. Egy csatában legfeljebb {E:uPackMax} U-boat [[uPackMax]]. 1942-től a rádiózást HF/DF bemérheti ({E:uHfdf}%) [[uHfdf]].
- **Úton lévő U-boat:** a kifelé / hazafelé tartó is észreveheti a konvojt (a hazafelé tartó a rendes esély {E:uTransHome}%-ával), de **nem támad** – csak jelent, és a járőrözőket hívja oda [[uTransRep]].

## Kapcsolattartás (követés másnap)
- Az az U-boat, amelyik a csata **utolsó körében a felszínen van, és a pályán maradt**, másnap követi a konvojt [[uShadow]]. Aki a szélén kilépett, feladta; aki víz alatt van, elvesztette a kapcsolatot; aki hazaindul (6/6-os sérülés vagy legfeljebb 2 torpedó), nem követ.
- Másnap **biztosan érintkezik** (nincs felderítési dobás), a felderítő kockájával lép be, és **a konvoj hátulja kivételével bárhol**.
- A hivatalos őrhelyétől legfeljebb **{E:uShPost} OP-cellára** távolodhat [[uShPost]]; ha a konvoj messzebb megy, a követés véget ér.
- A követő rádiózik: a környező U-boatok csatlakozhatnak (farkasfalka), ugyanezzel az őrhely-korláttal.
- Az AI-U-boat **a felszín felé törekszik**, ha {C:uShSafe} cellán belül nem ismer kísérőt [[uShSurf]] – a kísérők dolga, hogy a csata végén is lenyomják a víz alá.
- A német oldalon a követésről a BdU-papíron te döntesz.

## Napszak és ellenség – összefoglalva
- Reggel a repülők jönnek (d{C:airDie}), az U-boatok nehezebben (d{C:uDie}).
- Sötétedéskor a repülők hazamennek, az U-boatok könnyebben lépnek be (d{C:uDieNightD}).
- A felszíni hadihajók napszaktól függetlenül d{C:zDie}-vel érkeznek.

## Csata-jelentés
- A csata végén a jelentés **elbeszélő** formában készül [[repStory]]: a csata menete bekezdésekre bontva, napszakkal és órával („Este 19:40-kor …”). Minden eseményhez több mondatváltozat tartozik, így két csata leírása ritkán egyezik. A végén rövid mérleg: veszteség, elsüllyesztett U-boat, bombák, medálok.
- Új bekezdés {C:repStoryGap} kör csend után, vagy ha a bekezdés már {C:repStoryMax} eseményt tartalmaz [[repStoryGap]].
- A **Rádiónapló** sorai is bekerülnek [[repRadio]]: melyik kísérő milyen érzékelővel talált kontaktot, mikor kezdte és miért hagyta abba az üldözést (elvesztette a kontaktot / túl messze ment), a Commodore parancsai és a kísérők sérülései.
- Az elején a **kíséret bemutatása** (szám – név – osztály) [[repIntro]], utána a szöveg a számukkal hivatkozik rájuk. Az elemzési naplóból kiolvassa az U-boatok **mélységét** (mélybe menekült / felszínre jött), a kísérők **célváltását** (egyik U-boatról a másikra), a **hajsza óráit** (meddig volt folyamatos bombázás alatt), a kísérők **lemaradását** (a távolságuk a Commodore-tól körönként naplózva: legalább {C:repFarN} körön át {C:repFarD} cellánál messzebb) és a **védtelen konvoj** időszakait (a kíséret fele vagy több messze – a közben ért torpedókkal) [[repFarN]], a mérlegben a **maradék vízibombát**.
- **Összecsapások** [[repEng]]: kísérőnként és U-boatonként egy összefoglaló – mennyi ideig kereste (az AI célja vagy a rádió kontaktja), mennyi ideig támadta, hány vízibombát dobott, hány talált, és hogy állt utána az U-boat (ép / sérült / súlyosan sérült, de küzd). Az ugyanazt az U-boatot egy időben támadó kísérők közös mondatot kapnak, a célváltás a bombákból is kiderül – kézzel irányított kísérőnél is.
- **Harci riadó** [[repAlarm]]: mikor rendelték el és mikor fújták le a riadót a saját hajóidon, és ki – te (kapitány), az ügyeletes tiszt vagy az első tiszt (automata elv). Tisztikar kell hozzá.
- **Narrátor** [[repNovel]]: amit a brit oldal nem láthat, azt a narrátor mondja el – hol lépett be az U-boat a konvojhoz képest (tmf-ben, {C:repNmCell} tmf / cella), a parancsnoka, a torpedói és a mélysége, a BdU-jelentés és a falka, a javításai odalent; a bombák alóli kifordulás és az elvesztett kontakt. A rádió kontakt-jelentése iránnyal és távolsággal [[rLogBear]].
- A jelentés a Flotta lapon újra megnyitható és másolható. Kikapcsolva a régi, tárgyilagos jelentés jön.
- A Rádiónapló fejlécében a **📋** gomb a csata teljes rádiónaplóját másolja a vágólapra.
