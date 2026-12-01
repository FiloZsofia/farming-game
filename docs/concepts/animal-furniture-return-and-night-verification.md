# Visszahelyezés, nyíróhely és éjszakai pihenés — 2026-12-01

## Visszahelyezés

Védett böngészős tesztmentésen, futó jelenettel és valódi egérkattintással végigpróbálva a teljes Bontóvas → Készlet → Elhelyezem → korábbi hely útvonal: szénarács, nagy itató, árnyékoló, mászóemelvény, kefe, dörgölőző oszlop és nyíróhely. Mind a hét visszakerült, a négy lakó megmaradt. A helyeltérés az egérkattintás képernyőpixeles kerekítéséből adódóan 0,16–0,54 játékegység volt; a modelltesztben a visszarakott koordináták pontosan egyeznek.

A kerítés melletti / régi akadályt tartalmazó esetben a korábbi, kizárólag első megközelítést vizsgáló ellenőrzés eredménye false, az új lehelyezésé true. A valódi ütközés továbbra is tiltott, az ablak például kiírja: „A berendezés túl közel kerülne az istállóhoz.” A felesleges szövegfrissítés nem cserél szövegcsomópontot változatlan ok esetén.

Regressziós ellenőrzés: minden lakott istállóberendezés felvétele és visszarakása, pontos hely és állatok megőrzése; oldalról elérhető tárgy a kerítés mellett; egy változatlan régi elzárás nem akadályozza egy másik tárgy visszarakását; Sam és a juh egyaránt hozzáfér a nyíróhelyhez; tyúk eszik a kerítés melletti etető szabad oldaláról.

A kerítés melletti nyíróhelyet külön böngészős próbában használtuk is: Sam az oldalsó gondozási pontra állt, a juh odasétált, a nyírás 1 gyapjút adott a Készletbe, és mind a négy állat megmaradt.

## Éjszakai pihenés

A böngészős vezérlőpróbában két kecske és két juh az ajtóhoz ment, belépett, és mind a négy inside állapotú, láthatatlan lett. Reggel mind a négy leaving állapotban megjelent, majd folytatta a napirendet. Éjszakai újralétrehozáskor már bent maradnak. Egységteszt ellenőrzi a belépést és kijövetelt, az elzárt bejáratnál a teleportálás kizárását, valamint az állat kihívását gondozáshoz.

## Képek

- [Felismerhetőbb nyíróhely](shearing-station-recognizable-detail.png)
- [A lehelyezés konkrét akadályának jelzése](animal-furniture-placement-reason.png)
- [Éjszaka az istállóban](grazers-inside-barn-at-night.png)
- [Reggeli kijövetel](grazers-leaving-barn-in-morning.png)

Teljes ellenőrzés: 113 tesztfájl, 747 sikeres teszt; production build sikeres. A verziószám és a mentésformátum változatlan.
