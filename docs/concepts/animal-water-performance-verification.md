# Automata itatók és az állattartó rész ellenőrzése — 2026-12-05

- Teljes ellenőrzés: 120 tesztfájl, 785 sikeres teszt; production build sikeres.
- Védett böngészős tesztmentés (`SaveStore.beginTest()`), a játékos farmjának módosítása nélkül.
- Gazdaudvar: tyúkitató 180 gold, közös kecske/juh itató 280 gold. A kecske fülön csak a nagyállatos változat szerepel; mindkét termék bolti leírása jelzi a hétnapos feltöltést.
- Vásárlás, normál itató felvétele, automata lehelyezése: összesen 460 gold; a régi nagy itató megmarad a Készletben. Mentés visszaolvasható. A felvett automata a saját termékeként kerül vissza, ezt regressziós teszt ellenőrzi.
- 10. napon lehelyezett automata: 10. nap 7 nap víz, 16. nap 1 nap víz, 17. nap üres. Kézi feltöltés után ismét 7 nap. Korábbi rátöltés is megengedett. A normál itatók továbbra is naponta feltöltendők. Az állatgondozó vízfeltöltő gombja megmarad, tele tartálynál inaktív.
- A függőleges vízszintjelző naponta csökken; kiürüléskor a tálca vízrajza is eltűnik. A napi váltás a gyorsítótárazott rajzot is frissíti.
- Mozgó kapu és eleségfeltöltés közben élő Graphics, végállapotban RenderTexture. Sétával és futással be- és kilépés a kifutóból billentyűzetes böngészős próbával ellenőrizve.

## Rajzolási mérés

Azonos, négy nagyállatos, teljesen berendezett tesztkarám, 4 másodperces Chromium CPU-profil. A környezet szoftveres SwiftShader renderert használ, ezért ezek nem a játékos gépének FPS-adatai.

| Mért rajzolási rész | Előtte | Utána |
| --- | ---: | ---: |
| Épületek és berendezések / képkocka | 3,64 ms | 0,01 ms |
| Kerítések / képkocka | 3,68 ms | 0,42 ms |
| Együtt | 7,32 ms | 0,43 ms |

A változatlan alakok sokszög-feldolgozásának költsége ezen a mérési ponton körülbelül 94%-kal csökkent. Ez részfeladatmérés; nem állítja, hogy minden gépen minden szaggatás megszűnt. Az állatok élő mozgása megmaradt. A textúraméret a GPU korlátjához igazodik nagy kifutónál is.

## Képek

- [Automata nagy itató](automatic-grazer-trough.png)
- [Automata tyúkitató](automatic-hen-drinker.png)
- [Tele tartály](automatic-water-level-day-10.png)
- [Utolsó napi vízszint](automatic-water-level-day-16.png)
- [Üres tartály](automatic-water-level-day-17.png)
- [Állatgondozó](automatic-water-care-status.png)
- [Gazdaudvar](automatic-trough-shop.png)
