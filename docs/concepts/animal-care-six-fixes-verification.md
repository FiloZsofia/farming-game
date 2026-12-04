# Állatgondozás ellenőrzése — 2026-12-04

Elkülönített Chromium-próba, `SaveStore.beginTest()` védelemmel; a játékos farmját nem módosította. A világra és az eszközsávra tényleges CDP egérlenyomás/felengedés indította a műveleteket.

- A nagy árnyékoló tetője átnyúlik az északi karámkerítésen, a talapzata belül van: érvényes előnézet, majd sikeres lerakás, Készlet 1 → 0. Kívülre kerülő alap regresszióban tiltott.
- Egy fejésindítással két kecske külön várakozóhelyre jött; Sam egymás után mindkettőt megfejte, 2 tej, 0 kész kecske.
- Egyetlen kész kecskére kattintás: csak a kiválasztott állat fejése, a másik teje megmarad.
- Négy gondozott nap, közben mentés-visszatöltés: gyapjú 1 → 2 → 3 → 4, akkor is, ha a nyíróhely a Készletben van. Nyírás csak visszarakás után engedett; a kiválasztott juh gyapja 0-ra áll, 1 gyapjú a Készletben.
- A piszkos udvar 11 megmaradt fűfoltja letaposottként látszott. Takarítás után az eredeti mentett magasság áll vissza, lelegelt folt sem lesz teljesen magas.
- Normál éjszakai viselkedéssel az ajtóhoz jutó állat hátulnézetre fordult.
- Roncs útvonalkeresési regresszió: Mara teljes útjának minden szakaszán mintavett pontok a látható roncsalak mellett haladnak. A követő állatok és a visszaút ugyanazt a nyomvonalat használják.

Ellenőrzés: 758 teszt / 114 tesztfájl; `npm run build`.

Képek:

- [Árnyékoló a kerítésnél](shade-roof-over-paddock-fence.png)
- [Két fejés egy indítással](batch-milking-complete.png)
- [Piszkos, letaposott istállóudvar](barn-dirty-trampled-apron.png)
- [Befelé forduló állatok](grazers-enter-barn-rear-view.png)
- [Nyírás ellenőrzése](sheep-shearing-harvest-verified.png)
