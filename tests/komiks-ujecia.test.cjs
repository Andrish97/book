// Najpierw ujęcia, potem strony (#451): kształt ujęcia (auto z ujęcia, w slajdach z formatu slajdu), układ strony
// dobrany do kształtów obrazów, rysowanie ujęć bez stron, „Złóż strony”, „Inny układ”, wersja druk ↔ slajdy (te same
// obrazy, slajdy po 2 ujęcia, dymki po ujęciu), układ kadrów zachowuje obrazy, łącznik (rysuj_ujecia, zloz_strony).
// Atrapa Gemini – bez kosztów.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const zlib = require('node:zlib');
const { pathToFileURL } = require('node:url');
const { otworz } = require('./pomoc.cjs');

const modul = (p) => import(pathToFileURL(path.join(__dirname, '..', 'js', p)).href);

// PNG w×h jednego koloru – każdy rysunek atrapy inny (te same pliki łączą się w jeden obraz projektu).
function png(w, h, [r, g, b]) {
  const crc = (buf) => { let c = ~0; for (const x of buf) { c ^= x; for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const kawalek = (typ, dane) => { const d = Buffer.concat([Buffer.from(typ), dane]); const o = Buffer.alloc(4); o.writeUInt32BE(dane.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(d)); return Buffer.concat([o, d, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const wiersz = Buffer.concat([Buffer.from([0]), Buffer.alloc(w * 3).map((_, i) => [r, g, b][i % 3])]);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), kawalek('IHDR', ihdr), kawalek('IDAT', zlib.deflateSync(Buffer.concat(Array(h).fill(wiersz)))), kawalek('IEND', Buffer.alloc(0))]);
}

test('ujęcia (moduł): kształt automatyczny, slajdy po 2, układ z najmniejszym przycinaniem, kolumna „kształt”', async () => {
  const u = await modul('komiks-ujecia.js');
  const s = await modul('komiks-scenariusz.js');
  assert.equal(u.ksztaltAuto('widok ogólny'), '16:9');
  assert.equal(u.ksztaltAuto('zbliżenie'), '1:1');
  assert.equal(u.ksztaltAuto('plan pełny'), '3:4');
  assert.equal(u.ksztaltAuto(''), '4:3');
  assert.equal(u.ksztaltAuto('plan pełny', 'slajdy', 16 / 9, 1), '16:9', 'slajd 16:9, jedno ujęcie');
  assert.equal(u.ksztaltAuto('plan pełny', 'slajdy', 16 / 9, 2), '1:1', 'dwa obok siebie na 16:9');
  assert.equal(u.ksztaltAuto('', 'slajdy', 4 / 3, 1), '4:3');
  assert.equal(u.ksztaltAuto('', 'slajdy', 4 / 3, 2), '3:4');
  assert.equal(u.ksztaltKadru({ ksztalt: '9:16', ujecie: 'widok ogólny' }), '9:16', 'wybrany kształt wygrywa');
  assert.deepEqual(u.kawalkiStrony([1, 2, 3, 4, 5], true), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(u.kawalkiStrony([1, 2, 3], false), [[1, 2, 3]]);
  // A4 w marginesach (190 × 277): dwa szerokie obrazy – jeden pod drugim; trzy pionowe – nie w jednej kolumnie
  const obszar = { x: 10, y: 10, w: 190, h: 277 };
  const szerokie = u.ukladyUjec([16 / 9, 16 / 9], obszar);
  assert.deepEqual(szerokie[0].rzedy, [1, 1]);
  const pionowe = u.ukladyUjec([9 / 16, 9 / 16, 9 / 16], obszar);
  assert.ok(pionowe[0].rzedy.length < 3, 'pionowe obrazy nie jeden pod drugim');
  for (const w of [...szerokie, ...pionowe]) for (const k of w.kadry) for (const p of k) assert.ok(p.x >= 9.99 && p.x <= 200.01 && p.y >= 9.99 && p.y <= 287.01, 'kadr w obszarze');
  assert.ok(szerokie.length >= 2, 'kilka wariantów');
  // slajd 16:9 bez przerw: dwa obrazy 1:1 – obok siebie
  assert.deepEqual(u.ukladyUjec([1, 1], { x: 0, y: 0, w: 338.67, h: 190.5 }, { rynna: 0, wRzedzie: 2 })[0].rzedy, [2]);
  assert.equal(u.rodzajKsztaltu('16:9'), 'poziomy');
  assert.equal(u.rodzajKsztaltu('21:9'), 'szeroki');
  // kolumna „kształt” dochodzi tylko, gdy któryś kadr ma kształt
  const tb = { kolumny: [...s.KOLUMNY_SCENARIUSZA], wiersze: [] };
  s.scenariuszDoTabeli(tb, [{ nr: 1, kadry: [{ nr: 1, ujecie: '', miejsce: '', wKadrze: [], gra: [], rekwizyty: [], opis: 'a', kwestie: [] }] }]);
  assert.ok(!tb.kolumny.includes('kształt'));
  s.scenariuszDoTabeli(tb, [{ nr: 1, kadry: [{ nr: 1, ksztalt: '9:16', ujecie: '', miejsce: '', wKadrze: [], gra: [], rekwizyty: [], opis: 'a', kwestie: [] }] }]);
  assert.ok(tb.kolumny.includes('kształt'));
  assert.equal(s.scenariuszZTabeli(tb)[0].kadry[0].ksztalt, '9:16');
});

test('ujęcia: rysowanie bez stron, złożenie stron, inny układ, wersja slajdy i z powrotem, układ kadrów zachowuje obrazy, łącznik', async (t) => {
  const { strona, bledy } = await otworz(t);
  const zapytania = [];
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    const z = JSON.parse(r.request().postData() || '{}');
    zapytania.push(z);
    const [a, b] = String(z.generationConfig?.imageConfig?.aspectRatio || '1:1').split(':').map(Number);
    const obraz = png(a * 4, b * 4, [40 + zapytania.length * 9, 90, 160]);
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: obraz.toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } }) });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Ujęcia');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Ujęcia', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  const ujecia = () => strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).listaUjec());
  const lista = await ujecia();
  assert.ok(lista.length >= 3 && lista.every((u) => !u.obraz));
  // Scenariusz (#454): miejsce kadru 1 na stronie – 1/3 strony jako kolumna (wysoki obraz, 9:16).
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('historia'));
  const dlg = strona.locator('#dlg-komiks');
  const kadr1 = dlg.locator('[data-strona="1"] [data-kadr="1"]');
  assert.match(await kadr1.locator('select[name="na-stronie"] option').first().textContent(), /^Na stronie: auto – /);
  await kadr1.locator('select[name="na-stronie"]').selectOption('1/3k');
  assert.match(await kadr1.locator('.ksztalt-z-miejsca').textContent(), /9:16/);
  await strona.waitForFunction(() => document.querySelector('.stan-zapisu-scenariusza').textContent === 'Zapisano.');

  // Strony: galeria tylko do układania (#471) – bez rysowania, wgrywania i dymków; klik w obraz – karta ujęcia w scenariuszu.
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  await dlg.locator('.galeria-ujec .ujecie').first().waitFor();
  assert.equal(await dlg.locator('.galeria-ujec .ujecie').count(), lista.length);
  assert.equal(await dlg.locator('.ujecie[data-strona="1"][data-kadr="1"] .ksztalt-ujecia').getAttribute('style'), 'aspect-ratio: 9 / 16');
  assert.equal(await dlg.locator('.galeria-ujec [data-ai], .galeria-ujec [data-ujecia-akcja="wgraj"], .galeria-ujec [data-ujecia-akcja="dymki"]').count(), 0);
  assert.equal(await dlg.locator('.inna-droga').count(), 0, 'inna droga (kadry, potem obrazy) – tylko w trybie ręcznym');
  await dlg.locator('.ujecie[data-strona="1"][data-kadr="2"] [data-ujecia-akcja="otworz"]').click();
  await dlg.locator('.kadr-scenariusza.wskazany [data-ujecie-kadru="1/2"]').waitFor();
  // rysowanie brakujących – u góry scenariusza (z potwierdzeniem kosztu)
  await dlg.locator('[data-scenariusz-akcja="rysuj-brakujace"]').click();
  await strona.click('#potwierdz-tak');
  await strona.waitForFunction((n) => document.querySelectorAll('.obraz-ujecia-kadru img').length === n, lista.length, { timeout: 30000 });
  await dlg.locator('.pozycja-studia[data-sekcja="obrazy"]').click();
  await strona.waitForFunction((n) => document.querySelectorAll('.galeria-ujec .obraz-ujecia img').length === n, lista.length);
  assert.equal(zapytania.length, lista.length);
  assert.equal(zapytania[0].generationConfig.imageConfig.aspectRatio, '9:16', 'kształt z miejsca wybranego w scenariuszu');
  const po = await ujecia();
  assert.ok(po.every((u) => u.obraz), 'każde ujęcie ma obraz');
  assert.equal(new Set(po.map((u) => u.obraz)).size, po.length);

  // Złóż strony: kadry z obrazami ujęć, przypisane do ujęć.
  await dlg.locator('[data-ujecia-akcja="zloz"]').click();
  await strona.waitForFunction(() => (window.seriodruk.stan.projekt.strony.find((s) => (s.obiekty || []).some((o) => o.z_ujecia))));
  const strony = () => strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    const w = p.sekcje.find((s) => s.typ === 'komiks').wydruk;
    return { format: [w.szerokosc_mm, w.wysokosc_mm], wersja: K.wersjaKomiksu(), strony: K.stronyKomiksu(p).map((s) => ({ uklad: s.uklad_ujec, kadry: (s.obiekty || []).filter((o) => o.kadr_nr != null).map((o) => ({ nr: o.kadr_nr, zasob: o.zasob, u: o.z_ujecia && `${o.z_ujecia.strona}/${o.z_ujecia.kadr}` })), dymki: (s.obiekty || []).filter((o) => o.z_dialogu).length })).filter((s) => s.kadry.some((k) => k.u)) };
  });
  const druk = await strony();
  const naStronach = druk.strony.flatMap((s) => s.kadry);
  assert.equal(naStronach.filter((k) => k.u).length, po.length, 'każde ujęcie w kadrze');
  assert.ok(naStronach.filter((k) => k.u).every((k) => k.zasob === po.find((u) => `${u.strona}/${u.kadr}` === k.u).obraz), 'obraz ujęcia w swoim kadrze');
  // Przypisanie ujęć do stron: od ujęcia 2 nowa strona – ujęcie 2 i dalsze ujęcia strony 1 przechodzą na nową stronę.
  const ileStron = druk.strony.length;
  await dlg.locator('.ujecie[data-ujecie="2"] [data-ujecia-akcja="nowa-strona"]').click();
  await strona.waitForFunction((n) => document.querySelectorAll('.galeria-ujec .strona-ujec').length === n + 1, ileStron);
  assert.equal((await strony()).strony.length, ileStron + 1);
  assert.deepEqual((await ujecia()).find((u) => u.nr === 2).poczatek, true);
  await dlg.locator('.ujecie[data-ujecie="2"] [data-ujecia-akcja="do-poprzedniej"]').click();
  await strona.waitForFunction((n) => document.querySelectorAll('.galeria-ujec .strona-ujec').length === n, ileStron);
  assert.equal((await strony()).strony.length, ileStron, 'nadmiarowa strona z ujęć znika');
  // Inny układ strony 1 – te same obrazy, inny wariant.
  await dlg.locator('.strona-ujec[data-strona="1"] [data-ujecia-akcja="inny-uklad"]').click();
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.strony.some((s) => s.uklad_ujec === 1));

  // Dymki z kwestii, potem wersja „slajdy 16:9”: format ekranu, slajdy po 2 ujęcia, dymki w kadrach ujęć.
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).ustawDymki());
  const kwestii = await strona.evaluate(async () => { const { scenariuszZTabeli } = await import('./js/komiks-scenariusz.js'); const K = await import('./js/app/komiks-narzedzia.js'); return scenariuszZTabeli(K.scenariuszProjektu()).reduce((a, s) => a + s.kadry.reduce((b, k) => b + k.kwestie.filter((q) => q.tekst).length, 0), 0); });
  // tryb Slajdy w Przeglądzie (#468)
  await dlg.locator('.pozycja-studia[data-sekcja="przeglad"]').click();
  await dlg.locator('select[name="tryb-komiksu"]').selectOption('slajdy');
  // koniec przełączania: format slajdów widoczny po złożeniu stron
  await strona.waitForFunction(() => document.querySelector('select[name="format-slajdow"]')?.value === '16:9' && !document.querySelector('select[name="tryb-komiksu"]').disabled && window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk.szerokosc_mm === 338.67);
  const slajdy = await strony();
  assert.deepEqual(slajdy.format, [338.67, 190.5]);
  assert.ok(slajdy.strony.every((s) => s.kadry.length <= 2), 'najwyżej 2 ujęcia na slajdzie');
  const ileSlajdow = await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).liczbaStronPlanu());
  assert.equal(slajdy.strony.length, ileSlajdow);
  assert.deepEqual(slajdy.strony.flatMap((s) => s.kadry.map((k) => k.zasob)).sort(), naStronach.filter((k) => k.u).map((k) => k.zasob).sort(), 'te same obrazy');
  await strona.waitForFunction((n) => window.seriodruk.stan.projekt.strony.reduce((a, s) => a + (s.obiekty || []).filter((o) => o.z_dialogu).length, 0) === n, kwestii);
  // Z powrotem do druku – format wraca.
  await dlg.locator('select[name="tryb-komiksu"]').selectOption('ksiazka');
  await strona.waitForFunction((w) => !document.querySelector('select[name="tryb-komiksu"]').disabled && window.seriodruk.stan.projekt.komiks_kadry?.wyglad !== 'slajdy' && window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk.szerokosc_mm === w, druk.format[0]);
  const znow = await strony();
  assert.deepEqual(znow.format, druk.format);
  assert.equal(znow.strony.length, druk.strony.length);
  await dlg.locator('.gora-studia button[value="zamknij"]').click();

  // Układ kadrów na stronie zachowuje obrazy kadrów o tych samych numerach.
  const przed = await strona.evaluate(() => window.seriodruk.edytor.canvas.getObjects().filter((o) => o.kadr_nr != null).map((o) => [o.kadr_nr, o.zasob]).sort());
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).ulozKadry('2-poziom'));
  await strona.waitForFunction(() => window.seriodruk.edytor.canvas.getObjects().filter((o) => o.kadr_nr != null && o.zasob).length >= 1);
  const poUkladzie = await strona.evaluate(() => window.seriodruk.edytor.canvas.getObjects().filter((o) => o.kadr_nr != null).map((o) => [o.kadr_nr, o.zasob]).sort());
  for (const [nr, z] of poUkladzie) if (z) assert.equal(z, przed.find((x) => x[0] === nr)?.[1]);

  // Łącznik: rysuj_ujecia (tylko wskazane kadry, od nowa) i zloz_strony z wariantem.
  const n0 = zapytania.length;
  const r1 = await strona.evaluate(async () => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('rysuj_ujecia', { strona: 1, kadry: [2] }, {}));
  assert.match(r1, /Narysowano 1 z 1 ujęć/);
  assert.equal(zapytania.length, n0 + 1);
  const r2 = await strona.evaluate(async () => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('zloz_strony', { strony: [1], uklad: 2 }, {}));
  assert.match(r2, /Złożono 1 stron.*Strony: 1 – ujęcia 1\/1, 1\/2.*wariantów układu: \d/);
  // łącznik przypisuje ujęcia do stron: każde ujęcie strony 1 scenariusza na osobnej stronie
  const refy = (await ujecia()).filter((u) => u.strona === 1).map((u) => u.ref);
  const reszta = (await ujecia()).filter((u) => u.strona !== 1 && u.poczatek).map((u) => u.ref);
  const r3 = await strona.evaluate(async (podzial) => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('zloz_strony', { podzial }, {}), [...refy, ...reszta]);
  assert.match(r3, new RegExp(`Strony: 1 – ujęcia ${refy[0]} \\(`));
  await assert.rejects(strona.evaluate(async () => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('zloz_strony', { podzial: ['9/9'] }, {})), /Nie ma ujęć 9\/9/);
  assert.deepEqual(bledy, []);
});

