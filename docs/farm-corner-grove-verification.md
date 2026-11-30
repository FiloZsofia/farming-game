# Sarokliget és farmbővítési cél – ellenőrzés (2026-11-30)

- A keleti bővítés jobb alsó, a nyugati bal alsó, az északi bal felső sarkában áll a fertőzött rönk. A közös `expansionSites` adatból készül a világ, ütközés, lehelyezési ellenőrzés és térképi jelölés.
- Mindegyik liget a falu meglévő három fafajtáját (`drawWoodlandTree`, 0/1/2) és a meglévő fertőzöttfészek-rajzot használja. Kis aljnövényzet keretezi, a belső telekrész szabadon építhető.
- A korábbi elszórt vörösfenyők és anyagkupacok eltűntek. A régi kupacazonosítók/eltakarítási és helyadataik továbbra is elfogadottak a mentésben, a már kapott nyersanyag megmarad. A dekoráció új helye nem érvényteleníti Sam vagy egy madárodú korábban mentett helyét; Sam kifelé el tud sétálni egy betöltött átfedésből.
- A Farmbővítés kártya leírása pontosan: „Irányonként három ágyásszélességnyi új terület.”
- A „Bővítsd a farmodat” cél a végső kísérleti megfigyelés után látható. Bármely megvett irány teljesíti, a korábbi vásárlások is. A Célok és az aktív céljelző ugyanazt a feltételt használják, fészekre utalás nélkül.

## Ellenőrzés

- `npm test -- --maxWorkers=2`: 99 fájl, 678 sikeres teszt.
- `npm run build`: sikeres.
- Új/módosított regressziók: sarokpozíciók, három meglévő fafajta, korábbi központi helyek szabaddá válása, anyagkupacok visszavonása mentésvesztés nélkül, új dekorációba eső mentett hely visszatöltése és elhagyása, fák a karámon belül, cél megjelenése kizárólag az eddigi történet végén, régi vásárlás jóváírása.
- Natív Chromium/CDP, elkülönített profil és `SaveStore.beginTest()`: mindhárom sarokliget megtekintve, a kártya pontos szövege ellenőrizve; a Célok között megvett területnél pipa, meg nem vett területnél aktív cél látható.

[Északi liget](concepts/farm-corner-grove-north.png) · [Keleti liget](concepts/farm-corner-grove-east.png) · [Nyugati liget](concepts/farm-corner-grove-west.png) · [Tervrajz](concepts/farm-corner-grove-blueprint.png) · [Új cél](concepts/farm-expansion-story-goal.png)
