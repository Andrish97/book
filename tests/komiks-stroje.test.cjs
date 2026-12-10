// Stroje postaci, twarz i arkusz postaci (#443): karty strojów z własnym obrazem, strój w kadrze i na całej stronie,
// twarz i cała postać jako osobne obrazy wzorcowe, „Narysuj arkusz postaci”. Atrapa Gemini – bez kosztów.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { otworz, krokKomiksu, zMenu, PNG_2X2 } = require('./pomoc.cjs');

const modul = (p) => import(pathToFileURL(path.join(__dirname, '..', 'js', p)).href);

test('stroje: strój z kadru, ze strony albo pierwszy; twarz i strój jako obrazy wzorcowe (moduł)', async () => {
  const m = await modul('komiks-ai.js');
  const s = await modul('komiks-scenariusz.js');
  assert.deepEqual(s.graZTekstu('Ala (radość) [piżama]: biegnie; Ola [szkolny]'), [{ imie: 'Ala', emocja: 'radość', stroj: 'piżama', robi: 'biegnie' }, { imie: 'Ola', emocja: '', stroj: 'szkolny', robi: '' }]);
  assert.equal(s.graDoTekstu(s.graZTekstu('Ala (radość) [piżama]: biegnie')), 'Ala (radość) [piżama]: biegnie');
  assert.deepEqual(s.strojeZTekstu('Ala: piżama; Ola: szkolny'), [{ imie: 'Ala', stroj: 'piżama' }, { imie: 'Ola', stroj: 'szkolny' }]);
  const projekt = { tabele: [
    { id: 'p', nazwa: 'Postacie', kolumny: ['imię', 'wygląd', 'znak rozpoznawczy', 'charakter', 'obraz', 'kolor dymka', 'twarz'], wiersze: [['Ala', 'rude warkocze', '', '', 'ala.png', '', 'ala-twarz.png'], ['Ola', 'okulary', '', '', 'ola.png', '', '']] },
    { id: 'st', nazwa: 'Stroje', kolumny: ['strój', 'postać', 'opis', 'obraz'], wiersze: [['szkolny', 'Ala', 'granatowy mundurek', 'ala-szkolny.png'], ['piżama', 'Ala', 'w gwiazdki', 'ala-pizama.png'], ['zimowy', 'Ala', 'kurtka', '']] },
  ] };
  const scen = { id: 's', kolumny: ['strona', 'kadr', 'w kadrze', 'emocje i działania', 'opis sceny', 'postać', 'tekst', 'rodzaj', 'stroje strony'], wiersze: [
    ['1', '1', 'Ala', '', 'Ala w domu', '', '', '', 'Ala: piżama'],
    ['1', '2', 'Ala', 'Ala [szkolny]', 'Ala w szkole', '', '', '', 'Ala: piżama'],
    ['1', '3', 'Ala, Ola', 'Ala [zimowy]', 'Na sankach', '', '', '', 'Ala: piżama'],
    ['2', '1', 'Ala', '', 'Rano', '', '', '', ''],
  ] };
  const k = m.kadryStrony(projekt, scen, 1, 3);
  assert.deepEqual(k.map((x) => x.stroje), [['piżama'], ['szkolny'], ['zimowy', '']]);
  assert.deepEqual(k[0].obrazy, ['ala-twarz.png', 'ala-pizama.png'], 'twarz i cała postać w stroju strony');
  assert.deepEqual(k[1].obrazy, ['ala-twarz.png', 'ala-szkolny.png'], 'strój z kadru wygrywa ze stroną');
  assert.deepEqual(k[2].obrazy, ['ala-twarz.png', 'ala.png', 'ola.png'], 'strój bez obrazu – cała postać z karty');
  assert.match(k[0].opis, /W kadrze: Ala – rude warkocze, strój: piżama – w gwiazdki\..*Obrazy wzorcowe pokazują po kolei: Ala – twarz, Ala w stroju „piżama” – zachowaj ich wygląd\. Twarz pokazuje, kim jest postać/);
  assert.deepEqual(m.kadryStrony(projekt, scen, 2, 1)[0].stroje, ['szkolny'], 'bez wyboru – pierwszy strój postaci');
  // za dużo wzorców: twarze zostają, rekwizyty odpadają pierwsze
  const lista = [{ rodzaj: 'rekwizyt' }, { rodzaj: 'twarz' }, { rodzaj: 'postac' }, { rodzaj: 'miejsce' }, { rodzaj: 'twarz' }];
  assert.deepEqual(m.wybierzWzorce(lista, 3).map((x) => x.rodzaj), ['twarz', 'postac', 'twarz']);
  // zapis scenariusza zachowuje stroje strony i strój w kadrze
  const tb = { kolumny: [...s.KOLUMNY_SCENARIUSZA], wiersze: [] };
  assert.ok(!tb.kolumny.includes('stroje strony'), 'scenariusz bez strojów nie ma tej kolumny');
  s.scenariuszDoTabeli(tb, s.scenariuszZTabeli(scen));
  const znowu = s.scenariuszZTabeli(tb);
  assert.deepEqual(znowu[0].stroje, [{ imie: 'Ala', stroj: 'piżama' }]);
  assert.equal(znowu[0].kadry[1].gra[0].stroj, 'szkolny');
});

