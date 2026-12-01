# Szaggatás és kifutómentés — 2026-12-01

## Feltárt költségek és változások

- A legelő minden új fűfolthoz külön, szélességi útvonalkeresést indított, a már létező foltok kizárása előtt. A 200 célpontos, 800 × 760 egységes böngészős mérés 843,7 ms volt. A közös bejárhatósági mező és 200 cél ellenőrzése 13–21 ms. Az állatok egyedi útvonala ugyanazon akadályrácson célirányos keresést használ.
- Állattartási mentéskor a változatlan erdő újraépítése a mért próba szerint 50,5 ms volt. A nap, időjárási mag, erdei állapot és kapufejlesztés alapján érvénytelenített rajz esetén változatlan állapotra ez a munka elmarad (0 ms a következő méretezési mentésnél).
- A profilban a ház és a három roncs állandó vektoros kirajzolása, illetve a Gazdaudvar képernyőn kívüli kerítései is szerepeltek. A ház, roncsok és bolti szénabálák egyszer raszterizált képek; a bolt kerítései csak kapuváltozáskor rajzolódnak újra, képernyőn kívül nem dolgozza fel őket a renderer. A díszbokrok is kapnak képernyőn kívüli kizárást.

## Játékbeli ellenőrzés

Védett, elkülönített böngészős mentésen valódi pointer eseményekkel nagyítás, kisebbítés, mentés, tiltott szűkítés és megszakítás ellenőrizve. Két lakó megmarad. A mentés befejeződik, az előnézet bezárul, a mentési jelző visszaáll. A végső mért mentés 85,5 ms volt, 144 megőrzött fűfolttal. A lakott istálló szénarácsa továbbra is áthelyezhető, a maradék széna megmarad.

- [Elmentett kifutó](paddock-resize-save-performance.png)
- [A ház és a roncsok megjelenésének ellenőrzése](farm-static-art-cache-performance.png)

Séta és futás azonos tesztfarmon, a korábbi commit és a javított kód összehasonlításával is lefutott. A környezet SwiftShader szoftveres grafikus gyorsítást használ; a teljes képkockaidő ebből a környezetből nem bizonyít általános FPS-javulást vagy a játékos gépén minden akadás megszűnését. A számszerű javulás a fenti mentési és CPU-műveletekre igazolt.

## Automatikus ellenőrzés

111 tesztfájl, 738 sikeres teszt. Production build sikeres. Új regressziós ellenőrzés: legelt fűfoltok állapotának és a forrásmentésnek a megőrzése méretezéskor; bejárhatóság összhangja az útvonalakkal berendezésen, fán, kerítésen és összefüggéstelen területen. Verziószám és mentésformátum változatlan.
