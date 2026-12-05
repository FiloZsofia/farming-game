# Fejlesztési szabályok

- A közös döntések forrása a `docs/jatekterv.md`; a nyitott ötleteket ne kezeld elfogadott követelményként.
- TypeScript és Phaser az alap. Új függőséget csak konkrét igényhez adj.
- A farm biztonságos, a tempó nyugodt. Játékmeneti számokat a felhasználóval egyeztess.
- Ne hivatkozz végleges grafikaként a helykitöltőkre. Külső assetekhez ellenőrizd és dokumentáld a licencet.
- Kötelező ellenőrzés: `npm test` és `npm run build`. Böngészős teszthez Cypress használatos, nem Playwright.
- A mentést érintő módosításoknál adatvesztés és verzióváltás ellen is ellenőrizz.
- Vizuális változásról készíts ellenőrizhető képet. A felhasználónak a GitHubon tárolt képek működtek.

## Munkamenet és feladatméret

- Kis javításnál tartsd szűken a módosítás körét; kapcsolódó ötlet miatt ne bővítsd önállóan a feladatot. Az ismétlődő hiba közös okát javítsd, ne újabb helyi kivételeket adj hozzá.
- Az ellenőrzés igazodjon a változáshoz. A kötelező teljes tesztet és buildet a kész módosításokon futtasd; csak új kódváltozás, hiba vagy konkrét nyitott kockázat indokoljon ismétlést. Pusztán dokumentációmódosítás után ne ismételd a játék tesztjeit.
- Állapotjelzésben különítsd el: elkészült helyben, ellenőrizve, feltöltve, élesítés sikeres. Folyamatban lévő vagy csak helyben kész munkát ne jelents befejezettként. Új felhasználói kérés ne okozza a már elvégzett munka újrakezdését.

- A Készlet tárgykártyáin csak a tárgy vagy növény neve jelenjen meg. Ne adj hozzá árat, leírást, „Eszköz”, „Küldetéstárgy” vagy „1 db” toldalékot. A szükséges mennyiséget külön számozott jelvény jelezheti; a receptek a Tervrajzok fülre tartoznak.

- A történeti célok és Sam gondolatai ne árulják el a megoldás helyét vagy lépéseit. Ne adj hozzá „menj ide”, „beszélj vele”, „itt keresd” útmutatást vagy korábbi felfedezésre alapozott célzott tippet külön felhasználói kérés nélkül. A már elfogadott cél- és gondolatszövegeket őrizd meg; az új mechanikai feltétel nem engedély ezek átírására.

- Az összekapcsolódó ösvények egyetlen hálózatként készüljenek: előbb az összes külső szegély, utána az összes belső réteg. Tilos külön, teljesen körvonalazott útdarabokat egymásra rajzolni, mert az elágazásban belső ív vagy varrat marad. Az új és módosított csomópontokat közeli böngészős képen ellenőrizd, a farmkapunál és az erdei elágazásnál is.
- Az irányjelző deszkája és felirata együtt kövesse a ténylegesen továbbvezető ösvény irányát; a tartóoszlop függőleges maradjon. Ne tekints elegendőnek egy minimális forgatást, ha a felirat és a nyíl továbbra is természetellenesen áll.
- Az általános ablakzáró gomb alapneve Tovább. A felhasználó 2026-11-23-i döntése szerint minden eladó beszélgetésének közös kilépőgombja, valamint a vásárlóablakból az eladóhoz visszatérő gomb neve Vissza. A Vissza név jóváhagyott kivételei: Beállításokból az előző menübe, a mentett farmok listájából a főmenübe, a Magkatalógusból rendelés előtt visszalépés, valamint a társítás összeállításából a társításválasztó listára visszalépés. Sikeres magrendelés után a kilépőgomb Tovább. A konkrét célra mutató navigáció gombja viselheti a cél nevét, például Főmenü vagy Hirdetmények. A Folytatás név csak tényleges folytatást jelentsen, például mentett farm megnyitását. Vásárlásnál/rendelésnél a végrehajtó és a kilépő gomb egyértelműen különüljön el.

