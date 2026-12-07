// Sejf kluczy AI: hasło podaje się raz na urządzeniu – obrazy zlecane przez łącznik po przeładowaniu karty
// nie pytają znowu o hasło do kluczy.
const test = require('node:test');
const assert = require('node:assert/strict');
const { otworz, nowyProjekt, PNG_2X2 } = require('./pomoc.cjs');

const zapisano = (strona) => strona.waitForFunction(() => document.querySelector('#stan-zapisu').textContent === 'Zapisano', null, { timeout: 15000 });
async function poczekaj(fn, ms = 30000) {
  const koniec = Date.now() + ms;
  for (;;) { const w = fn(); if (w) return w; if (Date.now() > koniec) throw new Error('Za długo'); await new Promise((r) => { setTimeout(r, 200); }); }
}

test('sejf AI: po przeładowaniu obrazy z łącznika nie pytają o hasło do kluczy', async (t) => {
  const { strona, kontekst, baza } = await otworz(t);
  await nowyProjekt(strona, 'Sejf');
  await strona.evaluate(() => document.querySelector('.pasek-narzedzi [data-akcja="dodaj-prostokat"]').click());
  const [pid, idStrony] = await strona.evaluate(() => [window.seriodruk.stan.projekt.id, window.seriodruk.stan.projekt.strony[0].id]);
  await zapisano(strona);
  await kontekst.route('https://generativelanguage.googleapis.com/**', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: PNG_2X2.toString('base64') } }] } }] }) }));
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-gemini');
  });
  await strona.reload();
  await strona.waitForFunction(() => window.seriodruk?.stan?.projekt?.id);
  const { klucz } = baza.ai('utworz_dostep_ai', { p_projekty: [pid], p_opis: 'Claude', p_rola: 'edycja', p_dni: 1 }, baza.konta[0]);
  for (const opis of ['Kot', 'Pies', 'Ptak']) {
    const z = baza.ai('ai_zlec_zadanie', { p_klucz: klucz, p_rodzaj: 'obraz', p_ustawienia: { opis, gdzie: `strona:${idStrony}` } });
    const w = await poczekaj(() => {
      const s = baza.ai('ai_stan_eksportu', { p_klucz: klucz, p_id: z.id });
      return ['gotowe', 'blad'].includes(s.stan) ? s : null;
    }).catch(async (e) => { throw new Error(`${e.message}; okno sejfu: ${await strona.evaluate(() => Boolean(document.querySelector('#dlg-sejf-ai')?.open))}`); });
    assert.equal(w.stan, 'gotowe', w.blad);
  }
  assert.equal(await strona.evaluate(() => Boolean(document.querySelector('#dlg-sejf-ai')?.open)), false);
});

test('sejf AI: karta z nieaktualnym stanem sejfu nie pyta o hasło, gdy urządzenie je zna', async (t) => {
  const { strona } = await otworz(t);
  const st = await strona.evaluate(async () => {
    const { utworzSejf } = await import('./js/sejf-kluczy.js');
    let zapis = null;
    const chm = { sejfAiPobierz: async () => zapis, sejfAiZapisz: async (w) => { zapis = JSON.parse(JSON.stringify(w)); }, sejfAiUsun: async () => { zapis = null; } };
    const stara = utworzSejf(chm, 'konto-x');
    await stara.ma('gemini'); // stara karta zapamiętała „brak sejfu”
    const nowa = utworzSejf(chm, 'konto-x');
    await nowa.zaloz('haslo-do-kluczy-1');
    await nowa.ustaw('gemini', 'G');
    const wynik = [await stara.stan(), stara.klucz('gemini')];
    await stara.ustaw('czat:p:edycja', 'C'); // dopisanie nie gubi klucza z innej karty
    const trzecia = utworzSejf(chm, 'konto-x');
    await trzecia.stan();
    return [...wynik, trzecia.klucz('gemini'), trzecia.klucz('czat:p:edycja')];
  });
  assert.deepEqual(st, ['otwarty', 'G', 'G', 'C']);
});

test('sejf AI: zamknięty sejf – zlecenie obrazu czeka na urządzenie z kluczami, potem pyta z wyjaśnieniem', async (t) => {
  const { strona, baza } = await otworz(t);
  await nowyProjekt(strona, 'Sejf zamknięty');
  await strona.evaluate(() => document.querySelector('.pasek-narzedzi [data-akcja="dodaj-prostokat"]').click());
  const [pid, idStrony] = await strona.evaluate(() => [window.seriodruk.stan.projekt.id, window.seriodruk.stan.projekt.strony[0].id]);
  await zapisano(strona);
  await poczekaj(() => baza.projekty.some((p) => p.id === pid));
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-gemini'); await s.zamknij();
  });
  assert.equal(await strona.evaluate(async () => (await import('./js/app/sejf-ai.js')).sejfOtwartyTutaj()), false);
  const { klucz } = baza.ai('utworz_dostep_ai', { p_projekty: [pid], p_opis: 'Claude', p_rola: 'edycja', p_dni: 1 }, baza.konta[0]);
  const start = Date.now();
  baza.ai('ai_zlec_zadanie', { p_klucz: klucz, p_rodzaj: 'obraz', p_ustawienia: { opis: 'Kot', gdzie: `strona:${idStrony}` } });
  await strona.waitForSelector('#dlg-sejf-ai[open]', { timeout: 30000 });
  assert.ok(Date.now() - start >= 7000, `karta bez otwartego sejfu dała pierwszeństwo innym urządzeniom (${Date.now() - start} ms)`);
  assert.match(await strona.textContent('#dlg-sejf-ai .powod-sejfu'), /Claude zleca obraz/);
});
