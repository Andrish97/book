// Szybszy zapis (#446): zapis elementu liczony raz i używany przy kolejnych zapisach, dopóki element jest tym samym
// obiektem z tymi samymi polami; wynik zawsze taki sam jak przy liczeniu od nowa; zmiana głębiej w tym samym obiekcie
// – łapie ją pełne liczenie (trwala: false), które zapis robi co kilka razy.

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const modul = () => import(pathToFileURL(path.join(__dirname, '..', 'js', 'laczenie.js')).href);
const projekt = () => ({ id: 'p', nazwa: 'P', sekcje: [{ id: 'a' }], zasoby: {}, strony: Array.from({ length: 3 }, (_, i) => ({ id: `s${i}`, nazwa: `S${i}`, sekcja: 'a',
  obiekty: Array.from({ length: 5 }, (__, k) => ({ id: `e${i}_${k}`, type: 'textbox', left: k, top: i, text: `T${k}`, styles: [{ fill: '#000' }] })) })) });

test('pamięć zapisu: te same odciski co od nowa; nowy obiekt i zmiana pola – policzone od nowa', async () => {
  const m = await modul();
  const p = projekt();
  const odNowa = (x) => JSON.stringify(m.podstawaProjektu(x, new WeakMap()));
  assert.equal(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu())), odNowa(p));
  assert.equal(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu())), odNowa(p), 'drugi zapis z pamięci – to samo');
  // płótno: zmieniony element to nowy obiekt
  p.strony[1].obiekty = p.strony[1].obiekty.map((o, k) => (k === 2 ? { ...o, text: 'zmiana' } : o));
  assert.equal(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu())), odNowa(p));
  // zmiana pola w tym samym obiekcie
  p.strony[0].obiekty[0].left = 99;
  assert.equal(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu())), odNowa(p));
  // nowe pole w tym samym obiekcie
  p.strony[0].obiekty[1].zasob = 'z1';
  assert.equal(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu())), odNowa(p));
  // zmiana głęboko w tym samym obiekcie: pamięć jej nie widzi, pełne liczenie – tak
  p.strony[2].obiekty[0].styles[0].fill = '#f00';
  assert.notEqual(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu())), odNowa(p));
  assert.equal(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu({ trwala: false }))), odNowa(p));
  assert.equal(JSON.stringify(m.podstawaProjektu(p, m.pamiecZapisu())), odNowa(p), 'po pełnym liczeniu pamięć ma już nową postać');
});
