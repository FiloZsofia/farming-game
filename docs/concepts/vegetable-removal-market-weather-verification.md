# Egy növény kiszedése, ágyásrajz, időjárás és átadó — 2026-12-04

Natív Chromium, elkülönített `SaveStore.beginTest()` védelemmel. Nem módosította a játékos farmját.

- Kilenc borsóval beültetett ágyásban valódi egérkattintás a kiszedésre: a megerősítés még nem távolít el növényt. Elfogadás után 1 üres hely és 8 változatlan borsó marad.
- A szokásos vetőmagválasztóval és világra kattintással saláta került az üres helyre. A másik nyolc borsó megmaradt, a mentés visszatölthető.
- Modellregresszió: nincs mag-/termény-visszatérítés vagy kiszedési pont; érvénytelen, üres és történeti hely védett; másik társítási növényre cserélhető az egy hely.
- Fiatal/virágzó és érett Korai veteményes a világban ellenőrizve. Borsóvirágok és hüvelyek, salátalevél-erek, sárgarépalomb és gyökérváll látszanak.
- Egyetlen termék mellett az átadó ablaka 920 px, a termékkártya 104 px széles. 390 px-es mobilképernyőn az ablak 374 px, nincs vízszintes túllógás.
- A piszkos, letaposott udvar világosabb, ritkább patanyomos/szalmás rajza közelről megtekintve; a gondozási állapot változatlan.
- Több farmmag és ciklus mellett pontosan 16/2/2 napos/felhős/esős nap, 20 → 21 napos ciklushatár és újratöltési stabilitás tesztelve.

Ellenőrzés: 767 teszt / 116 tesztfájl; `npm run build`.

- [Korai veteményes fejlődő és érett növényei](early-vegetable-companion-plants-refined.png)
- [Egy növény kiszedésének megerősítése](remove-single-perennial-confirmation.png)
- [Saláta a kivett borsó helyén](perennial-replaced-with-lettuce.png)
- [Kompakt átadó egyetlen kártyával](market-compact-single-product-card.png)
- [Mobil](market-compact-mobile.png)
- [Finomabb piszkos udvar](barn-yard-softer-dirt-and-straw.png)
