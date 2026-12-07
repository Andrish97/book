// #461: automatyczne miejsca ujęć w książce mogą też rosnąć – strona do druku wypełniona, bez pustego pola obok
// mniejszego ujęcia. Ręcznie wybrane miejsca zostają.

const test = require('node:test');
const assert = require('node:assert/strict');
const { otworz } = require('./pomoc.cjs');

test('miejsca automatyczne wypełniają stronę książki (także w trybie książka + slajdy), ręczne zostają', async (t) => {
  const { strona, bledy } = await otworz(t);
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Pełne');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Pełne', null, { timeout: 15000 });
  const plan = (tryb) => strona.evaluate(async (tr) => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const U = await import('./js/komiks-ujecia.js');
    const p = window.seriodruk.stan.projekt;
    p.komiks_kadry = { ...(p.komiks_kadry || {}), tryb: tr };
    const l = K.listaUjec();
    const strony = [...new Set(l.map((u) => u.strona))].map((s) => l.filter((u) => u.strona === s));
    return { miejsca: l.map((u) => `${u.ref} ${u.miejsce}`), pelne: strony.map((u) => Math.round(u.reduce((a, x) => a + U.poleMiejsca(x.miejsce), 0) * 1000) / 1000) };
  }, tryb);
  // książka: „plan średni” 1/3 obok 1/2 i 1/4 nie zostawia pustego pola – schodzi do 1/4; strona 2 rośnie do pełna
  const k = await plan('ksiazka');
  assert.deepEqual(k.miejsca, ['1/1 1/2', '1/2 1/4', '1/3 1/4', '2/1 2/3', '2/2 1/3']);
  assert.deepEqual(k.pelne, [1, 1]);
  // książka + slajdy: tylko 1/3 i 1/6 – trzy po 1/3 zamiast 1/3 + 1/6 + 1/3
  const ks = await plan('ksiazka-slajdy');
  assert.deepEqual(ks.pelne[0], 1);
  // ręczne miejsce zostaje, automaty dopasowują się do niego
  await strona.evaluate(async () => {
    const K = await import('./js/app/komiks-narzedzia.js');
    const tb = K.scenariuszProjektu();
    let kol = tb.kolumny.indexOf('miejsce na stronie');
    if (kol < 0) { tb.kolumny.push('miejsce na stronie'); tb.wiersze.forEach((w) => w.push('')); kol = tb.kolumny.length - 1; }
    tb.wiersze.forEach((w) => { if (w[0] === '1' && w[1] === '1') w[kol] = '1/3'; });
  });
  const r = await plan('ksiazka');
  assert.equal(r.miejsca[0], '1/1 1/3');
  assert.deepEqual(r.pelne, [1, 1]);
  assert.deepEqual(bledy, []);
});
