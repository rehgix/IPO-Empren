// Prova de les regles de seguretat dels codis de substitució, amb l'emulador de Firestore (no toca cap dada real).
// S'executa sola a GitHub abans de publicar: si falla, no es publica res.
import { initializeTestEnvironment, assertSucceeds as si, assertFails as no } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, getDocs, collection, query, where, Timestamp } from 'firebase/firestore';
import fs from 'fs';
const env = await initializeTestEnvironment({ projectId: 'demo-ipo', firestore: { rules: fs.readFileSync('firestore.rules', 'utf8') } });
const H = 36e5, now = Date.now(), exp = Timestamp.fromMillis(now + 200 * 24 * H), CODE = 'ABCDEFGHJKMN', FUT = 'FUTURFUTUR22', EVIL = 'EVILEVILEV22';
const db = u => env.authenticatedContext(u, { email: u + '@biada.net', email_verified: true }).firestore();
const [prof, sub, alt, alu, coprof] = ['prof', 'sub', 'alt', 'alu', 'coprof'].map(db);
const out = env.authenticatedContext('fora', { email: 'fora@gmail.com', email_verified: true }).firestore();
const code = o => ({ uid: 'prof', by: 'prof@biada.net', byName: 'Prof', gids: ['g1'], from: now - H, to: now + 24 * H, at: now, used: '', usedName: '', usedAt: 0, expiresAt: exp, ...o });
const raw = f => env.withSecurityRulesDisabled(c => f(c.firestore()));
await raw(async d => {
  for (const g of ['g1', 'g2']) await setDoc(doc(d, 'groups', g), { name: g, owner: 'prof', profs: ['prof@biada.net', 'coprof@biada.net'], join: false, teamIds: ['t1'], w: {}, expiresAt: exp });
  await setDoc(doc(d, 'groups/g1/teams/t1'), { name: 'E1', members: '[]', data: {}, expiresAt: exp });
  await setDoc(doc(d, 'groups/g1/teams/t1/prof/grades'), { v: '{}' });
  await setDoc(doc(d, 'groups/g1/members/alu'), { email: 'alu@biada.net', team: 't1' });
  await setDoc(doc(d, 'profs/prof@biada.net'), { email: 'prof@biada.net' });
  await setDoc(doc(d, 'profs/coprof@biada.net'), { email: 'coprof@biada.net' });
});
let n = 0, bad = 0; const t = async (nom, p) => { n++; try { await p; console.log('OK    ' + nom); } catch (e) { bad++; console.log('FALLA ' + nom + ' → ' + e.message); } };
const use = u => ({ used: u + '@biada.net', usedName: u, usedAt: now }), lnk = c => ({ code: c, at: now, expiresAt: exp });
const S = 'groups/g1/subst/', T1 = 'groups/g1/teams/t1', GR = T1 + '/prof/grades';
// Crear
await t('un alumne no pot crear codis', no(setDoc(doc(alu, 'subs', EVIL), code({ uid: 'alu', by: 'alu@biada.net' }))));
await t('no es pot crear un codi en nom d\'un altre', no(setDoc(doc(coprof, 'subs', EVIL), code())));
await t('no val un codi curt', no(setDoc(doc(prof, 'subs', 'ABC'), code())));
await t('el professor crea un codi', si(setDoc(doc(prof, 'subs', CODE), code())));
await t('i un altre que comença més endavant', si(setDoc(doc(prof, 'subs', FUT), code({ from: now + H, note: 'Hola' }))));
// Llistar
await t('ningú no pot llistar tots els codis', no(getDocs(collection(alu, 'subs'))));
await t('ni els codis d\'un professor', no(getDocs(query(collection(alu, 'subs'), where('uid', '==', 'prof')))));
await t('el professor llista els seus', si(getDocs(query(collection(prof, 'subs'), where('uid', '==', 'prof')))));
// Abans de fer servir el codi
await t('sense codi, el substitut no veu el grup', no(getDoc(doc(sub, 'groups/g1'))));
await t('sense haver-lo fet servir, no es pot apuntar al grup', no(setDoc(doc(sub, S + 'sub@biada.net'), lnk(CODE))));
await t('un compte de fora no el pot fer servir', no(updateDoc(doc(out, 'subs', CODE), { used: 'fora@gmail.com', usedName: '', usedAt: now })));
await t('no es pot posar el correu d\'un altre', no(updateDoc(doc(alt, 'subs', CODE), use('sub'))));
await t('ni canviar les dates o els grups en fer-lo servir', no(updateDoc(doc(sub, 'subs', CODE), { ...use('sub'), gids: ['g1', 'g2'] })));
// Fer-lo servir
await t('el substitut fa servir el codi', si(updateDoc(doc(sub, 'subs', CODE), use('sub'))));
await t('una segona persona ja no pot', no(updateDoc(doc(alt, 'subs', CODE), use('alt'))));
await t('i no es pot apuntar al grup amb el codi d\'un altre', no(setDoc(doc(alt, S + 'alt@biada.net'), lnk(CODE))));
await t('el substitut s\'apunta al grup', si(setDoc(doc(sub, S + 'sub@biada.net'), lnk(CODE))));
await t('no es pot apuntar a un grup que no és al codi', no(setDoc(doc(sub, 'groups/g2/subst/sub@biada.net'), lnk(CODE))));
await t('el substitut troba els seus codis', si(getDocs(query(collection(sub, 'subs'), where('used', '==', 'sub@biada.net')))));
// Què pot fer
await t('veu el grup', si(getDoc(doc(sub, 'groups/g1'))));
await t('veu la llista d\'equips', si(getDocs(collection(sub, 'groups/g1/teams'))));
await t('veu l\'alumnat', si(getDocs(collection(sub, 'groups/g1/members'))));
await t('posa notes', si(setDoc(doc(sub, GR), { v: '{"a":1}' })));
await t('obre apartats (desa el grup)', si(updateDoc(doc(sub, 'groups/g1'), { w: { idea: { f: 0, u: 1 } } })));
// Què no pot fer
await t('no pot esborrar el grup', no(deleteDoc(doc(sub, 'groups/g1'))));
await t('no es pot afegir a la llista de professors', no(updateDoc(doc(sub, 'groups/g1'), { profs: ['prof@biada.net', 'coprof@biada.net', 'sub@biada.net'] })));
await t('no pot canviar el propietari', no(updateDoc(doc(sub, 'groups/g1'), { owner: 'sub' })));
await t('no pot allargar la substitució', no(updateDoc(doc(sub, 'subs', CODE), { to: now + 9999 * H })));
await t('no veu l\'altre grup', no(getDoc(doc(sub, 'groups/g2'))));
await t('no pot crear codis', no(setDoc(doc(sub, 'subs', EVIL), code({ uid: 'sub', by: 'sub@biada.net' }))));
// Alumnat i altres docents
await raw(d => setDoc(doc(d, 'subs', 'ALUMNEALUMNE'), code({ used: 'alu@biada.net' })));
await t('un alumne del grup no pot fer de substitut encara que tingui un codi', no(setDoc(doc(alu, S + 'alu@biada.net'), lnk('ALUMNEALUMNE'))));
await t('l\'alumne continua veient el seu equip', si(getDoc(doc(alu, T1))));
await t('i no pot escriure notes', no(setDoc(doc(alu, GR), { v: 'x' })));
await t('un docent que no és propietari pot crear un codi amb el grup...', si(setDoc(doc(coprof, 'subs', EVIL), code({ uid: 'coprof', by: 'coprof@biada.net' }))));
await t('...el codi es pot fer servir...', si(updateDoc(doc(alt, 'subs', EVIL), use('alt'))));
await t('...però no dona accés al grup', no(setDoc(doc(alt, S + 'alt@biada.net'), lnk(EVIL))));
await t('els altres professors del grup hi continuen entrant', si(getDoc(doc(coprof, GR))));
// Dates
await t('un codi que encara no ha començat es pot fer servir', si(updateDoc(doc(alt, 'subs', FUT), use('alt'))));
await t('i apuntar-se al grup', si(setDoc(doc(alt, S + 'alt@biada.net'), lnk(FUT))));
await t('però no dona accés fins a la data d\'inici', no(getDoc(doc(alt, GR))));
await t('el professor pot canviar la data de fi', si(updateDoc(doc(prof, 'subs', CODE), { to: now + 48 * H, expiresAt: exp })));
await t('i la nota per al substitut', si(updateDoc(doc(prof, 'subs', CODE), { note: 'Aneu pel Canvas' })));
await t('però no una nota massa llarga', no(updateDoc(doc(prof, 'subs', CODE), { note: 'x'.repeat(3001) })));
await t('el substitut no pot canviar la nota', no(updateDoc(doc(sub, 'subs', CODE), { note: 'x' })));
await t('però no els grups', no(updateDoc(doc(prof, 'subs', CODE), { gids: ['g1', 'g2'] })));
await raw(d => updateDoc(doc(d, 'subs', CODE), { to: now - 1 }));
await t('un cop caducat, ja no veu les notes', no(getDoc(doc(sub, GR))));
await t('ni el grup', no(getDoc(doc(sub, 'groups/g1'))));
await t('ni pot escriure', no(setDoc(doc(sub, GR), { v: 'x' })));
await raw(d => updateDoc(doc(d, 'subs', CODE), { to: now + H }));
await t('si s\'allarga, torna a entrar', si(getDoc(doc(sub, GR))));
await t('el professor anul·la el codi', si(deleteDoc(doc(prof, 'subs', CODE))));
await t('i el substitut perd l\'accés a l\'instant', no(getDoc(doc(sub, GR))));
await t('el professor continua entrant', si(getDoc(doc(prof, GR))));
await env.cleanup();
console.log(bad ? `\nREGLES: ${bad} de ${n} proves han fallat` : `\nRegles correctes: ${n} proves`); process.exit(bad ? 1 : 0);