- Minden játékbeli szövegnél kerüld a szájbarágást és túlmagyarázást. Ne ismételd szöveggel azt, amit a felület, ikonok, számok vagy gombállapot már egyértelművé tesznek. A recepteknél elég a birtokolt/szükséges mennyiség és az inaktív elkészítőgomb; ne írj külön hiány- vagy készültségi mondatot.

- Minden lehelyezett, mozgatható tárgyat (a jövőben készülőket is) Bontóvassal veszünk vissza a Készletbe, majd onnan helyezünk le újra. Használd a `placed-items.ts` közös felvételi útvonalát; ne adj külön Felveszem/Üres láda felvétele gombot. A teli tárolók, dolgozó gépek és át nem vett termékek védelmét őrizd meg.

- Minden jelenlegi és új ablak/gomb kövesse a [közös arculati szabályzatot](docs/ablakok-es-gombok.md). A közös alapstílus forrása `src/dialogue-theme.css`; ne kizárólag kézzel felsorolt ablakcímekhez kösd az egységesítést. Vizuális módosításnál ellenőrizd a szabályzat teljes ablaklistáját, beleértve a beszélgetések és a boltok Vissza gombjait, illetve a névtelen figyelmeztetés gombjait is.

- Játékkiadásokhoz kövesd a [verziózási szabályzatot](docs/verziozas.md): egyetlen verzióforrás a `package.json`, látható szám a `src/version.ts`-ből, változáslista a `CHANGELOG.md`-ben, kiadási Git-címke. Verziószámot csak előzetes kérdés és kifejezett felhasználói jóváhagyás után emelhetsz; jóváhagyásig a módosításokat változatlan verziószámmal töltsd fel. Nem minden commit vagy deploy új kiadás. A mentésformátum verzióját ettől külön kezeld.

- A felhasználó kérésére a játékon belüli tesztmódok megszűntek. Ne készíts és ne tarts fenn párhuzamos látvány-, kertészeti vagy történeti próbamódot külön kérés nélkül. A módosítás a rendes játékban készüljön; ellenőrzése automatikus tesztben vagy elkülönített böngészőben történjen. Tesztadatoknál őrizd meg a `SaveStore.beginTest()` mentési védelmét; az aktív farmot vagy biztonsági másolatát tilos felülírni. A „test” fájlnév nem bizonyít külön tesztmódot: a közös Noah-vezérlő, a térkép és a Mara-rajzolás a rendes játék részei, eltávolítás előtt a tényleges használatot ellenőrizd.

- Minden megtermelt zöldség és gyümölcs egy darab elfogyasztásával 1 szívet tölt vissza. Ez a játék kezdetétől, szint- és küldetésfeltétel nélkül működik; a későbbi terményekre is automatikusan érvényes. A közös növény- és gyümölcsfa-nyilvántartás alapján kezeld az ehetőséget (`food.ts`), ne külön felsorolt kivételekkel. Hullott/túlérett gyümölcs nem ehető; teljes életerőnél az Eszem gomb nem jelenik meg.
- Minden átvehető postai levél vagy csomag érkezését a postaláda meglévő sárga zászlója jelzi. Ne készíts külön új jelzést egy új levéltípushoz. Átvétel után a jelzés csak akkor tűnjön el, ha sem levél, sem csomag nem vár átvételre.
- A történetarchívum csak átélt eseményt mutathat. Új mentésekben őrizd meg a felfedezések tényleges sorrendjét; régi mentések hiányzó időpontját ne találd ki. A normál játékba kerülő Noah-fejezetnél is őrizd meg ezt és a kezdettől működő ehetőséget.
- A vörösfenyőgyantát külön, Noah mellékelt előkészítő anyagával kell hordozóvá készíteni; nyers gyanta nem kerülhet közvetlenül a vizes főzetbe. A koncentrátumot csak a lehűlt keverékhez adjuk. Ezek a játékbeli kísérlet lépései, nem valós recept vagy természetben alkalmazható kezelés.

