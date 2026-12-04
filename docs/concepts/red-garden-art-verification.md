# Illatos piroskert növényrajzai

2026-12-04. Natív Chromiumban, a rendes játék rajzolójával, elkülönített `SaveStore.beginTest()` védelemmel ellenőrizve. A játékos mentését nem módosítottuk. Három ágyás teljes `validSnapshot` ellenőrzésen átment tesztadatait használtuk.

- [Érett Illatos piroskert](red-garden-ripe.png)
- [Fiatal, érett és szüret utáni állapot](red-garden-growth-stages.png)
- [Sárga paradicsomvirágok, fodros bársonyvirágok és burgonyavirágok](red-garden-flowers.png)
- [Leszedett paradicsomok, magérlelő bársonyvirág](red-garden-after-harvest.png)

Ellenőrizve a levélcsoportok, erek, terméskocsányok, csészelevelek és a karó/kötözés. A fiatal, nem karózott paradicsomon nincs karó; az érett, megtámasztott töveken van. A bársonyvirág három réteg sziromlevelet, a burgonya saját halvány csillagvirágokat kap. A burgonyagumók éretten is teljesen takarásban maradnak a földben. A saját virágzatok mellett nincs kettőzött általános virágrajz.

`npm test -- --maxWorkers=2`: 117 fájl, 769 sikeres teszt. `npm run build`: sikeres, a meglévő csomagméret-figyelmeztetéssel. Csak megjelenés változott, új képkockánkénti rajzolás nélkül; a játékszabályok és a mentésformátum változatlanok.
