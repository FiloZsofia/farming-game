# Mara reggeli jelenete és az átadó mögötti interakciók

2026-12-01. Natív Chromium/CDP, rendes játék, elkülönített `SaveStore.beginTest()` védelemmel. A játékos farmja nem módosult.

## Mara

- Reggel 0:20-kor a vezérlő inicializálása után Mara a bokroknál állt (954,905), autója a megszokott (845,850) beállóban parkolt. A bokornyírás animációja és a közelségi beszélgetésjelzés látható volt.
- A világban álló Marára kattintva megnyílt a közös beszélgetés, Vásárlás és Vissza gombokkal.
- Indulás végigpróbálva: `morningToTruck → morningBoard → morningDepart → arriving → exit`. A bokroktól az autóig sétált, beszállt, a beállóból a keleti képszél felé kihajtott, majd a farm meglévő balról jobbra futó fuvarútjára került. Az érkezési hely (-130,665), az útvonal iránya változatlan.
- Napváltáskor a reggeli parkolás és Mara láthatósága visszaállt. Megnyitáskor is ellenőrizve, nem csak új nap indításával.
- Reggel 2:00 előtt és `depart` fázisban, nem látható Mara esetén is megjelent a Terményátadó beszélgetésgombja. A beszélgetésből a Vásárlás megnyílt. A fuvar közbeni rendelés egyszer vont le 20 goldot, egy másnapra szóló takarmányrendelést mentett.
- Éjjel a nem látható Mara esetén nem jelent meg a beszélgetésgomb; látható Mara esetén megmaradt.

## Ponyva és körtefa

- A képeknek megfelelő helyzetben Sam (−100,450), a körtefa (−140,450). A fa jelenléte mellett is a ponyva mögé került Sam: ellenőrzött rétegsorrend 49 < 50. Alap és mindkét irányban bővített átadó is ellenőrizve.
- A tényleges jelenet `pointerdown` bemeneti útvonalán, Bontóvassal kattintva a körtefa a Készletbe került. Nem az átadó ablaka nyílt meg.
- Bővített átadónál Sam (−200,420), körtefa (−240,420): a rendes F művelet irányzott célpontjával és `doWork` útvonalával is sikerült a felvétel.
- A látható lomb kijelölhetősége és a törzshöz szükséges közelség automatizált próbában is szerepel. A távoli játékos nem veheti fel a fát pusztán a lomb kijelölésével.

## Ellenőrzések

- `npm test -- --maxWorkers=2`: **728 sikeres teszt, 110 fájl**.
- `npm run build`: sikeres; a korábbi Vite-csomagméret-figyelmeztetés megmaradt.
- Új útvonalkísérletek ellenőrzik a beállóból távozó autó teljes alakját az üvegház és bokrok mellett, valamint mindkét bokortól az ajtóig vezető gyalogutat.

Képek: `mara-morning-pruning-before-delivery.png`, `mara-morning-conversation-before-delivery.png`, `mara-contact-before-morning-arrival.png`, `mara-purchase-during-delivery.png`, `stand-canopy-hides-sam-north-side.png`, `pear-behind-stand-picked-into-inventory.png`, `stand-expanded-canopy-north-side.png`.
