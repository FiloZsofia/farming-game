# Málna és szeder magasítása

2026-12-04. Natív Chromiumban, a rendes játék rajzolójával, elkülönített `SaveStore.beginTest()` védelemmel ellenőrizve. A játékos mentését nem módosítottuk. Három bogyós ágyás és egy érett uborkás teljes `validSnapshot` ellenőrzésen átment tesztadatait használtuk.

- [Bogyósok és uborkák azonos nagyítással, egymás mellett](berry-and-cucumber-height-comparison.png)
- [Magasított, érett bogyósok](berry-refuge-taller-ripe.png)
- [Fiatal, érett és szüret utáni állapot](berry-refuge-taller-growth-stages.png)
- [Virágzó állapot](berry-refuge-taller-flowers.png)
- [Szüret utáni vesszők](berry-refuge-taller-after-harvest.png)

A vesszők és a levél-/terméscsatlakozások függőleges távolsága 1,35-szörös; a legmagasabb vessző közel 63 egység, az uborka felső lombja közel 64. Az egyes levelek, virágok, bogyók és a növények szélessége nem lett nagyobb. Az érett képen a levélcsoportok között nagyobb függőleges tér látható; a terméskocsányok csatlakoznak. A menta és a meglévő támrendszer nem változott.

`npm test -- --maxWorkers=2`: 117 fájl, 769 sikeres teszt. `npm run build`: sikeres, a meglévő csomagméret-figyelmeztetéssel. Csak megjelenés változott, új képkockánkénti rajzolás nélkül; a játékszabályok és mentésformátum változatlanok.
