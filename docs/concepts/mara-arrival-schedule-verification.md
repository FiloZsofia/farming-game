# Mara 2:00-s érkezésének ellenőrzése

2026-12-01. Natív Chromium/CDP, rendes játék, `SaveStore.beginTest()` védelemmel. A játékos farmja nem módosult.

A 2:00-s beállástól visszafelé számolt indulás figyelembe veszi a séta tényleges kezdőpontját, a beszállást, a falusi beállóból kihajtást és a farmhoz vezető utat. A reggeli útszakasz a játék óráját követi, kis lépésekre bontott gyalogos-/autóütközés-ellenőrzéssel. A rakodási zárolás csak a megérkezéskor kezdődik.

A böngészőben a tényleges FarmMarketController `update` útvonalát végigléptettük:

| Eset | Indulás / helyreállítás | Beállás |
| --- | --- | --- |
| 100 ms képkockaidő | 1:40,6 | 2:00,3 |
| 250 ms képkockaidő | 1:39,75 | 2:00,25 |
| Út közbeni betöltés, 1:50-től | a már megkezdett útszakasz | 2:00,1 |

Mindegyik érkezésnél **2:00** a játék órájának kijelzése. A kis képkocka-kerekítés az animációs szakaszok határán adódik; nem új, 19 másodperces út indul 2:00-kor.

1:55-kor a Terményátadó valódi felületén még engedélyezett volt a termény betétele. Két alma került be, a megérkezéskor mentett rakomány mindkettőt tartalmazta. Induláskor a `pendingDay` még üres volt; megérkezéskor rögzült. Folyamatban lévő rakodás helyreállításakor a vezérlő az autó melletti `exit` fázisból folytatta, a teljes út újrajátszása nélkül.

Kép: `mara-arrives-at-two.png`.

`npm test -- --maxWorkers=2`: **731 sikeres teszt, 111 fájl**. `npm run build`: sikeres, a meglévő Vite-csomagméret-figyelmeztetéssel. A menetrend mindkét bokortól történő indulását, az út közbeni/utáni helyreállítást és az érkezés előtti bepakolást külön regressziós próbák fedik le.