- A kivonatkészítés az eredeti Műhely valódi játékterében működjön, ugyanazzal a szobával és főhőssel; ne válts külön, újrarajzolt minijátékszobára. A felhasználó kérésére itt feltűnő animált célpont és rövid aktuális műveleti útmutató segíthet; ez nem engedély a történeti célok túlmagyarázására.
- A térkép a normál játékban is elérhető M-mel (nyitás/zárás), és szerepeljen az Irányításban. Jóváhagyott területnevek: Öregfák ligete, Déli erdő, Mocsár. A térképi neveket külön jóváhagyás nélkül ne cseréld fantázianevekre.

- A játékvilágban látható szövegek (kérdőjel, három pont, gondolat, táblafelirat, Zzzz, életerő-felirat) a közös `worldText()` útvonalon készüljenek (`src/world-text.ts`): natív HTML-betűk, a Phaser-pozíció, kameranagyítás és interakció megtartásával. Ne rajzold vissza őket a pixeles vászonba. A Phaser-mérési tartalék legalább négyszeres felbontású maradjon; a képernyőhöz rögzített címkék szintén valódi HTML/szöveget használjanak. Talajátmenettel ne takard ki a korábban rajzolt lombkoronát; a talaj és a fák külön gyorsítótárazott rétegek legyenek.
- Dekoráció elhelyezésekor a füves, festett ösvény nélküli átjárókat is hagyd szabadon, különösen az erdei pihenőpadtól a patakhídhoz vezető sávot. Ne csak a kirajzolt úthálózat alapján ellenőrizd a helyet.

- Minden jelenlegi és új bolt a közös `shop-conversation.ts` beszélgetési menüt használja: belépéskor nincs automatikus vásárlóablak, a pult elől E/kattintás indít beszélgetést. A történeti témák külön, feltételes gombok, a Vásárlás külön művelet; a napi mondatok megmaradnak. Az új boltos nevét, találkozási jelzőjét és esetleges alkatrész-szerepét a közös nyilvántartásban add meg; ne kapja meg véletlenül más szereplő témáját.

- Az új kertészkedés normál játékba emelésekor a meglévő `#gardening-skill` jártasságjelző arculatát és animációját őrizd meg (függőleges feltöltődés, számkiemelés, +pont-jelzés, mozdulatok és időzítés); a jobb oldalról balra kerül. A kertészeti teszt egyszerűbb külön jelzője csak ideiglenes próba, nem az éles megjelenés mintája.

- Minden szereplőtől történő tárgyátvétel kapjon átadási animációt a közös `showItemGift()` útvonalon (`material-gift.ts`). Sorrend: sikeres mentés, az átadást kísérő mondat, majd a játékos általi ablakbezárás után az animáció. Ne nyíljon vissza automatikusan a szereplő alapmondata/bolti menüje. Ez a műhelykulcsra és a jövőbeli ajándékokra is vonatkozik; más ablakra váltás törölje az elhalasztott átadást.

- Szedhető bokor teljes látható lombja maradjon minden ösvény és út festett felületén kívül, legalább kis füves hézaggal. Nem elég a középpontot ellenőrizni. Nem kerülhet fa, épület, tábla vagy más tárgy takarásába, és legalább egy oldalról gyalog megközelíthető legyen. Az összes szedhető bokrot együtt ellenőrizd út- vagy növényzetváltozáskor, ne csak az utoljára mozgatottat. Használd a `forageBushBounds()` / `forageBushOffPaths()` ellenőrzést, a fák teljes sziluettje pedig kerülje a bokrok fenntartott helyét. Áthelyezéskor a gyűjtési azonosító és a szedési előzmény megmaradjon. Közeli böngészős képen ellenőrizd az eredményt.

