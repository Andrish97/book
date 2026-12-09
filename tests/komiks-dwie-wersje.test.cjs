// #467: tryb książka + slajdy – dwie sekcje (druk i slajdy) z tych samych ujęć, obie widoczne w stronach i do eksportu;
// miejsca tylko 1/3 i 1/6 (strona druku = 3 slajdy). Atrapa Gemini – bez kosztów.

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

test('dwie wersje: sekcja slajdów, obie złożone, przełącznik przechodzi do tego samego ujęcia, dymki wspólne, wyjście z trybu', async (t) => {
  const { strona, bledy } = await otworz(t);
  const wyjatki = [];
  strona.on('pageerror', (e) => wyjatki.push(e.message));
  await projekt(strona);
  const K = (fn, arg) => strona.evaluate(fn, arg);
  const w1 = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    await M.ustawTrybKomiksu('ksiazka-slajdy');
    const miejsca = M.listaUjec().map((u) => u.miejsce);
    await M.rysujUjecia(M.pozycjeUjec(M.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    await M.zlozStrony({ zPlotna: false, sila: true });
    const sek = p.sekcje.filter((s) => s.typ === 'komiks');
    const naSekcji = (s) => p.strony.filter((st) => st.sekcja === s.id && !st.slajd_tytulowy); // bez slajdu tytułowego (#470)
    const ujecia = (s) => naSekcji(s).map((st) => (st.obiekty || []).filter((o) => o.z_ujecia).map((o) => `${o.z_ujecia.strona}/${o.z_ujecia.kadr}`).join('+'));
    const dymki = (s) => naSekcji(s).reduce((a, st) => a + (st.obiekty || []).filter((o) => o.z_dialogu).length, 0);
    return { miejsca, sekcje: sek.map((s) => [s.nazwa, s.komiks_wersja || 'druk', Math.round(s.wydruk.szerokosc_mm)]), druk: ujecia(sek[0]).filter(Boolean), slajdy: ujecia(sek[1]), dymki: [dymki(sek[0]), dymki(sek[1])], dwie: M.dwieWersje() };
  });
  assert.equal(w1.dwie, true);
  assert.ok(w1.miejsca.every((m) => ['1/3', '1/6'].includes(m)), `tylko 1/3 i 1/6: ${w1.miejsca}`);
  assert.equal(w1.sekcje.length, 2);
  assert.deepEqual(w1.sekcje[1].slice(0, 2), ['Komiks – slajdy', 'slajdy']);
  assert.equal(w1.sekcje[1][2], 339, 'slajd 16:9');
  // strona druku = 3 rzędy = 3 slajdy: te same ujęcia w obu wersjach
  assert.deepEqual(w1.druk.join('+').split('+').sort(), w1.slajdy.join('+').split('+').sort());
  assert.ok(w1.slajdy.length >= w1.druk.length && w1.slajdy.length <= w1.druk.length * 3);
  assert.deepEqual(w1.dymki, [5, 5], 'dymki w obu wersjach');

  // Edytor: strona druku z ujęciem 1/2 → [Slajdy] → slajd z tym samym ujęciem; przesunięty dymek – też w druku.
  const w2 = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const z = await import('./js/app/zapis.js');
    const p = window.seriodruk.stan.projekt;
    const druk = p.sekcje.find((s) => s.typ === 'komiks' && s.komiks_wersja !== 'slajdy');
    const st = p.strony.find((x) => x.sekcja === druk.id && (x.obiekty || []).some((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 2));
    await window.seriodruk.przejdzDoStrony(p.strony.indexOf(st));
    // zaznaczony kadr 1/2 – przełącznik przechodzi do slajdu z tym ujęciem
    window.seriodruk.edytor.zaznacz(window.seriodruk.edytor.canvas.getObjects().find((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 2).id);
    await M.przelaczWersjeEdytora(true);
    const teraz = p.strony[window.seriodruk.stan.indeks];
    const naSlajdzie = p.sekcje.find((s) => s.id === teraz.sekcja).komiks_wersja === 'slajdy' && (teraz.obiekty || []).some((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 2);
    const c = window.seriodruk.edytor.canvas;
    const d = c.getObjects().find((o) => o.z_dialogu?.klucz.startsWith('1|2|'));
    const kadr = c.getObjects().find((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 2);
    d.set({ left: kadr.left + kadr.width * (kadr.scaleX || 1) * 0.6 }); d.setCoords(); c.fire('object:modified', { target: d });
    z.zapiszBiezacyCel();
    await M.przelaczWersjeEdytora(false);
    const wDruku = p.strony[window.seriodruk.stan.indeks];
    const dd = (wDruku.obiekty || []).find((o) => o.z_dialogu?.klucz.startsWith('1|2|'));
    const kk = (wDruku.obiekty || []).find((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 2);
    const pasek = document.querySelector('#edytor-wersja [data-akcja="edytor-druk"]').getAttribute('aria-pressed');
    return { naSlajdzie, wDruku: wDruku === st, x: (dd.left - kk.left) / (kk.width * (kk.scaleX || 1)), pasek };
  });
  assert.equal(w2.naSlajdzie, true, 'slajd z tym samym ujęciem');
  assert.equal(w2.wDruku, true, 'powrót na tę samą stronę druku');
  assert.ok(Math.abs(w2.x - 0.6) < 0.08, `dymek przesunięty na slajdzie – też w druku (${w2.x})`);
  assert.equal(w2.pasek, 'true');

  // Podgląd: obie sekcje; eksport – osobne sekcje do wyboru.
  await K(async () => (await import('./js/app/podglad-ekran.js')).pokazPodglad());
  await strona.locator('#podglad-wersja').waitFor();
  const wPodgladzie = await K(() => { const p = window.seriodruk.stan.projekt; const ids = new Set([...document.querySelectorAll('#podglad-tresc .podglad-strona[data-id]')].map((e) => e.dataset.id)); return p.sekcje.filter((s) => s.typ === 'komiks').map((s) => p.strony.filter((st) => st.sekcja === s.id).every((st) => ids.has(st.id))); });
  assert.deepEqual(wPodgladzie, [true, true]);
  await K(() => document.querySelector('#podglad-wersja [data-akcja="podglad-slajdy"]').click());
  await strona.waitForFunction(() => document.querySelector('#podglad-wersja [data-akcja="podglad-slajdy"]').getAttribute('aria-pressed') === 'true', null, { timeout: 20000 });
  await K(async () => (await import('./js/app/podglad-ekran.js')).zamknijPodglad());

  // Eksport PDF (#468): skrót „Wersja komiksu” – druk (bez slajdów), slajdy (sama sekcja, do oglądania), obie (cały projekt).
  await K(() => document.querySelector('[data-akcja="pdf"]').click());
  await strona.waitForSelector('#dlg-pdf[open]');
  const pdf = () => K(() => { const f = document.querySelector('#form-pdf').elements; const sl = window.seriodruk.stan.projekt.sekcje.find((s) => s.komiks_wersja === 'slajdy').id; const zazn = [...document.querySelectorAll('#pdf-lista-sekcji input:checked')].map((i) => i.value); return { wersja: f.wersjaKomiksu.value, zakres: f.zakres.value, druk: f.druk.value, slajdy: zazn.includes(sl), inne: zazn.filter((x) => x !== sl).length }; });
  assert.equal(await strona.locator('#pdf-pole-wersja').isVisible(), true);
  const wszystkich = await K(() => document.querySelectorAll('#pdf-lista-sekcji input').length);
  const naSlajdzie = await K(() => { const p = window.seriodruk.stan.projekt; return p.sekcje.find((s) => s.id === p.strony[window.seriodruk.stan.indeks].sekcja).komiks_wersja === 'slajdy'; });
  assert.equal((await pdf()).wersja, naSlajdzie ? 'slajdy' : 'druk', 'na start – wersja bieżącej sekcji');
  await strona.selectOption('#form-pdf select[name="wersjaKomiksu"]', 'druk');
  assert.deepEqual(await pdf(), { wersja: 'druk', zakres: 'sekcje', druk: (await pdf()).druk, slajdy: false, inne: wszystkich - 1 });
  await strona.selectOption('#form-pdf select[name="wersjaKomiksu"]', 'slajdy');
  assert.deepEqual(await pdf(), { wersja: 'slajdy', zakres: 'sekcje', druk: 'podglad', slajdy: true, inne: 0 });
  await strona.selectOption('#form-pdf select[name="wersjaKomiksu"]', 'obie');
  assert.equal((await pdf()).zakres, 'wszystko');
  // ręczna zmiana zakresu – „Własny wybór sekcji”
  await strona.selectOption('#form-pdf select[name="zakres"]', 'strony');
  assert.equal((await pdf()).wersja, 'wlasne');
  await K(() => document.querySelector('#dlg-pdf').close());

  // Wyjście z trybu: sekcja slajdów znika, druk zostaje.
  const w3 = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    await M.ustawTrybKomiksu('ksiazka');
    return { sekcje: p.sekcje.filter((s) => s.typ === 'komiks').length, strony: M.stronyKomiksu(p).length, dwie: M.dwieWersje() };
  });
  assert.deepEqual([w3.sekcje, w3.dwie], [1, false]);
  assert.ok(w3.strony > 0);
  assert.deepEqual(wyjatki, []);
  assert.deepEqual(bledy, []);
});
