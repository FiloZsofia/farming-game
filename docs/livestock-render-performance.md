# Állattartási rajzolási terhelés — 2026-12-01

A korábbi fasor-optimalizálás mellett a nagyobb állattartó farmon is maradt jelentős rajzolási munka. A legelő minden 300 ms-ban újra készült, változatlan fű esetén is; a teljes vektoros fűréteg és a képernyőn kívüli állatok rajza minden képkockán újra feldolgozódott.

## Módosítás

- A legelő képe karámonként gyorsítótárazott. Csak megváltozott fűmagasság készít új képet; az evés közbeni fokozatos rövidülés megmarad. Kameraelhagyáskor a kép nem rajzolódik. Kifutó/fű eltávolításakor a korábbi kép is megszűnik.
- Minden állat napirendje, mozgásszimulációja, legelése és gondozása tovább frissül. A kamerán kívüli állatok rajzolása marad ki, nem a viselkedésük. Visszatéréskor az aktuális állapotuk látszik.
- A kamerán kívüli kerítésszakaszok, berendezések és ágyásbeporzók rajzolása kimarad; teljes alakot befoglaló ráhagyás védi a képszéleket.
- A világfeliratok sortördelése csak tartalom- vagy stílusváltozáskor készül újra. A HTML-betűk, kamerakövetés és szövegfelbontás megmarad.

## Natív Chromium összehasonlítás

Azonos böngésző, azonos kamera és azonos szintetikus terhelés; a kiinduló vezérlő forrása a `057e5da` commit. A terhelési adatok csak memóriában, `SaveStore.beginTest()` védelemmel szerepeltek, valódi mentés módosítása nélkül. A szintetikus elhelyezés rajzolási terhelésminta, nem elfogadott farmelrendezés.

Hat karám, karámonként 112 fűfolt és négy állat: összesen 672 folt, 24 állat. Ebből négy állat volt a kamerában. Kontrollált 240 frissítési lépés; a rendereléshez külön, rögzített kamerás képkockaminta készült.

| Mérés | Korábbi | Módosított |
| --- | ---: | ---: |
| Állattartási frissítés mediánja | 0,60 ms | 0,10 ms |
| Állattartási frissítés 95. percentilise | 1,70 ms | 0,20 ms |
| Renderelési képkockaidő mediánja | 100 ms | 50 ms |
| Képkockánként feldolgozott legelőutasítás | 142 464 | 0 |
| Frissített állatok | 24 | 24 |
| Rajzolt állatok | 24 | 4 |

A mért renderelési idő a szoftveres grafikus felhőkörnyezetre vonatkozik. Ez összehasonlító terheléspróba, nem a játékos gépén garantált FPS.

Hat változatlan legelőfrissítés nem rajzolta újra a képet; egy fűfolt magasságának változása egy újrarajzolást váltott ki. A legelő eltávolításának és az utána visszatérő fűnek az útvonala külön böngészős ellenőrzést kapott. A módosított állapoton séta és futás közben is ellenőriztük a karaktermozgást.

A `pasture-frame.test.ts` a változatlan fű stabilitását, a harapás fokozatos rövidülését, a befejezett harapás stabil képét és a már mentett legelés kétszeri levonásának elkerülését ellenőrzi. Teljes ellenőrzés: **712 teszt / 108 fájl sikeres**, production build sikeres.

Kép: [szintetikus terheléspróba](concepts/livestock-cached-pasture-load-check.png).
