// Galeria ujęć w studiu komiksu (#451, sekcja „Kadry i obrazy”): najpierw ujęcia, potem strony. Ujęcia ze scenariusza
// pogrupowane stronami – obraz (z AI w kształcie ujęcia albo z urządzenia), [Narysuj] / [Jeszcze raz], [Wgraj…].
// [Narysuj brakujące ujęcia] (AI), [Złóż strony] – układ dobrany do kształtów obrazów, przy stronie [Inny układ]
// (te same obrazy w innym układzie), na końcu dymki z kwestii. Obrazy rysuje AI w tle studia; strony zmieniają
// się w danych projektu.

import { listaUjec, pozycjeUjec, szacujUjecia, rysujUjecia, wgrajUjecie, zlozStrony, ukladyStrony, stronyKomiksu, wersjaKomiksu, przelaczWersje, FORMATY_DRUKU_KOMIKSU, formatDrukuKomiksu, ustawPoczatekStrony, przeniesUjecie, przesunUjecie } from './komiks-narzedzia.js';
import { wygladKadrow, NAJWIECEJ_NA_SLAJDZIE } from '../kadry.js';
import { rodzajKsztaltu } from '../komiks-ujecia.js';
import { wymiaryFormatu } from '../projekt.js';
import { etykietaFormatu } from './formaty-opcje.js';
import { JAKOSC_KOMIKSU } from '../komiks-ai.js';
import { opisKosztu } from '../ai-koszty.js';
import { adresZasobu } from '../zasoby.js';
import { ikona } from '../ikony.js';
import { potwierdz, powiadom } from '../ui.js';
import { stan } from './kontekst.js';
import { t, biezacyJezyk } from '../jezyk.js';

const el = (tag, wl = {}, ...dzieci) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(wl)) { if (k === 'tekst') e.textContent = v; else e.setAttribute(k, v); }
  e.append(...dzieci.filter((d) => d != null && d !== false));
  return e;
};
const przycisk = (tekst, ikonaN, fn, { klasa = 'przycisk maly', ...atr } = {}) => {
  const b = el('button', { type: 'button', class: klasa, ...atr });
  b.innerHTML = `${ikona(ikonaN, { rozmiar: 16 })}<span></span>`;
  b.querySelector('span').textContent = tekst;
  b.addEventListener('click', fn);
  return b;
};
export const nazwaKsztaltu = (k) => `${t(`aiObraz.ksztalt_${rodzajKsztaltu(k)}`)} (${k})`;

// Miniatura układu strony (SVG): prostokąty kadrów w proporcjach strony.
function miniaturaUkladu(u, strona) {
  if (!u) return null;
  const s = 60 / Math.max(strona.w, strona.h);
  const w = strona.w * s; const h = strona.h * s;
  const prost = u.kadry.map((q) => `<rect x="${(q[0].x * s).toFixed(1)}" y="${(q[0].y * s).toFixed(1)}" width="${((q[1].x - q[0].x) * s).toFixed(1)}" height="${((q[2].y - q[1].y) * s).toFixed(1)}" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width=".8"/>`).join('');
  const sp = el('span', { class: 'miniatura-ukladu', 'aria-hidden': 'true' });
  sp.innerHTML = `<svg viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"><rect x=".5" y=".5" width="${(w - 1).toFixed(1)}" height="${(h - 1).toFixed(1)}" fill="none" stroke="currentColor" stroke-opacity=".4"/>${prost}</svg>`;
  return sp;
}

