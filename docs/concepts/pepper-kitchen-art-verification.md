# Paprikás konyhakert növényrajzai

2026-12-04. Natív Chromiumban, a rendes játék rajzolójával, elkülönített `SaveStore.beginTest()` védelemmel ellenőrizve. A játékos farmját és mentését nem módosítottuk. Három ágyás teljes `validSnapshot` ellenőrzésen átment tesztadatait használtuk.

- [Érett Paprikás konyhakert](pepper-kitchen-ripe.png)
- [Fiatal, érett és magérlelő állapotok](pepper-kitchen-growth-stages.png)
- [Paprika-, hagyma- és bazsalikomvirágok](pepper-kitchen-flowers.png)
- [Magérlelés](pepper-kitchen-seed-heads.png)

Ellenőrizve a paprikák kocsánycsatlakozásai, a karó és kötözés, az érett termések talaj feletti elhelyezése, a hagymagumók talajtakarása, a csöves levelek, a gömbös hagymavirágzat és a bazsalikom saját virágfüzérei. A fiatal, nem karózott paprikán nincs karó; az érett, megtámasztott töveken van. Az apró hagymavirágok saját, kicsi virágközepet használnak, hogy ne olvadjanak nagy sárga folttá.

A paradicsom eddigi rajza külön ágban változatlanul megmaradt. Nincs új képkockánkénti rajzolás. Növekedés, karózás, hozam, szüret, újratermés, fű és mentésformátum változatlan.

`npm test -- --maxWorkers=2`: 117 fájl, 769 sikeres teszt. `npm run build`: sikeres, a meglévő csomagméret-figyelmeztetéssel.
