// Edytor w trybach rozkładanych (#472): zaznaczone ujęcie ma w panelu część „Ujęcie” z przyciskami karty ujęcia; okno Kadry
// tylko z wyglądem kadrów (zastosowanie składa strony); w slajdach bez [Kadry].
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

test('edytor: część Ujęcie przy zaznaczonym kadrze ujęcia, Kadry w trybie rozkładanym tylko z wyglądem, slajdy bez Kadry', async (t) => {
  const { strona, bledy } = await otworz(t);
  const wyjatki = [];
  strona.on('pageerror', (e) => wyjatki.push(e.message));
  await projekt(strona);
  const K = (fn, arg) => strona.evaluate(fn, arg);
  await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    await M.ustawTrybKomiksu('ksiazka');
    await M.rysujUjecia(M.pozycjeUjec(M.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    await M.zlozStrony({ zPlotna: false, sila: true });
    const p = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(p.strony.indexOf(M.stronyKomiksu(p)[0]));
  });
  // zaznaczony kadr ujęcia → część „Ujęcie”
  await K(() => { const c = window.seriodruk.edytor.canvas; c.setActiveObject(c.getObjects().find((o) => o.z_ujecia && o.kadr_nr != null)); c.fire('selection:created', { selected: [c.getActiveObject()] }); c.requestRenderAll(); });
  const panel = strona.locator('#wlasciwosci [data-panel-ujecia]');
  await panel.waitFor();
  const ref = await panel.getAttribute('data-panel-ujecia');
  assert.deepEqual(await panel.locator('[data-ujecie-akcja]').evaluateAll((l) => l.map((b) => b.dataset.ujecieAkcja)), ['karta', 'rysuj', 'wgraj', 'dymki']);
  assert.equal(await panel.locator('[data-ujecie-akcja="rysuj"] span').textContent(), 'Jeszcze raz');
  // [Karta ujęcia] – studio na scenariuszu, ta karta wyróżniona
  await panel.locator('[data-ujecie-akcja="karta"]').click();
  await strona.locator(`#dlg-komiks .kadr-scenariusza.wskazany [data-ujecie-kadru="${ref}"]`).waitFor();
  await strona.locator('#dlg-komiks .gora-studia button[value="zamknij"]').click();
  await strona.waitForFunction(() => !document.querySelector('#dlg-komiks').open);

  // Kadry w trybie rozkładanym: tylko wygląd i odstęp; „Zastosuj i złóż strony” – wygląd bez ramek na złożonych stronach
  await strona.click('[data-akcja="komiks-kadry"]');
  const dlg = strona.locator('#dlg-kadry');
  await dlg.waitFor();
  assert.equal(await dlg.locator('.uklad-kadrow').count(), 0, 'bez gotowych układów');
  assert.equal(await dlg.locator('button[value="podziel"]').count(), 0, 'bez podziału kadru');
  assert.equal(await dlg.locator('input[name="wyglad"][value="slajdy"]').count(), 0, 'slajdy to tryb, nie wygląd');
  assert.equal(await dlg.locator('button[value="tak"]').textContent(), 'Zastosuj i złóż strony');
  await dlg.locator('input[name="wyglad"][value="bez-ramek"]').check({ force: true });
  await dlg.locator('button[value="tak"]').click();
  await strona.waitForFunction(() => { const p = window.seriodruk.stan.projekt; return p.komiks_kadry.wyglad === 'bez-ramek' && /Złożono/.test(document.querySelector('#powiadomienie').textContent); }, null, { timeout: 15000 });
  const obrys = await K(async () => { const M = await import('./js/app/komiks-narzedzia.js'); return M.stronyKomiksu(window.seriodruk.stan.projekt).flatMap((s) => s.obiekty || []).filter((o) => o.z_ujecia).every((o) => !o.stroke || !o.strokeWidth); });
  assert.ok(obrys, 'kadry ujęć bez ramek');

  // tryb Slajdy: [Kadry] znika z paska
  await K(async () => (await import('./js/app/komiks-narzedzia.js')).ustawTrybKomiksu('slajdy'));
  await strona.waitForFunction(() => document.body.classList.contains('komiks-bez-kadrow'));
  assert.equal(await strona.locator('[data-akcja="komiks-kadry"]').isVisible(), false);
  assert.deepEqual(wyjatki, []);
  assert.deepEqual(bledy, []);
});
