// Etap 2 ujęć (#455): dymki ustawiane przy ujęciu (podgląd, przeciąganie, zapis w częściach kadru, przeniesienie na
// strony i na nowe dymki), dymki idą za kadrem ujęcia na stronie, ręcznie zmieniona strona nie jest nadpisywana bez
// pytania, panel „Ujęcia” – przeciągnięcie ujęcia na wolne miejsce strony i na kadr.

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

test('dymki przy ujęciu, dymki za kadrem, ręczne strony, panel Ujęcia', async (t) => {
  const { strona, bledy } = await otworz(t, { widok: { width: 1400, height: 1000 } });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Dymki ujęć');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Dymki ujęć', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  // obrazy ujęć, strony złożone, dymki z kwestii
  const lista = (await strona.evaluate(async () => (await import('./js/app/komiks-narzedzia.js')).listaUjec())).map((u, i) => ({ ...u, dane: png(8, 6, [40 * i, 120, 200]).toString('base64') }));
  await strona.evaluate(async (l) => {
    const K = await import('./js/app/komiks-narzedzia.js');
    for (const u of l) await K.wgrajUjecie(new File([Uint8Array.from(atob(u.dane), (c) => c.charCodeAt(0))], `u${u.nr}.png`, { type: 'image/png' }), u.strona, u.kadr);
    await K.zlozStrony();
    await K.ustawDymki();
  }, lista);
  const z = lista.find((u) => u.kwestii);
  assert.ok(z, 'ujęcie z kwestią');

  // Okno dymków ujęcia: przeciągnięcie dymka w prawo i w dół, zapis.
  const okno = strona.evaluate(async ([s, k]) => (await import('./js/app/komiks-dymki-ujecia.js')).oknoDymkowUjecia(s, k), [z.strona, z.kadr]);
  const dlg = strona.locator('#dlg-dymki-ujecia');
  const dymek = dlg.locator('.dymek-ujecia').first();
  await dymek.waitFor();
  const scena = await dlg.locator('.scena-dymkow').boundingBox();
  const d0 = await dymek.boundingBox();
  await strona.mouse.move(d0.x + 10, d0.y + d0.height / 2);
  await strona.mouse.down();
  await strona.mouse.move(d0.x + 10 + scena.width * 0.2, d0.y + d0.height / 2 + scena.height * 0.3, { steps: 5 });
  await strona.mouse.up();
  const klucz = await dymek.getAttribute('data-klucz');
  await dlg.locator('button[value="tak"]').click();
  assert.equal(await okno, true);
  const uklad = await strona.evaluate((kl) => window.seriodruk.stan.projekt.komiks_kadry.dymki[kl], klucz);
  assert.ok(Math.abs(uklad.x - 0.23) < 0.05 && uklad.y > 0.25, `ułożenie zapisane w częściach kadru (${JSON.stringify(uklad)})`);
  // dymek na stronie stoi w tym miejscu kadru
  const naStronie = await strona.evaluate((kl) => {
    const p = window.seriodruk.stan.projekt;
    for (const s of p.strony) {
      const d = (s.obiekty || []).find((o) => o.z_dialogu?.klucz === kl);
      if (!d) continue;
      const [a, b] = kl.split('|').map(Number);
      const k = s.obiekty.find((o) => o.z_ujecia?.strona === a && o.z_ujecia.kadr === b);
      return { dx: (d.left - k.left) / k.width, dy: (d.top - k.top) / k.height };
    }
    return null;
  }, klucz);
  assert.ok(Math.abs(naStronie.dx - uklad.x) < 0.02 && Math.abs(naStronie.dy - uklad.y) < 0.02, 'dymek na stronie w miejscu z ujęcia');
  // nowe dymki (po usunięciu) stają w miejscu z ujęcia
  const nowy = await strona.evaluate(async (kl) => {
    const K = await import('./js/app/komiks-narzedzia.js');
    window.seriodruk.edytor.canvas.remove(...window.seriodruk.edytor.canvas.getObjects().filter((o) => o.z_dialogu?.klucz === kl));
    await window.seriodruk.zapiszTeraz();
    for (const s of window.seriodruk.stan.projekt.strony) s.obiekty = (s.obiekty || []).filter((o) => o.z_dialogu?.klucz !== kl);
    await K.ustawDymki();
    const p = window.seriodruk.stan.projekt;
    const s = p.strony.find((x) => (x.obiekty || []).some((o) => o.z_dialogu?.klucz === kl));
    const d = s.obiekty.find((o) => o.z_dialogu?.klucz === kl);
    const [a, b] = kl.split('|').map(Number);
    const k = s.obiekty.find((o) => o.z_ujecia?.strona === a && o.z_ujecia.kadr === b);
    return { dx: (d.left - k.left) / k.width, dy: (d.top - k.top) / k.height };
  }, klucz);
  assert.ok(Math.abs(nowy.dx - uklad.x) < 0.02 && Math.abs(nowy.dy - uklad.y) < 0.02, 'nowy dymek w miejscu z ujęcia');

  // Dymki idą za kadrem ujęcia na płótnie; przesunięty kadr – strona ułożona ręcznie.
  const ruch = await strona.evaluate(async () => {
    const c = window.seriodruk.edytor.canvas;
    const k = c.getObjects().find((o) => o.z_ujecia && c.getObjects().some((d) => String(d.z_dialogu?.klucz || '').startsWith(`${o.z_ujecia.strona}|${o.z_ujecia.kadr}|`)));
    const d = c.getObjects().find((x) => String(x.z_dialogu?.klucz || '').startsWith(`${k.z_ujecia.strona}|${k.z_ujecia.kadr}|`));
    const przed = d.left; const kPrzed = k.left;
    c.fire('before:transform', { transform: { target: k } });
    k.set({ left: k.left + 10 }); k.setCoords();
    c.fire('object:moving', { target: k });
    c.fire('object:modified', { target: k });
    await window.seriodruk.zapiszTeraz();
    return { dx: d.left - przed, dk: k.left - kPrzed, reczny: k.z_ujecia.reczny };
  });
  // kadr mógł przyciągnąć się do linii pomocniczej – dymek idzie za jego faktycznym położeniem
  assert.ok(ruch.dk > 5 && Math.abs(ruch.dx - ruch.dk) < 0.01, `dymek przesunął się z kadrem (${JSON.stringify(ruch)})`);
  assert.equal(ruch.reczny, true);
  // Złóż strony – strona ręczna zostaje, pytanie „Złóż mimo to”.
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('obrazy'));
  const studio = strona.locator('#dlg-komiks');
  await studio.locator('.strona-ujec [data-reczna]').first().waitFor();
  await studio.locator('[data-ujecia-akcja="zloz"]').click();
  await strona.waitForSelector('#dlg-potwierdz[open]');
  assert.match(await strona.textContent('#potwierdz-tresc'), /ułożone ręcznie/);
  await strona.click('#potwierdz-nie');
  assert.equal(await strona.evaluate(() => window.seriodruk.stan.projekt.strony.some((s) => (s.obiekty || []).some((o) => o.z_ujecia?.reczny))), true, 'ręczna strona bez zmian');
  await studio.locator('.gora-studia button[value="zamknij"]').click();

  // Panel Ujęcia: przycisk na pasku, przeciągnięcie ujęcia na wolne miejsce strony – nowy kadr z obrazem ujęcia.
  await strona.evaluate(async () => { const c = window.seriodruk.edytor.canvas; c.remove(...c.getObjects().filter((o) => o.kadr_nr != null)); c.requestRenderAll(); });
  await strona.click('[data-akcja="komiks-ujecia"]');
  const panel = strona.locator('#dlg-ujecia-panel');
  await panel.locator('.pozycja-panelu-ujec').first().waitFor();
  const ostatnie = lista.at(-1).ref;
  await panel.locator(`.pozycja-panelu-ujec[data-ref="${ostatnie}"]`).dragTo(strona.locator('#kontener-plotna canvas.upper-canvas'), { targetPosition: { x: 300, y: 300 } });
  await strona.waitForFunction((r) => window.seriodruk.edytor.canvas.getObjects().some((o) => o.z_ujecia && `${o.z_ujecia.strona}/${o.z_ujecia.kadr}` === r && o.zasob), ostatnie);
  // drugi raz na ten sam kadr – obraz innego ujęcia w tym kadrze
  const pierwsze = lista[0].ref;
  const srodek = await strona.evaluate(() => { const o = window.seriodruk.edytor.canvas.getObjects().find((x) => x.kadr_nr != null); const p = o.getCenterPoint(); const v = window.seriodruk.edytor.canvas.viewportTransform; const r = window.seriodruk.edytor.canvas.upperCanvasEl.getBoundingClientRect(); return { x: p.x * v[0] + v[4] + r.left, y: p.y * v[3] + v[5] + r.top }; });
  const cel = await strona.locator('#kontener-plotna canvas.upper-canvas').boundingBox();
  await panel.locator(`.pozycja-panelu-ujec[data-ref="${pierwsze}"]`).dragTo(strona.locator('#kontener-plotna canvas.upper-canvas'), { targetPosition: { x: srodek.x - cel.x, y: srodek.y - cel.y } });
  await strona.waitForFunction((r) => { const k = window.seriodruk.edytor.canvas.getObjects().filter((o) => o.kadr_nr != null); return k.length === 1 && `${k[0].z_ujecia.strona}/${k[0].z_ujecia.kadr}` === r; }, pierwsze);
  assert.match(await panel.textContent(), /na stronie/);
  assert.deepEqual(bledy, []);
});
