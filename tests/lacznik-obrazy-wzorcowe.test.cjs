// Łącznik: obrazy projektu jako obraz stylu i obrazy wzorcowe (#448) – AI wskazuje obraz po nazwie (wgrany przez
// użytkownika albo już w projekcie); aplikacja wysyła go do Gemini (obraz stylu pierwszy, z dopiskiem o stylu).

const test = require('node:test');
const assert = require('node:assert/strict');
const { otworz, nowyProjekt, PNG_2X2 } = require('./pomoc.cjs');

const zapisano = (strona) => strona.waitForFunction(() => document.querySelector('#stan-zapisu').textContent === 'Zapisano', null, { timeout: 15000 });
async function poczekaj(fn, ms = 30000) {
  const koniec = Date.now() + ms;
  for (;;) { const w = fn(); if (w) return w; if (Date.now() > koniec) throw new Error('Za długo'); await new Promise((r) => { setTimeout(r, 200); }); }
}

test('łącznik: generuj_obraz z obrazem stylu i obrazem wzorcowym z projektu; nieznany obraz – błąd', async (t) => {
  const { strona, kontekst, baza } = await otworz(t);
  await nowyProjekt(strona, 'Obrazy wzorcowe');
  await strona.evaluate(() => document.querySelector('.pasek-narzedzi [data-akcja="dodaj-prostokat"]').click());
  const zapytania = [];
  await kontekst.route('https://generativelanguage.googleapis.com/**', async (r) => {
    zapytania.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: PNG_2X2.toString('base64') } }] } }] }) });
  });
  await strona.evaluate(async (b64) => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-gemini');
    const { przyjmijPlik } = await import('./js/obrazy-projektu.js');
    const blob = await (await fetch(`data:image/png;base64,${b64}`)).blob();
    await przyjmijPlik(window.seriodruk.stan.projekt, blob, 'styl-okladki.png');
    await przyjmijPlik(window.seriodruk.stan.projekt, new Blob([await blob.arrayBuffer(), new Uint8Array([0])], { type: 'image/png' }), 'ala.png');
    (await import('./js/app/zapis.js')).zaplanujZapis();
  }, PNG_2X2.toString('base64'));
  const [pid, idRamki, idStrony] = await strona.evaluate(() => [window.seriodruk.stan.projekt.id, window.seriodruk.edytor.canvas.getObjects().find((o) => o.type === 'rect').id, window.seriodruk.stan.projekt.strony[0].id]);
  await zapisano(strona);
  await poczekaj(() => baza.projekty.some((p) => p.id === pid));
  const { klucz } = baza.ai('utworz_dostep_ai', { p_projekty: [pid], p_opis: 'Claude', p_rola: 'edycja', p_dni: 1 }, baza.konta[0]);
  const zlec = async (u) => {
    const z = baza.ai('ai_zlec_zadanie', { p_klucz: klucz, p_rodzaj: 'obraz', p_ustawienia: u });
    return poczekaj(() => { const s = baza.ai('ai_stan_eksportu', { p_klucz: klucz, p_id: z.id }); return ['gotowe', 'blad'].includes(s.stan) ? s : null; });
  };
  const ok = await zlec({ opis: 'Kot na dachu', gdzie: `strona:${idStrony}`, element: idRamki, wzor_stylu: 'styl-okladki.png', wzorce: ['ala.png'] });
  assert.equal(ok.stan, 'gotowe', ok.blad);
  const z = zapytania.at(-1).contents[0].parts;
  assert.equal(z.filter((x) => x.inline_data).length, 2, 'obraz stylu + obraz wzorcowy');
  assert.ok(z[0].inline_data, 'obraz stylu pierwszy');
  assert.match(z.at(-1).text, /^The first attached image is a style reference only.*Kot na dachu/);
  const zle = await zlec({ opis: 'Pies', gdzie: `strona:${idStrony}`, wzor_stylu: 'nie-ma-takiego.png' });
  assert.equal(zle.stan, 'blad');
  assert.match(zle.blad, /nie ma obrazu „nie-ma-takiego\.png”.*styl-okladki\.png/);
});
