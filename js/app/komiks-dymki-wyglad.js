/* global fabric */
// Wygląd dymków w studiu komiksu (#473) – sekcja „Dymki”. Jedno miejsce na wygląd wszystkich dymków:
// tekst dymków (styl „Dialog”) i efektów (styl „Efekt dźwiękowy”) – te same style co w ustawieniach stylów, nie kopie;
// dla każdego rodzaju dymka wypełnienie, obrys i grubość; tło w kolorze postaci z karty. Podgląd rysują prawdziwe dymki
// (fabric, ten sam kod co na stronie). Zmiana od razu zmienia wszystkie dymki projektu, poza wyjątkami z edytora.

import { RODZAJE_DYMKA } from '../dymek.js';
import { wygladDymkow, zastosujWygladDymkow } from '../dymki-wyglad.js';
import { stylKomiksu, wartosciStylu } from '../style-tekstu.js';
import { CZCIONKI } from '../czcionki.js';
import { ptNaMm } from '../projekt.js';
import { powiadom } from '../ui.js';
import { t } from '../jezyk.js';
import { stan } from './kontekst.js';
import { zapiszBiezacyCel, zaladujCel, zaplanujZapis } from './zapis.js';

const el = (tag, wl = {}, ...dzieci) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(wl)) { if (k === 'tekst') e.textContent = v; else if (k === 'value') e.value = v; else e.setAttribute(k, v); }
  e.append(...dzieci.filter((d) => d != null && d !== false));
  return e;
};
const MM_NA_PT = ptNaMm(1);
const naPt = (mm) => Math.round((mm / MM_NA_PT) * 10) / 10;
const kolorPola = (v) => (/^#[0-9a-f]{6}$/i.test(String(v || '')) ? v : '#ffffff');

export function blokWygladuDymkow({ poZmianie = () => {} } = {}) {
  const p = stan.projekt;
  const dialog = stylKomiksu(p, 'dialog');
  const efekt = stylKomiksu(p, 'efekt');
  const blok = el('section', { class: 'blok-wygladu-dymkow', 'data-blok': 'wyglad-dymkow' }, el('h4', { tekst: t('komiks.wygladDymkow') }),
    el('p', { class: 'ciche', tekst: t('komiks.wygladDymkowOpis') }));
  const plotno = el('canvas', { class: 'podglad-dymkow', 'aria-hidden': 'true' });
  blok.append(el('div', { class: 'podglad-dymkow-ramka' }, plotno));

  // Zapis wspólnego wyglądu i nadanie go wszystkim dymkom (bez wyjątków); styl – przez zmianę stylu w projekcie.
  const zapiszWyglad = async (zmiana, { tezWyjatki = false } = {}) => {
    zapiszBiezacyCel();
    const w = wygladDymkow(p);
    p.komiks_dymki = { kolorPostaci: w.kolorPostaci, rodzaje: w.rodzaje, ...zmiana };
    if (tezWyjatki) for (const s of [...p.strony, ...(p.wzorce || [])]) for (const o of s.obiekty || []) if (o.dymek?.wlasny) { const { wlasny: _w, ...r } = o.dymek; o.dymek = r; }
    const n = zastosujWygladDymkow(p);
    stan.miniatury?.clear?.();
    await zaladujCel();
    zaplanujZapis();
    powiadom(t('komiks.wygladDymkowZmieniony', { n }));
    rysujPodglad(); poZmianie();
  };
  const zapiszStyl = async (styl, zm) => {
    Object.assign(styl, zm);
    const { poZmianieStyli } = await import('./skladniki.js');
    await poZmianieStyli(styl);
    rysujPodglad(); poZmianie();
  };

  // Tekst: styl „Dialog” (dymki) i „Efekt dźwiękowy” (napisy efektów).
  const wyborKroju = (styl, nazwa) => {
    const s = el('select', { name: nazwa, 'aria-label': t('komiks.wygladKroj') }, ...CZCIONKI.map((c) => el('option', { value: c.nazwa, tekst: c.nazwa })));
    if (!CZCIONKI.some((c) => c.nazwa === styl.fontFamily)) s.prepend(el('option', { value: styl.fontFamily, tekst: styl.fontFamily }));
    s.value = styl.fontFamily;
    s.addEventListener('change', () => zapiszStyl(styl, { fontFamily: s.value }));
    return s;
  };
  const rozmiar = (styl, nazwa) => {
    const i = el('input', { type: 'number', name: nazwa, min: '4', max: '120', step: '0.5', inputmode: 'decimal', 'aria-label': t('komiks.wygladRozmiar') });
    i.value = String(naPt(styl.fontSize));
    i.addEventListener('change', () => { const v = Number(String(i.value).replace(',', '.')); if (v > 0) zapiszStyl(styl, { fontSize: ptNaMm(v) }); });
    return i;
  };
  const kolor = (wartosc, nazwa, etykieta, fn) => {
    const i = el('input', { type: 'color', name: nazwa, 'aria-label': etykieta, value: kolorPola(wartosc) });
    i.addEventListener('change', () => fn(i.value));
    return i;
  };
  const pole = (etykieta, kontrolka) => el('label', { class: 'pole' }, el('span', { tekst: etykieta }), kontrolka);
  const wersaliki = el('input', { type: 'checkbox', name: 'dialog-wersaliki' });
  wersaliki.checked = dialog.wielkosc_liter === 'wielkie';
  wersaliki.addEventListener('change', () => zapiszStyl(dialog, { wielkosc_liter: wersaliki.checked ? 'wielkie' : null }));
  blok.append(
    el('fieldset', { class: 'tekst-dymkow', 'data-styl': 'dialog' }, el('legend', { tekst: t('komiks.wygladTekstDymkow', { styl: dialog.nazwa }) }),
      el('div', { class: 'rzad-pol' }, pole(t('komiks.wygladKroj'), wyborKroju(dialog, 'dialog-kroj')), pole(t('komiks.wygladRozmiar'), rozmiar(dialog, 'dialog-rozmiar')),
        pole(t('komiks.wygladKolorTekstu'), kolor(dialog.fill, 'dialog-kolor', t('komiks.wygladKolorTekstu'), (v) => zapiszStyl(dialog, { fill: v })))),
      el('label', { class: 'przelacznik' }, wersaliki, el('span', { tekst: t('komiks.wygladWersaliki') }))),
    el('fieldset', { class: 'tekst-dymkow', 'data-styl': 'efekt' }, el('legend', { tekst: t('komiks.wygladTekstEfektow', { styl: efekt.nazwa }) }),
      el('div', { class: 'rzad-pol' }, pole(t('komiks.wygladKroj'), wyborKroju(efekt, 'efekt-kroj')), pole(t('komiks.wygladRozmiar'), rozmiar(efekt, 'efekt-rozmiar')),
        pole(t('komiks.wygladKolorTekstu'), kolor(efekt.fill, 'efekt-kolor', t('komiks.wygladKolorTekstu'), (v) => zapiszStyl(efekt, { fill: v }))),
        pole(t('komiks.wygladObrysTekstu'), kolor(efekt.stroke, 'efekt-obrys', t('komiks.wygladObrysTekstu'), (v) => zapiszStyl(efekt, { stroke: v }))))));

  // Kształt dymków: każdy rodzaj osobno.
  const w0 = wygladDymkow(p);
  const kolorPostaci = el('input', { type: 'checkbox', name: 'kolor-postaci' });
  kolorPostaci.checked = w0.kolorPostaci;
  kolorPostaci.addEventListener('change', () => zapiszWyglad({ kolorPostaci: kolorPostaci.checked }));
  const tabela = el('div', { class: 'rodzaje-dymkow', role: 'table', 'aria-label': t('komiks.wygladRodzaje') },
    el('div', { class: 'wiersz naglowek', role: 'row' }, ...['wygladRodzaj', 'wygladWypelnienie', 'wygladObrys', 'wygladGrubosc'].map((k) => el('span', { role: 'columnheader', tekst: t(`komiks.${k}`) }))));
  for (const r of RODZAJE_DYMKA) {
    const x = w0.rodzaje[r];
    const zmienRodzaj = (zm) => { const w = wygladDymkow(p); zapiszWyglad({ rodzaje: { ...w.rodzaje, [r]: { ...w.rodzaje[r], ...zm } } }); };
    const grubosc = el('input', { type: 'number', name: `grubosc-${r}`, min: '0', max: '3', step: '0.05', inputmode: 'decimal', 'aria-label': `${t('komiks.wygladGrubosc')} – ${t(`wlasciwosci.dymek${r[0].toUpperCase()}${r.slice(1)}`)}` });
    grubosc.value = String(x.grubosc);
    grubosc.addEventListener('change', () => { const v = Number(String(grubosc.value).replace(',', '.')); if (v >= 0) zmienRodzaj({ grubosc: v }); });
    const nazwa = t(`wlasciwosci.dymek${r[0].toUpperCase()}${r.slice(1)}`);
    tabela.append(el('div', { class: 'wiersz', role: 'row', 'data-rodzaj': r },
      el('span', { role: 'cell', tekst: nazwa }),
      el('span', { role: 'cell' }, kolor(x.wypelnienie, `wypelnienie-${r}`, `${t('komiks.wygladWypelnienie')} – ${nazwa}`, (v) => zmienRodzaj({ wypelnienie: v }))),
      el('span', { role: 'cell' }, kolor(x.obrys, `obrys-${r}`, `${t('komiks.wygladObrys')} – ${nazwa}`, (v) => zmienRodzaj({ obrys: v }))),
      el('span', { role: 'cell' }, grubosc)));
  }
  const przywroc = el('button', { type: 'button', class: 'przycisk maly', 'data-dymki-akcja': 'przywroc-wyjatki', tekst: t('komiks.wygladPrzywrocWyjatki') });
  przywroc.addEventListener('click', () => zapiszWyglad({}, { tezWyjatki: true }));
  const wyjatkow = [...p.strony, ...(p.wzorce || [])].reduce((a, s) => a + (s.obiekty || []).filter((o) => o.dymek?.wlasny).length, 0);
  blok.append(el('fieldset', { class: 'ksztalt-dymkow' }, el('legend', { tekst: t('komiks.wygladRodzaje') }),
    el('label', { class: 'przelacznik' }, kolorPostaci, el('span', { tekst: t('komiks.wygladKolorPostaci') })), tabela,
    el('p', { class: 'ciche', tekst: wyjatkow ? t('komiks.wygladWyjatki', { n: wyjatkow }) : t('komiks.wygladBezWyjatkow') }), wyjatkow ? przywroc : null));

  // Podgląd: pięć prawdziwych dymków obok siebie (mm; zoom – px na mm).
  let sc = null; let numer = 0;
  async function rysujPodglad() {
    if (typeof fabric === 'undefined') return;
    const nr = (numer += 1);
    const w = wygladDymkow(p);
    const mmW = 230; const mmH = 42; const px = Math.max(320, Math.min(1400, plotno.parentElement?.clientWidth || 640)); // na całą szerokość ramki
    const szer = (mmW - 12 * 5) / 5;
    const jsony = RODZAJE_DYMKA.map((r, i) => ({
      type: 'textbox', text: t(`komiks.wygladPrzyklad_${r}`), styles: [], ...wartosciStylu(dialog), fontSize: Math.min(dialog.fontSize, 4.2),
      left: 6 + i * (szer + 12), top: 8, width: szer,
      dymek: { rodzaj: r, wypelnienie: w.rodzaje[r].wypelnienie, obrys: w.rodzaje[r].obrys, grubosc: w.rodzaje[r].grubosc, ogonek: r === 'narracja' ? null : { x: szer * 0.3, y: 26 } },
    }));
    const obiekty = await fabric.util.enlivenObjects(jsony);
    if (nr !== numer || !plotno.isConnected) return;
    if (!sc) sc = new fabric.StaticCanvas(plotno, { renderOnAddRemove: false });
    sc.setDimensions({ width: px, height: (px * mmH) / mmW });
    sc.setZoom(px / mmW);
    sc.clear();
    sc.backgroundColor = '#e9e7e1';
    for (const o of obiekty) sc.add(o);
    sc.renderAll();
  }
  requestAnimationFrame(() => rysujPodglad());
  return blok;
}
