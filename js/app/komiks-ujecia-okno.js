// Galeria ujęć w studiu komiksu – sekcja „Strony” (#451, #454): ujęcia na stronach z miejscami (1/3, 1/6…), gotowe
// układy przy stronie, [Złóż strony], [Inny układ], przeciąganie ujęć (#452); tryb ręczny – [Wstaw na stronę].
// Tu tylko układanie (#471): rysowanie, wgrywanie, obraz dla slajdów i dymki są w karcie ujęcia w scenariuszu – klik
// w obraz ujęcia ją otwiera. Tryb i format – w Przeglądzie (#468).

import { listaUjec, pozycjeUjec, szacujUjecia, rysujUjecia, opisPostepuUjec, podsumowanieUjec, zlozStrony, ukladyStrony, stronyKomiksu, wersjaKomiksu, ustawPoczatekStrony, przeniesUjecie, przesunUjecie, trybKomiksu, gotoweUkladyStrony, ustawUkladStrony, wstawUjecieNaStrone, stronaReczna } from './komiks-narzedzia.js';
import { NAJWIECEJ_NA_SLAJDZIE } from '../kadry.js';
import { rodzajKsztaltu, pakujUjecia, kadryZCzesci } from '../komiks-ujecia.js';
import { JAKOSC_KOMIKSU } from '../komiks-ai.js';
import { opisKosztu } from '../ai-koszty.js';
import { adresZasobu } from '../zasoby.js';
import { ikona } from '../ikony.js';
import { potwierdz, powiadom } from '../ui.js';
import { postep as pasekPostepu } from '../postep.js';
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
// Nazwa miejsca na stronie (#454): „1/3 strony – pas”, w slajdach „Cały slajd” / „Pół slajdu”.
const KLUCZE_MIEJSC = { 1: 'cala', '1/2': 'pol', '1/2k': 'polK', '1/3': 'trzecia', '1/3k': 'trzeciaK', '2/3': 'dwieTrzecie', '2/3k': 'dwieTrzecieK', '1/4': 'cwierc', '1/4p': 'cwiercP', '1/6': 'szosta', '1/6k': 'szostaK' };
export const nazwaMiejsca = (m, tryb = trybKomiksu()) => (tryb === 'slajdy' ? t(`komiks.miejsceSlajdu_${KLUCZE_MIEJSC[m] || 'cala'}`) : t(`komiks.miejsce_${KLUCZE_MIEJSC[m] || 'trzecia'}`));

// Rysowanie ujęć z pytaniem o koszt (galeria i scenariusz). slajd – obraz dla slajdów. Zwraca wynik albo null.
// Postęp (#459): pasek „Ujęcie 2/3 (3 z 8): AI rysuje obraz… · 0:42” (czas tyka co sekundę), postep(tekst) – ten sam
// tekst dla okna, poKazdym – po każdym ujęciu (obraz widać od razu). Na końcu podsumowanie z nieudanymi ujęciami.
export async function rysujZPotwierdzeniem(wybrane, { jakosc = JAKOSC_KOMIKSU, slajd = null, postep = () => {}, poKazdym = () => {} } = {}) {
  const poz = pozycjeUjec(wybrane, { slajd });
  const zl = opisKosztu(szacujUjecia(poz, jakosc), biezacyJezyk());
  if (!await potwierdz(t('komiks.ujeciaRysujTytul'), t('komiks.ujeciaRysujPytanie', { ile: poz.length, zl }), t('komiks.ujeciaRysujTak'))) return null;
  const pasek = pasekPostepu(t('komiks.ujeciaRysujTytul'), { razem: poz.length, opoznienie: 0 });
  let teraz = null; let start = Date.now();
  const pokaz = () => { if (!teraz) return; const tekst = opisPostepuUjec(teraz, start); pasek.opis(tekst); postep(tekst); };
  const zegar = setInterval(pokaz, 1000);
  try {
    const w = await rysujUjecia(poz, {
      jakosc,
      postep: (info) => { if (info.ref !== teraz?.ref) start = Date.now(); teraz = info; pasek.krok(Math.max(0, info.nr - 1), info.ile); pokaz(); },
      poKazdym: (x) => { pasek.krok(x.gotowe + x.bledy.length + x.puste.length, poz.length); poKazdym(x); },
    });
    const bledy = w.bledy.length || w.pominiete.length;
    powiadom(`${podsumowanieUjec(w)}${w.gotowe ? ` ${t('komiks.ujeciaDalej')}` : ''}`, Boolean(bledy));
    // pusty pas na obrazie (#456) – ostrzeżenie, ujęcie ze znaczkiem
    if (w.pasy?.length) powiadom(t('komiks.ujeciaPustyPas', { lista: w.pasy.join(', ') }), true);
    return w;
  } finally { clearInterval(zegar); pasek.koniec(); }
}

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
// Miniatura gotowego układu (ciąg miejsc) na stronie o formacie strona.
function miniaturaGotowego(miejsca, strona) {
  const czesci = pakujUjecia(miejsca.map((m, i) => ({ ref: String(i), miejsce: m })))[0] || [];
  return miniaturaUkladu({ kadry: kadryZCzesci(czesci, { x: 0, y: 0, w: strona.w, h: strona.h }, 0).map((k) => k.punkty) }, strona);
}

