// Galeria ujęć w studiu komiksu (#451, #454 – sekcja „Strony”): tryb komiksu (książka, slajdy, książka + slajdy,
// swobodny), wersja (druk w formatach albo slajdy), ujęcia na stronach z miejscami (1/3, 1/6…), gotowe układy przy
// stronie, [Złóż strony], [Inny układ], przeciąganie ujęć (#452), obraz dla slajdów (książka + slajdy). Tryb swobodny –
// lista ujęć z [Wstaw na stronę] (układanie ręczne). Obrazy rysuje AI; strony zmieniają się w danych projektu.

import { listaUjec, pozycjeUjec, szacujUjecia, rysujUjecia, opisPostepuUjec, podsumowanieUjec, wgrajUjecie, zlozStrony, ukladyStrony, stronyKomiksu, wersjaKomiksu, przelaczWersje, FORMATY_DRUKU_KOMIKSU, formatDrukuKomiksu, ustawPoczatekStrony, przeniesUjecie, przesunUjecie, trybKomiksu, ustawTrybKomiksu, gotoweUkladyStrony, ustawUkladStrony, wstawUjecieNaStrone, stronaReczna } from './komiks-narzedzia.js';
import { NAJWIECEJ_NA_SLAJDZIE } from '../kadry.js';
import { rodzajKsztaltu, TRYBY_KOMIKSU, pakujUjecia, kadryZCzesci } from '../komiks-ujecia.js';
import { wymiaryFormatu } from '../projekt.js';
import { etykietaFormatu } from './formaty-opcje.js';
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
      postep: (info) => { if (info.ref !== teraz?.ref) start = Date.now(); teraz = info; pasek.krok(info.nr - 1, info.ile); pokaz(); },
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
export function galeriaUjec(kontener, { poZmianie = () => {}, zamknijStudio = null } = {}) {
  let jakosc = JAKOSC_KOMIKSU;
  let trwa = false;
  let bezKlucza = false; // bez klucza Gemini przyciski AI wyszarzone (uwaga F3)
  const stanTekst = el('p', { class: 'stan-ujec', 'aria-live': 'polite' });
  const blad = el('p', { class: 'blad-ai', role: 'alert', hidden: '' });
  const pokazBlad = (e) => { blad.textContent = e?.message || String(e); blad.hidden = false; };

  async function rysuj(wybrane, slajd = null) {
    if (trwa || !wybrane.length) return;
    blad.hidden = true;
    try {
      trwa = true;
      await rysujZPotwierdzeniem(wybrane, { jakosc, slajd, postep: (tekst) => { stanTekst.textContent = tekst; odswiezPrzyciski(); }, poKazdym: () => { odswiez(); } });
    } catch (e) { pokazBlad(e); } finally { trwa = false; stanTekst.textContent = ''; odswiez(); poZmianie(); }
  }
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

  const lista = el('div', { class: 'galeria-ujec' });
  // Przeciąganie ujęć (#452): przeciągane ujęcie w dataTransfer; cel podświetlony, upuszczenie przenosi.
  lista.addEventListener('dragstart', (e) => {
    const f = e.target.closest?.('.ujecie[data-ref]');
    if (!f || trwa) return;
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
    const obraz = el('div', { class: `obraz-ujecia${adres ? '' : ' pusty'}` }, adres ? el('img', { src: adres, alt: t('komiks.ujecieNr', { nr: u.nr }) })
      : el('span', { class: 'ciche ksztalt-ujecia', style: `aspect-ratio: ${a} / ${b}`, tekst: t('komiks.ujecieBezObrazu') }));
    const plik = el('input', { type: 'file', accept: 'image/*', hidden: '', name: 'plik-ujecia' });
    plik.addEventListener('change', async () => {
      const f = plik.files?.[0];
      if (!f) return;
      if (!f.type.startsWith('image/')) { powiadom(t('edytorStart.toNieJestPlik'), true); return; }
      await wgrajUjecie(f, u.strona, u.kadr); odswiez(); poZmianie();
    });
    const swobodny = tryb === 'swobodny';
    // przypisanie do stron: od tego ujęcia nowa strona albo dołączenie do poprzedniej (w slajdach – gdy jest miejsce)
    const poprzednia = ujecia.filter((x) => x.naStronie === u.naStronie - 1).length;
    const podzial = swobodny || u.nr === 1 ? null : !u.poczatek
      ? przycisk(t('komiks.ujecieNowaStrona'), 'strony', () => przenies(() => ustawPoczatekStrony(u.ref, true)), { 'data-ujecia-akcja': 'nowa-strona' })
      : (!slajdy || poprzednia < NAJWIECEJ_NA_SLAJDZIE ? przycisk(t('komiks.ujecieDoPoprzedniej'), 'strony', () => przenies(() => ustawPoczatekStrony(u.ref, false)), { 'data-ujecia-akcja': 'do-poprzedniej' }) : null);
    // kolejność bez myszy (#452): o jedno miejsce wcześniej / później, także na sąsiednią stronę
    const wczesniej = przyciskIkona('wstecz', t('komiks.ujecieWczesniej', { nr: u.nr }), () => przenies(() => przesunUjecie(u.ref, -1)), u.nr === 1);
    const pozniej = przyciskIkona('dalej', t('komiks.ujeciePozniej', { nr: u.nr }), () => przenies(() => przesunUjecie(u.ref, 1)), u.nr === ujecia.length);
    // książka + slajdy: obraz dla slajdów (gdy obraz z książki byłby na slajdzie mocno przycięty)
    const dlaSlajdow = tryb === 'ksiazka-slajdy' ? przycisk(u.obrazSlajdu ? t('komiks.ujecieSlajdJeszczeRaz') : t('komiks.ujecieDlaSlajdow'), 'iskry', () => rysuj([u], true), { 'data-ujecia-akcja': 'rysuj-slajd', 'data-ai': '' }) : null;
    const dymki = u.kwestii ? przycisk(t('komiks.dymkiUjecia'), 'dymek', async () => { const { oknoDymkowUjecia } = await import('./komiks-dymki-ujecia.js'); if (await oknoDymkowUjecia(u.strona, u.kadr)) { odswiez(); poZmianie(); } }, { 'data-ujecia-akcja': 'dymki' }) : null;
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
      el('div', { class: 'przyciski-ujecia' },
        przycisk(u.obrazGlowny ? t('komiks.ujecieJeszczeRaz') : t('komiks.ujecieNarysuj'), 'iskry', () => rysuj([u]), { 'data-ujecia-akcja': 'rysuj', 'data-ai': '' }),
        przycisk(t('komiks.ujecieWgraj'), 'obraz', () => plik.click(), { 'data-ujecia-akcja': 'wgraj' }), plik, dymki, dlaSlajdow, wstaw, podzial, wczesniej, pozniej));
    // upuszczone na ujęcie – staje przed nim
    upuszczanie(fig, (ref) => (ref !== u.ref ? przenies(() => przeniesUjecie(ref, { przed: u.ref })) : null));
    return fig;
  }

  function odswiezPrzyciski() {
    for (const b of kontener.querySelectorAll('[data-ujecia-akcja]')) if (trwa) b.disabled = true;
    for (const b of kontener.querySelectorAll('[data-ai]')) if (bezKlucza) { b.disabled = true; b.title = t('aiMenu.brakKluczaOpis'); }
  }
  function odswiez() {
    const tryb = trybKomiksu();
    const ujecia = listaUjec();
    const slajdy = wersjaKomiksu() !== 'druk';
    const swobodny = tryb === 'swobodny';
    wyborTrybu.value = tryb;
    opisTrybu.textContent = t(`komiks.trybOpis_${tryb.replace('-', '_')}`);
    opcjeWersji();
    poleWersji.hidden = swobodny;
    zlozWszystko.hidden = swobodny;
    const brak = ujecia.filter((u) => !u.obrazGlowny);
    rysujBrak.querySelector('span').textContent = brak.length ? t('komiks.ujeciaRysujBrakujace', { ile: brak.length }) : t('komiks.ujeciaWszystkie');
    rysujBrak.disabled = trwa || !brak.length;
    zlozWszystko.disabled = trwa || !ujecia.length;
    lista.replaceChildren();
    if (!ujecia.length) { lista.append(el('p', { class: 'ciche', tekst: t('komiks.brakScenariusza') })); return; }
    // tryb swobodny: jedna lista ujęć, wstawianie na bieżącą stronę
    if (swobodny) {
      const siatka = el('div', { class: 'siatka-ujec' }, ...ujecia.map((u) => kafelek(u, ujecia, { slajdy, tryb })));
      lista.append(el('section', { class: 'strona-ujec', 'data-swobodny': '' }, el('p', { class: 'ciche', tekst: t('komiks.trybSwobodnyLista') }), siatka));
      odswiezPrzyciski();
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
      inny.disabled = trwa || uklady.length < 2 || !zlozona;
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
    odswiezPrzyciski();
  }

  // Tryb komiksu (#454).
  const wyborTrybu = el('select', { name: 'tryb-komiksu', 'aria-label': t('komiks.tryb') }, ...TRYBY_KOMIKSU.map((x) => el('option', { value: x, tekst: t(`komiks.tryb_${x.replace('-', '_')}`) })));
  const opisTrybu = el('span', { class: 'ciche' });
  wyborTrybu.addEventListener('change', async () => {
    const cel = wyborTrybu.value;
    blad.hidden = true;
    try { await ustawTrybKomiksu(cel); } catch (e) { pokazBlad(e); }
    odswiez(); poZmianie();
  });
  // Wersja: druk w popularnych formatach (#453) albo slajdy – zależnie od trybu; „druk” – obecny format spoza listy.
  const wersja = el('select', { name: 'wersja-komiksu', 'aria-label': t('komiks.wersja') });
  const wartoscWersji = () => {
    const w = wersjaKomiksu();
    if (w !== 'druk') return w;
    const f = formatDrukuKomiksu();
    return FORMATY_DRUKU_KOMIKSU.includes(f) ? `druk:${f}` : 'druk';
  };
  const opcjeWersji = () => {
    const tryb = stan.projekt.komiks_kadry?.tryb; // bez wybranego trybu – obie grupy
    const obecna = wartoscWersji();
    const druk = el('optgroup', { label: t('komiks.wersjaDruk') });
    if (obecna === 'druk') druk.append(el('option', { value: 'druk', tekst: t('komiks.wersjaDrukObecny') }));
    for (const f of FORMATY_DRUKU_KOMIKSU) { const [sz, wy] = wymiaryFormatu(f); druk.append(el('option', { value: `druk:${f}`, tekst: `${etykietaFormatu(f)} (${sz} × ${wy} mm)` })); }
    if (wersjaKomiksu() !== 'druk' && !FORMATY_DRUKU_KOMIKSU.includes(formatDrukuKomiksu())) druk.prepend(el('option', { value: 'druk', tekst: t('komiks.wersjaDrukPoprzedni') }));
    const slajdy = el('optgroup', { label: t('komiks.wersjaSlajdy') }, el('option', { value: '16:9', tekst: t('komiks.formatSlajdu169') }), el('option', { value: '4:3', tekst: t('komiks.formatSlajdu43') }));
    wersja.replaceChildren(...(tryb === 'slajdy' ? [slajdy] : tryb === 'ksiazka' ? [druk] : [druk, slajdy]));
    wersja.value = obecna;
  };
  wersja.addEventListener('change', async () => {
    const cel = wersja.value;
    if (!await potwierdz(t('komiks.wersjaTytul'), t('komiks.wersjaPytanie'), t('komiks.wersjaTak'))) { wersja.value = wartoscWersji(); return; }
    blad.hidden = true;
    try { const w = await przelaczWersje(cel); if (w) powiadom(t('komiks.ujeciaZlozone', { stron: w.stron, obrazow: w.obrazow, kadrow: w.kadrow })); } catch (e) { pokazBlad(e); }
    odswiez(); poZmianie();
  });
  const poleWersji = el('label', { class: 'pole wersja-komiksu' }, el('span', { tekst: t('komiks.wersja') }), wersja, el('span', { class: 'ciche', tekst: t('komiks.wersjaOpis') }));
  const wyborJakosci = el('select', { name: 'jakosc-ujec', 'aria-label': t('aiObraz.jakosc') },
    el('option', { value: 'szkic', tekst: t('aiObraz.jakoscSzkic') }), el('option', { value: 'dokladny', tekst: t('aiObraz.jakoscDokladny') }));
  wyborJakosci.value = jakosc;
  wyborJakosci.addEventListener('change', () => { jakosc = wyborJakosci.value; });
  const rysujBrak = przycisk('', 'iskry', () => rysuj(listaUjec().filter((u) => !u.obrazGlowny)), { klasa: 'przycisk', 'data-ujecia-akcja': 'rysuj-brakujace', 'data-ai': '' });
  const zlozWszystko = przycisk(t('komiks.ujeciaZlozWszystkie'), 'strony', () => zloz(), { klasa: 'przycisk glowny', 'data-ujecia-akcja': 'zloz' });
  kontener.replaceChildren(
    el('p', { class: 'ciche' }, t('komiks.ujeciaOpis')),
    el('label', { class: 'pole tryb-komiksu' }, el('span', { tekst: t('komiks.tryb') }), wyborTrybu, opisTrybu),
    poleWersji,
    el('div', { class: 'akcje-ujec' }, rysujBrak, wyborJakosci, zlozWszystko),
    stanTekst, blad, lista);
  odswiez();
  import('./sejf-ai.js').then(({ maKluczGemini }) => maKluczGemini()).then((ma) => { bezKlucza = !ma; if (bezKlucza) odswiez(); });
}
