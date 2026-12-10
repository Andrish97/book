// Scenariusz w studiu komiksu (#378, uwagi D6 i D10; nowy wygląd i zapis na bieżąco – #450): z lewej spis stron,
// obok strony z kadrami jako karty – ujęcie i miejsce, co widać, postacie w kadrze (kafelki z buzią z karty; obecna
// postać ma emocję, strój i to, co robi), rekwizyty, kwestie jak w rozmowie (buzia mówiącego, rodzaj dymka, tekst)
// i podgląd narysowanego kadru. Każda zmiana zapisuje się sama (po chwili) do tej samej tabeli
// (js/komiks-scenariusz.js) – dymki, rysowanie kadrów, AI i okno Dane widzą to samo.

import { scenariuszZTabeli, scenariuszDoTabeli, nazwyUjec, nazwyEmocji } from '../komiks-scenariusz.js';
import { karty, strojePostaci } from '../postacie.js';
import { wygladKadrow, NAJWIECEJ_NA_SLAJDZIE } from '../kadry.js';
import { poNazwie } from '../obrazy-projektu.js';
import { adresZasobu } from '../zasoby.js';
import { ikona } from '../ikony.js';
import { stan } from './kontekst.js';
import { zapiszBiezacyCel, zaladujCel, zaplanujZapis } from './zapis.js';
import { t, biezacyJezyk } from '../jezyk.js';
import * as K from './komiks-narzedzia.js';
import { KSZTALTY, MIEJSCA_KSIAZKI, MIEJSCA_SLAJDU, MIEJSCA_KSIAZKA_SLAJDY, wymiarUjecia } from '../komiks-ujecia.js';
import { nazwaKsztaltu, nazwaMiejsca, rysujZPotwierdzeniem } from './komiks-ujecia-okno.js';
import { powiadom } from '../ui.js';
import { JAKOSC_KOMIKSU } from '../komiks-ai.js';

const RODZAJE = ['mowa', 'mysl', 'krzyk', 'szept', 'narracja'];
const ZAPIS_PO_MS = 600;
const el = (tag, wl = {}, ...dzieci) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(wl)) { if (k === 'tekst') e.textContent = v; else if (k === 'value') e.value = v; else e.setAttribute(k, v); }
  e.append(...dzieci.filter((d) => d != null && d !== false));
  return e;
};
const wybor = (nazwa, opcje, wartosc, etykieta) => {
  const s = el('select', { name: nazwa, 'aria-label': etykieta });
  for (const [v, tekst] of opcje) s.append(el('option', { value: v, tekst }));
  if (wartosc && !opcje.some(([v]) => v === wartosc)) s.append(el('option', { value: wartosc, tekst: wartosc })); // wartość spoza listy zostaje
  s.value = wartosc || '';
  return s;
};
const przycisk = (tekst, ikonaN, fn, klasa = 'przycisk maly') => {
  const b = el('button', { type: 'button', class: klasa });
  b.innerHTML = `${ikona(ikonaN, { rozmiar: 16 })}<span></span>`;
  b.querySelector('span').textContent = tekst;
  b.addEventListener('click', fn);
  return b;
};
const nowyKadr = (nr) => ({ nr, ksztalt: '', ujecie: '', miejsce: '', wKadrze: [], gra: [], rekwizyty: [], opis: '', kwestie: [] });
const male = (x) => String(x || '').toLowerCase();

// Buzia postaci z karty: twarz, a bez niej cała postać; bez obrazu – pierwsza litera.
function buzia(karta, imie) {
  const nazwa = karta?.twarz || karta?.obraz;
  const id = nazwa ? poNazwie(stan.projekt, nazwa) : null;
  const adres = id ? adresZasobu(stan.projekt.zasoby[id]) : null;
  const b = adres ? el('img', { class: 'buzia', src: adres, alt: '' }) : el('span', { class: 'buzia', 'aria-hidden': 'true', tekst: (imie || '…').slice(0, 1).toUpperCase() });
  if (karta?.kolor) b.style.setProperty('--kolor-postaci', karta.kolor);
  return b;
}