- Az első ágyás kijelölésére vezető + gombot Leo bemutatkozásának bezárása után, az aktív „Alakíts ki egy ágyást” cél alatt Naplóéhoz hasonló, meleg arany pulzáló kör jelezze. Ne világítson már teljesített cél mellett vagy a nyitott ablak alatt; kijelölés közben tűnjön el, csökkentett mozgásnál maradjon statikus.
- Az Esti napló minden bejegyzése egységes: `<strong>` fejléc, sortörés, normál szövegtörzs. A fejléc fogja össze a bejegyzés típusát, dátumát és tárgyát; új bejegyzés is ugyanazt a közös hozzáadó útvonalat használja.
- Mara új autóútja balról jobbra vezet a teljes látható pályán át. Az átadónál a füves rakodóhelyre húzódik le, majd visszasorol, nem fordul meg és nincs fordulóöböl. Sam előtt lelassít és megáll, a játékos felszabaduló útján folytatja. A jármű talajon elfoglalt és mozgás közben végigsöpört területét közösen ellenőrizd a próbában és a rendes játékban is. Az útba eső meglévő fákat fajta és méret megtartásával közeli helyre helyezd át.
- A közös tárgyátadási animáció rövid, finom csilingelést indítson. Kövesse a Menühangok beállítást, háttérben maradjon néma, hanghiba nem akadályozhatja a mentett tárgyat vagy az animációt.

- Semmilyen tárgy, növény vagy dekoráció nem állhat az ösvény/út festett felületén. A teljes látható alakot ellenőrizd, ne csak a középpontot; használd a közös `boundsOffPaths()` ellenőrzést. A szedhető növények maradjanak takarásmentesek és elérhetők. Az ütköző fákat helyezd át, ne ritkítsd ki miattuk az erdőt.

- Minden meglévő és jövőbeli fényforrás egyetlen összetartozó tárgy: a test, ablak/üveg, fényközép, fényudvar, talajfény, árnyék és felirat közös helyadatból és helyi eltolásokból származzon. Áthelyezés/méretezés ne hagyjon régi koordinátán részt. HTML-fény kamerakövetését a kirajzolás utáni végleges kameramátrixhoz kösd (`bindWorldLight()`), ne az update közbeni worldView-hoz. Mozgó kamera, nagyítás és éjszaka mellett is ellenőrizd a pontos illeszkedést. A tárgy részeinek és a környezetnek a takarása/rétegzése együtt legyen helyes; a sötétítés fölötti fényréteg ne emeljen előtérbe fizikailag takart tárgyrészt.

- Mara a fuvar után az áruval jobbra elhagyja a pályát, majd rögtön üresen visszatér a Faiskola melletti füves-kavicsos beállóba. A visszaúton is érvényes a gyalogosvédelem. Kiszáll, a díszbokrokhoz sétál és metszi őket; beszélgetéskor megáll, megszólítható. A parkoló autó vezetőülése üres. Az aznapi lezárt fuvar mentéséből a parkolás kifizetésismétlés nélkül álljon helyre. A beálló miatt érintett fákat fajta és méret megtartásával helyezd át.

- A térkép kövesse a világ minden módosítását: út, vízfolyás, épület, átkelő és játékos által kialakított ágyás változásakor frissítsd és ellenőrizd a térképet is. Lehetőleg ugyanabból a közös geometriai adatból készüljön a világ és a térkép, ne külön kézzel másolt nyomvonalból. A jelölők és feliratok a díszítő rajzok fölött maradjanak.
- Amíg nincs évszakváltás a játékban, a jobb felső HUD ne írjon évszaknevet. Új társítás neve se sugalljon konkrét évszakot; a még egyeztetett név nem engedély új társítás, mag vagy ár beépítésére.

- Mara nappal rövid pihenőkkel váltogassa a két díszbokor gondozását; a már nyírt forma ne állítsa le végleg, és betöltés után is folytassa. Sam közelsége a metszést ne szakítsa meg, beszélgetéskor szüneteljen. Éjszaka nem metsz: szabad útvonalon a tér felől a Faiskolába megy, az ajtónál eltűnik. Éjszakai mentés betöltésekor már bent marad; az üres autó a beállóban áll.

- Kertészkedési tartalombővítéskor a játékos megszerzett szintjét meg kell őrizni, de az előző legmagasabb szint fölötti munkát tilos rejtett pontként tárolni vagy új jutalmakra átváltani. A pontgyűjtés az aktuális tartalmi szinthatárnál megáll. Az első két kertészkedési szinthez 50–50 pont, minden további szinthez 30–30 pont kell, műveletenként 1 pont; egy egész ágyás beültetése is 1 művelet, nem 9. A közös `garden-progression.ts` szabályait és mentésmigrációját használd, új szinteknél is teszteld a többletpontok kizárását. Új növényhez a növekvő/kifejlett alak, termésikon, készlet, posta, eladás, ehetőség és mentéskezelés együtt készüljön.

