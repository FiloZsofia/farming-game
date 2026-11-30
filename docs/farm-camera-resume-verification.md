# Bővített farm kamerája és célleírás – kezdeti ellenőrzés (2026-11-30)

A későbbi, tényleges kamerahatárt és követést vizsgáló javítás teljes betöltés utáni sétával végzett ellenőrzése: [folyamatos kamerakövetés](farm-camera-follow-verification.md).

## Előidézett hiba

A kamera az eredeti farmhoz beállított határokkal indult. A mentés betöltése megváltoztatta a telekméretet és Sam helyét, de a régió mindkét esetben `farm` maradt. A csak régióváltást figyelő frissítés így nem állította át a kamerát.

Natív Chromiumban, a rendes játék vezérlőivel, elkülönített profillal és `SaveStore.beginTest()` védelemmel: eredeti kamerahatár → keleti bővítés visszaállítása, Sam `(1510,180)` ponton. Javítás előtt az első képkocka után is 1200 volt a jobb kamerahatár és Sam láthatósága hamis. Javítás után 1680 a jobb határ, Sam látható, a helye változatlan.

## Javítás és ellenőrzés

- A kamera a bővítési irányok megváltozását is figyeli, régióváltás nélkül is újraszámolja a határait.
- A liget akadályával mentett átfedésből a téglalap keskenyebb oldala nem tilthatja az oldalirányú kilépést. A kifelé mozgás mindkét tengelyen megengedett, az akadályba belépés továbbra is tiltott.
- A cél címe „Bővítsd a farmodat”; külön leírása „A farmbővítést a tervrajzok között találod.”. A Célok ablak külön címsorban és bekezdésben, az aktív céljelző külön sorban mutatja.
- `npm test -- --maxWorkers=2`: 99 fájl, 679 sikeres teszt.
- `npm run build`: sikeres.
- A kamera keleti, nyugati és északi visszaállítása, továbbá a keleti területen az A/D/W/S mozgás natív böngészőben ellenőrizve. A karaktert nem teleportáljuk el.

[Kelet](concepts/farm-camera-restored-east.png) · [Nyugat](concepts/farm-camera-restored-west.png) · [Észak](concepts/farm-camera-restored-north.png) · [Cím és külön leírás](concepts/farm-expansion-goal-description.png)
