// #460: komiks na slajdach – połówki parami (bez pustej połowy slajdu), liczba slajdów w scenariuszu zamiast
// „nie zmieści się”, puste strony z szablonu znikają po złożeniu slajdów, miniatury od nowa; w podglądzie trybu
// „książka + slajdy” przełącznik Druk / Slajdy. Atrapa Gemini – bez kosztów.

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

test('slajdy: połówki parami, liczba slajdów, bez pustych slajdów z szablonu, miniatury; podgląd Druk / Slajdy', async (t) => {
  const { strona, bledy } = await otworz(t);
  let n = 0;
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    n += 1;
    const z = JSON.parse(r.request().postData() || '{}');
    const [a, b] = String(z.generationConfig?.imageConfig?.aspectRatio || '1:1').split(':').map(Number);
    await r.fulfill({ json: { candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: png(a * 4, b * 4, [30 + n * 13, 110, 160]).toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } } });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Slajdy');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Slajdy', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));

  // Tryb slajdy: „plan pełny” sam byłby pół slajdu obok pełnego – automat daje mu cały slajd.
  const miejsca = () => strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).listaUjec().map((u) => `${u.ref} ${u.miejsce}`));
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).ustawTrybKomiksu('slajdy'));
  assert.deepEqual(await miejsca(), ['1/1 1', '1/2 1', '1/3 1', '2/1 1', '2/2 1']);
  // ręcznie „pół slajdu” dla 1/2 – sąsiad 1/3 (automatyczny) dołącza jako druga połowa
  await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const tb = K.scenariuszProjektu();
    let kol = tb.kolumny.indexOf('miejsce na stronie');
    if (kol < 0) { tb.kolumny.push('miejsce na stronie'); tb.wiersze.forEach((w) => w.push('')); kol = tb.kolumny.length - 1; }
    tb.wiersze.forEach((w) => { if (w[0] === '1' && w[1] === '2') w[kol] = '1/2k'; });
  });
  assert.deepEqual(await miejsca(), ['1/1 1', '1/2 1/2k', '1/3 1/2k', '2/1 1', '2/2 1']);

  // Scenariusz: liczba slajdów strony zamiast „nie zmieści się”.
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('historia'));
  const dlg = strona.locator('#dlg-komiks');
  const z1 = dlg.locator('[data-strona="1"] .zajetosc-strony');
  await z1.waitFor();
  assert.equal(await z1.textContent(), '2 slajdy');
  assert.doesNotMatch(await z1.getAttribute('class'), /ponad/);
  assert.equal(await dlg.locator('[data-strona="2"] .zajetosc-strony').textContent(), '2 slajdy');

  // Rysowanie i składanie: tyle slajdów, ile trzeba – puste strony z szablonu znikają.
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  await dlg.locator('[data-ujecia-akcja="rysuj-brakujace"]').click();
  await strona.click('#potwierdz-tak');
  await strona.waitForFunction(() => !document.querySelector('.postep') && document.querySelectorAll('.galeria-ujec .obraz-ujecia img').length === 5, null, { timeout: 30000 });
  const przed = await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).stronyKomiksu(window.seriodruk.stan.projekt).length);
  assert.ok(przed > 4, 'szablon ma więcej stron niż potrzeba');
  await dlg.locator('[data-ujecia-akcja="zloz"]').click();
  if (await strona.locator('#dlg-potwierdz[open]').count()) await strona.click('#potwierdz-tak');
  await strona.waitForFunction(async () => (await import('./js/app/komiks-narzedzia.js')).stronyKomiksu(window.seriodruk.stan.projekt).length === 4, null, { timeout: 10000 });
  const slajdy = await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).stronyKomiksu(window.seriodruk.stan.projekt).map((s) => (s.obiekty || []).filter((o) => o.z_ujecia).map((o) => `${o.z_ujecia.strona}/${o.z_ujecia.kadr}`).join('+')));
  assert.deepEqual(slajdy, ['1/1', '1/2+1/3', '2/1', '2/2']);
  // miniatury złożonych slajdów narysowane od nowa
  await strona.waitForFunction(async () => (await import('./js/app/komiks-narzedzia.js')).stronyKomiksu(window.seriodruk.stan.projekt).every((s) => window.seriodruk.stan.miniatury.has(s.id)), null, { timeout: 20000 });
  await dlg.locator('button[value="zamknij"]').click();

  // Podgląd: w trybie slajdów bez przełącznika; w „książka + slajdy” – Druk / Slajdy.
  await strona.evaluate(async () => (await import('./js/app/podglad-ekran.js')).pokazPodglad());
  await strona.waitForFunction(() => document.body.dataset.ekran === 'podglad');
  await strona.waitForTimeout(300);
  assert.equal(await strona.locator('#podglad-wersja').isVisible(), false);
  await strona.evaluate(async () => (await import('./js/app/podglad-ekran.js')).zamknijPodglad());
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).ustawTrybKomiksu('ksiazka-slajdy'));
  // książka + slajdy (#467 – dwie sekcje): w sekcji slajdów bez samotnej połówki – jedno ujęcie na slajdzie zajmuje cały slajd
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).zlozStrony({ zPlotna: false, sila: true }));
  const samotne = await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt; const sek = K.sekcjaSlajdow(p); const w = sek.wydruk.szerokosc_mm;
    const sl = p.strony.filter((s) => s.sekcja === sek.id);
    return { ile: sl.length, samotne: sl.map((s) => (s.obiekty || []).filter((o) => o.z_ujecia)).filter((k) => k.length === 1 && k[0].width * (k[0].scaleX || 1) < w * 0.9).length };
  });
  assert.ok(samotne.ile > 0);
  assert.equal(samotne.samotne, 0, 'bez pustej połowy slajdu w trybie książka + slajdy');
  // podgląd: obie sekcje; przełącznik przewija do wybranej wersji
  await strona.evaluate(async () => (await import('./js/app/podglad-ekran.js')).pokazPodglad());
  const grupa = strona.locator('#podglad-wersja');
  await grupa.waitFor();
  assert.equal(await grupa.locator('[data-akcja="podglad-druk"]').getAttribute('aria-pressed'), 'true');
  const pierwszySlajd = await strona.evaluate(async () => { const K = await import('./js/app/komiks-narzedzia.js'); const p = window.seriodruk.stan.projekt; return p.strony.find((s) => s.sekcja === K.sekcjaSlajdow(p).id).id; });
  await grupa.locator('[data-akcja="podglad-slajdy"]').click();
  await strona.waitForFunction(() => document.querySelector('#podglad-wersja [data-akcja="podglad-slajdy"]').getAttribute('aria-pressed') === 'true');
  await strona.waitForFunction((id) => { const e = document.querySelector(`#podglad-tresc .podglad-strona[data-id="${id}"]`); const r = e?.getBoundingClientRect(); return r && r.top < innerHeight && r.bottom > 0; }, pierwszySlajd, { timeout: 5000 });
  await grupa.locator('[data-akcja="podglad-druk"]').click();
  await strona.waitForFunction(() => document.querySelector('#podglad-wersja [data-akcja="podglad-druk"]').getAttribute('aria-pressed') === 'true');
  assert.equal(await strona.evaluate(() => document.body.dataset.ekran), 'podglad', 'bez wyjścia do edytora');
  assert.deepEqual(bledy, []);
});
