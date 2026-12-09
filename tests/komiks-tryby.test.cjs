// Tryby komiksu i miejsca na stronie (#454): pakowanie ujęć według miejsc (1/3, 1/6…), podpowiedź miejsca, które
// dopełni stronę, gotowe układy, książka + slajdy (obraz dla slajdów), tryb swobodny (wymiar, wstawianie na stronę),
// rysowanie ujęcia przy scenariuszu. Atrapa Gemini – bez kosztów.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const zlib = require('node:zlib');
const { pathToFileURL } = require('node:url');
const { otworz } = require('./pomoc.cjs');

const modul = (p) => import(pathToFileURL(path.join(__dirname, '..', 'js', p)).href);
function png(w, h, [r, g, b]) {
  const crc = (buf) => { let c = ~0; for (const x of buf) { c ^= x; for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const kawalek = (typ, dane) => { const d = Buffer.concat([Buffer.from(typ), dane]); const o = Buffer.alloc(4); o.writeUInt32BE(dane.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(d)); return Buffer.concat([o, d, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const wiersz = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3).map((_, i) => [r, g, b][i % 3])]);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), kawalek('IHDR', ihdr), kawalek('IDAT', zlib.deflateSync(Buffer.concat(Array(h).fill(wiersz)))), kawalek('IEND', Buffer.alloc(0))]);
}

test('miejsca (moduł): domyślne z ujęcia, pakowanie na strony, podpowiedź, kształt z miejsca, wymiar', async () => {
  const u = await modul('komiks-ujecia.js');
  assert.equal(u.miejsceAuto('widok ogólny'), '1/2');
  assert.equal(u.miejsceAuto('zbliżenie'), '1/6');
  assert.equal(u.miejsceAuto('zbliżenie', 'ksiazka-slajdy'), '1/6');
  assert.equal(u.miejsceAuto('widok ogólny', 'ksiazka-slajdy'), '1/3');
  assert.equal(u.miejsceAuto('widok ogólny', 'slajdy'), '1');
  assert.equal(u.miejsceAuto('zbliżenie', 'slajdy'), '1/2k');
  assert.equal(u.miejsceNaSlajdzie('1/3'), '1');
  assert.equal(u.miejsceNaSlajdzie('1/6'), '1/2k');
  // 1/2 + 2 × 1/4 – jedna strona: pas u góry, dwie ćwiartki pod nim
  const s1 = u.pakujUjecia([{ ref: 'a', miejsce: '1/2' }, { ref: 'b', miejsce: '1/4' }, { ref: 'c', miejsce: '1/4' }]);
  assert.equal(s1.length, 1);
  assert.deepEqual(s1[0].map((c) => [c.ref, c.x, c.y, c.w, c.h]), [['a', 0, 0, 1, 0.5], ['b', 0, 0.5, 0.5, 0.5], ['c', 0.5, 0.5, 0.5, 0.5]]);
  // 6 × 1/6 – jedna strona; siódme – następna
  assert.deepEqual(u.pakujUjecia(Array.from({ length: 7 }, (_, i) => ({ ref: String(i), miejsce: '1/6' }))).map((s) => s.length), [6, 1]);
  // kolumna 1/3 i 2/3 obok siebie; wymuszona nowa strona
  assert.deepEqual(u.pakujUjecia([{ ref: 'a', miejsce: '1/3k' }, { ref: 'b', miejsce: '2/3k' }, { ref: 'c', miejsce: '1/3', nowaStrona: true }]).map((s) => s.map((c) => c.ref)), [['a', 'b'], ['c']]);
  // podpowiedź: zostało 1/6 – 1/6 dopełnia; zostało 1/2 w trybie książka + slajdy – 1/3 (zmieści się)
  assert.deepEqual(u.podpowiedzMiejsca(1 / 6, u.MIEJSCA_KSIAZKI), { miejsce: '1/6', dopelnia: true });
  assert.deepEqual(u.podpowiedzMiejsca(1 / 2, u.MIEJSCA_KSIAZKA_SLAJDY), { miejsce: '1/3', dopelnia: false });
  assert.equal(u.podpowiedzMiejsca(0, u.MIEJSCA_KSIAZKI), null);
  // kształt z miejsca na A4 w marginesach (190 × 277): 1/3 pas ≈ 2:1 → 21:9 albo 16:9; 1/6 – prawie kwadrat
  const a4 = { x: 0, y: 0, w: 190, h: 277 };
  assert.ok(['16:9', '21:9'].includes(u.ksztaltMiejsca('1/3', a4)));
  assert.ok(['1:1', '5:4', '4:5'].includes(u.ksztaltMiejsca('1/6', a4)));
  assert.deepEqual(u.wymiarUjecia('120×80'), [120, 80]);
  assert.deepEqual(u.wymiarUjecia('120x80 mm'), [120, 80]);
  assert.equal(u.wymiarUjecia('abc'), null);
  // przerwa między kadrami tylko w środku obszaru
  const k = u.kadryZCzesci([{ ref: 'a', x: 0, y: 0, w: 0.5, h: 1 }, { ref: 'b', x: 0.5, y: 0, w: 0.5, h: 1 }], { x: 10, y: 10, w: 100, h: 200 }, 4);
  assert.deepEqual([k[0].punkty[1].x, k[1].punkty[0].x, k[0].punkty[0].x], [58, 62, 10]);
});

