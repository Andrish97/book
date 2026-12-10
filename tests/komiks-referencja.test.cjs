// Obraz referencyjny jednorazowo (#478): przy rysowaniu karty (postać, strój, miejsce, rekwizyt) plik z urządzenia
// i „co z niego wziąć” idą do AI tylko raz – obraz jako ostatni wzorzec, polecenie w opisie; po rysunku pole czyste.
const test = require('node:test');
const assert = require('node:assert/strict');
const zlib = require('node:zlib');
const { otworz, krokKomiksu } = require('./pomoc.cjs');

function png(r, g, b) {
  const crc = (buf) => { let c = ~0; for (const x of buf) { c ^= x; for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const blok = (typ, dane) => { const d = Buffer.concat([Buffer.from(typ), dane]); const len = Buffer.alloc(4); len.writeUInt32BE(dane.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(d)); return Buffer.concat([len, d, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(2, 0); ihdr.writeUInt32BE(2, 4); ihdr[8] = 8; ihdr[9] = 2;
  const wiersz = Buffer.from([0, r, g, b, r, g, b]);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), blok('IHDR', ihdr), blok('IDAT', zlib.deflateSync(Buffer.concat([wiersz, wiersz]))), blok('IEND', Buffer.alloc(0))]);
}

test('karta: obraz referencyjny i „co wziąć” – jednorazowo, ostatni wzorzec dla AI', async (t) => {
  const { strona, bledy } = await otworz(t);
  const zapytania = [];
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    zapytania.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: png(30 * zapytania.length, 90, 160).toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } }) });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Referencja');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Referencja', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  await krokKomiksu(strona, 'postacie');
  const dlg = strona.locator('#dlg-komiks');
  await dlg.locator('.karta-komiksu:not(.dodaj)').first().click();
  const ref = dlg.locator('[data-referencja="obraz"]');
  await ref.locator('summary').click();
  const obrazyPrzed = await strona.evaluate(() => Object.keys(window.seriodruk.stan.projekt.zasoby || {}).length);
  await ref.locator('input[type="file"]').setInputFiles({ name: 'fryzura.png', mimeType: 'image/png', buffer: png(40, 60, 200) });
  await ref.locator('.referencja-podglad img').waitFor();
  await ref.locator('textarea').fill('fryzura i kolor włosów');
  await dlg.locator('[data-akcja-karty="obraz-ai"]').click();
  await strona.waitForFunction(() => !document.querySelector('[data-referencja="obraz"] .referencja-podglad img'), null, { timeout: 15000 });
  const z = zapytania[0];
  const czesci = z.contents[0].parts;
  const obrazy = czesci.filter((x) => x.inlineData || x.inline_data);
  assert.equal(obrazy.length, 1, 'jeden obraz – referencja');
  assert.equal((obrazy[0].inlineData || obrazy[0].inline_data).mimeType || (obrazy[0].inlineData || obrazy[0].inline_data).mime_type, 'image/jpeg');
  assert.match(czesci.at(-1).text, /Ostatni dołączony obraz to obraz referencyjny – weź z niego tylko: fryzura i kolor włosów\./);
  // jednorazowo: pole czyste, referencja nie trafiła do obrazów projektu (jest tylko nowy obraz karty)
  assert.equal(await ref.locator('textarea').inputValue(), '');
  assert.equal(await strona.evaluate(() => Object.keys(window.seriodruk.stan.projekt.zasoby || {}).length), obrazyPrzed + 1);
  // następne rysowanie – bez referencji
  await dlg.locator('[data-akcja-karty="obraz-ai"]').click();
  for (let i = 0; i < 150 && zapytania.length < 2; i += 1) await strona.waitForTimeout(100);
  await strona.waitForFunction(() => !document.querySelector('[data-akcja-karty="obraz-ai"]').disabled, null, { timeout: 15000 });
  assert.equal(zapytania.length, 2);
  assert.equal(zapytania[1].contents[0].parts.filter((x) => x.inlineData || x.inline_data).length, 0);
  assert.doesNotMatch(zapytania[1].contents[0].parts.at(-1).text, /referencyjny/);
  assert.deepEqual(bledy, []);
});
