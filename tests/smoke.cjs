// Revisió automàtica de la web. S'executa sola a GitHub abans de publicar: si falla, la web no es publica.
// Obre totes les pàgines amb el grup d'exemple (vista del professor i de cada equip), en ordinador i en mòbil, i comprova que:
//   1) no hi ha cap error de programa, 2) cap pàgina se surt de la pantalla, 3) cap pàgina queda buida,
//   4) no es demana res a servidors externs (lletres, llibreries...).
// També obre el tauler del professor, la configuració i les còpies de seguretat amb un Firebase de mentida (tests/mock-fb.js).
// Per passar-la a mà: node tests/smoke.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), ORIGIN = 'https://ipo.test/';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.woff2': 'font/woff2', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const fails = [], fail = (where, what) => { fails.push(where + ' → ' + what); };

async function open(browser, width, cloud) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const st = { where: 'inici' };
  page.on('pageerror', e => fail(`${width}px ${st.where}`, 'error de programa: ' + String(e).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error') fail(`${width}px ${st.where}`, 'error a la consola: ' + m.text().slice(0, 300)); });
  await page.route('**/*', route => {
    const url = route.request().url();
    if (!url.startsWith(ORIGIN)) { if (!/^(data|blob|about):/.test(url)) fail(`${width}px ${st.where}`, 'petició a un servidor extern: ' + url.slice(0, 120)); return route.abort(); }
    let rel = decodeURIComponent(url.slice(ORIGIN.length).split(/[?#]/)[0]) || 'index.html';
    if (rel === 'config.js' && !cloud) return route.fulfill({ body: '', contentType: TYPES['.js'] }); // sense configuració: grup d'exemple
    if (rel === 'fbapi.js' && cloud) rel = 'tests/mock-fb.js';
    const file = path.join(ROOT, rel);
    if (!file.startsWith(ROOT) || !fs.existsSync(file)) { fail(`${width}px ${st.where}`, 'arxiu que no existeix: ' + rel); return route.fulfill({ status: 404, body: '' }); }
    return route.fulfill({ body: fs.readFileSync(file), contentType: TYPES[path.extname(file)] || 'application/octet-stream' });
  });
  return { page, st };
}
// Comprovacions d'una pàgina ja dibuixada
async function check(page, width, where) {
  const r = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, text: document.querySelector('#view').innerText.trim().length }));
  if (r.over > 1) fail(`${width}px ${where}`, `la pàgina se surt de la pantalla (${r.over} px)`);
  if (r.text < 20) fail(`${width}px ${where}`, 'la pàgina ha quedat buida');
}

(async () => {
  const browser = await chromium.launch();
  let pages = 0;
  for (const width of [1280, 390]) {
    // 1) Grup d'exemple: totes les pàgines del professor i de cada equip
    const { page, st } = await open(browser, width, false);
    await page.goto(ORIGIN + 'index.html'); await page.waitForSelector('#tabs [data-tab]', { state: 'attached' });
    const roles = await page.evaluate(() => [...document.querySelector('#roleSel').options].map(o => o.value));
    if (roles.length < 2) fail(`${width}px`, 'no hi ha equips d\'exemple');
    for (const role of roles) {
      await page.evaluate(v => { const s = document.querySelector('#roleSel'); s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); }, role);
      await page.waitForTimeout(150);
      const tabs = await page.evaluate(() => [...document.querySelectorAll('#tabs [data-tab]')].map(b => b.dataset.tab));
      if (tabs.length < 5) fail(`${width}px ${role}`, 'falten apartats al menú');
      for (const t of tabs) {
        st.where = (role === 'prof' ? 'professor' : 'equip ' + (Number(role) + 1)) + ' / ' + t;
        await page.evaluate(t => document.querySelector(`#tabs [data-tab="${t}"]`).click(), t);
        await page.waitForTimeout(120);
        await check(page, width, st.where); pages++;
      }
    }
    await page.close();
    // 2) Amb sessió (Firebase de mentida): tauler, configuració i còpies de seguretat
    const c = await open(browser, width, true);
    await c.page.addInitScript(() => { try { localStorage.setItem('ipoBk:prof@biada.net', JSON.stringify({ seen: true, on: false, ask: 2, askAt: Date.now() })); } catch (e) {} });
    for (const [hash, name] of [['', 'tauler del professorat'], ['#config', 'configuració general'], ['#copies', 'còpies de seguretat'], ['#substituts', 'substituts'], ['#codi=ABCDEFGHJKMN', 'fer servir un codi de substitució'], ['#g=g1', 'grup amb sessió']]) {
      c.st.where = name;
      await c.page.goto(ORIGIN + 'index.html' + hash); await c.page.waitForTimeout(1200);
      await check(c.page, width, name); pages++;
    }
    await c.page.close();
    // 3) Alumnat: un alumne que ja és d'un equip ha d'entrar directament (i quedar apuntat a l'equip); un de nou ha de veure la llista d'equips
    for (const [user, name] of [[{ uid: 's1', email: 'alu@biada.net', name: 'ALU PROVA GARCIA' }, 'alumne amb equip'], [{ uid: 's9', email: 'nou@biada.net', name: 'Nou Alumne' }, 'alumne sense equip']]) {
      const a = await open(browser, width, true); a.st.where = name;
      await a.page.addInitScript(u => { try { localStorage.setItem('mockUser', JSON.stringify(u)); } catch (e) {} }, user);
      await a.page.goto(ORIGIN + 'index.html#g=g1'); await a.page.waitForTimeout(3500);
      const r = await a.page.evaluate(() => ({ stu: document.body.classList.contains('is-student'), msg: document.body.classList.contains('cloud-msg'), join: document.querySelectorAll('[data-join]').length, row: /"uid":"s1"/.test(String((DB['groups/g1/teams/t1'] || {}).members)), txt: document.querySelector('#view').innerText.slice(0, 80) }));
      if (user.uid === 's1' && (!r.stu || r.msg)) fail(`${width}px ${name}`, 'no entra a la pàgina del seu equip: ' + r.txt);
      if (user.uid === 's1' && !r.row) fail(`${width}px ${name}`, 'no queda apuntat a la fitxa de l\'equip');
      if (user.uid === 's9' && !r.join) fail(`${width}px ${name}`, 'no surt la llista d\'equips per triar: ' + r.txt);
      await check(a.page, width, name); pages++;
      await a.page.close();
    }
    // 4) Substitut: el professor crea un codi; un altre docent el fa servir i entra al grup com a docent; en caducar, ja no hi entra
    { const a = await open(browser, width, true); a.st.where = 'substitució';
      await a.page.addInitScript(() => { try { localStorage.setItem('ipoBk:prof@biada.net', JSON.stringify({ seen: true, on: false, ask: 2, askAt: Date.now() })); } catch (e) {} });
      const obre = async (u, h) => { await a.page.goto(ORIGIN + 'lib/qrcode.js'); await a.page.evaluate(([u, db]) => { localStorage.setItem('mockUser', JSON.stringify(u)); localStorage.setItem('mockDB', db); }, [u, db]); await a.page.goto(ORIGIN + 'index.html' + h); await a.page.waitForTimeout(1500); };
      let db = '{}'; const desa = async () => { db = await a.page.evaluate(() => JSON.stringify(DB)); };
      const P = { uid: 'u1', email: 'prof@biada.net', name: 'Sergi Prova' }, S = { uid: 'u7', email: 'subst@biada.net', name: 'Berta Substituta' };
      await obre(P, '#substituts');
      await a.page.evaluate(() => { const d = new Date(Date.now() + 5 * 864e5); document.querySelector('#sbT').value = d.toISOString().slice(0, 10); document.querySelector('#sbN').value = 'Aneu per l\'apartat del Canvas.\nDubtes: departament de FOL.'; document.querySelector('#scGo').click(); }); await a.page.waitForTimeout(600); if (process.env.SHOT) await a.page.screenshot({ path: `${process.env.SHOT}/codi-${width}.png`, fullPage: true });
      await check(a.page, width, 'codi creat'); pages++;
      const code = await a.page.evaluate(() => (Object.keys(DB).find(k => k.startsWith('subs/')) || '').slice(5));
      if (!/^[A-Z2-9]{12}$/.test(code)) fail(`${width}px substitució`, 'no s\'ha creat el codi');
      await desa(); await obre(S, '#codi=' + code); await a.page.click('#sbGo'); await a.page.waitForTimeout(1200);
      if (process.env.SHOT) await a.page.screenshot({ path: `${process.env.SHOT}/tauler-${width}.png` });
      await check(a.page, width, 'tauler del substitut'); pages++;
      if (!(await a.page.$('.gcard[data-gid="g1"]'))) fail(`${width}px substitució`, 'el grup no surt al tauler del substitut');
      // Un apartat obert amb dates i la resta tancats, perquè el resum tingui contingut
      await a.page.evaluate(() => { const g = DB['groups/g1'], c = JSON.parse(g.cfg || '{}'), d = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10); c.accV = 1; c.access = { idea: { state: 'open', from: '', due: d(2), until: d(4) }, lean: { state: 'closed', from: d(3) } }; g.cfg = JSON.stringify(c); });
      await desa(); await obre(S, '#g=g1'); const r = await a.page.evaluate(() => ({ prof: document.body.classList.contains('is-prof'), bar: /Substitució/.test(document.querySelector('#tbGrp').innerText), nota: /Aneu per l'apartat del Canvas/.test(document.querySelector('#view').innerText), resum: /Què estan treballant/.test(document.querySelector('#view').innerText), profs: DB['groups/g1'].profs.join() }));
      if (!r.prof || !r.bar) fail(`${width}px substitució`, 'el substitut no entra al grup com a docent');
      if (!r.nota || !r.resum) fail(`${width}px substitució`, 'no surt el resum amb la nota per al substitut');
      if (r.profs !== 'prof@biada.net') fail(`${width}px substitució`, 'el substitut ha quedat a la llista de professors: ' + r.profs);
      if (process.env.SHOT) await a.page.screenshot({ path: `${process.env.SHOT}/grup-${width}.png` });
      await check(a.page, width, 'grup del substitut'); pages++;
      await a.page.evaluate(() => document.querySelector('.sbks [data-pk]').click()); await a.page.waitForTimeout(300);
      if (!(await a.page.$('.rlayout'))) fail(`${width}px substitució`, 'tocar un apartat del resum no obre la revisió');
      // Notes en Excel
      await a.page.evaluate(() => document.querySelector('[data-ptab="qualificacio"]').click()); await a.page.waitForTimeout(300);
      const dl = a.page.waitForEvent('download', { timeout: 8000 }).catch(() => null); await a.page.evaluate(() => document.querySelector('#qXls').click()); const d = await dl;
      if (!d) fail(`${width}px notes`, 'no es baixa l\'Excel de notes'); else if (process.env.SHOT) { console.log(d.suggestedFilename()); await d.saveAs(`${process.env.SHOT}/notes-g1.xlsx`); }
      await a.page.evaluate(c => { DB['subs/' + c].to = Date.now() - 1; }, code); await desa(); await obre(S, '#g=g1');
      if (!/ha acabat/.test(await a.page.evaluate(() => document.querySelector('#view').innerText))) fail(`${width}px substitució`, 'un codi caducat encara deixa entrar');
      await a.page.close(); }
  }
  await browser.close();
  if (fails.length) { console.error(`\nREVISIÓ FALLADA: ${fails.length} problemes\n` + [...new Set(fails)].slice(0, 40).map(f => ' ✗ ' + f).join('\n')); process.exit(1); }
  console.log(`Revisió correcta: ${pages} pàgines comprovades (ordinador i mòbil), sense errors.`);
})().catch(e => { console.error('La revisió no s\'ha pogut executar:', e); process.exit(1); });
