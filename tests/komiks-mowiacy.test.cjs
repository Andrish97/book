// #457: „w kadrze” decyduje, kogo widać (mówiący spoza listy to głos spoza kadru – bez twarzy na obrazie), limit
// czasu zadania. #459: położenie twarzy z AI usunięte – dymki układa użytkownik. Atrapa Gemini – bez kosztów.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { otworz } = require('./pomoc.cjs');

const modul = (p) => import(pathToFileURL(path.join(__dirname, '..', 'js', p)).href);

test('w kadrze: mówiący spoza listy to głos spoza kadru, pusty kadr bez ludzi (moduł)', async () => {
  const m = await modul('komiks-ai.js');
  const projekt = { tabele: [
    { id: 'p', nazwa: 'Postacie', kolumny: ['imię', 'wygląd'], wiersze: [['Ala', 'rude warkocze'], ['Opiekun', 'siwa broda']] },
  ] };
  const scen = { id: 's', kolumny: ['strona', 'kadr', 'w kadrze', 'opis sceny', 'postać', 'tekst', 'rodzaj'], wiersze: [
    ['1', '1', 'Opiekun', 'Opiekun w ogrodzie', 'Ala', 'Dziadku!', 'krzyk'],
    ['1', '2', '', 'Pusta ławka', 'Ala', 'Gdzie jesteś?', 'mowa'],
    ['1', '3', 'Ala, Opiekun', 'Spotkanie', 'Opiekun', 'Tu jestem.', 'mowa'],
  ] };
  const [k1, k2, k3] = m.kadryStrony(projekt, scen, 1, 3);
  assert.match(k1.opis, /W kadrze: Opiekun/);
  assert.match(k1.opis, /Głos spoza kadru – nie rysuj tej postaci: Ala\./);
  assert.doesNotMatch(k1.opis, /rude warkocze/, 'bez wyglądu Ali – nie ma jej na obrazie');
  assert.match(k2.opis, /W kadrze nie ma żadnej postaci – nie rysuj ludzi ani twarzy\./);
  assert.doesNotMatch(k2.opis, /rude warkocze/);
  assert.deepEqual(k2.spoza.map((p) => p.imie), ['Ala']);
  assert.match(k3.opis, /W kadrze: Ala .*Opiekun/);
  assert.doesNotMatch(k3.opis, /spoza kadru/);
  // Stary scenariusz bez kolumny „w kadrze” – mówiący są w kadrze jak dotąd.
  const stary = { id: 's2', kolumny: ['strona', 'kadr', 'opis sceny', 'postać', 'tekst', 'rodzaj'], wiersze: [['1', '1', 'Ogród', 'Ala', 'Hej', 'mowa']] };
  const [s1] = m.kadryStrony(projekt, stary, 1, 1);
  assert.match(s1.opis, /W kadrze: Ala/);
  assert.doesNotMatch(s1.opis, /spoza kadru|nie ma żadnej postaci/);
  const [e1] = m.kadryStrony(projekt, scen, 1, 1, 'en');
  assert.match(e1.opis, /Off-panel voice – do not draw this character: Ala\./);
});

test('dymki zostają użytkownikowi (#459), limity czasu zadania i synchronizacji z kontem (#457, #458)', async (t) => {
  const { strona } = await otworz(t);
  const zapytania = [];
  await strona.waitForFunction(() => window.seriodruk && window.fabric);
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => { zapytania.push(r.request().url()); await r.fulfill({ status: 500, body: '{}' }); });
  const wynik = await strona.evaluate(async () => {
    const n = await import('./js/app/komiks-narzedzia.js');
    // bez położenia twarzy: dymek bez zapisanego ułożenia stoi w stałym miejscu kadru, nawet gdy obraz ma stare ai.postacie
    const p = { komiks_kadry: {}, zasoby: { z1: { ujecie: { strona: 1, kadr: 1 }, ai: { postacie: [{ imie: 'Ala', x: 0.8, y: 0.6 }] } } }, tabele: [] };
    const u = n.ukladDymka('1|1|ala|0', 0, 'mowa', p);
    const z = await import('./js/app/zadania-ai.js');
    const limit = await z.zLimitem(new Promise(() => {}), 30, 'obraz').then(() => 'bez błędu', (e) => e.message);
    const wCzas = await z.zLimitem(Promise.resolve('ok'), 1000, 'obraz');
    return { u, polozenie: typeof n.polozeniePostaci, limit, wCzas, limity: z.LIMIT_ZADANIA_MS, limitKonta: z.LIMIT_KONTA_MS };
  });
  assert.equal(wynik.polozenie, 'undefined', 'bez pytania AI o położenie twarzy');
  assert.deepEqual([wynik.u.x, wynik.u.y], [0.03, 0.03], 'dymek w stałym miejscu – ułożenie należy do użytkownika');
  assert.equal(zapytania.length, 0);
  assert.match(wynik.limit, /przekroczono czas/);
  assert.equal(wynik.wCzas, 'ok');
  assert.ok(wynik.limity.kadry > wynik.limity.obraz && wynik.limity.obraz > wynik.limity.dymki);
  assert.ok(wynik.limitKonta <= 20000);
});
