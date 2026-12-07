// #464: dymki w skali obrazu ujęcia (druk i slajdy), okno „Dymki ujęcia” z prawdziwymi dymkami; #465: dzielnik ujęć na slajdzie.
// Atrapa Gemini – bez kosztów.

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

test('dymki w druku i na slajdzie: ta sama wielkość i miejsce względem obrazu; okno z prawdziwymi dymkami (#464)', async (t) => {
  const { strona, bledy } = await otworz(t);
  await projekt(strona);
  const wynik = await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    await K.ustawTrybKomiksu('ksiazka-slajdy');
    await K.rysujUjecia(K.pozycjeUjec(K.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    await K.zlozStrony({ zPlotna: false, sila: true });
    // dymek 1/2: wielkość pisma i lewy górny róg względem obrazu ujęcia (kadr pokazuje obraz „cover”)
    const pomiar = () => {
      for (const st of K.stronyKomiksu(p)) {
        const d = (st.obiekty || []).find((o) => o.z_dialogu?.klucz.startsWith('1|2|'));
        const k = (st.obiekty || []).find((o) => o.z_ujecia?.strona === 1 && o.z_ujecia.kadr === 2);
        if (!d || !k) continue;
        const z = p.zasoby[k.zasob]; const W = k.width * (k.scaleX || 1); const H = k.height * (k.scaleY || 1);
        const s = Math.max(W / z.szer, H / z.wys); const iw = z.szer * s; const ih = z.wys * s;
        const ix = k.left + W / 2 - iw / 2; const iy = k.top + H / 2 - ih / 2;
        return { f: d.fontSize / iw, x: (d.left - ix) / iw, y: (d.top - iy) / ih, iw };
      }
      return null;
    };
    const druk = pomiar();
    await K.przelaczWersje('16:9');
    const slajd = pomiar();
    await K.przelaczWersje('druk');
    return { druk, slajd, znow: pomiar() };
  });
  assert.ok(wynik.slajd.iw > wynik.druk.iw * 1.5, 'obraz na slajdzie większy');
  assert.ok(Math.abs(wynik.slajd.f / wynik.druk.f - 1) < 0.03, `pismo w tej samej skali (${wynik.druk.f} / ${wynik.slajd.f})`);
  assert.ok(Math.abs(wynik.slajd.x - wynik.druk.x) < 0.02 && Math.abs(wynik.slajd.y - wynik.druk.y) < 0.03, 'to samo miejsce obrazu');
  assert.ok(Math.abs(wynik.znow.f - wynik.druk.f) < 1e-3, 'powrót do druku – bez zmian');

  // okno „Dymki ujęcia”: dymek narysowany na płótnie (prawdziwy kształt i styl), uchwyt w jego rozmiarze
  await strona.evaluate(async () => { (await import('./js/app/komiks-dymki-ujecia.js')).oknoDymkowUjecia(1, 2); });
  const dlg = strona.locator('#dlg-dymki-ujecia');
  await dlg.locator('canvas.dymki-prawdziwe').waitFor();
  await strona.waitForFunction(() => { const h = document.querySelector('#dlg-dymki-ujecia .dymek-ujecia'); return h && parseFloat(h.style.height) > 8; });
  const piksele = await strona.evaluate(() => {
    const c = document.querySelector('#dlg-dymki-ujecia canvas.dymki-prawdziwe');
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n += 1;
    return n;
  });
  assert.ok(piksele > 500, 'dymek narysowany na płótnie okna');
  await dlg.locator('button[value="tak"]').click();
  await strona.waitForFunction(() => !document.querySelector('#dlg-dymki-ujecia').open);
  const zapis = await strona.evaluate(() => Object.entries(window.seriodruk.stan.projekt.komiks_kadry.dymki).find(([k]) => k.startsWith('1|2|'))[1]);
  assert.equal(zapis.wzgl, 'obraz');
  assert.ok(zapis.f > 0);
  assert.deepEqual(bledy, []);
});

