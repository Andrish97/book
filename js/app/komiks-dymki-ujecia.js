/* global fabric */
// Etap 2 ujęć (#455): okno „Dymki ujęcia” – podgląd ujęcia z dymkami z kwestii (tekst z scenariusza), dymki
// przesuwane myszą albo palcem, uchwyt szerokości i czubek ogonka; ułożenie zapisuje się w częściach kadru
// (komiks_kadry.dymki), więc pasuje do każdego układu strony, i przechodzi na dymki, które już są na stronach.
// Panel „Ujęcia” obok strony – miniatury ujęć do przeciągnięcia na kadr albo na wolne miejsce strony.

import { scenariuszZTabeli } from '../komiks-scenariusz.js';
import * as K from './komiks-narzedzia.js';
import { adresZasobu } from '../zasoby.js';
import { $, powiadom } from '../ui.js';
import { stan, edytor } from './kontekst.js';
import { t } from '../jezyk.js';

const el = (tag, wl = {}, ...dzieci) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(wl)) { if (k === 'tekst') e.textContent = v; else e.setAttribute(k, v); }
  e.append(...dzieci.filter((d) => d != null && d !== false));
  return e;
};
const ogranicz = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const naKomputerze = () => window.matchMedia('(pointer: fine)').matches && window.innerWidth > 860;

