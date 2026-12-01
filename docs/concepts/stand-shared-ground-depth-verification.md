# Ponyva, fák és szereplők közös rétegzése

2026-12-01. A korábbi, kizárólag Samet az átadó mögé soroló javítás helyett a ponyva is a közös talajmélységhez tartozik. A ponyva külön rétege a törzs/talp helyével rendezett fákkal és szereplőkkel együtt működik. Alap, felső sorral, bal oszloppal és mindkettővel bővített átadó is ellenőrizve.

A rendes játékot natív Chromium/CDP-n, `SaveStore.beginTest()` védelemmel próbáltuk, a játékos mentésének módosítása nélkül.

- Hátul álló fa: törzs (−140,450), Sam (−100,450), ponyva talajhatára 469. A fa és Sam a ponyva mögött, a ponyva fölé nyúló részek láthatók. Kép: `stand-shared-depth-tree-behind-canopy.png`.
- Pixelpróba: a törzs ponyvával fedett 14×48 képpontos részlete pontosan megegyezett ugyanazzal a ponyvarészlettel, amikor a fát az elkülönített próbából kivettük. A törzs nem látszik át a vásznon.
- Elöl álló fa: törzs (−260,500), Sam (−305,500). A fa lombja az átfedésben a ponyva előtt maradt, megfelelve a felhasználó által jóként jelölt helyzetnek. Kép: `stand-shared-depth-tree-in-front-of-canopy.png`.
- Bővített átadó: felső bővítésnél a ponyva talajhatára 433-ra kerül. A mögötte álló fa és Sam ehhez képest került takarásba. Kép: `stand-shared-depth-expanded-tree-behind.png`.
- A négy méret közötti váltás után egyetlen ponyvaréteg maradt a jelenetben; a korábbiak megsemmisültek. Nincs képkockánként újraépítés.
- A rakodóoldali és autó mögötti szereplőréteg megőrzését automatizált ellenőrzés védi.

`npm test -- --maxWorkers=2`: **728 sikeres teszt, 110 fájl**. `npm run build`: sikeres, a meglévő Vite-csomagméret-figyelmeztetéssel.