test('ujęcia: przeciąganie między stronami, nowa strona, strzałki, kolejność z łącznika (#452)', async (t) => {
  const { strona, bledy } = await otworz(t);
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Przeciąganie');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Przeciąganie', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  // wszystkie ujęcia 1/6 strony – przeniesione ujęcia mieszczą się na stronach
  await strona.evaluate(async () => {
    const S = await import('./js/komiks-scenariusz.js'); const K = await import('./js/app/komiks-narzedzia.js');
    const tb = K.scenariuszProjektu(); const sc = S.scenariuszZTabeli(tb);
    for (const s of sc) for (const k of s.kadry) k.naStronie = '1/6';
    S.scenariuszDoTabeli(tb, sc);
  });
  // obrazy ujęć z urządzenia (bez AI), strony złożone
  const pliki = (await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).listaUjec())).map((u, i) => ({ ...u, dane: png(8, 6, [30 * i, 120, 200]).toString('base64') }));
  await strona.evaluate(async (lista) => {
    const K = await import('./js/app/komiks-narzedzia.js');
    for (const u of lista) await K.wgrajUjecie(new File([Uint8Array.from(atob(u.dane), (c) => c.charCodeAt(0))], `u${u.nr}.png`, { type: 'image/png' }), u.strona, u.kadr);
    await K.zlozStrony();
  }, pliki);
  const plan = () => strona.evaluate(async () => { const K = await import('./js/app/komiks-narzedzia.js'); const l = K.listaUjec(); return [...new Set(l.map((u) => u.naStronie))].map((n) => l.filter((u) => u.naStronie === n).map((u) => u.ref)); });
  const przed = await plan();
  assert.ok(przed.length >= 2 && przed[0].length >= 2);
  await strona.setViewportSize({ width: 1280, height: 2400 }); // całe strony galerii widoczne – przeciąganie myszą bez przewijania
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('obrazy'));
  const dlg = strona.locator('#dlg-komiks');
  await dlg.locator('.galeria-ujec .ujecie').first().waitFor();
  // pierwsze ujęcie strony 2 przeciągnięte na pierwsze ujęcie strony 1 – staje przed nim
  const z2 = przed[1][0];
  await dlg.locator(`.ujecie[data-ref="${z2}"]`).dragTo(dlg.locator(`.ujecie[data-ref="${przed[0][0]}"]`));
  await strona.waitForFunction((r) => document.querySelector('.galeria-ujec .ujecie')?.dataset.ref === r, z2);
  let po = await plan();
  assert.deepEqual(po[0], [z2, ...przed[0]]);
  assert.deepEqual(po.flat().filter((r) => r !== z2), przed.flat().filter((r) => r !== z2));
  // strona komiksu złożona od nowa: kadr z ujęciem z2 na stronie 1
  assert.equal(await strona.evaluate(async (r) => { const K = await import('./js/app/komiks-narzedzia.js'); return K.stronyKomiksu(window.seriodruk.stan.projekt)[0].obiekty.some((o) => o.z_ujecia && `${o.z_ujecia.strona}/${o.z_ujecia.kadr}` === r); }, z2), true);
  // ostatnie ujęcie strony 1 na pole „nowa strona”
  const ost = po[0].at(-1);
  await dlg.locator(`.ujecie[data-ref="${ost}"]`).dragTo(dlg.locator('[data-ujecia-cel="nowa-strona"]'));
  await strona.waitForFunction((n) => document.querySelectorAll('.galeria-ujec .strona-ujec').length === n + 1, po.length);
  po = await plan();
  assert.deepEqual(po.at(-1), [ost]);
  // strzałki: z2 o jedno miejsce później – za dawne pierwsze ujęcie strony 1
  await dlg.locator(`.ujecie[data-ref="${z2}"] [aria-label="Ujęcie 1 później"]`).click();
  await strona.waitForFunction((r) => document.querySelectorAll('.galeria-ujec .ujecie')[1]?.dataset.ref === r, z2);
  assert.deepEqual((await plan())[0].slice(0, 2), [przed[0][0], z2]);
  // łącznik: kolejność ujęć wprost
  const odwrotnie = [...przed.flat()].reverse();
  const w = await strona.evaluate(async (k) => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('zloz_strony', { kolejnosc: k, podzial: [k[0]] }, {}), odwrotnie);
  assert.match(w, /Złożono/);
  assert.deepEqual((await plan()).flat(), odwrotnie);
  await assert.rejects(strona.evaluate(async () => (await import('./js/app/czat-narzedzia-lokalne.js')).wykonajLokalne('zloz_strony', { kolejnosc: ['7/7'] }, {})), /Nie ma ujęć 7\/7/);
  assert.deepEqual(bledy, []);
});

