// Studio komiksu na cały ekran (#450): menu sekcji ze stanem, scenariusz w studiu – spis stron, kadry jako karty
// z buzią postaci, kwestie, podgląd kadru, zapis na bieżąco (bez przycisku Zapisz); karty postaci obok formularza;
// na telefonie bez przewijania w bok.

const test = require('node:test');
const assert = require('node:assert/strict');
const { otworz, krokKomiksu } = require('./pomoc.cjs');

async function komiks(strona, nazwa) {
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', nazwa);
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction((n) => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === n, nazwa, { timeout: 15000 });
  await strona.evaluate(async () => {
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s) => s.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
}
const wierszeScenariusza = (strona) => strona.evaluate(async () => {
  const { scenariuszZTabeli } = await import('./js/komiks-scenariusz.js');
  const tb = window.seriodruk.stan.projekt.tabele.find((x) => x.kolumny.includes('ujęcie'));
  return scenariuszZTabeli(tb);
});

test('studio komiksu: cały ekran, sekcje, scenariusz zapisuje się sam, karty obok formularza', async (t) => {
  const { strona, bledy } = await otworz(t);
  await komiks(strona, 'Studio');
  await strona.click('[data-akcja="komiks-okno"]');
  const dlg = strona.locator('#dlg-komiks');
  await dlg.locator('.menu-studia').waitFor();
  const r = await dlg.boundingBox();
  assert.deepEqual([Math.round(r.width), Math.round(r.height)], [1280, 800], 'okno na cały ekran');
  assert.deepEqual(await dlg.locator('.pozycja-studia .nazwa').allTextContents(), ['Przegląd', 'Scenariusz i ujęcia', 'Postacie i świat', 'Strony', 'Dymki', 'Gotowe']);
  assert.equal(await dlg.locator('.pozycja-studia[aria-current]').getAttribute('data-sekcja'), 'przeglad');
  assert.match(await dlg.locator('.pozycja-studia[data-sekcja="postacie"] .znacznik-studia').textContent(), /^\d+ · \d+$/);

  // Historia: spis stron, kadry jako karty, buzia postaci, podgląd kadru.
  await dlg.locator('.pozycja-studia[data-sekcja="historia"]').click();
  await dlg.locator('.spis-stron .pozycja-spisu').first().waitFor();
  const stron = await dlg.locator('.spis-stron .pozycja-spisu').count();
  assert.ok(stron >= 1);
  assert.match(await dlg.locator('.spis-stron .pozycja-spisu').first().textContent(), /Strona 1.*kadr/);
  const kadr = dlg.locator('[data-strona="1"] [data-kadr="1"]');
  assert.ok(await kadr.locator('.ujecie-kadru').count(), 'ujęcie obok kadru (#454)');
  assert.ok(await kadr.locator('.chip-postaci .buzia').count() + await kadr.locator('.obecna .buzia').count() > 0, 'postacie z buzią');
  assert.match(await dlg.locator('.stan-zapisu-scenariusza').textContent(), /zapisują się same/);
  // zapis na bieżąco: bez zamykania i bez przycisku Zapisz
  assert.equal(await dlg.locator('button[value="tak"]').count(), 0, 'bez przycisku Zapisz');
  await kadr.locator('textarea[name="opis"]').fill('Ala przy oknie, pada deszcz');
  await strona.waitForFunction(() => document.querySelector('.stan-zapisu-scenariusza').textContent === 'Zapisano.');
  assert.equal((await wierszeScenariusza(strona))[0].kadry[0].opis, 'Ala przy oknie, pada deszcz');
  // nowa strona – w spisie i w tabeli
  await dlg.locator('.spis-stron .dodaj-strone').click();
  assert.equal(await dlg.locator('.spis-stron .pozycja-spisu').count(), stron + 1);
  await strona.waitForFunction(() => document.querySelector('.stan-zapisu-scenariusza').textContent === 'Zapisano.');
  assert.equal((await wierszeScenariusza(strona)).length, stron + 1);
  // menu pokazuje liczbę kwestii z zapisanego scenariusza
  await kadr.locator('.kwestia input[name="tekst"]').first().fill('Znowu pada…');
  await strona.waitForFunction(() => /kwesti/.test(document.querySelector('.pozycja-studia[data-sekcja="historia"] .znacznik-studia').textContent));

  // Postacie i świat: lista kart i formularz obok siebie.
  await dlg.locator('.pozycja-studia[data-sekcja="postacie"]').click();
  await dlg.locator('.postacie-studio .lista-kart .karty-komiksu').first().waitFor();
  assert.match(await dlg.locator('.formularz-karty').textContent(), /Wybierz kartę/);
  await dlg.locator('.lista-kart .karta-komiksu:not(.dodaj)').first().click();
  await dlg.locator('.formularz-karty input[name="imie"]').waitFor();
  const [lista, formularz] = await Promise.all([dlg.locator('.lista-kart').boundingBox(), dlg.locator('.formularz-karty').boundingBox()]);
  assert.ok(formularz.x > lista.x + lista.width - 1, 'formularz z prawej strony listy');
  assert.equal(await dlg.locator('.lista-kart .karta-komiksu').first().isVisible(), true, 'lista zostaje widoczna');

  // zamknięcie studia – scenariusz zapisany, studio zamknięte
  await dlg.locator('.gora-studia button[value="zamknij"]').click();
  await strona.waitForFunction(() => !document.querySelector('#dlg-komiks').open);
  assert.equal((await wierszeScenariusza(strona))[0].kadry[0].kwestie[0].tekst, 'Znowu pada…');
  assert.deepEqual(bledy, []);
});

test('studio komiksu na telefonie: menu sekcji u góry, scenariusz bez przewijania w bok', async (t) => {
  const { strona, bledy } = await otworz(t);
  await komiks(strona, 'Studio telefon');
  await strona.setViewportSize({ width: 412, height: 860 }); // szerokość telefonu
  await strona.evaluate(async () => (await import('./js/app/komiks-okno.js')).oknoKomiksu('historia'));
  const dlg = strona.locator('#dlg-komiks');
  await dlg.locator('[data-strona="1"] [data-kadr="1"]').waitFor();
  const [menu, tresc] = await Promise.all([dlg.locator('.menu-studia').boundingBox(), dlg.locator('.tresc-studia').boundingBox()]);
  assert.ok(menu.y + menu.height <= tresc.y + 1, 'menu nad treścią');
  const szer = await strona.evaluate(() => [document.querySelector('.strony-scenariusza').scrollWidth, document.querySelector('.strony-scenariusza').clientWidth]);
  assert.ok(szer[0] <= szer[1] + 1, `bez przewijania w bok (${szer})`);
  assert.deepEqual(bledy, []);
});

test('krokKomiksu: Scenariusz i Postacie z paska otwierają studio na swojej sekcji', async (t) => {
  const { strona, bledy } = await otworz(t);
  await komiks(strona, 'Studio wejścia');
  await strona.evaluate(async () => (await import('./js/app/komiks-scenariusz-okno.js')).oknoScenariusza());
  await strona.waitForSelector('#dlg-komiks[open] .tresc-studia[data-sekcja-tresc="historia"] .strona-scenariusza');
  await strona.keyboard.press('Escape');
  await strona.evaluate(async () => (await import('./js/app/komiks-postacie.js')).oknoPostaci());
  await strona.waitForSelector('#dlg-komiks[open] .tresc-studia[data-sekcja-tresc="postacie"] .karty-komiksu');
  await strona.keyboard.press('Escape');
  await krokKomiksu(strona, 'scenariusz');
  await strona.waitForSelector('#dlg-komiks[open] .tresc-studia[data-sekcja-tresc="historia"] .strona-scenariusza');
  assert.deepEqual(bledy, []);
});
