// Wygląd dymków (#473): sekcja Dymki w studiu – styl tekstu (Dialog), wypełnienie, obrys i grubość każdego rodzaju, tło
// w kolorze postaci; zmiana dotyczy wszystkich dymków poza wyjątkami z edytora; w edytorze wyjątek i „Przywróć wygląd”.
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

test('wygląd dymków: jedno miejsce w studiu, wszystkie dymki, wyjątki z edytora', async (t) => {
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
    await M.ustawDymki();
  });
  const dymki = () => K(async () => (await import('./js/app/komiks-narzedzia.js')).stronyKomiksu(window.seriodruk.stan.projekt).flatMap((s) => s.obiekty || []).filter((o) => o.dymek).map((o) => ({ id: o.id, r: o.dymek.rodzaj, w: o.dymek.wypelnienie, o: o.dymek.obrys, g: o.dymek.grubosc, wl: Boolean(o.dymek.wlasny), f: o.fontSize })));
  const przed = await dymki();
  assert.ok(przed.length >= 3 && przed.some((d) => d.r === 'mowa'));
  // wyjątek: jeden dymek mowy z własnym wypełnieniem (jak po zmianie w edytorze)
  const wyj = przed.find((d) => d.r === 'mowa').id;
  await K((id) => { for (const s of window.seriodruk.stan.projekt.strony) for (const o of s.obiekty || []) if (o.id === id) o.dymek = { ...o.dymek, wypelnienie: '#ff0000', wlasny: true }; }, wyj);
  await K(() => window.seriodruk.przeladuj());

  await K(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('dymki'));
  const blok = strona.locator('#dlg-komiks [data-blok="wyglad-dymkow"]');
  await blok.waitFor();
  assert.equal(await blok.locator('.rodzaje-dymkow .wiersz[data-rodzaj]').count(), 5);
  // podgląd – prawdziwe dymki narysowane
  await strona.waitForFunction(() => { const c = document.querySelector('.podglad-dymkow'); if (!c || !c.width) return false; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let biale = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 250 && d[i + 1] > 250 && d[i + 2] > 250) biale += 1; return biale > 500; });
  assert.match(await blok.textContent(), /Dymki z własnym wyglądem \(zmienione w edytorze\): 1/);
  // bez koloru postaci, mowa – żółte tło, grubszy obrys
  const zmien = (nazwa, v) => K(([n, w]) => { const i = document.querySelector(`#dlg-komiks [name="${n}"]`); if (i.type === 'checkbox') i.checked = w; else i.value = w; i.dispatchEvent(new Event('change', { bubbles: true })); }, [nazwa, v]);
  await zmien('kolor-postaci', false);
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.komiks_dymki?.kolorPostaci === false);
  await zmien('wypelnienie-mowa', '#ffeeaa');
  await zmien('grubosc-mowa', '0.6');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.komiks_dymki.rodzaje.mowa.grubosc === 0.6 && window.seriodruk.stan.projekt.komiks_dymki.rodzaje.mowa.wypelnienie === '#ffeeaa');
  await strona.waitForTimeout(300);
  const po = await dymki();
  for (const d of po.filter((x) => x.r === 'mowa' && !x.wl)) assert.deepEqual([d.w, d.g], ['#ffeeaa', 0.6], 'mowa – wspólny wygląd');
  for (const d of po.filter((x) => x.r === 'narracja')) assert.equal(d.w, '#ffffff', 'narracja – bez zmian');
  assert.equal(po.find((d) => d.id === wyj).w, '#ff0000', 'wyjątek zostaje');
  // tekst: styl Dialog – wielkość 12 pt we wszystkich dymkach
  await zmien('dialog-rozmiar', '12');
  await strona.waitForFunction(async () => { const M = await import('./js/app/komiks-narzedzia.js'); return M.stronyKomiksu(window.seriodruk.stan.projekt).flatMap((s) => s.obiekty || []).filter((o) => o.dymek && o.styl).every((o) => Math.abs(o.fontSize - 12 * 25.4 / 72) < 0.05); }, null, { timeout: 10000 });
  await strona.locator('#dlg-komiks .gora-studia button[value="zamknij"]').click();

  // edytor: wyjątek z przyciskiem „Przywróć wygląd z Dymków”
  await K(async (id) => { const p = window.seriodruk.stan.projekt; await window.seriodruk.przejdzDoStrony(p.strony.findIndex((s) => (s.obiekty || []).some((o) => o.id === id))); }, wyj);
  await K((id) => { const c = window.seriodruk.edytor.canvas; const o = c.getObjects().find((x) => x.id === id); c.setActiveObject(o); c.fire('selection:created', { selected: [o] }); }, wyj);
  await strona.locator('#wlasciwosci [data-dymek-wyjatek]').waitFor();
  await strona.locator('#wlasciwosci button', { hasText: 'Przywróć wygląd z Dymków' }).click();
  await strona.waitForFunction((id) => { const o = window.seriodruk.edytor.canvas.getObjects().find((x) => x.id === id); return o && !o.dymek.wlasny && o.dymek.wypelnienie === '#ffeeaa'; }, wyj);
  assert.deepEqual(wyjatki, []);
  assert.deepEqual(bledy, []);
});
