# Farmjáték – közös játékterv

Ez a dokumentum a tervezés során elfogadott döntéseket rögzíti. A nyitott kérdések és későbbi ötletek nem végleges követelmények. A játék címe még nincs kiválasztva.

Az „Erdőszéli birtok” csak munkacím. Felmerült címjavaslatok: Új gyökerek, Vadvirág, Lombok alatt; még egyik sem elfogadott.

## Alapélmény és platform

- Nyugodt kertészkedés és egy barátságosan elhanyagolt birtok fokozatos újjáélesztése.
- Böngészőben futó játék, GitHub Pagesen megnyitható változattal.
- Később telefonon, érintéssel is kényelmesen használható legyen.
- Irányítható karakter, aki odasétál a tevékenység helyéhez.
- Az első prototípus karakterének méretét és mozgási sebességét a felhasználó megfelelőnek találta.
- A karakter a játék kezdetén a háza ajtajából indul.
- A karakter ugrani is tud; mozgás közben az ugrás kis sebességlöketet ad. A prototípusban Space vagy külön Ugrás gomb indítja; futás Shift lenyomásával.
- Tartós mentés szükséges. Bezáráskor megáll a játékidő; nincs távolléti növekedés.
- Az idő, növekedés, árak és egyéb egyensúlyi értékek menet közben, közös egyeztetéssel alakulnak ki.

## Vizuális irány

- Kevés állandó képernyőgomb: a korábbi Napló, Eladóláda, Bevétel és jobb alsó Művelet/Ugrás/Futás gombok megszűnnek. A házhoz teleportáló próbagombot is eltávolítjuk.
- A tárgyakat közelről E-vel vagy kattintással/koppintással használjuk. Egyetlen Menü mögött van a történet, irányítás és készlet.
- Készletnyitás és -zárás Tab-bal, bezárás Escape-pel is; külön termény- és ültetőanyag-mennyiségek. Betakarítás után a termény itt azonnal látható.
- A gyakran nézett napszak- és goldfelirat nagyobb, hangsúlyos szöveg legyen, mobilon is.

- A játék töltse ki a böngészőablakot, külön szöveges oldalsáv nélkül. A háttértörténet és egyéb szövegek a játéktér fölötti párbeszédablakokban jelenjenek meg. Párbeszéd alatt a karakter nem mozog.

- Részletes 2D pixelgrafika, háromnegyedes felülnézettel: látható épületoldalak és tetők.
- A Chef RPG vizuális referencia, saját megjelenítéssel és világgal.
- Természetesebb karakter- és tárgyarányok; kerülendők a nagy fejű karakterek és túlzottan rajzfilmes formák.
- Gazdag, akár élénk színek a természetesség határain belül.
- Otthonos, meleg fények, kopott fa, változatos növényzet, vidéki anyagfelületek.
- A játék legyen egyszerűbb és áttekinthetőbb a hangulattervnél: ritkább díszítés, felismerhető növekedési állapotok, elkülönülő járható és használható területek.

Elfogadott hangulati referencia: [tavaszi farm-látványterv](concepts/farm-spring-concept.png). Ez generált koncepciókép, nem kész, elemekre bontott játékasset vagy végleges pályaterv. A felhasználható assetcsomagokat és licenceket még ki kell választani, illetve ellenőrizni. A fejlesztés során képi mintákat és képernyőképeket is mutatunk; a GitHubra feltöltött koncepciókép a felhasználónál megnyitható volt, a chaten belüli képmegjelenítés nem működött.

Verandával kiegészített változat: [tavaszi farm verandával és naplóasztallal](concepts/farm-spring-veranda-concept.png). Az eredeti képet összehasonlításhoz megőrizzük.

## Alap főhős megjelenése

- Aktuális felhasználói döntés: az első barna hajú főhős külsejének visszaállítása (`8d40544`), a későbbi arc- és testarány-változtatások nélkül. Az eredeti barna haj, magas lófarok, arc, öltözék és testforma tér vissza; a mostani mozgás és eszközhasználat megmarad. A B tervből készült játékbeli változat elutasítva.

- Felnőtt nő, vékony, természetes testalkattal és barátságos arccal.
- Világos bőr, de nem túl sápadt tónussal.
- Barna haj, a fej tetején induló, magasra kötött lófarok.
- Egyszerű vidéki munkaruha: törtfehér ing, mohazöld nadrág és barna bakancs.
- Természetes arányú, a környezethez illő részletes 2D pixelgrafika.
- A farm koncepcióképein szereplő alak helykitöltő, nem a végleges karakterterv.
- Személyre szabható karakterválasztóról még nincs döntés.

## Helyszín és birtok

- Általános vidéki környezet, konkrét ország vagy régió nélkül.
- Erdőszéli birtok lankás, rétes vidéken, kis tóval.
- A farm biztonságos otthon marad.
- A ház, a tó és a történethez kötődő lezárt épület helye rögzített.
- A hangulatterven látható elrendezés elfogadott: ház bal felül, lezárt melléképület jobb felül, tó jobb alul. Az új veranda miatt ezeket nem helyezzük át.
- A ház bejáratánál kis veranda legyen, asztallal, székkel és az esti napló helyével.
- A többi terület szabadon berendezhető: termőföldek, ösvények, kerítések, dekorációk és későbbi gazdasági épületek.
- Elhelyezéshez háttérben működő négyzetrács, amely építéskor és földműveléskor látszik; a karakter szabadon mozog.
- A birtok nagy része kezdettől bejárható. Gaz, kövek és kidőlt ágak eltakarításával fokozatosan válik használhatóvá.
- A ház közelében kevés munkával kialakítható az első veteményes.

## Farmnév és kezdés

A nyitó történettel közös ablakban a játékos elnevezi a farmját (1–40 karakter). Ez kerül a felső cím helyére és mentődik. A régi mentéseknél is kérünk nevet, az összes korábbi állapot megőrzésével. A névadás közben az idő áll.

## Történet

A játékos már a kezdéskor megtudja, hogy a főhős kutatólaborban dolgozott, elfáradt, és vidéken szeretne új életet kezdeni. A birtok barátságosan elhanyagolt, a kezdésben nincs zombi- vagy horrorhangulat.

A lezárt épülethez odasétálva egyelőre csak kérdőjeles gondolatbuborék jelenik meg; belépni nem lehet. A feloldás időzítése és az épület tartalma még nyitott.

Nem elfogadott történeti tény a korábbi gazda személye vagy a birtok megszerzésének módja. A beszélgetésben felmerült ilyen részletek csak javaslatok.

## Idő és napi ritmus

- Nappal–éjszaka ciklus és évszakok a tervezett játék részei.
- A nappal első 3 percében Délelőtt, második 3 percében Délután felirat jelenik meg.
- Egy teljes ciklus legfeljebb 10 perc aktív játékidő: 6 perc nappal és legfeljebb 4 perc éjszaka.
- Az éjszaka kezdetétől számított 2. percben figyelmeztetés a pihenésre, a 3. percben újabb, határozottabb figyelmeztetés jelenik meg.
- Ha a játékos nem zárja le önként a napot, az éjszaka 3 perc 30 másodperce és 4 perce közötti véletlenszerű időpontban a főhős összeesik a fáradtságtól, majd másnap reggel otthon ébred.
- Az éjszakai összeesés nem jár gold- vagy tárgyvesztéssel. Nem indul automatikusan új reggel az összeesés vagy az önkéntes napzárás nélkül.
- Az éjszakai kialvatlanság külön rendszer a staminától: a nulla stamina önmagában nem okoz ájulást.
- Nem kell minden feladatot minden nap elvégezni.
- Menük és párbeszédek alatt megáll az idő.
- Fokozatos fényváltás jelzi az estét.
- A napot a verandán vezetett esti naplóval zárjuk, majd másnap reggel folytatjuk.
- Az esti naplóval korábban is önként lezárható a nap.
- Az automatikus mentés a nap lezárásától függetlenül is működjön.
- A verandán lévő napló a napzárás és az ahhoz kapcsolódó mentés helye; az automatikus mentéshez nem kell odasétálni.
- A napló pontos kezelése és bejegyzéseinek tartalma még tervezendő.

## Stamina

- A fizikai munka, például ásás, favágás és öntözés energiát fogyaszt.
- A séta és a rendezgetés nem fogyaszt energiát.
- Pihenéssel vagy étellel visszanyerhető a stamina.
- Nulla staminával a karakter tovább sétálhat és rendezgethet, de fizikai munkához előbb energiát kell visszanyernie.
- Nincs ájulás vagy pénzbüntetés a stamina elfogyása miatt.
- A fogyasztás, visszatöltés és pihenés pontos szabályai még nyitottak.

## Növények és kezdőcsomag

Tavaszi kezdés, összesen 12 elültethető növénnyel:

| Növény | Induló mennyiség | Tervezett szerep |
| --- | --- | --- |
| Retek | 4 mag | 3 megöntözött nap után betakarítható |
| Burgonya | 4 vetőgumó | 5 megöntözött nap után betakarítható |
| Borsó | 4 mag | Először 6, majd 3 megöntözött nap után szedhető |

- Földművelés, vetés, öntözés és betakarítás.
- Ha kimarad az öntözés, a növény aznap nem fejlődik, de nem pusztul el.
- Eső általi öntözés felmerült javaslatként; az időjárás szabályai még nincsenek véglegesítve.
- A 3 / 5 / 6 napos, borsónál 3 napos újratermési idő az elfogadott első próba. Hozamok és szezonhatárok később hangolandók; az elfogadott induló eladási árakat lent rögzítjük. A prototípus egy terményt ad betakarításonként; az érett növény nem rohad el.

## Beszerzés és eladás

### Magkatalógus

- A házban elérhető katalógusból rendelhetők magok.
- Fizetéskor levonjuk a goldot.
- A csomag másnap reggel érkezik a postaládába.
- Elfogadott induló darabárak: retekmag 5, burgonya-vetőgumó 10, borsómag 15 gold.
- A csomagot a kapu bal oldalán lévő postaládából kézzel vesszük át. Az át nem vett csomag megmarad; több rendelés összeadódhat.
- Kezdéskor nem szükséges külön bolt vagy falutérkép.

### Eladóláda

- A birtokon lévő eladóládába napközben bármikor betehető, amit el szeretnénk adni.
- A nap lezárásáig a tárgyak visszavehetők.
- Másnap reggel megérkezik a gold és egy rövid elszámolás.
- Elfogadott induló eladási árak: retek 15, burgonya 30, borsó 12 gold/darab. A borsó újravetés nélküli újratermése megmarad.
- A prototípus eladóládája a veranda bal oldalán áll. Közelről E vagy kattintás nyitja. Képes tárgyhelyeken jelennek meg a termények és a darabszámok; kattintás vagy húzás teljes kupacot, Shift+kattintás egy darabot tesz át. A ládából ugyanígy visszavehetők.
- A gold és a függőben lévő eladás mentődik; az önkéntes és kényszerű napváltás ugyanazt az egyszeri elszámolást használja.
- Nem tervezünk rendelőtáblát vagy kötelező terményrendeléseket az alapváltozatba.

## Eszközök, alapanyagok és tárolás

- Induló eszközök: kapa, öntözőkanna, fejsze és csákány.
- Az öntözőkanna a kis tónál újratölthető.
- A gaz kézzel kiszedhető; ágakhoz és fákhoz fejsze, kövekhez csákány kell.
- Fák és ágak fát, feltört kövek követ adnak.
- Ezek később kerítésekhez, ösvényekhez és építkezéshez használhatók.
- Külön tárolóláda az alapanyagoknak és magoknak, az eladóládától jól megkülönböztetve.
- Kezdetben korlátozott, később bővíthető tárolókapacitás.
- A férőhelyek száma, a halmozhatóság korlátai, a bővítési költségek és a hordozható készlet mérete még nyitott.

## Későbbi ötletek – nem az első változat követelményei

- Sok virág beporzókat vonz, amelyek növelik más növények hozamát.
- Madárodú vagy kis kerti tó madarakat vonz, amelyek csökkentik a kártevőket. A díszletként jelen lévő kezdő tó önmagában még nem jelent működő ökológiai rendszert.
- Lezárt épület kulcsának megszerzése, például az első évszak végén; időzítése nem eldöntött.
- Főzetkészítés üsttel és receptkönyvvel, vagy hibrid növények létrehozása egy géppel; egyik irány sincs kiválasztva.
- Ló vagy jármű használata.
- A laboros múlthoz kapcsolódó apokalipszis-történetszál csak lehetőség. A farm biztonságos marad; a harc szükségessége és helyszíne nyitott.

## Technikai irány és fejlesztési dokumentumok

- Javasolt, még nem telepített alap: TypeScript, Phaser és Vite; publikálás GitHub Pagesre.
- Böngészős folyamatok teszteléséhez Cypress a felhasználó választása, Playwright helyett.
- Játékszabályokhoz Vitest a javasolt egységtesztelő eszköz.
- Helyi mentés natív IndexedDB-vel és verziózott mentési formátummal működik; JSON-export elérhető, import még nincs. Részletek a mentési leírásban.
- Az eszközök közötti felhős szinkron nem része az eldöntött alapváltozatnak.
- Elkészítendő dokumentumok: AGENTS.md fejlesztési szabályokkal, vizuális útmutató, részletes játékszabályok és mentési szabályok.
- Fejlesztés közben folyamatos egyeztetés és kérdések szükségesek a még nyitott döntésekről.

## Az első játszható változat javasolt határa

Ez munkajavaslat, nem véglegesített megvalósítási ütemterv:

1. A farm bejárása és karaktermozgatás.
2. Területtisztítás és az alapanyagok gyűjtése.
3. Az induló három növény termesztése és stamina.
4. Eladóláda, gold, magkatalógus és másnapi kézbesítés.
5. Nap–éj ciklus, esti napló és helyi mentés/visszatöltés.
6. Korlátozott kapacitású tárolóláda.

Az évszakváltás, építkezés és tárolóbővítés pontos ütemezése külön döntést igényel. A kezdeti látványterv elfogadása nem jelenti az összes rajta látható tárgy és mechanika vállalását.

### Grafikai frissítés – 2026-10-21

- Egységesebb, részletesebb 2D-s próbagrafika természetes színekkel: textúrázott talaj és ösvény, cseréptető, vakolat, fa veranda és kerítés, rétegzett lomb, növények, víz és tópart. A köveket és ágakat határozott sziluett és árnyék különíti el.
- Az alsó eszközsávban saját rajzú ikon jelöli a kapát, öntözőkannát, terményeket és szedőkosarat. A fejsze, csákány és kéz ikonja a takarítás eszközeit jelöli.
- A grafika saját, programból rajzolt alkotás; nem külső assetcsomag. Még nem végleges látvány. A korábbi verzió külön Git-commitból visszaállítható.

### Napsütés, magtasakok és takarítás – 2026-10-21

- Élénkebb, természetes zöld fű és türkiz tó; nappal meleg fény, vetett árnyékok és vízcsillanások, éjszakára eltűnő napfény.
- Magok/vetőgumók külön tasakikont kapnak a növény képével, a készletben, eszközsávon, katalógusban és a postaládában. A termények eredeti ikonja megmarad.
- Kéz (7): gaz; Fejsze (8): lehullott ág; Csákány (9): kő. Közelről kattintás vagy F. A fák kivágása még későbbi feladat.
- Egy ág egy fát, egy kő egy követ ad a készlet Alapanyagok részébe; a gaz a Gaz alapanyag halomba kerül. Az erőforrások felhasználása még nincs bekötve.
- Elfogadott visszatérés: minden eltakarított gaz, ág és kő két nap után egy véletlenszerű, szabad helyen tér vissza. A régi mentésekben már meglévő föld is védett. Ha nincs alkalmas hely, későbbi reggeleken újra próbáljuk.
- Mobilon az eszközsáv vízszintesen görgethető; számbillentyűs választáskor a kiválasztott eszközhöz görget.

### Szomszéd, madárodú és élőbb farm – 2026-10-21

- Az első napon egy szomszéd sétál be a kapun, és a ház előtt madárodút ad. Ha a játékos távol van, megvárja, illetve E-vel/kattintással megszólítható. Régebbi farmon a következő nappali lehetőségnél pótolja a látogatást.
- Az ajándék egyetlen példányban kerül a készletbe. Tab → Alapanyagok → Madárodú → Elhelyezem; közeli, szabad helyre kattintva kerül ki. A növényeket és az épületeket nem lehet vele lefedni; a visszatérő gaz/ág/kő nem jelenik meg az odú alatt.
- A szomszéd tanácsa a madarak későbbi kártevővédő szerepét vezeti be; tényleges kártevőrendszert és hozammódosítást még nem adunk hozzá.
- A második reggelen egyszer jelenik meg a főhős kedves gondolatbuboréka; ha az odú még készletben van, elhelyezésre bátorít. A második naptól ritkán madarak repülnek át, nappal időnként színes pillangó is. Ezek nem gyűjthető, nem akadályozó hangulati elemek.
- Részletesebb, barátságos arcú női karakter, barna, magasra kötött lófarokkal, törtfehér ingben és mohazöld nadrágban. Külön mozgó lábak, karok és lófarok; futáskor gyorsabb léptek. Az éppen választott kertészkedő eszköz a kézben látszik, sikeres munka közben mozog, öntözéskor vízcseppekkel.
- A gaz külön alapanyag a készletben és a mentésben; felhasználása továbbra is nyitott.
- A tó szabálytalan, kisebb öblökkel tagolt partvonalat kap, a víz ütközési határa ugyanazt az alakot követi.

### Karakter, használati irány és készlet finomítása – 2026-10-21

- Kerekebb fej és test, barna magas lófarok, kedves, csukott szájú mosoly. A karakter mérete és mozgási sebessége nem változik.
- A munkamozdulat a tényleges célpont irányába fordul; a tükrözést és a kéz helyzetét figyelembe vesszük. Az utolsó mag elvetésekor a mozdulat még a magtasakot mutatja, utána a kapa válik aktívvá.
- Kisebb, rövidebb szövegű gondolatbuborék.
- A készlet csak pozitív mennyiségű tárgyakat mutat; az elhelyezett madárodú nem foglal benne kártyát. Az elfogyott mag eltűnik az alsó sávból; átvételkor újra megjelenik. A gyorsbillentyűk számai nem változnak.
- Az odú közelről fejszés kattintással vagy F-fel épségben visszavehető, majd a készletből újra elhelyezhető. A visszavétel előbb mentődik, és csak sikeres írás után tűnik el a világból.
- Éjszaka finoman pulzáló, fénylő szentjánosbogarak repülnek át. Nappal néha madár repül a kihelyezett odúhoz, megpihen a bejáratánál, majd rövid bebújás után ismét kirepül. Az odú eltávolítása vagy az éjszaka megszakítja ezt a hangulati jelenetet.

### Annie, kertészkedési jártasság és saját zene – 2026-10-21

- A főhős puhább, enyhén rajzfilmes testformákat kap. Barna magas lófarka szabadon hagyja a szemét; zöld hajdísz nincs.
- Az üres, felásott föld újabb kapálással visszaegyengethető. A növényt a kapa megóvja; visszavonáskor magot és fejlődési pontot nem adunk.
- A szomszéd neve Annie; bemutatkozó felső felirat: „EGY KEDVES SZOMSZÉD, ANNIE” (pont nélkül) Az inventory Készlet és Ismerősök fület kap; az ajándék átvétele után Annie portréval és rövid leírással megjelenik. Régi mentésben is megmarad az ismeretség.
- A kertészkedés 2. szintje 36 érdemi művelet után érhető el, a kezdő kert rendes gondozásával körülbelül 2–3 nap alatt. Művelet közben öt másodpercre megjelenik a jobb alsó függőleges zöld csík.
- Új föld felásása helyenként egyszer, ültetés, üres vagy beültetett föld öntözése és betakarítás naponta/helyenként egyszer, kézi gazszedés naponta/objektumonként egyszer ad pontot. Az öntözés ültetés előtt is fejleszt; az ugyanazon a napon és helyen ismételt azonos művelet, illetve a ki-be kapálás nem ad ismét pontot. A fejszés és csákányos munka nem része a kertészkedésnek.
- A 2. szint jutalma egyszeri 4 eperpalánta, 4 mézbogyócsemete, 4 áfonyacsemete. Ekkor válik elérhetővé a katalógusban a három ültetőanyag; nem csak a jutalom gyümölcse, hanem a saját termés is eladható.

| Növény | Ültetőanyag ára | Termény eladási ára | Első termés, öntözött nap | Újratermés |
| --- | --- | --- | --- | --- |
| Eper | 20 gold / palánta | 14 gold | 4 | 2 nap |
| Mézbogyó | 25 gold / csemete | 16 gold | 5 | 2 nap |
| Áfonya | 45 gold / csemete | 30 gold | 6 | 2 nap |

- A palánták és csemeték a korábbi magokkal azonos rendelési, másnapi kézbesítési és ültetési folyamatot használják. A bokrok és az eper betakarítás után megmaradnak; öntözés nélkül nincs fejlődés. Az induló zöldségárak nem változnak.
- A zene saját, Web Audio hangszintézissel megszólaló instrumentális kompozíció, pengetős és lágy billentyűs hangokkal, külső hangfelvétel nélkül. Az első felhasználói művelet indítja, Menü → Zene kapcsolja, a beállítás helyben megmarad. Háttérbe kerülő lapon szünetel. A hangzás egyelőre kipróbálandó prototípus.

- A két éjszakai figyelmeztetés 8 másodperces jelenetet kap: rövid olvasási idő után felfelé úszik, a képernyő tetején elhalványul és eltűnik. Új figyelmeztetés újraindítja, napváltás megszakítja; az éjszaka játékmeneti időpontjai nem változnak.

- A visszatérő gaz, ágak és kövek helyét véletlenszerűen választjuk ki, az előző helytől legalább 52 világegységre. A művelt föld, ágyások, ösvények, épületek, tó, kerítés, más tárgyak és a madárodú környezete védett. Az új pozíciók a reggeli mentés részei; betöltéskor nem sorsoljuk újra őket. A kövek ütközése az aktuális helyüket követi, eltakarítás után nem marad láthatatlan akadály.

- A zene alaphangereje kissé erősebb. A menü készletgombja egyszerűen „Készlet”; a Tab gyorsbillentyű megmarad. Annie ismerősök közötti képe ugyanazzal a karakterrajzolóval készül, mint a farmon látható alakja, kalappal és barna kabáttal. A főhős ingének lejtős válla és beszűkülő dereka van, arca keskenyebb, ovális, szeme világos szemfehérjével, íriszével és fényfolttal készül.

- A kertészkedés 2. szintjét középre rendezett, nagy betűs jutalomablak ünnepli hulló virágszirmokkal; a játék az elolvasásáig szünetel. A kapott ültetőanyag azonnal kiválasztható az eszközsoron. A v10 mentésre váltás a korábban tévesen terményként adott jutalom mellé egyszer hozzáadja a hiányzó ültetőanyagot, a meglévő készlet megtartásával. Annie avatarképe az arcát és kalapját mutatja.
- A főhős további megjelenésbeli módosítása előtt külön karakterterven kell megegyezni; a jelenlegi alak nem elfogadott végleges grafika.

- A készlet harmadik füle a Jártasságok. A Kertészkedés kártyán az aktuális szint, haladási sáv és a 2. szintig hiányzó tapasztalatpont látható; 2. szinten a 3. szintig hiányzó pontokat mutatjuk; jelenleg a 3. szint a legmagasabb. A fejlődést adó munkákat és a jutalmat is ismerteti. Az ünneplés csak a tényleges szintlépéskor jelenik meg, a Jártasságok fülön nincs visszanézés. A három fül nyilakkal, Home/End billentyűkkel is kezelhető.

- A három verandaközeli tárgy felismerhetőbb saját rajzot kapott: az eladóláda nyitott belsővel, vastag peremmel, deszkázattal, vasalattal és terményjelzéssel; a magkatalógus növénymintás zöld borítóval és faállvánnyal; a napló nyitott lapokkal, könyvjelzőszalaggal és tollal az íróasztalon. Az interakciós helyek és a működés változatlan.

- Felhasználói kérésre visszavontuk a B főhős első játékbeli változatát, a verandaszéket és a kézben tartott kosár legutóbbi módosítását. A korábban elfogadott eladóláda, magkatalógus és napló részletes rajza megmarad.


## Kertészkedés 3. szint és ültetőanyag-utánpótlás

- Új farm indításakor 100 gold jár. A már létező mentések pénzét nem írjuk át.
- A 3. kertészkedési szint további 36 érdemi művelet, összesen 72 tapasztalatpont után érhető el. Egyszeri jutalma 4 sárgarépamag, 4 salátamag és 4 hagymamag. Mindhárom azonnal kiválasztható az alsó eszközsoron, és rendelhető a katalógusból. A szintlépés középen ünnepelhető csak az elérésekor jelenik meg, és a Jártasságok fülön nem nézhető vissza.

| Növény | Vétel, gold/db | Eladás, gold/db | Öntözött nap az érésig | Újraterem |
| --- | --- | --- | --- | --- |
| Sárgarépa | 10 | 22 | 4 | Nem |
| Saláta | 5 | 12 | 2 | Nem |
| Hagyma | 15 | 32 | 5 | Nem |

- Minden sikeresen kiszedett gaz 25% eséllyel ad egy véletlenszerű, eddig feloldott ültetőanyagból 1–3 darabot. A régebben feloldott növények később is a találati készletben maradnak: induláskor 3, a 2. szinten 6, a 3. szinten 9 típus közül sorsolunk. A tele készlethalmazokat a tárolási korlát miatt kihagyjuk. A találat külön, kicsi, ikonos, enyhén szirmozó értesítésben látszik; nem nyit meg szintlépési ablakot. A gaz eltakarítása és a magtalálat ugyanabban a mentésben rögzül.
- A korábbi mentések v11 formátumra frissülnek: a megszerzett pontok, magok, termények, pénz, rendelések és díszek helyei megmaradnak. A 2. szint jutalma frissítéskor nem ismétlődik.
- A visszaállított, első barna hajú főhős ingujja keskenyebb, vállvonala lejtős; arca és haja megmarad.

Nyitott javaslatok, még nem elfogadott követelmények: kapun túli gyűjtögetős rét; fa és gaz felhasználásával komposztáló készítése; később falusi faiskola és tyúkól.

- A fejlődési jelző mindig az aktuális szinten szerzett pontokat mutatja: a 2. szint elérésekor 0/36-ról indul a 3. szint felé. A mentett összes pont változatlan, korábbi haladás nem vész el. A szám a függőleges csík fölött nagy, világos felirat; pontszerzéskor megugrik és +1 visszajelzés kíséri, a csík finoman megrezdül. Csökkentett mozgás beállításánál nincs ugrás vagy remegés. A Jártasságok fül ugyanezt a szintenkénti haladást és az ültetést is tartalmazó leírást mutatja.


## Kezdőmenü és külön farmmentések

- A játék megnyitásakor Folytatás / Új játék kezdőmenü jelenik meg. A Folytatás az utoljára játszott farmot nyitja meg. A Mentett farmjaid listában farmnév, játéknap, gold és mentési idő látszik; a többi birtok innen nyitható meg.
- Az Új játék a bevezetővel közös névadó ablakot nyitja. A létrehozásig vissza lehet lépni, ilyenkor nem keletkezik új mentés. Az új farm 100 golddal, a kezdő 4-4-4 maggal, 1. nappal, 0 jártasságponttal és újra elérhető Annie-látogatással kezd; a kert, rendelések, készlet és történeti események önállók.
- A meglévő aktív mentés első megnyitáskor a farmok listájába kerül, adatvesztés nélkül. A farmoknak egyedi azonosítójuk és külön előző biztonsági mentésük van. Azonos farmnév sem ír felül másik birtokot. A pillanatnyi állapot a farmválasztó megnyitásakor elmentődik; új farm létrehozása és a váltás atomikusan rögzül. Sikertelen íráskor az eredeti állapot és kiválasztás marad meg.
- Játék közben Menü → Kezdőmenü · Farmválasztás vezet vissza a listához. A kezdőmenüben az idő áll. Farmváltáskor a jelenet teljesen újraindul, így nem maradnak át az előző farm eszközei, madarai, szereplői vagy értesítései. A mentés jelenleg Snapshot v12 formátumú, az IndexedDB adatbázisa továbbra is v1; a farmkatalógus és a farmonkénti mentések külön rekordok ugyanabban a tárolóban.

- A Jártasságok fül nem kínál előnézetet vagy visszanézést az ünneplésekhez. A szint, a haladás és a fejlődés leírása látható.
- Új farm létrehozásakor kizárólag a farm nevét kell megadni, legfeljebb 40 karakterrel. A farmer neve nem választható és nem jelenik meg a farmválasztóban. A korábbi v1–v11 mentések v12-re frissülnek, a meglévő farmhoz nem találunk ki farmernevet és nem kérünk kötelező új névadást. A jártasság, pénz, kert, rendelések és külön farmmentések megmaradnak.

- A felület legutóbbi egyszerűsítése: a mentett farmok kártyáin és a Folytatás gomb alatt nincs farmernév, a kártyákon nincs kertészkedési szint. A Jártasságok fülről az ünneplések visszanézését teljesen eltávolítottuk; az automatikus szintlépési ünneplés megmarad. Új farm indításakor kizárólag a „Farm neve” mező látható és szükséges. A korábban mentett farmerneveket adatvesztés elkerülésére megtartjuk a mentésben, de nem jelenítjük meg; az új farmok farmerneve nincs kitöltve.

### Egyszerűbb készletablak és választható dallam – 2026-10-22

- A Jártasságok fülről lekerül a fejlődést és a 2–3. szint jutalmait részletező három bekezdés; a szint és a haladásjelző megmarad.
- A közös „Tab / Escape: vissza a kertbe” súgó egyik készletfülön sem jelenik meg. A billentyűk továbbra is bezárják az ablakot.
- Az eredeti zene mellé saját, „Réti séta” című instrumentális indie dallam kerül, pengetős hangzással, lágy billentyűkkel és halk ritmussal. A Menü → Dallam mezőben választható, a választás és a némítás helyben megmarad. Külső hangfelvételt nem használ.

### Déli út, erdő és falu – 2026-10-22

- A déli kapun át folyamatosan bejárható út vezet a faluba. Balra tölgyes, nyíres és fenyős erdei ösvény kanyarog; a faluban kövezett tér, szökőkút, padok, virágládák és házak adják a hangulatot. A farm korábbi elrendezése megmarad.
- Elsőként a helyszínek készülnek el: a Faiskola és a Tóparti bolt ajtaján E-vel vagy koppintással lehet belépni, belül sétálni és a pultot megnézni. Vásárlás, gyümölcsfák, haltelepítés és kacsafészek egy későbbi, külön egyeztetett lépés; árak még nincsenek.
- Az erdő négy bokráról bokronként egy áfonya szedhető E-vel, F-fel vagy koppintással, külön szerszám nélkül. A bokrok két nap után újrateremnek. A termés a meglévő áfonyaikon alatt jelenik meg, és a meglévő 30 gold/db áron tehető az eladóládába. A bokrok állapota és a kinti/benti tartózkodási hely is mentődik.
- A farmon történő éjszakai összeesés továbbra is veszteségmentes. A birtokon kívül (erdő, út, falu és üzlet) az összeeséskor 50% eséllyel tárgylopás, 50% eséllyel aranylopás történik. A tárgyág egy véletlenszerű, pozitív darabszámú készletfajtából pontosan 1 db-ot vesz el: nálunk lévő magból/ültetőanyagból, termésből, fából, kőből vagy gazból. Az alap szerszámok és a madárodú védettek; eladóládába tett és postai kézbesítésre váró dolgok nem a nálunk lévő készlet részei.
- Az aranyág legfeljebb 10 goldot vesz el, kizárólag a lefekvés előtti egyenlegből, a másnap érkező eladási bevétel előtt. Üres tárgykészletnél vagy üres erszénynél a kisorsolt ág sikertelen; nem vált át a másik ágra. Reggel pontos veszteséglista vagy „megpróbáltak kirabolni, de nem találtak nálam semmit” üzenet jelenik meg. A hős a ház ajtajánál ébred. Az üzenet elolvasásig mentve marad.
- A mentési formátum v13-ra lép. A v1–v12 mentések továbbra is betölthetők, az új terület állapota alapértékekkel egészül ki. A gyűjtés, ajtón átlépés és napváltás sikertelen mentése nem fogyaszt készletet és nem mozgatja át a hőst.
- A falu és a boltbelsők saját procedurális grafikák. Külső asset vagy új függőség nincs. A szökőkút finom fodrozódása, lassú levélsodródás és esti lámpafény teszi élőbbé a teret.
- A közzétételi workflow Node.js 24-et használó actionökre frissül. A GitHub Actions sárga/várakozó közzététele alatt az élő oldalon még a korábbi kiadás látszik; a sikeres feltöltés nem jelenti önmagában a Pages-közzététel sikerét.

### Falutér, üzletek és új dallam – 2026-10-22

- A két pad a tér északnyugati és északkeleti peremére kerül, ülőfelületével a szökőkút felé. A rajzolás, ütközés és interakció ugyanazokat a helyzeteket és irányokat használja.
- A Tóparti bolt új neve Kertitó Szaküzlet. A tér jobb oldalán, feljebb áll, a tér felé forduló oldalsó bejárattal. A napellenző az ajtó fölé kerül. A faiskola kiállított facsemetéi az ajtó két oldalán lévő bemutatósávokban állnak, a bevezető út szabad.
- A Kertitó Szaküzletben Annie áll a pult mögött. A belső térben különböző méretű akváriumok, tavirózsás dézsa, nád, fészek, merítőháló és tárolóláda látható.
- A faiskolában Leo, a barátságos férfi kertész fogad. Első találkozás után saját, a bolti karakterével egyező arcképpel bekerül az Ismerősök közé. Annie a szaküzletben való első találkozással is megismerhető, a farmon átadott ajándéktól függetlenül.
- Minden üzlet nappal nyitva, a 6. percben kezdődő éjszakától zárva tart. Éjszaka sem billentyűvel, sem koppintással nem lehet belépni. Záráskor a bent lévő látogató a térre kerül; sikertelen mentéskor az átlépés nem történik meg, később újrapróbálható. Mentett éjszakai boltbelsőből folytatáskor is érvényes a zárás.
- A Falu tábla feljebb kerül, az Erdei ösvény táblája az elágazáshoz. Mindkettő tartóoszlopos, fából készült, irányt mutató világobjektum.
- Menü → Dallam: új, vidámabb „Napsütötte reggel” kompozíció. A két korábbi zene megmarad. A választás és a némítás továbbra is helyben tárolódik.

### Elfogadott kertitó-kínálat terve – 2026-10-22

Ezek a következő vásárlási és tóba helyezési fejlesztés szabályai; ebben a változatban a boltokban még nem lehet vásárolni.

| Áru | Vételár | Szerep |
| --- | ---: | --- |
| Tavirózsa | 20 gold | Elhelyezhető tavi növény |
| Nád | 8 gold | Elhelyezhető parti növény |
| Aranyhal | 40 gold/db | A tó halállományának része |
| Ponty | 30 gold/db | A tó halállományának része |
| Vadkacsafészek | 80 gold | Beköltözés után 4 naponta véletlenszerűen 2–4 tojás; eladás 13 gold/db |

- Ikrából a teljes tó háromnaponta összesen egy adagot ad, nem halanként. Az aranyhal és a ponty nem ad különböző ikrafajtát. Hal nélkül nincs ikra. Az adag értéke 1–4 halnál 6 gold, 5–10 halnál 8 gold, 11 vagy több halnál 10 gold.
- A faiskola elfogadott első kínálata: tavasszal ültethető alma-, körte-, szilva- és cseresznyecsemete. A termőidőszak külön kezelendő: cseresznye nyár elején, szilva nyár végén, alma és körte ősszel. A fajlista elfogadva; árak és növekedési idők még nincsenek véglegesítve.

### Külön kirablási értesítés és vizuális reggeli elszámolás – 2026-10-22

- A kirablás vagy rablási kísérlet külön értesítés, eladási sorok és egyenleg nélkül. A főhős előtte mindkét kezét az arcához kapja és egyet ugrik, rövid meglepetéshanggal. A hang a meglévő némítási beállítást követi. Az értesítés csak a játékos továbblépésére zárul be.
- Az eladási összesítő külön, középen jelenik meg, terményikonokkal, darabszámokkal és soronkénti bevétellel. A tegnapi bevétel rövid animációval hozzáadódik a középen mutatott meglévő aranyhoz; a fejléc egyenlege is követi a számlálást. Az ablak az animáció után is nyitva marad: az „Indulhat a nap” gombbal vagy Escape-pel a játékos zárja be; addig a játékidő áll. Üres ládánál is helyes, 0 goldos összesítő látható.
- A játék ideje a reggeli értesítések alatt áll. Csökkentett mozgás beállításnál a számláló animáció nélkül frissül. Hosszú terménylista külön görgethető, hogy az egyenleg telefonon is látható maradjon.
- Az egyenleg jóváírása a napváltás mentési tranzakciójában történik; az animáció kizárólag megjelenítés. A kirablási értesítés és a vizuális elszámolás külön mentett, nyugtázható állapot. Újratöltéskor a még meg nem nézett értesítés folytatható, a bevétel nem íródik jóvá ismét.
- A mentés v14-re lép. A v13-as farmállapot, bokrok és reggeli értesítés megmaradnak, újrabetöltés nem ismétli meg a régi eladási jóváírást. A megváltozott bolthely vagy pad által érintett mentett karakterhely a legközelebbi szabad helyre igazodik, készlet- és aranyvesztés nélkül.


## Vásárlás, gyümölcsfák és kerti tó

- Leo szakállas, barna hajú, barátságos férfi; a portré és a bolti alak ugyanabból a rajzból készül.
- Mindkét üzlet nappal árul. A vásárlás azonnal levonja az árat és a készletbe adja az árut, sikeres mentés után. Tab → Készlet → Elhelyezem; közeli szabad helyre kattintás/F, Escape vagy másik szerszám megszakítja az elhelyezést.
- Egy évszak 15 játéknap; a naptár tavasz–nyár–ősz–tél sorrendben ismétlődik. A meglévő vetemények évszakváltáskor megmaradnak. Korábbi mentésnél az eltelt napokból számoljuk az évszakot; az összes eltelt napot továbbra is a mentés őrzi.
- Mind a négy facsemete tavasszal ültethető, külön öntözés nélkül 15 nap alatt nő meg. A fák nem kerülhetnek útra, veteményre vagy másik fa mellé túl közel. A nyári fák legkorábban a 16. napon teremnek; a beérett termés szedésig megmarad. Újratermési időt a szedéstől számolunk, termés csak a megfelelő évszakban keletkezik.

| Facsemete | Vételár | Hozam | Újratermés | Eladási ár/db | Termő évszak |
|---|---:|---:|---:|---:|---|
| Cseresznye | 300 | 3 | 3 nap | 18 | Nyár |
| Szilva | 270 | 4 | 4 nap | 16 | Nyár |
| Alma | 250 | 3 | 2 nap | 16 | Ősz |
| Körte | 250 | 3 | 3 nap | 16 | Ősz |

- Kertitó Szaküzlet: tavirózsa 20, nád 8, vadkacsafészek 80, aranyhal 40, ponty 30 gold. Tavi növények és halak a vízbe, egy fészek a szabad száraz tópartra tehető.
- Az első hal telepítésétől háromnaponta **a tó összesen egy** ikraadagot ad: 1–4 halnál 6, 5–10 halnál 8, 11 vagy több halnál 10 gold értékben. Az aranyhal és a ponty közösen számít. Korábban keletkezett adag értéke a későbbi telepítéstől nem változik meg.
- A kacsapár a fészek kihelyezésétől számított harmadik nap reggelén költözik be. A beköltözéstől négy naponta véletlenszerűen 2–4 vadkacsatojás keletkezik, 13 gold/db eladási árral.
- A termés, ikra és tojás közelről E/F/Szedés használatával gyűjthető; a tó termékei a partról vehetők fel. A készletből a megszokott eladóládába tehetők, másnap reggel jóváírva. A le nem szedett termékek megmaradnak.
- Új vásárlások és begyűjtött termékek is elveszíthetők a falusi rablásnál; az elhelyezett fa, tóban élő hal, fészek és tavi növény nem a hordozott készlet része. A madárodú és az alap szerszámok továbbra is védettek.
- Mentésformátum v15: v14 migráció megőrzi a farmot, tárgyakat, ismerősöket és függőben lévő reggeli üzeneteket; csak üres gyümölcsös/tó állapotot ad hozzá. Az áthelyezett épületben rekedt régi mentési pozíciót közeli járható helyre tesszük.


## Bővíthető birtok és halanimációk

- A korábbi 800×600-as birtok 1600×960-as területre bővül: balra és jobbra 400, északra 360 egységnyi új, bejárható kert kerül. A ház, tó, lezárt épület, meglévő kert és déli falusi kijárat koordinátái megmaradnak. A kamera követi a főhőst az új részeken is.
- Az új részeken 72, szabálytalan helyen elosztott gaz-, ág- és kőfolt tisztítható meg a meglévő eszközökkel. A megtisztított talaj kapálható, vethető és öntözhető; gyümölcsfa és madárodú is elhelyezhető. A két napos visszanövés a nagyobb telken is működik, és elkerüli a művelt földet, fákat, fészket és más rögzített objektumokat.
- Régi mentésben a korábbi eltakarítások és anyagok megmaradnak; csak az új terület kap új tisztítandó pontokat. A kiterjesztett koordináták, új ültetések és visszanövési helyek menthetők.
- A haltelepítés sikeres mentés után felfelé ívelő karlendítéssel és dobással történik; a hal csobbanással és fodrokkal érkezik a kiválasztott vízfelületre. Az animáció nem fogyaszt további halat; sikertelen mentésnél nincs telepítés.
- Nappal a tóba telepített halak időnként kiugranak a vízből, majd rövid fodrozódást hagynak. Üres tónál és éjszaka nincs ugráló hal; az aranyhal és a ponty színe különbözik. Ez hangulati animáció, nem ad új tárgyat vagy ikrát.

- Annie a pultnál kezdeményezett interakciókor kedvesen megemlíti az ajándék madárodút, ha a játékos már megkapta. A szöveg figyel arra, hogy az odú már ki van-e helyezve, vagy még a készletben van. Az üzletbe belépés önmagában nem indítja ezt a megjegyzést; vásárlás után a vásárlás visszajelzése jelenik meg.


## Üzleti beszélgetések és a tó finomításai

- Az üzletekben a pult előtti interakció a vásárlást nyitja. A kereskedő mellé, a pult bal oldala felől sétálva E/F vagy a szereplőre koppintás külön beszélgetést indít, vásárlási táblázat nélkül. Mind Annie, mind Leo megszólítható; első találkozáskor az ismeretség mentődik.
- Annie korábban elfogadott madárodús mondata megmarad, kizárólag a beszélgetési ablakban. Leo a birtok új életéről és a türelmes növekedésről beszél. Nappali nyitvatartás mindkét interakcióra érvényes.
- A nád leírása: „Később kosárfonáshoz hasznosítható.” Kosárfonás egyelőre későbbi mechanika.
- Leo portréja és a boltban álló alakja hangsúlyosabb állvonalat, részletesebb szemeket, szemöldököt és jól látható, csukott szájú mosolyt kapott; szakálla megmarad.
- A tér cserepes növényei a padok mellé kerülnek, az ülőfelületek szabadok. A tavirózsa bemetszett levelekkel, több sziromréteggel és sárga virágközéppel ismerhető fel.
- A halak telepítés után nem láthatók mozdulatlanul a vízfelszínen. A dobás/csobbanás és az időnkénti nappali ugrás animációi megmaradnak; ikratermelés változatlan.
- A vadkacsafészek kezdetben üres. Mindig a **kihelyezéstől** kell eltelnie három teljes játéknapnak, a vásárlás és a készletben tárolás ideje nem rövidíti le. Példa: 5. napi kihelyezés → 8. nap reggeli beköltözés.
- Beköltözéskor két kacsa repül be a fészekhez, a kamera a tóra fordul; külön reggeli üdvözlő ablak jelenik meg. A felhasználó bezárása után következik a külön eladási elszámolás. A már látott érkezés nem ismétlődik visszatöltéskor; egy függőben lévő érkezés visszanézhető marad, jutalmat nem dupláz.
- Az első 2–4 tojás a beköltözés utáni negyedik reggelen keletkezik, majd négy naponta újra. Eladási ár továbbra is 13 gold/db.
- Mentésformátum v16: a v15-ös halak, növények, holmik, korábban keletkezett tojások és ismeretségek megmaradnak. Már kihelyezett régi fészeknél annak mentett kihelyezési napját használjuk; az érkezés a következő alkalmas reggelen történik. A még készletben lévő régi fészek ugyanúgy csak a későbbi kihelyezéstől számít három napot.


## Betakarításjelzés és beszélő szereplők

- Az érett vetemény apró pöttyét nagyobb, világos aranyszínű, sötét szegélyű, halvány fényudvaros pipa váltja fel. A termő gyümölcsfa is ugyanezt a jelzést kapja. A növekedési és betakarítási szabályok változatlanok.
- Leo haja egységes barna; a korábbi világos hajfoltok és szakállfoltok eltűnnek. Az arc és a csukott szájú mosoly finomabb vonalakat kap.
- Annie és Leo beszélgetése és a pultnál elhangzó kereskedői szöveg portrés beszédpanelben jelenik meg. A név és a portré mellett világos papírszínű beszédbuborék, a portréra mutató nyíl és kézi Folytatás gomb látható. A portré a játékbeli rajzból készül.
- Beszélgetésnél a panel a képernyő alsó részén ül; a pultnál ugyanilyen beszélőfejléc alatt, görgethető kínálattal vásárolhat a játékos. Telefonon a portré kisebb és a szöveg alatta tördelődik.
- Más felületek (készlet, napzárás, elszámolás, menü) megőrzik a saját megjelenésüket; a beszélőjelzés bezárás és újbóli megnyitás után sem ragad rájuk.


## Elfogadott kezdő történet — Sam

Az új farm elnevezésekor és a Menü → Történet felületen az alábbi közös szöveg jelenik meg. A főhős neve Sam. A labor rejtélyének későbbi magyarázata nyitott; a bevezető nem rögzít zombis irányt. A korábbi mentésekből is elérhető a Történet menüpontban, új játék nem szükséges az elolvasásához.

> Sam egy kutatólaborban dolgozott, ahol rovarokon élősködő gombákat vizsgáltak.
>
> Az utolsó hónapokban egy szokatlan minta érkezett a laborba. Az eredmények nem illettek ahhoz, amit addig tudtak. Sam még azelőtt eljött, hogy kiderült volna, mit találtak.
>
> „Szeretném megtudni, képes vagyok-e a saját kezemmel otthont teremteni ezen a helyen.”

- Az összeszedhető ikrát a nyugati sekély vízben, vízinövény szárára tapadó, áttetsző aranybarna ikraszemek csomója jelzi. A korábbi közös, nagy világos kör eltűnik; a gyűjthető kacsatojások külön, a fészekben láthatók. A gyűjtés, érték és termelési ütem változatlan.


## A játszható változat vége

- A jelenlegi változat az első tavasz 15. napjáig játszható. A naplóval lezárt utolsó nap és az éjszakai összeesés is a fejlesztés végéről szóló üzenetre vezet, a nyár nem indul el.
- A 15. nap végállapota mentődik, a következő nap növekedése, rendelései, termelése és eladási elszámolása nem fut le előre. A ládába tett termény, holmik, pénz és minden elért eredmény megmarad a későbbi folytatáshoz. A lezárt napot a meglévő óraformátum teljesen eltelt napként őrzi, új mentésverzió nélkül.
- Visszatöltéskor ugyanez a végüzenet jelenik meg. A játékos a farmválasztáshoz térhet vissza, másik vagy új farmot indíthat, illetve letöltheti mentését. Escape nem indítja tovább a lezárt napot.
- A korábban már nyárba vagy későbbre jutott mentéseket nem tekerjük vissza: megnyitásukkor ugyanez a fejlesztési határ fogadja a játékost, az eredeti adatait megőrizve.

- A bevezetőből eltűnt az „EGY ÚJ KEZDET” és a „Végre megérkeztem.” címsor. A farmnév mezőben nincs helykitöltő, a „Farm neve” címke megmarad. Az indítógomb felirata „Tovább”. A Történet menüpont ugyanezt a cím nélküli bevezetőt mutatja.

- A fejlesztési határ véglegesített üzenete: „FOLYTATÁS KÖVETKEZIK” / „Itt tart most a történet.” / „Elérted a játék jelenlegi változatának végét. A történet egy későbbi frissítésben folytatódik, de addig is szabadon gondozhatod a farmodat. Köszönöm, hogy játszottál! 🙂”


## Farmtörlés és a saját tesztfarm

- A kezdőmenüben nincs „JÓ ITT LENNI” felirat.
- A mentett farmok mellett Törlés gomb jelenik meg. Előbb külön megerősítő ablakban látszik a farm neve és a kért figyelmeztetés: „Biztosan törölni szeretnéd ezt a farmot? A farm törlés után nem visszaállítható.” Alapból a Mégse kap fókuszt; Mégse/Escape semmit nem töröl.
- Megerősítéskor csak az adott farm és saját biztonsági mentése törlődik, egyetlen adatbázis-tranzakcióban. A többi farm változatlan marad. Aktív farm törlésekor az aktív/biztonsági másolat aliasai is eltűnnek; a játék farmválasztásra tölt újra, nem hozza vissza a törölt farmot. Az utolsó farm is törölhető, utána új játék indítható. Sikertelen tranzakció esetén a teljes farm és a lista megmarad.
- Az **Erdőszéli birtok** nevű farm a felhasználó tesztfarmjaként továbbjátszható a tavasz után is. A kivétel a farm nevéhez kötött (ékezetes név, kis/nagybetű és szélső szóköz normalizálásával), tehát minden ilyen nevű mentésre érvényes. Más farmokon a 15 napos korlát marad. A tesztfarm pénze, készlete és kertje megmarad. A naptárra vonatkozó későbbi pontosítást és a v17 történeti bővítést az alábbi fejezetek rögzítik.

## A faliméhek nyomában — a gépjavításig

- A **„Fedezd fel, mit rejt a lezárt melléképület”** cél csak Leo kulcsának átvételekor jelenik meg a képernyőn és a Célok fülön. Az első naptól és a megfigyelés elmesélése előtt még nem látható. Nem kap külön belépési vagy redőnyös útmutatást.
- Az 1. napon, Annie ajándékának átvétele után Leo besétál a farmra. Beszélgetéskor 6 tasak vadvirágmagot ad. Ha a nap kimaradt, a következő nappali alkalommal várja a játékost; a régebbi tesztmentésekből is elkezdhető a történetszál.
- Leo: „Tavaly ilyenkor sok szarvas faliméh járt a csemeték virágaira. Idén eddig alig láttam belőlük. Nálad megfordultak?” A választott, valós faj a **szarvas faliméh (Osmia cornuta)**, sötét fejjel és rozsdabarna potrohhal. Fontos tavaszi gyümölcsfa-beporzó. A történet helyi megfogyatkozást mutat, nem állít általános veszélyeztetettséget vagy bizonyított gombás fertőzést.
- A virágos feladat külön cél, nem árulja el, hogy a kulcshoz vezet. A vadvirágmag a készletből és az alsó eszközsávból ültethető, üres felkapált földbe. Ültetéséért jár kertészkedési pont. **3 megöntözött nap** után virágzik, nem kell újravetni. A történeti virágos kert nem kapálható ki véletlenül.
- Mind a hat virág kivirágzásának napján, a megfigyelési cél megjelenésekor nappal már ott van a megfigyelhető vadméh; nincs további egynapos várakozás. Közelről, külön E/F/buborék interakcióval figyelhető meg. A napló megőrzi a fajt, a napot és a látogatott vadvirágokat. Egy példány megjelenése nem jelenti az állomány helyreállítását.
- A megfigyelésről Leónak a boltban, külön beszélgetésben lehet beszámolni. Ekkor adja át az előző gazdától rábízott melléképületkulcsot.
- A melléképület önálló bejárható belsőt kapott. Először sötét: fel kell húzni a redőnyt. A munkapad és a megkopott jegyzet külön megvizsgálható; a nagy, rozsdás berendezés tartályához, csöveihez, szűrőjéhez és hűtőspiráljához külön oda lehet lépni. A redőny és a vizsgálatok állapota mentődik.
- A gép megvizsgálása után javítási cél jelenik meg. Mind a négy alkatrészt meg kell vizsgálni a javítás előtt. Anyagszükséglet: **35 fa, 30 kő, 18 ócskavas, 1 rézcső, 1 üvegedény és 1 lenszövet**. A javítás egyetlen mentési művelettel, pontosan egyszer fogyasztja el ezeket.
- Kilenc, a kibővített birtokon elhelyezett fémhulladék-kupac egyenként 2 ócskavasat ad; a régi szivattyúból 1 rézcső nyerhető. Annie az üvegedényt, Leo a lenszövetet történeti beszélgetésben adja. A korlátozott történeti készlet és a kulcs nem vész el az éjszakai eseményben, hogy a történet ne váljon teljesíthetetlenné. A fa és a kő továbbra is a szokásos készlet része.
- Javítás után kiderül: **növényi kivonatkészítő berendezés**, tartállyal, csövekkel, szűrővel és hűtőspirállal. A kivonatok és receptek még nincsenek megvalósítva. A gombák szerepe és az élővilág helyreállításának későbbi módja nyitott.
- Mentésformátum **v17**: a v16 farm adatai megmaradnak, külön történeti állapottal bővülnek; a javított gép, a megfigyelés, a felvett tárgyak és az elhasznált anyagok újratöltéskor sem ismétlődnek.

## Tesztnaptár, napi kacsatevékenységek és az erdő

- Az „Erdőszéli birtok” tesztfarmon a kijelzett dátum és az évszakhoz kötött szabályok mostantól mindig **Tavasz 15. napja** szerint működnek. A belső nap számlálója tovább halad: a növények nőnek, a gaz visszanő, a rendelések, ikrák és tojások a szokásos időközönként érkeznek. A meglévő kert és készlet nem áll vissza. Más farmokon a tavasz végi fejlesztési határ változatlan.
- A beköltözött két vadkacsa reggel a parton keresgél, napközben úszik, tollászkodik, majd éjszakára a fészekhez tér pihenni. Folyamatos mozgás és vízgyűrűk, finomabb tollminták és arc szerepelnek; az érkezés és a tojások üteme változatlan.
- Az Erdei ösvény körül többféle sűrűbb facsoport és egymás mögötti lankák erősítik az erdei hangulatot. A törzsek kerülik az ösvényt és a bogyós bokrokat. Új törzsre eső régi mentési pozícióból a hős közeli szabad helyre kerül, tárgyvesztés nélkül.
- A grafika saját Phaser-rajz, új külső asset vagy függőség nélkül.

## Célok és a vadvirágok gondozásának visszajelzése

- Az alsó eszközsáv felirata egyszer szerepel: „Vadvirág magok”.
- A képernyőn megjelenő önálló célok mindegyike gondolatjellel kezdődik; a lezárt melléképület és a virágos feladat elkülönül.
- Tab → **Célok**: negyedik fül a Készlet, Ismerősök és Jártasságok mellett. A teljesített lépések megmaradnak, díszített pipával. A teljesítések a meglévő mentett történeti állapotból következnek, új mentésformátum nélkül. Tab és Escape innen is bezár.
- A gondozás kijelzett, három napos számlálója a mai öntözést is beleszámítja, amint mind a hat virág megkapta az adott gondozási napot. A tényleges növekedés továbbra is napváltáskor történik. A mai öntözött virágok darabszáma nem jelenik meg.
- A méh megfigyelésének célja rövid marad; nincs hozzá feltételeket magyarázó szöveg. A megfigyelési mechanika nem változott.

- A melléképület célja a kulcs átvétele és a redőny felhúzása után is változatlanul „Fedezd fel, mit rejt a lezárt melléképület”. Sem a HUD, sem a Célok fül nem ad hozzá belépési, redőnyös vagy gépvizsgálati útmutatást.

## A műhely vizsgálatának egyszerűsítése és tárgyikonok

- A szűrőház, hűtőspirál és csőhálózat megvizsgálása csak az adott tárgy szövegét mutatja. A szűrőház leírásából eltűnt a „Leo és Annie talán tudnak segíteni.” mondat.
- Az anyagszükséglet és a javítás gombja csak az üstszerű tartálynál jelenik meg. A „Megvizsgált géprészek: … / 4” számláló külön, lejjebb kerül, elválasztva az anyaglistától. Nincs hozzá vizsgálatra felszólító útmutatás.
- A beszerzési helyek és szereplők felsorolása sem a vizsgálati ablakban, sem a célok között nem jelenik meg. A javítás céljához nincs gyűjtésre felszólító magyarázat; a HUD anyagai előtt gondolatjel áll.
- A javítás gombja hiányzó anyaggal is megnyomható. Ekkor az ablakban „Nincs nálad elég nyersanyag.” figyelmeztetés jelenik meg, anyaglevonás nélkül. A sikeres javítás feltételei változatlanok.
- Az ócskavas, rézcső, üvegedény, lenszövet és melléképületkulcs saját, a meglévő készletgrafikához illő SVG-ikont kapott. Saját rajzok, külső asset nélkül.

## Tavaszi időjárás és a célok tömörítése

- Az időjárás 20 napos ciklusa véletlen sorrendben **16 napos, 2 felhős és 2 esős napból** áll (2026-12-04-i módosítás). A farm saját sorsolási magja a mentésbe kerül; frissítés és visszatöltés nem sorsolja újra. Régi mentés az első betöltéskor egyszer kap saját magot. Ez a v17 formátum visszafelé kompatibilis, opcionális bővítése.
- **Napos:** meleg fény, több látható lepke/beporzó. **Felhős:** lágyabb fény és lassan mozgó felhőárnyékok. **Esős:** saját szintetizált esőhang, esőcsíkok, gyűrűk a tó vizén és nedves föld. Az épületek belsejében nem esik az eső.
- Az eső megöntözi az üres felkapált földet, a veteményt és a vadvirágok földjét is, beleértve az esős napon újonnan felkapált földet. Nem ad külön növekedési bónuszt vagy jártasságpontot: a kézi öntözést helyettesíti, a fejlődés továbbra is egyszer, reggel történik. Száraz napon a következő napi földet újra öntözni kell.
- **Nincs másnapi időjárás-előrejelzés.** Csak a mai állapot látszik a dátum mellett. Vihar, terméskár és új nyári mechanika nem került bevezetésre.
- Az Erdőszéli birtok tesztfarm belső napjaihoz kapcsolódik az időjárás; a kijelzett Tavasz 15. változatlan. Minden következő 15 belső nap ugyanilyen arányú, új sorrendet kap. Más farmokon a fejlesztési határ változatlan, a lezárt állapot nem fejlődik tovább.
- A javítási cél nyersanyagai fekete pöttyös listában, normál sorközzel jelennek meg. A „Vadvirág magok” felirat két sorra törik, a gomb szélessége megegyezik a többi eszközével.
- Ellenőrzés: 206 egységteszt, build, valamint közvetlen Chromium-ellenőrzések a három időjárásra, visszatöltésre, esős öntözésre és napváltásra. A Cypress futtató binárisa hiányzik a környezetből; a Cypress-esetek kiegészültek, de itt nem futtathatók.
- A Menü és más játékablakok bezárásakor a billentyűzet fókusza visszatér a játéktérre. A Space azonnal ugrást indít; nem aktiválja újra a korábban fókuszált Menü gombot. Bezárógombbal és Escape-pel is ellenőrizve.

## Eszközmozdulatok, háromnapos visszatérés és gépjavítási ünneplés

- A fejsze, csákány és kapa a vállból induló magas emelést, rövid megtartást, gyors célzott lecsapást és visszarendeződést kapott. A kar nem ugrik többé a csípőhöz, és nem nyúlik meg. A főhős korábban visszaállított külseje megmarad.
- A mozdulat ideje változatlanul 0,52 másodperc; a találat a mozdulat 60%-ánál történik. A mozdulat közben a hős megtámaszkodik, utána a lenyomva tartott irányra azonnal továbbindulhat. A találati képkockán tűnik el a tárgy és jelenik meg a forgács, kőszilánk vagy földhatás. Az öntözés és a kézi munka kíméletesebb mozdulatot használ.
- A készletet érintő mentés előbb sikeresen befejeződik; az animáció és a részecskék nem adhatnak újabb jutalmat. A napváltás megszakítja a régi mozdulatot, miközben a már megszerzett tárgyak megmaradnak.
- A kövek, ágak és gaz mostantól **3 játéknap után** térnek vissza, továbbra is üres helyre. Az ócskavas-kupacok is 3 nap után újra gyűjthetők. A felvételi napjuk mentődik; a régi, dátum nélküli felvételeknél az új szabály bevezetésekor aktuális nap lesz a kiindulás. A szivattyú történeti rézcsöve egyedi marad. A termesztett és erdei növények növekedési/újratermési ideje nem változott.
- Futásjavítás: a párbeszédablak törölhette a Phaser Shift-állapotát, miközben a játékos fizikailag továbbra is lenyomva tartotta. A Shiftet külön, a párbeszédek alatt is követjük. Felengedéskor, fókuszvesztéskor és elrejtett lapnál megszűnik a futás; mindkét Shift használható.
- A javításra váró kivonatkészítő látványosan romosabb: rozsdafoltok és repedés a tartályon, sérült tartóbak, megszakadt csövek, hiányos szűrő, elmozdult és hiányos spirál, üvegszilánkok. A négy vizsgálható rész továbbra is felismerhető. Javítás után ép csőhálózat, rendezett spirál, szűrő, üvegedény és új kőalap látszik.
- A sikeres javítás ablakának hátterében finom cseresznyevirág-szirmok hullanak. A következő párbeszédbe nem kerülnek át, és csökkentett mozgás beállításnál nem animálódnak.
- Ellenőrző képek és a játékban megjelenített mozdulatfázisokból összeállított GIF-ek a `docs/concepts` mappában találhatók. A Cypress-esetek a visszatérésre, Shift-kezelésre és az egyszeri gyűjtési jutalomra is frissültek; a futtató binárisa ebben a környezetben továbbra sem érhető el.

### A régi műhely külseje
- Megtartott hely és bejárat; kő lábazat, kopott faburkolat, enyhén aszimmetrikus, részletes cseréptető, kevés moha, eresz és lefolyó.
- Vaskilincs, kulcslyuk, kopott küszöb, sarokban borostyán, a bejárat mellett agyagcserepek. A redőnyös ablak kívülről is követi a benti redőny állapotát.
- Oldalsó falilámpa: alkonyattól fokozatosan erősödő, meleg fény a lámpás körül és a talajon. A mentések és az interakciók változatlanok.
- Saját, programmal rajzolt grafika. Ellenőrző képek: `docs/concepts/workshop-exterior-day-final.png`, `workshop-exterior-open-final.png`, `workshop-exterior-night-final.png`.
- A képernyőn követett célok fekete pöttyöt kapnak a gondolatjel helyett. A megfigyelés elmesélésének célja csak „Meséld el Leonak a megfigyelésedet”; a Leo mellé lépést magyarázó mondat törölve a képernyőről és a Célok fülről. A cél megnevezése nem tartalmazhatja a megoldás részletes útmutatóját.

### Nagyobb épületek, két redőny és műhelytakarítás
- A melléképület külseje kb. 23%-kal nagyobb, ugyanahhoz a bejárathoz igazítva; ütközése és esti lámpájának fénye követi a méretet.
- Belül a meglévő bal felső ablak megmarad. Az ajtó jobb oldalán belül is ablak van; a takart első falból csak keskeny ablakrész és párkány látszik. Új felfedezéskor mindkét redőnyt külön kell felhúzni, egyenként világosítják a helyiséget. A gép részei a teljes világosságban vizsgálhatók.
- A korábbi mentésben már feltárt műhely második redőnye is nyitott marad. Az új állapotok opcionális, visszafelé kompatibilis mentésmezők.
- A javítatlan műhelyben három kézzel leszedhető pókháló van. Kéz eszközzel, közelről E/F vagy a művelet indításával eltávolíthatók; leszedésük mentődik és nem térnek vissza.
- A lakóház is kissé nagyobb lett, külön szélesebb és mélyebb verandával, széles lépcsőkkel. Törtfehér vakolat, kő lábazat, részletes cseréptető, téglakémény, fa ablakkeretek, mohazöld spaletták, virágos ablakládák, eresz, kopott lábtörlő és sáros csizma díszíti. Az ajtó melletti lámpás este meleg fényt ad. A napló és a magkatalógus megközelítése megmarad.
- Ha egy korábbi mentésben a játékos helyét az épületek új széle elfoglalná, betöltéskor eléjük kerül; készlete és farmja megmarad.
- Saját rajzolt grafika. Képek: `farm-home-larger-day.png`, `farm-home-larger-night.png`, `workshop-larger-exterior.png`, `workshop-two-shutters-dark.png`, `workshop-two-shutters-partial.png`, `workshop-two-shutters-open.png`, `workshop-cobweb-cleared.png` a `docs/concepts` mappában.


### Épületjavítások és bejárható otthon
- A lakóház teljes homlokzata nagyobb lett (az eredeti szélesség 135%-a), külön, alacsonyabb előtetővel a veranda felett. Az ablakládák az előtető fölött, a magkatalógus a veranda jobb oldalán, az eladóláda az oszloptól balra, szabadon áll. A két falilámpa a homlokzat két szélén van.
- A műhely külseje az eredeti 150%-a lett; a bejárat horgonya megmarad, az ütközés és lámpafény követi a méretet.
- Az E-s pókhálós interakció automatikusan kézzel történik, nem igényli a Kéz eszköz előzetes kiválasztását. Eltávolítása továbbra is végleges.
- A futás fizikai billentyűállapotot követ a párbeszédek és átmenetek alatt is. Monoton eltelt idővel mozog, legfeljebb 100 ms-os lépést kezel, kis ütközésvizsgáló részlépésekkel; lassabb képkockák után sem vész el a mozgásidő.
- A ház ajtajánál E-vel vagy az ajtóra kattintva be lehet lépni. Egyszerű belső: ágy, könyvespolc könyvekkel és jegyzetekkel, utazótáska, dobozok, szőnyeg, ablak és függöny. A könyvespolc és a táska megvizsgálható. Első belépéskor Sam gondolata: „Még elég üres. Idővel szeretném igazán otthonossá tenni.”
- Az ágy a későbbi döntés szerint E-vel vagy kattintással reggelig pihenést és napzáró mentést indít, a verandai napló mellett. A rövid jelenetben Sam a takaró alatt alszik, felette Zzzz látható. A mentés továbbra is automatikus. A ház a biztonságos farm része, nincs kirablás; a belső helyzet és az első látogatás mentődik, korábbi farmok kompatibilisek.
- Ellenőrizhető képek: `farm-buildings-separated-day.png`, `farm-buildings-separated-night.png`, `home-interior-first-entry.png`, `workshop-window-right-cutaway.png`, `workshop-web-e-fixed.png` a `docs/concepts` mappában.
- Ellenőrzés: 217 egységteszt és build sikeres. Közvetlen Chromium-ellenőrzés: E-s pókhálószedés kapa mellett és újratöltés; házba be-/kilépés, benti mentés, könyvespolc, dekoratív ágy és verandai napló; séta/futás a műhelyben és folyamatos Shift a kilépésnél. 600 ms alatt kb. 62 egység séta és 100 egység futás; kilépés után 250 ms alatt kb. 45 egység futás, késleltetés nélkül. A Cypress tesztek igazítva az új helyekhez, de a futtatást a környezetben hiányzó Cypress bináris blokkolja.

### Mentés betöltése épületváltozás után és veranda arányai
- A mentett kerti dekorációk (eltakarított és aktív gaz, ág, kő) pozíciója és a madárodú is érintett lehet az új épületkontúrokban. Betöltéskor csak az újonnan elfoglalt sávok tárgyai kerülnek közeli, szabad helyre, a készlet, gyűjtési napok, növények és haladás megtartásával. A nyers eredeti mentés a tárhelyen a sikeres további mentésig érintetlen marad. Korábbi fájlformátumok frissítése után is lefut az elrendezés helyreállítása.
- Ha a betöltés továbbra is hibás, az eredeti aktív mentés, biztonsági másolat és kiválasztott farmrekord az „Eredeti mentés letöltése” gombbal kimenthető. A letöltés nem ír az adatbázisba.
- A veranda tetője magasabban, a két ablak spalettái között fut; az oszlopok különítik el az alacsonyabb járófelülettől. A virágládákat és a tető vonalát egymástól elválasztottuk.
- Az ágyások szélesebb földszegélyt, magasabb fa oldalfalat, szegeket és talajárnyékot kapnak. Az ösvény és a mentett ültetések helye megmarad; a művelési szabályok nem változnak.
- Képek: `docs/concepts/farm-porch-raised-roof-and-planters.png`, `docs/concepts/farm-porch-raised-roof-night.png`.

### Hátrébb helyezett lakóház és otthoni textilek
- A teljes lakóház, az esti fali fények, a verandai napló, az eladóláda és a magkatalógus 48 világponttal északabbra került. Az ajtó interakciója, a reggeli indulás, a belsőből való kilépés és az ösvény rövid bekötése együtt követi az elrendezést.
- Az előtető alsó éle az ajtó teteje fölött fut, a teljes ajtó látható. A csizmák a ház falánál, az ajtótól balra vannak, a lépcsőt szabadon hagyva.
- A kinti szőnyeg narancssárga, rojtos széllel. A benti szőnyeg élénkebb türkiz alapot, meleg szegélyt és szőtt mintát kapott.
- Az ágy mellé fiókos éjjeliszekrény és textilbúrás lámpa került. A lámpa alkonyatkor fokozatosan meleg fényt ad; az ablakból érkező nappali fénysáv ezzel párhuzamosan elhalványul, éjjel eltűnik.
- Az ágy továbbra sem ad mentési vagy napzárási lehetőséget. A régi mentésben az új éjjeliszekrény helyén álló játékos közvetlenül mellé kerül, a farm tartalma megmarad. Az ajtó és a napló közül az E a közelebbire hat.
- Ellenőrizhető képek: `farm-house-setback-orange-rug.png`, `farm-house-setback-night.png`, `home-colourful-rug-bedside-day.png`, `home-colourful-rug-bedside-night.png` a `docs/concepts` mappában.

### ESC-kezdőmenü, verandai igazítás és rajzolási terhelés
- Játék közben az ESC a kezdőmenüt nyitja, onnan újabb ESC a kiválasztott farmra tér vissza. Gyors második lenyomás esetén a mentés befejezése után záródik a menü; a lenyomva tartott billentyű nem villogtatja. Más megnyitott ablakban (pl. Készlet) továbbra is csak azt az ablakot zárja. Farm nélkül a kezdőképernyő megmarad, a névadás és a fejlesztési végpont védelme változatlan.
- A menü címe egyelőre „Kezdőmenü”; ez nem végleges játékcím. A „Farmválasztás” kiegészítés törölve a menügombból, a végpont visszatérő gombja is „kezdőmenü” megnevezést használ.
- A verandai napló kicsit jobbra és feljebb került, a veranda járófelületének közepe felé, az oszlop mellett szabad hellyel. Az ágyásokba lógó oldalsó kerítés és a hozzá tartozó gyűjtögetési kizárási sáv törölve.
- Az éjjeliszekrény a lámpával együtt 12 világponttal feljebb került. Az éjszakai fény és az ütközés követi, a régi mentésben érintett játékospozíció helyreállítása továbbra is működik.
- Teljesítmény: a farm statikus talaja és a falu rajza egyszer eltárolt képréteg; a kerti takarításkor és kapáláskor csak a változó réteg frissül. A boltok háttere is eltárolt kép. A nem látható benti helyszínek és bolti szereplők nem kerülnek rajzolásra. Az ismétlődő esőhang-beállítás csak állapotváltáskor ütemeződik, a célok második, képkockánkénti fölösleges frissítése kikerült.
- Azonos helyi Chromium-mérésben a medián képkockaidő 83,4 ms-ról 33,4 ms-ra, a 95. percentilis kb. 100 ms-ról 50 ms-ra csökkent; részletek: `docs/performance-rendering.json`. A mérés nem ígér azonos sebességet más hardveren.
- Képek: `farm-escape-start-menu.png`, `farm-journal-and-open-beds.png`, `home-bedside-raised-night.png`, `village-cached-square.png`, `cached-nursery-interior.png`, `cached-fishShop-interior.png` a `docs/concepts` mappában. Böngészőben ellenőrizve: ESC, gyors dupla ESC mentés alatt, ismétlés, szünetelő idő, Készlet bezárása, napló, takarítás/kapálás és visszatöltés, falu és mindkét bolt, éjjeli lámpa.

## Elfogadott bővítés: erdei mintavétel, 0-tól induló jártasság és tárolás

Ez a rész felülírja a korábbi szintszámozást. Sam 0. kertészkedési szintről indul. Az 1. szint 36 új pont után 4-4 eper-, mézbogyó- és áfonyaültetőanyagot és katalógusfeloldást ad; a 2. szint további 44 pont után 4-4 sárgarépa-, saláta- és hagymamagot, valamint katalógusfeloldást. A 3. szint további 52 pontnál (összesen 132) a tárolóláda tervrajza. A későbbi 4. szinthez 60 új pont tartozik majd; jutalma még nincs meghatározva, ezért nincs megnyitva. A maximumon nem gyűlik pont. A régi jutalmak és készletek megmaradnak; a korábbi 72 pontos maximum az új 2. szint elejére (80 összpont, 0/52) kerül, többletpont nélkül.

A hátizsák 16 rekeszes, halmonként 99 darabbal; az eszközök és történeti kulcs/minta/tervrajz külön vannak. A régi túlméretes készletet nem töröljük: új rekeszt csak helyfelszabadítás után lehet elfoglalni. A szintjutalom helyhiány miatt át nem vett része külön megmarad, a Készletből később átvehető. A betakarítás, vásárlás és gyűjtés mentés előtt ellenőrzi a helyet. Tárgyak földre dobása nincs.

A láda 24 rekeszes, 99 darabos halmokkal, 20 fa és 5 ócskavas árán elkészíthető a házban vagy a műhelyben. A Készletben elkészített láda közeli szabad helyre kattintva tehető a farmon vagy a házban. E/buborék megnyitja; kattintás teljes halmot, Shift+kattintás egy darabot mozgat. Csak üresen vehető fel és helyezhető át. Több láda készíthető. Az eladóláda ettől külön marad.

Az erdő balra bővül: napos, köves gyógynövényes erdőszél; kopott pihenőpad; patak és pallóhíd; domboldalak közti szűk átjáró; árnyas fészkes fatörzs. Vadkakukkfű, lándzsás útifű és csalán gyűjthető, 3 napos újraszedhetőséggel, 4 gold/darab árral. Az erdőszéli pihenőnél egy lehullott ágból Sam túrabotot igazít magának.

Az átjárót indagubanc, a belső részt két spórapamacs védi. Ezek fiktív ellenfelek; jelenlétük nem bizonyítja a méheket érintő gombafertőzést. F/kattintás botütés, Space ugrással kitérés. Sam 5 életerővel indul, találatonként 1-et veszít; a jelzett támadásokat ki lehet kerülni. Vereségnél hazakerül, tárgy- és aranyveszteség nélkül. Az ellenfelek legyőzése megmarad; az átjáró nem zárul vissza. A farmon nincs harc.

A harc után az elhagyott fatörzs felnyílt fészekjáratából mintát vehetünk. Az ép, sárral lezárt járatokat nem bolygatjuk. A javított műhely munkapadján Sam saját mikroszkópja jelenik meg. A fókusz interaktívan állítható; Sam gombafonalakat lát, de sem a fajt, sem az oksági kapcsolatot nem állapítja meg. A megvizsgált minta levéllel a postaládából elküldhető a korábbi laboros kollégának. A történeti szakasz a küldésig tart; a válasz és a kivonatos kísérlet későbbi folytatás.

A menü neve Főmenü, a két magyarázó bekezdés kikerül. A melléképület két oldalán álló rövid kerítések megszűnnek, a visszanövés sem kezeli őket foglalt helynek.

### Megjelenési pontosítások

A tárolóláda receptje és az Elkészítem/Elhelyezem művelet külön Tervrajzok fülön szerepel. A recept két adata: 24 rekesz; 20 fa + 5 ócskavas. Elkészítése nincs helyszínhez kötve. A 3. szint jutalmánál is hullanak cseresznyevirágszirmok. A Készlet kártyáin csak tárgynevek vannak, ár és magyarázó típusmegjelölés nélkül; a mennyiségek külön jelvények. A fészekminta saját, üreges fatörzset idéző ikont kap. Az életerő a bal felső részen jelenik meg, a közeli ellenfél neve a külön alsó állapotsorban olvasható. A falu és az erdő egyetlen, közös talajréteget és azonos farajzolást használ, összekötött ösvénnyel. A patak íves medret, kavicsos partot és vízcsillanásokat kap; a fészkes fatörzs kérget, évgyűrűket és lezárt/nyitott fészekjáratokat.

A vizsgálati eredmény „Vajon ezek okozták a bajt…” kezdetű, a „De” nélkül. A levél címzettje Noah, Sam fiatal, szőke, jóképű korábbi laboros kollégája. A postaládánál a címke: „KORÁBBI KOLLÉGÁMNAK, NOAH-NAK”. A minta elküldése után Noah portréval megjelenik az Ismerősök között; ezt a meglévő elküldési állapot jelzi, így a korábbi mentésekben elküldött levél is feloldja. A túl homályos mikroszkópképnél a Megvizsgálom gomb inaktív marad.

A mikroszkópos eredmény utolsó mondata: „Elküldök egy mintát a korábbi kollégámnak, Noah-nak.”

### Erdei átjárók, ismétlődő harc és tárolóláda – pontosítás

A láda az épületek közelében és az ösvények mellett is elhelyezhető; a korábbi nagy távolsági védősávok helyett a tényleges tárgyalaprajz, az ajtók, a veranda oszlopai, a növények és a víz maradnak védettek. A tároló mindkét oldalán egyforma kártyák vannak, minden tétel saját ikonnal, tárgynévvel és külön mennyiséggel.

Az erdő északi háttere a farm bal szélén túl is részletes, a pályán használt talajt és fákat folytatja. A harci átjárókat sűrű fák és bozót szegélyezik. Két indagubanc és két spórapamacs van. A belső átjáró csak az adott látogatás mind a négy ellenfelének legyőzése után járható; élő ellenfelek mellett gyalog és ugrással sem kerülhető meg. Az első túrabot felvételekor névvel és animált képpel mutatjuk be mindkét ellenféltípust. A korábban már túrabotot szerzett játékos a következő veszélyes megközelítésnél kapja meg egyszer ezt a bemutatót, ha a történeti mintát még nem szerezte meg. A botnak saját, megszerzés után látható és kijelölhető gombja van az alsó eszközsávban.

Az indagubanc tüskéket, sötétebb összefonódott testet, figyelő szemeket és mozgó/csapó indákat kap; a spórapamacs rétegzett, bolyhos testet, fonalakat és mozgó spóraport. A bot melletti tárgy egy régi pihenőpad: most háttámlával, ülőlappal, támaszokkal és lábakkal, valamint saját megnevezéssel jelenik meg.

Az erdő elhagyása és a visszatérés új harci látogatást kezd: mind a négy ellenfél ismét megjelenik. A folyamatban lévő látogatás legyőzött ellenfeleit a mentés külön tárolja, így puszta újratöltéskor nem térnek vissza. A történeti első legyőzések, a fészekminta, a vizsgálat és Noah levele nem nullázódnak. A régi, három ellenféllel már teljesített mintavételt változatlanul teljesítettnek őrizzük meg; az új belső ellenfél ehhez nem von vissza előrehaladást.

### A korai erdei felfedezés történeti korlátja

Az erdő, a túrabot, a harc és a gyűjtögetés a kivonatkészítő javítása előtt is elérhető. A fatörzsnél ekkor kizárólag ez a szöveg jelenik meg: „Apró, sárral lezárt járatok… Faliméhek fészkelhetnek itt. Néhány járat már felnyílt. Az épeket inkább békén hagyom.” Mintavételi gomb nincs, és az összes ellenfél legyőzése sem oldja fel a mintavételt a gép megjavítása előtt. A javítás után a szokásos harci feltételekkel lehet mintát venni. A korábbi mentésekben már megszerzett mintát és elvégzett vizsgálatot megőrizzük.

A gépjavítás utáni gondolat és cél változatlan marad: „Talán az erdőben találok valami hasznosat, amivel elkezdhetem a kísérletezést.” és „Nézz körül az erdő mélyén”. Korábbi fatörzsfelfedezés alapján sem jelenik meg külön, a megoldás helyére utaló gondolat. A célokat nem egészítjük ki a teljesítésük módját szájbarágósan eláruló lépésekkel.

### Déli birtokhatár

A teljes déli farmhatáron meleg árnyalatú, sötétbarna, erős fakerítés húzódik, vastag oszlopokkal, két vaskos vízszintes gerendával és átlós merevítésekkel. A faluba vezető ösvénynél megmarad a kapunyílás. A régi rövid, a birtok belsejében maradt kerítésdarabok és kapuoszlopok megszűnnek. A kapunyílás rajza és átjárhatósága közös elrendezési adatot használ.


### A mikroszkóp megőrzése és szabad vizsgálódás

A mikroszkóp kilépőgombja Vissza. Az első vizsgálat és a Noah-nak küldött levél után is használható: Sam megőrzi a minta egy részét. A korábbi történeti eredmény és levél szövege nem változik. A tárgylemez húzással vagy nyílbillentyűkkel mozgatható; 40×, 100× és 400× nagyítás választható, nagyításváltáskor újrafókuszálással. A homályos részletből nem rögzíthető megfigyelés.

A felismerhető részletek külön Megfigyelések fülre kerülnek, ismételt pont- vagy jutalomszerzés nélkül. A Felvételek fülön a tényleges látómező menthető és törölhető; a kép megnyitása ugyanazt a tárgylemezhelyzetet, fókuszt és nagyítást állítja vissza. A vizsgálati állapot, a gyűjtemény és a felvételek farmonként mentődnek, a régi mentések változatlanul betölthetők.

A fészekminta mellett a begyűjtött vadkakukkfű, lándzsás útifű és csalán levélmintája, a kivirágzott vadvirágok pollenje és a tóparton vett vízminta is vizsgálható. Az előkészített tárgylemezek megmaradnak; nem foglalnak új készletrekeszt. A különféle növényi és tóvízi részletek nem bizonyítanak betegséget vagy kapcsolatot a méhek megfogyatkozásával.

### Történeti változat vége és folytatható farm (a korábbi napkorlát helyett)

A változat végét többé nem a 15. nap lezárása jelzi. A jelenlegi történeti mérföldkő a minta és a levél elküldése Noah-nak. Ez után, az elküldés visszajelzésének bezárásakor egyszer megjelenik a már elfogadott ablak, változatlan szöveggel:

**FOLYTATÁS KÖVETKEZIK**

**Itt tart most a történet.**

Elérted a játék jelenlegi változatának végét. A történet egy későbbi frissítésben folytatódik, de addig is szabadon gondozhatod a farmodat. Köszönöm, hogy játszottál! 🙂

A korábbi Vissza a főmenübe gomb helyén **Tovább játszom** szerepel; bezárja az ablakot, és ugyanazon a farmon folytatható a játék. A nyugtázás farmonként mentődik. Korábban már elküldött mintával rendelkező mentésnél egyszer ugyanígy megjelenik az értesítés. Az üzenet szövegét a folytatható játékmenet ellenére sem írjuk át. A nyári tartalom nincs megnyitva: a kijelzett naptár legfeljebb Tavasz 15., miközben a belső napok, növekedés, visszanövés, szállítás és tóélet továbbhaladnak. A Teszt farm az Erdőszéli birtokhoz hasonló tesztmentés, kijelzett naptára Tavasz 15.; a mentést nem indítjuk újra és a tárgyait nem módosítjuk.

### Látható, tiszta falusi ösvények

A farmkapunál az ösvény egyenes folytatással csatlakozik, egymásra rajzolt lekerekített végződések nélkül. A falusi és erdőszéli dekorfák teljes lombkoronája is elkerüli az ösvények felszínét. A rajz és a törzsütközés azonos, megtartott fahelyeket használ. Az erdei áfonyabokor is az út mellé kerül, a szedési állapota és azonosítója megmarad.

### Erdei sűrűség és apró visszajelzések

A vízminta sikeres megőrzése után a mintavételi gomb helyén egyszerű státuszszöveg jelenik meg: „A tóvízminta megőrizve”, gombkeret és gombműködés nélkül. A farm alatti erdős sáv és az erdei mellékút ismét sűrűbb: a fák lombjának alakjához igazított távolság és a közeli szabad helyre áthelyezett fák szegélyezik a tisztán látható ösvényt. A Falu feliratú fa irányjelző lefelé mutat.

### Hangulatosabb falu és erdőbejárat

A funkció nélküli falusi kis épület megszűnik, az ütközése is; helyét virágos faluszéli kertrész veszi át. A Faiskola virágos ablakokat, falra futó növényzetet, palántatálcát és öntözőkancsót kap. A Kertitó Szaküzlet kirakatában vízinövények és halsziluettek látszanak; mellette virág és apró függődísz van. A tér szellős marad, nappal három kis madár ugrál/repül a szökőkút körül, esőben és éjszaka nem jelennek meg. A lámpák és a boltok ablakai este meleg fényt adnak. A szökőkút vízgyűrűi megmaradnak.

Az erdei bejárat nyugati folytatása az ösvény két oldalán sűrűbb fákat kap, így befelé nem egy nagy tisztás következik. A gyűjthető növényeket és a gyalogos ösvényt szabadon hagyjuk. A Falu jelzőtáblája keskeny, hosszúkás deszkanyíl, lefelé fordítva.

### A birtokon található fa és kő megjelenése

A faanyagok között leszakadt, leveles ágak, kis rönkrakások és korhadt kerítésből származó, szögnyomos deszkamaradványok jelennek meg. A kövek változó méretű, talajba süllyedő, mohás kőcsoportok. A szerszámigény, a nyersanyaghozam és a háromnapos megújulás nem változik. A meglévő mentések tárgyazonosítói és begyűjtési állapotai megmaradnak.

### Evés és életerő

A Készletben az eper, a mézbogyó és az áfonya Eszem gombbal fogyasztható. Egy darab fogy, és egy szívet tölt vissza, legfeljebb ötig. Tele életerőnél az Eszem gomb nem jelenik meg; sérülés után újra látható. Nem fogy el étel tele életerőnél. Evés után Sam 1,2 másodpercre megáll, nem ugrik és nem támad; a harc és az idő továbbhalad, tehát biztonságos pillanatot érdemes választani. A visszatöltést egy rövid, felfelé úszó szívjelzés mutatja. Az életerő a mentés része; az erdő elhagyása és újratöltés nem gyógyít automatikusan. Az alvás teljesen feltölti. A régi, életerőmező nélküli mentés öt szívvel indul. Vereségnél továbbra is biztonságosan hazakerül, tárgy- és aranyveszteség nélkül.

### Ismerősök megjelenése és Noah foglalkozása

Noah leírása pontosan: „Biológus, Sam korábbi munkatársa a laborból.” Leo arca teljesen új rajz: barna haj, rendezett szakáll, formált állkapocs, kifejező szemek és látható, barátságos mosoly. Annie hosszú, szőke hajat kap, a kalapja megmarad. A bolti figurák és a portrék ugyanabból a rajzból készülnek. Sam megjelenése változatlan.

### Kertészkedés: biztos érettségjelzés és szimmetrikus ládák

A talaj, a növények és a pipák külön rajzolási lépést kapnak, ebben a sorrendben. Minden szüretelhető növény felett megjelenik a pipa, újratermő növényen is; később kirajzolt talaj vagy növény nem takarja el. A mentett ültetés sorrendjétől független a megjelenés.

A három láda oldalkerete a meglévő, 3 × 2 darab 16-os ültetőrácsot szimmetrikusan keretezi; megszűnik a jobb oldali, használhatatlan földsáv. Az ültetőhelyek koordinátái és a mentett növények megmaradnak. Az eper saját piros termésformát, a mézbogyó hosszúkás kék termést, az áfonya gömbölyű, csillagos végű bogyót kap. A sárgarépa levelei finoman elágaznak; a burgonyán apró, világos virágok is látszanak. Nagyobb ültetőhely és új, folyamatos egérkezelés egyelőre javaslat, nem elfogadott követelmény.

### A Falu nyíl dőlése és látható esti fények

A keskeny, hosszúkás Falu nyíl deszkája és felirata enyhén, körülbelül 17 fokkal az ösvény folytatása felé dől; a tartóoszlop függőleges marad. Az Erdei ösvény táblája változatlan.

A falu utcai lámpái erősebb, meleg fényudvart és a talajon látható fényfoltot kapnak. A két bolt ablakai este aranyló fényt adnak. A fények az éjszakai kék árnyékolás fölött, a kezelőfelület alatt jelennek meg, kamerahelyzethez és nagyításhoz igazítva. Nappal eltűnnek, szürkületkor fokozatosan erősödnek. A fényréteg a játékterület szélén levágódik, és nem fogja el a kattintásokat.

### Nagyobb kertészkedés és egységes ösvények – véglegesített pontosítás

Az ültetőhely mérete 16-ról 24 egységre nő, a növényrajzok másfélszeres méretben jelennek meg. A három láda továbbra is 3 × 2 helyet ad, nagyobb, szimmetrikus kerettel. A szabad földön is 24-es a rács. A 18-as mentésformátum a régi rács növényeit külön-külön áthelyezi a nagyobb rácsra: terményt, nedvességet, növekedést, újratermést, vadvirágokat, magokat, aranyat és küldetésállapotot megőriz. Ha két korábbi szabadföldi hely ugyanarra az új cellára esne, a legközelebbi érvényes szabad helyet keressük; nem vonunk össze és nem dobunk el növényt. A biztonsági mentés eredetije a sikeres új mentésig megmarad.

Szüretkor Sam lehajol, nyúl és visszahúzó mozdulatot tesz; felúszó, felismerhető terményikon és +1 jelzés jelenik meg, rövid, halk hanggal. A kézi gyűjtögetés és helyreállítás is lehajló, keresgélő mozdulatot kap. Az érettségjelzők továbbra is minden növény után rajzolódnak.

A falusi és erdei utak egyetlen hálózatként készülnek, minden külső szegélyük előbb, minden belső rétegük utána. Az erdei elágazásba nem rajzolódhat külön körvonal vagy végződés. Ez az AGENTS.md kötelező szabálya is. A Falu nyíl az ösvény délkeleti folytatásának irányába mutat, a hosszú deszkával együtt forgatott, jól olvasható felirattal; az oszlopa függőleges.

### A gyűjtögetés reformja – az új szabály felülírja a korábbi fa/kő visszanövést

A farm faanyag- és kőrakásai tartós helyreállítási helyek. Három közeli, kézi munkafázis után a faanyag 6 fát és 2 ócskavasat, a kőrakás 6 követ ad. A félbehagyott munka mentődik, a jutalom csak a harmadik fázisban jár, egyszer. A kész hely végleg megtisztul. A régi szögnyomos kerítésmaradványok, farakások és földbe süllyedt kőcsoportok jól felismerhető rajzot kapnak. E betűvel is dolgozhatunk rajtuk, nem kell szerszámot váltogatva csapkodni.

Az udvaron szétszórt ócskavashalmok megszűnnek; a régi begyűjtési állapot és a már birtokolt ócskavas megmarad, az utánpótlás a faanyag bontásából jön. A rézcsőhöz tartozó egyedi régi szivattyú megmarad. A gyűjtött ócskavas nem jelenik meg újra külön kupacban.

További 12 állandó faanyaghely és 6 kőrakás biztosítja, hogy már korábban kitakarított mentésben is elérhető legyen a géphez és egy tárolóládához szükséges alapanyag: 72 fa, 24 ócskavas és 36 kő. A gép költsége változatlanul 35 fa, 30 kő, 18 ócskavas, rézcső, üvegedény és lenszövet; a láda 20 fa és 5 ócskavas.

Az erdei utánpótlás hat lehullottág-helyen és hat patakparti kavicsos helyen gyűjthető, kézzel, alkalmanként 1 fával vagy 1 kővel. A kövek három nap után szedhetők újra; ágaknál legalább három nap és közben esős vagy szeles/felhős nap szükséges. A meglévő három időjárásállapot megmarad. A természetes ágak nem adnak ócskavasat. A begyűjtési dátumok mentődnek. A tárgyak körül a lombkoronák nem takarhatják el a talajt és a felszedhető mintát. A farm gaznövényei továbbra is három nap után újulnak meg.

### Kilépőgombok és magkatalógus

A játékba visszatérő gomb neve Vissza vagy Vissza a játékba, soha nem Folytatás. Ez az AGENTS.md-ben is rögzített szabály. A Magkatalógusban a Vissza csak bezár; a még el nem küldött mennyiségek az adott játékfolyamatban megmaradnak az újbóli megnyitásig. A Megrendelem hajtja végre és fizeti ki a rendelést; sikeres rendelés után ürül a választás, sikertelen mentésnél megmarad.

### Egységes gyűjtés, hátizsák és újrahasznosítható roncsok

A Szedés és a Kéz egyetlen **Gyűjtés** művelet (6). A terménynél szüretelő, gaznál kézi, patakparti kőnél keresgélő animáció marad. A Fejsze és Csákány helyett **Bontóvas** (8) használatos: kampós fémszerszám, felső suhintással és rövid kifeszítő mozdulattal. A madárodú ezzel vehető vissza. A régi billentyűk aliasai kompatibilisek, külön menüpontjuk nincs.

Az előző helyreállítási szabály helyett a farmon három állandó, nagyobb, felismerhető roncs ad alapanyagot: fa rakfelületű kerti járgány, felborult utánfutó deszkákkal és téglákkal, összeroskadt munkapad szerszámmaradványokkal. Mindegyiknek hat bontható része van, részenként három suhintással. Négy rész egyenként 6 fát és 2 ócskavasat, kettő egyenként 6 követ ad: roncsonként 24 fa, 12 kő, 8 ócskavas, összesen 72 fa, 36 kő, 24 ócskavas. A váz marad, a teljes begyűjtés után három eltelt játéknap múlva újra bontásra kész. A részmunka, megújulás és hely mentődik. A régi külön fa-, kő- és ócskavaspontok nem gyűjthetők; a korábbi mentések anyagai megmaradnak. A gaz továbbra is visszanő. A patakparti kövek Gyűjtéssel, háromnaponta szedhetők; a különálló erdei faanyagpontok megszűnnek.

A Készlet egyetlen kompakt rekeszrács, látható üres helyekkel és szabad/foglalt darabszámmal. Egy halom legfeljebb 99 darab; a 16 rekesz ezért ténylegesen 16 halmot jelent. Az alap eszközök és helyet nem foglaló küldetéstárgyak külön, egyértelmű feliratú sorban látszanak. A tárgykártyákon név és külön mennyiségjelvény szerepel. A postaláda átadáskor feltölti a meglévő és szabad rekeszeket, a többi mag a postaládában marad. A tervrajz saját fülén látszik a birtokolt/szükséges fa és ócskavas, külön a hiányzó mennyiség; elégtelen anyagnál az Elkészítem inaktív.

### Az ültetőhelyek méretének finomítása

A korábban másfélszeresre növelt ültetőhelyek és növények rajzolt mérete további 10%-kal kisebb, középre igazítva. A kijelölési rács és a kattintható terület marad, így a meglévő mentések növényeit nem kell áthelyezni, és a célzás kényelmes marad. A ládák továbbra is hat ültetőhelyet tartalmaznak. A betakaríthatósági pipák nem kicsinyednek.


### Készletkártyák és tömör felületszövegek

A készletkártyák nagyobb ikont és arányosan, középre rendezett nevet kapnak. Az alsó műveleti hely csak akkor fenntartott, ha valóban van gomb a kártyán. A külön sor felirata „Eszközök és küldetéstárgyak”. A Gyűjtés ikonja a kosár a menüsorban és a készletben is. A szerszámnevek átnevezése egyelőre javaslat.

A Tervrajzok fülön nincs külön hiányt vagy minden alapanyag meglétét közlő mondat. A birtokolt/szükséges darabszám és az Elkészítem gomb állapota jelzi a lehetőséget. Általános szabály: kerülendő minden szájbarágós, túlmagyarázó játékbeli szöveg, különösen a felületből már látható információ megismétlése. Ez az AGENTS.md-ben is rögzítve.

### Roncsok: négy rész, kisebb hozam és látható munkapont

Az előző hatrészes bontást felváltja négy rész, továbbra is részenként három csapással. Három rész egyenként 4 fát és 2 ócskavasat ad, egy rész 6 követ. Egy teljes roncs 12 fa, 6 ócskavas és 6 kő; a három együtt 36 fa, 18 ócskavas és 18 kő háromnaponta. Az újragyűjtés továbbra is a teljes bontás befejezésétől számított három eltelt játéknap után indul. A korábban szerzett alapanyagokat nem vonjuk vissza; a régi részmunka arányosan négy részre igazodik, a csapásszám megmarad, a régi teljes bontás megújulási dátuma változatlan.

A roncsok megjelenése 18%-kal nagyobb. Mind a hat korábbi külön rajzolt darab megmarad; csak négy bontható, két darab a váz részeként állandó dekoráció. A soron következő részt finom körvonal jelzi. A három csík ehhez a részhez tartozik, külön előtéri rétegen, a karakter fejét és testét kerülő elhelyezéssel. Minden harmadik csapás találati pillanatában nyersanyagikonok és +4/+2, illetve +6 jelzések úsznak fel. Rövid leválási animáció után eltűnik a bontott darab és a következő rész kap kiemelést. A mentés a találati animáció előtt biztosítja a jutalmat; sikertelen mentésnél nem jelenik meg jutalomjelzés.

### Falusi műhelybolt és kézművesség

A falutér déli részén Műhelybolt nyílik, már az első játéknaptól. Éjszaka ez is zárva, a benti játékost záráskor kikíséri. A bejárat bekötött ösvényt, a homlokzat esti ablak- és lámpafényt kap. Belseje fa pult, szerszámfal, tervrajzok, kosarak, alkatrészek és munkapadok köré épül. Az eladó neve **Simon**; elfogadott külseje negyvenes férfi, erős alkat, kissé szögletes, barátságos arc, barna szem, enyhe borosta, rövid, kissé hullámos sötétbarna haj, néhány ősz halántékszál. Fakókék feltűrt ujjú inget, mogyoróbarna munkakötényt, sötétszürke nadrágot és kopott bakancsot visel, zsebében ceruzával és mérőléccel. A bolti karakter és az arckép ugyanabból a rajzból készül. Beszélgetés után az Ismerősök közé kerül. A bolt kínálata jelenleg tervrajzokból áll; további kész berendezések vagy külön megvásárolható alkatrészek még nincsenek elfogadva.

| Tervrajz | Ár | Elkészítés |
| --- | ---: | --- |
| Komposztáló | 200 gold | 20 fa, 4 ócskavas, 6 kő |
| Nádkosárkészítő | 420 gold | 24 fa, 6 ócskavas, 8 nád, 2 fogaskerék |
| Beporzó-fészkelőhely | 380 gold, későbbre | 16 fa, 12 nád, 4 agyag |
| Öntözőrendszer | 700 gold | 10 ócskavas, 8 kő, 2 rézcső, 2 fogaskerék |

A beporzó-fészkelőhely egyelőre **nem vásárolható és nem készíthető el**. Bolti leírása: „Simon jelenleg nem értékesíti ezt a tervrajzot a beporzók megfogyatkozása miatt.” A korábbi terméstöbblet-ötlet elvetve. Későbbi történeti irány lehet az első sikerélményként megjelenő beporzó, majd a gombásodás és spórapamacsok; ennek időzítése és pontos működése nincs elfogadva, most nem épül be.

A megvásárolt tervrajz megmarad a Tervrajzok fülön; a készítés a valós birtokolt/szükséges mennyiségeket és az Elkészítem gombot mutatja. A kész gép a hátizsákba kerül, onnan lehelyezhető. A mulcs és minden új fizikai alapanyag rekeszt foglal, a tárolóládába is betehető. A gépek és dekoratív nádkosarak bontóvassal visszavehetők; a dolgozó vagy át nem vett kimenetet tartalmazó gép nem bontható le.

**Komposztáló:** 10 gazból a következő reggelre 4 adag mulcs készül. Az eredmény a gépben vár átvételre, amíg el nem fér a hátizsákban. Egy mulcs egy már felásott ültetőhelyre kerül. Tartósan megmarad azon a földön, amíg a játékos vissza nem egyengeti. Öntözés napján, és az azt követő két napon nedves a föld: hétfői öntözés után kedden és szerdán sem kell öntözni, csütörtökön igen. Az eső is feltölti ezt a nedvességet; a termés a szokásos napi ütemben fejlődik.

**Öntözőrendszer:** a növénysorhoz igazodva helyezhető le. Minden reggel automatikusan, irányválasztás nélkül működik, balra és jobbra legfeljebb három-három közvetlen cellapozíciót ér el, kizárólag a vele egy vízszintes sorban lévő beültetett helyeket. Üres földet és szomszédos sort nem locsol; oda vízívet sem rajzol. Hat egymás melletti növény két végére tett öntözők befelé öntöznek. A víz íves sugarakkal, mozgó cseppekkel érkezik. A lehelyezéskor is elvégzi az első öntözést.

**Nádkosárkészítő:** 4 vágott nádból másnapra 1 nádkosár. A kosár 40 goldért eladható az eladóládán keresztül, vagy szabadon lerakható dekoráció. A megvásárolt nád a készletből levágható alapanyagnak; a tóban elhelyezett nád Gyűjtéssel szedhető fel vágott nádnak.

**Új nyersanyagok:** a járgány és a munkapad teljes bontása egyenként 1 fogaskereket ad, az utánfutóé 1 rézcsövet. A korábbi fa-, kő- és ócskavashozam változatlan. A háromnapos megújuláskor ezek a részek is újra gyűjthetők. A patakpart vöröses agyagfoltjai 2 agyagot adnak, háromnaponta szedhetők újra. Az agyag a fészkelőhely későbbi receptjéhez már összegyűjthető. A történet első, régi szivattyúból nyerhető rézcsöve is megmarad.

Simon első mondata pontosan: „Szia! Simon vagyok. Ha valami lötyög a birtokon, előbb nézd meg, javítható-e. Újat venni még mindig ráérsz.” A gyakorlatias, türelmes, finom humorú karakter mellett a visszafogott kézmozdulatok és pislogás adnak életet a bolti alaknak.

### Géphasználati hibák és egyértelmű inaktív állapotok

Mindkét patakparti agyagfolt egyenként **1 agyagot** ad; a háromnapos újraszedhetőség marad. A beporzó-fészkelőhely bolti sorában a megbeszélt **380 gold** áthúzott szövegként látszik, nem gombként, a korábban elfogadott leírás mellett.

A nem használható gombok egyértelműen szürkék, natív disabled állapottal. Az Üres láda felvétele tartalom esetén inaktív, és a művelet külön állapotellenőrzéssel sem hajtható végre. A láda tartalma így programozott vagy elavult kattintáskor sem veszhet el.

Az E-s gépinterakció mindig az ablakot nyitja meg: a kiválasztott bontóvas miatt sem veheti fel a gépet. Korábban ez okozhatta azt, hogy a játékos a komposztálót újra a hátizsákban találta. Felvétel csak külön Felveszem gombbal, vagy szándékos bontóvasas kattintással/F-művelettel történhet. Dolgozó vagy kész kimenetet tartalmazó gép továbbra sem vehető fel. A reggel és a kimenet átvétele nem változtatja meg a lehelyezett gép helyét.

A kézműves receptek és a nádkosárkészítő együtt számolják a vásárolt nádat és a korábban vágott nádat. Előbb a vágott készlet fogy, majd a szükséges maradék a vásároltból. Nem kell külön Levágom művelettel előkészíteni a vásárolt nádat. A kosárkészítő bemenete továbbra is összesen 4 nád.

A működő komposztáló gőzölgő, mozgó növényi tartalmat, a kosárkészítő mozgó szövőrészt és forgó hajtást kap a farmon. Az ablakban ugyanezeket animált gépillusztráció, forgó alkatrész, gőz és a kész kimenet jelzi. Az animációk nem hamis időmérők; az eredmény továbbra is másnap készül el. Csökkentett mozgás mellett az animációk leállnak.

A műhelybolt belső átalakítása és a tóba ültetett nád megújulása még egyeztetés alatt. Javaslat, nem végleges szabály: megmaradó nádtő, háromnaponta 1 levágható nád és idővel látható új hajtások. A belső tervezett munkasarkai: satu/forgács/javítás alatt álló tárgy; kosaras-zsineges-alkatrészes polcok; felismerhető szerszámfal és tervlapok; melegebb fények és kopott padló, szabad bejárattal és oldalról megközelíthető pulttal. A megbeszélés előtt a bolt belsejét nem alakítjuk át.

### A nád két szerepe, megmaradó tövek és a műhely berendezése

Ez a döntés felülírja az összevont nádfelhasználást: a vásárolható és elültethető tárgy neve **Nád**, az elkészítéshez használt alapanyagé **Vágott nád**. A „nádtő”, „gyökeres nád” és „ültethető nád” nem kerül a tárgy nevébe. A receptek és a kosárkészítő kizárólag vágott nádat fogadnak el.

A Nád készletkártyája két lehetőséget kínál: **Elhelyezem** a tóba, vagy **Levágom**, ami egy megvásárolt nádból egy vágott nádat készít. Így azonnali vásárlásból is elkészíthető a kosár; a levágás külön, tudatos döntés marad. Az alapanyagköltséget a gép nem vonhatja le automatikusan az ültetésre való nádból.

A tóba telepített nád töve megmarad. Az ültetéstől három eltelt játéknap után egyszer 1 vágott nádat ad, majd az utolsó vágástól számított három nap után ismét vágható. Ültetés az 1. napon: első vágás a 4. napon, újabb a 7. napon. Vágáskor a növény nem tűnik el: rövidebb szárak maradnak, amelyek újranőnek. Az idősebb foltokon több fiatal hajtás látszik. A vágható nád ugyanazt az érettségjelzőt kapja, mint a többi begyűjthető növény. A betakarítás időpontja mentődik; újratöltés nem ad ismételt aznapi vágást.

Simon boltjába bekerül a megbeszélt teljes belső kialakítás: kopott, erezett és karcolt deszkapadló; visszafogott terrakotta mintás, rojtos szőnyeg; enyhén foltos vakolat és gerendák; ablakon beeső meleg fény; növény és asztali munkalámpa. Bal oldalt satu, mérőléc, fakalapács, alkatrész és faforgács van a munkapadnál, alatta egy javítás alatt álló kocsikerék. Jobb oldalt eltérő magasságú kosarak, rézidomok, zsinegtekercsek, hajtogatott szövet, fiókok és kis szerszámos láda kerül a polcokra. A szerszámfalon külön felismerhető kézifúró, kalapács, fűrész, derékszög és fogó, mellette egy öntözővázlat és feltekert rajzlapok látszanak. A bejárat, a pulthoz vezető folyosó és Simon bal oldali beszélgetőhelye szabad marad; az eredeti ütközési területeken belül maradnak a berendezések.

### Öt eszköz az alsó sorban; kosár felvétele

Az alsó sorban kizárólag **Kapa (1), Öntözés (2), Gyűjtés (3), Bontóvas (4), Túrabot (5)** szerepel. A túrabot megszerzéséig négy eszköz látható. Mag, vadvirágmag, mulcs és lehelyezhető tárgy nem kerülhet ide. Ezeket a Készletből lehet kiválasztani, utána a játékban a szokásos művelettel használni. Az ültetőanyagok számát a készletrekeszek jelvényei mutatják. A korábbi 6–9-es szerszámgyorsbillentyűk megmaradnak kompatibilis aliasnak, magot nem választanak.

A lehelyezett dekoratív nádkosár saját ablakában is megjelenik a **Felveszem** gomb. Ez egyszer adja vissza a kosarat a készletbe; a bontóvasas célzott művelet is használható marad.

A Nád kártyáján az Elhelyezem és Levágom választás mindkét képernyőméreten olvasható marad: telefonon a két művelet egymás alatt jelenik meg.

### A postaláda részleges átvételének állapotfrissítése

Részleges magátvételkor a mentett és a játék közben használt rendelésállapot együtt frissül. A postaláda azonnal újrarajzolja a bent maradó mennyiségeket; az átvett magok kártyái eltűnnek, részben átvett fajtánál csak a maradék látszik. Ha semmi nem fér a hátizsákba, az átvételi gomb inaktív; üres postaládánál rejtett. Hely felszabadítása után, újratöltés nélkül is kizárólag a maradék vehető át. A még úton lévő rendeléseket az átvétel nem módosítja. A javítás a korábbi, helyes mentett állapotot is megőrzi, nem írja felül a régi képernyőkészlettel.

A műhelybolt vásárlóablakának elfogadott fejléce: **SIMON**, cím: **Műhelybolt**, bevezető szöveg pontosan: „A lentieknek a tervrajzát vásárolhatod meg.”

Az öntözők kétirányú használatához a szabad farmi rét az ágyások mellett is kapálható, a védett ösvények, épületek, víz és fakeretek kivételével. A ládák sorai a mellettük lévő réten folytathatók azonos 24-es osztással: az öntöző túloldalára ültetett három növény is ugyanabba a sorba kerül.

Az öntözőrendszer közelében E-vel vagy kattintással megnyíló ablakban legyen „Felveszem” gomb. Felvételkor a készletbe kerül, onnan az „Elhelyezem” művelettel áttehető másik helyre. A meglévő növények, mulcs és postaládacsomagok ettől nem változnak. A jobb oldali rét kijelölése folytassa az ültetőládák sorait távolabb is; ne váltson vissza elcsúszó rácsra. A korábban más rácson elültetett növények helye és célzása megmarad, az új földkockák nem fedhetik őket.

Gyűjtésnél a kijelölt gaz felszedése elsőbbséget kap a mögötte vagy előtte lévő roncs, berendezés és más farmi tárgy kezelésével szemben. A berendezések kattintható felülete nem nyelheti el a gazgyűjtést; a hatótávolság és a hátizsák ellenőrzése megmarad. A rácskijelölés a kocka sarkához közeli gazt is eléri. A sötét melléképületben mindkét zárt redőny alól látszódjon keskeny meleg fénysáv és finom beszűrődés, az alsó ablaknál a szoba belseje felé.

A gaz közvetlen kijelölése a roncsoknál bármely szokásos kézben lévő eszközzel elsőbbséget kap, nem csak a Gyűjtés kiválasztásakor. A bontóvas se indítson bontást a kijelölt gaz helyett, kimerült roncsnál sem. Ez egyezzen a roncsoktól távol lévő gazok működésével; az építési, kihelyezési és mulcsozási módok külön műveletei megmaradnak.

A napok kijelzett számozása nem áll meg 15-nél: a játék HUD-ja, a Folytatás gomb és a mentett farmok listája a tényleges, folyamatos napszámot mutassa. Ez az Erdőszéli birtokra és a Teszt farmra is érvényes. Az évszak jelenleg továbbra is Tavasz; a kijelzett napok növelése önmagában nem vezeti be a kidolgozatlan nyári tartalmakat. A meglévő mentés belső napszáma megmarad, nincs újraszámolás vagy újrakezdés.


A használati statisztika bevezetését egyelőre elvetettük. Nincs beépített vagy bekapcsolt analitikai mérés.

## A mikroszkóp előkerülése és a Műhely neve

A kivonatkészítő javítása után a mikroszkóp még nem jelenik meg. A fészekminta begyűjtésekor változatlanul a „Vizsgáld meg a fészeknél talált mintát” cél következik; a játékos szabadon folytathatja az erdei kalandot. Az első farmra visszaérkezés indítja el a rövid jelenetet. Áttűnéssel Sam hálószobájába kerülünk: a meglévő bőröndjében keresgél, három ruhadarabot dob maga mögé, majd óvatosan előveszi régi mikroszkópját. Újabb áttűnés után a Műhelyben a jelenlegi munkapadra helyezi. Nem sétál végig a helyszínek között. Ezután visszakapjuk az irányítást, a vizsgálatot a játékos indítja. A jelenet idejére megáll a játékidő, a ruhák a hálószobában maradnak. Csökkentett animációt kérő böngészőbeállításnál rövidebb, visszafogott mozdulatok láthatók.

A jelenet függőben lévő és kész állapota mentődik, megszakításkor a hálószobai jelenet újraindítható, az alapanyagok ismételt levonása nélkül. A korábban megjavított géphez már elhelyezett mikroszkópot tartalmazó régi mentések tovább használhatók, nem kényszerítjük rájuk utólag a jelenetet.

A lezárt melléképület az első tényleges belépéstől **Műhely** néven szerepel. A mentés ezt akkor is megjegyzi, ha még egyik redőny sincs felhúzva. Az aktuális helyszíncím, belépési jelzés, kulcs neve, párbeszédek és súgó ezt a nevet használja. A már teljesített első felfedezési cél címe történeti emlékként marad az eredeti; még folyamatban lévő változata az első belépés után már a Műhelyt nevezi meg.

A **Teszt farm** nevű mentés játék közbeni menüjében elérhető a **Fészekminta tesztje** gomb. A kivonatkészítő megjavítása után az Előkészítem művelet a fészek mellé helyez, nappalra állítja az órát, és az adott erdei látogatás harcait teljesítettnek jelöli. A mintát újra fel lehet venni, hazasétálva újra elindul a bőröndös jelenet. A fészekminta vizsgálati/elküldési állapota, hozzá tartozó mikroszkópos megfigyelései és képei visszaállnak, ezt indítás előtt jelezzük. Más minták megfigyelései megmaradnak. A pénz, készlet, kert, rendelések, napszám és egyéb farmi eredmények megmaradnak. Más nevű farmokhoz ez a tesztművelet nem érhető el.

## Beporzóhiány: terméskötődés és az élővilág megjelenése

Az eper, mézbogyó, áfonya és a gyümölcsfák terméskötődési ciklusainak körülbelül egyharmada sikeres. A sikeres ciklus az eddig megbeszélt teljes hozamot adja; a többi virágzás termés nélkül zárul. A bokor/fa életben marad, a következő ciklus újravetés nélkül indul. A sikeres kötődés a farm mentett magjából, a növény helyéből, fajtájából és mentett ciklusából következetesen számolódik, ezért az újratöltés nem sorsolja újra. Az öntözés továbbra is a növekedés feltétele a veteményesben, de nem garantálja a terméskötődést. A zöldségek, köztük az önbeporzó borsó hozamát ez nem csökkenti. A fák évszakhoz kötött termésideje megmarad.

A növényen érett gyümölcs három játéknapig szedhető: az érés napján és a következő két napon. Az utolsó napon kissé túlérik/aszalódik, de még leszedhető. A következő reggel lehullik, eltűnik az érési jel, majd új ciklus indul. A készletben, tárolóládában vagy eladóládában lévő termények nem romlanak ettől. A korábbi mentésben már érett gyümölcsöknél az új változat első betöltése indít teljes háromnapos leszedési ablakot; a korábbi érés idejét nem találgatjuk.

A bogyósok egészséges lombja megmarad az újratermés alatt is. A sikertelen terméskötődés üres virághelyekkel, elnyílt virágokkal és talajra hullott szirmokkal látszik; a sikeres bogyócsoportok ritkábbak. A túlérés és lehullás természetes folyamat, nem a növény gombás megbetegedésének állítása. A gyümölcsfáknál is elkülönül a virágzás, az üres terméshely és a tényleges termés.

Az erdei fészkes fatörzs nyitott járatainál finom szürkésfehér gombafonalak és helyileg tompább fakéreg látható. A közvetlen környéken ellenfényben porszerű részecskék úsznak, ritkább a rovarmozgás; a szomszédos tisztás eleven marad. Nem sötétedik el vagy színeződik át az egész erdő/farm. A gombafonalak továbbra sem bizonyítják önmagukban, hogy a gomba okozta a beporzók megfogyatkozását.

Amikor Sam először közel sétál valóban sikertelen terméskötődést mutató növényhez, egyszer megjelenik az **Üres terméshelyek** megfigyelés: „A levelek egészségesek, mégis sok virág elnyílt termés nélkül. Az öntözés önmagában nem elég… Talán túl kevés beporzó jár erre.” Ugyanez dátummal megmarad a verandán olvasható naplóban, a korábbi faliméh-megfigyelés mellett. Az észlelés mentődik, újratöltés nem ismétli meg. A pusztán leszedetlenül túlérő gyümölcs nem váltja ki ezt a beporzóhiányról szóló következtetést.


### Erdei áfonya és hullott gyümölcs — 2026. október 27.
- Az erdei áfonya érési ciklusa 3 nap; három ciklusból egy terem. Bokronként 1 áfonya szedhető, az érett bogyók 3 játéknap után egyszerűen eltűnnek, erdei hullott gyümölcs nem keletkezik. A ciklus állandó, a játék újratöltése nem sorsolja újra.
- A farmon túlérett bogyósok és gyümölcsfák lehullott termése Gyűjtéssel felszedhető, egységes „Hullott gyümölcs” alapanyag. A lehulló mennyiség a megmaradt termésnek felel meg; külön ikont és készlethelyet kap, tárolóládába tehető. Nem ehető és nem értékesíthető.
- A komposztálóban külön választható a gaz vagy a hullott gyümölcs: 10 darab hullott gyümölcsből másnapra 4 mulcs készül. A gaz meglévő receptje változatlan.

- A fészkes fatörzs természetes barna színű marad. A szürkés gombás bevonat csak a két felnyílt járat körül látható; onnan lassú cseppek hullanak a földre, helyi elszíneződést hagyva. A levegőben felszálló világos porszemcsék jól láthatók, a környező erdő színei változatlanok.
- A fatörzs közvetlen környezete is élettelenebb: szabálytalan fakó fűfoltok, száraz avar, talajon futó finom gombafonalak és apró világos gombatelepek. A hatás fokozatosan olvad az élő erdőbe, nem fed külön téglalapként a terepre, és nem színezi át a törzs barna kérgét. A közvetlen fészekkörnyéken nem látható lepke vagy szentjánosbogár, távolabb megmarad a rovarélet.


### Falusi közlemény és üres föld — 2026. október 27.
- A falutér délnyugati peremére álló, kétoszlopos, tetőléces hirdetőtábla került, a tér ívéhez illeszkedő enyhe perspektívával. E-vel és kattintással olvasható. A polgármesteri hivatal elfogadott „Közlemény a gyümölcstermésről” szövege innen bármikor újraolvasható; postaládás másolat nem készül.
- Az üres felkapált föld két teljes, vetés nélkül eltelt nap után visszaáll: hétfőn kapálva kedden és szerdán megmarad, csütörtök reggelre eltűnik. Öntözés és eső nem indítja újra ezt az időt; ültetés megszünteti az üresföld-számlálást. Egyszer termő növény leszedése után az üresen maradt helyre újra érvényes a szabály. A vadvirággal elfoglalt földet és a beültetett helyeket nem érinti. Régi mentésben korábban üresen álló földek a frissítéstől számítják ezt az időt.
- A palánták árai egyelőre változatlanok; az esetleges árcsökkentés még egyeztetés alatt áll.


### Gyümölcsárak és falusi közlemény — 2026. október 27.
- A játék kezdetétől az eper eladási ára 25 gold/db, a mézbogyóé 24 gold/db, az áfonyáé 21 gold/db. A vételárak változatlanok (20 / 25 / 45 gold). A meglévő mentésekben a még el nem számolt termést is az új árakon értékesítjük; a korábbi bevételeket nem számoljuk újra.
- A hirdetőtábla közleményében a „jelenleg nagyjából minden harmadik virágzási ciklusból várható gyümölcs.” mondat után ez szerepel: „A terméskiesés a gyümölcsök eladási értékét növeli.”
- Egy sikeresen termő eper-, mézbogyó- vagy áfonyanövény szüretenként 1 gyümölcsöt ad; a mennyiség változatlan.


### Névtelen erdei figyelmeztetés — 2026. október 27.
- A falusi hirdetőtáblán külön fehér papírra tűzött, névtelen figyelmeztetés is megnyitható. A gyümölcstermésről szóló hivatalos közlemény megmarad.
- Pontos szöveg: „AZ ERDŐBEN VESZÉLYES LÉNYEK JELENTEK MEG.” Alatta: „Megtámadják az embert. Ha meglátjátok őket, forduljatok vissza. Ne próbáljatok közelebb menni.”
- A szöveg ceruzás, kézírásszerű saját betűkészlettel készül; a papíron két sötét, nyugtalanító ceruzarajz látható. Nincsenek lénynevek, képaláírások vagy aláírás.
- Saját SVG-rajzok, helyben betöltődő, magyar ékezeteket tartalmazó Kerti Ceruza betűkészlet; nincs külső betűszolgáltatás vagy új játékfüggőség. Betűrajz forrása: `tools/draw-pencil-font.py`; eredet és licenc: `public/fonts/README.md`.


### Silent Pollen — mikroszkópos menüarculat (2026. október 28.)
- Elfogadott cím: **Silent Pollen**. A Főmenü és a játék közbeni Menü az elfogadott mikroszkópos koncepciót követi: olívazöld növényi sejtek, meleg aranyszínű optikai szegély, elegáns dőlt cím és botanikai vonaldísz, sötétzöld/arany keretes gombok.
- A háttér felirat nélküli, optimalizált WebP-réteg; a cím és az összes gomb valódi HTML-elem. Négy pollenszem, finom porszemcsék, három apró buborék és lassú fényváltozás animálódik; a középső terület olvasható marad. Csökkentett mozgás kérésénél az animációk állnak, bezárt menünél a háttér nem fut.
- Főmenü: Folytatás, Új játék, Beállítások; külön Mentett farmok nézet megnyitással és az eddigi megerősítéses törléssel. ESC játék közben továbbra is a Főmenüt nyitja, újra megnyomva folytatja az aktuális farmot.
- Menü: Vissza a játékba, Beállítások, Főmenü; a meglévő Készlet, Történet, Irányítás és tesztfarm-funkció megmarad. A Beállítások az előző menübe lép vissza, ESC-pel is.
- Halk, rövid Web Audio fapattanás a menügombokon, külön megjegyzett Menühangok be/ki beállítással. A meglévő zenék és a zene kikapcsolása megmaradnak. A hang nem igényel külső szolgáltatást vagy hangfájlt.
- A mentési formátum és a játékállapot változatlan. A névadási ablak is az új arculatot kapja, a jóváhagyott történetszöveg változatlan. Mobilon is használható.
- Grafika: a felhasználó által elfogadott, ebben a munkamenetben generált mikroszkópos koncepció felirat nélküli változata (`src/assets/microscope-menu.webp`); a mozgó szemcsék és a vonaldísz saját SVG-rajzok. Új futásidejű függőség nincs.


### Menü finomhangolása és készítői felirat — 2026. október 28.
- A játék közbeni **Menü kisebb, középre helyezett ablak**, mögötte az elsötétített, megállított farm látható. Az innen megnyitott Beállítások is ilyen ablak marad. A Főmenü, annak Beállításai, farmválasztása és névadása teljes képernyős.
- A cím és az alatta lévő növényi dísz a jóváhagyott mikroszkópos látványtervhez közelített, átlátszó, külön képréteget kapott (`src/assets/silent-pollen-logo.webp`), hogy ne a helyi rendszerbetűtípustól függjön. A régi CSS-betűs cím helyett ez látszik.
- Nagyobb, világos, finom szőrös/tüskés peremű pollenszerű alakzatok kerültek a lencsébe. A sodródás jól észrevehetőbb, de lassú marad; a méret és az áttetszőség finoman lüktet. A háttér sejtrétege lassan elmozdul és tágul/szűkül. A csökkentett mozgás és a háttérben álló menü továbbra is tiszteletben marad.
- A Főmenü és a Menü esetén a **képernyő legalján „2026 Harsányi Zsófia”** látható. A verziószám helye elő van készítve (`#menu-version`), de még nincs megjelenített verziószám; a verziózást később vezetjük be.
- Böngészős ellenőrzés: a Menü és a belőle megnyitott Beállítások nem teljes képernyősek; asztali és mobil nézet, ESC-visszalépés, ugrás/fókusz, meglévő mentés megnyitása, menüváltások és mozgáscsökkentés. Képkockák között külön ellenőrzött helyzet-, méret- és áttetszőség-változás. Animált előnézet: `docs/concepts/silent-pollen-menu-motion.gif`.


### Menü lábléce és tájékoztató ablakok — 2026. október 28.
- A „2026 Harsányi Zsófia” felirat a kisebb Menüben és annak Beállításaiban az **ablak aljára** kerül; a teljes képernyős Főmenüben továbbra is a képernyő alján marad. A verziószám továbbra sincs még kitöltve.
- Az Irányítás elavult, hosszú magyarázata helyett rövid vázlat szerepel: mozgás/futás/ugrás, a jelenlegi öt eszköz, kattintás/F/E, Készlet és ESC. Régi Kéz/Fejsze/Csákány gyorsbillentyűk, árak, küldetési útmutatók és elavult újratermési szövegek nem szerepelnek benne. Címe „Irányítás”, ismétlődő felső címke nincs.
- A Történet és az Irányítás kisebb ablakai a Menü sötétzöld felületét, aranyszegélyét, árnyékát, Trebuchet MS / Segoe UI betűcsaládját és Vissza gombját használják. A Történet elfogadott szövege változatlan, az ablak címe „Történet”; felső ismétlődő címke itt sincs.


### Egységes játékablakok és komposztáló — 2026. október 28.
- A hosszabb szövegek a Történetben és az Irányításban ismét **system-ui / sans-serif** betűcsaládot használnak. A menüpontok, fülek, műveleti gombok és ablakcímek maradnak Trebuchet MS / Segoe UI jellegűek; a Silent Pollen képi cím változatlan.
- A Menü sötétzöld felülete, meleg aranyszegélye, árnyéka, gombjai, inaktív állapotai és görgetősávja egységesen megjelenik a Postaládánál, Eladóládánál, Magkatalógusnál, farmi gépeknél (komposztáló, nádkosárkészítő, öntöző és lerakott kosár), tárolóládánál, a TAB-os Készlet összes fülén, a Naplónál, a hirdetőtáblánál és mindhárom bolt vásárlási ablakainál. Tartalom és működés megmarad. A névtelen figyelmeztetés külön fehér papíros, ceruzás arculata megmarad.
- A komposztáló indítás előtt két külön sort mutat: **Gaz** és **Hullott gyümölcs**, mindkettő saját ikonnal, birtokolt/szükséges mennyiséggel és ugyanabban a sorban egy **Elindítom** gombbal. Csak a kiválasztott sor alapanyagát használja fel; a másik készlete változatlan. 10 alapanyag → másnapra 4 mulcs, változatlanul. Feldolgozás és kész eredmény esetén az állapot/átvétel látszik, a felvétel korábbi feltételei megmaradnak. A nádkosárkészítő a soros, ikonos megjelenést szintén használja.
- Böngészőben külön ellenőrizve minden felsorolt ablak, minden Készlet-fül, a teli tárolóláda letiltott felvétele, mindkét komposztálási alapanyag egymástól független fogyása, a kosárkészítés és a fehér figyelmeztetés elkülönülése; a komposztáló mobilnézetben is.


### Közös ablak-alapstílus és Bontóvas-felvétel — 2026. október 28.
- Kötelező, részletes arculati szabályzat: `docs/ablakok-es-gombok.md`; az `AGENTS.md` erre hivatkozik. Az összes párbeszédablak és műveleti gomb közös alapstílusa a **`src/dialogue-theme.css`**, amely a korábbi stílusok után töltődik be. Így a boltok és beszélgetések Vissza gombja, a névtelen figyelmeztetés két gombja és a jövőbeli ablakok kerete is ugyanazt az alapot kapja. A fehér papír, kézírás, beszédbuborékok és egyéb egyedi tartalmak megmaradnak.
- A madárodú, a lehelyezett nádkosár, az öntöző, a komposztáló, a nádkosárkészítő, a tárolóláda és a későbbi mozgatható gépek felvétele egységes: **Bontóvas (4) + koppintás/kattintás**, illetve F az előttünk lévő tárgyon. A tárgy visszakerül a Készletbe, onnan Elhelyezem művelettel újra lerakható. E-vel továbbra is megnyitható/megvizsgálható; E nem veszi fel. Külön Felveszem és Üres láda felvétele gomb nincs. Az elkészült termék Átveszem gombja megmarad.
- Közös célpont- és felvételi kód: `src/placed-items.ts`; a jövőbeli mozgatható tárgyaknak is ezt kell használniuk. A teli tárolóláda, a dolgozó gép és az át nem vett kész termék blokkolja a felvételt. Teli hátizsák vagy sikertelen mentés esetén a tárgy a helyén marad. A felvétel nem kétszerezheti az eszközt.
- Az Irányítás ismerteti a Bontóvas bontási és áthelyezési szerepét.
- Ellenőrzés: 333 egységteszt; böngészőben felvétel és újra lehelyezés a gépekkel, kosárral, madárodúval és ládával; védett készletek és gépállapotok; házon belüli ládafelvétel; mindhárom bolt vásárlási és beszélgetési ablaka; mindkét névtelen figyelmeztetés-gomb az eredeti ceruzás szöveg megtartásával.


### Első számozott játékkiadás — 2026. október 28.
- Elfogadott első játékverzió: **0.1.0**. A Főmenüben és a Menüben is a készítő neve mellett látszik: `v0.1.0`. A felirat elhelyezése változatlan (Főmenü: képernyő alja; Menü: ablak alja).
- Egyetlen forrás a `package.json` már meglévő 0.1.0 mezője; a felület közvetlenül ebből kapja a számot. Változáslista: `CHANGELOG.md`; kiadási szabályzat: `docs/verziozas.md`; az első állapot Git-címkéje `v0.1.0`.
- Kisebb javítás 0.1.1, nagyobb tartalmi bővítés 0.2.0 jellegű lépés. Nem kell minden apró commit után új kiadás, és a korábbi fejlesztéseket nem számozzuk meg visszamenőleg. Az 1.0.0 külön közös döntés lesz.
- A farmmentés technikai verziója továbbra is 18, a korábbi mentések tartalmát a játékverzió bevezetése nem módosítja.

### Memóriában futó fejlesztői tesztmód — 2026. október 28.
- Menü → Fejlesztői eszközpanel → Fészekminta megszerzése. Bármely farmból indítható, nem névhez kötött.
- Belépés előtt a normál farm aktuális állapotát mentjük, majd külön másolatával tesztelünk. A mentési réteg tesztmódban nem ír IndexedDB-be; az automatikus mentés sem, a farmkönyvtár sem módosítható.
- A teszthelyzet előkészíti a megjavított Műhelyt, a fészek mellé helyezi Samet mintavétel előtt, hogy a hazatéréskor induló mikroszkópos jelenet ismét kipróbálható legyen. A korábbi fészekmegfigyelések csak a tesztmásolatból törlődnek.
- Állandó TESZTMÓD jelzés nyitja a panelt. Újraindítás mindig a belépéskori farm másolatából indul. Kilépés az eredeti, mentett állapothoz tér vissza; oldalfrissítés/bezárás eldobja a tesztet. A panel egyszerű bezárása nem léptet ki a tesztből.
- Ez nem külön Dev weboldal vagy kiadási ág, hanem ugyanazon játék elkülönített tesztüzemmódja. A mentésformátum változatlanul 18.

### Fejlesztői eszközök elrejtése — 2026. október 28.
- A Menü fejlesztői menüpontja csak a `?dev=1` URL-paraméterrel jelenik meg; ez kényelmi elrejtés, nem hozzáférés-védelem. Paraméter nélkül a panel megnyitása is tiltott.
- Ablakcím és menüpont: Fejlesztői eszközök. Alcím: Tesztmódok. Jelenetgomb: A mikroszkóp megtalálása – jelenet. Szöveg: „A teszt külön memóriában fut. A normál farmod megmarad.”
- A paraméter újratöltés és tesztből kilépés után is a hivatkozás része marad.

- A mikroszkópos jelenet tesztgombja alatti rövid leírás: „Indulás a fészekminta megszerzése előtt.”

### Verziószámozás pontosítása — 2026. október 28.
- A játék száma ismét 0.1.0; a fejlesztői funkciók megmaradnak. A jövőbeli emelés előtt kérdezni kell, és kizárólag kifejezett egyeztetés után nőhet a verziószám. Commit és közzététel változatlan számmal is készülhet.
- A fejlesztői jelenetgomb és leírása közös bal oldali igazítást kap.

### Hibabejelentés — 2026. október 28.
- GitHub Issues használatos. Menüben az Irányítás mellett, Főmenü alján visszafogott hivatkozásként jelenik meg a Hibabejelentés. Új böngészőlapon nyílik; nem küld automatikusan hibajegyet.
- A Description elején előre szerepel a „Mi történt?” és „Hogyan lehet előidézni?” címsor, üres helyekkel a játékos válaszának. A technikai blokk játékverziót, rövid Git-buildazonosítót, böngészőt és operációs rendszert tartalmaz. A címet, leírást és képet a játékos adja meg a GitHubon. Farmadat, mentés, játékidő nem kerül a hivatkozásba.
- Buildazonosító automatikusan a fordításkor használt Git-commitból (CI-ben GITHUB_SHA), a játékverzió változatlanul 0.1.0. Verzióemelés nincs.

- A Főmenü lencséjének háttérképe nem nagyítható animációval; a részecskék mozgása megmarad. A Hibabejelentés lábléchivatkozás nem változtathatja meg a háttér vagy a menü elrendezési méretét.

- A halakat a tópart közeléből a teljes vízfelületre dobhatjuk; célzásuk nem igazodik a kert rácsához. A tavi növények lehelyezési távolsága változatlan. Egy megvett vadkacsafészek után a vásárlási gomb inaktív, további fészekért nem vonható le arany. A Főmenü finom háttérmozgása visszatér, kizárólag eltolással, változó nagyítás nélkül.

- Pontosítás a Főmenü hullámzásához: a felhasználó az eredeti mozgás teljes visszaállítását kérte, az 1.008–1.025 közötti enyhe skálázással együtt. Ez felülírja a korábbi, állandó nagyítást előíró döntést.

### Noah küldeménye – erdei kísérlet, fejlesztői teszt — 2026. október 28.
- Kizárólag a `?dev=1` Fejlesztői eszközök memóriában futó tesztmódja; a normál játék története és mentése változatlan. A játékverzió marad 0.1.0, mentésformátum 18.
- Végleges sorrend: Noah levele és koncentrátuma → beszélgetés Simonnal és bolti botfejlesztés → a meglévő patakhídon át déli erdei út → harc és gyűjtés → hazatérve az első kivonat elkészítése és megfigyelése. Nincs erdei út előtti első keverék.
- Noah levelének aggasztó bekezdése a felhasználó eredeti szövege, változtatás nélkül: „A város környéki méhészetek közül többnél gombás fertőzést találtak a fiasításban. Nagy rajtunk a nyomás, hogy a hatóanyagot minél előbb biztosra fejlesszük, mert már egész méhcsaládok pusztultak ki, és a továbbterjedés felszámolásában néhányan a megmaradt családok elpusztítását gondolják helyesnek, ez azonban még nagyobb kárt okozna a természet egyensúlyában.”
- A koncentrátumot a laborban megfigyelt tárolási szétválás miatt csak friss, lehűlt hordozókeverékhez adjuk. Ez a történet kísérleti készítménye, nem valós recept. Noah négy adagot és a gyantás hordozó előkészítéséhez szükséges segédanyagot küld.
- A végleges új hozzávaló vörösfenyőgyanta. Nem fiktív növény/gomba és nem pecsétviaszgomba. Simon mondja el a déli erdei lelőhelyet; célként megjelenhet: „Kérdezd meg Simont a kötőanyagról.” Ez kifejezett felhasználói kérés, kivétel az általános, megoldást el nem áruló célokra vonatkozó szabály alól.
- Megerősített túrabot: **25 fa + 14 ócskavas + 310 gold**, Simonnál, a bolt kínálatában. Nincs lenszövetköltség; a markolat anyagát a munkadíj tartalmazza. A bot fémhüvelyt és kötözött markolatot kap, szélesebb, erősebb ütést ad.
- Próbarecept: 2 vadkakukkfű + 2 lándzsás útifű + 1 vörösfenyőgyanta + 1 adag koncentrátum. A csalán megmarad más felhasználásra. A teszt biztosítja a gyógynövényeket és a fejlesztés szükséges készletét, de a teljes folyamatban a gyantát harc után kell megszerezni.
- A déli erdő a patakhídtól folytatódik, az ismert indagubanccal és spórapamaccsal, valamint az új, erősebb gyökércsomóval. A gyökércsomóval lezárt átjáró mellett nem lehet elsétálni. Figyelmeztető mozdulat után támad, majd a visszahúzódáskor sebezhető. Vereségnél Sam hazakerül, tárgy- és aranyveszteség nélkül.
- A gépben az összetevők külön behelyezhetők; kivonás, szűrés, hűtés, majd a koncentrátum hozzáadása következik. Ablakbezárás nem veszi el a folyamat állapotát, egy készítés nem vonhat le kétszer alapanyagot. A mikroszkóp alatt kontroll és kezelt minta hasonlítható össze, kézi élességállítással. A siker nem bizonyítja a természetbeli vagy méhek melletti biztonságosságot.
- Kezdőpontok: teljes folyamat Noah levele előtt; Simon; patakhíd; kivonatkészítés előtt. Újraindítás mindig a tesztbe belépéskor megőrzött farmmásolatból indul. Kilépés vagy frissítés eldobja az egész kísérletet.

- A déli erdő a küldetés előtt lezárt átjáró és sűrű növényzeti takarás mögött marad, veszélyt jelző táblával. A normál játékban még nincs hozzáférés; a fejlesztői tesztben a Simon beszélgetése után elérhető botmegerősítés nyitja meg. A lezárás oldalról sem kerülhető meg, de egy korábbi mentésben már mögötte álló játékost nem zárunk bent.

- A fejlesztői URL-paraméter neve nem kis-/nagybetűérzékeny: `?dev=1`, `?DEV=1` és vegyes írásmód is működik, minden fejlesztői belépési pont ugyanazt a közös ellenőrzést használja.

### Noah-teszt következő változata — 2026. október 28.
- Noah válasza a mintaküldés napjától számított harmadik reggelen érkezik (hétfői küldés → csütörtöki válasz). A tesztben külön kezdőpont van a küldés utáni várakozáshoz; a teljes folyamat közvetlenül a válasz napján is indítható. A dátum és az archívum a teszt külön állapotához tartozik.
- Olvasatlan válasz esetén a postaláda fölött pulzáló boríték látszik. Átvétel után a levél kikerül a postaládából, és a Történet ablakban, a bevezető után, dátummal ellátott fejezetként olvasható vissza.
- A Célok fül minden már elért lépést megőriz sorrendben, teljesítéskor pipával. A HUD csak az aktuális feladatot mutatja, kész kísérlet után nem marad helyette ál-cél.
- A botfejlesztés csak Noah levelének átvétele és Simon beszélgetése után kerül a bolti kínálatba. Külön feladat: „Erősíttesd meg a túrabotot”. A következő cél és a déli átjáró megnyitása a fejlesztéshez kötött.
- Pontos cél: „Szerezz vörösfenyő gyantát a kísérlethez”. A déli erdőben a vadkakukkfű, lándzsás útifű és csalán is gyűjthető, a meglévő háromnapos újraszedhetőséggel és alapanyag-szereppel.
- Az erdei út kanyargós, sűrű növényzettel, gyökérszűkületekkel és ködös mocsárral, amelyen kőszigetekre ugrálva kelhetünk át. Rossz lépéskor Sam rövid süllyedő animáció után az utolsó biztos pontra jut, és 1 szívet veszít; tárgyat vagy aranyat nem. Elfogyó életerőnél a szokásos biztonságos hazajutás érvényes.
- A kivonatkészítés külön, irányítható műhelyközeli: Sam WASD/nyilakkal vagy kattintással mozog, E-vel vagy kattintással veszi fel és dobja az üstbe a hozzávalókat. Utána a szűrőt, hűtőspirált és a koncentrátumot kézzel kezeljük. Az elfogadott főhős meglévő grafikáját használjuk; a minijáték nem új karakterterv.
- A minijáték bezárása megőrzi a felvett hozzávalót és a gép állapotát a teszten belül; újranyitás nem számolhatja el újra a recept költségét.
- **A normál történetbe való későbbi beépítéskor a történetvégi jelzést el kell mozgatni a mintaküldés utánról a friss történeti végpontra.** A teszt ezt már a kezelt minta megfigyelése után mutatja, az elfogadott szöveg változtatása nélkül. A normál játék még nem kapta meg a teljes új fejezetet.

- A fejlesztői Noah-tesztben a „Következő reggel” gomb csak a memóriabeli példány napját lépteti; a háromnapos válaszvárás így valós reggeli átmenetekkel is tesztelhető. A mocsár külön kezdőpontból is indítható.

### Noah-teszt finomításai — 2026. október 29.
- Noah válaszát a postaláda meglévő sárga zászlója jelzi, ugyanúgy, mint a rendeléseket; külön borítékjelzés nincs.
- A megerősített túrabot termékkártyája az aranyösszeg alatt, a többi termék között szerepel.
- A mocsárban barnás buborékok nőnek és kipukkadnak, iszapfröccsenéssel és vízgyűrűkkel. Első megközelítéskor „Mocsár” című rövid Sam-gondolat jelenik meg.
- Erdei vereségnél a hazajutás szövege kiegészül: „Talán legközelebb vihetnék magammal némi élelmet…” A borsó is ehető, a bogyósokhoz hasonlóan egy darab egy szívet tölt; teljes életerőnél nincs Eszem gomb.
- A gyökércsomó külön-külön lendíti és csapja földbe messzire nyúló gyökereit. A becsapódási helyeken por száll fel, a sebzés ezekhez a csapásokhoz kötött.
- A déli erdőben hét kisebb ellenfél és a gyökércsomó vár; a mocsár kőszigeteire nem helyezünk ellenfelet. Nagy, lila, világos pettyes gombák díszítik, melyek éjszaka derengenek.
- Gyantaszedéskor az első vizsgálati ablakból az Összegyűjtöm gomb közvetlenül visszavisz a játékba; második megerősítő szöveg nincs.
- A kivonatkészítő irányítható közelije teljes képernyős. A részletesebb főzési minijáték és az új erdei ügyességi feladat szabályai még tervezésre várnak, nincsenek véglegesítve.
- A Történet archívumába további fejezetet csak a felhasználóval történő tartalmi egyeztetés után teszünk. A mostani kérés nem engedély minden párbeszéd automatikus archiválására.
- A gyökércsomó és a világító gombák kipróbálásához külön esti kezdőpont is van a memóriabeli Noah-tesztben.

### Jóváhagyott folytatás — 2026. október 29.
- A megtermelt zöldségek és gyümölcsök, beleértve a gyümölcsfák termését és minden későbbi terményt, egy darab elfogyasztásával 1 szívet töltenek. Nincs történeti, szint- vagy tesztmód-feltétel: már a játék legelejétől ehetők. Hullott gyümölcs és vetőanyag nem ehető. A közös termény-/gyümölcsfa-regiszter az ehetőség forrása; teljes életnél nincs Eszem gomb.
- Minden új levéltípus ugyanazt a meglévő sárga postaládazászlót használja. Ha részleges átvétel után bármi marad a postaládában, a jelzés megmarad. Ez a közös fejlesztési szabályzatba is bekerült.
- Jóváhagyott történeti fejezetek: Leo felvetése; az első szarvas faliméh; a kert üres terméshelyeinek megfigyelése; a Műhely és a berendezés felismerése; a fészekminta mikroszkópos megfigyelése; Sam Noah-nak küldött levele; Noah válasza; az első kísérlet eredménye. Csak a már átélt esemény jelenik meg. Az új mentések külön eseménysorrendet tárolnak; a megfigyelés tényleges ideje dönti el például, hol kerül az üres terméshelyek bejegyzése a történeti sorba. Régi mentéseknél a meglévő állapotból pótoljuk a fejezeteket, kitalált dátum nélkül.
- A déli erdő új ügyességi része a szakaszosan spórát fújó gombamező. A gombakalapok a kibocsátás előtt megfeszülnek, majd a szél végigsodorja a spórát az ösvényen. Korhadt törzsek mögött védett pihenőpontok vannak; a köztes csendes szakaszban át lehet haladni. A spóratalálat egy szívet vesz el, az erdei biztonságos hazajutás szabálya megmarad.
- A kivonatkészítő teljes képernyőn, nagy, részletes tartállyal, szűrővel, hűtőspirállal, csövekkel, szelepekkel és folyadékkal jelenik meg. A hő és a mozgó folyadék látható, a keverés, szűrés és töltés aktív, nyomva tartott művelet. Egérrel és billentyűzettel is kezelhető.
- A gyantát Noah mellékelt előkészítő anyagával külön edényben hordozóvá készítjük, keveréssel. Nyers gyanta nem dobható a vizes üstbe. A kész hordozó és a két gyógynövény bekerül az üstbe, majd kézi fűtés/keverés, szűrés, hűtés, a koncentrátum hozzáadása és az üveg megtöltése következik. A recept az eredeti mennyiségeket használja; új vásárolandó segédanyag nem került bele.
- A folyamat bezáráskor a teszten belül megmarad, az alapanyagokat csak egyszer vonjuk le. A normál mentést a fejlesztői jelenet nem módosíthatja. A Noah-fejezet és a déli terület továbbra is fejlesztői teszt; az ehetőség és a már átélt történeti események archívuma a normál játékban is működik.

### Műhely, térkép és teljesítmény — 2026. október 29.
- A déli erdő csak Noah levelének átvétele, a Simonnal folytatott beszélgetés és a megerősített túrabot megvásárlása után nyílik meg a Noah-tesztben. A normál változatban még zárt.
- A kivonatkészítés visszakerült az eredeti Műhely valódi Phaser-játékterébe. A szoba rajza és berendezése megmarad, csak a gép munkarészei és hozzávalói kapnak interakciót. Nincs második, külön megrajzolt szoba, minijáték-vászon vagy körülötte ablakkeret. A kamera közelebb mutatja a meglévő gépet, a játékteret a teljes képernyőn használjuk.
- A következő felveendő tárgy vagy használandó géprész fénylő gyűrűt, pulzáló nyilat és hozzá vezető mozgó fénypontokat kap. Egy rövid, feltűnő sor jelzi az aktuális műveletet. Kézben tartott gyantás hordozónál az üst a kijelölt célpont; a fűtés után külön jelzés vezet a nyomva tartva működő keverőkarhoz.
- A gombák takarásában álló spórapamacs kijjebb került, a vörösfenyő melletti pedig távolabb került a gyantaszedés interakciós körétől. Kattintásnál a célzott hely is számít: távoli ellenségre célozva nem indítunk közeli gyantaszedést.
- A statikus déli táj egyszer gyorsítótárazott képpé alakul, nem több ezer rajzparancs fut újra képkockánként. A Noah-cél lekérdezése nem másolhat teljes mentést; a begyűjthetőség előnézete nem klónozhat birtokállapotot. A változatlan szerszám nem rajzolódik újra, az időjárás napi eredményét gyorsítótárazzuk.
- Új térkép, egyelőre csak tesztmódban: M nyitja/zárja, Esc és Vissza is bezárja. A normál játékban nem aktív, az Irányítás csak teszt közben jelzi a billentyűt. A Műhelyben zajló munkát a térkép megnyitása szünetelteti, a kézben tartott tárgy megmarad.
- Jóváhagyott nevek: északi erdő — Öregfák ligete; déli erdő — Déli erdő; mocsaras szakasz — Mocsár. Utóbbi új nevekről még csak ötletelés folyik, a javaslat nem átnevezési engedély. A már létező nevek megmaradnak: farm saját neve, Otthon, Műhely, Falu, Faiskola, Kertitó Szaküzlet, Műhelybolt. Az Erdei ösvény útjelző továbbra is az ösvényt nevezi meg.
- Az Irányítás Ablakok részében tesztmódban „M · Térkép megnyitása / bezárása” szerepel; normál játékban nem hirdetünk még nem elérhető funkciót.
- A vörösfenyős szakasz külön fejlesztői kezdőpontot kapott a közeli ellenfél és a fa interakciójának teszteléséhez.

- Térképarculat: botanikai terepnapló, meleg papír, tintás növénydíszek, nagyobb feliratok. A generált látványterv hangulati minta: a működő térképen kizárólag a meglévő pálya épületei és helyszínei szerepelhetnek; templom, romok, új útvonal vagy helyszín nem kerülhet rá pusztán a kép alapján.
- A déli erdei mocsár érkezési figyelmeztető ablaka és a gyökércsomó feletti név nem jelenik meg. A fizikai veszélyjelző tábla megmarad.
- Kivonatkészítéskor a célpont neve a kamera nagyításától független, éles szöveg; a munkafelületek és a felirat nem takarhatják Samet.

- A déli erdő memóriabeli tesztjében két kipróbálható ügyességi rész van: láthatóan megduzzadó gombákkal előre jelzett, szakaszos spórakifújás; valamint egy mocsáron átvezető, Sam alatt süllyedő és oldalra billegő, folyamatos fatörzs. A törzsről leesés a meglévő mocsári visszahelyezés és egy szív levonásának útvonalát használja, tárgy- és aranyvesztés nélkül. A feladatokhoz nem készül külön fejlesztői kezdőpont; az erdő bejárása közben próbálhatók ki.
- A híd utáni ösvény saját földszínű alakja fokozatosan szélesedik és erősödik; nem kerül zöld téglalap a meglévő tájra. Az északi fák koronái külön rétegben a déli talaj fölött maradnak.

- A törött fatörzs alatti mélyedés is mocsaras, barnás, növekvő és kipukkanó buborékokkal. A buborékok nem takarják a járható törzsdarabokat. A törzs Sam súlya alatt süllyed és jobbra-balra mozog; az átkeléshez nem kell ugrani. A mellette lévő lila gomba nem fúj gázt, és nincs gázkifújást előjelző animációja. A külön spórás átjáró megmarad.

- A fatörzs szélén Sam lábának átfedése még alátámasztásnak számít; a valódi lelépés rövid türelmi idő után okoz leesést. A billegés és a süllyedés ugyanazt a járható felületet követi.
- Az éjszakai gombák új látványa felváltja a fényfüstöt: csak a gomba teste világít, a talajon enyhe lilás visszfénnyel. Nincs fehér fénygyűrű vagy felszálló fénykör.

- A gyantát adó vörösfenyő az ösvénytől oldalt, mohás földháton áll egy párás, tűlevelekkel borított kis mélyedésben. A tisztás nyitott és körbejárható, a fa törzse akadály; a gyanta minden oldalról megközelíthető. Az ösvény utolsó kanyarja elkeskenyedve simul a tisztás talajába.
- A vörösfenyő egységesen rajzolt, szabálytalan kérgű törzset, szétfutó gyökereket és levegős, lehajló tűleveles ágakat kap. Hátul sűrűbb fák, a tisztás szélén lila gombák keretezik. Alacsony, lassan mozgó pára és napos nappal keskeny, meleg fényfolt emeli ki a gyantát; éjszaka csak a környező gombák korábban egyeztetett testfénye dereng.

- Annie érkezési felső felirata „EGY KEDVES SZOMSZÉD, ANNIE”, alatta nincs ugyanezt ismétlő cím. Leo érkezési felső felirata „ÜDV A SZOMSZÉDBAN”; így kezdi: „Szia, Leo vagyok, én vezetem a falusi faiskolát.” Mindkét érkezés közös portrés megjelenést használ, a magok/ajándék készletbe kerüléséről szóló rendszerüzenet a beszédbuborékon kívül jelenik meg.

- Ki nem helyezett madárodú esetén másnap nem jelenik meg a „De jó! Kiteszem a madárodút.” gondolat. A már kihelyezett odúhoz kapcsolódó, madaraknak örülő gondolat megmarad.

- Az első napon a verandai napló körül finom, kör alakú pulzáló jelzés látszik. Első kattintásra külön segítség magyarázza az E-s közeli interakciót, a napközben is bármikor választható reggelig pihenést és az automatikus mentést. A segítség nem lépteti a napot. A segítség nyugtázása farmonként mentődik; csak a ténylegesen megnyitott segítség bezárása után tűnik el a jelzés, a későbbi napokon nem jelenik meg. A régi mentések új formátumverzió nélkül olvashatók.

- A „Napló és mentés” segítség az Irányításban is állandóan elérhető, az első napi ablakéval közös szövegforrásból. Az Irányításban nem indít új napot és nem jelenít meg újra villogó jelzést.

- A napló kattintási területe elsőbbséget kap az elé álló látogatóval szemben. Ha egy érkezési beszélgetés mentése még folyamatban van, a naplós segítségkérés megmarad; a két ablak nem írhatja felül egymást. A napló köre erősebb arany kontúrt és enyhe pulzáló fényt kap.

- A korábbi első napi naplójelzésnél a „megnyitottnak” mentett állapot nem bizonyította, hogy a segítség olvasható is maradt. Az első napi régi mentésekben a javított segítség egyszer újra felkínálható; ezután külön, opcionális nyugtázási jelző őrzi a ténylegesen megnyitott és bezárt segítséget. A 18-as mentésformátum és a farm többi állapota változatlan.

- A napló körjelzésének középpontja rögzített: a kör finoman összehúzódik és kitágul, oldalirányú vagy függőleges elmozdulás nélkül. A teljes látható kör kattintható. Első kattintáskor a segítség nyílik meg, nem a napló saját ablaka; csak a segítség nyugtázása után vált át a napló normál megnyitására.

### Első napi segítségek finomítása
- A napló egyszeri segítségablakában nincs felső címke; címe „Napló és mentés”. Szövege: „A naplónál bármikor reggelig pihenhetsz, akár napközben is. Nem kell megvárnod az estét.” és külön bekezdésben „A játék automatikusan is menti a haladásodat.” Az E-s útmutatás továbbra is olvasható az Irányításban.
- Leo ajándékának külön útmutatása: „6 vadvirágmag a készletedbe került. Kapálás → Ültetés → Öntözés.”
- A Készletben a vadvirágmagok ikonja körül a naplóéhoz igazodó, rögzített középpontú arany kör pulzál. Mindaddig megmarad, amíg van el nem ültetett vadvirágmag; csökkentett mozgás mellett álló jelzés.
- A veranda teljes fapadlója és lépcsője járható, de nem művelhető terület. A teljes ültetőhely átfedését ellenőrizzük, nem csak a középpontját.
- A kapálható terület szigorítása nem teheti olvashatatlanná a régi mentést. A korábban verandára került földkockák és növények adatait a mentésellenőrzés megőrzi; az új műveletek a jelenlegi területi korlátozást követik. A mentésformátum változatlan (18).
- A régi verandás földet betöltéskor takarítjuk el a validált másolatból. A beültetett növényt ültetőanyagként visszaadjuk, a vadvirágot is; az eredeti tárolt példányt nem módosítjuk a dekódoláskor. Betöltési hiba esetén ESC-pel elérhető a Főmenü biztonságos helyreállítási nézete és az eredeti mentés letöltése, új játék rámentése nélkül.
- Korábbi, azóta megszüntetett megoldás: az első sikeres új földkocka kapálása után egyszer jelent meg az „Ültetés” segítség: „A Készletben válassz magot, majd kattints a felkapált földre.” Sikertelen kapálás vagy a föld visszaegyengetése nem fogyasztja el. A jelző a kapálással együtt mentődik; régi mentésekben az új, opcionális mező hiánya megengedett. Más nyitott ablakot nem ír felül.

### Ágyban pihenés és mentési segítség
- Az ágy mellett E vagy az ágyra kattintás indítja a rövid alvást, takaróval, finom légzőmozgással és Zzzz felirattal. A naplóval közös napváltást és mentést használja, nappal is. Az ismételt kattintás és billentyű nem indít újabb napváltást. A következő reggel a megszokott helyen kezdődik; sikertelen mentésnél marad az aktuális nap és a biztonságos eredeti helyzet.
- Az egyszeri „Napló és mentés” ablak szövege: „A naplónál, vagy a házban lévő ágyban bármikor reggelig pihenhetsz, akár napközben is. Nem kell megvárnod az estét.” és „A játék automatikusan is menti a haladásodat.”
- Az Irányítás három pontja: „Menj a verandán lévő naplóhoz, vagy az ágyhoz, és az E billentyűvel lépj vele interakcióba.”; „Bármikor reggelig pihenhetsz, akár napközben is. Nem kell megvárnod az estét.”; „A játék automatikusan is menti a haladásodat.”

### Ültetési segítség megszakító ablak nélkül
- A kapálás utáni ültetési felugró ablak megszűnik. Leo vadvirágmag-ajándéka után a kapa ikonját rögzített középpontú, összehúzódó–kitáguló arany kör jelzi az első sikeres új kapálásig. Sikertelen kapálás vagy föld-visszaegyengetés nem teljesíti.
- A vadvirágmagok Készletben látható körjelzése megmarad. Az első elültetett vadvirág után az öntözés ikonja ugyanilyen körjelzést kap, az első sikeres vadvirágöntözésig. Már nedves földet nem kér újra öntözni, a kialakult vadvirágos kertnél nem kezdi újra az alapsegítséget.
- A körök a meglévő jelzés közös CSS-animációját használják. Az elvégzett lépéseket a sikeres művelettel együtt mentjük, opcionális mezőkkel, változatlan mentésformátummal. Nem kerül új tárgy az alsó eszközsávra.
- Az ültetési körök időtartama módosult: a kapa jelzése mind a hat vadvirág elültetéséig marad; az öntözésé az első ültetéstől addig, amíg mind a hat vadvirág legalább egyszer vizet kapott. Részleges ültetésnél mindkét eszköz jelzése látható. A korábbi egyetlen sikeres műveletet jelző mezők már nem zárják le a segítséget. A növények meglévő mentett növekedéséből és talajnedvességéből állapítjuk meg a teljesülést; az eső továbbra is helyettesíti az öntözést.
- Pontosítás: a jelzések teljesülése nem függ a magok elültetésétől. Hat különböző hely sikeres felkapálása után a kapa körjelzése eltűnik; hat különböző hely egyszeri megöntözése után az öntözésé is, akkor is, ha mind a hat mag még a Készletben van. Az öntözés jelzése már az első felkapált hely után megjelenik. A teljesített helyeket a sikeres művelettel együtt mentjük; kiszáradás vagy üres föld visszafüvesedése nem indítja újra a segítséget. Régi mentésekben a meglévő földek, nedvesség és vadvirág-növekedés alapján vesszük figyelembe a megállapítható korábbi munkát. A magok készletbeli köre továbbra is az elültetésükig marad.
- Esős napon az öntözés körjelzése soha nem jelenik meg, részlegesen előkészített kertnél sem: ilyenkor az eső helyettesíti az öntözést. A kapa jelzése ettől függetlenül működik.

### Megerősített túrabot jelzése (Noah-tesztmód)
- Az eszközsáv rövid neve továbbra is „Túrabot”. A megerősített változat ikonján ezüstszínű fémfoglalat látszik, kártyájának jobb felső sarkában kis ezüst csillag jelenik meg.
- A Simonnál sikeresen átvett fejlesztés csillaga a bolt bezárása után egyszer röviden felcsillan, majd álló jelzés marad. A már fejlesztett állapotból induló teszthelyzet nem játssza újra az átvételi villanást. Csökkentett mozgásnál nincs villanó animáció.
- A jelzés a memóriabeli Noah-teszt fejlesztési állapotát követi; a normál farmot és mentésformátumot nem módosítja. A normál túrabotnál nincs csillag vagy fémfoglalat. A Készlet túrabotikonja is a megerősített változatot mutatja a tesztben.

### Erdei veszélyzene
- Külön, saját Web Audio-kompozíció: feszesebb moll hangzás, mély lüktetés, rövid pengetések és visszafogott magas motívum. Nincs külső hangfelvétel vagy új függőség.
- Az Öregfák ligetében a pihenőpadhoz érve váltunk erre a zenére, az erdei ösvény elején még a megszokott dallam szól. A padtól befelé végig az erdei zene marad, nem csak az egyes támadások alatt.
- A tesztmód Déli erdejében a hídon, a déli terület kezdetén indul, és az egész Déli erdőben szól. Hazatéréskor vagy a faluba visszaérve a játékos kiválasztott dallama tér vissza. A választott dallamot és a némítást nem írja felül, a háttérbe tett lap hangja szünetel.

### Nyitott vörösfenyős tisztás (Noah-tesztmód)
- A gyantás fa egy tágasabb, körbejárható tisztás bal oldalán áll. Hosszú, csupaszabb, időjárás koptatta törzse és szabálytalan oldalágai vannak, ritkás, csüngő tűlevélcsomókkal. A korábbi szabályosan emeletes, háromszögű lomb és a talpszerű gyökérállvány megszűnik.
- A gyökerekből rövid, görbe szakaszok bukkannak elő, majd mohába és tűlevélavarba vesznek. A mélyedés finom terephajlat, a fa nincs látványos emelvényen.
- A tisztás közepét és az odavezető út végét szabadon hagyjuk. A szélén sekély, tükröződő esővízmélyedés, mohás korhadó fatörzs, páfrányok és néhány besüllyedt kő látható. A háttér és oldalak erdőkeretet kapnak, az előtér fái nem takarják el a tisztás közepét és a korhadó törzset.
- Finom, alacsony pára, napsütésben meleg fény, porszemek, enyhén mozduló fű és apró vízfodrok adják a hangulatot. A fa sérült ághelye alatt régi borostyános gyantafolyások látszanak. A gyantagyűjtés helye és elérhetősége megmarad; új veszély vagy küldetés nem kerül ide.

### Vörösfenyős mélyedés és tobozgyűjtés – tesztmód
- A háttér fái megmaradnak. A vörösfenyő tűlevélcsomói világosabb, hűvösebb zöldet és finom sötétebb szegélyt kapnak, hogy elkülönüljenek a háttértől. A friss gyanta sötét kéregrepedés előtt, élénk borostyánszínnel és világos csillanással látszik.
- A tisztás mélyedésének oldalán földes partél, lejtőárnyék és néhány előbukkanó öreg gyökér jelenik meg. Az ösvény végétől nyitott, fokozatos lejtő vezet be; Sam és árnyéka vizuálisan lejjebb kerül a mélyedésben. A mentett helyzet és az ütközési koordináta nem változik.
- A vörösfenyő apró, barna, korábbról lehullott tobozai gyűjthetők a tisztáson. Egy gyűjtés véletlenszerűen 2–3 tobozt ad; a gyűjtőhely három játéknappal később újra feltöltődik. A tobozok későbbi kézműves alapanyagok, jelenleg nincs hozzájuk új recept vagy ár.
- A „Vörösfenyőtoboz” a meglévő egységes Készlet-rácsban szerepel, saját ikonnal és mennyiségjelzéssel, normál rekeszfoglalással és tárolóládába rakhatósággal. Tilos miatta külön kézműves kategóriát létrehozni. A gyűjtőhely kizárólag a Noah-tesztben érhető el; a normál mentés nem módosul. Az új alapanyagszám opcionális, a korábbi mentések változatlanul olvashatók.

### Szétszórt tobozok és esti gombafény – tesztmód
- A 2–3 toboz mennyisége megjelenéskor dől el. A darabok a mélyedés bejárható talaján, egymástól elkülönülve, véletlenszerű helyen és elfordulással jelennek meg. Nem kerülnek a vízbe, a korhadó fatörzs alá vagy a gyantás törzs rajzára.
- Egy Gyűjtés/E/kattintás egyetlen tobozt vesz fel; a többi a földön marad. Az utolsó darab felszedésétől számított három játéknap után új, véletlenszerű elrendezés jelenik meg. A Készlet továbbra is a közös rácsot használja, változatlan rekeszszabályokkal.
- A gombák éjszakai fénye hangsúlyosabb: a kalap, a lemezek és a szár lilás fénye a gomba alakját követi; a környező talajon lágy, szabálytalan fényfolt jelenik meg. Nincs fehér fénykarika vagy felszálló fénygömb. A fény lassan, visszafogottan lüktet. Az emisszió külön rétege az éjszakai sötétítés fölött látszik, nappal és az erdőn kívül rejtett, a teszt lezárásakor eltávolítjuk.
- A spórapamacsok életereje mindkét erdőben 3. A sima túrabot egyet, a megerősített kettőt sebez: legyőzésükhöz rendre három, illetve két sikeres találat kell. Az életerőcsík az ellenfél definíciójának tényleges maximumát követi.

### Ártalmatlan világító gombák az északi erdőben
- Az Öregfák ligetébe és a hozzá vezető erdei ösvény mellé is kerül néhány lila, pöttyös díszgomba. A déli gombák közös rajzolását és éjszakai fényét használják: a testük lilásan világít, a talajon lágy derengés látszik.
- Ezek a gombák a normál játékban is láthatók, teljesen ártalmatlanok: nincs támadásuk, mérgező gázuk, sérülési vagy ütközési zónájuk. Nem tartoznak az ellenségekhez, nem változtatják meg az erdei harcot.
- Az elhelyezésnél a kalap és a talajszinti rész is szabadon hagyja az ösvényeket, a padot, a túrabotot, a fészkes törzset és a gyűjthető növényeket. A fény nappal és más helyszíneken rejtett. Nem igényel mentésformátum- vagy verzióváltást.
- A híd felé vezető füves átjáróban álló jobb oldali díszgomba a felhasználó képe alapján a pad fölötti, keletebbre fekvő szabad foltra került (−400, 880). Az átjáró szabad sávját akkor is védjük, ha nincs rá festett ösvény.
- A további képeken jelzett helyekre is kerültek ártalmatlan díszgombák: a falu felé forduló erdei ösvény melletti szabad foltra (174, 966), illetve egy nagyobb gomba a falu nyugati, patakhoz közeli füves részére (30, 1260). A környező fákat nem töröljük és nem ritkítjuk.
- A gombák külön fénye a Phaser kirajzolása után, a kamera aktuális renderelési mátrixából kapja a képernyőpozícióját. Nem használhat előző képkockából származó kamerahelyzetet: séta és futás közben is a kalaphoz és a szárhoz kell rögzülnie. A közös megoldás mindkét erdő gombáira érvényes; eltávolításkor az eseményfigyelőt is lekapcsoljuk.


### 0.2.0 — teljes Noah-fejezet a rendes játékban (2026. október 31.)

A felhasználó elfogadta a tesztelt fejezetet és minden kapcsolódó kiegészítését a normál játékba. Ez a döntés felülírja a korábbi, kizárólag tesztmódra vonatkozó korlátozásokat: Noah válasza, Simon fejlesztése, Déli erdő, vörösfenyős mélyedés, gyanta, külön gyűjthető tobozok, gyógynövények, ellenfelek, Műhely-kísérlet és az eredmény megfigyelése normál mentéssel működik. A térkép M-mel normál játékban is nyitható; a feliratok élessége, a gombák fénye és elhelyezése, a zeneváltások és az ezüstcsillagos botjelzés megmaradnak.

A fejezet a fészekminta elküldésekor indul, Noah válasza három nap múlva érkezik. Régi mentésnél a valóban tárolt elküldési napot használjuk; hiányzó dátumnál a folytatás napjától számolunk, nem találunk ki múltbeli dátumot. A mentés a megvásárolt fejlesztést, gyűjtési várakozást és a kivonatkészítés közbeni állapotot is megőrzi; a formátumszám 18 marad. A fejlesztői helyzetek továbbra is csak memóriabeli másolatot módosítanak.

Az Öregfák ligetébe és a Déli erdőbe visszatérve újra megjelennek a szörnyek; ez nem törli a történeti teljesítést vagy a megszerzett anyagokat. A korábbi történetvégi üzenet változatlan szöveggel az első kísérleti eredmény megfigyelése után jelenik meg. A következő levél és történeti folytatás nincs ebben a kiadásban.


### Bejárható formanyelvi látványteszt — 2026. október 31.

- Külön, memóriában futó mintafarm a Fejlesztői eszközök „Látványteszt · Lilás–türkizes erdőszél” gombjáról. A normál farm és a biztonsági másolata a `SaveStore.beginTest()` védelme alatt marad; kilépéskor újra az eredeti farm töltődik be. A látvány beállítása nem kerül a mentésbe.
- Első mintaterület a ház–veranda–kert–tó környéke. Hűvös türkizes zöldek, kevés mályvás árnyék és lila virágzat; a ház meleg tónusai megmaradnak. Szilárd, lépcsőzetes pixelcsoportok, ritkás fűjelek, rétegzett bokrok és lombkoronák, páfrányok. Nincsenek földön elszórt virágszirmok vagy elmosódó fűfoltok.
- A meglévő utak, ültetőágyások, veranda-tárgyak és tóhoz vezető út szabadon maradnak. Az új díszfák törzsei kikerülhetők. Sam egyelőre a meglévő megjelenésével szerepel: a korábbi hajtervek nem jelentik egyik változat elfogadását sem.
- V-vel és az Eszközpanel gombjával ugyanazon a helyen váltható az eredeti és az új rajzolás. Nappali és esti fény választható; a teszt ideje nem halad magától. A normál játék és más tesztjelenetek eredeti látványa megmarad. A látványteszt első prototípus, nem a teljes világ végleges átrajzolása.


### A látványteszt cseréje: kidolgozott farm — 2026. október 31.

A felhasználó elvetette a korábbi, túl pixeles lilás–türkizes próbát. Helyette a jelenlegi játék formáit finomabban kidolgozó, rajzos látványteszt készül: meleg alap-paletta; változatosabb, erezett levelekkel rajzolt bokrok, páfrányok, sások és mohás kövek; finomabb házanyagok. A legutóbbi, a jelenlegi farmból kiinduló látványterv az irányadó. Nincsenek elszórt szirmok, elmosódó fűfoltok vagy felnagyított pixelcsoportok. Az aktív teszt neve „Látványteszt · Kidolgozott farm”; a korábbi próbát nem tartjuk külön választható lehetőségként. A memóriabeli elkülönítés, V-s összehasonlítás és fényválasztás megmarad. A normál játék látványa és Sam megjelenése nem változik ettől a próbától.


### Sam megjelenése és járása — kizárólag tesztben (2026. október 31.)

A felhasználó a jelenlegi Samet választotta alapul, javított copffal és arányokkal, kidolgozottabb ruházattal és könnyedebb járással. Nem a korábbi karakterlap A/B figurája készül el. A barna haj, krémszínű ing és olívazöld nadrág megmarad. A copf összefüggő, keskenyedő forma, a fej hátsó részéhez kapcsolódó hajgumival; finomított váll–kar átmenet, gallér, gombok, zsebek, varrások, felhajtott ujj, öv és bakancsrészletek egészítik ki. Csak a memóriabeli Kidolgozott farm látványtesztben működik; külön gombbal hasonlítható össze az eredetivel. A normál játék és a többi tesztjelenet eredeti Samjét és járását nem módosítjuk. A megjelenést nem mentjük a farmba.


### Madárodú takarásának javítása — 2026. november 3.

A „Madárodú” hibabejelentés alapján a lehelyezésnél a teljes odúsziluettet és a tetők/lombok/tárgyak látható területét ellenőrizzük, nem csak a talajpontot. A már álló odút az új fák, gépek és ládák lehelyezésénél is védjük. A korábbi takart odú betöltéskor egyetlen meglévő ajándékként visszakerül a Készletbe, a többi farmadat megőrzésével. A szabad helyen álló és a ládában őrzött odú változatlan marad. A Bontóvasas áthelyezési útvonal megmarad. Az előnézet és a lehelyezés a jelenlegi 24-es rács középpontját használja.


### Madárodú az épület előtt — 2026. november 3.

A felhasználó pontosítása alapján a teljes képi átfedést tiltó szabály túl szigorú volt. A ház és a Műhely előtti szabad talajon állhat odú úgy, hogy a fal egy részét eltakarja. Külön rajzrétegen jelenik meg az épületek előtt; nem kerül többé a talajba sütött képbe. A ház mögötti, tető által fedett hely tiltott marad, a veranda, lépcső és ajtók előtti sáv szabad marad. A fal előtt látható régi odúkat a betöltés megőrzi, nem teszi vissza a Készletbe. Más tárgyak, fák és tárolók takarását továbbra is ellenőrizzük.


### Egyszeri áthelyezési segítség — 2026. november 3.

Az első sikeresen elmentett madárodú-lehelyezés után egyszer megjelenik a közös, szereplő és felső címke nélküli segítségablak. Címe „Tárgyak áthelyezése”. Elfogadott szövege: „A madárodút később is áthelyezheted. Válaszd a Bontóvasat (4), majd kattints az odúra: visszakerül a Készletbe, ahonnan újra lehelyezheted.” A megjelenési jelző ugyanabban a mentésben rögzül, mint a lehelyezés; tiltott hely vagy sikertelen mentés nem fogyasztja el. Felvétel, újralerakás és újratöltés megőrzi a jelzőt. A mező opcionális, a régi farmok betölthetők, a formátum száma 18 marad.


### Bolti beszélgetések és alkatrészek — 2026. november 6.

A boltba belépés nem nyitja meg a vásárlóablakot. A pult vásárlói oldaláról E-vel, a szereplőre vagy a pultra kattintva a megszokott rövid köszöntés és a beszélgetési menü nyílik meg. Az elérhető történeti témák külön gombok; a Vásárlás külön nyitja meg a boltot. Innen és a történeti párbeszédből a Vissza a beszélgetési menüre vezet, annak Vissza gombja a játékba. Leo méhecskés beszámolója, az alkatrészek és Simon kísérleti beszélgetése csak a megfelelő téma kiválasztásával teljesülnek. A közös működés minden jelenlegi és jövőbeli boltra vonatkozik.

Az alkatrészekhez tartozó elfogadott gombnevek: „Az üvegedényről kérdezek”, illetve „A szűrőhöz szükséges anyagról kérdezek”. A hiányzó alkatrészek első felismerésekor Sam gondolata: „Talán érdemes lenne másokat is megkérdeznem ezekről.” A megjelenési jelző ugyanabban a mentésben rögzül; sikertelen mentés nem fogyasztja el, újratöltés után nem ismétlődik. A régi mentésekben opcionális mező, a mentésformátum és a játék verziószáma nem változik.


### Bolti tájékoztatás, alkatrészes teszt és életerő-segítség — 2026. november 6.

Simon Vásárlás utáni szövege: „A lentieknek a tervrajzát vásárolhatod meg (a megerősített túrabot kivételével, mely egyből az eszköztáradba kerül).” Az Öntözőrendszer bolti és tervrajzos leírása: „Egy sorban legfeljebb 6 növényt öntöz meg: a két oldalán 3–3 mezőt.” A tényleges hatókör nem változik.

A Fejlesztői eszközökben a „Műhelyalkatrészek · beszélgetésteszt” három kezdőpontja a Műhely (egyszeri gondolat előtt), Annie és Leo. Mindig memóriabeli másolat, a rendes farm megmarad.

Az első erdei belépéskor egyszer jelenik meg az „Életerő az erdőben” segítség. Elmagyarázza a sérülést és a Készletben elérhető Eszem gombot: egy zöldség vagy gyümölcs 1 szívet tölt vissza. A felhasználó külön kérésére öt nagy animált szív szemlélteti a sérülést (5-ről 3-ra), majd az evést (3-ról 4-re). A csökkentett mozgás beállítást tiszteletben tartja. A megjelenés sikeres mentéskor rögzül, ismételt erdei látogatáskor nem jelenik meg újra. Az ellenfelek visszatérése megmarad. A jelző opcionális; a régi mentések, a játék és a mentésformátum verziószáma változatlan.


### Életerő-segítség szövegpontosítása — 2026. november 6.

Elfogadott cím: „Életerő az erdőben”. Teljes szöveg: „Az erdőben az ellenségek megsebezhetnek. Ha csökken az életerőd, nyisd meg a Készletet (Tab), válassz egy nálad lévő zöldséget vagy gyümölcsöt, majd kattints az Eszem gombra. Egy darab elfogyasztása egy szívet tölt vissza.”


### Látványosabb életerő-animáció — 2026. november 6.

Jóváhagyott módosítás: sérüléskor röviden megremegnek a szívek; az elvesző két szív egymás után vörösen felvillan és kiürül. Evéskor a játék saját almaikonjából öt aranyló fénypont indul a negyedik szívhez. A szív alulról feltöltődik, majd megdobban és rövid fényudvart kap. A nyolc másodperces bemutató ismétlődik, a tényleges életerőt nem módosítja. Csökkentett mozgásnál statikus négy teli szív, egy üres szív és alma látszik. A megadott segítségszöveg változatlan.

A Fejlesztői eszközök „Életerő-segítség · animáció” gombja mentésmódosítás nélkül nyit előnézetet. Nem fogyasztja el és nem törli a normál játék egyszeri megjelenési jelzőjét.


### Egységes fejlesztői panel és alkatrészátadás — 2026. november 6.

A Fejlesztői eszközök egységes, elválasztóvonalas szakaszokat használ. Sorrend: műhelyalkatrészek, mikroszkópos vizsgálat, Noah erdei kísérlete, látványteszt, életerő-segítség előnézete. Minden teszt címe a szakaszfejlécben szerepel, indítógombja „Teszt indítása”; az előnézeté „Előnézet”. A látványteszt összehasonlító és fényváltó gombjai a saját szakaszában maradnak. A következő reggel Noah szakaszához, a tesztből kilépés külön lábléchez tartozik.

Az üvegedény/lenszövet témájának kiválasztásakor a sikeres mentés után bezárul a beszélgetés, és Sam fölött két másodperces tárgyátadó animáció jelenik meg a meglévő tárgyikonnal és +1 névjelzéssel. A kamera és a karakter mozgását követi, utána megszűnik. Sikertelen mentésnél nincs tárgy vagy animáció, a választás újrapróbálható. A méhecskés beszámoló párbeszéde és Simon történeti beszélgetése változatlan.

A beszélgetésgombok szélességéről és az egyszeri gondolat időzítéséről a felhasználó véleményt kért; ezek ebben a módosításban változatlanok. A szűrőházhoz kötött gondolat egyelőre javaslat.


### Alkatrészes gondolat pontosított szövege — 2026. november 6.

A gondolat új, elfogadott szövege: „Talán érdemes lehet másokat is megkérdeznem az alkatrészekről.” A megjelenés időzítése további egyeztetés tárgya; ebben a módosításban nem változik a cél vagy a négy géprész vizsgálatának feltétele.


### Vizsgálat a javítás előtt, kisebb beszélgetésgombok — 2026. november 6.

Elfogadott sorrend: a berendezés felfedezése után „Vizsgáld meg a régi berendezést” cél jelenik meg, a megvizsgált géprészek 1 / 4 – 4 / 4 számával. Csak a tartály, a csőhálózat, a szűrőház és a hűtőspirál számít, sorrendjük tetszőleges. A Célok fülön a melléképület felfedezése után, a javítás előtt szerepel, teljesítés után megőrizzük. A negyedik vizsgálat után jelenik meg a „Javítsd meg a régi berendezést” cél, az anyaglista és a javítási lehetőség. Sam jóváhagyott gondolata az ablak bezárásakor látszik, egyszer. Az üvegedényes/lenszövetes bolti témák is ettől kezdve érhetők el.

A korábbi mentések vizsgálatai és alkatrészei megmaradnak. A már megjavított berendezés vizsgálati célja teljesített; a korábban egyszer már látott gondolat jelzőjét nem töröljük. A tesztmód Műhely-kezdőpontja a teljes vizsgálat előtti állapot, Annie és Leo kezdőpontján a négy rész már megvizsgált. A játék és a mentésformátum verziószáma nem változik.

A bolti beszélgetésgombok balra igazítottak és a szövegük szélességét követik, egységes 10 px térközzel. Hosszú szövegnél mobilon tördelhetők; a teljes sor szélességét nem foglalják el kötelezően.


### Bolti alsó gombsor, átadási párbeszéd és éles szöveg — 2026. november 6.

A felhasználó jóváhagyta az alsó, jobbra igazított Vissza és Vásárlás gombsort; a történeti témák fölötte külön sorokban maradnak. A tárgyátadást ismét Annie/Leo eredeti mondata vezeti be. Csak az ablak bezárása után indul az üvegedény/lenszövet animációja, nem tér vissza automatikusan a bolti menü.

Sam gondolata, a kérdőjelek/három pont, táblafeliratok, Zzzz és lebegő életerő-felirat közös natív szövegréteget kap. Ezeket a böngésző rajzolja éles betűként, a Phaser pozícióját, kameráját és interakcióit követve. A korábbi puszta négyszeres textúrafelbontás nem oldotta meg a pixeles vászon nagyításából eredő problémát.

Mindezek a normál játékban is működnek; nem kizárólag a tesztindítók mögött. A tesztmód csak az előkészített helyzeteket biztosítja. Az alternatív farmgrafika és Sam új külseje/járása továbbra is csak látványteszt. A játék és a mentésformátum verziója nem változik. Az aktuális hatókör összefoglalója: `docs/jatek-es-tesztmod.md`.


### Élő ágyás — csak kertészeti teszt, 2026. november 6.

A felhasználó jóváhagyott egy külön kipróbálható alapot a saját kertészkedési formanyelv kereséséhez. A prototípusban egy egész ágyás előkészítése után vegyes társítás ültethető; a talaj több napig tartja a nedvességet, mulcsozható, az eső átáztatja. A növény állapota a talaj színén, a leveleken, virágokon és rovarokon is látszik. A szedhető növényt leszedhetjük vagy virágozni és magot érlelni hagyhatjuk, a kakukkfű és a borsó visszanő.

A felhasználó a gyors, kézzel léptethető próbanapokat választotta. Külön Következő nap és Esős nap segíti az összehasonlítást. A próbához használt kezdeti számok nem végleges játékegyensúlyi döntések. A próbakosár csak az eredmény szemléltetése, nem új Készlet-kategória.

A fejlesztői panel első egységes szakasza: „Kertészeti próba · Élő ágyás”. Ez kizárólag memóriabeli teszt, `SaveStore.beginTest()` védelemmel. A normál kertészkedés, a rendes farm és mentésformátuma változatlan; a rendszer játékba emelése külön döntés lesz. A részletes hatókör és kipróbálás: `docs/elo-agyas-teszt.md`.


### Szabad kerttervezés és az üres ágyáshelyek — 2026. november 6.

Az új rendszer tervezett kezdése szabad ágyáselhelyezés, nem három rögzített kis ágyás. Ennek próbájaként a kertészeti tesztben a három régi keret eltűnik, a körülkerített kijelölés szabadon mozgatható; épületre, vízre és ösvényre nem helyezhető. Az ágyás kis fa jelölőt kap. A panel csak közeli E/kattintás után nyílik; bezárásakor vagy eltávolodáskor a célkövető látható marad.

A felhasználó pontosítása: betakarítás után az üres helyre a társítás bármely olyan növénye ültethető, amelyhez van magunk. A próbában ez már működik tesztmagkészlettel; a vetés fogyasztja, a maggyűjtés növeli ezt a készletet. Ez még nem a normál Magkatalógushoz bekötött gazdaság.

A Magkatalógus és a posta megőrzése, a jártasságos társításfeloldás, a Komposztálóból származó mulcs, a három kezdő társítás kertészeti megalapozása és a régi mentések átállása további tervezési feladat. Uborka, paprika és paradicsom felvétele a tervezett növénykínálatba szintén kérés; játékmeneti számaik nincsenek véglegesítve. A kerek lépőkövekből álló, szabadon rajzolható utak egyelőre javaslatok, nem megvalósított funkciók. A részletes státusz és terv: `docs/kerteszkedes-atallasi-terv.md`.


### Jóváhagyott kertészeti alapelvek — 2026. november 6.

Egy mag egy növényhez elég. A teljes társítás egyetlen művelettel elültethető, a fajonként szükséges magok levonásával. Egyenkénti utánvetésnél a játékos az alsó sávban magot választ, majd az üres helyre kattint; a választott faj a társításhoz tartozzon, és legyen hozzá mag. Egy külön „Üres helyek utánvetése” művelet az eredeti társítás hiányzó növényeit töltheti vissza, ha minden szükséges mag megvan.

Egy adag, a Komposztálóból átvett mulcs egy egész ágyásra elég. Az uborka, paprika és paradicsom magjai az őket használó társítás megjelenésekor válnak rendelhetővé, külön növényszint-korlát nélkül; ez nem azonos egy általános, szintfüggetlen évszakos feloldással.

A kézzel írt hatású fa táblafelirat, az alsó eszközsávon keresztüli közvetlen ágyáskattintásos műveletek és a Menü/eszközsáv eltakarásának megszüntetése a felhasználó kérésére csak a következő összefüggő tesztbővítéssel együtt készüljenek, ne külön apró módosításként.

Felvetés, még nem végrehajtott vagy véglegesített átállási szabály: az éles bevezetéskor egyszeri felugró ablak tájékoztassa a meglévő farmok játékosait az új kertészkedésről. A felhasználó régi növények eltávolításával számol; a kompenzáció, a biztonsági másolat és az átállás pontos működése még megbeszélendő. Jelenleg semmit nem törlünk a normál farmokról.


### Jóváhagyott éles kertészeti átállás — 2026. november 6.

A felhasználó elfogadta a tiszta kerttel történő későbbi átállást kompenzációval. A korábbi ültetések eltávolítása előtt visszaállítható biztonsági másolat készül. Az érett termés a Készletbe kerül, a még növekvő növények magja visszajár. Ezt a folyamatot mentésenként egyszer, duplikált termés-/magátadás nélkül kell majd végrehajtani. A tényleges átalakítás még nincs implementálva és most nem történik normál farm törlése.

Az első frissítés utáni belépéskor, Sam irányítása előtt egyszer felugró tájékoztató jelenjen meg. Elfogadott cím: „Megújult a kertészkedés”. Elfogadott szöveg: „Mostantól szabadon elhelyezhető, vegyes ágyásokat alakíthatsz ki, amelyekben együtt gondozhatod a növényeidet.

A korábbi ültetéseidet az átállás során eltávolítottuk. Az érett terméseket és a még növekvő növények magjait megőriztük a Készletedben.” A szöveg csak a valóban elkészült megőrzési és migrációs folyamat mellett jelenhet meg. A Készlet kapacitását meghaladó visszatérítés nem veszhet el; ennek átvételi módja és a felhasznált mulcs kezelése még részletesen tervezendő.


### Kezdő társítások és lépőkövek elfogadott iránya — 2026. november 6.

A felhasználó a virágos, zöldséges és fűszeres kezdő társítások irányát választotta: virágos retekágyás; borsós–salátás–retkes veteményes; szárazabb kakukkfüves–szurokfüves–zsályás fűszerszegély. A hat vadvirágos kezdőküldetés az elsőhöz kapcsolódjon. A végleges fajonkénti mennyiségek még nem kaptak külön jóváhagyást.

A felhasználó a lépőkőösvénynél kövenkénti elszámolást választotta: egy lerakott kerek kő egy követ használ a Készletből; rajzolás közben előre látszik a teljes szükséglet, Bontóvassal kövenként visszavehető. Ezek még az összefüggő következő tesztbővítés specifikációi, nem már megvalósított kőút vagy éles kertészeti átállás.


### További elfogadott kertészeti szabályok — 2026. november 6.

Ezek a következő összefüggő kertészeti tesztbővítés követelményei, még nem megvalósított funkciók vagy éles módosítások.

- A kilenc ültetési helyes kezdő társítások: 6 vadvirág + 3 retek; 3 borsó + 3 saláta + 3 retek; 3 kakukkfű + 3 szurokfű + 3 zsálya. A paradicsomos, paprikás és uborkás társítás mind az első kertészkedési szinten válik elérhetővé, ekkor a magjaik is rendelhetők.
- Az ágyás kis fa jelölője külön, a közös Bontóvasas felvételi útvonalon visszavehető a Készletbe, majd az eredeti ágyás közvetlen oldalai mellett szabadon újra lehelyezhető. A jelölő mozgatása nem változtatja meg az ágyást vagy a növényeket. Ne kerüljön automatikusan olyan helyre, amely más tárgy helyét foglalná vagy takarásba esik.
- A tárolóláda tervrajzát ezentúl Simon árulja. A már megszerzett tervrajzok megmaradnak. A kertészkedési jártasság emelkedésének jutalmai új társítások legyenek a ládatervrajz helyett; a további szintek konkrét társításai még egyeztetendők.
- Egy öntözőrendszer egy teljes ágyást gondoz, az utánvetett növényeket is beleértve. Elhelyezéskor egyértelműen látszódjon, melyik ágyást fogja öntözni. A mulcs továbbra is lassítja a talaj kiszáradását. A meglévő berendezéseket is az új működéshez kell igazítani.
- Az öntözőrendszer működésének megváltoztatásával együtt a Tervrajzok fül és a bolti leírás is frissítendő: egy teljes ágyás öntözését ígérjék, ne a korábbi parcellaszámot. Ezek a leírások csak a tényleges működés átállításával együtt változzanak.


### Elfogadott jártassági irány az új ágyásokhoz — 2026. november 6.

A kertészkedési fejlődés az elvégzett munkához, nem a kattintások számához igazodik. A teljes társítás elültetése a ténylegesen elültetett növények után számítson ugyanúgy, mint az egyenkénti utánvetés. Az öntözés és mulcsozás ágyásonként számítson; a felesleges újraöntözés ne adjon pontot. A betakarítás és a saját vetőmag gyűjtése is járuljon hozzá a fejlődéshez.

A tesztben az első új társítások nagyjából az első sikeresen végiggondozott és betakarított ágyás után váljanak elérhetővé. A jelenlegi 36 pontos első küszöböt ehhez kell majd igazítani, és több ágyás mellett is ellenőrizni kell a fejlődés tempóját. Konkrét új pontértékeket és szintküszöböket ezzel még nem rögzítettünk; ezek tesztbeli hangolása következik. A meglévő jártasság és megszerzett jutalmak megőrzendők. Ez elfogadott tesztkövetelmény, még nem megvalósított változás a rendes játékban.


### Elfogadott társítások és gyümölcskörforgás — 2026. november 6.

A felhasználó a következő összeállítást elfogadta. Ez felülírja a korábbi retkes Korai veteményest, az első szinten egyszerre megnyíló három nyári zöldséges társítás tervét, valamint az uborkás első és epres második szintű köztes javaslatot. Az alábbiak a megvalósítandó kertészeti teszt tervei; a dokumentálás nem jelenti, hogy a tesztben vagy a normál játékban már átálltak a receptek.

| Elérhetőség | Társítás | Növények és elfogadott arányok |
| --- | --- | --- |
| Kezdettől | Virágos retekágyás | 6 vadvirág + 3 retek |
| Kezdettől | Korai veteményes | 3 borsó + 3 saláta + 3 sárgarépa; a sárgarépa váltja a retket |
| Kezdettől | Száraz fűszerszegély | 3 kakukkfű + 3 szurokfű + 3 zsálya |
| 1. kertészkedési szint | Epres méhlegelő | Eper, körömvirág, borágó; arányaik még egyeztetendők |
| 2. kertészkedési szint | Esti teakert | Citromfű, kamilla; arányaik még egyeztetendők |

Az új társítások legyenek változatosabbak, ne ismételjük mindenütt a salátát és retket. A borágó nagyobb helyigényét a gyümölcsös ágyás arányainál figyelembe kell venni; nem kötelező egyenlő arányban ültetni a fajokat. Az Esti teakert kétféle növénye elegendő, nem kell harmadik fajt erőltetni. A levendula egy későbbi, szárazabb társításba illene; ez nem most elfogadott harmadik teanövény. Az uborka, paprika és paradicsom továbbra is a tervezett növénykínálat része, de jelenleg nincs hozzájuk elfogadott társítás vagy feloldási szint.

A gyümölcsös társítás már az első jártassági szinten megjelenik, hogy a beporzók megfogyatkozásának hatása korán érzékelhető legyen a gyümölcshozamon. Minden szintlépésnél megmarad az ünneplős ablak; röviden bemutatja az újonnan elérhető társítást és növényeit. A szint jutalma társításfeloldás, nem automatikusan kapott vetőmag vagy ládatervrajz.

A hullott gyümölcs megmarad a Komposztáló alapanyagaként. Két külön jelenséget kell érthetően megjeleníteni: gyenge beporzás esetén kevesebb gyümölcs fejlődik; az elmaradó betakarítás miatt a már megérett gyümölcs később lehullik vagy túlérik. Fáknál „hullott gyümölcs”, epernél „túlérett gyümölcs” a megfelelő megnevezés. Ne legyen gyors, sürgető büntetés. Az időzítés, a mennyiségek és a közös vagy külön készletbeli kezelés még nincs véglegesítve; a meglévő játék 3 napos szabálya e döntéssel nem változik automatikusan.

Simon a tárolóláda tervrajzát 160 goldért árulja majd; ez a felhasználó által megadott ár. A korábban megszerzett tervrajzok megmaradnak.


### Gyümölcsfák az egyévszakos változatban — 2026. november 6.

A felhasználó kérésére a jelenlegi, csak Tavaszt tartalmazó játékban minden gyümölcsfa az ültetéstől számított 15 teljes játéknap után kezdheti a terméskötődési ciklusait, a későbbre tervezett termő évszaktól függetlenül. Az 1. napon ültetett fa így a 16. napon éri el a termőkort. Ez a már meglévő, régen elültetett fákra is vonatkozik a következő napváltáskor; nem kell újraültetni őket. A növekedés külön öntözést továbbra sem igényel.

| Fa | Megőrzött jövőbeli termőidőszak | Sikeres kötődés hozama | Új ciklus / újratermés időköze |
| --- | --- | --- | --- |
| Cseresznye | Nyár eleje | 3 | 3 nap |
| Szilva | Nyár vége | 4 | 4 nap |
| Alma | Ősz | 3 | 2 nap |
| Körte | Ősz | 3 | 3 nap |

A beporzók megfogyatkozásának meglévő hatása megmarad: a terméskötődés nem garantált, sikeres ciklusban a korábban elfogadott teljes hozam keletkezik. Az újratermés idejét a szedéstől, sikertelen kötődésnél az előző próbálkozástól számoljuk. Nincs elmulasztott évek utólagos, halmozott hozama. A meglévő túlérési és hullottgyümölcs-szabály most nem változik; annak későbbi hangolását külön egyeztetjük.

A kódban a fák jövőbeli nyári/őszi évszakadatai megmaradnak, de az évszakos terméskorlátozás a jelenlegi változatban ki van kapcsolva. Az évszakok későbbi tényleges bevezetésekor ezt tudatosan kell visszakapcsolni; a belső napszám növekedése nem kapcsolja be magától. A faiskolai leírás a jelenlegi működést mutassa, ne a még nem elérhető Nyár/Ősz követelményt.

A fa 15 nap alatt folyamatosan láthatóan nő: apró, egy lombcsomós csemetéből vastagodó, elágazó, több lombcsomós fa lesz, majd teljes méretű termő fa. A rajzi fejlődés a mentett ültetési dátumból következik, nem igényel új mentésmezőt, és nem indítja újra a régi fák növekedését. Ez a gyümölcsfajavítás a normál játékhoz készül; az új vegyes ágyások továbbra is külön tesztfejlesztés alatt állnak. Verziószám-emelés nincs külön jóváhagyás nélkül.


Az új társítások próbához elfogadott kilenc helyes arányai: Epres méhlegelő = 6 eper + 2 körömvirág + 1 borágó; Esti teakert = 6 kamilla + 3 citromfű. A korábbi, még egyeztetendő arányokra vonatkozó megjegyzéseket ez pontosítja; a próba után hangolhatók.


### Elfogadott megfigyelések, maggyűjtés és társításos Magkatalógus — 2026. november 6.

- Sam a növények változásait megfigyelheti és későbbi állapotukkal összehasonlíthatja. Elsőként a vízhiány → öntözés → levelek helyreállása, valamint az eper virágzása → gyümölcs nélküli virágzás két folyamata készül a tesztbe. Csak ténylegesen korábban megfigyelt állapotból születhet felismerés; nem találunk ki megfigyelési dátumot vagy látott rovarlátogatást.
- Egy új összefüggés felismerése egyszer 1 kertészkedési pontot ad, az egész teszt során, nem növényenként vagy kattintásonként. Az ismételt megtekintés nem termel pontot. A normál kertészeti munkák jutalma megmarad. A naplóban kis saját rajz, az előzmény és felismerés napja, illetve rövid szöveg őrzi a tapasztalatot; Sam éles gondolatbuborékja jelzi a megfigyelést.
- Jóváhagyott próbaküszöbök: az első szint 20, a második 40 pont. Egy teljes társítás 9 növényének elültetése 9 pont; az előkészítés, tényleges gondozás, betakarítás és maggyűjtés további munkapontokat ad. Az első szinthez legalább egy teljes ágyás kilenc helyéről való betakarítás/maggyűjtés is kell. Pusztán sok ágyás beültetésével nem ugorhatjuk át ezt a feltételt. Ezek tesztértékek, nem végleges éles egyensúly.
- Maggyűjtés: vadvirág, körömvirág, borágó, kamilla; továbbá retek, saláta, borsó és a kakukkfű, szurokfű, zsálya, citromfű adhat saját vetőmagot. A játékos a szokásos terményszedés helyett tovább hagyhatja a növényt; száraz magfej, a borsónál száraz hüvely jelzi a gyűjthetőséget. A Gyűjtés eszköz a magot azonnal a használható magkészlethez adja. A levélért szedett növények töve megmarad, a magot érlelt egynyári retek/saláta helye felszabadul.
- Sárgarépáról most nincs maggyűjtés: jellemzően második éves virágzása nem fér a jelenlegi rendszerbe. Eperről szintén nincs saját maggyűjtés; későbbi indás szaporítása lehetőség, nem most megvalósított funkció. A maghozam és magérlelési idő végleges hangolása nyitott; a gyors próbában az eddigi 1 magos, 2 kézzel léptetett érlelési napos szemléltetés marad.
- A Magkatalógus a feloldott társításokat sorolja fel nevükkel és növényeikkel. Egy társítás kibontásakor csak a hozzá tartozó magok darabszáma választható; az összes mennyiség kezdetben nulla, nincs automatikus rendelés. A kijelölt tételeket egy megerősített rendelés együtt, pontos összköltséggel fizeti ki; a már meglévő magot nem kell újra megvenni. Az ajándék és saját gyűjtésű magok is számítanak. A csomag továbbra is másnap érkezik és külön átveendő.
- A normál játék Magkatalógus-ablakának címe is „Magkatalógus” legyen a korábbi „Mit ültessünk legközelebb?” helyett. A társításos szerkezet most az új kertészeti teszthez tartozik; a normál kertészkedés átállása későbbi külön lépés.
- A szárazföldi kacsák lábakat és lépegető mozgást kapnak. A tó/fészek közelében rövid szakaszokon sétálnak, megállnak, irányt váltanak; a vízben a lábak nem látszanak. A kert tárgyait és növényeit kerüljék. A tojás, beköltözés, etetés nélküli gondozás és mentés szabályai ettől nem változnak. Ez a javítás a normál játék része is.


### Társításra váró vetőmagok megőrzése — elfogadva, 2026. november 6.

A játékban már szereplő, de a játékos jártassági szintjén még nem feloldott társítás növényeinek korábban megszerzett magjai megmaradnak. Gazszedéssel csak az aktuális szinten feloldott társítások egyszer szüretelhető növényeinek magjai találhatók. A jelenlegi társításokban egyáltalán nem használható magokra a 2026-11-24-i egyszeri, goldos visszaváltás vonatkozik.

Sem az új rendszer bevezetése, sem egy társítás feloldása nem törölheti vagy szűrheti a korábban birtokolt magokat. A tárgy-/magnévjegyzék és a mentés teljes magkészletet kezeljen; ne a feloldott receptekből számolt fajlista legyen a Készlet vagy a migráció engedélyezőlistája. A társítás nélküli vagy még zárolt növény magja is látható és megőrizhető legyen a Készletben; a jelenlegi ágyásokba viszont csak az adott társítás megfelelő növénye vethető. Új külön Készlet-kategória ehhez sem szükséges.

Jelenleg a normál játék tíz vetőmagfajtája közül a burgonya, hagyma, mézbogyó és áfonya nem szerepel az öt elfogadott társításban. A tervezett uborka, paprika és paradicsom társítása szintén későbbi feladat. Ezek nem törlendő vagy elvesző magok.


A Magkatalógus ablakában ne legyen a címet ismétlő felső dialogue label: csak a „Magkatalógus” ablakcím maradjon. Elfogadva: 2026-11-06.


### Kertészeti kezelőfelület és szabad arányok — 2026. november 8.

- A kilenc helyes társítások korábbi arányai **ajánlott kezdőösszeállítások**, nem kötött receptek. Beültetés előtt a játékos a társítás növényei között szabadon oszthatja fel mind a kilenc helyet; egy faj akár kimaradhat. Utánvetéskor ugyanez a szabadság érvényes. Minden arányszám-megjelenítés jelezze az ajánlást és a szabad felosztást, a Magkatalógusban és az ünneplésnél is. Egy mag továbbra is egy növény.
- Csak az ágyáskezelő panel marad jobb oldalt. A Készlet, Magkatalógus és a többi megszokott ablak a közös, eredeti ablakkeretet és lapokat használja a tesztben is. Az ágyáskezelő címe a teljes társításnév. A már leszedett növény neve eltűnik a növényválasztóból; nincs ismétlődő „Üres hely” szöveg.
- Az eredeti öt eszköz marad az alsó sávban. Csak ágyáskezeléskor egészíti ki a Vetőmagok választó, kizárólag az adott társítás fajaival; bezáráskor eltűnik. A mulcsozás a jobb oldali panel művelete. Megfigyelés közeli E-vel vagy kattintással történik, külön eszköz nélkül. Új ágyást a külön bal oldali + gomb indít.
- Ágyáslehelyezés után automatikusan kézbe kerül az ahhoz tartozó jelölő. Közvetlenül a saját ágyása mellé helyezhető, nem keveredik a Készletben. Bontóvassal külön mozgatható.
- Simon tervrajzot árul: vásárlás → Tervrajzok → elkészítés → Készlet → elhelyezés. A teszt felülete ezt egyértelműsíti; a vásárlás nem ad ingyen elkészült öntözőt. Egy elkészített öntöző egy ágyást gondoz.
- Ünnepléskor a beszédszöveg két sora: „Új társítás vált elérhetővé:” és a félkövér társításnév. Alatta az ajánlott arány és a szabad felosztás jelzése. A szirmok a teljes ablakon hullanak.
- Ezek a kertészeti változtatások csak a memóriabeli próbában működnek; a normál kert migrációja későbbi feladat. A Tovább gombnevek közös felületi változása a rendes játékban is érvényes, a Beállítások és a mentett farmok két valódi visszalépésénél Vissza marad.

### Önálló ösvényépítés — következő fejlesztési irány, 2026. november 8.

Az ösvényépítés az ágyáskezeléstől függetlenül, a **Tervrajzok** közé kerüljön. A jelenlegi ágyástesztből kivesszük; az alábbi új rendszer még terv, nem elkészült funkció.

- Három tervezett megjelenés: szabálytalan, lapos kövekből rakott ösvény; fa járófelület; a világ meglévő alapösvényével egyező földút. A kőváltozat eltérő méretű, kissé elforgatott köveket és változatos hézagokat használjon, járható ösvény benyomását keltve.
- Az egérrel húzott vonal egyenes vagy hullámos is lehet. Visszafelé húzva a rajzolt vonal vége visszabontható. A piros, érvénytelen előnézetből is vissza lehessen térni érvényes állapotba az egész újrakezdése nélkül.
- Rajzolás közben csak előnézet és költségjelzés legyen; anyagot a megerősített, érvényes elhelyezés fogyasszon. A kőre korábban elfogadott kiindulás: egy lerakott lépőkő egy követ fogyaszt, Bontóvassal kövenként visszavehető. A fa- és földút költsége, feloldása és pontos elszámolási egysége még egyeztetendő.
- A meglévő épületek, víz, ágyások és átjárók védelme megmarad. Az összefüggő útfelületek csomópontjai belső varrat nélkül rajzolódjanak a közös rajzolási szabály szerint.


### Küldetéskövető, ágyáskezelő és tanulási segítség — elfogadva, 2026. november 8.

A küldetéskövető kizárólag a történeti célok helye marad. Nem írjuk felül az ágyás gondozási utasításaival; a Célok fülön sem szerepelnek küldetésként ezek az általános kertészeti tippek. Az ágyáskezelő interakcióra nyílik, saját ÁGYÁSKEZELŐ felirattal és a társítás teljes nevével. Nyitásakor a küldetéskövető átmenetileg elbújhat, bezáráskor a tényleges történeti cél tér vissza, változatlan haladással.

A Tanulási segítség ettől elkülönülő világos jegyzet. Új műveleti helyzetben egyszer automatikusan kinyílik; az Értem gomb összecsukja. Később a ? gombbal megnyitható, és témaválasztóval a többi kertészeti útmutatás is visszaolvasható. Témái: helyválasztás, jelölő, előkészítés, társítás/vetés, gondozás/megfigyelés, termés vagy mag, utánvetés, mulcs. Nem használ küldetésjelölő pontokat, teljesítési számlálót vagy történeti jutalmat.

A megvalósítás most a memóriabeli kertészeti próbához tartozik. Az egyszer látott témák a tesztfutáson belül őrződnek meg; teszt újraindításakor újra kipróbálhatók. A normál játék későbbi kertészeti átállásakor a már látott témákat farmonként kell megőrizni, a küldetések haladásától külön. A próbában alapból nincs aktív történeti küldetés; a küldetéskövető ilyenkor üresen nem jelenik meg. Tényleges cél esetén a rendes közös követő működik, nem kitalált tesztküldetés.

### Ösvények a Tervrajzokban — megvalósított próba, 2026. november 8.

A korábbi, kizárólag jövőbeli tervet rögzítő ösvényszakaszt az alábbi állapot pontosítja. A felhasználó kérésére az önálló ösvényépítés bekerül a kertészeti teszt Tervrajzok fülére: **egyetlen Ösvény kártya**, azon belül Kőösvény / Faösvény / Földút választóval. Nem kap külön helyet az ágyáskezelőben vagy az öt alapeszköz között.

| Burkolat | Jóváhagyott próbaköltség |
| --- | --- |
| Kőösvény | 1 kő → 5 lépőkő |
| Faösvény | 1 fa → 5 járódeszka |
| Földút | 1 kő → 10 rövid útszakasz |

Ezek felülírják a korábbi egy kő / egy lépőkő próbaértéket. A teljes rajz anyagigénye előre látszik, és csak érvényes megerősítéskor fogy. A megkezdett adag maradék útelemei később felhasználhatók; nem fizetjük ki őket újra. Az azonos burkolatra rácsatlakozás nem számítja új elemnek a már lefedett helyet. Bontóvassal elemenként visszabontható: a felszedett elemek újra felhasználhatók, egy teljes adagnyi mennyiség pedig visszaadja az alapanyagot. Így teljes visszabontáskor sem vész el a kifizetett anyag.

A szabad, hullámos vonal visszafelé húzva javítható, piros előnézetből és a rajzhossz korlátjánál is. Egérfelengedés után is folytatható/javítható, külön utolsóelem-visszavonás és rajztörlés is elérhető. A Befejezem vagy Esc kilép az építésből, a meg nem erősített rajz anyagfogyasztás nélkül elvész. Az épületek, ágyások, víz és a meglévő alaputak védettek.

A kőút változó méretű, szabálytalan, lapos kövekből áll, a faút enyhén eltérő járódeszkákból. A földút a meglévő út palettáját és textúráját követi, összefüggő, belső varrat nélküli csomópontokkal. A **meglévő alapösvény kinézetén nem változtatunk**. A homok mint új alapanyag felmerült, de a felhasználó az olcsó, könnyen beszerezhető kő mellett maradt; homok nem kerül be.

Egyelőre csak tesztmód: a normál kertészkedés és mentés nem áll át, játékverzió 0.2.0, mentésverzió 18 marad.


### Kertészeti próba: pihenés és napváltás — javítás, 2026. november 8.

A háznál E-vel vagy kattintással külön Otthon ablak nyílik, Pihenés reggelig megerősítéssel. A teszt saját napváltása egyszer fut: kézbesíti a rendeléseket, haladnak az ágyások és a komposztáló, a következő nap reggel kezdődik. Az ablak bezárása nem napzárás. A ház mellett elérhető Magkatalógus és Napló interakciója megmarad. A kézi Következő nap / Esős nap gombok a Fejlesztői eszközökben továbbra is használhatók. A javítás a memóriabeli kertészeti tesztre korlátozódik; a normál alvás és a rendes mentés változatlan.


### Kertészeti felület pontosításai — elfogadva, 2026. november 8.

Az alábbiak felülírják az aznapi korábbi automatikus segítségre és rövidített táblanevekre vonatkozó döntéseket.

- A Tanulási segítség neve **Segítség**, mindig alapból csukott; kizárólag a ? nyitja. Helyzetváltáskor és az ágyáskezelő bezárásakor összecsukódik. Nincs több egyszeri automatikus kinyitás. A küldetéskövetőtől továbbra is elkülönül.
- A tábla neve **Ágyásjelölő**. Amíg nincs beültetett társítás, a felirata üres. Beültetéskor a társítás teljes fantázianeve kerül rá, szükség esetén két sorban; például Epres méhlegelő, Száraz fűszerszegély.
- Rendelés előtt a Magkatalógus kilépőgombja **Vissza**, sikeres rendelés után **Tovább**, a normál játékban is. A társítás összeállításából a listára vezető **Vissza** a panel bal alsó sarkába, a Továbbal egy sorba kerül a Másik társítás helyett.
- A postaláda a normál ikonozott elrendezést őrzi a tesztben és a későbbi éles átálláskor. Az új növények saját ikont kapnak. A vetőmagválasztó csak egy alapeszköznyi helyet foglal; a választóban a nevek teljesen olvashatók.
- Minden nedvességfokozat külön színű földet mutat. Napos időben másnap világosodik a felszín; két kihagyott locsolás után az alacsony nedvességű, fedetlen ágyás szélétől repedezik. Öntözés/eső helyreállítja. A mulcsos vízmegtartást ez nem írja felül.
- A magérlelésre hagyás növényenként munkapontot ad. A korábban elfogadott, teljes betakarításhoz/maggyűjtéshez kötött első szint feltétele megmarad; az érlelési döntés még nem kész mag begyűjtése.
- Egy öntöző egy ágyást gondoz, **minden reggel** teljes nedvességre öntözi. Látható vízpermet jelzi, amely a látható játéktérben, ablakon kívül játszódik le.
- A tervrajzon **Ösvény kialakítása** a gomb neve; a kártya ikonja a kiválasztott kő-, fa- vagy földutat mutatja. A játékos útja az eredeti alapúthoz fűrés nélkül csatlakozhat; a földutak csomópontjai közös külső szegély után kapnak belső felületet. A meglévő alapút stílusa megmarad.
- Visszafelé rajzolással a legelső pont is eltüntethető. Az eredeti út nem bontható, a saját út elemei Bontóvassal visszavehetők. Teljes visszabontás visszaadja az összes kifizetett anyagot; részleges adagot újrahasználható útelemként őrzünk, hogy ne keletkezzen többletanyag és ne vesszen el a maradék.

A kertészeti változások továbbra is csak a memóriabeli próbában működnek. A normál Magkatalógus gombneve közös javítás; a normál kert és a régi ültetések nem állnak át. Játékverzió 0.2.0, mentésverzió 18 marad.

### Nyitott ötlet: társítások saját hatásai

A felhasználó felvetette a társításokhoz kötött hatásokat, például időjárási hatást. Felmerült a helyi mikroklíma, árnyékolás, szárazságtűrés, beporzók számára táplálkozóhely és hajnali harmat megőrzése. Ezek még meg nem állapodott ötletek; a próba szabályait nem módosítják. Egy későbbi hatás a ténylegesen beültetett növényektől és állapotuktól függhetne, nem pusztán az ágyás nevétől. Konkrét szabály, számérték és megvalósítás külön egyeztetendő.


### Terményátadó és Mara – elfogadott tesztirány, november 8.

A déli kerítés kapujának bal oldalán vászontetős, kilenc nyitott dobozos (3×3) terményátadó váltaná az eladást. Dobozonként egyféle termés, látható tartalom; a kerítésen túli úton érkező sofőr kiszáll és rakodik. A bevétel az átvételkor érkezik. Külön memóriabeli próba, többféle rendelkezésre álló terméssel; egyéb rendszerek működése nem feltétel.

Jóváhagyott sofőr: **Mara**, határozott, csipkelődő humorú nő; felhajtott ujjú ing, munkásmellény, fonott haj, munkáskesztyű. Megszólítható, első találkozás után megjelenik az Ismerősök között. A tesztben kézi Fuvar indítása és Következő nap működik. A végleges napi érkezési idő még nyitott. A normál eladás és mentés jelenleg változatlan. Részletek: [próba](termenyatado-teszt.md).

### Kertészeti próba – újabb döntések, november 8.

**Felülírja az összes korábbi teljes betakarítást/maggyűjtést megkövetelő szintfeltételt:** kizárólag munkapontok számítanak. Első szint 20, második 40 összpontnál; tehát mindkettőhöz újabb 20 pont kell. Az érni/magot érlelni hagyás növényenként pontot ér. A teljes ágyásciklus csak történeti statisztika, nem kapu.

Bal oldali kertészkedési haladásjelzés; a Jártasságok fülön feloldott társításnevek és növények. Mulcs átvétel után a Készletbe kerül; közös tárgyjelzés/hang betakarításnál, maggyűjtésnél és anyag-visszatérítésnél. A reggeli öntöző rövid várakozás és permet után sötétíti a talajt. Organikusabb száraz repedések, felismerhető növekedő/érett növényformák, nagyobb kétsoros táblák. Az ösvények lerakhatósága tényleges rajzolt körvonalukhoz igazodik, túlméretes üres védősáv nélkül.

A későbbi kertészeti átálláskor a játékosokat felugró ismertető fogadja. Témái: ágyások és társítások, jártassággal feloldható korlátozott induló választék, régi ültetések megszűnése és mag-/terménykompenzáció a Készletben, új eladás Marával, ösvények a Tervrajzok között. [Tervezett szöveg](kert-frissites-ismerteto.md). Egyelőre csak előnézet a Kertészeti próbában: indításkor és újratöltéskor megjelenik, külön lábléc jelzi, hogy nincs normál mentésátalakítás. A próba friss memóriabeli állapottal indul újra, explicit kilépés törli az újraindítás jelzőjét.


### Mara fuvarja – látvány és útvonal, elfogadva november 8.

A felhasználó kérésére a terményátadó nagyobb, részletesebb faépítményt és megdöntött ládákat kap. A terményeket nagyobb méretben, jobban elkülönülve mutatjuk. A csíkos vászonárnyékolón felismerhető redők, varrások, hullámos szegély, kötélrögzítések és fa tartók jelennek meg.

A pickup nagyobb és részletesebb: kerekek, fények, hűtőrács, tükrök, üvegezés, nyíló ajtó, fülke, plató és látható rakomány. A próba útja csak balra folytatódik. A jobb oldali átmenő út megszűnik, a kapu rövid kanyarulattal csatlakozik a fordulóöbölhöz. Mara balról érkezik, rakodás és beszállás után látható íven megfordul, majd balra távozik ugyanazon az úton. A kifizetés továbbra is az áru átvételéhez kötött, egyszer történik. Ezek továbbra is csak a külön terményátadó-teszt módosításai.


### Kertészkedés: lassabb fejlődés, táblafelirat és jutalmak – elfogadva november 8.

A felhasználó a 40 pontos javaslat helyett **50 munkapontot választott minden szinthez**. A teszt első feloldása így 50, a második 100 összpont. Ez felülírja a korábbi 20/40 küszöböt. Teljes betakarítás vagy maggyűjtési ciklus továbbra sem feltétel; a valódi műveletek és az egyszeri felismerések pontozása megmarad.

Az Ágyásjelölő deszkája és felirata közös középpontot, dőlésszöget és belső szövegterületet használ. A felirat kétsoros, mindkét irányban középre rendezett, az eddigi deszkaméreten belül. Nem újabb méretnövelés rejti el a pozicionálási hibát.

A Jártasságok fül az elért jutalmakat időrendi csoportokba rendezi: **Alaptársítások** (három induló társítás), **1. szint jutalma** (Epres méhlegelő), **2. szint jutalma** (Esti teakert). A még el nem ért szint jutalma nem látható.

A teszt egyszerűbb jártasságjelzője jelenleg elfogadható. **Éles átálláskor a normál játék meglévő jártasságjelző animációjának megjelenése marad meg**, bal oldali elhelyezéssel. A függőleges feltöltődés, a kiemelt számláló, +pont-jelzés, mozgások és időzítés megtartandók; nem a teszt ideiglenes vízszintes jelzőjét kell átvenni.


### Mara finomítása és az éles áruszállítás kötelező köre – november 8.

A felhasználó kérése alapján Mara arca keskenyebb, finomabb állú és vonású lesz, a fonata valódi összefonódó, lefelé keskenyedő tincsekből áll. A sprite és az Ismerősök/beszélgetés portréja ugyanazt az irányt követi. A pickupban ülő Mara legyen látható az oldalablakon és szélvédőn át; az üvegek áttetszők legyenek.

A terményátadó balra kerül annyival, hogy az épület és a kapu között teljes kerítésszakasz elférjen, és az átadó távolabb legyen a postaládától. Mara rakodási útja a szabad nyíláson haladjon, a kerítést ne keresztezze. Ez továbbra is külön memóriabeli teszt.

**Éles átálláskor kötelező:** az új áruszállítás őrizze meg az összes ma eladható termék eladhatóságát. A felhasználó külön kiemelte a **fonott kosarat (a játékban Nádkosár), az ikrát és a kacsatojást**. A tesztbe ezeket most nem kell felvenni. A meglévő `estate.extras` és eladási nyilvántartásokból történjen a bekötés; ne csak a teszt zöldség-gyümölcs listájából. Jelenlegi azonosítók/árak: `basket` 40 gold; `duckEgg` 13 gold; `roe6`/`roe8`/`roe10` 6/8/10 gold. Az eltérő értékű ikraadagok elszámolása ne vesszen el. A végleges bekötésnél készlet, átadóba rakás/visszavétel, világban látható áru, rakodás, egyszeri bevétel és régi eladásra váró készletek megőrzése is ellenőrizendő. Ezek nem új árak és nem új próbakészlet-jutalmak.


### Mara pickupja: látható fülkebelső és enyhén hippis részletek – november 8.

A felhasználó kérése alapján az ablakokon át nemcsak Mara alakja, hanem a fülke belseje is látszik: két kárpitozott ülés fejtámlával, műszerfal, rádió, kormány, belső burkolatok és visszapillantó. A visszapillantóról kis levél alakú illatosító lóg, fa gyöngyökkel; menet közben finoman kileng. A belső részek a járművel együtt fordulnak, a tető/oszlopok/ajtók eltakarását az ablaknyílásokhoz kötött rajzolás biztosítja. Az üveg a belső tér előtt külön áttetsző réteg.

Mara autója lehet kicsit hippis. Ezt visszafogott földszínekkel, szövött csíkos üléskárpittal, kis kopott virágmatricával és a plató oldalán békejellel próbáljuk ki. Az eredeti munkás-pickup forma, rakodási működés és árak megmaradnak. A részletek kódból rajzolt eredeti grafikák, külső asset nélkül.

### Magkatalógus és jelölőtábla – újabb november 8-i pontosítás

A társításos Magkatalógus minden új megnyitásakor **összes társításával csukva indul**. Nem őrzi meg az utoljára lenyitott társítást. Az ugyanabban a megnyitott ablakban végzett rendelés megtarthatja a kiválasztott részt; bezárás és újranyitás után ismét mind csukott. A jelölőtábla felirata világosabb, törtfehér színt kap a kontrasztért, az igazítás és a kézírásos betű megőrzésével.

### Későbbi Mara-bolt – irány és nyitott termékötletek

A felhasználó terve szerint később Marától vásárolni is lehet. A konkrét kínálat még nincs elfogadva. Felmerült kézműves, a kertet személyessé tevő portéka: szélcsengő/szélforgó, kézzel festett kaspó, kerámia madáritató, kerti lámpás, mintás textília. Ezek ötletek, nem működő funkciók és nem jóváhagyott árak/receptek. Egy későbbi Mara-bolt is a közös beszélgetési menüt és külön Vásárlás lehetőséget használja majd.


### 0.3.0 — az új kertészkedés és Mara élesítése, elfogadott döntések

Ez a rész az élesítésre vonatkozó későbbi döntéseket rögzíti, és felülírja a korábbi „csak teszt” megjegyzéseket az alábbi funkcióknál. Sam megjelenésének és a világ új látványának próbái külön tesztek maradnak; Mara későbbi boltjának portékái továbbra is nyitott ötletek.

- Az ágyások, társítások, maggyűjtés, megfigyelések, mulcs, társításos Magkatalógus, ösvények és Mara áruszállítása a rendes játékba kerülnek. A jóváhagyott játékverzió **0.3.0**, a mentésformátum külön **19**.
- Szintenként **50 munkapont** (első 50, második 100), betakarítási kapu nélkül. Alap: Korai veteményes, Virágos retekágyás, Száraz fűszerszegély. Első jutalom Epres méhlegelő; második Esti teakert. Minden arány csak ajánlott: a társítás fajai között a kilenc hely szabadon osztható fel, utánvetéskor is. A régebben megszerzett szintek és tervrajzok megmaradnak.
- Minden ágyásnövény növekedése **legfeljebb 4 gondozott nap**, a rövidebb 2–3 napos idők megmaradnak. Egy begyűjtött mag növényenként; a korábban elfogadott maggyűjtési fajlista változatlan.
- Kezdő készlet: **3 retek + 3 borsó + 3 saláta + 3 sárgarépa**. Leo ezen felül ad **6 vadvirágmagot**. A küldetéssor előbb ágyáskialakítást kér, majd hat vadvirágot; finom javaslat a Virágos retekágyás ajánlott 6+3 aránya, kényszerített összeállítás nélkül. A korábbi, befejezetlen vadvirágültetések magként járnak vissza; az elvégzett megfigyelés és későbbi történet megmarad.
- A termesztett fűszerek és teanövények változatos eladási ára a felhasználó által kért **12–18 gold** tartományban: kakukkfű 12, szurokfű 14, kamilla 15, zsálya 16, citromfű 18. Körömvirág és borágó 8 gold. A termesztett kakukkfű készlete különbözik az erdei vadkakukkfűtől; utóbbi továbbra is a kutatási alapanyag.
- Simon **160 goldért** adja a Tárolóláda tervrajzát. Egy Öntözőrendszer egy teljes ágyást gondoz; a bolt és a Tervrajzok szövege is ezt mondja. A Komposztáló meglévő működése megmarad, a felvett mulcs a valódi Készletbe kerül, **1 adag/ágyás**.
- Közös ösvénykártya három burkolattal. **1 kő/5 lépőkő, 1 fa/5 járódeszka, 1 kő/10 rövid földútszakasz**; az előkészített maradék megmarad. A földút meglévő látványa változatlan. Visszafelé rajzolással az első mozdulat is törölhető; a saját utakat Bontóvassal anyag-visszatérítéssel lehet bontani, a beépített úthálózatot nem.
- Az Ágyásjelölő kétsoros, világos kézírásos feliratán a társítás teljes fantázianeve szerepel; választás előtt üres. Első lerakáskor kézbe kerül, és ugyanazon ágyás mellé Bontóvassal áthelyezhető. A segítség külön felület, alapból csukott, kérdőjellel nyitható; a Küldetéskövető megmarad. A régi Készlet/Postaláda ablakok arculata és az eredeti függőleges jártasságjelző animációja megmarad, utóbbi a bal oldalon.
- A déli átadó **kétoldalas**: Sam a farm felől pakol, Mara az út felől rakodik. Kilenc láda, ládánként egy termék, a termések nagy, látható rajzával. A régi eladóláda megszűnik; várakozó áruja visszakerül a Készletbe.
- Mara naponta a játék órája szerinti **2:00-kor** érkezik. A korábbi 4:00-javaslat nem érvényes. Korai lefekvésnél az időugrás során is megtörténik az egyszeri elszámolás; a mai fuvar után betett áru a következő napi fuvarra vár. A rakodás alatt az áru tartósan megmarad az egyszeri kifizetésig, így újratöltéskor sem veszhet el és nem fizethető ki kétszer. A bevételi bizonylat saját egységárakat őriz, későbbi árváltoztatás nem értékeli át.
- A mentésátállás megőrzi a készletet, rendeléseket, történetet és a korábbi jutalmakat; a régi növények magként, az érett növények terményként is visszajárnak. A régi öntözők a Készletbe kerülnek. A tárhelykorlát feletti kompenzáció félretéve megmarad, később átvehető. A korábbi farmokon egyszer jelenik meg a frissítésismertető; új játékban nincs régi ültetések elvesztéséről szóló üzenet.
- Minden meglévő eladható termék továbbra is szállítható, beleértve a **Nádkosarat, roe6/roe8/roe10 ikrát és kacsatojást**. A gyümölcsfák 15 napos látható növekedése és az egyetlen játszható évszak mellett működő terméshozás megmarad; a jövőbeli szezonterv változatlan.
- A fejlesztői tesztek továbbra is `SaveStore.beginTest()` védelemmel, memóriabeli példányban futnak. A normál farm és annak biztonsági másolata nem módosul teszteléskor.


### Kertészkedési jártasság újrakezdése — későbbi felhasználói döntés

Minden játékos az új Kertészkedés jártasság **0. szintjéről, 0 ponttal** indul. Ez felülírja a 0.3.0 első kiadásának korábbi szintmegőrzését: a régi szintek nem oldják fel automatikusan az Epres méhlegelőt és az Esti teakertet. Az első újra 50, a második 100 munkapontnál érhető el. A visszaállítás azokra a mentésekre is egyszer lefut, amelyeket már megnyitottak a 0.3.0 első változatával. A mentett előrehaladás-változat jelzője megakadályozza a későbbi újranullázást. Meglévő ágyások, növények, készlet, rendelések, történet és megszerzett tervrajzok megmaradnak; magasabb szintű társítást újonnan csak az ismét megszerzett szinttel választhatnak.

Az első ágyásnál a Segítség alapból **nyitva** jelenik meg, a kijelölés, jelölő, előkészítés és vetés/gondozás új lépéseinél is. A későbbi ágyások segítsége csukott, ? gombbal nyitható. A játékos továbbra is becsukhatja; ugyanannak a lépésnek az egyszerű újrarajzolása nem nyitja vissza. Ágyásváltáskor és az első ágyás újbóli megnyitásakor ismét a megfelelő alapállapot érvényes.

Mara útja keskenyebb, a pálya teljes bal oldali szélességén folyamatosan látszik. Az érkezés és távozás kezdő-/végpontja a látható pályahatáron kívülre került; az autó nem áll meg a fűben. A két menetirány közelebb halad egymáshoz, csak az átadó mellett marad kisebb hely a megfordulásra. Az erdő mindkét oldalon újra sűrűbb, a teljes lombkoronák és törzsek az úton kívül maradnak. Az útba lógó, `fern` azonosítójú áfonyabokor a jobb oldali füves részre, Sam által mutatott helyre kerül; a korábbi begyűjtési állapota megmarad. Ha egy visszaállított fa egy mentett játékoshelyet takar, kizárólag a játékos kerül a legközelebbi szabad helyre, a 19-es mentésekben is.

Az autóroncs alaphelye az átadó fölötti régi helyről feljebb, nagyjából `(-190,220)` pontra kerül, a felhasználó Sam által megmutatott helyéhez. A rajzi léptéke 1,18-ról 1,6-ra nő; a többi roncs mérete változatlan. A bontási célpontok, fizikai helyfoglalás és tárgyelhelyezési védelem ugyanebből a léptékből számolódik. A már mentett roncs helye egyszer átáll, foglalt célterület esetén közeli szabad helyre; állapota, bontási részei, jutalmai és újragyűjtési ideje megmaradnak.

A szállítóút felületén nem maradnak az erdő korábbi átjárószűkítő indái vagy fűcsomói. A játékos is végigsétálhat a látható úton a pályahatárig; az útsávon kívül az erdő korábbi szűk átjárói és ütközései megmaradnak. A helyi fordulóhely csak annyira széles, hogy a nagy pickup megforduló talajlenyomata elférjen.


### 0.3.0 utáni pontosítások — átadó és visszajelzések

- Jóváhagyott úthálózat: egyszerű T az átadóhoz, alatta külön, lágy ívű erdei leágazás. A kapu mindkét oldalán közös középvonal és rétegsorrend, nincs külön körvonalas zárósapka.
- Az átadó előtti fa ténylegesen az épület előtt rajzolódjon. A szűk, átadóút és erdei ösvény közötti zöld sávban kisebb fák is sűrítik az erdőt.
- Mindhárom roncs 1,6-os rajzolási léptékű, a helyfoglalás és bontási munkapontok egyezzenek vele. Ez felülírja a másik két roncs korábbi változatlan méretét.
- Mara a közös boltos menüt kapja, inaktív Vásárlás gombbal; gyaloglása 55 világegység/másodperc. Közel érkező játékosnak látogatásonként röviden megáll, beszélgetés közben a fuvar szünetel.
- Az elmentett fuvarbevétel külön +összeg gold jelzést kap a jobb felső sarokban; utána a meglévő egyenleg számol fel az új összegre. Csökkentett mozgásnál nincs számolási/ugráló mozgás. Az éjszakai fuvar a reggeli jelenetek után jelzi bevételét.
- A gyűjtési értesítések az eszközsáv mért magassága fölé kerülnek, mobilon a nyitott ágyáspanelt is figyelembe véve. Az eredeti jártasságjelző megjelenését csak a tesztmód rejtheti el.
- Teljes postai csomagátvételkor bezár az ablak, részleges átvételnél a maradék látható. Ágyásjelölő és más új tárgyak lehelyezését csak a saját, egyetlen előnézet mutatja.

### 0.3.0 — új farm és tárgyátadás további pontosítása

- A pihenőpad a mögötte álló fák előtt látszik; a statikus bútor külön réteget kap, nem a fák alá sütjük a talajjal. A Falu felirat elé lógó bokor külön, ösvényen kívüli helyre kerül (155, 854), azonos gyűjtési azonosítóval.
- Az átadóhoz vezető széles út csatlakozó vége nyitott: nincs a keskeny továbbvezető úton túlnyúló kör alakú végzárás. A teljes hálózat közös szegély/belső festési sorrendje megmarad.
- A fuvarbevétel jelzése nagyobb, aranyszegélyes és 6,5 másodpercig látható; az egyenleg röviden felragyog, majd lassabban számol fel. Csökkentett mozgásnál a felragyogás és számlálás elmarad. A Menü maradjon szabadon.
- A faliméh-küldetés öntözött napjainak kijelzése az új ágyásokban is azonnal beleszámítja a mai öntözést. Öntözés után elültetett magoknál is működik. Ez előrejelzés a kijelzésben: nem növeli azonnal a tényleges növekedést, nem számol duplán napváltáskor és nem oldja fel idő előtt a méh megfigyelését. Készlet és Célok ugyanazt mutassák.
- Leo bemutatkozásának kiegészítése: a Készletben kezdéskor retek-, borsó-, saláta- és sárgarépamag is van. Leo hat vadvirágmagjával együtt a Virágos retekágyás és a Korai veteményes két külön ágyásban kialakítható. Ez segítség, nem kötelező összeállítás.
- Minden szereplőtől történő tárgyátvételnél legyen animáció. A közös `showItemGift()` használható bármely tárgyikonnal, névvel és mennyiséggel. Előbb mentés, majd az eredeti átadó mondat, a Tovább/Esc bezárás után az animáció. A műhelykulcs is ezt követi; utána Leo alapmondata nem jelenik meg újabb ablakban. A hat vadvirágmag és Annie madárodúja szintén átadási animációt kap.


A postaláda részleges átvételnél egyértelműen jelzi: „A rendelt magoknak csak egy részét tudtad átvenni, mert nincs elég hely a Készletedben. A többi a postaládában marad, amíg vissza nem jössz érte.” A maradék magok továbbra is látszanak, nem vesznek el. Ha semmi sem fér el, ezt a postaláda nyitásakor jelzi; a teljes átvétel utáni közvetlen bezárás megmarad.

### Szedhető bokrok kötelező elhelyezési szabálya

A bokor teljes látható lombja az ösvényen/úton kívül legyen, kis füves hézaggal, takarás nélkül. Fa, épület, tábla vagy más tárgy nem fedheti el; legalább egy oldalról megközelíthető legyen. Út és növényzet módosításakor az összes szedhető bokrot ellenőrizzük, nem csak az éppen mozgatottat. A `birch` gyűjtési azonosítójú, Falu tábla melletti bokor a (238, 821) helyről a füves (95, 845) pontra kerül; a korábbi szedési előzménye megmarad. A közös faelhelyezés fenntartja a bokrok takarásmentes helyét.

Az átadó útjának jobbra, a pálya széléig továbbvezetése egyelőre megbeszélés alatt álló ötlet. Nincs jóváhagyva megvalósításra; a jelenlegi útvonal és Mara fordulása ebben a javításban nem változik.

### Jóváhagyott átmenő autóút, első ágyás jelzése és napló

A korábbi fordulóöblöt megszüntetjük. Az út egyenletes, 64 egységnyi szélességgel végighalad a pályán balról jobbra; az autó csak a pályán kívül tűnik el. Mara az átadó előtt, a füves rakodóhelyen parkol (−130, 665), onnan rakodik. Utána visszasorol a földútra és jobbra távozik. A farmkapu T-elágazása (170, 740) és a falu felé vezető külön T-leágazás (300, 740) el van tolva egymástól, az erdei ág lejjebb marad. A Falu jelzőtábla az új déli leágazás mellé kerül; oszlopa és deszkája az autóúton kívül marad.

Az út és a lehúzódás által érintett, korábban meglévő fák saját fajtájukkal és méretükkel közeli helyen megmaradnak. A közös nyilvántartás 14 meglévő fát őriz meg, azok áthelyezésével, amelyek útban voltak; a fiatal és procedurális növényzet is kerüli az utat, a rakodóhelyet és a szedhető bokrokat. A játékos mentett helyének korábbi biztonságos áthelyezése továbbra is működik, ha új törzs takarná el.

A jármű Sam előtt lassít, biztonságos rést hagyva megáll, és csak felszabaduló úton folytatja a mozgást. A kocsin gyalog sem lehet átsétálni. A rendes játék és az elkülönített Mara-próba ugyanazt a járműgeometriát, nyomvonalat és gyalogosvédelmet használja. A beszélgetés és az egyszeri fuvar-elszámolás megmarad.

Leo kezdő ablakának bezárása után a + gombot a Naplóéhoz hasonló arany pulzáló kör emeli ki, amíg az első ágyás helyének kijelölése el nem kezdődik. Csak még nem teljesített ágyáscélnál látszik; ablak alatt rejtett, csökkentett mozgásnál statikus. A jelzés nem módosítja az ajánlott társításokat vagy a játékos szabadságát.

Az Esti napló minden bejegyzése azonos formát kap: félkövér fejléc (típus, dátum, tárgy), új sorban normál törzsszöveg. Az első faliméh-megfigyelés is ezt követi, a meglévő szöveg tartalma megmarad.

Minden közös tárgyátadási animáció indulásakor halk, két hangból álló csilingelés szól. Ugyanazt a hangbeállítást használja, mint a Menühangok: kikapcsolva vagy háttérbe tett oldalon nincs hang. A szintetizált saját hanghoz nem kell külső hangfájl; hangengedély/hiba esetén az átadás változatlanul működik.


### Napi ágyásgondozás és elhelyezési javítások — 2026-11-09

Minden ágyás minden nap öntözést igényel a növekedéshez. Eső és telepített öntözőrendszer automatikusan teljesíti ezt. A mulcs megtartja a lassabb párolgást és a repedezés elleni látványbeli védelmet, de nem helyettesíti a napi öntözést. A mai öntözés külön jelzett; ültetés előtti öntözés is számít, a másnapi számláló nem dupláz. A korábbi növekedés és mentések megmaradnak.

Az el nem helyezett ágyás kijelölése bármely alsó eszköz kiválasztásával megszakítható.

Semmilyen tárgy, lámpa, növény vagy dekoráció nem kerülhet az utak festett felületére. A teljes látható alakot közösen ellenőrizzük. A gyógynövények áthelyezése megőrzi az azonosítókat és gyűjtési előzményeket. A déli gyalogösvény a kapu T-csatlakozásának vonalában folytatódik; az erdei ág külön csatlakozik hozzá. Az út menti erdősáv sűrűbb, a szedhető bokrok szabadon maradnak. Ez felülírja a korábbi eltolt déli leágazás tervét.

Mara az adott áru tényleges ládasoránál áll meg. Az autó mögött őt és a cipelt árut is a jármű takarja. A füves rakodóterület a játékos számára bejárható, a jármű és a fák ütközése megmarad.


Mara rakodási helyének pontosítása: a kerítés külső, déli oldalán marad, az árut tartalmazó három ládaoszlop megfelelője alatt áll meg. Nem megy be a sorok mellé. Ez felülírja a korábbi soronkénti megállást; az autó mögötti takarás megmarad.


### Fények és falusi bejárat pontosítása

A tér északnyugati padja jobbra, a tér peremén maradva kerül; a bevezető gyalogösvény teljes szélessége szabad. A Falu tábla deszkája és felirata együtt enyhén jobbra dől, az oszlopa függőleges. A három bokor bal oldalán további fák nőnek, a szedhető lomb és az utak szabadon maradnak.

Minden meglévő és jövőbeli világító tárgy részei összetartoznak: test, ablak, fényközép, udvar és talajfény közös helyadatból készüljenek. A HTML-fények a végleges kameramátrixot kirajzolás után követik; mozgás, nagyítás és takarás mellett sem válhatnak el a forrástól. A falusi ablakok és lámpák közös nyilvántartásból készülnek.

A bejárati virágcserép a bal oldali füves részre kerül, teljes virágzattal az ösvényen kívül. Mara keleti, jobbra vezető autóútját mindkét oldalán további fák szegélyezik, a meglévő épületek, útkeresztezések és járműmozgás szabad helyét megőrizve.


### Mara visszatérése a Faiskolához és az üvegház külseje

A fuvar eddigi rakodása és egyszeri kifizetése megmarad. Mara az áruval jobbra elhagyja a pályát, majd rögtön üres platóval visszatér. A Faiskola és az üvegház jobb oldalán, az autóútról nyíló füves-kavicsos beállóban dél felé fordulva parkol. A visszaúton ugyanaz a lassítás, megállás és végigsöpört járműterület-ellenőrzés védi Samet, mint a fuvaron.

Mara kiszáll, körbesétálja az autót, és a beálló jobb szélén lévő díszbokrokat metszőollóval gondozza. A játékos közelében és beszélgetéskor szünetelteti a metszést. A közös boltos beszélgetés és egyelőre inaktív Vásárlás gomb megmarad. A parkoló autóban nincs második Mara.

A lezárt aznapi fuvar meglévő mentési adataiból a parkoló autó és Mara helyreáll újratöltéskor, üres platóval, újabb kifizetés nélkül. Új mentésmező vagy verzióváltás nem szükséges. A következő napon az eddigi napi fuvarrend folytatódik. Ez felülírja a korábbi, fuvar utáni egész napos távollétet; késő délutáni visszatérés helyett azonnali visszatérés az elfogadott döntés.

A beálló nyolc meglévő fát érint. Ezek közeli, szabad helyre kerülnek, az eredeti fajtával és mérettel. A fák, ütközések, üvegház és díszbokrok közös helyadatait a `nursery-grounds.ts` és a falusi elhelyezés kezeli.

Az üvegház festett zsályazöld keretet, külön üvegtáblás nyeregtetőt, csillanásokat, téglalábazatot, ajtót és küszöböt kap. Az üvegen keresztül palántapolc és terrakottacserepek látszanak. Saját procedurális rajz, külső grafikai függőség nélkül. A falusi tér két padja egységes, kontrasztosabb barna faanyagot, sötét éleket és lábakat kap; lomb nem takarhatja az ülőlapot és háttámlát.


### Falusi díszítőelemek finomítása és a tesztmódok megszüntetése

A két falusi pad visszafogott, szürkés faszínt és vékonyabb éleket kap. A facsemeték levelei, fás szára, cserepei és címkéi részletesebbek; a tartók lábai, asztallapjai és elülső pereme saját helyes takarási sorrendben készülnek. A jobb oldali tartó elhelyezése nem metszheti a Kertitó Szaküzlet tetejét vagy a padot, és a teljes látható tartó/növény az ösvényen kívül marad.

A Faiskola locsolókannáján fogantyú, töltőnyílás, cső és locsolófej látszik. A hosszúkás palántatálca, az ablakládák és a futónövény levelei, virágai és támasztéka is kidolgozottabbak. A szökőkút kőpereme, medencéje, vízfelszíne és középső csorgója egységesebb, a szaküzlet hordóján dongák, abroncsok és vízfelszín látszik. Az üvegház lágyabb keretet, oldalsó osztásokat, szellőzőt és további belső palántapolcot kap. A Műhelybolt szerszámtartója, faanyagai, kosara és lámpásai is ugyanilyen részletességgel készülnek. A falra szerelt lámpások fénye közös helyadatot és saját, kisebb méretarányt használ.

A kis díszítőelemek külön, háromszoros felbontású gyorsítótárazott rajzrétegeken készülnek; a teljes pályatextúrát nem növeljük meg. A világban látható szövegek továbbra is natív szövegek maradnak.

A felhasználó kérésére valamennyi játékon belüli tesztmód indítása megszűnik: fejlesztői menü, tesztjelző, látványváltás, külön kertészeti és Mara-próba, történeti kezdőpontok és automatikus próba-folytatás nem érhető el. A `?dev=1` sem kapcsolja be őket. A normál játékban használt közös kód és történeti tartalom megmarad; az automatikus kódteszteket és a tesztadat-segédeket ez nem törli. Új fejlesztést nem kell külön tesztmódba is beépíteni.

Noah teljes kiadott fejezete már a rendes játékban fut. A tesztmódok eltávolítása nem veszi ki Noah levelét, a botfejlesztést, a déli erdőt, a mocsarat, a kivonatkészítést, a térképet vagy a mikroszkópos vizsgálatot, és nem módosítja a mentett haladást. A korábbi, csak tesztmódot említő leírások elavultak.


### Forrásból induló patak — jóváhagyott megvalósítás

A falusi tér déli részének korábbi, színes réti virágos foltjánál, mohás kövek közül fakad a forrás. A víz kis sekély medencébe érkezik, onnan nyugat felé kanyarodik, és a korábbi erdei patakmederbe csatlakozik. A folyás iránya mindenütt a forrástól a bal pályaszél felé mutat. Az ottani sűrű parti növényzet eltakarja a látható végét; a meder a pályahatáron túl folytatódik.

Rövid, világos csíkok követik a meder ívét. A középső sáv gyorsabban, a part menti csíkok lassabban mozognak. A kövek mögött apró örvények és habfoltok jelennek meg; sötétebb mélyebb szakaszok és látható kavicsok tagolják a vizet. Az időléptetés és a szakaszok közös, forrástól mért távolságot használnak, ezért az animáció nem fordul szembe a mederrel.

A meglévő erdei híd helye és átjárása megmarad. Az áramlás rajza nem kerülhet a deszkák fölé. Fa törzse nem állhat a mederben, a forrás teljes látható részét pedig lomb sem fedheti el. A forrás körül néhány réti virág megmarad. A táj megjelenése a rendes játékban készül, külön tesztmód nélkül.


### Patakfinomítás, térképkövetés és Mara két díszbokra

A forrás finomabb felbontású külön rajzréteget kap: tagolt mohás kövek, áttetsző sekély víz, kavicsok, csillanások és apró kifutó hullámok látszanak. A sodrás rövid íveken halad, a kövek mögötti örvények finomabbak. A híd takarása és a forrásból nyugatra folyó irány megmarad.

A térkép a valódi patak teljes mintasorából készül, forrásjelölővel; az autóút és az aktuális ágyások is a közös adatokból látszanak. Minden későbbi világmódosításnak a térképen is követhetőnek kell lennie. A jelölők és nevek a díszítő elemek fölé kerüljenek.

A jobb felső időjárás/nap kijelzésből az évszaknév eltűnik. A belső naptári és mentési adatok nem változnak. A Falu tábla a feliratával együtt kicsit jobban jobbra dől. A Kertitó Szaküzlet ablakából eltűnnek a halak és hínárok; az üveg színe, kerete és éjszakai fénye megmarad. A falusi állólámpák részletesebb talpat, szárat, üvegezést és tetőt kapnak, a közös fényankorral. A tér füves szegélye már nem takarja ki a Műhelybolt ösvényének csatlakozását.

Mara visszatérés után először az alsó díszbokrot metszi, majd a parkoló autó mellett átsétál a felsőhöz és azt is megnyírja. A lomb a munka során fokozatosan rendezett formát kap; mellette levágott levelek látszanak. A játékos közelében a munka és a séta szünetel. Mindkét bokor befejezése után Mara a felsőnél pihen és megszólítható. Az aznap már lezárt fuvar betöltésekor a díszbokrok nyírt állapotban állnak helyre; nincs új mentésmező vagy játékbeli jutalom.

A következő társítás továbbra is egyeztetés alatt áll. A „Nyári lugaskert” helyett évszaktól független nevet keresünk; a felhasználó újabb gyümölcsös társítást szeretne, például málnával vagy citrussal. Felvetett, még nem elfogadott irány a Málnás zug (málna–citromfű–körömvirág). Új társítás és mag ebben a változatban nem kerül be.


### Mara folyamatos nappali gondozása és éjszakai pihenője

A korábbi végleges leállás helyett Mara rövid pihenőkkel felváltva gondozza mindkét díszbokrot. A már rendezett forma megmarad, a következő körben fenntartó metszést végez. Az aznapi fuvar mentésének betöltésekor is folytatja. Sam közelről nézheti a metszést; beszélgetéskor a munka és mozgás szünetel, közvetlenül az útjában álló játékos előtt a séta megáll.

Éjszaka nem metsz. A parkolóból a Kertitó Szaküzlet mellett, majd a téren át a Faiskola ajtajához sétál, ott eltűnik éjszakára. Az útvonal épületet, üvegházat, bokrot és autót nem metsz. Éjszakai betöltéskor már bent van; az üres kocsi a beállóban marad. Új mentésmező és újabb kifizetés nem szükséges. Ez felülírja a korábbi, felső bokornál végleg megálló nappali animációt.

Társítási név- és növényötletek, még nem elfogadott fejlesztések: Bogyós menedék (mézbogyó–citromfű–borágó), Málnás búvóhely (málna–citromfű–körömvirág), Erdei ékszerkert (áfonya–vörösáfonya–csarab), Kapaszkodó lakoma (uborka–kapor–sarkantyúka), Illatos piroskert (paradicsom–bazsalikom–bársonyvirág), Citromillatú udvar (dézsás citrom–bazsalikom–körömvirág). A játéknövényekhez új faj ebből még nem kerül be.

### Kertészeti bővítési tervek — 2026-11-09, csak dokumentáció

**Aktuális hatókör:** egyelőre kizárólag a meglévő öt társítással dolgozunk: Korai veteményes, Virágos retekágyás, Száraz fűszerszegély, Epres méhlegelő, Esti teakert. Az alábbiak elmentett tervek, nem játékba építési utasítások. A jelenlegi napi öntözés és a meglévő működés ettől nem változik.

A későbbi feloldások legutóbb kiválasztott sorrendje (a korábbi ötletlisták helyett):

| Tervezett szint | Társítás | Növények |
| --- | --- | --- |
| 3 | Bogyós menedék | Mézbogyó · metélőhagyma · körömvirág |
| 4 | Málnás zug | Málna · menta · körömvirág |
| 5 | Napfürdő sziklakert | Levendula · kövirózsa · varjúháj |
| 6 | Paprikás konyhakert | Paprika · hagyma · bazsalikom |
| 7 | Illatos piroskert | Paradicsom · bazsalikom · bársonyvirág |
| 8 | Kacskaringó lugas | Uborka · kapor · sarkantyúka |

A felhasználó a lista után kiegészítést jelzett; a bevezetés és a hiányzó részletek további egyeztetést igényelnek. Az ajánlott arányok még nincsenek meghatározva; a szabad kilenchelyes összeállítás elve megmarad. Az 50 munkapont/szint jelenlegi döntés.

Elmentett mechanikai irányok és még egyeztetendő számok:

- **Eltérő vízigény:** az általános napi öntözés mellett a Napfürdő sziklakert ritkább vizet és homokos-kavicsos talajt kapna. Javasolt próbaérték: öntözés után két teljes napig megfelelő, a harmadik napon öntözendő. Ez még nem elfogadott játékmeneti szám. Az eső és az automata öntözés számítana; az automata az ágyás szükségletéhez igazodna. A vízhiány a fejlődést/újratermést állítaná meg; növénypusztulás nincs eldöntve.
- **Újraszedés:** egyszeri felszedés (például retek, répa, hagyma), megmaradó termő növény (eper, bogyósok, paprika, paradicsom, uborka), illetve visszanövő fűszerhajtás különülne el. Javasolt, még egyeztetendő újraszedési idő két megfelelő vízellátású növekedési nap. A kövirózsa/varjúháj sarj- vagy dugványgyűjtése külön kidolgozandó. A tartós növény eltávolítása tudatos, külön művelet legyen.
- **Támrendszer:** Sam külön munkával karózná a paradicsomot, lugast/rácsot készítene az uborkának, huzalos támaszt a málnának. Ültetés előtte is lehetséges lenne; a megfelelő fejlődési szakasznál a támasz hiánya megállítaná a további növekedést. Fa és kötözőanyag felhasználása, pontos recept még egyeztetendő. A támasz újraszedéskor megmaradna, kompatibilis utánültetéshez megtartható; Bontóvassal visszavehető.
- **Talaj és takarás:** a bedolgozandó talajkeverék és a felszíni talajtakarás két külön dolog. A Komposztáló mulcsa és készletbeli kezelése megmaradna. Marától speciális talajkeverék és takarókavics lenne rendelhető; az univerzális termék még nyitott kérdés.
- **Mara zsákos szállítása:** másnapi fuvarral nagy zsákot hozna, a kertben kijelölt szabad lerakóhelyre. Nem közvetlenül a Készletbe kerülne; Sam külön művelettel használná fel a kiválasztott ágyáson, elterítési/bedolgozási animációval. A lerakóhely megközelíthető, ösvényen kívüli és takarásmentes legyen. Javaslat: egy zsák egy ágyásra, egyszeri talajelőkészítés és egyelőre el nem fogyó takarás; mennyiségek, árak és hatások még egyeztetendők.

Az általános gondozás továbbra is egész ágyásra vonatkozna; a szüret és a növénytámasz az egyes növényekhez kapcsolódna. Ezek a tervek nem engedélyeznek új társítást, magot, rendelést vagy mentésmigrációt a jelenlegi játékban.

### Fák és falusi hirdetőtábla megjelenése — 2026-11-12

A meglévő fák és a hirdetőtábla a részletesebbé vált környezethez igazodó finomítást kapnak: tagoltabb kéreg, elágazások, kisebb levélcsoportok, szabálytalanabb fenyőágak; a gyümölcsfák lombjában is finomabb fények és levelek. A fák helye, mérete, ütközése, növekedése és termése nem változik. A hirdetőtábla fa kerete, deszkázata, papírlapjai és rögzítései részletesebbek; a közlemény és az interakció változatlan. Külön tesztmód nem készül.

A lomb finomításának felhasználói visszajelzése: a nagy, egymásra rajzolt világos koronafoltok túl pacásak. Ezek helyett sok kisebb, szabálytalan levélcsoport, keskeny levélfény és helyi árnyék tagolja az erdei lombos fák és a gyümölcsfák koronáját. A helyadatok és a megosztott véletlensorozat továbbra sem változik.

### Három erdei fafajta a felhasználó képi referenciája alapján

A túl pacás, majd túl szemcsés lomb helyett a felhasználó csatolt képe adja az irányt: határozott pixelkontúr, összefüggő szabálytalan levéltömegek, mély lombközi árnyékok, látható elágazások és részletes törzs. A nyír világos kérgű és lazább koronájú, a lombos fa tömöttebb, a fenyő lefelé hajló, szabálytalan ágszintekkel készül. Saját procedurális rajz, nem a külső kép kivágása vagy assetként történő felhasználása. A helyek, az ütközések és a megosztott véletlenszám-fogyasztás megmaradnak. Ez a három erdei fafajta korábbi lombfinomítását felülírja; a gyümölcsfák külön rajzolása most nem változik.

A felhasználó kifejezett pontosítása: a nyír, lombos fa és fenyő korábbi játékbeli grafikai stílusa nem kötöttség. Teljesen új rajz készülhet a csatolt referencia alapján; csak az elhelyezés, méret és képarány maradjon meg. A második átdolgozás egységes, kézzel meghatározott sziluetteket, szabálytalan levélredőket, sötét réseket, valamint hangsúlyosabb gyökér- és törzsrajzot használ.

### Elfogadott sötét szélű levelek finomítása és bokrok — 2026-11-12

A felhasználó az elkülönülő, sötét szélű levelek irányát elfogadta. A levélforma nyújtottabb, lágyabban ívelt; a kontúr maradjon felismerhető, de kisebb legyen a belső levélszínhez viszonyított kontrasztja. Az áfonyabokrok és Mara mindkét díszbokra ugyanilyen részletességű leveleket kap. Az áfonya szedhetősége és a látható bogyók megmaradnak; Mara metszése továbbra is fokozatosan rendezett formát alakít ki, levágott levelekkel. Elhelyezés és játékmenet nem változik.

A következő finomításnál a levelek hegyesebbek, a fák lombján ritkábbak. Az áfonyabokrok szabályos levélsorai helyett néhány rövid hajtáshoz kapcsolódó, lazább levélcsoport készül. Mara bokrain a felhasználó által kedvelt kiálló levelek és azok metszés alatti visszahúzódása megmarad.

A felhasználó további enyhe levélritkítást kért a fákon; az áfonyabokrok legutóbbi megjelenését egyelőre változatlanul kell hagyni. A kis dekorációs fűcsomók nem tetszenek neki, ezért a farmról és az erdei/falusi elágazás mellől eltűnnek. A finom talajtextúra, a szedhető gyógynövények és az eltávolítható gaz megmarad. A fa fölé rajzolódó dekorációs fűcsomók hibáját az érintett fűcsomók eltávolítása oldja meg; az utólagos díszítő réteg nem takarhatja át a fák lombját.

### Fánkénti levélkvóta és egységes ösvényfelület

A lombos erdei fák levélhelyeiből minden fa a saját darabszámának további 8%-át veszíti el (felfelé kerekítve, legalább egy levél). Ez meghatározott fánkénti kvóta, nem újabb, esetenként alig ható kihagyási feltétel. A sorrend és a megosztott véletlenszám-fogyasztás megmarad. A bokrok nem változnak.

A farm, az erdei és falusi alapösvények, az autóút és a hozzájuk csatlakozó játékos-földutak közös, finom földes-kavicsos mintázatot használnak. Világkoordinátához rögzül, így a telekhatáron és a csatlakozásokban sem vált más mintára. A földút színe megmarad. Az Erdei ösvény tábla fölötti rövid összekötő szakasz szélessége a folytatásával egyezik; a sűrűn mintázott enyhe kanyarokban nincs minden ponton újabb kerek illesztés, így nem keletkezik gyöngyöző szegély. A teljes hálózat külső szegélyei továbbra is a belső rétegek előtt készülnek. A térkép a közös útadatokat használja.

Az erdei tábla bal oldala fölötti útrészhez a felhasználó fényképes pontosítást küldött. Az előző, jobbra néző ellenőrző kép nem fedte le a kifogásolt teljes szakaszt. Az út a fő leágazástól nyugat felé hosszabban vízszintesen fut, majd lágy, monoton kanyarral folytatódik balra; az összefutó egyenes útdarabok közé nem kerül külön kerek végkorong. Közeli képen a teljes bal oldali szakaszt kell ellenőrizni, nem csak a fő csatlakozást. A nyomvonal a térképen is a közös adatokból követi a módosítást.

### Jóváhagyott ösvényfelület-finomítás

A felhasználó jóváhagyta a következőket: enyhén világosabb, taposott közép; változatos méretű és árnyalatú apró lapos kavicsok; az út irányát követő rövid, halvány kopásnyomok. A közép kevésbé kavicsos, a széleken több szemcse marad. A frissen kijavított egyenes szegély és nyugati kanyar változatlan. A felület továbbra is közös a farmon, a faluban és az erdőben, beleértve a csatlakozó játékos-földutakat.

A második fényképes visszajelzés az erdei pihenőpad előtti ferde szakaszt és a jobb oldali szögletes kanyart mutatja. A nyugati erdei út köztes törései a régi folyosón belül lekerekítést kapnak, a közös szegélyrajzolás keskeny, finom áttűnéssel csökkenti a hosszú átlók lépcsőzetes hatását. A kavicsok és a rövid kopásnyomok valamivel részletesebbek. A fák, bokrok és szedési feltételek változatlanok; a térkép ugyanazt a közös nyomvonalat követi.

### Tóbővítés és természetesebb tó — 2026-11-12

A Tervrajzok között a Tó bővítése kártyáról indul a meglévő tóhoz csatlakozó partszakasz megrajzolása. Állítható ecset, visszafelé húzással javítás (az első mozdulat is törölhető), teljes rajztörlés és külön megerősítés áll rendelkezésre. Megszakításkor nincs költség. A kijelölés pontos összára előre látható; levonás csak sikeres mentéskor történik.

Elfogadott ár: az eredeti tó területének 10%-a 180 gold és 25 kő, arányosan számolva, egész egységre felfelé kerekítve. A teljes megduplázás 1800 gold és 250 kő. A teljes tó legfeljebb az eredeti terület kétszerese lehet, az eredeti parttól legfeljebb 100 világkoordináta-egységnyi bővítéssel. Ez nem Sam száz lépése. Különálló vízfelület, visszatöltés és belső sziget kialakítása nem része ennek a funkciónak. A tárgyak, ágyások, ösvények, fák és Sam helye védett. A térkép, ütközés és lehelyezés ugyanazt a mentett partvonalat követi. A régi mentés bővítési adat nélkül is érvényes; az egyik farm bővítése nem befolyásolhatja másik farm mentésének ellenőrzését.

A tó visszafogott zöldeskék vizet, tagolt mélységeket, finom vízcsíkokat és kavicsos-iszapos partot kap. Az eredetileg mellérajzolt kósza nádszálak eltűnnek; a játékos által vásárolt és lerakott nád megmarad. A tavirózsa erezett levelekkel és réteges szirmokkal, a fészek fonott szalmával részletesebb. A kacsák természetesebb színű, réteges tollazatot, finomabb fejet, csőrt és szárnyrajzot kapnak. A lábak, szárazföldi séta, tojások és napi viselkedés megmaradnak. Nem készül külön játékbeli tesztmód.

### Tóbővítés visszajelzésének javítása, halak és gyümölcsfák

A mentett partvonal módosulásakor a farm gyorsítótárazott tájrajza újraépül, így a bővítés azonnal vízként látszik. Korábban a mentés és költséglevonás megtörténhetett, miközben a régi tórajz maradt látható; a javítás nem kér újabb fizetést a már mentett bővítésért.

A kiugró és telepítéskor bedobott halak közös rajza természetesebb, visszafogott aranybarna/zöldesszürke színt, formázott testet, úszókat és finom részleteket kap. A tó halvány, lassan mozgó vízfényei a közös partvonalon belül maradnak, bővítés után is. A gyümölcsfákon a sok átfedő, kerek lombfoltot egyszerűbb, összefüggő sziluett és ritkább, hegyes levelek váltják. A növekedés, a hely, a méret és a termések változatlanok.

### Automatikus partsimítás és tóbővítés visszabontása — 2026-11-12

A felhasználó automatikus partsimítást választott, külön rendezőgomb nélkül. Az új bővítés már az előnézetben kisimított, szélesebb íveket mutat; ugyanez készül el és ebből számolódik az ár. A simítás nem csökkenti a meglévő vizet, és nem változtatja meg a kijelölt új terület nagyságát. A méret-, távolság- és tárgyvédelmi korlátok megmaradnak.

A régi mentések bővítése betöltéskor díjmentes, egyszeri területmegőrző rendezést kap. Vízinövény, fészek, tárgy és Sam helye védett; zsúfolt partszakasz mellett csak a biztonságos mértékű rendezés történhet. A sikeres rendezés jelzője mentődik, így a part nem változik újra minden betöltéskor. A bővítés nélküli tó változatlan.

A Tervrajzok tókártyáján Bővítés visszabontása lehetőség jelenik meg. Külön előnézet és megerősítés után a teljes bővítés eltűnik, az eredeti tó megmarad, a gold és a kő visszajár. A gomb a megerősítés előtt mutatja az összegeket. A bővítésen álló vízinövényt vagy fészket előbb Bontóvassal kell visszavenni; ezek nem veszhetnek el. A halállomány megmarad az eredeti tóban. A visszatérítés csak sikeres mentés után történik, nem ismételhető.

Az új vásárlások pontos gold- és kőköltsége külön összesítésben mentődik, ismételt bővítésnél is. A korábbi mentések nem tartalmaztak vásárlási előzményt; azok visszatérítését az eredeti, elfogadott területarányos árból számoljuk, nem kitalált részletekből. Emiatt a korábbi többrészletes vásárlások egyenkénti kerekítése nem rekonstruálható. Az új összesítésből már a ténylegesen befizetett teljes összeg jár vissza.

A felhasználó a hullámzás és a gyümölcsfák korábbi változását nem látta elegendőnek, és bátrabb átdolgozást kért. A gyümölcsfák három egymásra tett lombpamacsát egyetlen szabálytalan, sötét szélű korona és kevés nagyobb, hegyes levél váltja. A tóba nem kerülnek többé a terepbe sütött, mozdulatlan vízcsíkok: hosszabb, ívelt, a felületen lassan tovahaladó hullámfények láthatók. A hullámok halak nélkül is működnek, a kibővített partot követik.

### Az Erdőszéli birtok tava mint új alapforma; olcsóbb bővítés

A felhasználó feltöltötte az `erdoszeli-birtok-113.json` mentést, és ennek saját tóformáját kérte alapnak. Az új farmok az abban tárolt 64 partvonalpont pontos másolatával indulnak (`pond-foundation.ts`). Csak a geometria kerül át; a mentés növényei, vízinövényei, állatai, tárgyai, pénze és egyéb személyes játékállapota nem. A teljes feltöltött mentés nem része a repónak.

Az új alap tó ingyenes kezdőterület, 100%-nak számít, önmagában nem visszabontható és nem jár érte visszatérítés. Innen a legfeljebb kétszeres terület és legfeljebb 100 világkoordináta-egységnyi növekedés érvényes, a telekhatáron belül. A későbbi bővítés visszabontása erre az új alapformára áll vissza. A mentésben külön alapforma-azonosító őrzi ezt; a korábbi farmok a korábbi alapjukat és kialakított tavukat megtartják. Egy régi farmon az új alap miatt nem tűnik el visszatérítés vagy megvásárolt vízterület.

A felhasználó új ára: **10% = 95 gold és 16 kő**, arányosan, egészre felfelé kerekítve. Teljes megduplázás: 950 gold és 160 kő. Az ár az adott farm saját alap tavához viszonyít. A korábbi befizetések a régi összeggel járnak vissza; az új vásárlások az új árral növelik a pontos fizetési összesítést. A nyilvántartás előtti bővítésekhez továbbra is a korábbi területarányos visszatérítés tartozik.

A tó a felhasználó kérésére világosabb, melegebb, szürkéskék palettát kapott. A mozgó hullámok és a tavirózsalevelek közti vízszín ehhez igazodik. A világ, az ütközések és a térkép a közös geometriát követik.

A felhasználó a két ellenőrző képen látott melegebb, világosabb kék palettát elvetette. A tó, a hullámfény és a tavirózsa körüli víz színe visszaáll a próbát megelőző, visszafogott zöldeskék palettára. Az új alapforma, a hullámzás és a 95 gold / 16 kő ár változatlan.

### Három új társítás és műveletenkénti kertészkedés — 2026-11-12

A korábbi, még csak tervezett társításlista helyett most ezek kerülnek a meglévő öt társítás után, egyenként megszerezhető jutalomként:

| Szint | Társítás | Növények |
| --- | --- | --- |
| 3 | Paprikás konyhakert | Paprika · Hagyma · Bazsalikom |
| 4 | Bogyós menedék | Málna · Menta · Szeder |
| 5 | Illatos piroskert | Paradicsom · Bársonyvirág · Burgonya |

Ajánlott induló arány fajonként 3 növény. Ez ajánlás: a 9 ültetési helyet a társítás növényei között szabadon lehet felosztani. A bogyósok hátul, a menta előttük jelenik meg. Ha a természetes bokros rajz zsúfolt, a Bogyós menedék nagyobb ágyást is kaphat; ez nem jelenti a többi ágyás méretének kötelező megváltoztatását. A felhasználó kifejezetten kidolgozott, egymástól jól megkülönböztethető növény- és termésrajzot kért.

**Pontozás:** minden sikeres, pontot adó kertészeti művelet 1 pont. Egy egész ágyás felkapálása, beültetése, utánvetése, öntözése vagy mulcsozása egy művelet. A növényenként végzett szüret, magérlelési döntés, maggyűjtés és utánültetés egyenként 1 pont; egy új, egyszer megszerezhető megfigyelés is 1 pont. Ugyanazon állapot eredménytelen ismétlése nem ad pontot. Az első két szinthez 50–50 új pont, a három újabb szinthez 30–30 új pont kell; egy szint egy új társítást ad. A szintlépés ünneplőablaka és a bal oldali eredeti jártasságanimáció megmarad.

**Tartalmi szinthatár:** az utolsó elérhető szint felett nem gyűlhet rejtett többletpont. Új társítások későbbi bevezetésekor a játékos megtartja a megszerzett szintjét, de a régi szinthatár után végzett műveletek nem oldhatják fel automatikusan az új jutalmakat. Ezt a jelenlegi és minden későbbi tartalombővítésnél is alkalmazni kell. A régi, 50 pontos rendszerből a megszerzett szint megmarad; a még folyamatban lévő szint arányos előrehaladása megőrizhető, a régi 2. szint feletti pontok eldobandók. Nem indul újra nulláról a kertészkedés.

A felhasználó által elfogadott árak (első: 1 mag megvásárlása; második: 1 termés eladása, goldban): bazsalikom 5 / 14, menta 5 / 16, málna 20 / 25, szeder 20 / 24, bársonyvirág 5 / 8, paprika 15 / 28, paradicsom 15 / 30. A hagyma és burgonya meglévő árai megmaradnak. Növekedés legfeljebb 4 gondozott nap; napi ágyásöntözés és a meglévő maggyűjtési szabályok továbbra is érvényesek. A bogyósok terméshozama is a közös beporzási mechanikához kapcsolódik.

A felhasználó a fenti bővítés közben kérte a korábban dokumentált eltérő vízigény, újraszedés, Sam által épített támasz és választható talajtakarás megvalósítását is, a már megfelelő növényekhez. Ez megvalósításra engedélyezett irány, de a kiküldött konkrét paraméterjavaslatok még válaszra várnak: száraz fűszerek kétnaponkénti öntözése; az öt termő növény kétnapos újratermése; 2 fa/paradicsomkaró, 6 fa/bogyós ágyás támasz, 2 kő/kavicstakarás. Ezek nem elfogadott számok addig, amíg a felhasználó nem hagyja jóvá. A takarások előnyei is még egyeztetendők. A korábbi állapotot és a napi gondozást a válasz előtt nem változtatjuk meg ezekkel a javaslatokkal.

Az első növényrajz-próbán a Bogyós menedék a meglévő 160 × 88-as ágyásban, hátul a málnával, középen a szederrel és elöl a mentával elfért. Egyelőre nincs méretváltás; a nagyobb ágyás lehetősége későbbi visszajelzés alapján megmarad.

### Elfogadott gondozási részletek az új társításokkal együtt

A fenti paraméterkérdésekre a felhasználó jóváhagyása megérkezett; a korábbi „válaszra vár” megjelölés ezekre már nem érvényes.

- **Víz:** takarás nélkül a Száraz fűszerszegély kétnaponta, minden más jelenlegi társítás naponta öntözendő. Az automata csak akkor öntöz és mutat permetezést, amikor az adott ágyás szükséglete ezt indokolja. A szükségtelen ismételt öntözés nem ad pontot. A kezelő megmutatja a tényleges öntözési ritmust és a vízellátás állapotát.
- **Újraszedés:** az eper, málna, szeder, paprika és paradicsom töve megmarad, és két megfelelő vízellátású növekedési nap után adhat új termést. A bogyósok beporzásfüggése megmarad; a két nap nem garantálja a sikertelen beporzásból származó termést. Újraszedés után a tő nem zsugorodik palántává. A burgonya és hagyma felszedése után újraültetés kell.
- **Támasz:** paradicsomnál növényenként 2 fa egy karó, málnánál és szedernél külön-külön 6 fa a fajtánkénti támrendszer. Az ágyáskezelő külön építőgombokat mutat; Sam mindkettőt külön munkával építi meg. A támasz nélkül a fejlődés két növekedési nap után, még a termés előtt megáll; a tő nem pusztul el. A karó és a bogyós támrendszer látszik, mentődik, szüretkor megmarad. A karó a beültetett helyhez tartozik, utánültetéskor is megtartható. A szerelés is sikeres kertészeti művelet, 1 pont, a szinthatárig.
- **Talajtakarás:** minden ágyásra választható 1 adag komposztálós mulcs; a Száraz fűszerszegélyhez 2 kőből kavicstakarás is. Egyszerre egy takarás lehet, de az új anyag felhasználásával cserélhető. A leváltott elhasznált takarásért nincs visszatérítés. Mindkettő +1 napot ad az öntözési időközhöz: normál ágyás mulccsal kétnaponta, száraz fűszerek mulccsal vagy kaviccsal háromnaponta öntözendők. A felhasználó ezt a mulcs korábbi napi öntözési szabályát módosítva külön jóváhagyta. A kavics és mulcs vizuálisan elkülönül. A Komposztáló és a Készlet meglévő mulcsútvonala megmarad; ehhez nem készül új Mara-termék vagy rendelési rendszer.

### Mentés átvitele a helyi és online játék között — 2026-11-13

A helyi futtatás külön böngészős tárhelye miatt a felhasználó a letöltött online mentését szeretné helyben folytatni. A Főmenüben **Mentés betöltése fájlból** gomb nyitja a JSON-fájlválasztót. Csak a közös sémavizsgálaton és meglévő migráción átmenő mentést fogadjuk el. Betöltéskor új farmrekord és önálló biztonsági példány készül; a meglévő, akár azonos nevű farmok nem íródnak felül. Az importált farmot automatikusan megnyitjuk. Fájlválasztás megszakításakor vagy hibás fájlnál nem hozunk létre farmot. Az átvitel mindkét irányban használható; nincs automatikus szinkronizálás. A művelet a normál játék része, közös főmenüstílussal, új tesztmód nélkül.

### Öntözőpermet és jártasságjelző javítása — 2026-11-13

Az ágyás öntözőjének permete réteges, folyamatosan követhető vízíveket, mozgó fényeket és cseppeket, valamint apró becsapódási hullámokat kap. A fúvókánál indul, a cseppek az ágyáson belül érnek földet. A rövid indulási késleltetés és a befejezéskor megjelenő nedves föld megmarad; az öntözési szükségletet és időközt ez a látványváltozás nem módosítja.

A normál ágyásrendszerben a jártasságanimáció minden híváskor közvetlenül a mentett kertészeti állapotból és a közös `gardenProgress()` függvényből veszi a szintet és a 30 pontos célt. A régi animációhívó által átadott eltérő küszöb nem írhatja felül ezt. A Jártasságok és a bal oldali eredeti animáció ugyanazt a számítást használja. Szintlépéskor az új szint 0/30-ról indul; csak a tényleges jelenlegi maximumon jelenhet meg 30/30. A feltöltődés, +1, számkiemelés és eredeti elhelyezés megmarad.

### Pontküszöbök pontosítása — 2026-11-13

A felhasználó pontosította: a **30 pont csak a három új társításra vonatkozik**. Az első két, korábban elfogadott szintnél az 50–50 pont megmarad. Az átmenetileg minden szintre alkalmazott 30 pontos értelmezés téves volt, ezt felülírja ez a döntés.

| Elért szint | Jutalom | Szükséges új művelet | Összpont |
| --- | --- | --- | --- |
| 1 | Epres méhlegelő | 50 | 50 |
| 2 | Esti teakert | 50 | 100 |
| 3 | Paprikás konyhakert | 30 | 130 |
| 4 | Bogyós menedék | 30 | 160 |
| 5 | Illatos piroskert | 30 | 190 |

A műveletenkénti 1 pont és a tartalmi szinthatár feletti pontgyűjtés tiltása változatlan. Az eredeti 50 pontos mentésből az első két szint és annak folyamatban lévő pontjai közvetlenül megmaradnak, a 2. szint feletti régi többlet nem számít új munkának. Az átmeneti, mindenütt 30 pontos rendszer alatt szerzett szinteket és a szinten belüli arányos előrehaladást megőrizzük: nem veszít senki már megszerzett társítást. A mentett kertészeti fejlődés 3. belső szabályváltozata kezeli ezt; a játék és a teljes mentés verziószáma nem változik. A kezelő és az animáció ugyanazokat a változó küszöböket használja.

### Kertészeti visszajelzések és magforgás (2026-11-13)
- A gyümölcsfa sikeres elültetése és egy fa termésének begyűjtése egy-egy kertészkedési művelet, 1 ponttal. A termés darabszáma nem szorozza a pontot; a meglévő szinthatár és a többletpontok kizárása változatlan.
- Esőben nincs öntözőrendszer-vízsugár. A száraz nap szükséges automatikus öntözésének animációja 5,5 másodpercig tart (a korábbihoz képest +3 másodperc).
- A vízzel még megfelelően ellátott ágyás kézi öntözési kísérlete az eszköztár felett magyarázatot ad; a szárazságtűrő társításnál a tényleges, takarást is figyelembe vevő öntözési időközt írja ki.
- A megfigyelés ugyanazzal az azonosítóval csak egyszer fedezhető fel, mentésbetöltés és másik ágyás esetén is. Új megfigyelések feltételei: virágzás, szárazság és helyreállás, beporzók, terméskötés, látható borsóhüvelyek, újraszedés, támrendszer és talajtakarás. Ismétlés nem ad pontot vagy új naplóbejegyzést.
- Jóváhagyott próba: a borágó, körömvirág, bársonyvirág és kamilla egyszeri növény. Szüret vagy maggyűjtés után felszabadul a helyük, újra kell vetni őket. A már készletben tárolt magokat és meglévő ültetéseket nem vesszük el.
- A Tervrajzok elnevezés egyelőre megmarad. Minden jelenlegi és későbbi tervrajzkártya közös receptstílust használjon.

### Takarás, megfigyelések és kertészeti részletek (2026-11-13)
- A Száraz fűszerszegély kézi öntözésének tájékoztatója mindkét szabályt kiírja: alapból 2 naponta, mulccsal vagy kavicstakarással 3 naponta öntözendő, függetlenül az aktuális takarástól.
- A mulcs 6, a kavicstakarás 5 játékbeli napig tart. A határnap reggelén teljesen eltűnik, nincs fokozatos grafikai ritkulás. A takarás megszűnésekor visszaáll az alap öntözési időköz; újra alkalmazható az eredeti költséggel. A régebbi mentésben dátum nélküli takarás élettartamát a következő napváltástól vezetjük, nem vesszük el azonnal.
- Két egyszeri tanító felismerés: a száraz fűszerek alap vízigénye, majd a mulcs egy nappal hosszabb vízmegőrzése. Ezek megvizsgáláskor olvashatók. A mulcs és a kavics eltűnését Sam szintén csak az ágyás megvizsgálásakor észleli, egy-egy alkalommal. A felismerés mentett, betöltés után sem ismétlődik.
- A sok megfigyelés ne váljon értesítésáradattá: nincs új felugró ablak vagy megállított játék. Minden jelenlegi és jövőbeli kertészeti megfigyelés egységesen csak az ágyás megvizsgálásakor jelenhet meg; az odasétálás önmagában nem indíthat megfigyelést vagy hozzá tartozó jártasságpontot. A támrendszer szükségességét az ágyás állapota és építési gombja mutatja.
- Bogyós támrendszer: 6 fa/fajta/ágyás; paradicsomkaró 2 fa/növény. A karózáshoz Sam 1,3 másodperces, leguggoló és rögzítő munkamozdulatot végez.
- Az Ösvény alapértelmezett burkolata Faösvény. A kártyán az alapanyag ikonja is látható; a tó bővítésének áránál külön gold- és kőikon szerepel.
- Közeli gép és tárolóláda esetén az E a közelebbi tárgyat nyitja meg, egyező távolságnál a gépet. A láda nem kaphat feltétlen elsőbbséget egy közvetlenül megközelített Komposztálóval szemben.
- A bazsalikom szélesebb, sima levelű alacsony bokor; a menta karcsúbb, fogazott páros levelekkel; a citromfű világosabb, széles levelű szétterülő növény. A leszedett ikonok is ugyanezeket a különbségeket követik. Paprika: hosszúkás, piros kápiajelleg; alma: piros, kétvállú forma; burgonya: szabálytalan, szemekkel jelölt gumó. A közös terményikon az eladóhelyen is érvényes.

### Bogyósok gyűjtése és támaszigénye
- A túlérett bogyó hullott gyümölcs, komposztálási alapanyag, nem ehető termés. A saját ágyása elérhető széléről is gyűjthető: a távoli növényhely miatti kisebb tárgyelérés nem akadályozhatja az ágyáskezelőből vagy Gyűjtéssel végzett felvételt. Egy kupac egyszer vehető fel; a növény megmarad, a már felvett kupac túlérett állapotjelzése megszűnik.
- Málna és szeder külön-külön, fajtánkénti támrendszert igényel az ágyáson belül. A paradicsom karót igényel. Az újraszedési ciklusban is a beérés előtt állnak meg támasz hiányában; a rövidebb két nap nem kerülheti meg ezt. A már megtermelt gyümölcsöt a javítás nem veszi el.
- Minden jelenlegi és későbbi támaszépítés a közös, guggoló `support` animációt használja.
- A körte ikonja és a fán látható termése is keskeny felső, telt alsó formát kapjon. A közös ikon a Készletben és az eladóhelyen is érvényes.
- A talaj repedezésjelzése is a közös `bedWaterSatisfied()` szabályát követi: ha az ágyásnak a szárazságtűrés vagy takarás miatt még megfelelő a vízellátása, nem mutathat kiszáradásra utaló repedéseket. Az öntözőrendszer ugyanennél a szükségleti határnál kapcsol be.
- A bogyósoknál külön „Málna támrendszere” és „Szeder támrendszere” gomb szerepel, mindkettő 6 fa/fajta/ágyás. Csak az elültetett fajtákhoz kínálunk építést, akkor is, ha másik növény vagy semmi sincs kiválasztva. A készültség és a rajz fajtánként külön mentődik; a tényleges málna- és szederhelyekhez igazodó oszlopok, huzalok és kötözések jelzik. A paradicsomkaró továbbra is növényenként készül.
- Jóváhagyott mentésátállás: a korábban 6 fáért készült közös támrendszert kizárólag a szeder támaszaként őrizzük meg. A málna támrendszerét külön, további 6 fáért építheti meg a játékos. Növényt, magot, termést vagy megszerzett jártasságot nem veszünk el. Az átállás újratöltéskor nem ismételhet költséget vagy jutalmat.

### Sam és a kézben tartott eszközök – jóváhagyott megjelenés (2026-11-14)

A jóváhagyott Samnek a barackszínű felsős előnézeten kiválasztott arca és barna, középmagasan induló fonata marad. Kalapot nem visel. A felső törtfehér, karcsúsított, nyitott gallérú blúz, finom gombsorral és könyökig felhajtott ujjal. A kék farmer magas derekú, kantár nélküli; a testalkat keskeny vállú és derekú, karcsúbb csípővel és karokkal. A barna csizma bokáig ér, külön talppal, varrással és finom árnyékolással. A váll–kar átmenet a blúz szabását követi. Az alvó Sam ugyanazt a külsőt használja; a többi szereplő külön átdolgozása nem része ennek a változásnak.

A kapa, öntözőkanna, bontóvas, túrabot és kosár arányosabb, részletesebb kézi rajzot kap. A méretezés és forgatás az eszköz tényleges fogási pontja körül történik: a nyél vagy fogantyú a tenyérben marad állás és munka közben is. A kapa feje lefelé dolgozik, a túrabot megerősítése tompa, nem pengeszerű; a kanna természetes, a tartályhoz két ponton rögzített íves fület kap. Öntözéskor a kiöntő a cél felé fordul. A kétkezes mozdulatoknál a másik kéz is a nyélhez igazodik. Az eredeti ütközés, munkavégzési idő, egyszeri találati/végrehajtási pont és a guggoló támaszépítés megmarad.

Gyűjtéskor a kosár kötelező: gaz, erdei gyógynövény, áfonya, hullott gyümölcs, ágyásbeli termény/mag és gyümölcsfák termése is a `harvest` munkamozdulatot használja. Az üres kéz nem a gyűjtés alapértelmezett rajza. A Gyűjtés eszköz kiválasztásakor a kosár már kézben látszik; a vetés, talajtakarás, evés és más tényleges kézi munka továbbra is külön mozdulat.

- Sam teljes megjelenése 20%-kal nagyobb a laptopos olvashatóságért; az eszközök vele együtt méreteződnek. A gondolatok és jelzések a nagyobb fej fölött maradnak. Ellenőrzés: 1366×768 nézet, `docs/concepts/sam-larger-laptop.png`; 569 teszt és build sikeres.

### Fiatalos falusi karakterek és közös avatárok – elfogadott megjelenés

Sam és a többi szereplő a korábbi 20%-os nagyításon felül további 5%-kal nagyobb (1,26-os rajzméret). Mindenki fiatal felnőtt. A ruhák, cipők saját varrásokat, hajtásokat, zsebeket, talpat és fűzőket kapnak.

- Annie világos bőrű, világosszőke, kiengedett hajú; a haj külső ívein lágy fény látszik. A fény közvetlenül a hátsó hajgrafikába kerül, a fej és a ruha mögé. Nincs barna arckontúr, napégette bőrszín vagy a blúzra lógó árnyék. Szemöldöke Noah-éval azonos színű (0xb79453), a szemkihúzás a szemhéjhoz kapcsolódik. Blúza a magas derekú nadrágba van tűrve, bakancsa takarja a bokáját. Kalapja a hajára ül.
- Leo barna hajú, rendezett barna szakállal, zöld kertészköténnyel.
- Simon fiatal, sötétbarna hajú és szakállas, nem őszül. Nincs szürke borostafátyol vagy anyajegyszerű pötty; állvonala szögletesebb. Fakókék inget és barna munkakötényt visel, ceruzával és mérőléccel.
- Mara vállig érő, kiengedett, tépett végű barna hajú, nem fonott vagy kontyos. Munkamellénye és kesztyűje megmarad; a rajz sétál, rakodik és metsz. Az autóban ülő alakjának sincs fonata.
- Noah szőke, kékszemű, fiatal, borotvált arcú.

Az avatárok a teljes alakokkal azonos közös rajzból, 256×256-os fej–váll kivágással készülnek. Az Ismerősök fülön csak a már megismert szereplők jelennek meg, egymás mellett, kis képernyőn több sorban. Rámutatás, billentyűzetfókusz vagy érintés választ karaktert: a portré felemelkedik/nagyobb lesz, arany gyűrűt és fényudvart kap, neve arany és félkövér, alatta a korábbi leírás jelenik meg. A csökkentett mozgás beállítást tiszteletben tartja.

A letöltött JSON-mentés fájlneve a saját farm nevét és a napot használja (például Gabi farmja → gabi-farmja-62.json), ékezet és fájlrendszerben nem használható jel nélkül. A fájl tartalmában megmarad az eredeti farmnév. Az eredeti hibás mentés helyreállítási exportjának neve változatlan.

### Ágyások és jelölők megengedőbb elhelyezése
A gyümölcsfa törzse körül ágyásnál 8 egységnyi védőtávolság van a korábbi 20 helyett; a két ágyás közti kötelező rés 10 a korábbi 20 helyett. A jelölő az ágyás szélétől legfeljebb 60 egységre rakható a korábbi 44 helyett, másik ágyásnál és az új ágyás útjában álló jelölőnél a teljes, széles-lapos rajz határait vizsgáljuk. A partvonal mellett megszűnik a tényleges tavon túl tiltó régi ellipszis; a valódi víz és part védelme megmarad, a bővített tóval együtt. Az épületekhez és Samhez tartozó kis ráhagyás csökkent, az ösvények és valódi tárgyak továbbra is védettek. Az ágyásjelölő kézben tartásának és lerakásának meglévő menetén nem változtatunk.
Ellenőrzés: Gabi farmjának elkülönített másolata, a próbahelyen levő gaz eltávolítása után a fa alatt közeli második ágyás elhelyezhető. A jelölő új helye is elfogadott. Öt új regressziós teszt, összesen 574 sikeres teszt; build sikeres.

## Állattartás: első, tyúkos rendszer

Elfogadott és a rendes játékba kért rendszer: [Tyúktartás](allattartas.md). Az új bolt a Kertitó Szaküzlet és a Műhelybolt közé kerül, ösvénnyel a tértől. Ólanként legfeljebb négy tyúk tartható, saját formára rajzolható és bővíthető kifutóban. Vásárlás előtt minden kötelező berendezést le kell helyezni; a Készletben lévő nem számít. Mara a másnapi fuvarral, ölben viszi be az állatokat. A 2026-11-24-én frissített ritmus: napi egy adag eleség/tyúk, napi vízfeltöltés, kétnaponta óltakarítás, a második napra látható szennyeződés. Két gondozott naponként egy tojás/tyúk, 12 gold/db eladási árral. Elmaradáskor nincs állatpusztulás. Az árlista és a teljes lehelyezési, gondozási, kiszállítási szabály a hivatkozott dokumentumban található.

Az állatosbolt elfogadott neve **Gazdaudvar**, boltosának neve **Ruby**. A bolt felirata, menüje, helycímkéje és térképi neve ezt kövesse.

Újratöltéskor a mentés ellenőrzéséig semleges betöltőképernyő takarja a játék kezdeti állapotát. A Sam laboros múltjáról szóló bevezető csak új farm létrehozásakor vagy a Történet tudatos megnyitásakor jelenjen meg, mentett játék betöltése előtt ne villanjon fel.

A Kertitó Szaküzlethez megszűnik a térről induló külön bekötés: a Gazdaudvar felől érkező közös ösvényből egyenes északi ág vezet az ajtóhoz. A bolti ösvényhálózat szélessége egységes; az út mellett elhelyezett hordót, kosarat és cserepeket az út változásakor maguktól is hozzá kell igazítani. A Gazdaudvar épületét ezért nem mozgatjuk lejjebb.

### Állatgondozó és ideiglenes gondozási kellékek — 2026-11-24

- Az Állatgondozó az Ágyáskezelő közös jobb oldali paneljét és arculatát követi. Az ól neve, a tyúkok választható kis képei, az eleség, ivóvíz, tisztaság és begyűjthető tojások állapota együtt látható.
- A kifutóba lépéskor automatikusan, illetve kívülről az Állatgondozó megnyitásakor a normál eszközök helyén ideiglenesen négy gondozási kellék jelenik meg: etetés (a Készletben lévő adagokkal), friss víz, takarítás, tojásgyűjtés. Kiválasztásuk kattintással vagy az 1–4 gombbal történik. A nem végrehajtható feladat inaktív; az állapotból látszik, hogy tele az etető, nincs takarmány, tiszta az ól vagy nincs tojás.
- Kellékválasztás után a hozzá tartozó berendezésre kattintva Sam járható útvonalon odasétál, majd a megfelelő kézmozdulattal végrehajtja a műveletet. Etetéskor és itatáskor a tartalom feltöltődése látható, takarításkor seprűt, tojásgyűjtéskor kosarat használ. A kapun keresztül is megközelíthető; nem haladhat át akadályokon. Kézi mozgás, másik kellék választása vagy a panel bezárása megszakítja az odasétálást, erőforrás-felhasználás nélkül. Sikertelen mentéskor nincs levonás.
- A kifutóból kilépéskor visszaáll a normál eszközsáv és a belépés előtt kiválasztott eszköz. Bent a panel bezárása után is megmaradnak a gondozási kellékek, és panel nélkül is használhatók. Belépéskor nem választunk automatikusan műveletet, a panel csak kattintásra vagy E-re nyílik meg. Másik kifutóba lépve a gondozósáv az ottani ólhoz vált, új műveletválasztás nélkül. Kívülről megnyitott panel bezárásakor a normál eszközsáv áll vissza. A gondozás után a megnyitott panel nyitva marad, friss állapottal. A kifutó bővítése és kapujának díjmentes áthelyezése külön lenyitható részben található.
- A tyúk képe az egyedi adatlapját nyitja: név, személyiség, átnevezés, élő tevékenység (sétál, eszik, iszik, porfürdőzik, pihen, kapirgál). A tevékenység a tényleges animációból származik; odasétálás közben nem írhatja azt, hogy már eszik.
- Mobilon a kamera a panel feletti szabad játékteret használja, a kellékek érintéssel is választhatók. A gondozási szabályok, árak és mentésformátum nem változnak.

### Magkatalógus: szabad helyek emlékeztetője — 2026-11-24

A Magkatalógus „Üres helyek az ágyásokban” összefoglalója az egyes beültetett társítások ténylegesen felszabadult helyeit mutatja: társításnév, az ott korábban álló növények és darabszámuk. Csak a felszabadult helyek korábbi növényei kattinthatók, közvetlenül az „A felszabadult helyeken” sorban; nincs külön gombsor a társítás többi növényével vagy ágyássorszám. A mennyiséges növénygomb a katalógus megfelelő rendelési mezőjét nyitja meg és fókuszálja, a gombon szereplő darabszámot beírja, az összárat frissíti. A rendelést külön kell leadni. Az összefoglaló az eredeti Magkatalógus jobb oldalán, alapból nyitott, nyílgombbal elrejthető kiegészítés; elrejtve az eredeti katalógus marad. Keskeny mobilképernyőn a kiegészítés a katalógus fölé rendeződik. Ez emlékeztető, nem rendelési kötelezettség vagy arányellenőrzés: a hely bármely megengedett társításbeli növénnyel visszaültethető. A visszaültetett hely automatikusan kikerül az összefoglalóból. Újra termő tövek nem számítanak üres helynek. A már mentett, eltávolított növények adatait használjuk; nincs külön szüreti előzmény vagy új mentésmező.

### Gondozási jelzések és megállási hely — 2026-11-24

A gondozási művelet célpontján nincs ovális jelzés. Ha az etetőben pontosan 0 adag van, fölötte natív szöveges felkiáltójel látható; feltöltéskor, illetve az etető felszedésekor eltűnik. Sam a berendezés mellett keres járható megállási helyet, másik oldalról vagy szükség esetén kellő elülső távolsággal, hogy teste ne takarja a feltöltést/gondozást. A Készletből indított etetőfeltöltés is ezt a közös megközelítést használja. A tyúkok és Mara útvonalpontjai ettől nem változnak.

A katalógus oldalsávja külön ágyáskártyákkal jelenik meg. Csak a társítás neve, az „A felszabadult helyeken” sor és a mennyiséges növénygombok szerepelnek a jobb oldali kártyákon. A készlet-, rendelési és postai mennyiségek, valamint a magállapot-mondatok nem ismétlődnek itt; a mennyiségek a bal oldali rendelési sorokban láthatók. A fizikai üres hely csak újraültetéskor szűnik meg. A kártyán nincs külön üreshely-darabszám vagy „még nincs mag” mondat. A növénygomb tartalmazza a darabszámot is (például „2 körömvirág”). Az összeg és a rendelési visszajelzés külön bal oldali felső sávban marad. Az oldalsáv külső keretének teteje az első társítás keretének tetejével egy magasságban áll, rendelés előtt és után is. A becsukó nyíl balra, a kinyitó jobbra mutat.

2026-11-24: a paprika a paradicsomhoz hasonlóan növényenként külön karót igényel, 2 fáért. Az Ágyáskezelőben Paprikakaró néven jelenik meg, Sam a közös guggolós `support` animációval készíti el. A rajzon a karó csak a tényleges elkészítés után látszik. A támaszhiány az első fejlődést és az újratermést is korlátozza; az elkészült karó szüret után megmarad. A régi paprikatövek sem kapnak automatikusan ingyen karót; a meglévő termés nem vész el.

### Gazszedéskor található magok — 2026-11-24

Gazszedéskor kizárólag a már játékban lévő társítások olyan növényeinek ültetőanyaga található, amelyek töve szüretkor eltűnik. A teljes jelenlegi lista: saláta, sárgarépa, retek, körömvirág, borágó, burgonya, kamilla, hagyma, bársonyvirág. A lista a közös társítás- és növénynyilvántartásból származik, csak a játékos aktuális kertészkedési szintjén már feloldott társítások ilyen fajai vehetnek részt benne. Újraszedhető növények és társításban nem használt fajok (például áfonya, mézbogyó) nem kerülhetnek ebbe a találati körbe. Ez a gazszedésre felülírja a korábbi, jövőbeli növények magjainak találását is megengedő szabályt. A találás esélye továbbra is 25%, jutalma 1–3 darab; a készlet és a már rendelt/postán váró mennyiség együtt sem lépheti túl a korlátot. Az újabb virágmagok a jelenlegi kerti készletbe kerülnek, a gaz eltávolításával közös mentésben. A még nem feloldott, de már játékban lévő fajok korábban megszerzett magjai megmaradnak. A játékban egyáltalán nem használható magokra az alábbi egyszeri visszaváltás vonatkozik.

### Nem használható magok egyszeri visszaváltása — 2026-11-24

Az első belépéskor a mentés jelenlegi társításaiban egyáltalán nem használható magokat a játék automatikusan visszaváltja a vásárlási árukon. A jelenlegi érintett fajok: áfonya (45 gold), mézbogyó (25 gold), uborka (15 gold). A Készlet, az összes tárolóláda, a még félretett magjutalmak és kertátállási visszatérítések mellett a postai és függő rendelések is visszaváltódnak, hogy később se érkezzen használhatatlan mag. Termények, élő növények, valamint a későbbi jártassági szinten feloldható fajok magjai megmaradnak. Az eltávolítás, a gold és a tételes értesítési bizonylat egyetlen mentésben történik. Csak sikeres mentés után nyílik a tájékoztató; felsorolja a fajokat, darabszámokat, fajonkénti és teljes goldjóváírást. Újratöltéskor a még el nem olvasott értesítés visszatérhet, de a jóváírás nem ismétlődhet. Tovább után az értesítés elolvasott állapota mentődik. Érintett mag nélküli farmon nincs felugró ablak.

### 6. kertészkedési szint: Tekergő uborkás — 2026-11-30

- Új társítás: **Tekergő uborkás**, uborka, kapor és metélőhagyma. Ajánlott elosztás 3–3–3; a kilenc hely a társítás három növénye között továbbra is szabadon felosztható.
- Az 5. szintről 30 új munkaponttal nyílik meg (összesen 220 pont). A korábbi, 5. szintű tartalmi plafonig megszerzett szint megmarad, az új szinthez korábbi fölös munka nem számítható be. Az 5. szint tetején álló mentés **0/30** pontról indul; a hatodik szinten a pontgyűjtés ismét leáll. A közös `garden-progression.ts` migrációját és pontkorlátját használjuk.
- Uborka: első termés 4 gondozott nap, aztán a tő megmarad, 2 gondozott naponként újraszedhető. Tövenként külön, 2 fából készíthető **Uborkafuttató**, Sam közös guggolós `support` mozdulatával. A támasz hiánya az első fejlődést és az újratermést is korlátozza; a futtató szüret után megmarad.
- Kapor: 2 gondozott nap után egyszer szüretelhető, azután újravetendő. Szüret helyett a meglévő módon magot is érlelhetünk.
- Metélőhagyma: elsőre 3 gondozott nap, vágás után 2 gondozott nap alatt visszanő. A töve megmarad.
- Jóváhagyott magár / eladási ár goldban: uborka **15 / 28**, kapor **5 / 12**, metélőhagyma **5 / 14**. Az uborka ehető, 1 szívet tölt vissza. Mindhárom termény a közös eladóláda-, készlet-, rendelési, posta- és mentési útvonalat használja.
- Felismerhető saját növényrajzok: kapaszkodó indák és látható bordázott uborkák; finom, szeldelt kaporlevél és sárgás ernyővirágzat; csöves, világos metszésű metélőhagymalevelek és lilás virágok. A termény- és vetőmagikonok is a saját faj rajzát használják.
- Gazszedésnél a kapormag csak a 6. szint feloldása után kerülhet a találati listába. Az újraszedhető uborka és metélőhagyma magja nem található gazszedéssel. Az uborka mostantól játékban használható faj, ezért a korábban megőrzött uborkamagok nem esnek a használhatatlan magok egyszeri visszaváltása alá; a régebben már kifizetett jóváírás nem változik.


### Farmbővítés – elfogadott megvalósítás (2026-11-30)

- A Tervrajzok között a Farmbővítés kártyán észak, kelet és nyugat külön-külön vásárolható meg, irányonként egyszer.
- Egy irány ára **4000 gold**, nincs alapanyagköltség. Ez a jelenlegi legdrágább egyszeri vásárlás.
- Az új sáv **480 játékegység**, azaz három normál ágyás szélessége. A déli kijárat és a meglévő farm összes tárgya a helyén marad. Több irány megvásárlásával a telek közös külső határa nő, a csatlakozó sarokrészek is használhatók.
- A bővítés közepét szabadon hagyjuk. A fertőzött rönk egy kis ligetben, a keleti rész jobb alsó, a nyugati rész bal alsó, az északi rész bal felső sarkában áll. Körülötte a faluban használt három fafajta közös rajza jelenik meg, apró aljnövényzettel. A rönk az Öregfák ligetének meglévő fertőzöttfészek-rajzát használja; megvizsgálható. A későbbi történeti szerepe még nincs megvalósítva.
- Nincsenek elszórt vörösfenyők, fa- és kőrakások a bővítéseken. A gaz a közös gyűjtéssel szedhető. A régi anyagkupacok azonosítói megmaradnak a mentésellenőrzéshez, de nem jelennek meg; az értük korábban kapott nyersanyag megmarad. A kis liget fáinak csak a törzse akadály, a lomb alatt haladhat kerítés.
- A megvett földön az ágyás, jelölő, ösvény, gyümölcsfa, gép, tároló és állattartás ugyanazokkal az építési szabályokkal működik. A mozgás, kamera, lehelyezési ellenőrzés, mentésellenőrzés és térkép ugyanabból a mentéshez tartozó telekhatárból dolgozik. Másik farm bővítése nem változtathatja meg egy mentés érvényességét.
- Régi mentés bővítési mező nélkül az eredeti telekkel indul; vásárlás és fizetés egy mentési művelet, sikertelen mentéskor nincs levonás.


### Ágyásjelölő helyreállítása (2026-11-30)

- Minden véglegesített ágyáshoz egy saját jelölő tartozik, társítástól függetlenül. A lerakás szükségességét az ágyás tényleges jelölője alapján ellenőrizzük, nem csak a Készletben nyilvántartott jelölőazonosító alapján.
- Régi vagy eltérő állapotú mentésben a jelölő nélküli ágyás saját jelölője újra lehelyezhetővé válik. A növényeket, növekedést, takarást, öntözőt, jártasságot és készleteket meg kell őrizni; nem kell az ágyást újra elkészíteni vagy beültetni.
- A jelölőlerakás visszatöltés és külső állapotfrissítés után is folytatódik, mindig a megfelelő ágyással. A már lerakott jelölőt nem duplázzuk. Több hiányzó jelölő esetén a meglévő sorrend megmarad.
- A rendes játék ágyásgondozási műveletei jelölő nélkül nem kerülhetik meg a lehelyezési lépést.


### Farmbővítés – sarokliget és új cél (2026-11-30, későbbi pontosítás)

- A Tervrajzok Farmbővítés kártyájának teljes leírása: „Irányonként három ágyásszélességnyi új terület.” A kártya nem árulhatja el a ligetet vagy a fertőzött fészket.
- Új cél: **Bővítsd a farmodat** Alatta külön leírás: „A farmbővítést a tervrajzok között találod.” Csak a jelenlegi utolsó cél, a kísérlet eredményének mikroszkópos megvizsgálása (`noah.complete`) után válik láthatóvá, a Célok között és az aktív céljelzőn.
- Egy tetszőleges irány megvásárlása teljesíti. A korábban megvett bővítés is számít; nem kérünk új vásárlást. A vásárlás korábbi elérhetőségét nem szűkítjük történeti feltétellel.
- A cél alatt a külön jóváhagyott leírás a tervrajzokhoz irányít. A fészket nem árulja el; annak további történetét a felhasználó később dolgozza ki.
- Az átrendezés nem érvénytelenítheti a korábbi mentést pusztán azért, mert Sam vagy egy mentett tárgy egy új dekoráció helyén van. A betöltött átfedésből Sam kifelé el tud sétálni.


### Bővített telek kamerája betöltéskor (2026-11-30)

A kamera gyorsítótárának a megvett bővítési irányokat is követnie kell, nem csak a „farm / falu / szoba” régiót. Az eredeti telekre beállított kamera a keleti bővítésen mentett Samet különben képen kívül hagyta, miközben a függőleges kameramozgás tovább működött. Betöltés és állapotváltás után változatlan farmrégiónál is új határokat állítunk be. Sam mentett helyét, a farmot és az erőforrásokat a javítás nem módosítja.

Ha egy korábban mentett pont az új liget egyik tárgyára esik, mindkét tengelyen kifelé lehessen sétálni belőle; az akadályba kívülről továbbra sem lehet belépni.


### Farmkamera tényleges állapotának helyreállítása (2026-11-30)

Az előző, vásárlási jelzőt figyelő kamerajavítás helyett a Phaser tényleges kamerahatárát, határolásának állapotát és követési célpontját ellenőrizzük. A helyesnek tűnő „farm” régió vagy bővítési jelző önmagában nem bizonyítja, hogy a kamera követi Samet. Betöltéskor és Folytatáskor kifejezetten beállítjuk a kamerát; szabad játék közben a régi határra visszaállt vagy követését elvesztett kamera automatikusan helyreáll. A szándékos reggeli és átmeneti jeleneteket ez nem szakíthatja meg.

Ellenőrzéskor valós mentésbetöltés után, normál ütemben futó játékban kell végigsétálni az eredeti telekről a megvett rész külső határáig. A képkockánkénti kamerakövetést és Sam láthatóságát is vizsgáljuk, nem csak egy állóképet vagy kézzel meghívott kamerabeállítást.


### Út, fertőzött rönkök és Tekergő uborkás – pontosítás (2026-11-30)

- A déli út, a mellette lévő füves talaj és a falu három fafajtájából álló erdősáv a keleti bővítésen túlig folytatódik. A statikus terep- és lombtextúra kivágása ugyanazt a közös jobb szélt követi, mint az út és Mara ki-/visszaútja. Nem maradhat levágott út vagy kitöltetlen téglalap a bővített farm alatt. A nyomvonal és az útszélesség megmarad, a térkép a közös útadatból frissül.
- Az északi, nyugati és keleti rönk egyaránt a régi erdei fertőzött fészek két nyílásából induló csöpögést és talajra érkező cseppgyűrűt használja. A statikus rönkrajz és az animáció közös helyből származik; a farmhatás a rönk saját mélységén látható, és nem függ attól, hogy Sam az erdőben áll-e. Képen kívüli rönknél nem rajzolunk cseppeket.
- A Tekergő uborkás uborkáinak levelei, virágai és termései ugyanazon hajtáspontokhoz kapcsolódnak. Az uborkák a középső és felső hajtásokról lógnak, teljes hosszukkal a talaj fölött. Felül is vannak levelek, kacsok és sárga virágok; a kapor finomabb leveleket és ernyős virágzatot, a metélőhagyma részletesebb lilás virágfejeket kap. A növekedési, újraszedési és támrendszer-szabályok változatlanok.
- Séta és futás közben a szereplők takarási sorrendjéhez csak az élő helyadatokat olvassuk, nem készítünk teljes mentésmásolatot. A HUD változatlan szövegét nem cseréljük ki minden képkockán.


### Telekhatár és célmegjelenítés — 2026-11-30

- Az eredeti és bővített farm nyugati, északi és keleti határát sűrű, teljes lombkoronájú erdő jelöli; nincs külön levágott lombú határfasor. A lomb és árnyék gyorsítótára kellő ráhagyást kap, a fák nem vesznek el az építhető területből. A külső talaj alapszíne és fűmintája a farméval egyezik; nincs eltérő színű külső téglalap.
- A Célok listájának minden bejegyzése csak címet és teljesítési jelzést mutat. A játék közbeni aktuális céljelző leírása megmarad: „Bővítsd a farmodat” alatt „A farmbővítést a tervrajzok között találod.”

- Mindhárom irány külön megvehető, irányonként 4000 goldért; az első vásárlás nem zárja le a másik kettőt. A cél már az első bővítés után teljesített. A mentett vásárlási sorrend első területe kapja az egyetlen fertőzött fészket (rajz, csöpögés, takarás, interakció, térkép és ütközés együtt); a további területeken nincs újabb fészek. Régi mentésben is a már megőrzött vásárlási sorrend érvényes.


### Látható erdős telekhatár — 2026-11-30

- Északon, keleten és nyugaton a normál kamera 150 játékegységgel túllát a használható telekhatáron, így valóban látszik a sűrű erdős sáv. Ez az eredeti farmon, egy és több megvett bővítésnél, illetve a kisebb gondozási kameranézetben is érvényes.
- Mindhárom oldalon a déli határkerítéshez illő faoszlopos, kétléces kerítés zárja a telket. A kerítés a telekhatáron kívül áll; a mozgási és lehelyezési határ nem változik. Bővítéskor a külső kerítés követi az új telekszélt, a korábbi helyen nem marad belső kerítés.
- Vizuális ellenőrzéshez a tényleges játékbeli kamerakövetést kell használni, kézi kameraközépre állítás és határfeloldás nélkül.

- Erdőszéli takarás: a déli erdő fái a talajtól külön gyorsítótárazott lombos rétegre kerülnek, az oldalsó határsáv elé, így a sarkoknál nem rajzolódik hátsó törzs az előrébb álló lomb fölé. Az északi fák töve a kerítés mögött, a használható telken kívül marad; a kerítés talajvonala előtt nincs kilógó erdei fatörzs. A famagasság változatlan, a felső gyorsítótár ehhez elegendő ráhagyást kap.


### Kecskék és juhok — elfogadott bővítés, 2026-11-30

- Gazdaudvar: Tyúkok / Kecskék / Juhok fajválasztó, a közös bolti arculattal. A közös tárgyak mindkét nagyállatos kínálatban ugyanazt a készletet és árat használják. A leírás kifejezetten közli: közös karámnál nem kell fajonként külön megvenni őket.
- Kecskék és juhok közös, négy férőhelyes istállóban és karámban tarthatók, szabad összetételben; külön istállók is építhetők. Minden lakó és úton lévő rendelés beleszámít a közös kapacitásba. Tyúkólba nem rendelhető kecske/juh, istállóba nem rendelhető tyúk.
- Közös alap: istálló, karám, szénarács, nagy itató és árnyékoló. Kecskékhez mászóemelvény rámpával és kefe; juhokhoz dörgölőző oszlop és nyíróhely szükséges. Csak ténylegesen lehelyezett berendezés számít a rendeléskor; a Készletben lévő nem.
- Elfogadott árak: istálló 700, kifutó 180, szénarács 80, nagy itató 65, árnyékoló 90, mászóemelvény 120, kefe 45, dörgölőző oszlop 45, nyíróhely 100, kecske 240, juh 220 gold. Tíz adag széna 30 gold. Tej eladási ára 24, gyapjúé 45 gold.
- Kecskeszínek: karamellbarna/krémszínű arc, illetve törtfehér/barna foltos. Juhszínek: vajszínű és csokoládébarna bunda. A változatok azonos áron és tulajdonságokkal választhatók. A vonások legyenek kedvesek, arányos, élénk szemekkel és felismerhető fülekkel; a kecskéknek kis szarv és szakáll.
- Napi egy adag takarmány állatonként, amelyet a valódi legelés kiválthat. A karám füve evéskor rövidül; ez mentett állapot. A pihentetett foltok naponta visszanőnek. A nyomvonalak és a berendezések helyei szabadon maradnak. Ha nincs elegendő fű, széna szükséges. Naponta friss víz és kétnaponként takarítás kell.
- Két gondozott naponta fejés, négy gondozott naponta nyírás. A gyapjú a gondozott napokkal fokozatosan visszanő, nyírás után rövid. Gondozáshiánykor a termelés szünetel, az állat nem pusztul el. Nincs szaporítási/ellési követelmény.
- A nagyobb állatok esznek, isznak, legelnek, dörgölőznek, árnyékban pihennek és estére visszatérnek az istállóhoz. A kecskék a mászóemelvényt is használják. A megkezdett út és a berendezés használata befejeződik a következő nappali tevékenység előtt; az éjszaka hazatérésre vált.
- Az ideiglenes gondozási eszközsáv karámba lépéskor megjelenik, kilépéskor eltűnik. A közös ablak fajnak megfelelő műveleteket mutat. Fejésnél/nyírásnál Sam és az állat is szabad megközelítéshez sétál, az animációt nem takarja el Sam teste. A tej/gyapjú csak sikeres művelettel kerül a Készletbe; teli készlet esetén nem vész el.
- Mara másnap hozza az állatokat, a nagyobb állatok gyalog követik a karámhoz, a megszokott járható útvonalon. A széna ugyanúgy külön zsákban rendelhető Marától, mint a tyúkeledel. A felvett adagok a Készletben összeadódnak. A szénarács Készletből történő feltöltése csak közvetlen közelből ajánlható fel.
- Az új épületet és berendezéseket a közös Bontóvas-útvonal kezeli, a lakott/megrendelt otthonok védelmével. A berendezések lakott kifutóban is visszavehetők; az etető maradék elesége veszteség nélkül a Készletbe kerül. A régi, csak tyúkokat tartalmazó mentések változatlanul betölthetők.

### Gyümölcsfák mérete — 2026-11-30

- A gyümölcsfák rajza 1,25-szörös: a kifejlett állapot körülbelül a külső erdei fák magasságát éri el. A törzs, lomb, árnyék, virág, termés és érettségjelző együtt méreteződik. A növekedési idő és a kis talajszinti mozgási/kerítésütközés változatlan.


### A Terményátadó bővítése — 2026-11-30

- A kezdeti 3×3 rekesz külön felső sorral és külön bal oszloppal bővíthető. Mindkét fejlesztés ára 260 gold és 14 fa. Egy fejlesztéssel 12, mindkettővel 16 férőhely lesz, beleértve a bal felső sarokrekeszt. A sorrend szabad; az áruk ugyanabban a fizikai rekeszben maradnak.
- Mara a legalább hat megrakott rekeszt elszállító első fuvar utáni reggelen ajánlja fel. A funkció bevezetésekor már előrehaladott farmoknak (ismert Mara, legalább második megjutalmazott kertészeti szint vagy lezárt Noah-fejezet) a következő reggel ajánlja fel. Az egyszeri bevezetési jelző megkülönbözteti az új játékosokat, akiknél valódi hatrekeszes eladás szükséges.
- A beszélgetésből azonnal kérhető a fejlesztés, vagy későbbre hagyható. A felajánlástól Mara közös Vásárlás ablakában mindkét fejlesztés elérhető marad, a már elkészült állapot jelzésével. A reggeli jelenetben Mara az otthonnál megjelenik, saját portréval és beszélgetéssel.
- Az állvány, ponyva, kerítésnyílás, a világban látható rekeszek és a vásárló/átadó felület együtt bővül. Mara a tényleges rekeszoszlophoz sétál; mind a 16 rekesz árut egyszer számolja el és elviszi. A rakományt a teherautó is megjeleníti.
- Az új rész helyén álló ágyás, tároló, berendezés, fatörzs vagy állatotthon esetén a vásárlás konkrét akadályt jelez, nem von le költséget és nem töröl játékosi tárgyat. A gaz továbbra sem akadály. Rakodás közben nem bővíthető az állvány. Sam a frissen bővített állvány alá eső mentett helyzetéből kifelé ki tud lépni.


### Mara ajánlatának finomítása — 2026-11-30

- Mara a közös járható útvonalrendszeren sétál Sam közelébe, és csak odaérkezés után nyitja meg a Terményátadó fejlesztését felajánló beszélgetést. Elmozduló Samet új útvonallal közelíti meg; távolról nem indíthatja a mondatot. A felajánlás látott állapota csak megérkezés után mentődik. Beszélgetés után visszasétál, a távozás nem blokkolja Samet.
- A beszélgetésben vett fejlesztés után ugyanaz a két fejlesztési kártya marad, frissített elkészült állapottal és költségekkel; nem nyílik meg a teljes árukínálat. Ha mindkettő kész, a kilépés Tovább. A rendes Vásárlás ablak megtartja teljes kínálatát és a Vissza gombot.
- A Terményátadó fejlesztéseinek saját ikonja felismerhető állványt, rekeszeket és csíkos ponyvát mutat, a közös bolti ikonstílusban.
- Maránál a tyúkeledel neve „Baromfi takarmány”. A széna leírása: „Nagyobb állatok etetésére. Mara másnap, a fuvarral hozza el, és a postaláda mellé helyezi.” A Gazdaudvarban is egyértelmű az állatfajhoz tartozó takarmány.
- Ruby javított napi mondata: „Az etető körül mindig nagy az egyetértés. A legkényelmesebb pihenőhelyet viszont minden tyúk magának szeretné.”

- Ruby boltjában az istálló kártyájának teljes leírása: „Közös, négy férőhelyes istálló kecskéknek és juhoknak.” A többi mondat kikerül erről a kártyáról.


### Gazdaudvar felszerelésleírások és ikonok — 2026-11-30

- Szénarács: „Közös etető a kecskéknek és juhoknak. Kevésbé fogy, ha legelni is tudnak az állatok.”
- Nagy itató: „Közös itató kecskéknek és juhoknak. Naponta friss vízzel töltsd fel.”
- Árnyékoló: „Fedett pihenőhely. Karámonként vásárolandó.”
- A berendezések ne közös helykitöltő ikont kapjanak: a szénarács szénával töltött rács, a nagy itató alacsony vízzel teli vályú, a mászóemelvény rámpás dobogó, a kefe széles sörtés eszköz, a dörgölőző oszlop kötéllel tekert oszlop, a nyíróhely ollóval jelölt munkapad. Az istálló a tyúkóltól eltérő, szélesebb kapus épületet ábrázol. A közös ikonkészlet a boltban, Készletben és gondozásban is ugyanazt mutassa.

### Gazdaudvar kínálatának csoportosítása — 2026-11-30

A Tyúkok, Kecskék és Juhok fülek megmaradnak. Kecskék és juhok alatt három, egymástól függetlenül lenyitható csoport: Közös felszerelések; Kecskék/Juhok berendezései; Kecskék/Juhok rendelése. A közös tárgyak készlete és ára változatlanul azonos, nem kell fajonként megvenni őket. A széna a közös csoportban szerepel. A csoportok nyitottsága vásárláskor és otthonváltáskor megmarad.

A felszereléskártya az előre kiválasztott otthonhoz képest mutatja: Már lehelyezve; N db a Készletben van; Még szükséges. Másik otthonban lehelyezett tárgy nem számít. Új otthon kialakítása külön választható; ilyenkor csak a Készlet számít.

### Mara reggeli ajánlatának időzítése

A Terményátadó fejlesztését kínáló reggelen Mara már Sam közelében vár, és legfeljebb két rövid lépéssel ér oda. Az utolsó 24 játékegységnyi út a valódi, akadályokat elkerülő útvonal vége. A legfeljebb fél másodperces érkezés és mentés alatt a mozgás nem indulhat el; utána a beszélgetés nyílik meg.

A Terményátadó világban látható ládáinak mérete bővítéskor is változatlan. A vásárlóablakban a negyedik oszlop több vízszintes helyet kap, a hosszú nevek pedig kártyán belül törnek.

Mara a fejlesztési beszélgetés lezárásakor a teljes, akadályokat elkerülő útvonalon visszasétál a farmkapuig. Csak ott tűnik el; Sam a beszélgetés után rögtön mozoghat.

### Mozgás közbeni rajzolási teljesítmény

Nagy, változatlan erdei növényzet nem maradhat minden képkockán újra feldolgozott vektoros Graphics. A déli lezárt erdő egyszer kirajzolt RenderTexture, a figyelmeztető felirata továbbra is a közös HTML-szövegrétegen marad. A változó, újragyűjthető erdei és falusi növényzet a frissítési útvonalát megtartja, de kamerán kívüli teljes rétege nem rajzolódik. A kamerához kötött HTML-feliratok és fények ugyanabban a képkockában közösen mérik meg a vásznat és a szülőelemeket, a postrender kamerakövetés megőrzésével.

### Nagyobb állattartó farmok teljesítménye

A kamera nélküli rajzolás kihagyása nem állíthatja le az állatok napirendjét, mozgását, legelését vagy gondozási eseményeit. Csak a megjelenítés hagyható ki; visszatéréskor az aktuális állapot látszik. A legelő karámonként újrahasznált képe változatlan fűnél nem készül újra. A harapás közbeni fokozatos rövidüléskor frissül, a mentett legelést pedig nem szabad kétszer levonni a megjelenített magasságból. A legelő felszedésekor a gyorsítótárazott képét is el kell távolítani.

### Terményátadó: rendezett rekeszek és visszavonható fejlesztés

A felső sor és a bal oldali oszlop külön visszavonható Mara vásárlási ablakában: a gomb neve **Bővítés visszavonása**, irányonként teljes **260 gold és 14 fa** jár vissza. Ezután ugyanaz a fejlesztés ismét megvásárolható. A másik irány megmarad. Az áruk megőrzendők; ha a kisebb átadóba nem fér vissza minden, előbb ki kell venni belőle. Rakodás közben vagy a visszajáró fához elégtelen készlethelynél a gomb az okot feltüntetve inaktív.

A rekeszek a látható bal felső saroktól, soronként töltődnek; a meglévő halmok betöltéskor és fejlesztéskor is ebbe a sorrendbe kerülnek, mennyiségváltozás nélkül. Ez felülírja a korábbi, fejlesztés után is az eredeti fizikai rekeszhelyet előnyben részesítő pakolást. A világ és az ablak ugyanazt a rekeszállapotot mutatja.

A foglalt bővítési sávba nem készül átadó: az akadály megnevezése megjelenik, gold és fa nem vonódik le, tárgy nem törlődik vagy mozdul el automatikusan. Talajon elfoglalt területet vizsgálunk; a gyümölcsfa lombja és a gaz nem akadály.

### Ágyások és gyümölcsfák áthelyezése — 2026-12-01

A teljes ágyás és az elültetett gyümölcsfa Bontóvassal a Készletbe vehető, majd az **Elhelyezem** gombbal új helyre rakható. Minden példány külön készlethelyet foglal. A növényeket, termést, kort és gondozási állapotot megőrizzük; a Készletben töltött idő alatt növekedésük és a termés öregedése szünetel. Az ágyással együtt mozog a jelölő, az öntöző és minden megépített támasz. A korai történeti vadvirágok és megfigyeléseik sem veszhetnek el. Mégsem, hibás hely vagy újratöltés nem fogyasztja el a felvett példányt; áthelyezésért nem jár új jártasságpont.

A Terményátadó bővítésének akadályszövege a valódi nevet mondja, például körtefa, komposztáló vagy a társítás neve. Utána: **„Bontóvassal áthelyezheted, utána tudsz bővíteni.”** A játékos fáját nem távolítjuk el automatikusan. Visszavonáskor a kerítés azonnal visszaépül. A környező erdei fák megmaradnak; a fuvarút miatt korábban áthelyezett fák nem kerülhetnek vissza az autó útjába.

### Mara napközbeni elérhetősége — 2026-12-01

A Terményátadó **Beszélgetés Marával** gombja napközben mindig elérhető: a reggeli 2:00-s érkezés előtt és a fuvar közben is. A közös Mara-beszélgetésből a Vásárlás megnyitható, a rendelés továbbra is másnap érkezik. A Terményátadónál az elérhetőség nem függ Mara világban látható alakjától. Reggel, a fuvar indulásáig Mara a megszokott falusi beállóban parkoló autója mellett bokrot nyír, és személyesen is megszólítható. Induláskor a bokroktól az autó ajtajához sétál, beszáll, majd kihajt a látható területről. A farmhoz a korábban elfogadott balról jobbra vezető fuvarútvonalon érkezik. A reggeli jelenet újratöltés és napváltás után is megjelenik. Éjszaka a korábbi szabály marad: amíg Mara még látható, elérhető a beszélgetés, miután bement, nem.

### Átadó mögötti takarás és Bontóvas — 2026-12-01

A ponyva külön rajzrétegként a fákkal és szereplőkkel közös, talajhely szerinti mélységrendbe tartozik, minden bővítési méretnél. A mögötte álló fa törzse és Sam takarásba kerül; az előtte álló fa lombja viszont a ponyva előtt marad. Nem a szereplő vagy a tárgy típusa, hanem a törzs/talp talajhelye dönti el a sorrendet. A rakodóoldalon Mara és a rakomány autóhoz viszonyított takarása megmarad.

Bontóvasnál a tárgyfelvétel megelőzi az átadó és más közeli interakciók megnyitását, kattintásra és F-re is. Gyümölcsfa a látható törzsére vagy lombjára kattintva kiválasztható; Samnek továbbra is a törzs közelében kell állnia. A lomb kijelölhetősége nem változtatja meg a talajszinti ütközést vagy az építési szabályokat.

### Mara 2:00-s érkezése — 2026-12-01

A napi **2:00 az átadó melletti beállóba érkezés időpontja**, nem az indulásé. Mara a bokroktól az autóig tartó séta, a beszállás és mindkét útszakasz idejével korábban indul. A reggeli bokornyírás, a természetes indulás és a balról történő érkezés megmarad. Az utazás a játék óráját követi; ritkább képkockafrissítés nem nyújtja meg a fuvarutat. Sam előtt az autó továbbra is lelassít és megáll.

Az átadó csak a tényleges megérkezéskor rögzíti az elszállítandó árut és kezdi a rakodást; indulás után is bepakolható az addig összegyűlt termény. Út közbeni mentés betöltése nem indítja újra az utat, a már elkezdett rakodást pedig a beállóból folytatja, ismételt elszámolás nélkül.

### Széna, állatikonok, kifutóméretezés és berendezések — 2026-12-01

- Mara a szénát kötözött szénabálában hozza, a baromfitakarmány marad zsákban. A szállított, kézben vitt és postaládához letett áru is megkülönböztethető. A nagyobb bálák közé megfelelő távolságot hagyunk. A csomagok mennyisége és a Készletbe gyűjtésük nem változik.
- A kecske és juh ikonja részletesebb arcot, szemeket, füleket, szőrt/gyapjút és lábakat kap. A karamellbarna és foltos kecske, illetve a vajszínű és csokoládébarna juh megkülönböztethető a boltban és az állatgondozóban is.
- A **Kifutó alakítása → Kifutó méretének módosítása** a meglévő kerítés oldalának megfogásával és húzásával működik. A két végpont és a hozzájuk csatlakozó oldalak együtt mozognak; nem kell teljes új karámot rajzolni. A régi oldal nem marad belső kerítésként az előnézetben vagy az elmentett kifutóban. A kapu követi az alakváltozást, lehetőség szerint megőrizve a talajhelyét; ha saját oldalát húzzuk, vele mozdul. A méretezés díjmentes, a Módosítás mentése gomb véglegesíti, a Mégsem és Escape visszaállítja az eredetit.
- Ugyanígy kisebbíthető a kifutó. Az otthon és minden berendezés maradjon belül; a konkrét akadály neve megjelenik. A kint maradó állat neve is megjelenik, ilyen terv nem menthető. A ház falához közvetlenül csatlakozó rögzített pontok megmaradnak. A lakók, felszerelések és gondozási adatok megőrzendők; a kisebb területről kifelé vezető állatútvonalak újraterveződnek.
- Az állatgondozó ideiglenes eszközsávjában az **Áthelyezés** Bontóvasat választ. Kattintással vagy F-fel a berendezés a Készletbe kerül, onnan újra lehelyezhető, lakott és megrendelt állatokra váró kifutóban is. A bent maradt takarmány/széna is visszakerül a Készletbe; feltöltéskor ismét felhasználható. A lakott/megrendelt otthon és maga a lakott kifutó továbbra sem vehető el az állatoktól. Teli Készletnél nincs részleges felvétel vagy veszteség.
- A mentés elfogadja, ha egy lakott kifutó berendezése átmenetileg a Készletben van. A hiányzó felszerelés visszahelyezéséig a gondozás/termelés feltételei továbbra is érvényesek, a rendelt állat Maránál biztonságban vár. Új állatot továbbra is csak megfelelően berendezett otthonba lehet rendelni.

### Tyúkok ikonjai — 2026-12-01

A kecske- és juhikonokhoz igazodva mindhárom tyúkváltozat részletesebb, aranyosabb közös ikont használ a boltban és az állatgondozásban: kerekded test, rétegzett szárnytollak, kis taraj és lebernyeg, fénylő szem, finom pír. A vörös, krémfehér és kendermagos változat színe és mintázata különböző marad.

### Kifutómentés és ismétlődő rajzolási terhelés — 2026-12-01

A legelő kialakításakor és méretezésekor egy közös bejárhatósági mező ellenőrzi a fűfoltokat, nem foltonként indul teljes útvonalkeresés. A meglévő foltok magassága és legelési napja megmarad, a fák és berendezések továbbra is akadályok. Az állatok célhoz tartó útvonalkeresése a közös rácson célirányos keresést használ. Folyamatban lévő mentés nem indíthat újabb méretezési műveletet.

A változatlan erdei rajz nem épül újra állatgondozás, legelés vagy kifutómentés miatt. Erdei állapot, nap, időjárási mag vagy déli kapufejlesztés változásakor frissül. A roncsok és a ház egyszer kirajzolt képet használnak; a Gazdaudvar kerítésének csak a kapuváltozása igényel új rajzot. A rétegsorrend, megjelenés és életciklus megmarad. Teljesítményellenőrzésnél a mozgás mellett a tényleges mentést is mérni kell; pusztán az új ikon vagy egy statikus kép ellenőrzése nem elegendő.

### Kifutóméretezés gombjai — 2026-12-01

A kerítés húzásának befejezése csak a húzási állapotot és a gombok engedélyezését frissíti, nem cseréli le az ablak DOM-elemeit. Egyéb egérfelengedés sem építi újra az ablakot. Így a Módosítás mentése és a Mégsem gomb pointerdown → pointerup → click sorrendje megmarad. Az otthonválasztó és a mentésgomb között 8 px térköz van. Ezt futó játékban, tényleges egéreseményekkel kell ellenőrizni: a programból hívott click() nem reprodukálja a hibás eseménysorrendet.

### Kecske–juh méretek, mozdulatok és otthonválasztás — 2026-12-01

Az istálló a korábbi rajz 1,65-szörös, a kecskék és juhok szénarácsa, nagy itatója, mászóemelvénye, keféje, dörgölőző oszlopa és nyíróhelye 1,4-szeres méretű. Istállóhoz a közös árnyékoló magasabb, 1,7-szeres változata tartozik. Részletesebb faillesztések, vasalatok, tetőlemezek, szálak és fények teszik olvashatóbbá a tárgyakat. A tyúkok felszereléseinek mérete megmarad. A közös `livestock-layout.ts` méretei a rajzolást, helyellenőrzést, megközelítést, mozgási akadályokat, gondozást, gazeltávolítást, kerítéscsatlakozásokat és a térképet együtt vezérlik. A már mentett régi istállóhoz csatlakozó kerítést a betöltés továbbra is elfogadja; a meglévő tárgyak helyadata nem változik.

A kecske a mászó rámpájához lép, látható íven felugrik az emelvényre, ott mozog, majd leugrik és a talajszinti indulóhelyére tér vissza. A tekintet követi az ugrás irányát, az árnyék az alatta lévő felületen marad. A kecske a keféhez, a juh a dörgölőző oszlophoz oldalával odasimul és ringatózik. A pihenő állatok az árnyékoló alatt két sorban helyezkedhetnek el.

Kifutócsomag lehelyezésekor a legutóbb kialakított, még körbe nem kerített otthon az alapértelmezett; ha ilyen nincs, a legutóbbi otthon. Kézzel továbbra is választható másik. A Gazdaudvar minden új megnyitáskor az adott fajhoz tartozó legutóbbi lakhelyet jelöli ki: tyúkoknál tyúkól, kecskéknél és juhoknál közös istálló. Az Új otthon csak akkor lehet automatikus, ha még nincs megfelelő lakhely. A kézi választás továbbra is elérhető.

### Berendezések visszarakása és éjszakai istálló — 2026-12-01

A közös berendezés-lehelyezési ellenőrzés az elölről történő megközelítés mellett az oldalsó megközelítést is elfogadja. Egy változatlan, már korábban nehezen megközelíthető berendezés nem tilthatja le egy másik tárgy visszahelyezését. Az új tárgyhoz szabad út kell, és nem zárhatja el az otthon vagy egy eddig elérhető berendezés megközelítését. Valódi ütközés, kifutón kívüli hely, hiányzó tárgy vagy túl nagy távolság esetén az ablak röviden kiírja az okot. A szereplők ugyanazokat az alternatív megközelítéseket használják; a kerítés melletti nyíróhely oldalán Sam és a juh is elfér. A tyúkoknál az eredeti használati pont az elsődleges, szabad oldal esetén van tartalék megközelítés.

A nyíróhely magas rögzítőkeretet, fejtartó hurkot, látható nyíróollót, merevített deszkaasztalt és gyapjúkosarat kapott. A magas keret nem növeli a talajon fenntartott helyet.

A kecskék és juhok éjszaka az istálló ajtajához sétálnak, rövid belépési mozdulattal eltűnnek az épületben, reggel pedig kilépnek. Nem ülnek egymásra az ajtó előtt. Elzárt bejárat esetén nem teleportálnak be. Éjszakai betöltéskor bent pihennek; a gondozó adatlap ezt jelzi. Gondozáshoz szükség esetén kijönnek, a művelet csak az állat megérkezése után történhet meg. A bent tartózkodás futásidejű, a mentett napból és időből visszaálló állapot; nem változtatja a mentésformátumot, a gondozási ritmust vagy a férőhelyeket.


### Berendezésfelvétel, visszatérő fű és rámpahasználat — 2026-12-04

Áthelyezésnél a berendezés teljes látható rajza kattintható, beleértve a magas tetőt és a szélső oszlopokat. Sam közelségét a talajszinti alaphoz mérjük, ezért a nagy árnyékoló szélénél állva is felvehető, távoli tetőcsúcsról azonban nem. A közös `placed-items.ts` útvonal kezeli a tárgyazonosságot, az egymást takaró állati berendezéseknél a talajhely szerinti előtér választását és a Készletbe vételt. A lakott istálló védelme megmarad.

Berendezés felvételekor a felszabadult, bejárható legelőn az eredeti fűrács hiányzó foltjai ismét megjelennek. A többi berendezés alá nem kerül új fű; a megmaradt foltok magassága és legelési napja nem áll vissza. A kifutó kialakítása, méretezése és a felvétel közös legelőfeltöltést használ, egyetlen bejárhatósági vizsgálattal. Újralerakáskor a takart fű ismét eltűnik. Mentésformátum-változás nincs.

A kecskék felfelé és lefelé is váltogatják a rajzolt rámpán sétálást és az emelvény másik oldaláról ugrást. Fent röviden nézelődnek és aprót szökkennek. Az állatazonosító és a látogatásszám külön ütemezi a fel- és lejutás módját, nem minden kecske ugyanazt csinálja. Ugrás csak szabad, a kerítésen belüli talajpontra és onnan járható visszaúttal választható; különben a rámpa marad. A rámpázásnál lábmozgás, ugrásnál ív és leváló árnyék látszik; a felszín és a mozdulat közös tárgyméretből származik. Az állat rendes nappali viselkedési ciklusából választja a mászást, nem teleportál a berendezéshez.


### Állatgondozás, tető és kerítés, fejési sor — 2026-12-04

Az árnyékoló tetője átfedheti a kerítés képi helyét: a lehelyezésnél a talajon álló oszlopok/alap számítanak. A teljes alap maradjon a karámon belül, az istálló talajszinti alapját és más berendezést ne fedje, szabad megközelítéssel. Az előnézet ugyanezt az `animalGroundBox()` alapot keretezi, a felvételhez a teljes rajz kattintható marad.

Az istálló ajtajában az éjszakára befelé haladó kecske és juh hátulról látszik, a hátsó lábak, farok, fülek, szarvak és visszanövő gyapjú saját rajzával. A piszok nagyobb, patanyomos, szalmás, trágyás folt. A piszkos talaj alatt a fű letaposottként látszik; a mentett legelési magasság nem változik. Takarítás után az a fűállapot tér vissza, amelyet az állatok ténylegesen meghagytak.

Mara állatszállításának farmon vezető útja a roncsok közös `junkArtworkBounds()` alakját és a bővítések akadályait is elkerüli. A kecskék és juhok ugyanazt a nyomvonalat követik, a visszaút ennek fordítottja. Az akadályalakokat útvonalkeresésenként egyszer készítjük elő, nem minden vizsgált pontnál.

A Fejés kiválasztása és az istállóra kattintás az összes fejésre kész kecskét egy sorba rendezi. Sam megközelítése alatt külön, járható várakozóhelyre sietnek. Sam egymás után, további kattintás nélkül fej; minden állat saját műveletet, animációt, mentést és tejhozamot kap. Kész kecskére kattintva külön fejés indul a kecske mellett, nem kell előbb az istállóhoz menni. Más gondozási eszköz aktív használatakor nem indul véletlenül fejés. Kézi mozgás, ablakbezárás vagy eszközváltás megszakítja a további sort; már átadott termék nem ismétlődik. A művelet a kiválasztott állat azonosítóját kezeli, nem egy másik kész állatot fogyaszt el.

A juh gyapja továbbra is négy gondozott nap alatt nő vissza. A növekedéshez nem szükséges a nyíróhely, annak hiánya csak a tényleges nyírást tiltja. Eleség/legelés, napi friss víz, tisztaság, árnyékoló és a gondozáshoz szükséges berendezések továbbra is kellenek; naptári napok puszta átléptetése nem helyettesíti a gondozást. Az adatlap a gyapjú százaléka mellett kiírja az aznap még hiányzó gondozást. A négy napos ritmus, a tej/gyapjú hozama, az árak és a mentésformátum változatlan.


### Legelőrajz, nappali állatnézetek és a nyíróhely használata — 2026-12-04

A karámfű hegyes, hajló levelekből áll, sötétebb tövekkel, világos levélerekkel és néhány magas folton finom kalásszal. A rajz determinisztikus, a meglévő gyorsítótárazott legelőrétegben marad, nem mozog és nem épül újra minden képkockában. A mentett fűmagasság továbbra is vezérli a legelés, visszanövés és a piszkos udvar letaposott képét.

A kecskék és juhok nagyobb fényfoltos szemeket, finomabb szájat/pofát és puhább szőr-/gyapjúrajzot kapnak. A természetes, foltos és sötét színek megmaradnak. A teljes, részleges és frissen nyírt gyapjú mindhárom nézetben ugyanazt a növekedési arányt követi. Nappali haladásnál a függőleges irány elöl-/hátulnézetet, az oldalirány oldalnézetet választ; megálláskor megmaradhat az utolsó nézet, tárgyhasználatnál a berendezéshez igazodnak. A mászás és az esti ajtón át belépés saját irányai megmaradnak.

A gondozáshoz hívott állatok 72 egység/másodperc sebességgel, élénkebb lábmozgással közelítenek a korábbi 55 helyett. Rendes sétájuk 25 marad. A fejés és a nyírás ugyanazt a sorba hívást használja: csak az adott műveletre kész állatok külön, járható helyekre állnak, és Sam egy indítással sorban elvégzi a műveleteket. Kézi mozgás, bezárás és másik eszköz választása továbbra is megszakítja a további sort.

A nyíróhely már nem csupán egy közeli célpont. A juh a megközelítési pontjáról rövid fellépéssel a megrajzolt deszkaasztalra áll, fejével a fejtartó felé. A gyapjú az asztalon zajló mozdulat alatt fokozatosan eltűnik, az olló és a hulló gyapjú ugyanazt a megjelenített állathelyet követi. Ezután a juh visszalép a járható talajpontra, és a következő lakó jön. A talajszinti útvonalat, a berendezés helyét és a mentést a megjelenítési mozdulat nem módosítja. A hozam, ár, termelési ritmus és mentésformátum változatlan.


### Szabad gondozási sorrend, tyúkirányok és kiszállítás — 2026-12-04

A játékos maga választja a gondozás sorrendjét. A fejésre kész kecske és a nyírásra kész juh terméke itatás és takarítás előtt is begyűjthető. Sem az eszközsáv, sem a tényleges `tendPen()` művelet nem köti a begyűjtést a napi vízfeltöltéshez vagy tisztasághoz. Az ellátás továbbra is a további termelési napokat befolyásolja. A kész állatok számát az eszközsáv külön jelvényben mutatja, a kész művelet meleg keretet kap. A nyíróhely szükségessége és a már begyűjtött termék ismétlésének kizárása megmarad.

A tyúkok rendes nappali mozgása a kecskék/juhok közös futásidejű irányjelzőjét használja. Észak felé hátulról, dél felé elölről, oldalirányban oldalról látszanak. Mindhárom színváltozatban megmarad a tollazat, taraj, csőr és lépegető lábak; evés, ivás, kapirgálás és porfürdőzés saját iránya nem változik.

A Terményátadó ablaka asztali nézetben legfeljebb 1120 px széles; a jobb oldali termékek külön, tágas, automatikusan oszlopozott rácsban vannak. A szélesítés csak a látható átadófelületre érvényes, más beszélgetésre nem marad rajta. Mobilon a két rész egymás alá kerül, vízszintes túllógás nélkül. A fizikai és felületi rekeszsorrend és a megvett kapacitás változatlan.

A kiszállított takarmányzsákok és szénabálák közös `feed-drop-placement.ts` ellenőrzése a teljes látható alakot vizsgálja, nem csak a középpontot. A csomagok maradjanak a bővített Terményátadó, a postaláda, a festett utak, ágyások, gépek, tárolók, fák, karámok, roncsok, a déli kerítés és egymás mellett szabadon. Több rendeléshez további szabad pontok kereshetők a postaláda környezetében. Ha nincs elérhető lerakóhely, az áru Maránál marad. Betöltéskor az átadóra került régi csomagok új szabad helyre kerülnek; az azonosító, mennyiség, fajta és kézbesítési állapot megmarad. Mentésformátum-változás nincs.

A legelőfű finomabb, ívelt, egymásra rétegzett levéllegyező, eltérő dőléssel és hosszal. A meglévő gyorsítótárazott rajzot és a mentett magasságot használja, új képkockánkénti fűanimáció nélkül.


### Egy növény kiszedése, korai zöldségek és ritkább eső — 2026-12-04

Az ágyáskezelőben a kiválasztott növényhez Növény kiszedése művelet tartozik. Rövid megerősítés jelzi, hogy a növény és az esetleges rajta maradó termés elvész, magot nem ad vissza. Elfogadás után csak ez a hely lesz üres; a társítás többi növénye, ajánlott aránya, nedvessége és ágyásadata megmarad. A játékos a társítás bármelyik megengedett növényét vetheti ide a meglévő vetőmagválasztóval. A művelet az újratermő növényeknél is működik, nem kötelező megvárni a szüretet. Nem ad termést, magot, alapanyagot vagy jártasságpontot. A történeti vadvirágokat a kiszedés védi. A közös `removeLivingPlant()` és `LivingGarden.accept()` mentési útvonalát használja.

A Korai veteményes sárgarépája finomabb, osztott lombot és látható gyökérvállat, a saláta erezett, hullámos levélrozettát kapott. A borsó növekvő indája felső leveleket és kacsokat, fejlődés közben apró fehér-rózsaszín virágokat, éretten hozzá kapcsolódó hüvelyeket, magszárításkor barnuló hüvelyeket mutat. Növekedés, szüret és magérlelés szabályai nem változnak.

A piszkos istállóudvar talajszíne áttetszőbb, a patanyomok kisebbek és halványabbak, kevesebb sötét és szalmás részlet szerepel rajta. A letaposott fű és a kétnapos takarítási ritmus megmarad.

A Terményátadó ablaka legfeljebb 920 px széles. A jobb oldali kártyák fix, normál méretű oszlopokba rendeződnek; egyetlen termék sem tölti ki vízszintesen az egész oldalt. A négy rekeszes rész legfeljebb 440 px, három rekeszes rész 330 px; mobilon továbbra is egymás alá kerülnek. A kapacitás, rekeszsorrend és átrakás nem változik.

A korábbi 15 napos időjárási elosztást 20 napos ciklus váltja: 16 napos, 2 felhős, 2 esős nap. A keverés továbbra is a mentett farmmagon és cikluson alapul, újratöltéskor stabil. A sorsolási magot, a naptári előrehaladást és a már mentett gondozási eredményeket nem töröljük. Az esős napok egymás mellé is eshetnek; az eső öntözési működése megmarad.

A legelés jelenlegi fogyási üteme ezen a módosításon nem változik: állatonként naponta egyszer 2 magasságegység, legfeljebb 3 egységes fűfoltból; a következő reggeli visszanövés kimarad, utána reggelenként 1 egység. A szénát a ténylegesen legelt állat nem fogyasztja az éjszakai elszámoláskor. Az elérhető fű feltétlen elsőbbsége egyelőre javaslat, nem új, elfogadott szabály.


### Virágos retekágyás megjelenése — 2026-12-04

A retek karéjos, erezett leveleket, árnyalt piros-rózsaszín gumót, világos gyökérvéget és vékony gyökeret kap. Virágzáskor apró négyszirmú virágok, magérleléskor száraz becők jelennek meg az elágazó száron. A vadvirág több leveles, elágazó szárból áll: fiatalon zárt bimbókat, virágzáskor krémszínű és halvány rózsaszín virágokat, magérleléskor finom szálas magfejeket mutat. Ezekre nem kerül rá a korábbi általános virágrajz, így nincs kettőzött virágzat.

Kizárólag rajzi változás: a növekedés, szüret, magérlelés, mentés, időjárás és a legelőfű működése nem változik.


### Föld alatti termések és Száraz fűszerszegély — 2026-12-04

A sárgarépánál és reteknél csak a gyökér felső válla kandikál ki a földből, a gyökér teste és vége takarásban marad. Ez a későbbi rajzok szabálya is: a valóságban részben vagy teljesen földben fejlődő terméseknél a talaj megfelelően takarja a termést. A különálló készlet-/terményikon továbbra is ábrázolhat teljes gyökeret.

A Száraz fűszerszegély kakukkfüve alacsony, fásodó tövű bokor apró, páros levelekkel és tömött rózsaszín-lila virágokkal. A szurokfű erezett, átellenes leveleket és elágazó rózsaszín virágzatokat kap; a zsálya szürkészöld, erezett leveleket és emeletes lila virágfüzért. Fiatalon kisebb lomb/bimbó, éretten részletes virágzat, magérleléskor száraz termés-/magképletek jelennek meg. Saját virágzatuk mellett az általános virágrajz nem kettőződik.

Csak megjelenés változik: a növekedési idők, szüret, újratermés, magérlelés, legelőfű és mentés szabályai megmaradnak.


### Epres méhlegelő növényrajzai — 2026-12-04

Az eper három levélkéből álló, fogazott és erezett leveleket kap; a bimbók, fehér virágok és árnyalt piros eperszemek külön kocsányokon kapcsolódnak a tőhöz. A termésen világos aszmagok és zöld csészelevelek láthatók. A magérlelő és a már leszedett állapot a meglévő növényállapothoz igazodik.

A körömvirág hosszúkás leveleket, leveles virágszárakat, két réteg keskeny narancssárga sziromlevelet és részletes virágközepet kap. Magérleléskor ívelt, száraz termésképletek jelennek meg. A borágó széles, erezett, finom szőrökkel jelzett leveleket és elágazó, lehajló virágkocsányokat kap: rózsaszínes bimbók, kék ötágú csillagvirágok sötét középpel, végül apró magképletek. A saját virágzat mellett nem jelenik meg második általános virágrajz.

Kizárólag megjelenés változik; növekedés, beporzás, terméshozam, szüret, újratermés, magérlelés, legelőfű és mentésformátum nem módosul.


### Ágyások rétegzése és Esti teakert — 2026-12-04

Az ágyások talaja és a növényzet külön, újrahasznált grafikus rétegre kerül. Minden ágyás talaja az összes ágyás növényzete alatt marad, létrehozási sorrendtől függetlenül. A növényrétegek egymás közti sorrendjét az ágyások talajhelyzete adja. A rétegek csak a meglévő újrarajzolási eseményeknél frissülnek, nem képkockánként; felvételkor és vezérlőbezáráskor a növényrétegek is felszabadulnak.

Az Esti teakert citromfüve fogazott, széles leveleket kap, közép- és oldalerekkel; a leveles szárak virágzáskor apró, krémszínű ajakos virágokat, magérleléskor száraz termésképleteket mutatnak. A kamilla finoman szeldelt, elágazó lombot és külön kocsányos virágzatokat kap: keskeny fehér sugárvirágok, domború, árnyalt sárga közép, fiatalon zárt bimbók, magérleléskor száraz fejek. Az általános virágrajz ezeket nem kettőzi.

Csak rajzolás és rétegzés változik. Növekedés, gondozás, szüret, magérlelés, legelőfű és mentésformátum változatlan.


### Felismerhető gyümölcsök a fán, tisztább citromfűrajz — 2026-12-04

A fán a cseresznye két kisebb, fényfoltos szemként, közös elágazó hosszú kocsányon jelenik meg; nem az alma kerek rajzát használja. Az alma enyhén karéjos, rövid száras, kis leveles, a szilva hosszúkás lila szem világos viaszfénnyel és finom varrattal, a körte keskeny nyakú, telt alsó részű. A régi, túlérett színezés a különböző formákat is követi. A dekoratív cseresznyepár nem módosítja a tényleges hozamot vagy a begyűjthető darabszámot.

A citromfű három, tágasabban álló szárat, kevesebb, kisebb levélpárt és visszafogottabb erezést kap. A fogazott levélszél sötétebb körvonala és az üres helyek elkülönítik a leveleket. A krémszínű ajakos virágok a felső hajtás lombból kiemelkedő részén jelennek meg, sötétebb csészével, jobban elkülönülő felső és alsó ajakkal. A száradt magképletek is ugyanezt a hajtást követik. Növekedés, virágzási feltétel, magérlelés, hozam, ár, mentés és fűműködés változatlan.


### Paprikás konyhakert növényrajzai — 2026-12-04

A paprika önálló, elágazó szárrajzot, keskeny erezett leveleket, növekedéskor apró fehér virágokat, éretten a kocsányokhoz kapcsolódó, árnyalt piros paprikákat kap. Magérleléskor a rajta hagyott termés szárazabb színű. A karó csak a már megtámasztott töveknél jelenik meg, finom kötözéssel. A paradicsom korábbi rajza a közös ágból különválasztva megmarad.

A hagyma gumójából csak a felső váll látszik, a többit a talaj takarja. A levelek csöves, világos peremű hajtások; virágzáskor hosszú száron apró virágokból álló gömbös ernyő, magérleléskor száraz termésképletek jelennek meg. A bazsalikom páros, erezett leveleket és különálló hajtáscsúcsokat kap, virágzáskor világos-lilás virágfüzérrel, magérleléskor száraz örvökkel. Saját virágzataikat az általános virágrajz nem kettőzi.

Kizárólag megjelenés változik. Növekedési idő, karózási feltétel, szüret, újratermés, magérlelés, hozam, ár, legelőfű és mentésformátum változatlan.


### Bogyós menedék növényrajzai — 2026-12-04

A málna és szeder fásodó, elágazó vesszőket, három levélkéből álló, fogazott és finoman erezett levélcsoportokat kap. A szeder sötétebb lombja és apró tüskéi megkülönböztetik a málnától. A virág és a termés külön kocsányon kapcsolódik a vesszőhöz. A málnaszemek rózsaszín-piros, a szederszemek lilásfekete résztermésekből állnak, kis fényfoltokkal és zöld csészelevelekkel. Fiatalon bimbók, növekedéskor öt szirmú virágok, éretten bogyók jelennek meg; szüret után száraz virágmaradvány látszik, nem újabb kész gyümölcs. A meglévő támrendszer és kötözés megmarad.

A menta elkülönülő, páros, fogazott leveleket kap közép- és oldalerekkel, hűvösebb zöld árnyalatokban. Virágzáskor a lomb fölött lilás virágfüzérek, magérleléskor száraz termésképletek jelennek meg. A saját virágzatokat az általános virágrajz nem kettőzi.

Kizárólag rajzi változás. Növekedés, beporzás, terméshozam, támrendszer, szüret, újratermés, maggyűjtési lehetőség, legelőfű és mentésformátum változatlan.


### Illatos piroskert növényrajzai — 2026-12-04

A paradicsom elágazó, összetett, fogazott levélzetet kap. Növekedéskor sárga csillagvirágok jelennek meg, éretten a külön kocsányokhoz kapcsolódó piros, árnyalt termések zöld csészelevelekkel. A karó és kötözés csak a már megtámasztott töveknél látszik. Szüret után nincs újabb kész gyümölcs: a meglévő újratermési állapothoz száraz virágmaradvány társul.

A bársonyvirág finoman osztott, erezett levélzetet és három réteg keskeny, fodros hatású, narancssárga-arany sziromlevelet kap. Fiatalon zárt bimbó, éretten telt virágfej, magérleléskor száraz, világos végű magképletek jelennek meg. A burgonya összetett, erezett, telt zöld levélzetet és halványlila-fehér csillagvirágokat kap sárga porzókkal. A gumók éretten is teljesen a talaj alatt maradnak; nincs a föld tetejére rajzolt burgonya. A saját virágzatokat az általános virágrajz nem kettőzi.

Kizárólag rajzi változás. Növekedési idő, karózás, hozam, szüret, újratermés, maggyűjtési lehetőség, legelőfű és mentésformátum változatlan.


### Bogyós menedék második rajzi finomítása — 2026-12-04

A málna és szeder vesszői enyhén megtörő, eltérő magasságú hajtások; a levélcsoportok nem pontos vízszintes sorban állnak. A levélkék teltebb, lekerekített, fogazott körvonalat, visszafogottabb erezést és sötétebb szegélyt kapnak. Az alsó hajtásokon is megjelenik lomb. A málna bogyója kúp felé keskenyedő, a szederé hosszúkásabb; apró részterméseik fényfoltjai és árnyalatai kevésbé egyformák, a sötét szeder mélyebb színű. A szüret utáni kocsányok apró maradványai megmaradnak. A menta magassága és levélpárjai enyhén váltakoznak.

Kizárólag megjelenés változik, a támrendszer helye, mérete és működése, továbbá növekedés, beporzás, terméshozam, szüret, újratermés, fű és mentésformátum változatlan.


### Málna és szeder magasítása — 2026-12-04

A zsúfoltság csökkentésére a málna és szeder vesszőinek, levélcsoportjainak és terméskocsányainak függőleges helyadatai 1,35-szörös távolságot követnek a talajtól. A legmagasabb vessző így körülbelül 63 egység, az uborka felső lombjának nagyjából 64 egységes magasságához közel. Ez nem a teljes növény arányos nagyítása: a szélesség, az egyes levelek, virágok és bogyók mérete, alakja és színe megmarad. A változás a különböző növekedési és szüret utáni állapotokat is követi.

A menta, ágyásméret, tőtávolság, támrendszer és kötözés, növekedés, szüret, terméshozam, legelőfű és mentésformátum változatlan.


### Ágyásrajzok gyorsítótára és felismerhetőbb bársonyvirág — 2026-12-04

A részletes növényrajzok külön talaj- és növényrétegen, ágyásonként gyorsítótárazott képként jelennek meg. A sokszögeket nem dolgozza fel újra a renderer minden képkockán. Öntözés, növekedés, szüret, karózás, takarás vagy kijelölés változásakor frissül a rajz; puszta készletmennyiség- vagy kameraváltozás nem építi újra. A talaj minden ágyás növénye alatt marad. A méhek és a locsoló vízpermete külön mozgó rétegen maradnak. Nagyításkor 2–4-szeres felbontás őrzi a részleteket. Képernyőn kívül a képek nem rajzolódnak ki; távoli ágyások textúrái felszabadulnak, visszaérkezéskor helyreállnak. Az interakció és mozgási akadály továbbra is az eredeti ágyásadatot használja.

A bársonyvirág a felhasználó fényképe alapján telt, pamacsszerű, hullámos körvonalú virágfejet kap. Szélesebb, sűrűn fedő, fodros szélű narancssárga-arany szirmok alkotják, sötétebb szirmok közötti árkokkal és világos visszahajló peremekkel. Az összetett levelek apró, keskeny, hosszúkás levélkéket kapnak. A bimbó és magérlelő állapot megmarad. Növekedés, szüret, hozam, ár, fű és mentésformátum változatlan.


### Automata itatók és az állattartó rész rajzolási költsége — 2026-12-05

Elfogadott árak: a meglévő tyúkitató 40 gold, a nagy itató 65 gold marad. Az Automata tyúkitató ára 180 gold, az Automata nagy itató ára 280 gold. A tyúkoknak külön, a kecskéknek és juhoknak közös termék a Gazdaudvarban. Saját ikon és saját világban látható rajz tartozik hozzájuk: kör alakú, terrakotta tálcás tyúkitató krémszínű tartállyal, illetve úszószelepes, zöldes-fém vályú magas tartállyal és ellátócsővel.

Lehelyezve tele a tartályuk, hét napra biztosítanak friss vizet. A hetedik nap végére kiürülnek; kézzel újratölthetők, akár korábban is, további költség nélkül. A bolti leírás jelzi a hétnapos feltöltést. A függőleges vízszintjelző naponta csökken, üres tartálynál a tálca is üres. Ugyanazt az itatóhelyet használják, mint a sima változat; előbb Bontóvassal fel kell venni a simát, amely visszakerül a Készletbe. Fajidegen változat nem helyezhető le, egy otthonban nem állhat mellette második itató. Az automata állapot az otthonon mentett, meglévő vízberendezéshez kötött jelző; a napi gondozás, állati ivás, termelés és felületi vízjelzés ugyanazt a közös frissvíz-feltételt használja. Az állatgondozó a hátralévő napokat és a hét naphoz arányos vízszintet mutatja. A vízfeltöltő művelet elérhető marad; csak teljes tartálynál inaktív. Felvételkor az automata termék kerül a Készletbe, a vízellátás megszűnik; újralehelyezve visszatér. A meglévő normál itatók nem alakulnak át és nem kapnak ingyen fejlesztést.

Az istállók, tyúkólak, berendezések, kiszállított takarmányok és a kész kerítésszakaszok nagy felbontású, egyszer elkészített képet használnak. A készülő kapunyitás és feltöltés idejére visszatér a mozgó rajz; befejezés után újra gyorsítótárazott kép lesz. A piszok, víz, eleség és tárgyáthelyezés a mentett állapot változásakor frissül. Az állatok mozgása, legelése, gyapja és termelése változatlan. A képek a szülő tárggyal együtt felszabadulnak. A korábbi világrajzok alapértelmezett gyorsítótár-felbontása változatlan.

A jártasság, etetés, takarítás, termelési ütem és mentésverzió változatlan; régi mentés új automata mezők nélkül is betölthető. A teakeverék/szárított fűszer és bemutatókert eközben felmerült ötletei nem részei ennek a megvalósításnak.


### Roncsok élessége és rövidebb itatóleírás — 2026-12-05

A járműroncs, utánfutó és munkapad négyszeres felbontású gyorsítótárazott képet használ. Világméretük, bontási állapotaik, ütközésük és jelzőik megmaradnak; nagyításkor a finom rajzrészletek nem az eredeti kis felbontásból nagyítódnak fel. Az automata tyúkitató bolti leírásából a külön „Tyúkoknak.” mondat kikerül.


### Roncsok anyagai és szerkezeti részletei — 2026-12-05

A járműroncs bordázott gumikat, kerékcsavarokat, ajtóhézagokat, kilincset, sérült ablakot, kipufogót és látható motoralkatrészeket kap. Az utánfutó deszkáin faerezet és göcsök, a sarkokon csavarozott vasalat, a vonófejen kapcsolószerkezet látszik. A munkapadon a faanyag, lábillesztések, sérült lábvég, fiók és csavarorsós satu részletesebb. A kopás és rozsdafoltok az anyagokat különítik el. Minden részlet a meglévő egyszeri gyorsítótárazásba kerül; méret, bontás, jutalom és akadályterület változatlan.


### Roncsok térbelisége és változatosabb törmeléke — 2026-12-05

A kabin és motorburkolat világos hajtott peremet, árnyékos oldalfelületet, a plató vastag deszkaélt kap. Az utánfutón különválik a keret és a kopott pallók, hasadt deszka látszik. A munkapad lapja és lábai oldalfelülettel rendelkeznek, ferde nyitott fiókja belül árnyékos. A leszedhető deszkák eltérő szögűek, hasadt végűek, látható oldallappal és szöggel; a kövek szabálytalan alakúak, külön felső és árnyékos felülettel. Minden bontási fázis és az egyszeri nagy felbontású gyorsítótárazás megmarad.


### Hat bontható pont roncsonként — 2026-12-05

Mindhárom roncs mind a hat törmelékpontja bontható, pontonként három bontóvasas művelettel. Az eredeti négy pont jutalma változatlan. Az ötödik/hatodik pont jutalma:

| Roncs | 5. pont | 6. pont |
| --- | --- | --- |
| Régi kerti járgány | 2 ócskavas + 1 fogaskerék | 2 ócskavas + 1 rézcső |
| Felborult utánfutó | 4 fa + 1 rézcső | 2 ócskavas + 1 fogaskerék |
| Összeroskadt munkapad | 4 kő + 1 fogaskerék | 2 ócskavas + 1 rézcső |

A három roncs teljes körének összes jutalma: 40 fa, 22 kő, 26 ócskavas, 5 fogaskerék, 4 rézcső. A jutalomjelzés minden pont tényleges anyagait mutatja. A különálló háromnapos újratermelődés az adott roncs hatodik pontjának befejezésekor indul. A számláló 1–6, a jelölés a két új pontot is követi, azok törmeléke eltűnik bontáskor.

Mentett bontási állapot revíziója 3. A korábbi négypontos, részben bontott állapot és ütésszám megmarad; a már befejezett roncs a régi befejezési naptól számított várakozását megtartja, és a következő kör hatpontos. A legkorábbi, revízió nélküli hatpontos mentés a korábbi négypontos migráción át kerül az új rendszerbe, már megszerzett jutalmak újraadása nélkül.


### Mara közeli, szorosabb csomaglerakása — 2026-12-05

A széna és takarmány a postaláda melletti közeli helyekre kerül, a legközelebbi megfelelő helyeket előnyben részesítve, kisebb tárgyközzel. A régi, felfelé egyre távolabb vezető lerakósor megszűnik; a keresés legfeljebb 100 világegység sugarú körre korlátozott. Teljes csomagra ellenőrzött szabad hely szükséges az átadó, ösvény, ágyás, tárgy és a gyümölcsfa látható része mellett. Ha nincs elérhető közeli hely, Mara megtartja a még kiszállítatlan rendelést a következő fuvarig. A már távoli vagy akadályra helyezett csomagok betöltéskor együtt visszarendeződnek a közeli szabad helyekre, ha valamennyi elfér; tartalom, azonosító és érkezési nap megmarad. Helyhiánynál nem tűnhet el rendelés.


### Vadkacsák napirendje, kacsabúvó és Annie ajándéka — 2026-12-05

A Kertitó Szaküzletben 170 goldért kapható Kacsabúvó, egyszeri vásárlás, külön anyagköltség nélkül. A kacsapárnak egyetlen búvó elegendő. A teljes talpa száraz tópartra kerül, előnézettel; nem állhat stégen vagy festett ösvényen. Nádazott tető, külön oldalfalak, sötét bejárat és szalmás padló különíti el a fészektől. Az új kacsák érkezéséhez lehelyezett fészek és búvó is kell; a fészek kihelyezésétől számított meglévő háromnapos várakozás megmarad. A bolt mindkét terméknél jelzi a feltételeket.

A régi, már megérkezett kacsapárral rendelkező farmot Annie reggel egyszer meglátogatja, és egy búvót ad a Készletbe. Az érkezési útvonal utolsó 20 világegysége látszik, körülbelül negyed másodpercnyi lépéssel, Sam közelében; a reggeli jelenet alatt nem rohanhat el a játékos. Beszélgetés után Annie a valódi akadályokat kerülve a déli kapuig sétál; a játék már közben folytatható. Csak a kapunál tűnik el. Az ajándék mentett egyszeri állapot és a közös tárgyátadási animáció jelzi. Ha a mentés nem sikerül, az ajándék átvétele nem jelölődik teljesítettnek. Délutáni/éjszakai betöltéskor a látogatás a következő reggelig vár.

Az ajándék és a vásárlás is beleszámít az egyetlen példányba: a búvó továbbra is szerepel a boltban, de a vásárlás letiltott, akkor is, ha a tárgy lehelyezve vagy tárolóban van. A meglévő kacsák menedék nélkül is megmaradnak a régi farmokon.

A nappali viselkedés: reggeli előbújás, nőstény a fészken, parti táplálékkeresés, közös vagy elkülönülő úszás és víz alá bukás, parti tollászkodás vízcseppekkel, pihenés lehetőleg a nádas mellett, valamint közeli ágyás melletti csigakeresés, ha szabad út vezet oda. Ez utóbbi csak látvány, nem termelési bónusz. Sam közelében figyelnek és halk kapcsolattartó hangot adnak, futáskor biztonságos szabad területen kissé arrébb húzódnak. Este visszatérnek a partra és besétálnak a búvóba; éjszakai betöltéskor már bent vannak. A vízgyűrűk és úszásnyomok külön mozgó rétegen látszanak. A fészken ülő kacsa takarja a tojásokat; az aznapi új tojások csak a reggeli fészekhasználat után látszanak. A meglévő négy napos, 2–4 tojásos termelési ritmus változatlan.

Fészek és búvó Bontóvassal visszavehető és újra lehelyezhető. A fészek eredeti napja, az érkezett pár, a tojások és a termelési nap megmaradnak. Ideiglenesen felvett fészeknél a kacsák nem vesznek el, de amíg nincs lehelyezett fészek, nem keletkezik új tojás. A térkép a fészket és a búvót is jelöli. A tárolt útvonalak és a búvó nagy felbontású álló képe nem számolódnak újra képkockánként.


### Régi készletmezők és a napzárás mentése — 2026-12-05

A közös készletkönyvelés az új tárgyakhoz még hiányzó mezőket nulla darabként olvassa. Így a régi, kacsabúvó-mező nélküli mentés is véges rekeszszámot ad, és a napzárás, Annie ajándéka és a ládából kivétel nem áll meg téves hátizsákteltség miatt. A valódi kapacitáskorlát és az érvénytelen mentések szigorú ellenőrzése változatlan.


### Fészek és búvó felvételének játékbeli javítása — 2026-12-05

A közös tárgymentés a tavi berendezések listájának változásakor is újrarajzolja a világot. Így a kertkezelőn keresztül felvett fészek vagy búvó nem marad látható szellemtárgyként a régi helyén. Az elérési távolság a talapzat téglalapjához mérődik, a kattintási felület továbbra is a teljes látható rajz, beleértve a tetőt. A Kertitó Szaküzletben a búvó közvetlenül a fészek után következik. A böngészős egérpróbában mindkettő eltűnt a világból és egy-egy példány bekerült a Készletbe.


### Kacsabúvó rajzának finomítása — 2026-12-05

A búvó széles, alacsony, nyitott vízparti menedék, lejtős nádtetővel, kötésekkel és szabálytalan ereszvégekkel. A deszkafalakat nádfüggönyös bejárat és szalmás küszöb egészíti ki. Az eredeti talapzat, lehelyezés, elérési felület és ár változatlan; a nagy felbontású álló gyorsítótárazás megmarad.

A kacsák elölről és hátulról is láthatók a haladás iránya szerint, a búvóba sem oldalazva mennek. A felső partot részesítik előnyben a déli kerítés helyett. A búvó alacsony, széles, nyitott nádfedeles menedék, házformájú oromzat nélkül.

A hímkacsa hátulnézetében a szürkés hát takarja a barna mellfoltot; elöl rövidebb nyak és finom fehér nyakgyűrű kapcsolja össze a fejet a testtel.

A haladási nézet a víz–szárazföld átmenet tényleges pozícióváltozásából számolódik. A pihenő- és keresgélő útvonalak visszafelé bejárásakor a kacsa megfordul.
