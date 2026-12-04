# Száraz fűszerszegély és talajban maradó gyökerek

2026-12-04. Natív Chromiumban, a rendes játék rajzolójával, elkülönített `SaveStore.beginTest()` védelemmel ellenőrizve. A játékos farmja és mentése nem változott. A tesztadat teljes mentésellenőrzésen (`validSnapshot`) átment.

- [Érett fűszerszegély](dry-herb-border-ripe.png): apró levelű kakukkfű, elágazó szurokfű és erezett, szürkészöld zsálya, saját virágzatokkal.
- [Fiatal, érett és magérlelő állapotok](dry-herb-border-growth-stages.png).
- [Retek és sárgarépa](root-crops-buried-shoulders.png): csak a felső váll látszik, teljes gyökér és gyökérvég nincs a talaj fölött.

A jövőbeli föld alatti termések takarásának szabálya az AGENTS.md-ben és a játéktervben is szerepel. Növekedési idő, szüret, újratermés, fű és mentésformátum nem változott.

Ellenőrzés a végső forráson: `npm test -- --maxWorkers=2` — 116 fájl, 767 sikeres teszt. `npm run build` — sikeres, a meglévő csomagméret-figyelmeztetéssel.
