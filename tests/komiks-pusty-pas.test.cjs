// Pusty pas na obrazie z AI (#456): polecenie nie każe zostawiać miejsca na dymki (scena do krawędzi, bez pustych
// pasów), a obraz z jednolitym pasem (miejsce na tekst) dostaje znaczek i ostrzeżenie. Kolorowe niebo to nie pas.

const test = require('node:test');
const assert = require('node:assert/strict');
const zlib = require('node:zlib');
const { otworz, atrapaPolozen } = require('./pomoc.cjs');

// PNG w × h z koloru zależnego od piksela.
function png(w, h, kolor) {
  const crc = (buf) => { let c = ~0; for (const x of buf) { c ^= x; for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const kawalek = (typ, dane) => { const d = Buffer.concat([Buffer.from(typ), dane]); const o = Buffer.alloc(4); o.writeUInt32BE(dane.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(d)); return Buffer.concat([o, d, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const wiersze = [];
  for (let y = 0; y < h; y += 1) { const r = [0]; for (let x = 0; x < w; x += 1) r.push(...kolor(x, y)); wiersze.push(Buffer.from(r)); }
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), kawalek('IHDR', ihdr), kawalek('IDAT', zlib.deflateSync(Buffer.concat(wiersze))), kawalek('IEND', Buffer.alloc(0))]);
}
const scena = (x, y) => [(x * 37 + y * 11) % 200 + 30, (x * 13 + y * 29) % 180 + 40, (x * 7 + y * 41) % 160 + 60];
const zPasem = png(128, 96, (x, y) => (y < 22 ? [250, 250, 250] : scena(x, y))); // biały pas u góry – 23% wysokości
const zwykly = png(128, 96, scena);
const niebo = png(128, 96, (x, y) => (y < 40 ? [90, 160, 230] : scena(x, y))); // jednolite niebieskie niebo – nie pas

test('pusty pas: polecenie bez „miejsca na dymki”, wykrycie pasa, znaczek i ostrzeżenie', async (t) => {
  const { strona, bledy } = await otworz(t);
  const zapytania = [];
  const kolej = [zPasem, zwykly, niebo];
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    if (await atrapaPolozen(r)) return;
    zapytania.push(JSON.parse(r.request().postData() || '{}'));
    const obraz = kolej[(zapytania.length - 1) % kolej.length];
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: obraz.toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } }) });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Pas');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Pas', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  // moduł: wykrywanie
  const wykrycie = await strona.evaluate(async (obrazy) => {
    const K = await import('./js/app/komiks-narzedzia.js');
    return Promise.all(obrazy.map((b) => K.pustyPas(`data:image/png;base64,${b}`)));
  }, [zPasem, zwykly, niebo].map((b) => b.toString('base64')));
  assert.deepEqual(wykrycie, [true, false, false]);
  // cała strona naraz – też bez miejsca na dymki
  const calaStrona = await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).opisCalejStrony([{ obiekt: { top: 0, left: 0 } }], ['Ala biegnie.']));
  assert.match(calaStrona, /never leave space for speech bubbles/);
  assert.doesNotMatch(calaStrona, /calm, uncluttered/);
  // rysowanie 3 ujęć strony 1 – pierwsze z pasem
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('obrazy'));
  const dlg = strona.locator('#dlg-komiks');
  await dlg.locator('.galeria-ujec .ujecie').first().waitFor();
  await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const w = await K.rysujUjecia(K.pozycjeUjec(K.listaUjec().filter((u) => u.strona === 1)));
    window.__pasy = w.pasy;
  });
  assert.deepEqual(await strona.evaluate(() => window.__pasy), ['1/1']);
  // polecenie: scena do krawędzi, bez pustych pasów; nie ma już „miejsca na dymki”
  const tekst = zapytania[0].contents[0].parts.at(-1).text;
  assert.match(tekst, /no empty bands or strips/);
  assert.doesNotMatch(tekst, /spokojne tło na dymki|plain picture/);
  const lista = await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).listaUjec().filter((u) => u.strona === 1).map((u) => u.pustyPas));
  assert.deepEqual(lista, [true, false, false]);
  // znaczek w galerii
  await dlg.locator('.pozycja-studia[data-sekcja="historia"]').click();
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  await dlg.locator('.ujecie[data-ujecie="1"] [data-pusty-pas]').waitFor();
  assert.equal(await dlg.locator('[data-pusty-pas]').count(), 1);
  assert.deepEqual(bledy, []);
});
