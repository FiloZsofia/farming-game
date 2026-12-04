# Szaggatás: ágyásrajzok gyorsítótára és bársonyvirág

2026-12-04. Kilenc érett ágyás, a rendes játék összes társításával; natív Chromium WebGL/SwiftShader. Elkülönített `SaveStore.beginTest()` védelem, teljes `validSnapshot` ellenőrzés; a játékos farmját és mentését nem módosítottuk. A kiindulás a `3eb6d14` commit külön munkapéldánya, a javított kód ugyanazzal a tesztfarmmal futott.

## Mérés

A korábbi ágyásrétegek 420 043 grafikus parancsértéket dolgoztak fel minden képkockán. A CPU-profilban a kitöltött sokszögek háromszögekre bontása (`earcut`, `batchFillPath`) dominált. A külön mért ágyásrajzolási CPU-idő 34,09 ms/képkockáról 0,037 ms/képkockára csökkent. A rajzok tartalma csak állapotváltozáskor készül el.

Valódi billentyűeseményekkel, kamerakövetés mellett balra és jobbra séta/futás is lefutott. A mozgásjelző aktív volt, a karakter elmozdult és visszatért; nem nyílt közben ablak.

| Mérési rész | Korábbi | Gyorsítótárazott |
| --- | ---: | ---: |
| Ágyásrender séta közben, ms/képkocka | 35,44 | 0,027 |
| Ágyásrender futás közben, ms/képkocka | 30,62 | 0,019 |
| Teljes képkockaköz mediánja, séta, ms | 152,4 | 89,0 |
| Teljes képkockaköz mediánja, futás, ms | 147,8 | 91,9 |

A teljes képkockaköz a szoftveres grafikus gyorsítást és az egész jelenetet is tartalmazza; ebből nem következik a játékos gépén várható FPS vagy minden lehetséges akadás megszűnése. A feltárt, nagy ágyásrender-költség csökkenése a fenti méréssel igazolt. A mérés idején nem futott a tesztcsomag/build. [Részletes mérési adatok](garden-cache-performance.json).

## Megőrzött működés

- Talaj és növényzet külön képréteg: a szomszédos ágyás földje továbbra sem takarja el a virágokat.
- Nagyításkor 2–4-szeres felbontás, a levelek/termések alakjának és méretének változtatása nélkül.
- Változatlan állapotra és kameramozgásra nincs új sokszögrajzolás. Öntözés, növekedés, szüret, karózás, takarás és kijelölés érvényteleníti a megfelelő képet.
- Böngészőben a normál vezérlő öntözési művelete után 3 nedvesség és friss kép, betakarítás után eltávolított növény és friss kép, továbbra is érvényes mentés. A tesztmentési védelem mellett kizárólag a böngészős fixture engedélyezte a vezérlő interakcióit.
- Képernyőn kívüli kizárás, távoli textúrák felszabadítása és visszaérkezéskori helyreállítás; ezt külön regressziós teszt ellenőrzi. Felvételkor/vezérlőbezáráskor a rétegek felszabadulnak.
- Méhek és locsoló vízpermete külön dinamikus rétegen maradnak.

## Képek és ellenőrzések

- [Bársonyvirág: pamacsszerű fej, keskeny hosszúkás levélkék, négyszeres nagyítás](marigold-pompom-cached-garden.png)
- [Szomszédos ágyások rétegzése a gyorsítótárral](cached-garden-adjacent-layers.png)

118 tesztfájl, 773 sikeres teszt. Production build sikeres, a meglévő csomagméret-figyelmeztetéssel. Verzió, mentésformátum és játékszabályok változatlanok.
