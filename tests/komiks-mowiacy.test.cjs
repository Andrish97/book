// #457: „w kadrze” decyduje, kogo widać (mówiący spoza listy to głos spoza kadru – bez twarzy na obrazie),
// dymek nad głową mówiącego według położenia twarzy z obrazu, limit czasu zadania. Atrapa Gemini – bez kosztów.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { otworz, PNG_2X2, atrapaPolozen } = require('./pomoc.cjs');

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

test('dymek nad głową mówiącego: położenie twarzy z obrazu, ogonek do mówiącego, limit czasu zadania', async (t) => {
  const { strona } = await otworz(t);
  const zapytania = [];
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    const tresc = r.request().postData() || '';
    if (tresc.includes('centre of their face')) zapytania.push(JSON.parse(tresc));
    if (await atrapaPolozen(r, [{ imie: 'opiekun', x: 0.75, y: 0.45 }, { imie: 'Ala', x: 0.2, y: 0.6 }, { imie: 'Kot', x: 0.5, y: 0.5 }, { imie: 'Ala', x: 1.4, y: 0.2 }])) return;
    await r.fulfill({ status: 500, body: '{}' });
  });
  const wynik = await strona.evaluate(async (png) => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const n = await import('./js/app/komiks-narzedzia.js');
    const pol = await n.polozeniePostaci(`data:image/png;base64,${png}`, [{ imie: 'Opiekun', wyglad: 'siwa broda' }, { imie: 'Ala' }]);
    const zasob = { ai: { postacie: pol } };
    const op = n.polozenieMowiacego(zasob, '1|2|opiekun|0');
    const u0 = n.ukladZPolozenia(op, 0);
    const u1 = n.ukladZPolozenia(op, 1);
    const dol = n.ukladZPolozenia({ x: 0.5, y: 0.15 }, 0);
    const z = await import('./js/app/zadania-ai.js');
    const limit = await z.zLimitem(new Promise(() => {}), 30, 'obraz').then(() => 'bez błędu', (e) => e.message);
    const wCzas = await z.zLimitem(Promise.resolve('ok'), 1000, 'obraz');
    // #458: zamknięty sejf – bez okna hasła i bez zapytania (rysowanie nie czeka na użytkownika)
    await s.zamknij();
    const zamkniety = await n.polozeniePostaci(`data:image/png;base64,${png}`, [{ imie: 'Ala' }]);
    const okno = Boolean(document.querySelector('dialog[open]'));
    return { pol, op, u0, u1, dol, limit, wCzas, limity: z.LIMIT_ZADANIA_MS, zamkniety, okno, limitPolozenia: n.LIMIT_POLOZENIA_MS, limitKonta: z.LIMIT_KONTA_MS };
  }, PNG_2X2.toString('base64'));
  // tylko postacie z listy, w obrazie, imiona jak na kartach
  assert.deepEqual(wynik.pol, [{ imie: 'Opiekun', x: 0.75, y: 0.45 }, { imie: 'Ala', x: 0.2, y: 0.6 }]);
  assert.equal(zapytania.length, 1);
  assert.match(zapytania[0].contents[0].parts.at(-1).text, /Opiekun \(siwa broda\); Ala/);
  assert.ok(zapytania[0].contents[0].parts[0].inline_data.data, 'obraz ujęcia w zapytaniu');
  assert.equal(zapytania[0].generationConfig.responseMimeType, 'application/json');
  // dymek nad głową opiekuna (po prawej), ogonek celuje w niego – nie w lewy górny róg
  assert.deepEqual(wynik.op, { imie: 'Opiekun', x: 0.75, y: 0.45 });
  assert.ok(wynik.u0.x + wynik.u0.w / 2 > 0.5, 'dymek po stronie mówiącego');
  assert.ok(wynik.u0.y < 0.45, 'dymek nad głową');
  assert.equal(wynik.u0.ox, 0.75);
  assert.ok(wynik.u0.oy < 0.45 && wynik.u0.oy > wynik.u0.y, 'ogonek kończy się tuż nad twarzą');
  assert.ok(wynik.u1.y > wynik.u0.y, 'druga kwestia niżej');
  assert.ok(wynik.dol.y > 0.15 && wynik.dol.oy > 0.15, 'twarz przy górnej krawędzi – dymek pod nią');
  // zadanie, które się nie kończy, dostaje błąd zamiast wiecznego „w trakcie”
  assert.match(wynik.limit, /przekroczono czas \(0 min\)/);
  assert.equal(wynik.wCzas, 'ok');
  assert.ok(wynik.limity.kadry > wynik.limity.obraz && wynik.limity.obraz > wynik.limity.dymki);
  // #458: położenie i synchronizacja z kontem nie mogą wstrzymać rysowania
  assert.deepEqual(wynik.zamkniety, []);
  assert.equal(wynik.okno, false, 'bez okna hasła do kluczy');
  assert.equal(zapytania.length, 1, 'bez zapytania przy zamkniętym sejfie');
  assert.ok(wynik.limitPolozenia <= 30000 && wynik.limitKonta <= 20000);
});
