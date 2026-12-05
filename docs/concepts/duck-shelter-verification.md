# Vadkacsák és Annie látogatása — ellenőrzés, 2026-12-05

A böngészős próbák külön, `SaveStore.beginTest()` által védett tesztmentést használtak. A játékos farmja nem módosult.

## Modell és mentés

- Kacsabúvó: 170 gold; vásárlás és Annie ajándéka egyaránt egyetlen példányra korlátozott. A bolti kártya megmarad, a vásárlás letiltott.
- Új kacsapár: a háromnapos fészekvárakozás mellett lehelyezett búvó is szükséges. Készletben lévő búvó nem elég.
- Régi mentés új mezők nélkül visszatölthető; a meglévő pár és tojások megmaradnak.
- Fészek és búvó Bontóvassal felvehető és újra lehelyezhető. Köztes mentés-visszatöltés ellenőrizve. Fészek eredeti napja, érkezési nap, tojások és termelési nap megmaradnak.
- A gyalogos útvonalak akadályokat kerülnek. A búvó használatánál külön bejárati szakasz szerepel; a kacsák a falakon keresztül nem vághatnak le.

## Böngészős napirend

| A napi órából eltelt idő | Megfigyelt állapot |
| --- | --- |
| 25 s | Hím keresgél, nőstény a fészken; a test takarja a tojásokat |
| 120 s | Úszás és fejjel víz alá bukás |
| 195 s | Parti tollászkodás |
| 370 s | Mindkét kacsa a búvó felé totyog |
| 405 s | Mindkét kacsa bent; kívül egy sem látszik |

A nádas melletti pihenés és az ágyás melletti keresgélés csak elérhető szabad célpontnál történik. A keresgélés nem ad termelési bónuszt. Az esti helyzet újraszámolható a mentett napi órából, ezért éjszakai betöltéskor már bent vannak.

Billentyűzetes séta és futás a tó mellett: séta közben Sam y=510-ről 447,64-re, futáskor y=508,85-ről 402,82-re jutott. A kacsák közben úsztak, a napirend gyorsítótárazott példánya mindkét próbánál ugyanaz maradt. Ez működési és gyorsítótár-ellenőrzés, nem FPS-mérés.

## Annie

A tesztben az utolsó 20 világegységnyi érkezés után, Samtől 56,6 egységre nyílt meg a beszélgetés. Egy búvó került a Készletbe, a mentett ajándékjelző `given`. Beszélgetés bezárása után a reggeli zárolás megszűnt, Annie pedig még láthatóan távozott. A szereplő megsemmisítése csak x=170, y=590, a déli kapu elérésekor történt. Külön regressziós teszt védi a mozgó szereplőtől független útvonalkoordinátákat.

## Képek

- [Fészek és kacsabúvó nappal](ducks-nesting.png)
- [Úszás és bukás](ducks-swimming.png)
- [Tollászkodás](ducks-preening.png)
- [Esti bevonulás](ducks-going-home.png)
- [Éjszaka mindketten bent](ducks-inside.png)
- [Annie ajándéka](annie-duck-shelter-gift.png)
- [A már birtokolt búvó a boltban](duck-shelter-shop-owned.png)
