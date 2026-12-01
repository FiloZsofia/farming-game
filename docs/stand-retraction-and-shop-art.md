# Terményátadó és szereplőrajzok — 2026-12-01

## Foglalt bővítési terület

A bővítés már korábban is ellenőrizte az ágyást, fatörzset, tárolót, gépet és állatok otthonát. Most az ágyásjelölő oszlopa, öntöző, madárodú és saját ösvény is szerepel az ellenőrzésben. A saját ösvénynél a ténylegesen elforgatott alakot vizsgáljuk. A gyümölcsfa talajon álló törzse számít; a lombkorona és a gaz nem akadály.

Foglalt területnél az elkészítőgomb inaktív, a kártya megnevezi az akadályt. Nincs fizetés és nincs automatikus törlés vagy áthelyezés. Fánál és ágyásnál a szöveg a foglalt helyet jelzi, és nem ígér a jelenlegi kezelésben nem biztosított áthelyezési műveletet. A bővítési irányok külön ellenőrzést kapnak.

## Feltöltés és visszavonás

A mentett rekeszazonosítók és a világban elfoglalt helyük változatlan. Az új feltöltés viszont a képernyőn látható sorrendet követi: felülről lefelé, balról jobbra. A már bent lévő áruk betöltéskor, illetve bővítéskor is ebbe a sorrendbe rendeződnek; darabszámuk és fajtájuk megmarad. A kisebb átadó tartalma visszavonás után is rendezett.

Mara közös bővítéskártyáin az elkészült sorhoz és oszlophoz külön **Bővítés visszavonása** gomb tartozik. Irányonként 260 gold és 14 fa jár vissza; utána ugyanaz a fejlesztés újra elkészíttethető, újabb fizetéssel. A visszavonás újra megnyomva nem ad további visszatérítést.

A levett rekeszek áruja az azonos terményhez vagy szabad megmaradó rekeszbe kerül. Ha a kisebb átadóba nem fér vissza minden áru, a visszavonás előbb helyfelszabadítást kér. Rakodás alatt és a visszajáró fához elégtelen készlethely esetén is világos oka van az inaktív gombnak. Sikertelen műveletnél minden állapot és erőforrás változatlan marad.

## Látvány és ellenőrzés

A Gazdaudvar tyúkdísze rétegezett faragott plakettet, láncszemes függesztést, tollas szárnyat és farkat, külön tarajt, csőrt, szemet és lábakat kapott. Mara szabad kezei séta közben leengedve maradnak, finom ellentétes függőleges mozdulattal; a kesztyűszerű kézfoltok helyén bőrszínű tenyér és hüvelykujj van. A cipelés és metszés saját mozdulata megmarad.

Natív Chromium, elkülönített, `SaveStore.beginTest()` védelemmel létrehozott állapot:

- 16 rekesz feltöltése ténylegesen a bal felső kártyán kezdődött; a meglévő öt halom az első sorba és a következő sor elejére került.
- Felső sor visszavonása: 16 → 12 rekesz, 1480 → 1740 gold, 72 → 86 fa. Ugyanott az Elkészíttetem gomb ismét megjelent.
- Ugyanennek újravásárlása: 12 → 16 rekesz, 1740 → 1480 gold, 86 → 72 fa.
- A felszabadult északi sávba helyezett fatörzs letiltotta az újraépítést, és megjelent az indoklás.
- 390 px szélességen a visszavonógomb és az ablak is elfért.
- A dísz és Mara tényleges világban használt rajzáról közeli képek készültek.

Teljes ellenőrzés: **718 teszt / 109 fájl sikeres**, production build sikeres. A tesztek az oda-vissza vásárlást, áru- és erőforrásmegőrzést, mentés/visszatöltést, tiltott műveletek változatlanságát, régi tartalom rendezését és mind a négy rekeszrács feltöltési sorrendjét ellenőrzik.

Képek: `stand-top-left-filled-order.png`, `mara-stand-retraction-buttons.png`, `mara-stand-retracted-and-rebuildable.png`, `mara-stand-extension-blocked-by-trunk.png`, `mara-stand-retraction-mobile.png`, `gazdaudvar-carved-hen-relief-detail.png`, `mara-natural-walking-hands.png` a `docs/concepts` alatt.
