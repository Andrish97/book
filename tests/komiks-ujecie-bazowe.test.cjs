// Ujęcie bazowe sceny (#482): z opcją w Przeglądzie AI najpierw rysuje szeroki obraz sceny (postacie na tle z obrazu
// miejsca), a potem kadry tej sceny z nim jako pierwszym wzorcem; bez opcji – kadry jak dotąd.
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

test('ujęcie bazowe: najpierw szeroki obraz sceny, potem kadry z nim jako wzorcem', async (t) => {
  const { strona, bledy } = await otworz(t);
  const zapytania = [];
  strona.on('request', (r) => { if (r.url().includes('generativelanguage')) { try { zapytania.push(JSON.parse(r.postData() || '{}')); } catch { /* */ } } });
  await projekt(strona);
  const K = (fn, arg) => strona.evaluate(fn, arg);
  // opcja w Przeglądzie
  await K(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('przeglad'));
  await strona.locator('#dlg-komiks input[name="ujecie-bazowe"]').check({ force: true });
  await strona.locator('#dlg-komiks .gora-studia button[value="zamknij"]').click();
  const w = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    const poz = M.pozycjeUjec(M.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr })));
    const sceny = new Set(poz.map((x) => `${x.strona}|${x.miejsce?.nazwa || ''}`));
    const wieleKadrow = [...sceny].filter((s) => poz.filter((x) => `${x.strona}|${x.miejsce?.nazwa || ''}` === s).length >= 2).length;
    const plan = M.planBazowych(poz).length;
    const koszt = [M.szacujUjecia(poz)];
    await M.rysujUjecia(poz);
    const bazowe = Object.values(p.zasoby).filter((z) => z.bazowe).length;
    return { kadrow: poz.length, wieleKadrow, plan, bazowe, opcja: p.komiks_ai.ujecie_bazowe, koszt };
  });
  assert.equal(w.opcja, true);
  assert.ok(w.plan >= 1 && w.plan === w.wieleKadrow, `ujęcia bazowe dla scen z kilkoma kadrami: ${w.plan}`);
  assert.equal(w.bazowe, w.plan);
  assert.equal(zapytania.length, w.kadrow + w.plan, 'kadry + ujęcia bazowe');
  const tekst = (z) => z.contents[0].parts.map((x) => x.text || '').join(' ');
  const obrazy = (z) => z.contents[0].parts.filter((x) => x.inlineData || x.inline_data).map((x) => (x.inlineData || x.inline_data).data);
  assert.match(tekst(zapytania[0]), /Ujęcie bazowe sceny: szeroki widok/);
  assert.equal(zapytania[0].generationConfig.imageConfig.aspectRatio, '16:9');
  // kadr sceny: pierwszy wzorzec to ujęcie bazowe (odpowiedź na pierwsze zapytanie), polecenie „ta sama scena”
  const kadr = zapytania[w.plan];
  assert.match(tekst(kadr), /Pierwszy obraz wzorcowy \(przed listą niżej\) to ujęcie bazowe tej sceny/);
  assert.ok(obrazy(kadr).length >= 1);
  // bez opcji – bez ujęć bazowych i bez dopisku
  const n0 = zapytania.length;
  await K(async () => { const M = await import('./js/app/komiks-narzedzia.js'); const p = window.seriodruk.stan.projekt; p.komiks_ai.ujecie_bazowe = false; await M.rysujUjecia(M.pozycjeUjec([{ strona: 1, kadr: 1 }, { strona: 1, kadr: 2 }])); });
  assert.equal(zapytania.length, n0 + 2);
  assert.doesNotMatch(tekst(zapytania[n0]), /ujęcie bazowe/);
  assert.deepEqual(bledy, []);
});
