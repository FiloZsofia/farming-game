# Bővített farm környezete, rönkanimáció és uborkás (2026-11-30)

## Ellenőrzés

- `npm test -- --maxWorkers=2`: 102 fájl, 686 sikeres teszt.
- `npm run build`: sikeres.
- Natív Chromium/CDP, elkülönített profil és `SaveStore.beginTest()` mentési védelem; a rendes játék rajzolói és vezérlői, külön játékmód nélkül.

## Folytonos út és környezet

A közös keleti útszél a legszélesebb telekhatáron és a jármű félhosszán is túl van. A fű, tereptextúra, lombtextúra és az út azonos szélig tart; az erdősáv mindkét oldalon folytatódik. A szélesség és az egyenes nyomvonal megmaradt. A térkép és Mara útja ugyanazt a `marketRoads` / `marketExitX` adatot használja. A regressziók a fák teljes alakjának útmentességét és az autónak a megvett farmon túli eltűnését is ellenőrzik.

[Nappal](concepts/expanded-farm-road-day.png) · [Éjszaka, a felhasználói képnek megfelelő kerítés mellől](concepts/expanded-farm-road-night.png)

## Rönkök, mindhárom irányban

A `drawNestDrips()` a régi erdei rönk és a három farmrönk közös rajzolója. Nyílásonként az eredeti lefolyás, gyorsuló csepp és talajgyűrű látszik. Farmon a hatás a rönk saját mélysége fölött, Sam előtt/mögött a talajhelynek megfelelően rajzolódik; képen kívül nem rajzol. Megváltozott bővítések után a régi hatásobjektumok felszabadulnak.

Böngészőben észak/nyugat/kelet külön ellenőrizve: az időlépés megváltoztatta mindhárom látható rönk animációs parancsait; a megfigyelt parancsszám 222, a mélység a közös rönkhelyet követte. Automatizált teszt ellenőrzi a két nyílás helyét, időbeli változását, mélységet, képen kívüli kihagyást és a grafika újrafelhasználását.

[Észak – közelről](concepts/farm-grove-animated-north.png) · [Nyugat – közelről](concepts/farm-grove-animated-west.png) · [Kelet – közelről](concepts/farm-grove-animated-east.png)

[Északi teljes bővítés](concepts/farm-north-expansion-overview.png) · [Nyugati teljes bővítés](concepts/farm-west-expansion-overview.png)

## Tekergő uborkás

A termések, levelek és hajtások közös normalizált helyadatot használnak. Mindhárom uborka alja a saját növény talajhelye fölött marad; a legfelső termés és a felső levelek is benépesítik a futtatót. A különböző zöld levélfelületek, erek, kacsok, sárga virágok, bordázott termések és elszáradt virágvégek egy növényhez tartoznak. A kapor ernyős virágai és a metélőhagyma lilás gömbvirágzatai megkülönböztethetők. Új regresszió ellenőrzi a termés talaj fölötti végét és valódi hajtáshoz kapcsolódását. A játékmeneti számok nem változtak.

[Új növényrajzok](concepts/cucumber-association-refined-plants.png)

## Séta és futás terhelése

- Javítás előtt 200 takarásmélység-számítás 200 teljes mentésmásolást végzett; utána 0-t.
- Ugyanabban a böngészős próbában 30 rendes játékképkockánál 60 teljes mentésmásolás és 120 HUD-szövegcsere történt. Javítás után 0 másolás és 2, valóban megváltozott kezdeti HUD-szövegcsere maradt.
- A 30 szinkron képkocka mért JavaScript-ideje ebben a környezetben 161,7 ms-ról 116,6 ms-ra változott. Ez a közös tesztkörnyezet mérése, nem felhasználói FPS-ígéret.
- Normál ütemben futó játékban külön D-séta és Shift+D-futás: `(850,-240)` → `(1020,8,-240)`, majd `(1302,95,-240)`. Mindkét próba alatt 0 teljes mentésmásolás a vizsgált időszakban; Sam látható maradt az eredeti határon áthaladva is. A valódi mentési és gondozási műveletek továbbra is teljes mentést készítenek.

## Az új cél a játékos felületén

Valódi történeti állapotból, befejezett korábbi célok után készült a kép. A cím „Bővítsd a farmodat”, alatta külön leírás: „A farmbővítést a tervrajzok között találod.”

[Célok ablak](concepts/farm-expansion-goal-player-view.png) · [Aktív céljelző játék közben](concepts/farm-expansion-goal-player-hud.png)
