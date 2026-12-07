// #459: postęp rysowania ujęć – które ujęcie, krok i czas; błąd jednego ujęcia nie przerywa reszty (znaczek, podsumowanie),
// po 2 błędach z rzędu reszta czeka; łącznik dostaje listę nieudanych. Atrapa Gemini – bez kosztów.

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

test('postęp ujęć: krok i czas na pasku, błąd jednego ujęcia ze znaczkiem, podsumowanie, przerwa po 2 błędach, łącznik', async (t) => {
  const { strona } = await otworz(t);
  const atrapa = { n: 0, zle: new Set([2]), czekaj: 1500 }; // które z kolei zapytanie kończy się błędem
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    atrapa.n += 1;
    const nr = atrapa.n;
    await new Promise((ok) => { setTimeout(ok, atrapa.czekaj); });
    if (atrapa.zle.has(nr)) { await r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ error: { message: `Zły opis ${nr}` } }) }); return; }
    const z = JSON.parse(r.request().postData() || '{}');
    const [a, b] = String(z.generationConfig?.imageConfig?.aspectRatio || '1:1').split(':').map(Number);
    await r.fulfill({ json: { candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: png(a * 4, b * 4, [30 + nr * 11, 120, 90]).toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } } });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Postęp');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Postęp', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  const ile = await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).listaUjec().length);
  assert.equal(ile, 5);

  // Galeria: [Narysuj brakujące] – pasek mówi, które ujęcie, co się dzieje i ile trwa.
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('historia'));
  const dlg = strona.locator('#dlg-komiks');
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  await dlg.locator('[data-ujecia-akcja="rysuj-brakujace"]').click();
  await strona.click('#potwierdz-tak');
  const opis = strona.locator('.postep .postep-opis');
  await strona.waitForFunction(() => /^Ujęcie 1\/1 \(1 z 5\): AI rysuje obraz.* · 0:0[1-9]$/.test(document.querySelector('.postep .postep-opis')?.textContent || ''), null, { timeout: 10000 });
  assert.match(await dlg.locator('.stan-ujec').textContent(), /^Ujęcie 1\/1 \(1 z 5\)/, 'ten sam tekst w oknie');
  // obraz pierwszego ujęcia widać od razu, zanim skończą się następne
  await strona.waitForFunction(() => document.querySelectorAll('.galeria-ujec .obraz-ujecia img').length === 1 && document.querySelector('.postep'), null, { timeout: 10000 });
  await strona.waitForFunction(() => !document.querySelector('.postep') && document.querySelectorAll('.galeria-ujec .obraz-ujecia img').length === 4, null, { timeout: 30000 });
  assert.equal(await opis.count(), 0);
  const blad = dlg.locator('.ujecie[data-ref="1/2"] [data-blad-ujecia]');
  assert.equal(await blad.textContent(), 'Błąd – narysuj jeszcze raz');
  assert.match(await blad.getAttribute('title'), /Zły opis 2/);
  assert.match(await strona.locator('#powiadomienie').textContent(), /^Narysowano 4 z 5 \(ok\. .*\)\. Nie udało się: 1\/2 \(.*Zły opis 2.*\)\./);
  // znaczek także przy kadrze w scenariuszu
  await dlg.locator('.pozycja-studia[data-sekcja="historia"]').click();
  assert.equal(await dlg.locator('[data-ujecie-kadru="1/2"] [data-blad-ujecia]').count(), 1);
  assert.equal(await dlg.locator('[data-ujecie-kadru="1/1"] [data-blad-ujecia]').count(), 0);
  await dlg.locator('button[value="zamknij"]').click();

  // Udane rysowanie zdejmuje znaczek; 2 błędy z rzędu – reszta czeka (każde ujęcie kosztuje).
  atrapa.czekaj = 0;
  atrapa.n = 0; atrapa.zle = new Set([2, 3]);
  const w2 = await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const poz = K.pozycjeUjec([1, 2, 3].map((kadr) => ({ strona: 1, kadr })).concat([{ strona: 2, kadr: 1 }, { strona: 2, kadr: 2 }]));
    const kroki = [];
    const x = await K.rysujUjecia(poz, { postep: (i) => kroki.push(`${i.ref}:${i.krok}`) });
    return { gotowe: x.gotowe, bledy: x.bledy.map((b) => b.ref), pominiete: x.pominiete, kroki, znaczek11: K.bledyUjec.get('1/1') || null, podsumowanie: K.podsumowanieUjec(x) };
  });
  assert.equal(w2.gotowe, 1);
  assert.deepEqual(w2.bledy, ['1/2', '1/3']);
  assert.deepEqual(w2.pominiete, ['2/1', '2/2']);
  assert.equal(atrapa.n, 3, 'po 2 błędach z rzędu bez dalszych zapytań');
  assert.deepEqual(w2.kroki, ['1/1:wzorce', '1/1:rysuje', '1/1:sprawdza', '1/2:wzorce', '1/2:rysuje', '1/3:wzorce', '1/3:rysuje']);
  assert.equal(w2.znaczek11, null, 'udane rysowanie zdejmuje znaczek');
  assert.match(w2.podsumowanie, /Narysowano 1 z 5 .*Nie udało się: 1\/2 \(.*\); 1\/3 \(.*\)\. Przerwano po 2 błędach z rzędu – nie rysowano: 2\/1, 2\/2\./);

  // Łącznik: odpowiedź z listą nieudanych ujęć.
  atrapa.n = 0; atrapa.zle = new Set([1]);
  const r = await strona.evaluate(async () => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('rysuj_ujecia', { strona: 2, kadry: [1, 2] }, {}));
  assert.match(r, /^Narysowano 1 z 2 ujęć \(2\/2 [^)]*\), koszt ok\. .*Nie udało się: 2\/1 \(.*Zły opis 1.*\) – narysuj je jeszcze raz/);
});