test('stroje: karta z twarzą, arkusz postaci, strój z arkuszem, strój na stronie – kadr rysowany z twarzą i strojem', async (t) => {
  const { strona, bledy } = await otworz(t);
  const zapytania = [];
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    zapytania.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: PNG_2X2.toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } }) });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Komiks stroje');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Komiks stroje', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));

  // Karta Ali: twarz z opisu i arkusz postaci (cała postać).
  await krokKomiksu(strona, 'postacie');
  const dlg = strona.locator('#dlg-komiks');
  await dlg.locator('.karta-komiksu:not(.dodaj)').first().click();
  assert.match(await dlg.textContent(), /Stroje dodasz|Jedna postać i jej twarz/);
  assert.doesNotMatch(await dlg.textContent(), /null/, 'karta postaci bez „null” pod imieniem (#449)');
  await dlg.locator('[data-akcja-karty="twarz-ai"]').click();
  await dlg.locator('[data-pole-obrazu="twarz"] .obraz-karty img').waitFor();
  assert.match(zapytania[0].contents[0].parts.at(-1).text, /^Style: .*Obraz wzorcowy postaci: Ala.*Portret twarzy z przodu/);
  assert.equal(zapytania[0].generationConfig.imageConfig.aspectRatio, '1:1');
  await dlg.locator('[data-pole-obrazu="obraz"] [data-akcja-karty="arkusz"]').click();
  await dlg.locator('[data-pole-obrazu="obraz"] .obraz-karty img').waitFor();
  assert.match(zapytania[1].contents[0].parts.at(-1).text, /^Style: .*Obraz wzorcowy postaci: Ala.*Arkusz postaci \(model sheet\).*z przodu, z boku/);
  assert.equal(zapytania[1].generationConfig.imageConfig.aspectRatio, '16:9');
  // Strój „piżama” z arkuszem – zapisuje kartę postaci, potem formularz stroju.
  await dlg.locator('[data-akcja-karty="dodaj-stroje"]').click();
  await dlg.locator('form[data-rodzaj="stroje"]').waitFor();
  assert.match(await dlg.textContent(), /Strój postaci: Ala/);
  await dlg.locator('input[name="nazwa"]').fill('piżama');
  await dlg.locator('textarea[name="opis"]').fill('niebieska w gwiazdki');
  await dlg.locator('[data-akcja-karty="arkusz"]').click();
  await dlg.locator('.obraz-karty img').waitFor();
  assert.match(zapytania[2].contents[0].parts.at(-1).text, /strój: piżama – niebieska w gwiazdki\. Arkusz postaci/);
  await dlg.locator('button[value="zapisz"]').click();
  await dlg.locator('form[data-rodzaj="postacie"] .stroje-postaci .karta-komiksu:not(.dodaj)').waitFor();
  assert.equal(await dlg.locator('.stroje-postaci .karta-komiksu:not(.dodaj) b').textContent(), 'piżama');
  await dlg.locator('button[value="zapisz"]').click();
  await dlg.locator('button[value="zamknij"]').click();
  const karty = await strona.evaluate(async () => { const m = await import('./js/postacie.js'); const p = window.seriodruk.stan.projekt; return { ala: m.karty(p, 'postacie')[0], stroje: m.karty(p, 'stroje') }; });
  assert.ok(karty.ala.twarz && karty.ala.obraz, "twarz i cała postać zapisane na karcie");
  assert.deepEqual(karty.stroje.map((x) => [x.nazwa, x.postac, Boolean(x.obraz)]), [['piżama', 'Ala', true]]);

  // Scenariusz (#479): stroju strony już nie ma – dawny strój strony (zapisany w tabeli) przechodzi do kadrów tej strony,
  // gdzie postać jest w kadrze; strój wybiera się przy postaci w kadrze, bez wyboru – domyślny (pierwszy z karty).
  await strona.evaluate(async () => {
    const S = await import('./js/komiks-scenariusz.js');
    const K = await import('./js/app/komiks-narzedzia.js');
    const tb = K.scenariuszProjektu();
    const sc = S.scenariuszZTabeli(tb);
    sc[0].stroje = [{ imie: 'Ala', stroj: 'piżama' }];
    S.scenariuszDoTabeli(tb, sc);
  });
  await krokKomiksu(strona, 'scenariusz');
  const sc = strona.locator('#dlg-komiks');
  await sc.waitFor();
  assert.equal(await sc.locator('select[name="stroj-strony"]').count(), 0, 'bez strojów strony');
  const strojKadru = sc.locator('[data-strona="1"] [data-kadr="2"] select[name="stroj"]');
  assert.equal(await strojKadru.inputValue(), 'piżama', 'strój strony przeniesiony do kadru');
  assert.match(await strojKadru.locator('option').first().textContent(), /^domyślny \(piżama\)$/);
  await sc.locator('button[value=\"zamknij\"]').click(); // zapis na bieżąco – zamknięcie studia zapisuje resztę (#450)
  await strona.waitForFunction(() => !document.querySelector('#dlg-komiks').open);
  const wiersz = await strona.evaluate(async () => {
    const { scenariuszZTabeli } = await import('./js/komiks-scenariusz.js');
    const K = await import('./js/app/komiks-narzedzia.js');
    const sc = scenariuszZTabeli(K.scenariuszProjektu());
    return { stroje: sc[0].stroje, kadr2: sc[0].kadry[1].gra.find((g) => g.imie === 'Ala')?.stroj };
  });
  assert.deepEqual(wiersz, { stroje: [], kadr2: 'piżama' });

  // Rysuj kadry: kadr z Alą dostaje twarz i piżamę jako dwa obrazy wzorcowe.
  await zMenu(strona, 'ai-menu', 'rysuj');
  const r = strona.locator('#dlg-rysuj-kadry');
  await r.waitFor();
  const opis2 = await r.locator('textarea[name="o1"]').inputValue();
  assert.match(opis2, /W kadrze: Ala – .*strój: piżama – niebieska w gwiazdki.*Obrazy wzorcowe pokazują po kolei: Ala – twarz, Ala w stroju „piżama”/);
  for (const i of [0, 2]) await r.locator(`input[name="k${i}"]`).uncheck({ force: true });
  await r.locator('button[value="tak"]').click();
  await strona.waitForFunction(() => !document.querySelector('#dlg-rysuj-kadry').open, null, { timeout: 15000 });
  const kadr = zapytania.at(-1);
  assert.equal(kadr.contents[0].parts.filter((x) => x.inline_data).length, 2, 'twarz + strój');
  assert.deepEqual(bledy, []);
});