// Edytor scenariusza w kontenerze (studio komiksu). Zwraca { zapisz } – zapis od razu (zamknięcie, zmiana sekcji).
export async function edytorScenariusza(kontener, { poZmianie = () => {}, doKadru = null } = {}) {
  zapiszBiezacyCel();
  const tb = K.scenariuszProjektu() || await K.otworzScenariusz({ bezOkna: true });
  let strony = scenariuszZTabeli(tb);
  if (!strony.length) strony = [{ nr: 1, kadry: [nowyKadr(1)] }];
  // „W kadrze” decyduje, kogo widać (#457). Scenariusz, który tej kolumny nie używał (mówiący był w kadrze sam),
  // dostaje mówiących wpisanych do „w kadrze” – wygląda tak samo, a mówiącego można już odznaczyć (głos spoza kadru).
  const dopiszMowiacych = (k) => { for (const q of k.kwestie) if (q.postac && !k.wKadrze.some((x) => male(x) === male(q.postac))) k.wKadrze.push(q.postac); };
  if (!strony.some((s) => s.kadry.some((k) => k.wKadrze.length))) for (const s of strony) for (const k of s.kadry) dopiszMowiacych(k);
  const kartyPostaci = karty(stan.projekt, 'postacie');
  const postacie = kartyPostaci.map((k) => k.imie);
  const kartaPostaci = (imie) => kartyPostaci.find((k) => male(k.imie) === male(imie));
  const miejsca = karty(stan.projekt, 'miejsca').map((k) => k.nazwa);
  const rekwizyty = karty(stan.projekt, 'rekwizyty').map((k) => k.nazwa);
  const ujecia = nazwyUjec(biezacyJezyk());
  const emocje = nazwyEmocji(biezacyJezyk());
  // Stroje postaci (#443): tylko postacie, które mają karty strojów.
  const stroje = new Map(postacie.map((imie) => [imie, strojePostaci(stan.projekt, imie).map((x) => x.nazwa)]).filter(([, l]) => l.length));
  // tryb komiksu (#454): miejsca na stronie (książka, slajdy, książka + slajdy) albo kształt i wymiar (swobodny)
  const wyglad = wygladKadrow(stan.projekt);
  const tryb = K.trybKomiksu();
  const miejscaListy = tryb === 'slajdy' ? MIEJSCA_SLAJDU : tryb === 'ksiazka-slajdy' ? MIEJSCA_KSIAZKA_SLAJDY : MIEJSCA_KSIAZKI; // #467
  const naSlajdzie = wyglad === 'slajdy' && tryb === 'ksiazka-slajdy';

  // Zapis na bieżąco: po chwili od ostatniej zmiany do tabeli; emocje i działania tylko postaci, które są w kadrze.
  let timer = null;
  let zmieniono = false;
  const doTabeli = () => {
    clearTimeout(timer); timer = null;
    if (!zmieniono) return false;
    zmieniono = false;
    const jest = (k, imie) => k.wKadrze.some((x) => male(x) === male(imie));
    scenariuszDoTabeli(tb, strony.map((s) => ({ ...s, kadry: s.kadry.map((k) => ({ ...k, gra: (k.gra || []).filter((g) => jest(k, g.imie)) })) })));
    zaplanujZapis();
    stanZapisu.textContent = t('scenariusz.zapisanoAuto');
    poZmianie();
    return true;
  };
  const zmiana = () => { zmieniono = true; stanZapisu.textContent = t('scenariusz.zapisywanie'); clearTimeout(timer); timer = setTimeout(doTabeli, ZAPIS_PO_MS); };
  const zapisz = async () => { if (doTabeli()) await zaladujCel(); };
  const zapiszOdRazu = () => { zmieniono = true; doTabeli(); };

  const spis = el('nav', { class: 'spis-stron', 'aria-label': t('scenariusz.spisStron') });
  const lista = el('div', { class: 'strony-scenariusza' });
  const stanZapisu = el('span', { class: 'ciche stan-zapisu-scenariusza', 'aria-live': 'polite', tekst: t('scenariusz.zapisAuto') });

  const rysujSpis = () => {
    spis.replaceChildren(el('b', { class: 'tytul-spisu', tekst: t('scenariusz.spisStron') }));
    for (const s of strony) {
      const kwestii = s.kadry.reduce((a, k) => a + k.kwestie.filter((q) => q.tekst).length, 0);
      const b = el('button', { type: 'button', class: 'pozycja-spisu', 'data-do-strony': String(s.nr) },
        el('span', { class: 'nazwa', tekst: t('scenariusz.strona', { nr: s.nr }) }),
        el('span', { class: 'ciche', tekst: t('scenariusz.spisStan', { kadrow: s.kadry.length, kwestii }) }));
      b.addEventListener('click', () => {
        for (const x of spis.querySelectorAll('[aria-current]')) x.removeAttribute('aria-current');
        b.setAttribute('aria-current', 'true');
        lista.querySelector(`[data-strona="${s.nr}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
      spis.append(b);
    }
    spis.append(przycisk(t('scenariusz.dodajStrone'), 'plus', dodajStrone, 'przycisk maly dodaj-strone'));
  };
  const dodajStrone = () => {
    const nr = (strony.at(-1)?.nr || 0) + 1;
    strony.push({ nr, kadry: [nowyKadr(1)] });
    zmiana();
    rysuj();
    lista.querySelector(`[data-strona="${nr}"]`)?.scrollIntoView({ block: 'start' });
  };

  // Ujęcie kadru obok scenariusza (#454): obraz (albo ramka w kształcie ujęcia), miejsce na stronie z podpowiedzią
  // (tryb swobodny – kształt i wymiar), [Narysuj] / [Jeszcze raz] i [Wgraj…].
  let trwa = false;
  let jakosc = JAKOSC_KOMIKSU;
  const stanUjec = el('p', { class: 'stan-ujec', 'aria-live': 'polite' });
  const rysujUjecia = async (wybrane, slajd = null) => {
    if (trwa) return;
    zapiszOdRazu();
    trwa = true;
    odswiezAkcje();
    // po każdym ujęciu obraz od razu przy kadrze (#459) – chyba że ktoś właśnie pisze w scenariuszu
    const piszeTu = () => lista.contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    try {
      await rysujZPotwierdzeniem(wybrane, { jakosc, slajd, postep: (tekst) => { stanUjec.textContent = tekst; }, poKazdym: () => { if (!piszeTu()) rysuj(); } });
    } catch (e) { powiadom(e.message, true); } finally { trwa = false; stanUjec.textContent = ''; rysuj(); poZmianie(); }
  };
  // Akcje dla wszystkich ujęć (#471) – u góry scenariusza: brakujące obrazy (AI) i dymki z kwestii we wszystkich ujęciach.
  const brakujace = () => strony.flatMap((s) => s.kadry.filter((k) => !K.obrazUjecia(stan.projekt, s.nr, k.nr)).map((k) => ({ strona: s.nr, kadr: k.nr })));
  const rysujBrak = przycisk('', 'iskry', () => rysujUjecia(brakujace()), 'przycisk');
  rysujBrak.dataset.scenariuszAkcja = 'rysuj-brakujace';
  rysujBrak.dataset.ai = '';
  const wyborJakosci = el('select', { name: 'jakosc-ujec', 'aria-label': t('aiObraz.jakosc') },
    el('option', { value: 'szkic', tekst: t('aiObraz.jakoscSzkic') }), el('option', { value: 'dokladny', tekst: t('aiObraz.jakoscDokladny') }));
  wyborJakosci.value = jakosc;
  wyborJakosci.addEventListener('change', () => { jakosc = wyborJakosci.value; });
  const dymkiWszystkie = przycisk(t('komiks.dymkiWszystkie'), 'dymek', async () => {
    zapiszOdRazu();
    try { await K.ustawDymkiZWyborem(); } catch (e) { powiadom(e.message, true); }
    poZmianie();
  }, 'przycisk');
  dymkiWszystkie.dataset.scenariuszAkcja = 'dymki-wszystkie';
  let bezKlucza = false;
  const odswiezAkcje = () => {
    const ile = brakujace().length;
    rysujBrak.querySelector('span').textContent = ile ? t('komiks.ujeciaRysujBrakujace', { ile }) : t('komiks.ujeciaWszystkie');
    rysujBrak.disabled = trwa || !ile || bezKlucza;
    if (bezKlucza) rysujBrak.title = t('aiMenu.brakKluczaOpis');
    dymkiWszystkie.disabled = trwa || !strony.some((s) => s.kadry.some((k) => k.kwestie.some((q) => q.tekst)));
  };
  const akcje = el('div', { class: 'akcje-ujec akcje-scenariusza' }, rysujBrak, wyborJakosci, dymkiWszystkie);
  import('./sejf-ai.js').then(({ maKluczGemini }) => maKluczGemini()).then((ma) => { bezKlucza = !ma; odswiezAkcje(); }).catch(() => {});
  let ujeciaLista = [];
  // Kadrowanie ujęcia (#474): na obrazie ramki – co widać w druku i na slajdzie; przeciągnięcie (albo strzałki) przesuwa
  // je, puszczenie zapisuje ognisko obrazu – od razu na stronach obu wersji. Dwuklik – środek.
  const kadrowanie = (s, k, id, adres) => {
    const ramka = el('span', { class: 'kadrowanie', tabindex: '0', role: 'group', 'data-kadrowanie': `${s.nr}/${k.nr}`, title: t('komiks.kadrowanieOpis'), 'aria-label': t('komiks.kadrowanieOpis') },
      el('img', { src: adres, alt: t('scenariusz.podgladKadru', { nr: k.nr }), draggable: 'false' }));
    let og = null;
    const pokaz = (o) => {
      for (const x of ramka.querySelectorAll('.ramka-wersji')) x.remove();
      const w = K.widokUjecia(s.nr, k.nr, o);
      og = w.ognisko || null;
      for (const r of w.ramki) {
        ramka.append(el('span', { class: `ramka-wersji ${r.wersja}`, 'data-wersja': r.wersja, style: `left:${r.x * 100}%;top:${r.y * 100}%;width:${r.w * 100}%;height:${r.h * 100}%` },
          el('span', { class: 'etykieta-ramki', tekst: t(r.wersja === 'slajdy' ? 'komiks.kadrowanieSlajd' : 'komiks.kadrowanieDruk') })));
      }
      ramka.classList.toggle('bez-ramek', !w.ramki.length);
    };
    const zapisz = async (o) => { await K.ustawOgnisko(id, o); pokaz(o === null ? null : undefined); poZmianie(); };
    let start = null;
    ramka.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      start = { x: e.clientX, y: e.clientY, og: og || { x: 0.5, y: 0.5 }, ruch: false };
      ramka.setPointerCapture?.(e.pointerId);
    });
    ramka.addEventListener('pointermove', (e) => {
      if (!start) return;
      const r = ramka.getBoundingClientRect();
      const dx = (e.clientX - start.x) / r.width; const dy = (e.clientY - start.y) / r.height;
      if (Math.abs(dx) + Math.abs(dy) > 0.005) start.ruch = true;
      pokaz({ ...start.og, x: Math.min(1, Math.max(0, start.og.x + dx)), y: Math.min(1, Math.max(0, start.og.y + dy)) });
    });
    const koniec = () => { if (start?.ruch && og) zapisz(og); start = null; };
    ramka.addEventListener('pointerup', koniec);
    ramka.addEventListener('pointercancel', () => { start = null; pokaz(undefined); });
    ramka.addEventListener('dblclick', () => zapisz(null));
    let czas = 0;
    ramka.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return;
      e.preventDefault();
      const o = og || { x: 0.5, y: 0.5 };
      pokaz({ ...o, x: Math.min(1, Math.max(0, o.x + d[0] * 0.03)), y: Math.min(1, Math.max(0, o.y + d[1] * 0.03)) });
      clearTimeout(czas); czas = setTimeout(() => { if (og) zapisz(og); }, 500);
    });
    requestAnimationFrame(() => pokaz(undefined));
    return ramka;
  };
  const ujecieKadru = (s, k, info) => {
    const id = K.obrazUjecia(stan.projekt, s.nr, k.nr, wyglad === 'slajdy');
    const adres = id ? adresZasobu(stan.projekt.zasoby[id]) : null;
    const ksz = K.ksztaltUjecia(k);
    const [a, b] = ksz.split(':');
    const obraz = el('div', { class: 'obraz-ujecia-kadru' }, adres ? kadrowanie(s, k, id, adres)
      : el('span', { class: 'ciche ksztalt-ujecia', style: `aspect-ratio: ${a} / ${b}`, tekst: t('scenariusz.kadrNieNarysowany') }));
    const pola = el('div', { class: 'pola-ujecia' });
    if (tryb === 'swobodny') {
      const autoK = K.ksztaltUjecia({ ...k, ksztalt: '' });
      const ks = wybor('ksztalt', [['', t('scenariusz.ksztaltAuto', { ksztalt: nazwaKsztaltu(autoK) })], ...KSZTALTY.map((x) => [x, nazwaKsztaltu(x)])], k.ksztalt, t('scenariusz.ksztalt'));
      ks.addEventListener('change', () => { k.ksztalt = ks.value; zmiana(); rysuj(); });
      const wym = el('input', { type: 'text', name: 'wymiar', placeholder: t('scenariusz.wymiarPrzyklad'), 'aria-label': t('scenariusz.wymiar'), inputmode: 'decimal' });
      wym.value = k.wymiar || '';
      wym.addEventListener('change', () => { k.wymiar = wymiarUjecia(wym.value) ? wym.value.trim() : ''; wym.value = k.wymiar; zmiana(); rysuj(); });
      pola.append(ks, el('label', { class: 'pole wymiar-ujecia' }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.wymiar') }), wym));
    } else {
      const miejsce = info?.kadry.find((x) => x.nr === k.nr)?.miejsce;
      const trybNazw = naSlajdzie ? 'slajdy' : tryb;
      const autoM = K.miejsceKadru({ ...k, naStronie: '' }, stan.projekt, tryb === 'slajdy');
      const m = wybor('na-stronie', [['', t('scenariusz.miejsceAuto', { miejsce: nazwaMiejsca(autoM, tryb) })], ...miejscaListy.map((x) => [x, nazwaMiejsca(x, tryb)])], k.naStronie, t('scenariusz.miejsceNaStronie'));
      m.addEventListener('change', () => { k.naStronie = m.value; zmiana(); rysuj(); });
      pola.append(m, el('span', { class: 'ciche ksztalt-z-miejsca', tekst: `${naSlajdzie ? `${nazwaMiejsca(miejsce, trybNazw)} · ` : ''}${nazwaKsztaltu(ksz)}` }));
      // podpowiedź: miejsce, które dopełni stronę (albo zmieści się na niej)
      const pp = info?.podpowiedzi.get(k.nr);
      if (pp && pp.miejsce !== (K.miejsceKadru(k, stan.projekt, tryb === 'slajdy'))) {
        const b2 = el('button', { type: 'button', class: 'podpowiedz-miejsca', 'data-podpowiedz': pp.miejsce }, t(pp.dopelnia ? 'scenariusz.podpowiedzDopelni' : 'scenariusz.podpowiedzZmiesci', { miejsce: nazwaMiejsca(pp.miejsce, tryb) }));
        b2.addEventListener('click', () => { k.naStronie = pp.miejsce; zmiana(); rysuj(); });
        pola.append(b2);
      }
    }
    const plik = el('input', { type: 'file', accept: 'image/*', hidden: '', name: 'plik-ujecia' });
    plik.addEventListener('change', async () => {
      const f = plik.files?.[0];
      if (!f) return;
      if (!f.type.startsWith('image/')) { powiadom(t('edytorStart.toNieJestPlik'), true); return; }
      zapiszOdRazu();
      await K.wgrajUjecie(f, s.nr, k.nr); rysuj(); poZmianie();
    });
    const narysuj = przycisk(id ? t('komiks.ujecieJeszczeRaz') : t('komiks.ujecieNarysuj'), 'iskry', () => rysujUjecia([{ strona: s.nr, kadr: k.nr }]));
    narysuj.dataset.ai = '';
    narysuj.dataset.ujecieAkcja = 'rysuj';
    // dymki z kwestii przy ujęciu (#455): ułożenie w podglądzie ujęcia
    const dymki = k.kwestie.some((q) => q.tekst) ? przycisk(t('komiks.dymkiUjecia'), 'dymek', async () => {
      zapiszOdRazu();
      const { oknoDymkowUjecia } = await import('./komiks-dymki-ujecia.js');
      await oknoDymkowUjecia(s.nr, k.nr);
    }) : null;
    if (dymki) dymki.dataset.ujecieAkcja = 'dymki';
    // Rozkładany + slajdy: osobny obraz w kształcie slajdu (gdy obraz z druku byłby na slajdzie mocno przycięty)
    const u = ujeciaLista.find((x) => x.strona === s.nr && x.kadr === k.nr);
    const dlaSlajdow = tryb === 'ksiazka-slajdy' && id ? przycisk(u?.obrazSlajdu ? t('komiks.ujecieSlajdJeszczeRaz') : t('komiks.ujecieDlaSlajdow'), 'iskry', () => rysujUjecia([{ strona: s.nr, kadr: k.nr }], true)) : null;
    if (dlaSlajdow) { dlaSlajdow.dataset.ujecieAkcja = 'rysuj-slajd'; dlaSlajdow.dataset.ai = ''; }
    const przyciete = u?.przyciete ? el('span', { class: 'znacznik-uwagi', tekst: t('komiks.ujeciePrzycieteSlajd') }) : null;
    const pas = id && stan.projekt.zasoby[id]?.ai?.pustyPas ? el('span', { class: 'znacznik-uwagi', 'data-pusty-pas': '', tekst: t('komiks.ujeciePustyPas') }) : null; // #456
    const bladUj = K.bledyUjec.get(`${s.nr}/${k.nr}`); // #459 – ostatnie rysowanie tego ujęcia się nie udało
    const znakBledu = bladUj ? el('span', { class: 'znacznik-uwagi', 'data-blad-ujecia': '', title: bladUj, tekst: t('komiks.ujecieBlad') }) : null;
    return el('figure', { class: `ujecie-kadru${adres ? '' : ' pusty'}`, 'data-ujecie-kadru': `${s.nr}/${k.nr}` }, obraz, pas, znakBledu, przyciete, pola,
      el('div', { class: 'przyciski-ujecia' }, narysuj, przycisk(t('komiks.ujecieWgraj'), 'obraz', () => plik.click()), plik, dymki, dlaSlajdow));
  };
  // Ułamek strony do napisu: 0,8333 → „5/6”.
  const ulamek = (x) => {
    if (Math.abs(x - Math.round(x)) < 1e-3) return String(Math.round(x));
    for (const d of [2, 3, 4, 6, 12]) { const n = x * d; if (Math.abs(n - Math.round(n)) < 1e-3) return `${Math.round(n)}/${d}`; }
    return x.toFixed(2);
  };

  const kadrKarta = (s, k, info) => {
    const kadr = el('article', { class: 'kadr-scenariusza', 'data-kadr': String(k.nr) });
    const usunKadr = przycisk('', 'kosz', () => { s.kadry = s.kadry.filter((x) => x !== k); s.kadry.forEach((x, i) => { x.nr = i + 1; }); if (!s.kadry.length) { strony = strony.filter((x) => x !== s); strony.forEach((x, i) => { x.nr = i + 1; }); } zmiana(); rysuj(); }, 'przycisk-ikona maly');
    usunKadr.setAttribute('aria-label', t('scenariusz.usunKadr', { nr: k.nr }));
    usunKadr.title = t('scenariusz.usunKadr', { nr: k.nr });
    const u = wybor('ujecie', [['', t('scenariusz.ujecieDowolne')], ...ujecia.map((x) => [x, x])], k.ujecie, t('scenariusz.ujecie'));
    u.addEventListener('change', () => { k.ujecie = u.value; zmiana(); rysuj(); });
    const m = wybor('miejsce', [['', t('scenariusz.miejsceBrak')], ...miejsca.map((x) => [x, x])], k.miejsce, t('scenariusz.miejsce'));
    m.addEventListener('change', () => { k.miejsce = m.value; zmiana(); });
    const opis = el('textarea', { name: 'opis', rows: '2', placeholder: t('scenariusz.opisPrzyklad'), 'aria-label': t('scenariusz.coWidac') });
    opis.value = k.opis;
    opis.addEventListener('input', () => { k.opis = opis.value; zmiana(); });

    // Postacie w kadrze (uwaga E3): kafelki z buzią; obecna postać rozwija emocję, strój i to, co robi.
    k.gra ||= [];
    const mowi = (imie) => k.kwestie.some((q) => male(q.postac) === male(imie));
    const jest = (imie) => k.wKadrze.some((x) => male(x) === male(imie));
    const graPostaci = (imie) => {
      let g = k.gra.find((x) => male(x.imie) === male(imie));
      if (!g) { g = { imie, emocja: '', stroj: '', robi: '' }; k.gra.push(g); }
      return g;
    };
    const wKadrze = el('div', { class: 'w-kadrze', role: 'group', 'aria-label': t('scenariusz.wKadrze') }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.wKadrze') }));
    const chipy = el('div', { class: 'chipy-postaci' });
    const obecne = el('div', { class: 'obecne-postacie' });
    for (const imie of postacie) {
      const wiersz = el('div', { class: `postac-w-kadrze${jest(imie) ? ' obecna' : ''}` });
      const c = el('input', { type: 'checkbox', value: imie });
      c.checked = jest(imie);
      if (mowi(imie) && !c.checked) c.title = t('scenariusz.mowiSpozaKadru'); // mówi, ale go nie widać
      c.addEventListener('change', () => { k.wKadrze = c.checked ? [...k.wKadrze, imie] : k.wKadrze.filter((x) => male(x) !== male(imie)); zmiana(); rysuj(); });
      wiersz.append(el('label', { class: 'znacznik chip-postaci' }, c, buzia(kartaPostaci(imie), imie), el('span', { tekst: imie })));
      if (jest(imie)) {
        const g = graPostaci(imie);
        const em = wybor('emocja', [['', t('scenariusz.emocjaBrak')], ...emocje.map((x) => [x, x])], g.emocja, t('scenariusz.emocja', { imie }));
        em.addEventListener('change', () => { g.emocja = em.value; zmiana(); });
        const robi = el('input', { type: 'text', name: 'robi', placeholder: t('scenariusz.robiPrzyklad'), 'aria-label': t('scenariusz.robi', { imie }) });
        robi.value = g.robi;
        robi.addEventListener('input', () => { g.robi = robi.value; zmiana(); });
        const pola = el('div', { class: 'gra-postaci' }, em);
        // strój w tym kadrze (#443): domyślnie ten ze strony (albo pierwszy z karty)
        if (stroje.has(imie)) {
          const naStronie = (s.stroje || []).find((x) => male(x.imie) === male(imie))?.stroj || stroje.get(imie)[0];
          const st = wybor('stroj', [['', t('scenariusz.strojJakNaStronie', { stroj: naStronie })], ...stroje.get(imie).map((x) => [x, x])], g.stroj || '', t('scenariusz.stroj', { imie }));
          st.addEventListener('change', () => { g.stroj = st.value; zmiana(); });
          pola.append(st);
        }
        pola.append(robi);
        wiersz.append(pola);
        obecne.append(wiersz);
      } else chipy.append(wiersz);
    }
    wKadrze.append(obecne, chipy);

    // Rekwizyty w kadrze (F6) – z kart rekwizytów.
    k.rekwizyty ||= [];
    const rzeczy = el('div', { class: 'w-kadrze rekwizyty-w-kadrze', role: 'group', 'aria-label': t('scenariusz.rekwizyty') }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.rekwizyty') }));
    const chipyRzeczy = el('div', { class: 'chipy-rekwizytow' });
    for (const nazwa of rekwizyty) {
      const c = el('input', { type: 'checkbox', value: nazwa });
      c.checked = k.rekwizyty.some((x) => male(x) === male(nazwa));
      c.addEventListener('change', () => { k.rekwizyty = c.checked ? [...k.rekwizyty, nazwa] : k.rekwizyty.filter((x) => male(x) !== male(nazwa)); zmiana(); });
      chipyRzeczy.append(el('label', { class: 'znacznik' }, c, el('span', { tekst: nazwa })));
    }
    rzeczy.append(chipyRzeczy);

    // Kwestie jak w rozmowie: buzia mówiącego, kto, rodzaj dymka, tekst.
    const kwestie = el('div', { class: 'kwestie' });
    for (const q of k.kwestie) {
      const kto = wybor('postac', [['', t('komiks.rodzaj_narracja')], ...postacie.map((x) => [x, x])], q.postac, t('scenariusz.kto'));
      const rodzaj = wybor('rodzaj', RODZAJE.map((r) => [r, t(`komiks.rodzaj_${r}`)]), q.rodzaj || 'mowa', t('scenariusz.rodzaj'));
      kto.addEventListener('change', () => { q.postac = kto.value; if (!kto.value) q.rodzaj = 'narracja'; else if (q.rodzaj === 'narracja') q.rodzaj = 'mowa'; dopiszMowiacych(k); zmiana(); rysuj(); });
      rodzaj.addEventListener('change', () => { q.rodzaj = rodzaj.value; zmiana(); });
      rodzaj.classList.toggle('bez-rodzaju', !q.postac); // narracja – bez wyboru rodzaju dymka (miejsce w siatce zostaje)
      const tekst = el('input', { type: 'text', name: 'tekst', placeholder: t('scenariusz.tekstPrzyklad'), 'aria-label': t('scenariusz.tekst') });
      tekst.value = q.tekst;
      tekst.addEventListener('input', () => { q.tekst = tekst.value; zmiana(); });
      const usun = przycisk('', 'kosz', () => { k.kwestie = k.kwestie.filter((x) => x !== q); zmiana(); rysuj(); }, 'przycisk-ikona maly');
      usun.setAttribute('aria-label', t('scenariusz.usunKwestie'));
      usun.title = t('scenariusz.usunKwestie');
      kwestie.append(el('div', { class: `kwestia rodzaj-${q.postac ? q.rodzaj || 'mowa' : 'narracja'}` }, buzia(q.postac ? kartaPostaci(q.postac) : null, q.postac || '…'), kto, rodzaj, tekst, usun));
    }

    kadr.append(
      el('div', { class: 'naglowek-kadru' }, el('b', { tekst: t('komiks.kadrNr', { nr: k.nr }) }), u, m, usunKadr),
      el('div', { class: 'cialo-kadru' },
        el('div', { class: 'pola-kadru' },
          el('label', { class: 'pole opis-kadru' }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.coWidac') }), opis),
          postacie.length ? wKadrze : null,
          rekwizyty.length ? rzeczy : null,
          el('div', { class: 'rozmowa' }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.kwestie') }), kwestie,
            przycisk(t('scenariusz.dodajKwestie'), 'plus', () => { k.kwestie.push({ postac: postacie[0] || '', tekst: '', rodzaj: postacie.length ? 'mowa' : 'narracja' }); dopiszMowiacych(k); zmiana(); rysuj(); lista.querySelector(`[data-strona="${s.nr}"] [data-kadr="${k.nr}"] .kwestia:last-child input[name="tekst"]`)?.focus(); }))),
        ujecieKadru(s, k, info)));
    return kadr;
  };

  const rysuj = () => {
    // przewija się lista (komputer) albo cała sekcja studia (telefon, #477) – oba miejsca zostają
    const sekcjaStudia = lista.closest('.tresc-studia');
    const przewiniecie = lista.scrollTop; const przewiniecieSekcji = sekcjaStudia?.scrollTop || 0;
    try { ujeciaLista = K.listaUjec(); } catch { ujeciaLista = []; }
    lista.replaceChildren();
    const miejscaStron = K.miejscaScenariusza(strony);
    for (const s of strony) {
      const info = miejscaStron.find((x) => x.nr === s.nr);
      const naglowek = el('header', { class: 'naglowek-strony' }, el('h3', { tekst: t('scenariusz.strona', { nr: s.nr }) }));
      // zajętość strony (#454) – ile miejsca zajmują ujęcia; więcej niż strona – reszta przejdzie na następną
      // slajdy (#460): strona scenariusza zajmuje tyle slajdów, ile trzeba – liczba slajdów zamiast „nie zmieści się”
      if (tryb === 'slajdy' && info) {
        naglowek.append(el('span', { class: 'zajetosc-strony slajdy', 'data-slajdow': String(Math.max(1, Math.ceil(info.zajete - 1e-6))) }, t('scenariusz.zajeteSlajdy', { ile: Math.max(1, Math.ceil(info.zajete - 1e-6)) })));
      } else if (tryb !== 'swobodny' && info) {
        const z = info.zajete;
        naglowek.append(el('span', { class: `zajetosc-strony${z > 1 + 1e-6 ? ' ponad' : Math.abs(z - 1) < 1e-6 ? ' pelna' : ''}`, 'data-zajete': ulamek(z) },
          el('span', { class: 'pasek-zajetosci', style: `--zajete: ${Math.min(1, z) * 100}%` }),
          t(z > 1 + 1e-6 ? 'scenariusz.zajetePonad' : Math.abs(z - 1) < 1e-6 ? 'scenariusz.zajetePelna' : 'scenariusz.zajete', { zajete: ulamek(z) })));
      }
      const brakObrazow = s.kadry.filter((k) => !K.obrazUjecia(stan.projekt, s.nr, k.nr));
      if (brakObrazow.length) {
        const b = przycisk(t('scenariusz.rysujUjeciaStrony', { ile: brakObrazow.length }), 'iskry', () => rysujUjecia(brakObrazow.map((k) => ({ strona: s.nr, kadr: k.nr }))), 'przycisk maly rysuj-strone');
        b.dataset.ai = '';
        naglowek.append(b);
      }
      const sekcja = el('section', { class: 'strona-scenariusza', 'data-strona': String(s.nr) }, naglowek);
      // Stroje na całej stronie (#443) – żeby nie wybierać stroju w każdym kadrze; kadr może go zmienić.
      if (stroje.size) {
        s.stroje ||= [];
        const wiersz = el('div', { class: 'w-kadrze stroje-strony', role: 'group', 'aria-label': t('scenariusz.strojeStrony') }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.strojeStrony') }));
        for (const [imie, l] of stroje) {
          const obecny = s.stroje.find((x) => male(x.imie) === male(imie))?.stroj || '';
          const w = wybor('stroj-strony', [['', t('scenariusz.strojPierwszy', { stroj: l[0] })], ...l.map((x) => [x, x])], obecny, t('scenariusz.strojStrony', { imie }));
          w.dataset.postac = imie;
          w.addEventListener('change', () => { s.stroje = [...s.stroje.filter((x) => male(x.imie) !== male(imie)), ...(w.value ? [{ imie, stroj: w.value }] : [])]; zmiana(); rysuj(); });
          wiersz.append(el('label', { class: 'postac-w-kadrze' }, buzia(kartaPostaci(imie), imie), el('span', { tekst: imie }), w));
        }
        sekcja.append(wiersz);
      }
      for (const k of s.kadry) sekcja.append(kadrKarta(s, k, info));
      // slajdy (#445, #451): najwyżej 2 ujęcia na slajd – strona scenariusza z większą liczbą kadrów to kilka slajdów
      if (wyglad === 'slajdy' && s.kadry.length > NAJWIECEJ_NA_SLAJDZIE) sekcja.append(el('p', { class: 'ciche', tekst: t('scenariusz.kilkaSlajdow', { ile: Math.ceil(s.kadry.length / NAJWIECEJ_NA_SLAJDZIE) }) }));
      sekcja.append(przycisk(t('scenariusz.dodajKadr'), 'kadry', () => { s.kadry.push(nowyKadr(s.kadry.length + 1)); zmiana(); rysuj(); }, 'przycisk maly dodaj-kadr'));
      lista.append(sekcja);
    }
    lista.append(przycisk(t('scenariusz.dodajStrone'), 'strony', dodajStrone, 'przycisk'));
    lista.scrollTop = przewiniecie;
    if (sekcjaStudia) sekcjaStudia.scrollTop = przewiniecieSekcji;
    rysujSpis();
    odswiezAkcje();
    for (const b of lista.querySelectorAll('[data-ai]')) if (trwa || bezKlucza) b.disabled = true;
  };

  kontener.replaceChildren(
    el('p', { class: 'ciche opis-scenariusza' }, postacie.length ? t('scenariusz.opis') : t('scenariusz.opisBezPostaci'), ' ', stanZapisu),
    akcje, stanUjec,
    el('div', { class: 'uklad-scenariusza' }, spis, lista));
  rysuj();
  // z miniatury w Stronach (#471): karta tego ujęcia – przewinięta i wyróżniona
  if (doKadru) {
    const f = lista.querySelector(`[data-ujecie-kadru="${doKadru}"]`);
    if (f) { f.closest('.kadr-scenariusza')?.classList.add('wskazany'); f.scrollIntoView({ block: 'center' }); f.querySelector('button')?.focus({ preventScroll: true }); }
  }
  return { zapisz };
}

// Okno „Scenariusz” = studio komiksu na sekcji Historia.
export async function oknoScenariusza() {
  if (!K.wKomiksie()) return;
  (await import('./komiks-okno.js')).oknoKomiksu('historia');
}
