# Legelő, állatnézetek és sorban nyírás — 2026-12-04

Natív Chromium, elkülönített `SaveStore.beginTest()` védelemmel. A játékos valódi mentése nem változott. A Nyírás eszközt és a világban a nyíróhelyet tényleges CDP egérlenyomás/felengedés választotta ki.

- Egy indítás után a nyírási sor `[4, 5]`, két különböző várakozóhellyel.
- Az első juh a művelet közepén a rajzolt asztalon állt: `(12, 90.2)`, a talajszinti megközelítési pontja `(28, 134)` volt. A keret, fejtartó, olló, kosár és hulló gyapjú együtt látszott.
- Folytatás külön kattintás nélkül: 2 gyapjú a Készletben, mindkét juh gyapja 0, üres sor. A két kecske fejhetősége megmaradt.
- A gyapjú láthatóan fokozatosan fogy a munka alatt; regresszió külön ellenőrzi az asztalra fellépést és a talajra visszatérést, valamint az előkészületi és fejési állapot kizárását.
- Nappali észak/dél haladás iránya és a hívásra gyorsulás regresszióban ellenőrzött. Az elöl-, hátul- és oldalnézet, a teljes és nyírt gyapjú, valamint a fű közelről megtekintve.
- A legelőrajz a meglévő RenderTexture-gyorsítótárban marad; nem került bele képkockánkénti fűanimáció vagy mentésmásolás.

Ellenőrzés: 761 teszt / 115 tesztfájl; `npm run build`.

- [Juh a nyíróasztalon](sheep-using-shearing-stand.png)
- [Mindkét juh nyírása elkészült](shearing-whole-ready-flock.png)
- [Nappali nézetek és részletesebb legelő](grazers-refined-daytime-directions-and-grass.png)
- [Új elölnézet](grazer-refined-front-view.png)
