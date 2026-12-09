// Bez limitu godzinowego zadań łącznika (#475; „usuń limit, użytkownik sam odpowiada za swoje API”): rysowanie idzie
// kluczem Gemini użytkownika, więc liczba zadań na godzinę nie jest ograniczona – zostaje kolejka 5 zadań naraz.
// Eksporty mają dalej 30 na godzinę, ale liczą się tylko pliki – zadania AI nie zabierają im miejsca.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { otworz, nowyProjekt } = require('./pomoc.cjs');

test('zadania AI: bez limitu na godzinę (kolejka 5 zostaje), eksporty 30 na godzinę liczą tylko pliki', async (t) => {
  const { strona, baza } = await otworz(t);
  await nowyProjekt(strona, 'Limit');
  await strona.evaluate(() => document.querySelector('.pasek-narzedzi [data-akcja="dodaj-prostokat"]').click()); // zmiana – projekt trafia na konto
  const pid = await strona.evaluate(() => window.seriodruk.stan.projekt.id);
  await strona.waitForFunction(() => document.querySelector('#stan-zapisu').textContent === 'Zapisano', null, { timeout: 15000 }); // projekt na koncie
  const { klucz } = baza.ai('utworz_dostep_ai', { p_projekty: [pid], p_opis: 'Claude', p_rola: 'edycja', p_dni: 1 }, baza.konta[0]);
  const zakoncz = () => { for (const z of baza.eksporty) z.stan = 'gotowe'; };
  // 40 rysowań po kolei – wszystkie przyjęte
  for (let i = 1; i <= 40; i += 1) {
    const z = baza.ai('ai_zlec_zadanie', { p_klucz: klucz, p_rodzaj: 'obraz', p_ustawienia: { opis: `Kot ${i}` } });
    assert.ok(!z.blad && z.stan === 'czeka', `zadanie ${i}: ${z.blad}`);
    zakoncz();
  }
  // kolejka: 5 czekających naraz – szóste czeka na swoją kolej
  for (let i = 0; i < 5; i += 1) baza.ai('ai_zlec_zadanie', { p_klucz: klucz, p_rodzaj: 'obraz', p_ustawienia: {} });
  assert.match(baza.ai('ai_zlec_zadanie', { p_klucz: klucz, p_rodzaj: 'obraz', p_ustawienia: {} }).blad || '', /W kolejce czeka już 5/);
  zakoncz();
  // eksporty: 45 zadań AI w tej godzinie nie blokuje; 30 eksportów – trzydziesty pierwszy czeka
  for (let i = 1; i <= 30; i += 1) {
    const z = baza.ai('ai_zlec_eksport', { p_klucz: klucz, p_rodzaj: 'pdf', p_ustawienia: {} });
    assert.ok(!z.blad && z.stan === 'czeka', `eksport ${i}: ${z.blad}`);
    zakoncz();
  }
  assert.match(baza.ai('ai_zlec_eksport', { p_klucz: klucz, p_rodzaj: 'pdf', p_ustawienia: {} }).blad || '', /Za dużo eksportów w ciągu godziny/);
});

test('migracja #475: ai_zlec_zadanie bez limitu godzinowego, limit eksportów liczy tylko pdf i png', () => {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'supabase', 'migrations', '20261209120000_bez_limitu_zadan_ai.sql'), 'utf8');
  const zadanie = /function public\.ai_zlec_zadanie[\s\S]*?\$\$;/.exec(sql)[0];
  assert.doesNotMatch(zadanie, /interval '1 hour'/);
  assert.match(zadanie, />= 5 then/, 'kolejka zostaje');
  const eksport = /function public\.ai_zlec_eksport_bez_zakresu[\s\S]*?\$\$;/.exec(sql)[0];
  assert.match(eksport, /z\.rodzaj in \('pdf', 'png'\) and z\.utworzono > now\(\) - interval '1 hour'\) >= 30/);
  // to ostatnia migracja, która zmienia te funkcje
  const pozniejsze = fs.readdirSync(path.join(__dirname, '..', 'supabase', 'migrations')).filter((m) => m > '20261209120000_bez_limitu_zadan_ai.sql');
  for (const m of pozniejsze) assert.doesNotMatch(fs.readFileSync(path.join(__dirname, '..', 'supabase', 'migrations', m), 'utf8'), /function public\.ai_zlec_(zadanie|eksport_bez_zakresu)\(/, m);
});
