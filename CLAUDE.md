# IPO Emprèn: normes del projecte

Eina web per al projecte emprenedor (RA4 i RA5) del mòdul IPO II de l'Institut Miquel Biada. La fan servir el professorat i l'alumnat (equips). L'usuari que hi treballa no sap programar: fes tu la feina tècnica i explica-la en paraules senzilles.

- **Com funciona cada peça:** `docs/COM-FUNCIONA.md`. Abans de tocar-ne una, llegeix-ne l'apartat; si en canvies el funcionament, actualitza'l.
- **Disseny:** `design/DESIGN.md`. Llegeix-lo abans de canviar l'aspecte.

## Com està fet
- **Tota l'aplicació és a `index.html`** (estils, menú, pàgines, revisió, notes, exemples). No hi ha cap pas de compilació: s'obre directament al navegador.
- `config.js`: configuració pública de Firebase i dominis de correu permesos (`biada.net`). No és secreta.
- `fbapi.js`: llibreria de Firebase ja empaquetada. **No s'edita.** Si mai es canvia, puja el número `?v=` a les dues línies d'`index.html`. Si canvies un arxiu de `fonts/`, `lib/` o `icons/`, canvia-li el nom (el navegador els guarda).
- **No carreguis res de servidors externs** (Google Fonts, CDN): si cal una llibreria nova, copia-la a `lib/`.
- `firestore.rules`: regles de seguretat de la base de dades. **Es publiquen soles amb el push**, com la web: no demanis a l'usuari que les enganxi a la consola de Firebase.
- Sense sessió iniciada, la web mostra un grup d'exemple amb 3 equips: serveix per provar els canvis.

## Peces clau d'`index.html`
- `SECS`: els blocs i apartats del menú (ordre, títols, criteris CA, activitats i com es calcula el progrés). Per moure o afegir apartats, es toca aquí.
- `GICONS` i les regles `[data-g="..."]`: icona i colors de cada bloc. Un bloc nou necessita totes dues coses.
- `VIEWS`: quina funció dibuixa cada pàgina. `render()` és el punt central que redibuixa la pantalla.
- `projName(t)`: el nom que es mostra de cada equip (el del projecte; si no n'hi ha, «Equip N»). Fes-lo servir en lloc de `t.name` als títols i llistes.
- `role`: `'prof'` o el número de l'equip. `profTeam`: l'equip que el professor està mirant.

## Si toques això, fes també això
- **Apartat nou amb dades pròpies:** afegeix-lo a `studentEditOk` i a `dataKeysOk` (regles), o l'alumnat no el podrà desar.
- **Pàgina o ruta nova amb sessió:** afegeix-la a la llista de `tests/smoke.cjs`.
- **`ACTS_DEFAULT` o `RUBS_DEFAULT`:** puja `evalV` (ara és 7) i adapta `evalMigrate()`, perquè els grups que ja existeixen rebin el canvi. Les rúbriques retirades van a `RUBS_OLD`.
- **Moure apartats o activitats:** revisa que la nota continuï comptant bé (`RUBRIC`, `G.acts`).
- **`isProf`, `isSub` o `subs`:** amplia `tests/rules/subs.mjs` (només s'executa a GitHub).
- **Administrador:** `FB_ADMIN` (`config.js`) i `isAdmin()` (regles) han de coincidir.
- **Rànquings:** mai hi surten notes; al de tot el centre, tampoc noms d'alumnes ni insígnies negatives.

## Normes de codi
- Tots els textos de la web, en **català**.
- Quan un text per a l'alumnat parla del docent, fes servir `PR()` (`PR('el')` → «el professor» / «la professora», també `'El'`, `'al'`, `'pel'`, `'del'`, `'n'`): es tria segons el nom de qui ha creat el grup o l'opció de «Configuració».
- Apartats tancats: l'alumnat **no els veu enlloc** si l'equip no hi ha treballat (`amagat(k)`); si hi ha treballat, els veu en només lectura.
- Escriu el codi com el que ja hi ha: funcions compactes, noms curts, comentaris breus en català.
- Seguretat: tot el text que ve de l'alumnat passa per `esc()`, les imatges per `imgSrc()`, els colors per `col()` i les dades d'equip que arriben de la xarxa per `shapeLike()`.
- Ha de funcionar en mòbil (hi ha regles `@media (max-width:620px)`).

## Disseny
- Els retocs van a la capa d'estils que toqui (Redisseny → Contrast → Apple Design, al final dels estils). «Apple Design» ha de quedar l'última perquè mani.
- El bàner de l'equip (`.tbanner`) sempre conserva els colors triats per l'equip.
- **No facis servir franges de color** a l'esquerra o a dalt de targetes o files: l'estat es mostra amb el fons o un punt de color.

## Comprovar i publicar
1. Prova el que has canviat **una vegada** amb el grup d'exemple, com a docent i com a equip; si afecta el disseny, també amb amplada de mòbil.
2. Passa `node tests/smoke.cjs` **una vegada, al final**: si falla, GitHub no publica la web. Si has tocat `cloudPush`, `stuPush`, `applyTeamDoc`, `claimRow` o les regles, passa també `node tests/desat.cjs` (la 4a prova i les marcades «informatiu» no la fan fallar).
3. No repeteixis proves que ja han passat ni comparis abans i després si no t'ho demanen. En canvis delicats (regles, desat, notes, migracions) o errors difícils de reproduir, comprova tot el que calgui.
4. `git pull --rebase`, commit amb un missatge curt en català (menys de 50 caràcters) i **push a `main` sense preguntar**, després de cada canvi que funcioni. Si hi ha conflictes, explica-ho en paraules senzilles abans de resoldre res. Si es baixa algun commit que no és teu, digues-ho.
5. Comprova amb `gh run list -R rehgix/IPO-Empren` que s'ha publicat bé. Si falla, mira `gh run view <id> --log-failed` i explica-ho en paraules senzilles.

## Connexió amb GitHub
- Es fa amb la integració de GitHub de Claude (usuari **rehgix**, repositori `rehgix/IPO-Empren`). **No demanis mai cap token ni cap clau**; si falta un permís, digues exactament on concedir-lo.

## Com actuar
- Fes el que es demana. Si veus altres millores, apunta-les al final i no les toquis.
- `index.html` és molt gran: busca amb grep i llegeix només el que necessitis. Fes servir un subagent només per a cerques àmplies, i porta'n el resum.
- Mostra el diff, no l'arxiu complet.
- No repeteixis el que ja s'ha decidit en aquesta sessió.
- Si canviem de tasca, proposa /compact o una sessió nova.
- Respostes curtes per defecte.