test('formaty druku komiksu: przełącznik wersji, ze slajdów wprost na mangę, okno sekcji (#453)', async (t) => {
  const { strona, bledy } = await otworz(t);
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Formaty');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Formaty', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  const wydruk = () => strona.evaluate(() => { const w = window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk; return [w.format, w.szerokosc_mm, w.wysokosc_mm]; });
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('przeglad'));
  const dlg = strona.locator('#dlg-komiks');
  const wersja = dlg.locator('select[name="format-druku"]');
  await wersja.waitFor();
  const opcje = await wersja.locator('option').allTextContents();
  for (const n of ['Zeszyt amerykański (168 × 260 mm)', 'Album europejski (216 × 285 mm)', 'Powieść graficzna (170 × 240 mm)', 'Manga (B6) (128 × 182 mm)']) assert.ok(opcje.includes(n), n);
  // zeszyt amerykański: format stron, strony złożone z ujęć
  await wersja.selectOption('druk:komiks-us');
  await strona.click('#potwierdz-tak');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk.format === 'komiks-us');
  assert.deepEqual(await wydruk(), ['komiks-us', 168, 260]);
  await strona.waitForFunction(() => document.querySelector('select[name="format-druku"]').value === 'druk:komiks-us');
  assert.ok(await strona.evaluate(() => window.seriodruk.stan.projekt.strony.some((s) => (s.obiekty || []).some((o) => o.z_ujecia))));
  // tryb Slajdy, z powrotem Rozkładany (druk) i manga
  await dlg.locator('select[name="tryb-komiksu"]').selectOption('slajdy');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk.szerokosc_mm === 338.67);
  await dlg.locator('select[name="tryb-komiksu"]').selectOption('ksiazka');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk.format === 'komiks-us' && !document.querySelector('select[name="format-druku"]').disabled);
  await wersja.selectOption('druk:komiks-manga');
  await strona.click('#potwierdz-tak');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk.format === 'komiks-manga');
  assert.deepEqual(await wydruk(), ['komiks-manga', 128, 182]);
  assert.equal(await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).wersjaKomiksu()), 'druk');
  // okno sekcji: grupa „Komiks” w liście formatów, wybrany format
  await dlg.locator('.gora-studia button[value="zamknij"]').click();
  const nazwa = await strona.evaluate(async () => (await import('./js/app/panel-strony.js')).nazwaFormatu(window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').wydruk));
  assert.equal(nazwa, 'Manga (B6)');
  await strona.evaluate(async () => { const x = window.seriodruk.stan.projekt; (await import('./js/app/sekcje.js')).otworzUstawieniaSekcji(x.sekcje.find((s) => s.typ === 'komiks').id); });
  const sel = strona.locator('#dlg-sekcja select[name="format"]');
  await sel.waitFor();
  assert.equal(await sel.inputValue(), 'komiks-manga');
  assert.deepEqual(await sel.locator('optgroup option').allTextContents(), ['Zeszyt amerykański (168 × 260 mm)', 'Album europejski (216 × 285 mm)', 'Powieść graficzna (170 × 240 mm)', 'Manga (B6) (128 × 182 mm)']);
  await sel.selectOption('komiks-album');
  assert.deepEqual([await strona.inputValue('#dlg-sekcja [name="szerokosc_mm"]'), await strona.inputValue('#dlg-sekcja [name="wysokosc_mm"]')], ['216', '285']);
  assert.deepEqual(bledy, []);
});
