# Virágos retekágyás – vizuális ellenőrzés

2026-12-04. Natív Chromiumban, elkülönített, `SaveStore.beginTest()` védelemmel futó böngészős adatokkal ellenőrizve. A játékos mentését nem módosítottuk. Három ágyás mutatja a fiatal, virágzó/érett és magérlelő növényeket a rendes játék rajzolójával.

- [Három növekedési állapot](radish-flower-bed-three-growth-stages.png)
- [Érett retek és virágzó vadvirág](radish-flower-bed-ripe-close.png)
- [Magérlelő állapot](radish-flower-bed-seed-heads.png)

Ellenőrizve a retek levelei, gumói, gyökerei, valamint a vadvirág elágazásai, bimbói, virágai és magfejei. A növény saját virágzata mellett nem jelenik meg kettőzött általános virágrajz.

`npm test -- --maxWorkers=2`: 116 tesztfájl, 767 sikeres teszt. `npm run build`: sikeres; a meglévő csomagméret-figyelmeztetés megmaradt. Játékszabály és fűműködés nem változott.
