# Epres méhlegelő növényrajzai

2026-12-04. Natív Chromiumban, a rendes játék rajzolójával, elkülönített `SaveStore.beginTest()` védelemmel ellenőrizve. A játékos mentését nem módosítottuk. Három ágyás teljes `validSnapshot` ellenőrzésen átment tesztadatait használtuk.

- [Fiatal, érett és magérlelő állapotok](strawberry-bee-pasture-growth-stages.png)
- [Érett eperszemek és kinyílt körömvirág/borágó](strawberry-bee-pasture-ripe.png)
- [Fehér epervirágok](strawberry-bee-pasture-blossoms.png)
- [Magérlelő megjelenés](strawberry-bee-pasture-seed-heads.png)

Ellenőrizve a levélerek, a termés kocsánycsatlakozásai és csészelevelei, a körömvirág réteges szirmai, a borágó csillagvirágai és az egyes állapotok saját virág-/termésképletei. Nincs kettőzött általános virágrajz.

`npm test -- --maxWorkers=2`: 116 fájl, 767 sikeres teszt. `npm run build`: sikeres, a meglévő csomagméret-figyelmeztetéssel. Csak megjelenés változott, a játékszabályok és a mentésformátum változatlanok.
