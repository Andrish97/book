// Kadrowanie ujęć (#474): rysowanie z zapasem (proporcja pośrednia druk/slajd, ważne w środku), ognisko obrazu w karcie
// ujęcia – ramki druku i slajdu, przeciąganie, ten sam kadr w obu wersjach; kadrowanie z edytora staje się ogniskiem.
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

test('kadrowanie ujęć: zapas przy rysowaniu, ramki druku i slajdu, przeciąganie, jedno ognisko dla obu wersji', async (t) => {
  const { strona, bledy } = await otworz(t);
  const wyjatki = [];
  strona.on('pageerror', (e) => wyjatki.push(e.message));
  const zapytania = [];
  strona.on('request', (r) => { if (r.url().includes('generativelanguage')) { try { zapytania.push(JSON.parse(r.postData() || '{}')); } catch { /* */ } } });
  await projekt(strona);
  const K = (fn, arg) => strona.evaluate(fn, arg);
  const w1 = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const U = await import('./js/komiks-ujecia.js');
    const { scenariuszZTabeli } = await import('./js/komiks-scenariusz.js');
    await M.ustawTrybKomiksu('ksiazka-slajdy');
    const k = scenariuszZTabeli(M.scenariuszProjektu())[0].kadry[0];
    const druk = M.ksztaltUjecia(k, undefined, false); const slajd = M.ksztaltUjecia(k, undefined, true);
    const oczekiwany = U.najblizszyKsztalt(Math.sqrt(U.proporcjaLiczbowo(druk) * U.proporcjaLiczbowo(slajd)), 1);
    await M.rysujUjecia(M.pozycjeUjec(M.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    await M.zlozStrony({ zPlotna: false, sila: true });
    return { druk, slajd, oczekiwany };
  });
  assert.equal(zapytania[0].generationConfig.imageConfig.aspectRatio, w1.oczekiwany, `proporcja pośrednia: ${w1.druk} i ${w1.slajd} → ${w1.oczekiwany}`);
  assert.match(JSON.stringify(zapytania[0].contents), /środkowych trzech czwartych obrazu/, 'ważne w środku – polecenie dla AI');

  // karta ujęcia: ramki druku i slajdu na obrazie
  await K(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('historia'));
  const kadr = strona.locator('#dlg-komiks [data-kadrowanie="1/1"]');
  await kadr.locator('.ramka-wersji.druk').waitFor();
  assert.equal(await kadr.locator('.ramka-wersji.slajdy').count(), 1);
  // przeciągnięcie w prawo i w dół – ognisko obrazu, oba kadry (druk i slajd) z tym samym punktem
  const r = await kadr.boundingBox();
  await strona.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
  await strona.mouse.down();
  await strona.mouse.move(r.x + r.width * 0.75, r.y + r.height * 0.7, { steps: 6 });
  await strona.mouse.up();
  await strona.waitForFunction(async () => { const M = await import('./js/app/komiks-narzedzia.js'); const p = window.seriodruk.stan.projekt; const id = M.obrazUjecia(p, 1, 1); return p.zasoby[id].ognisko?.x > 0.55; });
  const w2 = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    const id = M.obrazUjecia(p, 1, 1);
    const kadry = p.strony.flatMap((st) => (st.obiekty || []).filter((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 1 && o.kadr_nr != null));
    return { og: p.zasoby[id].ognisko, punkty: kadry.map((o) => o.obraz_kadr?.punkt), ile: kadry.length };
  });
  assert.equal(w2.ile, 2, 'ujęcie w druku i na slajdzie');
  assert.ok(w2.og.x > 0.55 && w2.og.y > 0.5, JSON.stringify(w2.og));
  for (const pk of w2.punkty) assert.deepEqual(pk, { x: w2.og.x, y: w2.og.y });
  // po złożeniu od nowa ognisko zostaje
  await K(async () => (await import('./js/app/komiks-narzedzia.js')).zlozStrony({ zPlotna: false, sila: true }));
  assert.ok(await K(() => window.seriodruk.stan.projekt.strony.flatMap((st) => st.obiekty || []).filter((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 1 && o.kadr_nr != null).every((o) => o.obraz_kadr?.punkt)));
  // dwuklik – środek
  await kadr.dblclick();
  await strona.waitForFunction(async () => { const M = await import('./js/app/komiks-narzedzia.js'); const p = window.seriodruk.stan.projekt; return !p.zasoby[M.obrazUjecia(p, 1, 1)].ognisko; });
  await strona.locator('#dlg-komiks .gora-studia button[value="zamknij"]').click();

  // kadrowanie z edytora (przesunięcie x) – ognisko obrazu, druga wersja dostaje to samo
  const w3 = await K(async () => {
    const M = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    const kadry = p.strony.flatMap((st) => (st.obiekty || []).filter((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 2 && o.kadr_nr != null));
    kadry[0].obraz_kadr = { x: 0.08, y: 0.08, skala: 1 }; // przesunięcie w prawo i w dół (obraz ma zapas w jednej z osi)
    M.zapamietajKadrowanie(p);
    const id = M.obrazUjecia(p, 1, 2);
    return { og: p.zasoby[id].ognisko, punkty: kadry.map((o) => o.obraz_kadr?.punkt) };
  });
  assert.ok(w3.og && w3.og.x <= 0.5 && w3.og.y <= 0.5 && (w3.og.x < 0.5 || w3.og.y < 0.5), `przesunięcie pokazuje lewą albo górną część: ${JSON.stringify(w3.og)}`);
  for (const pk of w3.punkty) assert.deepEqual(pk, { x: w3.og.x, y: w3.og.y });
  assert.deepEqual(wyjatki, []);
  assert.deepEqual(bledy, []);
});
