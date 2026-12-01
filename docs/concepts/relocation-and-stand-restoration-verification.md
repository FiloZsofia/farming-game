# Áthelyezés és átadó-visszavonás ellenőrzése

2026-12-01. A rendes játék elkülönített, `SaveStore.beginTest()` által védett böngészőállapotában, natív Chromium/CDP használatával. A játékos mentése nem módosult.

- Beültetett Tekergő uborkás: Bontóvas, Készlet, Elhelyezem, új talajhely. A növények, támaszok, jelölő és öntöző megmaradtak. A készletpéldány csak sikeres mentés után fogyott el.
- Termő körtefa: valódi közös Bontóvas-interakció, készletgomb, új hely. Megmaradt a `planted: 1`, `last: 7`, `fruit: 3`, `fruitDay: 9`, `bloomCycle: 2` állapot. A felvétel egy tájfrissítést indított, a régi törzsrajz megszűnt. Mégsem után továbbra is egy fa maradt a Készletben.
- 390×844-es ablak: az áthelyező panel és mindkét gomb belefér a képernyőbe.
- Mara vásárlóablakának valódi gombjaival: bal oszlop megvásárlása, majd visszavonása. A kerítés nyílása -255-ről -338-ra, majd -255-re változott. Az eredeti és visszavont állapot erdőrészlete (0,130–420,720) és visszaépült kerítése (420,420–640,520) képpontonként megegyezett. A faadatok is azonosak maradtak. A fuvarút számára korábban elmozdított fákat nem helyezzük az autó útjába.
- Automatizált mentési próbák: újratöltés, több eltelt nap, változatlan növény-/termésállapot, történeti vadvirágok, teli Készlet, hibás hely és hibás mentési adatok. Régi mentés új mező nélkül is érvényes.
- `npm test -- --maxWorkers=2`: **724 sikeres teszt, 110 fájl**.
- `npm run build`: sikeres; a meglévő nagy csomagméretre vonatkozó Vite-figyelmeztetés megmarad.

Képek: `relocated-planted-bed-inventory.png`, `relocated-planted-bed-preview.png`, `relocated-planted-bed-restored.png`, `relocated-fruiting-pear-mobile.png`, valamint a `stand-original/expanded/retracted-fence-and-woodland.png` összehasonlítás.
