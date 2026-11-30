# Folyamatos kamerakövetés bővített farmon (2026-11-30)

A korábbi `cameraExpansions` gyorsítótár helyett a tényleges Phaser-kamerahatárt, a határolás engedélyezését és a követett objektumot vizsgáljuk. A `farm` régió és a megvett irányok változatlansága nem hagyhatja hibás állapotban a kamerát. Betöltés és Folytatás kifejezetten beállítja a kamerát; szabad farmjátéknál a hibás állapot helyreáll. A szándékos reggeli/átmeneti jelenetek közben nem kapcsoljuk vissza a követést.

## Ellenőrzés

- `npm test -- --maxWorkers=2`: 100 fájl, 682 sikeres teszt.
- `npm run build`: sikeres.
- Új regressziók: ténylegesen régi kamerahatár változatlan vásárlási/régióadatok mellett; leállított követés; kikapcsolt határolás; mobil- és több irányban bővített határok.
- Natív Chromium/CDP, külön `/tmp/farm-follow-live-test` profil. Csak ebben az üres, elkülönített profilban készült mesterséges tesztfarm; nincs felhasználói mentés másolása vagy módosítása. A rendes oldal teljes újratöltésével, a normál mentésbetöltés és kertinicializálás befejezését megvárva indult a próba; utána `SaveStore.beginTest()` védte a futó tesztfarmot.
- Betöltött keleti bővítés, indulás `(1050,0)` pontról. A normál játékhurok futott, valódi böngészős D billentyűeseménnyel, kézi kamerabeállítás nélkül. A másodpercenkénti mintákban `(1116,0)`, `(1202,0)`, `(1468,0)`, `(1647,0)` környékén is látható Sam; végül `(1655.0075,0)` a mozgási telekhatárnál, továbbra is látható, a kamera jobb határa 1680, követési célpontja Sam.
- Külön beavatkozásként változatlan `farm` régió és keleti tulajdon mellett a kamerahatárt 1200-ra állítottuk és leállítottuk a követést. 200 ms múlva 1680 volt a határ és ismét Sam a követett célpont. Ez a régi jelzőalapú ellenőrzésből kimaradt állapot.
- A szándékos reggeli kameraszünet megmaradt; a jelenet végét jelző állapot után a követés visszaállt. A szereplő helye és a mentés tartalma nem változik a kamerajavítástól.

[Sam a keleti bővítés külső határán](concepts/farm-camera-continuous-walk-restored.png)
