// Telefon (#477): scenariusz w studiu przewija się cały (dotąd lista kadrów w okienku ok. 90 px pod opisem i przyciskami),
// nagłówek studia z trybem pod tytułem; znak logo wbudowany w arkusz (na iPhonie z pliku bywał pustym kwadratem).
const test = require('node:test');
const assert = require('node:assert/strict');
const zlib = require('node:zlib');
const { otworz } = require('./pomoc.cjs');

function png(w, h, [r, g, b]) {
  const crc = (buf) => { let c = ~0; for (const x of buf) { c ^= x; for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const kawalek = (typ, dane) => { const d = Buffer.concat([Buffer.from(typ), dane]); const o = Buffer.alloc(4); o.writeUInt32BE(dane.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(d)); return Buffer.concat([o, d, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const wiersz = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3).map((_, i) => [r, g, b][i % 3])]);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), kawalek('IHDR', ihdr), kawalek('IDAT', zlib.deflateSync(Buffer.concat(Array(h).fill(wiersz)))), kawalek('IEND', Buffer.alloc(0))]);
}

async function projekt(strona) {
  let n = 0;
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    n += 1;
    const z = JSON.parse(r.request().postData() || '{}');
    const [a, b] = String(z.generationConfig?.imageConfig?.aspectRatio || '1:1').split(':').map(Number);
    await r.fulfill({ json: { candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: png(a * 8, b * 8, [30 + n * 13, 110, 160]).toString('base64') } }] } }] } });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Skala');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Skala', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
}

test('telefon: scenariusz przewija się cały, nagłówek studia mieści tryb; logo bez pliku', async (t) => {
  const { strona, bledy } = await otworz(t, { urzadzenie: 'iPhone 13' });
  await projekt(strona);
  const logo = await strona.evaluate(() => { const e = document.createElement('span'); e.className = 'znak-logo'; document.body.append(e); const b = getComputedStyle(e).backgroundImage; e.remove(); return b; });
  assert.match(logo, /^url\("data:image\/svg\+xml/, 'znak logo wbudowany');
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('historia'));
  await strona.locator('#dlg-komiks .kadr-scenariusza').first().waitFor();
  const w = await strona.evaluate(() => {
    const tresc = document.querySelector('.tresc-studia'); const lista = document.querySelector('.strony-scenariusza');
    const tryb = document.querySelector('.tryb-studia');
    return { tresc: [tresc.clientHeight, tresc.scrollHeight, getComputedStyle(tresc).overflowY], listaWlasnyPasek: lista.scrollHeight > lista.clientHeight + 2, trybCaly: tryb.scrollWidth <= tryb.clientWidth + 1 };
  });
  assert.equal(w.tresc[2], 'auto');
  assert.ok(w.tresc[1] > w.tresc[0] * 2, `sekcja przewija się: ${w.tresc}`);
  assert.equal(w.listaWlasnyPasek, false, 'lista kadrów bez własnego małego okna');
  assert.ok(w.trybCaly, 'tryb w nagłówku nie jest ucięty');
  // przewinięcie i przerysowanie (zmiana w polu) – miejsce zostaje
  await strona.evaluate(() => { document.querySelector('.tresc-studia').scrollTop = 900; });
  await strona.locator('#dlg-komiks [data-strona="1"] [data-kadr="1"] select[name="na-stronie"]').selectOption('1/2');
  assert.ok(await strona.evaluate(() => document.querySelector('.tresc-studia').scrollTop > 600), 'po przerysowaniu przewinięcie zostaje');
  assert.deepEqual(bledy, []);
});