test('tryby: podpowiedź w scenariuszu, gotowy układ, książka + slajdy z obrazem dla slajdów, tryb swobodny', async (t) => {
  const { strona, bledy } = await otworz(t);
  const zapytania = [];
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    const z = JSON.parse(r.request().postData() || '{}');
    zapytania.push(z);
    const [a, b] = String(z.generationConfig?.imageConfig?.aspectRatio || '1:1').split(':').map(Number);
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: png(a * 4, b * 4, [30 + zapytania.length * 11, 100, 170]).toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } }) });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Tryby');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Tryby', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  const scen = () => strona.evaluate(async () => { const S = await import('./js/komiks-scenariusz.js'); const K = await import('./js/app/komiks-narzedzia.js'); return S.scenariuszZTabeli(K.scenariuszProjektu()).map((s) => s.kadry.map((k) => k.naStronie)); });

  // Scenariusz: zajętość strony 1, podpowiedź miejsca, które ją dopełni.
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('historia'));
  const dlg = strona.locator('#dlg-komiks');
  const s1 = dlg.locator('[data-strona="1"]');
  await s1.locator('.zajetosc-strony').waitFor();
  // automatyczne miejsca dobrane razem – strona szablonu mieści się bez przepełnienia
  assert.doesNotMatch(await s1.locator('.zajetosc-strony').getAttribute('class'), /ponad/);
  assert.ok(await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).liczbaStronPlanu()) >= 2);
  // kadry 1 i 2 – po 1/3, kadr 3 – podpowiedź 1/3 dopełni stronę
  await s1.locator('[data-kadr="1"] select[name="na-stronie"]').selectOption('1/3');
  await s1.locator('[data-kadr="2"] select[name="na-stronie"]').selectOption('1/3');
  await s1.locator('[data-kadr="3"] select[name="na-stronie"]').selectOption('1/6');
  const podp = s1.locator('[data-kadr="3"] .podpowiedz-miejsca');
  assert.match(await podp.textContent(), /1\/3 strony – pas – dopełni stronę/);
  await podp.click();
  await s1.locator('.zajetosc-strony.pelna').waitFor();
  assert.equal(await s1.locator('.zajetosc-strony').getAttribute('data-zajete'), '1');
  await strona.waitForFunction(() => document.querySelector('.stan-zapisu-scenariusza').textContent === 'Zapisano.');
  assert.deepEqual((await scen())[0], ['1/3', '1/3', '1/3']);
  // rysowanie ujęcia przy scenariuszu – w kształcie z miejsca (1/3 pas)
  await s1.locator('[data-kadr="1"] [data-ujecie-akcja="rysuj"]').click();
  await strona.click('#potwierdz-tak');
  await s1.locator('[data-kadr="1"] .obraz-ujecia-kadru img').waitFor();
  assert.ok(['16:9', '21:9'].includes(zapytania[0].generationConfig.imageConfig.aspectRatio));

  // Strony: gotowy układ 1/2 + 1/4 + 1/4 dla strony 1 – miejsca w scenariuszu, strona złożona.
  // tryb i format – w Przeglądzie (#468); w galerii tylko nazwa trybu
  await dlg.locator('.pozycja-studia[data-sekcja="przeglad"]').click();
  await dlg.locator('select[name="tryb-komiksu"]').waitFor();
  assert.equal(await dlg.locator('select[name="tryb-komiksu"]').inputValue(), 'ksiazka');
  assert.deepEqual(await dlg.locator('select[name="tryb-komiksu"] option').allTextContents(), ['Ręczny', 'Rozkładany (druk)', 'Rozkładany + slajdy', 'Slajdy']);
  assert.equal(await dlg.locator('select[name="format-slajdow"]').isVisible(), false);
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  await dlg.locator('[data-tryb-galerii]').waitFor();
  assert.equal(await dlg.locator('[data-tryb-galerii]').textContent(), 'Tryb komiksu: Rozkładany (druk)');
  assert.equal(await dlg.locator('select[name="tryb-komiksu"]').count(), 0);
  await dlg.locator('.strona-ujec[data-strona="1"] .gotowy-uklad[data-uklad="1/2 1/4 1/4"]').click();
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.strony.some((s) => (s.obiekty || []).filter((o) => o.z_ujecia).length === 3));
  assert.deepEqual((await scen())[0], ['1/2', '1/4', '1/4']);

  // Książka + slajdy: obraz dla slajdów, wersja 16:9 bierze obraz slajdu.
  await dlg.locator('.pozycja-studia[data-sekcja="przeglad"]').click();
  await dlg.locator('select[name="tryb-komiksu"]').selectOption('ksiazka-slajdy');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.komiks_kadry?.tryb === 'ksiazka-slajdy');
  // oba formaty: druku i slajdów; nagłówek studia z trybem
  assert.ok((await dlg.locator('select[name="format-slajdow"] option').allTextContents()).includes('Ekran 16:9 (1920 × 1080)'));
  assert.ok((await dlg.locator('select[name="format-druku"] option').allTextContents()).some((o) => o.startsWith('Zeszyt amerykański')));
  await strona.waitForFunction(() => document.querySelector('.tryb-studia').textContent.startsWith('Tryb: Rozkładany + slajdy') && document.querySelector('.tryb-studia').textContent.endsWith('16:9'));
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  const n0 = zapytania.length;
  // obraz dla slajdów – w karcie ujęcia w scenariuszu (#471)
  await dlg.locator('.pozycja-studia[data-sekcja="historia"]').click();
  await dlg.locator('[data-ujecie-kadru="1/1"] [data-ujecie-akcja="rysuj-slajd"]').click();
  await strona.click('#potwierdz-tak');
  await strona.waitForFunction((n) => document.querySelector('[data-ujecie-kadru="1/1"] [data-ujecie-akcja="rysuj-slajd"] span')?.textContent === 'Slajd – jeszcze raz', n0);
  assert.equal(zapytania[n0].generationConfig.imageConfig.aspectRatio, '16:9', 'obraz dla slajdu – kształt slajdu');
  const u1 = (await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).listaUjec()))[0];
  assert.ok(u1.obrazSlajdu && u1.obrazSlajdu !== u1.obrazGlowny);
  // dwie sekcje (#467): slajd z obrazem dla slajdów, druk – z obrazem z książki
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).synchronizujWersje());
  const wKadrach = await strona.evaluate(() => { const p = window.seriodruk.stan.projekt; return p.sekcje.filter((s) => s.typ === 'komiks').map((s) => p.strony.filter((st) => st.sekcja === s.id).flatMap((st) => st.obiekty || []).find((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 1)?.zasob); });
  assert.deepEqual(wKadrach, [u1.obrazGlowny, u1.obrazSlajdu], 'druk – obraz z książki, slajd – obraz dla slajdów');

  // Tryb ręczny (swobodny): bez składania i bez formatów, wymiar w scenariuszu, wstawienie ujęcia na stronę.
  await dlg.locator('.pozycja-studia[data-sekcja="przeglad"]').click();
  await dlg.locator('select[name="tryb-komiksu"]').selectOption('swobodny');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.komiks_kadry?.tryb === 'swobodny');
  assert.equal(await dlg.locator('select[name="format-druku"]').isVisible(), false);
  assert.equal(await dlg.locator('select[name="format-slajdow"]').isVisible(), false);
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  assert.equal(await dlg.locator('[data-ujecia-akcja="zloz"]').isVisible(), false);
  await dlg.locator('.pozycja-studia[data-sekcja="historia"]').click();
  const wym = dlg.locator('[data-strona="1"] [data-kadr="2"] input[name="wymiar"]');
  await wym.fill('120×80');
  await wym.press('Tab');
  await strona.waitForFunction(() => document.querySelector('.stan-zapisu-scenariusza').textContent === 'Zapisano.');
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  await dlg.locator('.ujecie[data-ujecie="2"] [data-ujecia-akcja="wstaw"]').click();
  await strona.waitForFunction(() => !document.querySelector('#dlg-komiks').open);
  const wstawiony = await strona.evaluate(() => { const o = window.seriodruk.edytor.canvas.getObjects().find((x) => x.z_ujecia?.strona === 1 && x.z_ujecia.kadr === 2); return o && [Math.round(o.width), Math.round(o.height)]; });
  assert.deepEqual(wstawiony, [120, 80]);
  await assert.rejects(strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).zlozStrony()), /trybie ręcznym/);
  assert.deepEqual(bledy, []);
});