// Galeria w kontenerze; poZmianie – odświeżenie menu studia; zamknijStudio – po wstawieniu ujęcia na stronę.
export function galeriaUjec(kontener, { poZmianie = () => {}, zamknijStudio = null, otworzKarte = null } = {}) {
  const blad = el('p', { class: 'blad-ai', role: 'alert', hidden: '' });
  const pokazBlad = (e) => { blad.textContent = e?.message || String(e); blad.hidden = false; };

  // Składanie: strony ułożone ręcznie (#455) zostają – pytanie, czy złożyć je mimo to. Jedna strona (strony = [nr]) –
  // zawsze od nowa (przycisk przy tej stronie).
  async function zloz(strony = null, warianty = {}) {
    blad.hidden = true;
    try {
      let w = await zlozStrony({ strony, warianty, sila: Boolean(strony?.length) });
      if (w.pominiete.length && await potwierdz(t('komiks.stronyReczneTytul'), t('komiks.stronyReczne', { strony: w.pominiete.join(', ') }), t('komiks.stronyReczneTak'))) {
        w = await zlozStrony({ strony: w.pominiete, warianty, sila: true });
      }
      powiadom(t('komiks.ujeciaZlozone', { stron: w.stron, obrazow: w.obrazow, kadrow: w.kadrow }));
    } catch (e) { pokazBlad(e); }
    odswiez(); poZmianie();
  }
  async function przenies(fn) {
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

  const lista = el('div', { class: 'galeria-ujec' });
  // Przeciąganie ujęć (#452): przeciągane ujęcie w dataTransfer; cel podświetlony, upuszczenie przenosi.
  lista.addEventListener('dragstart', (e) => {
    const f = e.target.closest?.('.ujecie[data-ref]');
    if (!f) return;
    e.dataTransfer.setData('text/x-ujecie', f.dataset.ref);
    e.dataTransfer.effectAllowed = 'move';
    f.classList.add('przeciagane');
  });
  lista.addEventListener('dragend', () => { for (const x of lista.querySelectorAll('.przeciagane, .cel-upuszczenia')) x.classList.remove('przeciagane', 'cel-upuszczenia'); });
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

  // Kafelek ujęcia: obraz, opis, miejsce, przyciski.
  function kafelek(u, ujecia, { slajdy, tryb }) {
    const adres = u.obraz ? adresZasobu(stan.projekt.zasoby[u.obraz]) : null;
    const [a, b] = u.ksztalt.split(':');
    // klik w obraz – karta ujęcia w scenariuszu (#471): tam rysowanie, wgrywanie i dymki, tu tylko układanie
    const obraz = el('button', { type: 'button', class: `obraz-ujecia${adres ? '' : ' pusty'}`, 'data-ujecia-akcja': 'otworz', title: t('komiks.ujecieOtworzKarte'), 'aria-label': t('komiks.ujecieOtworzKarteNr', { nr: u.nr }) },
      adres ? el('img', { src: adres, alt: '' })
        : el('span', { class: 'ciche ksztalt-ujecia', style: `aspect-ratio: ${a} / ${b}`, tekst: t('komiks.ujecieBezObrazu') }));
    obraz.addEventListener('click', () => otworzKarte?.(u.strona, u.kadr));
    const swobodny = tryb === 'swobodny';
    // przypisanie do stron: od tego ujęcia nowa strona albo dołączenie do poprzedniej (w slajdach – gdy jest miejsce)
    const poprzednia = ujecia.filter((x) => x.naStronie === u.naStronie - 1).length;
    const podzial = swobodny || u.nr === 1 ? null : !u.poczatek
      ? przycisk(t('komiks.ujecieNowaStrona'), 'strony', () => przenies(() => ustawPoczatekStrony(u.ref, true)), { 'data-ujecia-akcja': 'nowa-strona' })
      : (!slajdy || poprzednia < NAJWIECEJ_NA_SLAJDZIE ? przycisk(t('komiks.ujecieDoPoprzedniej'), 'strony', () => przenies(() => ustawPoczatekStrony(u.ref, false)), { 'data-ujecia-akcja': 'do-poprzedniej' }) : null);
    // kolejność bez myszy (#452): o jedno miejsce wcześniej / później, także na sąsiednią stronę
    const wczesniej = przyciskIkona('wstecz', t('komiks.ujecieWczesniej', { nr: u.nr }), () => przenies(() => przesunUjecie(u.ref, -1)), u.nr === 1);
    const pozniej = przyciskIkona('dalej', t('komiks.ujeciePozniej', { nr: u.nr }), () => przenies(() => przesunUjecie(u.ref, 1)), u.nr === ujecia.length);
    const wstaw = swobodny ? przycisk(t('komiks.ujecieWstawNaStrone'), 'strony', async () => { await przenies(() => wstawUjecieNaStrone(u.ref)); zamknijStudio?.(); }, { 'data-ujecia-akcja': 'wstaw' }) : null;
    const trybMiejsca = slajdy && tryb === 'ksiazka-slajdy' ? 'slajdy' : tryb;
    const opisMiejsca = `${u.miejsce ? nazwaMiejsca(u.miejsce, trybMiejsca) : nazwaKsztaltu(u.ksztalt)}${u.auto ? ` · ${t('komiks.ujecieAuto')}` : ''}`;
    const fig = el('figure', { class: 'ujecie', draggable: 'true', 'data-ref': u.ref, 'data-ujecie': String(u.nr), 'data-strona': String(u.strona), 'data-kadr': String(u.kadr), title: t('komiks.ujeciePrzeciagnij') }, obraz,
      el('figcaption', {}, el('b', { tekst: t('komiks.ujecieNr', { nr: u.nr }) }),
        el('span', { class: 'ciche', tekst: `${opisMiejsca} · ${t('komiks.ujecieZeScenariusza', { strona: u.strona, kadr: u.kadr })}` }),
        u.przyciete && slajdy ? el('span', { class: 'znacznik-uwagi', tekst: t('komiks.ujeciePrzycieteSlajd') }) : null,
        u.pustyPas ? el('span', { class: 'znacznik-uwagi', 'data-pusty-pas': '', tekst: t('komiks.ujeciePustyPas') }) : null,
        u.blad ? el('span', { class: 'znacznik-uwagi', 'data-blad-ujecia': '', title: u.blad, tekst: t('komiks.ujecieBlad') }) : null,
        u.opis ? el('span', { class: 'ciche opis-ujecia', tekst: u.opis }) : null),
      el('div', { class: 'przyciski-ujecia' }, wstaw, podzial, wczesniej, pozniej));
    // upuszczone na ujęcie – staje przed nim
    upuszczanie(fig, (ref) => (ref !== u.ref ? przenies(() => przeniesUjecie(ref, { przed: u.ref })) : null));
    return fig;
  }

  function odswiez() {
    const tryb = trybKomiksu();
    const ujecia = listaUjec();
    const slajdy = wersjaKomiksu() !== 'druk';
    const swobodny = tryb === 'swobodny';
    opisTrybu.textContent = `${t('komiks.tryb')}: ${t(`komiks.tryb_${tryb.replace('-', '_')}`)}`;
    zlozWszystko.hidden = swobodny;
    zlozWszystko.disabled = !ujecia.length;
    lista.replaceChildren();
    if (!ujecia.length) { lista.append(el('p', { class: 'ciche', tekst: t('komiks.brakScenariusza') })); return; }
    // tryb swobodny: jedna lista ujęć, wstawianie na bieżącą stronę
    if (swobodny) {
      const siatka = el('div', { class: 'siatka-ujec' }, ...ujecia.map((u) => kafelek(u, ujecia, { slajdy, tryb })));
      lista.append(el('section', { class: 'strona-ujec', 'data-swobodny': '' }, el('p', { class: 'ciche', tekst: t('komiks.trybSwobodnyLista') }), siatka));
      return;
    }
    const strony = [...new Set(ujecia.map((u) => u.naStronie))];
    for (const nr of strony) {
      const uklady = ukladyStrony(nr);
      const st = stronyKomiksu(stan.projekt)[nr - 1];
      const biezacy = Math.min(uklady.length - 1, st?.uklad_ujec ?? 0);
      const sekcja = stan.projekt.sekcje.find((x) => x.id === st?.sekcja) || stan.projekt.sekcje.find((x) => x.typ === 'komiks') || stan.projekt.sekcje[0];
      const format = { w: sekcja.wydruk.szerokosc_mm, h: sekcja.wydruk.wysokosc_mm };
      const zlozona = (st?.obiekty || []).some((o) => o.z_ujecia);
      const inny = przycisk(t('komiks.ujeciaInnyUklad', { nr: biezacy + 1, ile: uklady.length }), 'kadry', () => zloz([nr], { [nr]: (biezacy + 1) % uklady.length }), { 'data-ujecia-akcja': 'inny-uklad' });
      inny.disabled = uklady.length < 2 || !zlozona;
      // gotowe układy (#454): miniatury do kliknięcia – miejsca ujęć strony po kolei
      const trybMiejsc = slajdy && tryb === 'ksiazka-slajdy' ? 'slajdy' : tryb;
      const gotowe = el('div', { class: 'gotowe-uklady', role: 'group', 'aria-label': t('komiks.gotoweUklady') });
      for (const g of gotoweUkladyStrony(nr)) {
        const opis = g.map((m) => nazwaMiejsca(m, trybMiejsc)).join(' + ');
        const b = el('button', { type: 'button', class: 'gotowy-uklad', 'data-ujecia-akcja': 'gotowy-uklad', 'data-uklad': g.join(' '), title: opis, 'aria-label': opis }, miniaturaGotowego(g, format));
        b.addEventListener('click', () => przenies(() => ustawUkladStrony(nr, g)));
        gotowe.append(b);
      }
      const naglowek = el('header', { class: 'naglowek-strony-ujec' },
        el('h3', { tekst: t('scenariusz.strona', { nr }) }), miniaturaUkladu(uklady[biezacy], format),
        stronaReczna(st) ? el('span', { class: 'znacznik-uwagi', 'data-reczna': '', title: t('komiks.stronaRecznaOpis'), tekst: t('komiks.stronaReczna') }) : null,
        przycisk(t('komiks.ujeciaZlozStrone'), 'strony', () => zloz([nr]), { 'data-ujecia-akcja': 'zloz-strone' }), inny);
      const siatka = el('div', { class: 'siatka-ujec' }, ...ujecia.filter((x) => x.naStronie === nr).map((u) => kafelek(u, ujecia, { slajdy, tryb })));
      const sekcjaStrony = el('section', { class: 'strona-ujec', 'data-strona': String(nr) }, naglowek,
        gotowe.childElementCount ? el('div', { class: 'wiersz-gotowych' }, el('span', { class: 'ciche', tekst: t('komiks.gotoweUklady') }), gotowe) : null, siatka);
      // upuszczone na stronę (poza ujęciami) – na koniec tej strony
      upuszczanie(sekcjaStrony, (ref) => przenies(() => przeniesUjecie(ref, { naStrone: nr })));
      lista.append(sekcjaStrony);
    }
    // za ostatnią stroną – nowa strona
    const nowa = el('div', { class: 'nowa-strona-ujec', 'data-ujecia-cel': 'nowa-strona', tekst: t('komiks.ujecieUpuscNowaStrona') });
    upuszczanie(nowa, (ref) => przenies(() => przeniesUjecie(ref, { naStrone: strony.length + 1 })));
    lista.append(nowa);
  }

  // Tryb i format (#468) wybiera się w Przeglądzie studia – tu tylko nazwa trybu.
  const opisTrybu = el('p', { class: 'ciche tryb-galerii', 'data-tryb-galerii': '' });
  const zlozWszystko = przycisk(t('komiks.ujeciaZlozWszystkie'), 'strony', () => zloz(), { klasa: 'przycisk glowny', 'data-ujecia-akcja': 'zloz' });
  kontener.replaceChildren(
    el('p', { class: 'ciche' }, t('komiks.ujeciaOpis')),
    opisTrybu,
    el('div', { class: 'akcje-ujec' }, zlozWszystko),
    blad, lista);
  odswiez();
}
