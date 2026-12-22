# IPO Emprèn · DESIGN.md

Referència fixa de disseny. Tota pantalla nova o redissenyada l'ha de complir. Si una decisió la contradiu, primer es canvia aquest document.

## Sector i públic
- **Sector:** eina web educativa per a FP (mòdul IPO II, projecte emprenedor RA4 i RA5).
- **Públic:** professorat (tauler, revisió, notes; sovint a l'ordinador) i alumnat de cicles de 16 a 20 anys (treball en equip; sovint al mòbil o Chromebook).
- **To:** de feina, clar i proper. Ha de semblar una eina professional, no un joc infantil ni una web corporativa.

## Les 10 referències (visitades el 15/12/2026)

| # | Web | URL | Què destaca | Captura |
|---|-----|-----|-------------|---------|
| 1 | Brilliant | https://brilliant.org | Blanc pur, botons en píndola, molt d'aire | `refs/01-brilliant.jpg`, `refs/01-brilliant-375.jpg` |
| 2 | Duolingo | https://www.duolingo.com | Un sol color de marca, botons grossos i tàctils | `refs/02-duolingo.jpg` |
| 3 | Khan Academy | https://www.khanacademy.org | Interfície de producte densa però llegible | `refs/03-khanacademy.jpg` |
| 4 | Panorama Education | https://www.panoramaed.com | Fons paper càlid, títols serif, verd com a acció | `refs/04-panorama.jpg`, `refs/04-panorama-375.jpg` |
| 5 | Shillington | https://www.shillingtoneducation.com | Tipografia gegant, gairebé tot blanc i negre | `refs/05-shillington.jpg` |
| 6 | ClassDojo | https://www.classdojo.com | Rols clars (docent, alumne…) com a primera decisió | `refs/06-classdojo.jpg`, `refs/06-classdojo-375.jpg` |
| 7 | Kahoot! | https://kahoot.com | Color fort per categoria, energia | `refs/07-kahoot.jpg` |
| 8 | Seesaw | https://web.seesaw.me | Lletra Lexend, pensada per a la lectura | `refs/08-seesaw.jpg` |
| 9 | Edpuzzle | https://edpuzzle.com | Fons gairebé blanc, icones de colors plans, un sol botó blau | `refs/09-edpuzzle.jpg` |
| 10 | Stanford d.school | https://dschool.stanford.edu | Editorial, fons trencat, lletra fina | `refs/10-dschool.jpg` (la pàgina no es va acabar de dibuixar) |

**Segona ronda (apps de feina modernes, 15/12/2026):** les primeres 3 maquetes (Llum, Paper i Taulell) no van agradar perquè «no semblen d'una app moderna». S'hi afegeixen:

| # | Web | URL | Què destaca | Captura |
|---|-----|-----|-------------|---------|
| 11 | Attio | https://attio.com | App de gestió clara i compacta: lletra petita i precisa, vores grises fines, botó negre amb radi de 10 px | `refs/11-attio.jpg` |
| 12 | Raycast | https://www.raycast.com | Panells flotants, dreceres de teclat visibles (⌘K), molta profunditat | `refs/12-raycast.jpg` |
| 13 | Linear | https://linear.app | Mode fosc, llistes agrupades per estat, icones d'estat rodones | `refs/13-linear.jpg` |
| 14 | Granola | https://www.granola.ai | App moderna amb finestres d'app dins la pàgina, botons en píndola | `refs/14-granola.jpg` |

No s'ha pogut capturar Quizlet (la web va bloquejar el navegador, error 403), i per això s'ha fet servir Edpuzzle.

## Fitxes d'anàlisi

**1. Brilliant**
- Estructura: menú en una càpsula flotant, títol centrat, dos botons de rol i, a sota, una fila de targetes inclinades que fan d'imatge.
- Tipografia: CoFo Robert, 54 px i pes 500 als títols; CoFo Brilliant, 18 px, als textos. Molt contrast de mida, poc de pes.
- Colors: blanc #FFFFFF, negre #000 i text secundari al 40 % de negre; un sol verd viu per a l'acció principal.
- Espais: marges molt generosos, una idea per pantalla. A 375 px les targetes passen a una tira horitzontal.

**2. Duolingo**
- Estructura: una sola columna centrada, la mascota a dalt i dos botons a sota.
- Tipografia: «feather» i «duolingo-sans», 700, arrodonides. Els títols de 32 a 48 px.
- Colors: verd #58CC02 dominant, gris #4B4B4B per al text, blanc de fons.
- Espais: molt d'aire al voltant d'un únic missatge. Botons amples amb vora inferior gruixuda que fa de «relleu».

**3. Khan Academy**
- Estructura: barra superior amb cerca, bàners plegables i blocs de dues columnes (text + acció).
- Tipografia: Plus Jakarta Sans 700 als títols (42 px), Lato/Helvetica Neue de 14 px al text: és una eina, no un cartell.
- Colors: tinta #21242C, blau-lila #1865F2 per a l'acció, fons blanc i blau molt clar #EBF1FD als botons secundaris.
- Espais: densitat mitjana, radi de 8 px. Pensada per tornar-hi cada dia.

**4. Panorama Education**
- Estructura: menú fosc, títol gran a l'esquerra i foto a la dreta, xifres dins de cercles grans.
- Tipografia: Platypi (serif) per als títols, Proxima Nova per al text. El serif dona confiança sense ser antic.
- Colors: fons paper #F8F4E9, tinta #111, verd #5FCB73 per a l'acció.
- Espais: formes molt arrodonides (gairebé cercles), blocs amplis; a 375 px el títol continua sent el protagonista.

**5. Shillington**
- Estructura: logotip en un cercle negre, titular a tota l'amplada i un collage d'imatges a sota.
- Tipografia: Universal Sans Display, 80 px, pes 400: la mida fa tota la feina, no el gruix.
- Colors: blanc i negre #212121; color fort (magenta) només a les imatges.
- Espais: alineació estricta a l'esquerra, radi de 2 px, cap decoració.

**6. ClassDojo**
- Estructura: titular centrat i, just a sota, cinc targetes de rol (Docent, Família, Alumne…) per triar per on començar.
- Tipografia: Melun 600 als títols (52 px), Ginto al text.
- Colors: tinta violeta fosca #2C2A50, fons blanc, il·lustracions de colors plans.
- Espais: cada rol té la seva targeta amb molt d'aire. A 375 px tot és una columna i el botó ocupa tota l'amplada.

**7. Kahoot!**
- Estructura: barra de productes amb pastilles de color, i plans en columnes amb capçalera acolorida.
- Tipografia: Montserrat 700-800, molt compacta.
- Colors: lila #46178F dominant i un color per producte. Energètic però carregat.
- Espais: densitat alta. Bona idea: un color per categoria; mala idea: massa coses alhora.

**8. Seesaw**
- Estructura: foto gran dins d'un marc de color i el titular a sota.
- Tipografia: Lexend a tot arreu (títols de 48 px, text de 18 px): és una lletra feta per llegir millor.
- Colors: lila #330072 al text dels títols i un lila més clar de fons.
- Espais: text gran i còmode, marges amplis.

**9. Edpuzzle**
- Estructura: titular centrat, icones de producte escampades al voltant i un sol botó.
- Tipografia: GT Pressura 700 (48 px) amb text de 24 px.
- Colors: fons quasi blanc #EEEEEE/#FAF9F7, text #434649, botó blau #0C70EB; les icones fan servir taronja, lila, verd i rosa plans.
- Espais: molt d'aire, radi de 4 px, cap ombra.

**10. Stanford d.school**
- Estructura: logotip centrat, menú en un botó de quatre punts, contingut a pantalla completa.
- Tipografia: GT America 300 (fina) per al text i Signifier (serif) per als títols.
- Colors: fons trencat #FCFCF7 i tinta oliva fosca #1F1C06.
- Espais: editorial, molt d'aire. Botons en píndola amb vora fina.

## Síntesi: què fan les millors
1. **Una sola acció principal per pantalla**, d'un color fort i únic (verd, blau o negre). La resta de botons són neutres.
2. **El text mana**: títols grans (40-80 px a la portada, 24-32 px a les eines) amb pes mitjà, i text de 16-18 px.
3. **Fons blanc o paper** i un sol color de marca. El color es reserva per a l'acció i l'estat.
4. **Rols clars**: qui ets (docent o alumne) canvia el que veus.
5. **Les eines del dia a dia (Khan) són més denses** que les portades: llistes, files i barres de progrés, no targetes gegants.
6. **Cap web bona posa quatre caixes de xifres en fila**: les xifres van dins del text, en un cercle o al costat del que expliquen.

## Regles de disseny fixes
- **Tipografia:** una sola família sense serif per a tota la interfície (Geist), servida des de la mateixa web (`fonts/`). Text de 16 px, mai menys de 13 px; títols de pàgina de 28-36 px.
- **Color:** fons blanc o paper; **un** color d'acció; colors d'estat fixos (verd = correcte, blau = enviat, groc = editant, vermell = a millorar, gris = sense començar).
- **Espaiat:** escala de 4 px (4, 8, 12, 16, 24, 32, 48, 64).
- **Radis:** botons i camps de 10-12 px o en píndola; targetes de 16-24 px.
- **Botons:** plans, sense brillantor; el principal amb el color d'acció, els altres amb vora fina.
- **Targetes:** vora finíssima (1 px, molt clara) i, com a molt, una ombra suau. Mai una franja de color a dalt o al costat.
- **Icones:** de línia (SVG), mai emojis.
- **Moviment:** transicions curtes (150-250 ms) en passar per sobre; les finestres entren i surten amb la molla de la capa «Apple Design» (uns 400 ms). Res que es mogui sol.
- **Efecte vidre:** sí, a menús i finestres flotants (fons translúcid i desenfocat). El text s'hi ha de llegir bé, i no es posa un vidre a sobre d'un altre.
- **Mòbil:** tot ha de funcionar a 375 px, amb zones de toc de 44 px.

## Prohibicions (aspecte de disseny d'IA)
- La lletra **Inter**.
- **Degradats morats** o morat-blavós genèric.
- **Botons brillants** (resplendor, neó).
- Títols **serif amb una paraula en cursiva**.
- **Quatre targetes de xifres una al costat de l'altra.**
- Targetes amb **franja de color** a dalt o al costat.
- Graelles de 3 targetes idèntiques, icones dins de cercles de color, **emojis com a icones**, ombres difuses per tot arreu, i shadcn/ui amb l'aspecte per defecte.

## Disseny escollit
**Contrast** (aplicat el 16/12/2026): menú lateral fosc (#17181B), fons #F6F6F4, targetes blanques amb vora fina i taronja (#F5A00F) per al que està seleccionat. El bàner de l'equip conserva els colors de l'equip. A sobre hi va la capa **Apple Design**: resposta en prémer, molla a les finestres i menús translúcids.
