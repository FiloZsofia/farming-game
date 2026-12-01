# Kifutóméretezés: valódi gombkattintás — 2026-12-01

A korábbi viselkedést futó, védett tesztmentésen visszaállítva, CDP mousePressed/mouseReleased eseménnyel a Mégsem kattintása sikertelen volt: egy Phaser pointerup esemény érkezett, az eredeti gomb eltűnt, a méretezés aktív maradt. Szüneteltetett jelenet vagy programból hívott click() nem mutatta meg ezt a hibát.

A javított eseménykezelővel, futó jelenetben:

- Mégsem: valódi egérkattintás után az előnézet bezárul, az állattartási állapot változatlan. Phaser pointerup valóban lefutott.
- Módosítás mentése: valódi egérkattintás után a jobb oldal 30-ról 50-re változik, az előnézet bezárul, a mentési jelző visszaáll. Mindkét lakó megmarad.
- A választó és a mentésgomb közötti mért térköz 8 px.
- 390 × 844 méreten is elférnek a vezérlők, a Mégsem valódi egérkattintással működik.

[Kifutóméretezés térközzel](paddock-resize-buttons-spaced.png) · [Egérrel mentett kifutó](paddock-resize-saved-by-mouse.png) · [Mobilnézet](paddock-resize-buttons-mobile.png)

Teljes ellenőrzés: 111 tesztfájl, 738 sikeres teszt; production build sikeres.
