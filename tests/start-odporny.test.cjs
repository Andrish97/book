// Zgłoszenie 6.12: „Błąd startu: Brak ikony: kadry podczas logowania i podgląd hasła oczko nie działa”. Pliki dwóch
// wersji w pamięci urządzenia (plik ikon bez ikony, której używa strona) przerywały start aplikacji – a z nim
// podpięcie „oczka”. Brak ikony nie może zatrzymać startu; „oczko” działa niezależnie od reszty uruchamiania.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { otworz } = require('./pomoc.cjs');

test('start: plik ikon bez użytej ikony nie zatrzymuje aplikacji; oczko hasła działa', async (t) => {
  const { przegladarka, baza, adres, Z_ATRAPA } = await otworz(t, { tryb: 'atrapa' });
  const kontekst = await przegladarka.newContext({ locale: 'pl-PL', viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' });
  t.after(() => kontekst.close());
  await kontekst.route('**/js/konfiguracja.js', (r) => r.fulfill({ contentType: 'text/javascript', body: Z_ATRAPA }));
  baza.podlacz(kontekst);
  // Stary plik ikon: bez „kadry” (jak sprzed jej dodania).
  const ikony = fs.readFileSync(path.join(__dirname, '..', 'js', 'ikony.js'), 'utf8').replace(/^\s*kadry: '.*',$/m, '');
  assert.ok(!/kadry: '/.test(ikony));
  await kontekst.route('**/js/ikony.js', (r) => r.fulfill({ contentType: 'text/javascript', body: ikony }));
  const strona = await kontekst.newPage();
  const bledy = [];
  strona.on('pageerror', (e) => bledy.push(e.message));
  await strona.goto(adres);
  await strona.waitForSelector('#form-logowania input[name=haslo]', { state: 'visible' });
  await strona.waitForTimeout(800);
  assert.doesNotMatch(await strona.textContent('body'), /Błąd startu/, 'bez błędu startu');
  await strona.fill('#form-logowania input[name=haslo]', 'Tajne#1');
  await strona.click('#form-logowania .pokaz-haslo');
  assert.equal(await strona.getAttribute('#form-logowania input[name=haslo]', 'type'), 'text', 'oczko pokazuje hasło');
  await strona.click('#form-logowania .pokaz-haslo');
  assert.equal(await strona.getAttribute('#form-logowania input[name=haslo]', 'type'), 'password', 'i chowa je z powrotem');
  // Logowanie działa.
  await strona.fill('#form-logowania input[name=email]', 'anna@test.pl');
  await strona.fill('#form-logowania input[name=haslo]', 'Dobre#Haslo1');
  await strona.click('#przycisk-logowania');
  await strona.waitForFunction(() => document.body.dataset.ekran === 'projekty');
  assert.deepEqual(bledy, []);
});