// Okno dymków ujęcia (strona, kadr – numery w scenariuszu). Zwraca true po zapisie.
export async function oknoDymkowUjecia(nrStrony, nrKadru) {
  K.ulozeniaZEdytora(); // dymki przesunięte w edytorze – w oknie w tym samym miejscu (#462)
  const tb = K.scenariuszProjektu();
  const s = tb && scenariuszZTabeli(tb).find((x) => x.nr === nrStrony);
  const k = s?.kadry.find((x) => x.nr === nrKadru);
  if (!k) return false;
  const kwestie = K.kwestieKadru(s, k);
  if (!kwestie.length) { powiadom(t('komiks.dymkiUjeciaBrak'), true); return false; }
  const u = K.listaUjec().find((x) => x.strona === nrStrony && x.kadr === nrKadru);
  const [a, b] = (u?.ksztalt || '4:3').split(':').map(Number);
  const uklady = new Map(kwestie.map((x, i) => [x.klucz, K.ukladDymka(x.klucz, i, x.q.postac ? x.q.rodzaj : 'narracja')]));
  // prawdziwe dymki (#464): styl projektu, kolor postaci, kształt rodzaju, pismo w skali obrazu ujęcia
  const { szerokoscMm, wzory } = K.dymkiUjeciaWzor(nrStrony, nrKadru, kwestie);
  for (const [klucz, uk] of uklady) if (!(uk.f > 0)) uklady.set(klucz, { ...uk, f: wzory.get(klucz).f });

  let dlg = $('#dlg-dymki-ujecia');
  if (!dlg) { dlg = el('dialog', { id: 'dlg-dymki-ujecia', class: 'okno-dymkow-ujecia' }); document.body.append(dlg); }
  const scena = el('div', { class: 'scena-dymkow', style: `aspect-ratio: ${a} / ${b}; width: min(100%, calc(62vh * ${a} / ${b}))` });
  const adres = u?.obraz ? adresZasobu(stan.projekt.zasoby[u.obraz]) : null;
  if (adres) scena.append(el('img', { src: adres, alt: '', draggable: 'false' }));
  const ogonki = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  ogonki.setAttribute('class', 'ogonki-dymkow');
  ogonki.setAttribute('viewBox', '0 0 100 100');
  ogonki.setAttribute('preserveAspectRatio', 'none');
  scena.append(ogonki);
  const plotno = el('canvas', { class: 'dymki-prawdziwe', 'aria-hidden': 'true' });
  scena.append(plotno);
  let sc = null; let numer = 0; let klatka = 0;
  // Dymki rysowane tym samym kodem co na stronie (fabric, w milimetrach; zoom – px na mm obrazu).
  const rysujPrawdziwe = async () => {
    const r = scena.getBoundingClientRect();
    if (!r.width || typeof fabric === 'undefined') return;
    const nr = (numer += 1);
    const mmW = szerokoscMm; const mmH = (mmW * r.height) / r.width;
    const jsony = kwestie.map(({ klucz }) => {
      const uk = uklady.get(klucz); const wz = wzory.get(klucz);
      const left = uk.x * mmW; const top = uk.y * mmH;
      const { id, ...o } = wz.obiekt;
      return { ...o, left, top, width: uk.w * mmW, scaleX: 1, scaleY: 1, angle: 0, fontSize: (uk.f || wz.f) * mmW,
        dymek: { ...(o.dymek || {}), ogonek: uk.ox == null ? null : { x: uk.ox * mmW - left, y: uk.oy * mmH - top } } };
    });
    const obiekty = await fabric.util.enlivenObjects(jsony);
    if (nr !== numer) return;
    if (!sc) sc = new fabric.StaticCanvas(plotno, { renderOnAddRemove: false });
    sc.setDimensions({ width: r.width, height: r.height });
    sc.setZoom(r.width / mmW);
    sc.clear();
    for (const o of obiekty) sc.add(o);
    sc.renderAll();
    obiekty.forEach((o, i) => {
      const h = scena.querySelector(`.dymek-ujecia[data-klucz="${CSS.escape(kwestie[i].klucz)}"]`);
      if (h) h.style.height = `${(o.height * r.width) / mmW}px`;
    });
  };
  const naKlatke = () => { cancelAnimationFrame(klatka); klatka = requestAnimationFrame(() => { rysujPrawdziwe(); }); };

  const rysuj = () => {
    for (const x of scena.querySelectorAll('.dymek-ujecia, .czubek-ogonka')) x.remove();
    ogonki.replaceChildren();
    kwestie.forEach(({ klucz, q }, i) => {
      const uk = uklady.get(klucz);
      const d = el('div', { class: `dymek-ujecia rodzaj-${q.postac ? q.rodzaj || 'mowa' : 'narracja'}`, 'data-klucz': klucz, tabindex: '0', role: 'button',
        'aria-label': t('komiks.dymekUjecia', { nr: i + 1, tekst: q.tekst }), style: `left:${uk.x * 100}%;top:${uk.y * 100}%;width:${uk.w * 100}%` },
      el('span', { class: 'tekst-dymka', tekst: q.tekst }), el('span', { class: 'uchwyt-szerokosci', 'data-uchwyt': 'szerokosc', 'aria-hidden': 'true' }));
      scena.append(d);
      if (uk.ox != null) {
        // ogonek rysuje prawdziwy dymek; tu tylko uchwyt czubka
        scena.append(el('span', { class: 'czubek-ogonka', 'data-klucz': klucz, 'data-uchwyt': 'ogonek', title: t('komiks.dymekOgonek'), style: `left:${uk.ox * 100}%;top:${uk.oy * 100}%` }));
      }
    });
    naKlatke();
  };
  // Przeciąganie: dymek (przesunięcie), uchwyt szerokości, czubek ogonka – w częściach sceny.
  let ciag = null;
  scena.addEventListener('pointerdown', (e) => {
    const cel = e.target.closest('[data-klucz]');
    if (!cel) return;
    e.preventDefault();
    const r = scena.getBoundingClientRect();
    const klucz = cel.dataset.klucz;
    const rodzaj = e.target.dataset.uchwyt || (cel.classList.contains('czubek-ogonka') ? 'ogonek' : 'dymek');
    ciag = { klucz, rodzaj, r, x0: e.clientX, y0: e.clientY, u0: { ...uklady.get(klucz) } };
    scena.setPointerCapture(e.pointerId);
  });
  scena.addEventListener('pointermove', (e) => {
    if (!ciag) return;
    const dx = (e.clientX - ciag.x0) / ciag.r.width; const dy = (e.clientY - ciag.y0) / ciag.r.height;
    const u0 = ciag.u0; const n = { ...u0 };
    if (ciag.rodzaj === 'dymek') {
      n.x = ogranicz(u0.x + dx, 0, 1 - u0.w); n.y = ogranicz(u0.y + dy, 0, 0.95);
      if (u0.ox != null) { n.ox = ogranicz(u0.ox + dx); n.oy = ogranicz(u0.oy + dy); }
    } else if (ciag.rodzaj === 'szerokosc') n.w = ogranicz(u0.w + dx, 0.12, 1 - u0.x);
    else { n.ox = ogranicz(u0.ox + dx); n.oy = ogranicz(u0.oy + dy); }
    uklady.set(ciag.klucz, n);
    rysuj();
  });
  const koniec = () => { ciag = null; };
  scena.addEventListener('pointerup', koniec);
  scena.addEventListener('pointercancel', koniec);
  // Klawiatura: strzałki przesuwają zaznaczony dymek o 1% (z Shift – 5%).
  scena.addEventListener('keydown', (e) => {
    const d = e.target.closest?.('.dymek-ujecia');
    const kier = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d || !kier) return;
    e.preventDefault();
    const krok = e.shiftKey ? 0.05 : 0.01;
    const u0 = uklady.get(d.dataset.klucz);
    const n = { ...u0, x: ogranicz(u0.x + kier[0] * krok, 0, 1 - u0.w), y: ogranicz(u0.y + kier[1] * krok, 0, 0.95) };
    if (u0.ox != null) { n.ox = ogranicz(u0.ox + (n.x - u0.x)); n.oy = ogranicz(u0.oy + (n.y - u0.y)); }
    uklady.set(d.dataset.klucz, n);
    rysuj();
    scena.querySelector(`.dymek-ujecia[data-klucz="${CSS.escape(d.dataset.klucz)}"]`)?.focus();
  });

  const odNowa = el('button', { type: 'button', class: 'przycisk', 'data-rola': 'od-nowa', tekst: t('komiks.dymkiOdNowa') });
  odNowa.addEventListener('click', () => {
    kwestie.forEach((x, i) => {
      const domyslny = { ...K.ukladDymka(`__brak__${i}`, i, x.q.postac ? x.q.rodzaj : 'narracja', { komiks_kadry: {} }) };
      uklady.set(x.klucz, { ...domyslny, f: wzory.get(x.klucz).f });
    });
    rysuj();
  });
  const f = el('form', { method: 'dialog', class: 'formularz' },
    el('h2', { tekst: t('komiks.dymkiUjeciaTytul', { nr: u?.nr ?? nrKadru, strona: nrStrony, kadr: nrKadru }) }),
    el('p', { class: 'ciche', tekst: t('komiks.dymkiUjeciaOpis') }), scena,
    el('div', { class: 'przyciski-dialogu' }, odNowa,
      el('button', { class: 'przycisk', value: 'nie', type: 'button', 'data-rola': 'anuluj', tekst: t('komiks.anuluj') }),
      el('button', { class: 'przycisk glowny', value: 'tak', type: 'submit', tekst: t('komiks.dymkiZapisz') })));
  dlg.replaceChildren(f);
  rysuj();
  return new Promise((ok) => {
    f.querySelector('[data-rola="anuluj"]').addEventListener('click', () => dlg.close('nie'));
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ile = await K.zapiszUkladDymkow(Object.fromEntries(uklady));
      dlg.close('tak');
      powiadom(t('komiks.dymkiZapisane', { ile }));
      ok(true);
    });
    dlg.addEventListener('close', () => ok(dlg.returnValue === 'tak'), { once: true });
    dlg.returnValue = '';
    dlg.showModal();
    rysuj();
  });
}

