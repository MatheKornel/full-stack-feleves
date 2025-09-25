## Program célja
Full-stack szofvterfejlesztés tárgy keretein belül egy REST API alkalmazás készítése

## Feladat leírása
A feladat egy 2D felülnézetes játékban található karakter lépéseinek ellenőrzése. A játékot egy mátrix reprezentálja, mint például az alábbi.
```
- - - - - - - -
- - - - C - - -
- - - - ¤ ¤ - -
- - - C - ¤ - -
- - - ¤ - ¤ - -
- █ ¤ ¤ - - - -
- ¤ ¤ ¤ ¤ ¤ ¤ -
- ¤ ¤ ¤ - - - -
- - - - - - - -

C → felszedhetó coin
█ → az irányított karakter
- → mező ahova lehet lépni
¤ → mező ahova nem lehet lépni mert felrobban
```
A kliens egy textarea-ból küldje el a teljes játékteret a backendnek. A játéktéren már legyen rajta a karakter (X) is. Egy inputmezőben, vesszővel elválasztva legyen benne utasítások sorozata, hogy hova lép a karakter, pl. F,J,F,J (fel, jobbra, fel, jobbra). A mintában megadott karakterhelyzetből kiindulva az FJFJ utasítást végrehajtva, a karakter az alsóbbik C (coin) mezőn fog állni.

A backend feladata a lépések validálása. Ha a lépések helyesek (nem lépünk robbanós mezőre), akkor a backend adja vissza a lépések végrehajtása után lévő játékteret. A felvett coin-okat számolja a rendszer és a felvett coin helyére . karakter kerüljön. A felvett coin-ok számát is adja vissza a backend. Ahonnan a karakter elmozdult, annak a mezőnek a helyére szintén . karakter kerüljön.

A kliens jelenítse meg a játékteret pl. táblázat segítségével. Ideális esetben az egyes típusú mezők helyére valamilyen kép betölthető, de ha csak a mezők különböző színekkel vannak megjelölve, az is elfogadható.

Ha a lépések között van olyan, aminek hatására robbanós mezőre lép a karakter, úgy adjon vissz a backend egy üzenetet, ami alapján a kliens csak egy bomba képet jelenítsen meg.

Egy lehetséges bemenet, lépéssorozat és kimenet:
```
BEMENET           |   KIMENET       
- - - - - - - -   |   - - - - - - - -
- - - - C - - -   |   - - - - C - - -
- - - - ¤ ¤ - -   |   - - - - ¤ ¤ - -
- - - C - ¤ - -   |   - - - █ - ¤ - -
- - - ¤ - ¤ - -   |   - - - ¤ - ¤ - -
- █ ¤ ¤ - - - -   |   - - ¤ ¤ - - - -
- ¤ ¤ ¤ ¤ ¤ ¤ -   |   - ¤ ¤ ¤ ¤ ¤ ¤ -
- ¤ ¤ ¤ - - - -   |   - ¤ ¤ ¤ - - - -
- - - - - - - -   |   - - - - - - - -

LÉPÉSEK: F,J,F,J
FELVETT COIN: 1 db
```

## Használt technológiák
- HTML
- CSS
- JavaScript
- ASP.NET
- REST API

## Mappa struktúra
```
full-stack-feleves/
├── BACKEND/
│ └── jateklepes_ellenorzo/
|      └── Program.cs
├── FRONTEND/
│ └── images/
| └── index.html
| └── main.js
| └── style.css
├── .gitignore
├── README.md
```
