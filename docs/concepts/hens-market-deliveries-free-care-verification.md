# Tyúknézetek, Terményátadó, kiszállítás és gondozási sorrend — 2026-12-04

Natív Chromium, elkülönített `SaveStore.beginTest()` védelemmel. A játékos farmját nem módosította.

- Mara normál FeedDelivery állapotgépével 6 vegyes rendelés kézbesítve. Minden csomag külön, az átadón és a déli kerítésen kívülre nyúlás nélkül kapott helyet. A követett útvonal ténylegesen végigléptetve, a lerakás mentve.
- Regresszió: bővített átadó melletti teljes csomagalakok, vegyes méretek, felvétel utáni 30 takarmány + 30 széna; régi, átadóra került csomagok javítása változatlan azonosítókkal és mennyiségekkel, visszatölthetően és megismétlés nélkül.
- Asztali párbeszéd 1120 px, jobb oldali készlet 440 px; 390 px-es mobilképernyőn ablak 374 px, vízszintes túllógás nélkül.
- Tyúkok rendes nappali észak/dél mozgása regresszióban és a világban ellenőrzött: elöl-, hátul- és oldalnézet, három tollazatszín.
- Feltöltetlen itató és három napja takarított istálló mellett két juh sorban megnyírva, 2 gyapjú. A Fejés/Nyírás gombokat a kész állatok vezérlik; a begyűjtési modell mindkét sorrendet elfogadja vízfeltöltés és takarítás nélkül, egyszeri termékátadással. Az ellátás az új termelési napok feltétele marad.
- Böngészőben a két fejés is sikerült ugyanígy: 2 tej + 2 gyapjú, `wateredDay: null`, `cleanedDay: 7`, aktuális nap: 10.
- A puhább fű ugyanabban a gyorsítótárazott rétegben marad, a mentett magasságot követve.

Ellenőrzés: 765 teszt / 116 tesztfájl; `npm run build`.

- [Tyúkok három nézetből](hens-daytime-front-back-side.png)
- [Szélesebb átadó](market-wide-carried-products.png)
- [Mobil](market-wide-responsive-mobile.png)
- [Hat csomag a postaládánál](mara-six-deliveries-clear-of-stand.png)
- [Nyírás itatás előtt](shearing-before-water-and-cleaning.png)
- [Kész nyírás, kötelező sorrend nélkül](shearing-no-required-care-order.png)
- [Lágyabb legelőfű](pasture-softer-curved-leaves.png)