- Minden támaszépítés (karó, bogyós támrendszer és jövőbeli támaszok) a közös `support` munkamozdulatot használja: Sam leguggol és rögzít. Ne egyszerű kézmozdulatot adj az új támaszokhoz. A támaszigényt az első növekedés és a rövidebb újraszedési ciklus előtt is érvényesítsd; a két napos újratermés nem kerülheti meg a feltételt.

- Minden gyűjtési útvonal a kosaras `harvest` munkamozdulatot használja (gaz, gyógynövény, bogyó, hullott gyümölcs, mag, termény, gyümölcsfa), és a Gyűjtés kiválasztását ne fordítsd `none`/üres kéz felszerelésre. A tényleges kézi műveleteket (vetés, evés, takarás) ne nevezd át gyűjtésre. Kézi eszköz méretezése/forgatása a közös `heldToolLayout()` fogási pontja körül történjen; a fogantyú munka közben is a tenyérben maradjon. Új eszköznél balra, jobbra, felfelé és lefelé is ellenőrizd a mozdulatot és a tényleges kiöntő/fej irányát.

- Azonos jellegű, egymáshoz csatlakozó gyalogösvények azonos névleges szélességűek legyenek; egy csomópontban ne maradjon hirtelen szélességugrás. A bolti bekötések a közös `SHOP_PATH_WIDTH` értéket használják. Útvonalváltoztatáskor a környező hordók, kosarak, cserepek és más dekorációk elhelyezését is ellenőrizd és igazítsd, külön kérés nélkül: teljes alakjuk maradjon szabadon és az ösvény mellett, a rajz és a gyorsítótárazott képkivágás együtt mozogjon.

- A gaz SEMMILYEN épület, kerítés vagy tárgy lehelyezését és építését nem akadályozhatja, most vagy a jövőben sem. Az építési akadálylisták a `placementDebris` / `placementDebrisAt` közös szűrését használják. A lerakott tárgy tényleges alakja alá kerülő gaz a `placement-weeds.ts` közös útvonalán eltűnik, jutalom és készletnövelés nélkül; a mellette maradó gaz megmaradhat. Új tárgytípushoz a közös lefedési nyilvántartást is egészítsd ki.
- A felismerhető anyag, illesztések, tartószerkezet, arányok és megfelelő tárgyköz minden új vagy átdolgozott épülethez és apró dekorációhoz alapkövetelmény; ehhez ne várj külön, tárgyankénti felhasználói kérést. A teljes környezetet képen ellenőrizd, ne csak az új részletet.

- Ágyás és ágyásjelölő mellett ne tarts fenn nagy, láthatatlan tiltókört vagy széles telekszéli sávot. A roncsokat a `junkArtworkBounds()` / `junkAreaOccupied()` látható tárgyméretével, a tavat a `pondOverlapsArea()` megrajzolt partvonalával ellenőrizd; a vetett árnyék nem építési akadály. A kerítésnél keskeny, 24 egységes perem elegendő. A szabad füves területet ne tiltsa a tárgy méretétől független általános sugár. Regressziós ellenőrzésben szerepeljen a roncs alatti/tó melletti rész és mind a négy telekszél.

- Karámkerítésnél a gyümölcsfa lombja és árnyéka nem lehelyezési akadály. Csak a kerítésvonal és a törzs kis talajszinti területe ütközhet; fa a kifutón belül is állhat, ha az útvonalak a törzset kikerülve járhatók. A lomb mögötti kerítést a fa takarja el a közös, talajhely szerinti mélységrendben. A kerítés körüli telekszéli sáv ne legyen szélesebb az ágyások 24 egységes pereménél; az előnézet és a mentés helyhatárai egyezzenek meg.

