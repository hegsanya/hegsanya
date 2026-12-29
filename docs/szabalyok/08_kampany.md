# Kampányok és rang

## Szintek
| Szint | Név | Mit csinálsz |
|---|---|---|
| 1 | Hajó parancsnok | egy hajó, szabad mozgás, tisztikar, parancsok a kíséret parancsnokától |
| 2 | Kíséret parancsnok | a kíséretcsoport vezetése, a WAC parancsai szerint – a fő játék |
| 3 | Útvonal parancsnok | NPC-konvojok, megfigyelés, a kíséretek irányítása |

A Rang-kampány egy réteg a szintek fölött: nem az irányítást, hanem a fejlődést szabja meg [[rankOn]].

## Rang-kampány
- Egy hajóval indulsz (korvetthadnagy). A rang mondja meg, hány hajót irányíthatsz és milyen erősig gyűjtesz rangpontot (zöld = rangpontot ér, piros = csak gyakorlás).
- **Ponthatár:** az első előléptetéshez {E:rkNeed} pont, utána rangonként +{E:rkStep} [[rkNeed]] [[rkStep]].

### Rangpontok
| Mit | Pont |
|---|---|
| Elsüllyesztett U-boat vagy felszíni hadihajó | {E:rkSinkFix} [[rkSinkFix]] |
| A hazaúton elveszett U-boat (a te kormány / dízel 6/6 találatod után) | az elsüllyesztés {E:rkLostP}%-a [[rkLostP]] |
| Lelőtt repülő | {E:rkAir} [[rkAir]] |
| Tengeri nap (ha legalább egy saját hajód kint van) | {E:rkDay} / nap [[rkDay]] |
| Elhárított U-boat (megtámadtad, utána nem talált teherhajót) | {E:rkRepel} [[rkRepel]] |
| A saját konvojod célba ért teherhajója | {E:rkArrive} / hajó [[rkArrive]] |

### Előléptetés
- A pontokkal az előléptetés azonnal jár (egyszerre egy rang). Az **új hajót** csak {E:rkMinSea} tengeri nap szolgálat után kapod meg [[rkMinSea]]; a WAC néhány típust ajánl, vagy kérvényezhetsz.
- A Flotta lapon a „📋 Rangok” lista mutatja a rangokat; alján az „↩ Utolsó előléptetés visszavonása” gomb.

### Veszteség és befagyasztás
- **Kapitányi rangokban** (a Kommodorig) csak az irányításod alatti kísérőkért felelsz: ha egy rangon belüli NPC-hajó elsüllyed az irányításod alatt, a rangpontod feleződik [[rkLossHalf]], és az előléptetés {E:rkFreeze} napra befagy (legfeljebb {E:rkFreezeMax}) [[rkFreeze]].
- **Tengernagyi rangokban** a felelősségi körödben minden elvesztett teherhajó {E:rkAdmFrz} nap befagyasztás (legfeljebb {E:rkAdmFrzMax}; az újabb veszteség ezen tartja), és a befagyasztás alatt **rangpont sem gyűlik** [[rkAdmFrz]].

### Tengernagyi rangok
| Rang | Felelősség |
|---|---|
| Ellentengernagy (Rear-Admiral) | a saját konvojaid + egy kijelölt útvonal NPC-konvojai (alap {E:rkAdmRoute}) [[rkRoute1]] |
| Altengernagy (Vice-Admiral) | **két útvonal egyszerre** – az Útvonal lapon a második is választható [[rkTwoRoutes]] |
| Tengernagy (Admiral) | minden konvoj, minden útvonal [[rkAllRoutes]] |

Tengernagyként **nincs saját konvoj** (nincs konvoj-négyzet és cél-X az OP lapon): az útvonalad minden konvoja a tiéd, a kíséreteket az Útvonal lapon osztod be [[rkAdmNoCv]]. Az előléptetéskor már kifutott saját konvoj még célba ér.

A csatát továbbra is vezényelheted: a medál a hajóé, a tiéd a rangpont, és medálonként −1 nap – a keret új hajói korábban állnak szolgálatba.

## Flotta
- **Bérbeadás:** a kikötőben álló hajód NPC-konvojba megy, a tiéd marad, a célban visszakapod [[lendOn]]. A sokáig tétlen hajót a WAC kölcsönkéri [[idleOn]].
- **Kiutalás:** az elveszett hajó helyére a WAC egy kikötőben álló NPC-kísérőt vagy új hajót ad.