test('slajd z dwoma ujęciami: lekka czarna linia na styku, jedna; w druku bez linii (#465)', async (t) => {
  const { strona, bledy } = await otworz(t);
  await projekt(strona);
  const w = await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    await K.ustawTrybKomiksu('slajdy');
    const tb = K.scenariuszProjektu();
    let kol = tb.kolumny.indexOf('miejsce na stronie');
    if (kol < 0) { tb.kolumny.push('miejsce na stronie'); tb.wiersze.forEach((x) => x.push('')); kol = tb.kolumny.length - 1; }
    tb.wiersze.forEach((x) => { if (x[0] === '1' && x[1] === '2') x[kol] = '1/2k'; });
    await K.rysujUjecia(K.pozycjeUjec(K.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    await K.zlozStrony({ zPlotna: false, sila: true });
    await K.zlozStrony({ zPlotna: false, sila: true }); // drugi raz – bez podwójnej linii
    const opis = () => K.stronyKomiksu(p).map((s) => ({ ujec: (s.obiekty || []).filter((o) => o.z_ujecia).length, linie: (s.obiekty || []).filter((o) => o.dzielnik_slajdu) }));
    const slajdy = opis();
    const dwa = slajdy.find((s) => s.ujec === 2);
    const k = K.stronyKomiksu(p).find((s) => (s.obiekty || []).filter((o) => o.z_ujecia).length === 2).obiekty.filter((o) => o.z_ujecia).sort((a, b) => a.left - b.left);
    p.komiks_kadry = { ...p.komiks_kadry, tryb: 'ksiazka-slajdy' };
    await K.przelaczWersje('druk');
    return { linie: slajdy.map((s) => s.linie.length), ujec: slajdy.map((s) => s.ujec), linia: dwa.linie[0], styk: k[0].left + k[0].width * (k[0].scaleX || 1), wDruku: opis().reduce((a, s) => a + s.linie.length, 0) };
  });
  assert.deepEqual(w.linie, w.ujec.map((n) => (n === 2 ? 1 : 0)));
  assert.equal(w.linia.fill, '#000000');
  assert.ok(w.linia.width < 1.5 && w.linia.zablokowany, 'cienka, zablokowana');
  assert.ok(Math.abs(w.linia.left + w.linia.width / 2 - w.styk) < 0.5, 'na styku ujęć');
  assert.equal(w.wDruku, 0);
  assert.deepEqual(bledy, []);
});

test('przełączenie na druk z ostatniego slajdu – bez błędu, strona druku z tym samym ujęciem (#466, #467)', async (t) => {
  const { strona, bledy } = await otworz(t);
  const wyjatki = [];
  strona.on('pageerror', (e) => wyjatki.push(e.message));
  await projekt(strona);
  const w = await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const p = window.seriodruk.stan.projekt;
    await K.ustawTrybKomiksu('ksiazka-slajdy');
    await K.rysujUjecia(K.pozycjeUjec(K.listaUjec().map((u) => ({ strona: u.strona, kadr: u.kadr }))));
    await K.zlozStrony({ zPlotna: false, sila: true });
    // dwie sekcje (#467): ostatni slajd sekcji slajdów → [Druk] – strona druku z tym samym ujęciem
    const sekSl = K.sekcjaSlajdow(p);
    const slajdy = p.strony.filter((x) => x.sekcja === sekSl.id);
    await window.seriodruk.przejdzDoStrony(p.strony.indexOf(slajdy.at(-1)));
    const ref = slajdy.at(-1).obiekty.find((o) => o.z_ujecia).z_ujecia;
    await K.przelaczWersjeEdytora(false);
    const st = p.strony[window.seriodruk.stan.indeks];
    const sek = p.sekcje.find((x) => x.id === st?.sekcja);
    return { slajdow: slajdy.length, stron: K.stronyKomiksu(p).filter((x) => (x.obiekty || []).some((o) => o.z_ujecia)).length, sekcja: sek?.typ, druk: sek?.komiks_wersja !== 'slajdy', toSamo: (st.obiekty || []).some((o) => o.z_ujecia?.strona === ref.strona && o.z_ujecia.kadr === ref.kadr) };
  });
  assert.ok(w.slajdow > w.stron, `slajdów więcej niż stron (${w.slajdow} / ${w.stron})`);
  assert.equal(w.sekcja, 'komiks');
  assert.equal(w.druk, true);
  assert.equal(w.toSamo, true, 'strona druku z tym samym ujęciem');
  assert.deepEqual(wyjatki, []);
  assert.deepEqual(bledy, []);
});
