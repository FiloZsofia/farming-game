# Esti teakert és szomszédos ágyások rétegzése

2026-12-04. Natív Chromiumban, elkülönített `SaveStore.beginTest()` védelemmel ellenőrizve. A játékos mentését nem módosítottuk. Minden fixture teljes `validSnapshot` ellenőrzésen átment.

- [Érett Esti teakert](evening-tea-garden-ripe.png)
- [Fiatal, érett és magérlelő állapotok](evening-tea-garden-growth-stages.png)
- [Virágzó citromfű és kamilla](evening-tea-garden-flowering.png)
- [Magérlelés](evening-tea-garden-seed-heads.png)
- [Szomszédos ágyások, teljesen látható virágok](adjacent-beds-flower-layering.png)

A rétegzési próbában az alsó Epres méhlegelő készült előbb, a felső teakert utána, csak nyolc egység köztük. A virágok túlnyúlnak a felső ágyás földjére, de annak talajrétege nem takarja el őket. Böngészőben ellenőrizve: mindkét talajréteg mélysége 1, mindkét növényrétegé ennél nagyobb, a megfelelő ágyás talajhelyzetét követve. Az előző háromágyásos fixture-ből kettőre váltáskor a felesleges rajzrétegek is eltűntek.

A regressziós teszt a kétféle rajzolási sorrendnél ellenőrzi a talaj és növényzet szétválasztását, illetve a régi növényzet törlését előkészítetlen ágyásra váltáskor. A rajzok továbbra is az eseményenként újrarajzolt rétegeket használják; nincs új képkockánkénti rajzolás.

Ellenőrzés: `npm test -- --maxWorkers=2` — 117 fájl, 769 teszt. `npm run build` — sikeres, a meglévő csomagméret-figyelmeztetéssel. Csak megjelenés és rétegzés változik.
