# Gyümölcsformák és olvashatóbb citromfű

2026-12-04. Natív Chromiumban, elkülönített `SaveStore.beginTest()` védelemmel ellenőrizve. A játékos farmját és mentését nem módosítottuk. A használt ágyás- és gyümölcsfa-fixture teljes `validSnapshot` ellenőrzésen átment.

- [Cseresznye, alma, szilva, körte a fán](orchard-distinct-ripe-fruits.png): a feliratok csak az elkülönített ellenőrzés képmagyarázatai, nem új játékbeli címkék. A cseresznye kisebb páros szemekből és villás kocsányból áll, az alma karéjos, a szilva hosszúkás, a körte keskeny nyakú.
- [Citromfűlevelek](lemon-balm-refined-leaves.png): kisebb levélpárok, több üres hely, kevesebb halvány ér.
- [Virágzó citromfű](lemon-balm-refined-flowers.png): a levelekből kiemelkedő krémszínű ajakos virágok, sötétebb csészével.
- [Fiatal, érett, magérlelő növények](lemon-balm-refined-growth-stages.png)
- [Magérlelés](lemon-balm-refined-seeds.png)

`npm test -- --maxWorkers=2`: 117 fájl, 769 sikeres teszt. `npm run build`: sikeres, a meglévő csomagméret-figyelmeztetéssel. Terméshozam, ár, növekedés, szüret, virágzási feltétel és mentésformátum változatlan.
