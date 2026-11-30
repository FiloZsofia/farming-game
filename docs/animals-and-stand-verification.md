# Kecskék, juhok, gyümölcsfák és Terményátadó

2026-11-30. Normál játékmodulok, elkülönített Chromium; minden böngészős adatállapot `SaveStore.beginTest()` védelemmel készült, valódi mentés módosítása nélkül.

## Állattartás

- A közös, négy férőhelyes istálló és karám a rendes vásárlási/lehelyezési útvonalon készül. A modell tesztje a valódi geometriai ellenőrzéssel helyezi le mind a hét nagyállatos berendezést.
- A kecskék és juhok egymás férőhelyeit is lefoglalják. Rendelés előtt a közös alap és az adott faj saját berendezései szükségesek; a Készletben maradt tárgy nem számít. Tyúkok és nagyállatok nem rendelhetők egymás épületébe.
- Két színváltozat fajonként, a világban és a portréikonon is. Átnevezés és külön adatlap, fokozatos gyapjúállapot.
- A mentett legelés naponta egyszer helyettesíti az adott állat szénáját; csökken a fűmagasság, a pihentetett foltok visszanőnek. A készletváltozás, fejés és nyírás második kattintásra nem ismételhető meg.
- Két gondozott nap után fejés, négy után nyírás. Elmaradó gondozáskor nincs további termelés. Közös víz, széna és tisztaság, fajnak megfelelő ideiglenes eszközsáv.
- A fejés és nyírás böngészős próbájában Sam a rendes útvonalkövetés és mozgási ütközések mellett sétál oda, az állat is odamegy; egy tej/gyapjú kerül a valódi Készletbe. A két művelet saját testtartást kap, nem tojásgyűjtő kosarat.
- A tej és gyapjú a Készlet/tároló/Terményátadó közös rendszerén használható. Modellteszt ellenőrzi a 24/45 gold árat és a 69 gold összbevételt.
- Mara szénarendelése külön számlára kerül a tyúkeledeltől; másnapi zsákátvétel és összeadódó készlet. A nagyobb állatokat gyalog vezeti a kifutóhoz.

Képek: `concepts/goats-sheep-shared-paddock.png`, `goats-sheep-care-panel.png`, `goats-sheep-species-shop.png`, `goat-milking-animation.png`, `sheep-shearing-animation.png`, `mara-leading-goats-and-sheep.png`.

## Terményátadó

- Mindkét építési sorrend tesztelt: 9 → 12 → 16 rekesz. Az eredeti és az első bővítésbe tett áruk fizikai rekeszhelye változatlan marad.
- 260 gold és 14 fa fejlesztésenként. Hiányzó költség, feloldás, már meglévő fejlesztés, foglalt bővítési terület vagy folyamatban lévő rakodás esetén nincs levonás.
- Hat rekeszes fuvar után csak a következő reggelen esedékes az ajánlat. A régi, előrehaladott farmok egyszeri bevezetése nem oldja fel automatikusan a később kezdő játékosok fejlesztését.
- A böngészőben Mara saját reggeli beszélgetéséből mindkét fejlesztés megvásárolható. 3000 → 2740 → 2480 gold, 100 → 86 → 72 fa; 12, majd 16 tényleges rekesz. A vásárlóablak ugyanazt a közös bolti stílust használja.
- A 16 rekeszes felület 4 oszlopot mutat. Mind a 16 rekesz elszámolható, az átadó ezután 16 üres rekeszt őriz meg; a rakodási útvonal minden oszlop valódi helyéhez tartozik.
- A közeli díszfák megtartott fajjal és mérettel kerülnek a teljes állvány látványán kívülre.

Képek: `concepts/mara-stand-expansion-morning-offer.png`, `mara-stand-expansion-shop.png`, `produce-stand-sixteen-crates.png`, `produce-stand-expanded-transfer.png`.

## Gyümölcsfák

A közös rajzméret 1,25-szörös. A törzs, lomb, árnyék, virág, termés és érettségjelző együtt mozog/méreteződik; a fejlődési idő, ültetési hely és keskeny törzsütközés változatlan.

Kép: `concepts/orchard-mature-trees-world-scale.png`.

Teljes ellenőrzés: `npm test -- --maxWorkers=2` — 105 fájl, 702 sikeres teszt; `npm run build` — sikeres. A tesztek a régi mentések kompatibilitását és a meglévő tyúkos működést is tartalmazzák.
