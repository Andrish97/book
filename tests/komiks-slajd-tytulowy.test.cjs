// Slajd tytułowy (#470): okładka zostaje w druku i nie idzie do slajdów – zamiast niej pierwszy slajd z tytułem i obrazem z
// przodu okładki; wyłączany w Przeglądzie; w PDF trybu Slajdy skrót bez „Druk”; tryb widoczny w panelu sekcji komiksu.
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

test('slajd tytułowy: w trybie Slajdy i w slajdach dwóch wersji, z okładki, wyłączany, PDF bez okładki, tryb w panelu sekcji', async (t) => {
  const { strona, bledy } = await otworz(t);
  const wyjatki = [];
  strona.on('pageerror', (e) => wyjatki.push(e.message));
  await projekt(strona);
  const K = (fn, arg) => strona.evaluate(fn, arg);
  // panel sekcji komiksu: tryb (Rozkładany (druk)) z odnośnikiem do studia
  await strona.locator('#wlasciwosci [data-tryb-sekcji]').waitFor();
  assert.match(await strona.locator('#wlasciwosci [data-tryb-sekcji]').textContent(), /Komiks – tryb: Rozkładany \(druk\)/);
  const w1 = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    await M.rysujUjecia(M.pozycjeUjec(M.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    // na przodzie okładki: tytuł i obraz (zasób drugiego ujęcia)
    const okl = p.sekcje.find((s) => s.okladka);
    const st = p.strony.find((x) => x.sekcja === okl.id);
    const u2 = M.listaUjec()[1].obrazGlowny;
    const W = okl.wydruk.szerokosc_mm;
    st.obiekty = [...(st.obiekty || []), { type: 'image', id: 'o-okl-obraz', zasob: u2, src: `zasob:${u2}`, left: W * 0.55, top: 20, width: W * 0.4, height: 100, cropX: 0, cropY: 0 },
      { type: 'textbox', id: 'o-okl-tytul', text: 'Wielka przygoda', left: W * 0.55, top: 10, width: W * 0.4, fontSize: 30, fontFamily: 'Lobster', fill: '#000000', styles: [] },
      { type: 'textbox', id: 'o-okl-tyl', text: 'Tył okładki – większy napis', left: 5, top: 10, width: W * 0.4, fontSize: 40, fill: '#000000', styles: [] }];
    const oklPrzed = JSON.stringify([okl.wydruk.szerokosc_mm, okl.wydruk.wysokosc_mm, st.obiekty.map((o) => [o.left, o.top])]);
    await M.ustawTrybKomiksu('slajdy');
    const sek = p.sekcje.find((s) => s.typ === 'komiks');
    const naSekcji = p.strony.filter((x) => x.sekcja === sek.id);
    const tyt = naSekcji[0];
    const napis = (tyt.obiekty || []).find((o) => o.type === 'textbox');
    const tlo = (tyt.obiekty || []).find((o) => o.kadr_nr != null);
    return { pierwszy: Boolean(tyt.slajd_tytulowy), tytulowych: p.strony.filter((x) => x.slajd_tytulowy).length, napis: napis?.text, pismo: napis?.fontFamily, obraz: tlo?.zasob === u2,
      wStronach: M.stronyKomiksu(p).some((x) => x.slajd_tytulowy), skladka: [Number(sek.skladka) || 0, sek.skladka_druku], pierwszeUjecie: (M.stronyKomiksu(p)[0].obiekty || []).some((o) => o.z_ujecia), okladkaBezZmian: oklPrzed === JSON.stringify([okl.wydruk.szerokosc_mm, okl.wydruk.wysokosc_mm, st.obiekty.map((o) => [o.left, o.top])]) };
  });
  assert.deepEqual([w1.pierwszy, w1.tytulowych, w1.wStronach, w1.pierwszeUjecie], [true, 1, false, true], 'slajd tytułowy pierwszy, poza stronami ujęć');
  assert.equal(w1.napis, 'Wielka przygoda', 'tytuł z przodu okładki (nie większy napis z tyłu)');
  assert.equal(w1.pismo, 'Lobster');
  assert.ok(w1.obraz, 'obraz z przodu okładki');
  assert.deepEqual(w1.skladka, [0, 4], 'slajdy bez składki (#471), składka druku zapamiętana');
  assert.ok(w1.okladkaBezZmian, 'okładka zostaje w formacie druku, elementy na miejscach');

  // PDF w trybie Slajdy: skrót bez „Druk”, na start same slajdy (bez okładki), „Cały projekt (slajdy z okładką)”
  await K(() => document.querySelector('[data-akcja="pdf"]').click());
  await strona.waitForSelector('#dlg-pdf[open]');
  const pdf = await K(() => { const f = document.querySelector('#form-pdf').elements; const sek = window.seriodruk.stan.projekt.sekcje; const zazn = [...document.querySelectorAll('#pdf-lista-sekcji input:checked')].map((i) => sek.find((s) => s.id === i.value).typ); return { widac: !document.querySelector('#pdf-pole-wersja').hidden, wersja: f.wersjaKomiksu.value, druk: f.wersjaKomiksu.querySelector('option[value="druk"]').hidden, obie: f.wersjaKomiksu.querySelector('option[value="obie"]').textContent, zazn, przezn: f.druk.value }; });
  assert.deepEqual(pdf, { widac: true, wersja: 'slajdy', druk: true, obie: 'Cały projekt (slajdy z okładką)', zazn: ['komiks'], przezn: 'podglad' });
  await K(() => document.querySelector('#dlg-pdf').close());

  // wyłączenie w Przeglądzie – slajd znika; włączenie – wraca
  await K(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('przeglad'));
  const pole = strona.locator('#dlg-komiks input[name="slajd-tytulowy"]');
  assert.equal(await pole.isChecked(), true);
  await pole.uncheck();
  await strona.waitForFunction(() => !window.seriodruk.stan.projekt.strony.some((x) => x.slajd_tytulowy) && !document.querySelector('#dlg-komiks input[name="slajd-tytulowy"]').disabled);
  await pole.check();
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.strony.some((x) => x.slajd_tytulowy) && !document.querySelector('#dlg-komiks input[name="slajd-tytulowy"]').disabled);
  // Rozkładany (druk) – bez slajdu; Rozkładany + slajdy – tylko w sekcji slajdów
  await strona.locator('#dlg-komiks select[name="tryb-komiksu"]').selectOption('ksiazka');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.komiks_kadry.tryb === 'ksiazka' && !document.querySelector('#dlg-komiks select[name="tryb-komiksu"]').disabled);
  assert.equal(await K(() => window.seriodruk.stan.projekt.strony.filter((x) => x.slajd_tytulowy).length), 0);
  assert.equal(await K(() => Number(window.seriodruk.stan.projekt.sekcje.find((s) => s.typ === 'komiks').skladka)), 4, 'składka druku wraca');
  assert.equal(await pole.isVisible(), false, 'w druku bez pola slajdu tytułowego');
  await strona.locator('#dlg-komiks select[name="tryb-komiksu"]').selectOption('ksiazka-slajdy');
  await strona.waitForFunction(() => window.seriodruk.stan.projekt.komiks_kadry.tryb === 'ksiazka-slajdy' && !document.querySelector('#dlg-komiks select[name="tryb-komiksu"]').disabled);
  const w2 = await K(() => { const p = window.seriodruk.stan.projekt; const tyt = p.strony.filter((x) => x.slajd_tytulowy); const sl = p.sekcje.find((s) => s.komiks_wersja === 'slajdy'); return { ile: tyt.length, wSlajdach: tyt[0]?.sekcja === sl?.id, pierwszy: p.strony.find((x) => x.sekcja === sl?.id) === tyt[0] }; });
  assert.deepEqual(w2, { ile: 1, wSlajdach: true, pierwszy: true });
  await strona.locator('#dlg-komiks .gora-studia button[value="zamknij"]').click();
  assert.deepEqual(wyjatki, []);
  assert.deepEqual(bledy, []);
});
