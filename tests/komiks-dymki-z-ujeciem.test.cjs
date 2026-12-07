// #462: dymki należą do ujęcia – jedno ułożenie (części kadru) dla druku i slajdów. [Złóż strony] stawia dymki z kwestii
// samo, dymek przesunięty w edytorze zmienia ułożenie wszędzie; osobne ułożenie tylko dla slajdu z własnym obrazem.
// Przełącznik Druk / Slajdy także w edytorze (tryb książka + slajdy). Atrapa Gemini – bez kosztów.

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

test('dymki z ujęciem: same przy składaniu, przesunięcie w edytorze wszędzie, osobno dla własnego obrazu slajdu; przełącznik w edytorze', async (t) => {
  const { strona, bledy } = await otworz(t);
  let n = 0;
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    n += 1;
    const z = JSON.parse(r.request().postData() || '{}');
    const [a, b] = String(z.generationConfig?.imageConfig?.aspectRatio || '1:1').split(':').map(Number);
    await r.fulfill({ json: { candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: png(a * 4, b * 4, [30 + n * 13, 110, 160]).toString('base64') } }] } }] } });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Dymki');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Dymki', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  assert.equal(await strona.locator('#edytor-wersja').isVisible(), false, 'przełącznik tylko w trybie książka + slajdy');

  // Książka + slajdy: ujęcia i [Złóż strony] – dymki z kwestii stają same, bez [Ustaw dymki].
  await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    await K.ustawTrybKomiksu('ksiazka-slajdy');
    await K.rysujUjecia(K.pozycjeUjec(K.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    await K.zlozStrony({ zPlotna: false, sila: true });
  });
  // gdzie jest dymek względem swojego kadru (części kadru) – w danej wersji
  const polozenie = (klucz) => strona.evaluate(async (k) => {
    (await import('./js/app/zapis.js')).zapiszBiezacyCel(); // to, co na płótnie
    const K = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    const [a, b] = k.split('|').map(Number);
    for (const s of K.stronyKomiksu(p)) {
      const d = (s.obiekty || []).find((o) => o.z_dialogu?.klucz === k);
      const kadr = (s.obiekty || []).find((o) => o.z_ujecia?.strona === a && o.z_ujecia.kadr === b);
      if (d && kadr) return { x: Math.round(((d.left - kadr.left) / (kadr.width * (kadr.scaleX || 1))) * 100) / 100, y: Math.round(((d.top - kadr.top) / (kadr.height * (kadr.scaleY || 1))) * 100) / 100 };
    }
    return null;
  }, klucz);
  const ile = () => strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).stronyKomiksu(window.seriodruk.stan.projekt).reduce((a, s) => a + (s.obiekty || []).filter((o) => o.z_dialogu).length, 0));
  assert.equal(await ile(), 5, 'dymki przy składaniu, bez [Ustaw dymki]');
  const klucz = await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).stronyKomiksu(window.seriodruk.stan.projekt).flatMap((s) => s.obiekty || []).find((o) => o.z_dialogu?.klucz.startsWith('1|2|')).z_dialogu.klucz);

  // Przełącznik w edytorze widoczny; przesunięcie dymka w edytorze (druk) – ułożenie ujęcia.
  await strona.locator('#edytor-wersja').waitFor();
  assert.equal(await strona.locator('#edytor-wersja [data-akcja="edytor-druk"]').getAttribute('aria-pressed'), 'true');
  await strona.evaluate(async (k) => {
    const p = window.seriodruk.stan.projekt;
    const K = await import('./js/app/komiks-narzedzia.js');
    const st = K.stronyKomiksu(p).find((s) => (s.obiekty || []).some((o) => o.z_dialogu?.klucz === k));
    await window.seriodruk.przejdzDoStrony(p.strony.indexOf(st));
    const c = window.seriodruk.edytor.canvas;
    const d = c.getObjects().find((o) => o.z_dialogu?.klucz === k);
    const kadr = c.getObjects().find((o) => o.z_ujecia && `${o.z_ujecia.strona}|${o.z_ujecia.kadr}` === k.split('|').slice(0, 2).join('|'));
    d.set({ left: kadr.left + kadr.width * (kadr.scaleX || 1) * 0.5, top: kadr.top + kadr.height * (kadr.scaleY || 1) * 0.4 });
    d.setCoords();
    c.fire('object:modified', { target: d });
  }, klucz);
  const druk = await polozenie(klucz);
  assert.deepEqual(druk, { x: 0.5, y: 0.4 });
  // okno „Dymki ujęcia” pokazuje to samo miejsce – jedno źródło
  await strona.evaluate(async (k) => { const [a, b] = k.split('|').map(Number); (await import('./js/app/komiks-dymki-ujecia.js')).oknoDymkowUjecia(a, b); }, klucz);
  const wOknie = strona.locator(`#dlg-dymki-ujecia .dymek-ujecia[data-klucz="${klucz}"]`);
  await wOknie.waitFor();
  assert.match(await wOknie.getAttribute('style'), /left:50%;top:40%/);
  await strona.evaluate(() => document.querySelector('#dlg-dymki-ujecia').close());

  // Slajdy (przełącznik w edytorze): dymek w tym samym miejscu ujęcia.
  await strona.click('#edytor-wersja [data-akcja="edytor-slajdy"]');
  await strona.waitForFunction(() => document.querySelector('#edytor-wersja [data-akcja="edytor-slajdy"]').getAttribute('aria-pressed') === 'true', null, { timeout: 15000 });
  assert.deepEqual(await polozenie(klucz), druk, 'na slajdzie to samo miejsce ujęcia');
  assert.equal(await ile(), 5);
  const zapis = await strona.evaluate((k) => window.seriodruk.stan.projekt.komiks_kadry.dymki[k], klucz);
  assert.deepEqual([zapis.x, zapis.y], [0.5, 0.4], 'jedno ułożenie przy ujęciu');

  // Własny obraz slajdu: osobne ułożenie (start – jak w druku); przesunięcie na slajdzie nie zmienia druku.
  await strona.evaluate(async (k) => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const [a, b] = k.split('|').map(Number);
    await K.rysujUjecia(K.pozycjeUjec([{ strona: a, kadr: b }], { slajd: true }));
    await K.zlozStrony({ zPlotna: false, sila: true });
    const p = window.seriodruk.stan.projekt;
    const st = K.stronyKomiksu(p).find((s) => (s.obiekty || []).some((o) => o.z_dialogu?.klucz === k));
    await window.seriodruk.przejdzDoStrony(p.strony.indexOf(st));
    const c = window.seriodruk.edytor.canvas;
    const d = c.getObjects().find((o) => o.z_dialogu?.klucz === k);
    const kadr = c.getObjects().find((o) => o.z_ujecia && `${o.z_ujecia.strona}|${o.z_ujecia.kadr}` === k.split('|').slice(0, 2).join('|'));
    d.set({ left: kadr.left + kadr.width * (kadr.scaleX || 1) * 0.1, top: kadr.top + kadr.height * (kadr.scaleY || 1) * 0.1 });
    d.setCoords();
    c.fire('object:modified', { target: d });
  }, klucz);
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).przelaczWersjeEdytora(false));
  assert.deepEqual(await polozenie(klucz), druk, 'druk bez zmian');
  const zapisy = await strona.evaluate((k) => { const kk = window.seriodruk.stan.projekt.komiks_kadry; return [kk.dymki[k].x, kk.dymkiSlajdy?.[k]?.x]; }, klucz);
  assert.deepEqual(zapisy, [0.5, 0.1]);
  await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).przelaczWersjeEdytora(true));
  assert.deepEqual(await polozenie(klucz), { x: 0.1, y: 0.1 }, 'slajd z własnym obrazem – własne ułożenie');
  assert.deepEqual(bledy, []);
});