- Kerítéstervezésnél a játékos mozgása és a kameramozgás nem változtatja meg a lezárt tervet vagy a kattintással kiválasztott kaput. Ne indíts teljes farmmásolást és útvonalkeresést változatlan tervre képkockánként. Az ellenőrzés gyorsítótára a terv és a tényleges építési akadályok változását kövesse; a változatlan előnézetet ne rajzold újra. A kész karám kapuja az Állatgondozóból, díjmentesen, a kerítés és az állatok megőrzésével áthelyezhető.

- Új tárgy lehelyezése ne zárhassa tartósan ütközésbe Samet; a már mentett átfedésből kifelé lehessen sétálni, az akadályon áthaladás nélkül. Talajszinti ösvénynél a magasított ágyástábla helyett a tartóoszlop talajhelye számítson. Az anyaghiányt és a tényleges helyütközést eltérően jelezd, a szükséges/birtokolt mennyiség feltüntetésével.

- A farm telekhatára mentésenként a `farmBoundsFor(clearing.expansions)` közös függvényből származik. Mozgás, kamera, tárgylehelyezés, állatfuvar, térkép és mentésellenőrzés ne használjon helyette az eredeti telekre beégetett koordinátát. Az alap `farmBounds` változatlan; egyik mentés bővítése sem módosíthat globális telekhatárt.

- Farmkameránál ne csak gyorsítótárazott régiót vagy vásárlási jelzőt ellenőrizz: a tényleges Phaser-kamerahatárt és követési célpontot is vizsgáld. A változást valódi betöltés utáni folyamatos sétával ellenőrizd az eredeti telekről a bővítés külső széléig, a szándékos kamerás jelenetek megtartásával.

- Képkockánkénti rajzolásnál, takarási sorrendnél és mozgásnál ne hívj teljes `currentSnapshot()` / `host.read()` másolást csak helyadatokért. Élő, szűk adatlekérőt használj; a változatlan HUD-szöveget ne cseréld új szövegcsomópontra. Teljesítményváltozást normál sétával és futással is ellenőrizz.

- A Terményátadó férőhelye és rekeszpozíciói a mentett `SavedStand` felső/bal bővítéséből, a közös `marketCrateLayout()` útvonalon származzanak. Normál játékbeli felületnél, rakodásnál, tárolásnál vagy elszámolásnál ne égess be 9 rekeszt. Bővítéskor az áru fizikai rekeszhelyét, mennyiségét és a mentés visszatölthetőségét is ellenőrizd mindkét vásárlási sorrendben.
- Az új állatfajok a közös állattartási, ideiglenes eszközsávos és bolti útvonalat használják. Kecskék és juhok egy közös, négy férőhelyes istállóban is élhetnek; a saját berendezésüket fajonként ellenőrizd, a közös tárgyakat nem kell kétszer megvenni. A legelés és a gyapjú fejlődése mentett, napi állapot; ne csak újratöltéskor eltűnő dekoráció legyen.

- A földben fejlődő termést a növényen a talaj takarja: sárgarépából, retekből és minden későbbi hasonló növényből csak a valóságban is kilátszó felső rész jelenjen meg. Ne rajzolj teljes gyökeret/gumót a föld tetejére; a teljes termés külön tárgyikonon látható.

- A részletes, álló növényrajzot ne dolgozza fel újra a renderer képkockánként. Az ágyások külön talaj- és növényrétegét a `CachedBedArt` gyorsítótárazza; vizuális állapotváltozáskor frissüljön, kameramozgástól ne rajzolódjon újra. Nagyításkor őrizd meg a részleteket, távoli területen engedd el a textúrákat. Új növényrészleteknél normál sétával/futással és ágyásművelet utáni frissüléssel is ellenőrizd a teljesítményt.

- Az állattartó épületek/berendezések és álló kerítések rajzát gyorsítótárazd; a dinamikus kapu- és feltöltési rajz befejezéskor térjen vissza a képrétegre. A piszkos udvar, tető és magas alkatrészek ne vágódjanak le. Az automata és kézi itató minden napi/gondozási/felületi vizsgálata a közös `penHasFreshWater()` feltételt használja; az automata berendezés Bontóvasas felvétele az automata terméket adja vissza.
