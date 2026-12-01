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

## Mara odasétálása és a beszélgetési vásárlás

A reggeli felajánlásban az ablak a séta alatt zárva marad; csak Sam mellé érkezés után nyílik meg. A közös útvonalkeresés végpontja legfeljebb 65 egységre van Samtől; az út nem halad át a házon és a bővített átadón. Az útvonal tesztje az interpolált séta köztes pontjait is ellenőrzi.

A beszélgetésben vásárolt felső sor után 12 rekesz és pontos költséglevonás jelenik meg, a panelen továbbra is csak két fejlesztési kártyával. Nincs baromfitakarmány/széna-kínálatra váltás. A később külön megnyitott Vásárlásban szerepel a „Baromfi takarmány” és a pontos nagyállatos szénaleírás, a fejlesztési kártyák pedig saját, ponyvás-rekeszes ikont kapnak.

Képek: `concepts/mara-walking-to-stand-offer.png`, `mara-upgrade-offer-refined-icon.png`, `mara-upgrade-conversation-after-purchase.png`, `mara-poultry-feed-and-hay-shop.png`.

Az utánkövető javítások ellenőrzése: 106 tesztfájlban 704 sikeres teszt, sikeres production build. Böngészőben a felajánlás 56,6 egységre érkezés után nyílt meg; vásárlás után 12 rekesz mellett kizárólag két fejlesztési kártya maradt. A széna leírását és Ruby istállókártyájának rövidített szövegét a tényleges DOM-ban is ellenőriztük. Kép: `concepts/ruby-shared-barn-short-description.png`.

## Egyedi nagyállatos felszerelésikonok és rövid leírások

A bolt tényleges kártyaszövegei alapján ellenőrizve: Szénarács „Közös etető a kecskéknek és juhoknak. Kevésbé fogy, ha legelni is tudnak az állatok.”; Nagy itató „Közös itató kecskéknek és juhoknak. Naponta friss vízzel töltsd fel.”; Árnyékoló „Fedett pihenőhely. Karámonként vásárolandó.”

Az istálló, szénarács, itató, mászóemelvény, kefe, dörgölőző oszlop és nyíróhely külön sziluettet kapott a közös ikonkészletben. A hét ikon összehasonlító böngészős képe: `concepts/gazdaudvar-equipment-icon-comparison.png` (az ellenőrzéshez egy lapon bemutatott valódi ikonok); normál bolt: `concepts/gazdaudvar-distinct-equipment-icons.png`.

A leírás- és ikonjavítás után: 106 tesztfájlban 704 sikeres teszt, sikeres production build. A bolt kategóriáinak Állatok / Felszerelések / Takarmány átszervezése külön, még egyeztetés alatt álló javaslat; ez a változtatás a jelenlegi böngészési szerkezetet nem módosítja.

## Gazdaudvar-csoportok és kért Mara-ismétlés

- Elkülönített böngészőben a három kecskés csoport neve és a lehelyezett/hiányzó/Készletben lévő állapotok ellenőrizve. Másik istállóra váltva a jelzések az új otthont követik, a lenyitott csoportok megmaradnak.
- Asztali és 390 px széles nézet képe: `gazdaudvar-three-equipment-groups.png`, `gazdaudvar-grouped-goat-equipment.png`, `gazdaudvar-grouped-equipment-mobile.png`.
- Az Erdőszéli birtok kért egyszeri Mara-ismétlése a normál betöltés során élesedik. Automatikus teszt ellenőrzi a megvett két fejlesztés, rekesztartalom, gold és fa változatlanságát, a mentés JSON-visszatöltését és az újraismétlés kizárását. Más farmon és új játékban nincs korai új látogatás. A valódi böngészős mentés közvetlenül nem lett módosítva.
- Kötelező végső ellenőrzés: 706 teszt / 106 fájl; production build.

## Rövid reggeli érkezés és hosszú terménynevek

- Mara elkülönített böngészős próbában már az érkezés elején Sam mellett állt (46 játékegység távolság), az utolsó 24 egységes szakasz után a beszélgetés megnyílt. Az érkezési mozgásvédelem csak a rövid út és mentés idején aktív.
- Az útvonalteszt sarkon átvezető út esetén is ellenőrzi a 24 egységes véget és az eredeti út változatlanságát.
- Teljesen bővített átadóval a Metélőhagyma neve asztali és 390 px széles nézetben is a kártyán belül marad. A ládarács négy oszlopa és négy sora megmarad, a világban álló láda rajza és helyosztása változatlan.
- Képek: `mara-waiting-near-sam-morning.png`, `stand-expanded-full-width-labels.png`, `stand-expanded-labels-mobile.png`.

- A közös `animalHay` SVG felismerhető, térbeli kötözött szénabálát mutat. A Marás vásárlóablak képe: `mara-detailed-hay-bale-icon.png`; minden használati hely ugyanazt a közös ikont kapja.

## Újabb kérés: teljes vásárlási próba az Erdőszéli birtokon

A korábbi, fejlesztéseket megtartó ismétlést a felhasználó új kérése felülírja: a következő egyszeri visszaállítás a megvett sor/oszlop fejlesztést is eltávolítja, és fejlesztésenként 260 goldot, 14 fát ad vissza. A kilenc eredeti rekesz terményei helyben maradnak; a levett rekeszek tartalma összevonásra kerül vagy üres rekeszbe kerül, és csak helyhiánynál kerül a Készletbe. A mentett egyszeri jelző akadályozza az újabb visszaállítást/visszatérítést. Más farm változatlan.

A böngészőben Mara a beszélgetés után látható maradt, végigsétált a teljes útvonalon, és csak a (170,620) farmkapunál tűnt el. A visszasétálás alatt az érkezési mozgásvédelem már inaktív. Kép: `mara-walking-back-to-farm-gate.png`.

## Mozgás közbeni terhelés — végső ellenőrzés

A natív Chromium CPU-profil és Graphics-mérés a déli lezáró erdőnél 594136 rajzolási utasítást talált, amelyek a farmon állva is minden képkockában feldolgozódtak. A végső nézetben a fasor RenderTexture és HTML-felirat: nem marad benne nagy vektoros Graphics. A begyűjthető erdei/falusi réteg kamerán kívül kihagyható, és megmarad a teljes növényalakot tartalmazó ráhagyás. A fények és feliratok vászon/szülő mérései képkockánként közösek.

Az elkülönített, mentésvédett natív Chromium próbában séta és futás közben is változott Sam helye, a gyorsítótárazott déli határ képen ellenőrizve (`south-woodland-cached-rendering.png`). A felhőkörnyezet szoftveres grafikus renderelése nem alkalmas a játékos saját gépén várható FPS igazolására; a terhelési ok megszüntetése igazolt, általános simaságot ez a mérés nem bizonyít.

Végső ellenőrzés az összes fenti módosításon: **709 teszt / 107 fájl sikeres**, production build sikeres.
