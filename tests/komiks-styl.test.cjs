// Style komiksu (#444): realistyczne style, własny opis stylu, obraz wzorcowy stylu wysyłany jako pierwszy, styl na
// początku opisu, w komiksie domyślnie jakość dokładna. Atrapa Gemini – bez kosztów.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { otworz, krokKomiksu, PNG_2X2, atrapaPolozen } = require('./pomoc.cjs');

test('styl: własny opis, realistyczne style (moduł)', async () => {
  const m = await import(pathToFileURL(path.join(__dirname, '..', 'js', 'komiks-ai.js')).href);
  assert.match(m.STYLE_RYSUNKOW.polrealizm, /^semi-realistic cinematic digital illustration, realistic proportions and anatomy/);
  assert.match(m.STYLE_RYSUNKOW.fotorealizm, /photorealistic/);
  assert.equal(m.stylProjektu({ komiks_ai: { styl: 'wlasny', styl_opis: ' gouache, thick strokes ' } }), 'gouache, thick strokes');
  assert.equal(m.stylProjektu({ komiks_ai: { styl: 'wlasny', styl_opis: '' } }), m.STYLE_RYSUNKOW.bajka, 'pusty własny – styl domyślny');
  assert.equal(m.JAKOSC_KOMIKSU, 'dokladny');
});

test('styl: własny styl i obraz wzorcowy stylu – pierwszy obraz i styl na początku opisu, jakość dokładna', async (t) => {
  const { strona, bledy } = await otworz(t);
  const zapytania = [];
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    if (await atrapaPolozen(r)) return;
    zapytania.push({ url: r.request().url(), tresc: JSON.parse(r.request().postData() || '{}') });
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: PNG_2X2.toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } }) });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Komiks styl');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Komiks styl', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));

  await krokKomiksu(strona, 'postacie');
  const dlg = strona.locator('#dlg-komiks');
  for (const id of ['polrealizm', 'fotorealizm', 'wlasny']) assert.equal(await dlg.locator(`.styl-rysunkow[data-styl="${id}"]`).count(), 1, id);
  for (const id of ['polrealizm', 'fotorealizm']) assert.equal(await dlg.locator(`.styl-rysunkow[data-styl="${id}"] img[src="img/style/${id}.webp"]`).count(), 1, `${id}: przykładowy obrazek`);
  assert.equal(await dlg.locator('.styl-wlasny').isVisible(), false);
  await dlg.locator('input[name="styl"][value="wlasny"]').check({ force: true });
  await dlg.locator('textarea[name="styl_opis"]').fill('gouache illustration, thick brush strokes, muted autumn colours');
  await dlg.locator('input[name="plik-stylu"]').setInputFiles({ name: 'wzor-stylu.png', mimeType: 'image/png', buffer: PNG_2X2 });
  await dlg.locator('.wzor-stylu .obraz-karty img').waitFor();
  await dlg.locator('button[value="zamknij"]').click();
  const k = await strona.evaluate(() => window.seriodruk.stan.projekt.komiks_ai);
  assert.deepEqual([k.styl, k.styl_opis, k.wzor_stylu], ['wlasny', 'gouache illustration, thick brush strokes, muted autumn colours', 'wzor-stylu.png']);

  const wynik = await strona.evaluate(async () => {
    const { wykonajLokalne } = await import('./js/app/czat-narzedzia-lokalne.js');
    return wykonajLokalne('rysuj_kadry', { strona: 1, kadry: [2] }, {});
  });
  assert.match(wynik, /Narysowano 1 kadr/);
  const z = zapytania.at(-1);
  assert.match(z.url, /gemini-3\.1-flash-image(?!-lite)/, 'jakość dokładna');
  const czesci = z.tresc.contents[0].parts;
  assert.equal(czesci.filter((x) => x.inline_data).length, 1, 'obraz stylu (karty szablonu nie mają obrazów)');
  assert.ok(czesci[0].inline_data, 'obraz stylu pierwszy');
  assert.match(czesci.at(-1).text, /^Style: gouache illustration, thick brush strokes, muted autumn colours\. The first attached image is a style reference only: match the rendering style, lighting and level of detail of the first image.*Kadr 2\./);
  // #448: obraz stylu tylko dla tego rysowania – "" wyłącza obraz stylu projektu
  await strona.evaluate(async () => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('rysuj_kadry', { strona: 1, kadry: [3], wzor_stylu: '' }, {}));
  const bez = zapytania.at(-1).tresc.contents[0].parts;
  assert.equal(bez.filter((x) => x.inline_data).length, 0, 'bez obrazu stylu');
  assert.doesNotMatch(bez.at(-1).text, /style reference/);
  assert.deepEqual(bledy, []);
});