// Galeria w kontenerze; poZmianie – odświeżenie menu studia.
export function galeriaUjec(kontener, { poZmianie = () => {} } = {}) {
  let jakosc = JAKOSC_KOMIKSU;
  let trwa = false;
  let bezKlucza = false; // bez klucza Gemini przyciski AI wyszarzone (uwaga F3)
  const stanTekst = el('p', { class: 'stan-ujec', 'aria-live': 'polite' });
  const blad = el('p', { class: 'blad-ai', role: 'alert', hidden: '' });
  const pokazBlad = (e) => { blad.textContent = e?.message || String(e); blad.hidden = false; };

  async function rysuj(wybrane) {
    if (trwa || !wybrane.length) return;
    blad.hidden = true;
    try {
      const poz = pozycjeUjec(wybrane);
      const zl = opisKosztu(szacujUjecia(poz, jakosc), biezacyJezyk());
      if (!await potwierdz(t('komiks.ujeciaRysujTytul'), t('komiks.ujeciaRysujPytanie', { ile: poz.length, zl }), t('komiks.ujeciaRysujTak'))) return;
      trwa = true; odswiez();
      const w = await rysujUjecia(poz, { jakosc, postep: (i) => { stanTekst.textContent = t('komiks.ujeciaRysuje', { i, ile: poz.length }); } });
      powiadom(t('komiks.ujeciaGotowe', { ile: w.gotowe, zl: opisKosztu(w.zl, biezacyJezyk()) }));
    } catch (e) { pokazBlad(e); } finally { trwa = false; stanTekst.textContent = ''; odswiez(); poZmianie(); }
  }
  async function zloz(strony = null, warianty = {}) {
    blad.hidden = true;
    try {
      const w = await zlozStrony({ strony, warianty });
      powiadom(t('komiks.ujeciaZlozone', { stron: w.stron, obrazow: w.obrazow, kadrow: w.kadrow }));
    } catch (e) { pokazBlad(e); }
    odswiez(); poZmianie();
  }

  // Przeciąganie ujęć (#452): przeciągane ujęcie w dataTransfer; cel podświetlony, upuszczenie przenosi.
  function upuszczanie(elem, fn) {
    const jestUjecie = (e) => [...(e.dataTransfer?.types || [])].includes('text/x-ujecie');
    elem.addEventListener('dragover', (e) => { if (!jestUjecie(e)) return; e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'move'; for (const x of lista.querySelectorAll('.cel-upuszczenia')) x.classList.remove('cel-upuszczenia'); elem.classList.add('cel-upuszczenia'); });
    elem.addEventListener('dragleave', (e) => { if (!elem.contains(e.relatedTarget)) elem.classList.remove('cel-upuszczenia'); });
    elem.addEventListener('drop', (e) => {
      if (!jestUjecie(e)) return;
      e.preventDefault(); e.stopPropagation();
      elem.classList.remove('cel-upuszczenia');
      fn(e.dataTransfer.getData('text/x-ujecie'));
    });
  }
  async function przenies(fn) {
    if (trwa) return;
    blad.hidden = true;
    try { await fn(); } catch (e) { pokazBlad(e); }
    odswiez(); poZmianie();
  }
  const przyciskIkona = (ikonaN, etykieta, fn, wylaczony) => {
    const b = el('button', { type: 'button', class: 'przycisk-ikona maly', 'aria-label': etykieta, title: etykieta, 'data-ujecia-akcja': 'przesun' });
    b.innerHTML = ikona(ikonaN, { rozmiar: 16 });
    b.addEventListener('click', fn);
    if (wylaczony) b.disabled = true;
    return b;
  };
  async function przypisz(ref, czy) {
    blad.hidden = true;
    try { await ustawPoczatekStrony(ref, czy); } catch (e) { pokazBlad(e); }
    odswiez(); poZmianie();
  }
  const lista = el('div', { class: 'galeria-ujec' });
  lista.addEventListener('dragstart', (e) => {
    const f = e.target.closest?.('.ujecie[data-ref]');
    if (!f || trwa) return;
    e.dataTransfer.setData('text/x-ujecie', f.dataset.ref);
    e.dataTransfer.effectAllowed = 'move';
    f.classList.add('przeciagane');
  });
  lista.addEventListener('dragend', () => { for (const x of lista.querySelectorAll('.przeciagane, .cel-upuszczenia')) x.classList.remove('przeciagane', 'cel-upuszczenia'); });
  function odswiez() {
    const ujecia = listaUjec();
    const strony = [...new Set(ujecia.map((u) => u.naStronie))];
    const slajdy = wygladKadrow(stan.projekt) === 'slajdy';
    const brak = ujecia.filter((u) => !u.obraz);
    opcjeWersji();
    for (const b of kontener.querySelectorAll('[data-ujecia-akcja]')) b.disabled = trwa;
    rysujBrak.querySelector('span').textContent = brak.length ? t('komiks.ujeciaRysujBrakujace', { ile: brak.length }) : t('komiks.ujeciaWszystkie');
    rysujBrak.disabled = trwa || !brak.length;
    zlozWszystko.disabled = trwa || !ujecia.length;
    lista.replaceChildren();
    if (!ujecia.length) { lista.append(el('p', { class: 'ciche', tekst: t('komiks.brakScenariusza') })); return; }
    for (const nr of strony) {
      const uklady = ukladyStrony(nr);
      const st = stronyKomiksu(stan.projekt)[nr - 1];
      const biezacy = Math.min(uklady.length - 1, st?.uklad_ujec ?? 0);
      const sekcja = stan.projekt.sekcje.find((x) => x.id === st?.sekcja) || stan.projekt.sekcje.find((x) => x.typ === 'komiks') || stan.projekt.sekcje[0];
      const format = { w: sekcja.wydruk.szerokosc_mm, h: sekcja.wydruk.wysokosc_mm };
      const zlozona = (st?.obiekty || []).some((o) => o.kadr_nr != null);
      const inny = przycisk(t('komiks.ujeciaInnyUklad', { nr: biezacy + 1, ile: uklady.length }), 'kadry', () => zloz([nr], { [nr]: (biezacy + 1) % uklady.length }), { 'data-ujecia-akcja': 'inny-uklad' });
      inny.disabled = trwa || uklady.length < 2 || !zlozona;
      const naglowek = el('header', { class: 'naglowek-strony-ujec' },
        el('h3', { tekst: t('scenariusz.strona', { nr }) }), miniaturaUkladu(uklady[biezacy], format),
        przycisk(t('komiks.ujeciaZlozStrone'), 'strony', () => zloz([nr]), { 'data-ujecia-akcja': 'zloz-strone' }), inny);
      const siatka = el('div', { class: 'siatka-ujec' });
      for (const u of ujecia.filter((x) => x.naStronie === nr)) {
        const adres = u.obraz ? adresZasobu(stan.projekt.zasoby[u.obraz]) : null;
        const [a, b] = u.ksztalt.split(':');
        // bez obrazu – ramka w kształcie ujęcia
        const obraz = el('div', { class: `obraz-ujecia${adres ? '' : ' pusty'}` }, adres ? el('img', { src: adres, alt: t('komiks.ujecieNr', { nr: u.nr }) })
          : el('span', { class: 'ciche ksztalt-ujecia', style: `aspect-ratio: ${a} / ${b}`, tekst: t('komiks.ujecieBezObrazu') }));
        const plik = el('input', { type: 'file', accept: 'image/*', hidden: '', name: 'plik-ujecia' });
        plik.addEventListener('change', async () => {
          const f = plik.files?.[0];
          if (!f) return;
          if (!f.type.startsWith('image/')) { powiadom(t('edytorStart.toNieJestPlik'), true); return; }
          await wgrajUjecie(f, u.strona, u.kadr); odswiez(); poZmianie();
        });
        // przypisanie do stron: od tego ujęcia nowa strona albo dołączenie do poprzedniej (w slajdach – gdy jest miejsce)
        const poprzednia = ujecia.filter((x) => x.naStronie === nr - 1).length;
        const podzial = u.nr === 1 ? null : !u.poczatek
          ? przycisk(t('komiks.ujecieNowaStrona'), 'strony', () => przypisz(u.ref, true), { 'data-ujecia-akcja': 'nowa-strona' })
          : (!slajdy || poprzednia < NAJWIECEJ_NA_SLAJDZIE ? przycisk(t('komiks.ujecieDoPoprzedniej'), 'strony', () => przypisz(u.ref, false), { 'data-ujecia-akcja': 'do-poprzedniej' }) : null);
        // kolejność bez myszy (#452): o jedno miejsce wcześniej / później, także na sąsiednią stronę
        const wczesniej = przyciskIkona('wstecz', t('komiks.ujecieWczesniej', { nr: u.nr }), () => przenies(() => przesunUjecie(u.ref, -1)), u.nr === 1);
        const pozniej = przyciskIkona('dalej', t('komiks.ujeciePozniej', { nr: u.nr }), () => przenies(() => przesunUjecie(u.ref, 1)), u.nr === ujecia.length);
        const fig = el('figure', { class: 'ujecie', draggable: 'true', 'data-ref': u.ref, 'data-ujecie': String(u.nr), 'data-strona': String(u.strona), 'data-kadr': String(u.kadr), title: t('komiks.ujeciePrzeciagnij') }, obraz,
          el('figcaption', {}, el('b', { tekst: t('komiks.ujecieNr', { nr: u.nr }) }), el('span', { class: 'ciche', tekst: `${nazwaKsztaltu(u.ksztalt)}${u.auto ? ` · ${t('komiks.ujecieAuto')}` : ''} · ${t('komiks.ujecieZeScenariusza', { strona: u.strona, kadr: u.kadr })}` }),
            u.opis ? el('span', { class: 'ciche opis-ujecia', tekst: u.opis }) : null),
          el('div', { class: 'przyciski-ujecia' },
            przycisk(u.obraz ? t('komiks.ujecieJeszczeRaz') : t('komiks.ujecieNarysuj'), 'iskry', () => rysuj([u]), { 'data-ujecia-akcja': 'rysuj', 'data-ai': '' }),
            przycisk(t('komiks.ujecieWgraj'), 'obraz', () => plik.click(), { 'data-ujecia-akcja': 'wgraj' }), plik, podzial, wczesniej, pozniej));
        // upuszczone na ujęcie – staje przed nim
        upuszczanie(fig, (ref) => (ref !== u.ref ? przenies(() => przeniesUjecie(ref, { przed: u.ref })) : null));
        siatka.append(fig);
      }
      const sekcjaStrony = el('section', { class: 'strona-ujec', 'data-strona': String(nr) }, naglowek, siatka);
      // upuszczone na stronę (poza ujęciami) – na koniec tej strony
      upuszczanie(sekcjaStrony, (ref) => przenies(() => przeniesUjecie(ref, { naStrone: nr })));
      lista.append(sekcjaStrony);
    }
    // za ostatnią stroną – nowa strona
    const nowa = el('div', { class: 'nowa-strona-ujec', 'data-ujecia-cel': 'nowa-strona', tekst: t('komiks.ujecieUpuscNowaStrona') });
    upuszczanie(nowa, (ref) => przenies(() => przeniesUjecie(ref, { naStrone: strony.length + 1 })));
    lista.append(nowa);
    for (const b of kontener.querySelectorAll('[data-ujecia-akcja]')) if (trwa) b.disabled = true;
    for (const b of kontener.querySelectorAll('[data-ai]')) if (bezKlucza) { b.disabled = true; b.title = t('aiMenu.brakKluczaOpis'); }
  }

  const wyborJakosci = el('select', { name: 'jakosc-ujec', 'aria-label': t('aiObraz.jakosc') },
    el('option', { value: 'szkic', tekst: t('aiObraz.jakoscSzkic') }), el('option', { value: 'dokladny', tekst: t('aiObraz.jakoscDokladny') }));
  wyborJakosci.value = jakosc;
  wyborJakosci.addEventListener('change', () => { jakosc = wyborJakosci.value; });
  const rysujBrak = przycisk('', 'iskry', () => rysuj(listaUjec().filter((u) => !u.obraz)), { klasa: 'przycisk', 'data-ujecia-akcja': 'rysuj-brakujace', 'data-ai': '' });
  // Wersja komiksu (#451): druk albo slajdy – te same obrazy, strony i dymki składane od nowa.
  // druk w popularnych formatach (#453) albo slajdy; „druk” – obecny format, gdy nie ma go na liście
  const wersja = el('select', { name: 'wersja-komiksu', 'aria-label': t('komiks.wersja') });
  const wartoscWersji = () => {
    const w = wersjaKomiksu();
    if (w !== 'druk') return w;
    const f = formatDrukuKomiksu();
    return FORMATY_DRUKU_KOMIKSU.includes(f) ? `druk:${f}` : 'druk';
  };
  const opcjeWersji = () => {
    const obecna = wartoscWersji();
    const druk = el('optgroup', { label: t('komiks.wersjaDruk') });
    if (obecna === 'druk') druk.append(el('option', { value: 'druk', tekst: t('komiks.wersjaDrukObecny') }));
    for (const f of FORMATY_DRUKU_KOMIKSU) { const [sz, wy] = wymiaryFormatu(f); druk.append(el('option', { value: `druk:${f}`, tekst: `${etykietaFormatu(f)} (${sz} × ${wy} mm)` })); }
    if (wersjaKomiksu() !== 'druk' && !FORMATY_DRUKU_KOMIKSU.includes(formatDrukuKomiksu())) druk.prepend(el('option', { value: 'druk', tekst: t('komiks.wersjaDrukPoprzedni') }));
    const slajdy = el('optgroup', { label: t('komiks.wersjaSlajdy') }, el('option', { value: '16:9', tekst: t('komiks.formatSlajdu169') }), el('option', { value: '4:3', tekst: t('komiks.formatSlajdu43') }));
    wersja.replaceChildren(druk, slajdy);
    wersja.value = obecna;
  };
  wersja.addEventListener('change', async () => {
    const cel = wersja.value;
    if (!await potwierdz(t('komiks.wersjaTytul'), t('komiks.wersjaPytanie'), t('komiks.wersjaTak'))) { wersja.value = wartoscWersji(); return; }
    blad.hidden = true;
    try { const w = await przelaczWersje(cel); if (w) powiadom(t('komiks.ujeciaZlozone', { stron: w.stron, obrazow: w.obrazow, kadrow: w.kadrow })); } catch (e) { pokazBlad(e); }
    odswiez(); poZmianie();
  });
  const zlozWszystko = przycisk(t('komiks.ujeciaZlozWszystkie'), 'strony', () => zloz(), { klasa: 'przycisk glowny', 'data-ujecia-akcja': 'zloz' });
  kontener.replaceChildren(
    el('p', { class: 'ciche' }, t('komiks.ujeciaOpis')),
    el('label', { class: 'pole wersja-komiksu' }, el('span', { tekst: t('komiks.wersja') }), wersja, el('span', { class: 'ciche', tekst: t('komiks.wersjaOpis') })),
    el('div', { class: 'akcje-ujec' }, rysujBrak, wyborJakosci, zlozWszystko),
    stanTekst, blad, lista);
  odswiez();
  import('./sejf-ai.js').then(({ maKluczGemini }) => maKluczGemini()).then((ma) => { bezKlucza = !ma; if (bezKlucza) odswiez(); });
}
