# Telekhatár és bővítések ellenőrzése

2026-11-30, elkülönített Chromium, védett `SaveStore.beginTest()` adatállapot.

- Nyugati, északi és keleti erdőszél: teljes lombkoronák, a farmmal egyező külső füves talaj. Képek: `concepts/farm-natural-forest-{west,north,east}.png`.
- A normál képernyő céljelzője megtartja a címet és leírást: `concepts/farm-expansion-goal-screen-only.png`.
- A Célok lista 16 bejegyzésében nincs leírásbekezdés.
- Tervrajzokból egymás után keleti, nyugati és északi bővítés vásárolható, minden lépésben 4000 gold levonásával. A meg nem vett irányok elegendő pénznél aktívak maradnak. Kép: `concepts/farm-three-expansions-purchased.png`.
- Mentés-visszatöltési teszt ellenőrzi a vásárlási sorrendet, az egyetlen első fészek ütközését és a további fészekhelyek szabad átjárását. A cél az első vásárlástól teljesített.

## Látható kerítés és erdős sáv

A normál `fitCamera()` és tényleges aktív kamerakövetés mellett készült képek (kézi kameraközépre állítás nélkül):

- `concepts/farm-visible-perimeter-west.png`
- `concepts/farm-visible-perimeter-north.png`
- `concepts/farm-visible-perimeter-east.png`
- `concepts/farm-visible-perimeter-combined.png`
- `concepts/farm-visible-perimeter-original-corner.png`
- `concepts/farm-visible-perimeter-mobile.png`

A kamera 150 egységgel túllát a három telekszélen; a tényleges mozgási és építési határ változatlan. A kamerahatár-helyreállítás elfogadja ezt a ráhagyást, nem állítja vissza képkockánként a korábbi szűk nézetet. A kerítés a statikus erdőképpel együtt gyorsítótárazott. Eredeti teleknél, egy és három bővítésnél, illetve 390 pixel széles nézetben ellenőrizve. A teljes tesztcsomag 103 fájlban 690 sikeres teszt; a production build sikeres.

## Erdei takarás a sarkokban és északon

- A déli fák a talajtól külön, az oldalsó erdőkép elé rajzolódnak; az előtérben lévő lomb elfedi a háttér törzseit.
- Az északi fák 50 egységgel hátrébb állnak, a kerítés mögött. A felső gyorsítótár bővült, a teljes koronák megmaradnak.
- Normál követő kamerával ellenőrizve: `concepts/farm-border-layer-original-southwest.png`, `farm-border-layer-expanded-southwest.png`, `farm-border-layer-original-north.png`, `farm-border-layer-expanded-north.png`, `farm-border-layer-southeast.png`.
- 690 sikeres teszt, sikeres production build. A használható telek és a mozgás/lehelyezés nem változik.
