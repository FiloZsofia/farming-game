# Hiányzó ágyásjelölő – ellenőrzés (2026-11-30)

A korábbi vezérlő a külön mentett `packedMarkers` listából vette át a lerakási állapotot, és frissítéskor csak törölte az érvénytelenné vált aktuális jelölőt; a hiányzó állapotot nem állította helyre. A közös olvasás most a véglegesített ágyások tényleges jelölőjéből egészíti ki a listát. A vezérlő induláskor és frissítéskor a megfelelő ágyással folytatja a lehelyezést; a gondozási művelet sem kerülheti meg ezt.

## Ellenőrzés

- `npm test -- --maxWorkers=2`: 99 fájl, 675 sikeres teszt.
- `npm run build`: sikeres.
- A 10 új regresszió minden társításra ellenőrzi a már beültetett ágyás helyreállítását, a növények/takarás/öntöző/készletek/jártasság megőrzését, a mentés visszatölthetőségét, a többszöri betöltés és a több jelölőt tartalmazó sor duplázásmentességét.
- Natív Chromium/CDP, elkülönített profil és `SaveStore.beginTest()` védelem: beültetett Tekergő uborkás, `marker:null`, üres `packedMarkers` lista. Frissítés után a megfelelő ágyás aktív, a jelölő eszköz és lerakási gomb megjelenik. Lerakás után a kilenc növény változatlan, a lista üres, a mentés érvényes.
- Ugyanebben a rendes játékban egy új ágyás kijelölése létrehozza a kötelező jelölőlépést. Az átmeneti eszközállapot elvesztését követő frissítés is visszaállítja; jelölő nélküli kapálási kísérlet nem módosítja az ágyást.

[Kötelező lehelyezési lépés](concepts/bed-marker-recovery-prompt.png) · [Helyreállított uborkásjelölő](concepts/bed-marker-recovery-restored.png)
