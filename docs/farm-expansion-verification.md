# Farmbővítés – kezdeti ellenőrzés (2026-11-30)

Az itt bemutatott kezdeti vörösfenyős/anyagkupacos elrendezést a későbbi sarokliget-változat felülírta. Aktuális ellenőrzés: [sarokliget és történeti cél](farm-corner-grove-verification.md).

Elfogadott értékek: irányonként 4000 gold, alapanyag nélkül; észak, kelet és nyugat egyszer vásárolható meg; sávonként 480 egység, három ágyásszélesség.

## Automatikus ellenőrzés

- `npm test -- --maxWorkers=2`: 98 fájl, 665 sikeres teszt.
- `npm run build`: sikeres TypeScript-ellenőrzés és Vite build.
- Új regressziók: független irányvásárlás, pontos egyszeri levonás, fedezethiány, eredeti telek megőrzése; három irány mozgása és építési határa; ágyás/jelölő/ösvény/gyümölcsfa/láda/ól mentése; régi és másik farm külön határa; hamis vagy ismételt irány elutasítása; valódi IndexedDB-mentés visszatöltése elkülönített memóriatárolóban.
- Az új gaz, fa és kő csak a megvett részen érhető el. Az összegyűjtött anyag nem jelenik vissza betöltéskor. Karámon belül állhat vörösfenyő, csak a törzsön áthaladó kerítésvonal tiltott.

## Böngésző

Natív headless Chromium/CDP, elkülönített profillal és `SaveStore.beginTest()` védelemmel; a rendes játék vezérlői, külön játékmód nélkül.

- A Tervrajzok valódi gombjaival 15000 → 11000 → 7000 → 3000 gold, rendre észak, kelet, nyugat. Mindhárom állapot érvényes mentés.
- Az eredeti farm tárgyai megmaradnak. A korábbi nyugati erdősáv nem fedheti az új földet; az erdő rajzának maszkja farmváltáskor is a vásárolt határt követi.
- Mindhárom új részen az Öregfák ligetéből kiemelt közös fertőzöttfészek-rajz, három közösen rajzolt vörösfenyő, gazok és anyagkupacok látszanak. A fészek megközelíthető és vizsgálható, új történeti feladat nélkül.
- A rendes Ágyáskezelővel ágyás kijelölése és jelölő lerakása az északi új földön: ágyás `{x:600,y:-710,w:160,h:88}`, jelölő `{x:680,y:-742}`. A mentés érvényes, JSON-ból visszatölthető.
- 390×844-es nézet: a kártya és mindhárom gomb látszik, nincs vízszintes túllógás; megvásárlás után az adott irány gombja inaktív.
- A térkép az új külső határt és a közös helyadatok szerinti fákat/fészkeket mutatja.

## Képek

- [Tervrajzok](concepts/farm-expansion-blueprint.png)
- [Teljes bővített farm](concepts/farm-expansion-overview.png)
- [Észak](concepts/farm-expansion-north.png), [kelet](concepts/farm-expansion-east.png), [nyugat](concepts/farm-expansion-west.png)
- [Ágyás és jelölő az új földön](concepts/farm-expansion-bed-and-marker.png)
- [Térkép](concepts/farm-expansion-map.png)
- [Mobilnézet](concepts/farm-expansion-mobile.png)

A build és a helyi böngészős ellenőrzés nem bizonyítja a GitHub Pages élesítésének sikerét.
