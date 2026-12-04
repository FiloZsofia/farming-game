# Árnyékoló, legelő és rámpa ellenőrzése — 2026-12-04

- Natív headless Chromium, valódi CDP egérmozgás/lenyomás/felengedés, futó Phaser-jelenet. Elkülönített, `SaveStore.beginTest()` által védett memóriabeli próba; játékosmentést nem módosít.
- Istálló melletti nagy árnyékoló: Sam 70 egységre a tárgy középpontjától, a jobb külső oszlopnál. Kattintás az oszlopon: árnyékoló a Készletben 1, két kecske megmaradt, fűfoltok 135 → 152.
- Készlet tényleges gombjára kattintás, új helyre valódi egérkattintás: árnyékoló ismét a kifutóban, Készlet 0, két kecske megmaradt.
- Normál nappali állatválasztás gyorsított léptetésével a kecske magától eljutott a mászóhoz; rámpázás, platformon pihenés, felugrás és leugrás külön képen ellenőrizve. A mászás állapotát és útvonalát nem kényszerítettük.
- Regresszió: távoli tetőre kattintásnál nincs felvétel; egymást takaró tárgyak helyes kiválasztása és felvétele; mind a hét kecske–juh berendezés felvétele után visszatérő fű, megőrzött lelegelt foltok, visszarakás és mentés-visszatöltés.
- Négy látogatás alatt mind a négy fel/le kombináció megjelenik; a fás ugróhelyet a regressziós teszt kizárja.
- Teljes ellenőrzés: 752 teszt / 113 fájl; `npm run build`.

Képek:

- [Fű a felvett árnyékoló helyén](shade-pickup-restored-grass.png)
- [Visszahelyezett árnyékoló](shade-relocated-from-outer-post.png)
- [Felsétálás a rámpán](goat-walking-up-ramp.png)
- [Pihenés az emelvényen](goat-on-platform.png)
- [Lesétálás](goat-walking-down-ramp.png)

- [Felugrás a másik oldalról](goat-jumping-onto-platform.png)
- [Leugrás](goat-jumping-off-platform.png)