// Panel „Ujęcia” obok strony (#455): przeciągnij ujęcie na kadr albo na stronę; klik – na środek strony.
export function oknoPaneluUjec() {
  if (!K.wKomiksie()) return;
  let dlg = $('#dlg-ujecia-panel');
  if (!dlg) { dlg = el('dialog', { id: 'dlg-ujecia-panel', class: 'panel-ujec' }); document.body.append(dlg); }
  const odswiez = () => {
    const p = stan.projekt;
    const uzyte = new Map();
    K.stronyKomiksu(p).forEach((st, i) => { for (const o of st.obiekty || []) if (o.z_ujecia) uzyte.set(`${o.z_ujecia.strona}/${o.z_ujecia.kadr}`, i + 1); });
    // bieżąca strona na płótnie – kadry jeszcze niezapisane
    for (const o of edytor.canvas?.getObjects() || []) if (o.z_ujecia) uzyte.set(`${o.z_ujecia.strona}/${o.z_ujecia.kadr}`, uzyte.get(`${o.z_ujecia.strona}/${o.z_ujecia.kadr}`) || K.stronyKomiksu(p).indexOf(p.strony[stan.indeks]) + 1);
    const lista = el('div', { class: 'lista-panelu-ujec' });
    for (const u of K.listaUjec()) {
      const adres = u.obraz ? adresZasobu(p.zasoby[u.obraz]) : null;
      const gdzie = uzyte.get(u.ref);
      const b = el('button', { type: 'button', class: `pozycja-panelu-ujec${gdzie ? ' uzyte' : ''}`, draggable: 'true', 'data-ref': u.ref, title: t('komiks.panelUjecPrzeciagnij') },
        adres ? el('img', { src: adres, alt: '', draggable: 'false' }) : el('span', { class: 'bez-obrazu', 'aria-hidden': 'true', tekst: String(u.nr) }),
        el('span', { class: 'nazwa', tekst: t('komiks.ujecieNr', { nr: u.nr }) }),
        el('span', { class: 'ciche', tekst: gdzie ? t('komiks.panelUjecNaStronie', { nr: gdzie }) : t('komiks.panelUjecNieuzyte') }));
      b.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/x-ujecie', u.ref); e.dataTransfer.effectAllowed = 'copy'; });
      b.addEventListener('click', async () => { await K.upuscUjecie(u.ref).catch((er) => powiadom(er.message, true)); odswiez(); if (!naKomputerze()) dlg.close(); });
      lista.append(b);
    }
    const zamknij = el('button', { type: 'button', class: 'przycisk-ikona', 'aria-label': t('komiks.zamknij'), tekst: '×' });
    zamknij.addEventListener('click', () => dlg.close());
    dlg.replaceChildren(el('div', { class: 'naglowek-panelu' }, el('h2', { tekst: t('komiks.panelUjec') }), zamknij),
      el('p', { class: 'ciche', tekst: t('komiks.panelUjecOpis') }), lista);
  };
  odswiez();
  dlg._odswiez = odswiez;
  if (dlg.open) return;
  dlg.classList.toggle('obok-strony', naKomputerze());
  if (naKomputerze()) dlg.show(); else dlg.showModal();
}
// Po upuszczeniu ujęcia na płótno – panel odświeża „na stronie N”.
export const odswiezPanelUjec = () => { const d = $('#dlg-ujecia-panel'); if (d?.open) d._odswiez?.(); };