function png(r, g, b, a = 255) {
  const zlib = require('node:zlib');
  const crc = (buf) => { let c = ~0; for (const x of buf) { c ^= x; for (let k = 0; k < 8; k += 1) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const blok = (typ, dane) => { const d = Buffer.concat([Buffer.from(typ), dane]); const len = Buffer.alloc(4); len.writeUInt32BE(dane.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(d)); return Buffer.concat([len, d, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(2, 0); ihdr.writeUInt32BE(2, 4); ihdr[8] = 8; ihdr[9] = 6;
  const wiersz = Buffer.from([0, r, g, b, a, r, g, b, a]);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), blok('IHDR', ihdr), blok('IDAT', zlib.deflateSync(Buffer.concat([wiersz, wiersz]))), blok('IEND', Buffer.alloc(0))]);
}

test('kadry: opisy ujęć i zakaz tekstu (moduł)', async () => {
  const s = await modul('komiks-scenariusz.js');
  assert.match(s.UJECIA.zaPlecami.model, /camera behind the characters: we see their backs/);
  assert.match(s.UJECIA.zDolu.model, /camera is low/);
  const m = await modul('komiks-ai.js');
  const k = m.kadryStrony({ tabele: [] }, null, 1, 1, 'en')[0];
  assert.match(k.opis, /The picture has no text at all/);
});

test('kadry: pusty obraz to błąd, nie sukces; „Usuń napisy z obrazu” poprawia obraz w ramce', async (t) => {
  const { strona } = await otworz(t);
  const zapytania = [];
  let obraz = png(255, 255, 255); // biała kartka zamiast kadru
  await strona.route('https://generativelanguage.googleapis.com/**', async (r) => {
    zapytania.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: obraz.toString('base64') } }] } }], usageMetadata: { promptTokenCount: 600, candidatesTokenCount: 1120 } }) });
  });
  await strona.locator('[data-akcja="nowy-projekt"]:visible').first().click();
  await strona.waitForSelector('#dlg-nowy[open]');
  await strona.fill('#form-nowy [name="nazwa"]', 'Komiks puste');
  await strona.check('#form-nowy input[name="start"][value="szablon"]', { force: true });
  await strona.click('#nowy-szablony .karta-szablonu[data-id="komiks"]');
  await strona.waitForSelector('#nowy-szablony #gotowe-szczegoly:not([hidden])');
  await strona.click('#gotowe-wstaw');
  await strona.waitForFunction(() => !document.querySelector('#dlg-nowy').open && window.seriodruk.stan.projekt?.nazwa === 'Komiks puste', null, { timeout: 15000 });
  await strona.evaluate(async () => {
    const { sejfKonta } = await import('./js/app/sejf-ai.js'); const s = sejfKonta(); await s.zaloz('haslo-do-kluczy-1'); await s.ustaw('gemini', 'klucz-testowy');
    const x = window.seriodruk.stan.projekt;
    await window.seriodruk.przejdzDoStrony(x.strony.findIndex((q) => q.sekcja === x.sekcje.find((s2) => s2.typ === 'komiks').id));
  });
  await strona.waitForFunction(() => document.body.classList.contains('w-komiksie'));
  const r = strona.locator('#dlg-rysuj-kadry');
  await zMenu(strona, 'ai-menu', 'rysuj');
  await r.waitFor();
  for (const i of [1, 2]) await r.locator(`input[name="k${i}"]`).uncheck({ force: true });
  await r.locator('button[value="tak"]').click();
  await r.locator('.blad-ai:not([hidden]), [role="alert"]:not([hidden])').first().waitFor({ timeout: 15000 });
  assert.match(await r.textContent(), /Kadr 1 wyszedł pusty/);
  assert.match(zapytania[0].contents[0].parts.at(-1).text, /NO TEXT IN THE IMAGE.*speech bubbles/);
  // narzędzie łącznika / czatu: pusty kadr → błąd
  const blad = await strona.evaluate(async () => {
    const { wykonajLokalne } = await import('./js/app/czat-narzedzia-lokalne.js');
    try { await wykonajLokalne('rysuj_kadry', { strona: 1, kadry: [2] }, {}); return 'sukces'; } catch (e) { return e.message; }
  });
  assert.match(blad, /Kadr 2 wyszedł pusty/);
  await r.locator('button[value="nie"], [data-rola="anuluj"]').first().click().catch(() => {});
  // dobry obraz w kadrze 3, potem „Usuń napisy z obrazu”
  obraz = png(30, 120, 200);
  const ok = await strona.evaluate(async () => {
    const { wykonajLokalne } = await import('./js/app/czat-narzedzia-lokalne.js');
    return wykonajLokalne('rysuj_kadry', { strona: 1, kadry: [3] }, {});
  });
  assert.match(ok, /Narysowano 1 kadr/);
  await strona.evaluate(() => { const e = window.seriodruk.edytor; const k = e.canvas.getObjects().find((o) => o.kadr_nr === 3); e.canvas.setActiveObject(k); });
  const przed = zapytania.length;
  await zMenu(strona, 'ai-menu', 'usun-napisy');
  for (let i = 0; i < 50 && zapytania.length === przed; i += 1) await strona.waitForTimeout(100);
  const z = zapytania.at(-1);
  assert.equal(z.contents[0].parts.filter((x) => x.inline_data).length, 1, 'obraz z ramki jako wzorzec');
  assert.match(z.contents[0].parts.at(-1).text, /^Remove every piece of text from the image.*Edit the attached image.*NO TEXT IN THE IMAGE/);
});
