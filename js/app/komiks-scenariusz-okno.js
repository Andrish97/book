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
import { KSZTALTY, ksztaltAuto } from '../komiks-ujecia.js';
import { nazwaKsztaltu } from './komiks-ujecia-okno.js';
import { typSekcji } from '../typ-sekcji.js';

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
export async function edytorScenariusza(kontener, { poZmianie = () => {}, rysujStrone = null } = {}) {
  zapiszBiezacyCel();
  const tb = K.scenariuszProjektu() || await K.otworzScenariusz({ bezOkna: true });
  let strony = scenariuszZTabeli(tb);
  if (!strony.length) strony = [{ nr: 1, kadry: [nowyKadr(1)] }];
  const kartyPostaci = karty(stan.projekt, 'postacie');
  const postacie = kartyPostaci.map((k) => k.imie);
  const kartaPostaci = (imie) => kartyPostaci.find((k) => male(k.imie) === male(imie));
  const miejsca = karty(stan.projekt, 'miejsca').map((k) => k.nazwa);
  const rekwizyty = karty(stan.projekt, 'rekwizyty').map((k) => k.nazwa);
  const ujecia = nazwyUjec(biezacyJezyk());
  const emocje = nazwyEmocji(biezacyJezyk());
  // Stroje postaci (#443): tylko postacie, które mają karty strojów.
  const stroje = new Map(postacie.map((imie) => [imie, strojePostaci(stan.projekt, imie).map((x) => x.nazwa)]).filter(([, l]) => l.length));
  const stronyProjektu = K.stronyKomiksu(stan.projekt);
  // kształt automatyczny (#451): z ujęcia, w slajdach z formatu slajdu i liczby ujęć
  const wyglad = wygladKadrow(stan.projekt);
  const wydruk = (stan.projekt.sekcje.find((x) => typSekcji(x) === 'komiks') || stan.projekt.sekcje[0])?.wydruk;
  const ekran = wydruk ? wydruk.szerokosc_mm / wydruk.wysokosc_mm : 16 / 9;

  // Zapis na bieżąco: po chwili od ostatniej zmiany do tabeli; emocje i działania tylko postaci, które są w kadrze.
  let timer = null;
  let zmieniono = false;
  const doTabeli = () => {
    clearTimeout(timer); timer = null;
    if (!zmieniono) return false;
    zmieniono = false;
    const jest = (k, imie) => k.kwestie.some((q) => male(q.postac) === male(imie)) || k.wKadrze.some((x) => male(x) === male(imie));
    scenariuszDoTabeli(tb, strony.map((s) => ({ ...s, kadry: s.kadry.map((k) => ({ ...k, gra: (k.gra || []).filter((g) => jest(k, g.imie)) })) })));
    zaplanujZapis();
    stanZapisu.textContent = t('scenariusz.zapisanoAuto');
    poZmianie();
    return true;
  };
  const zmiana = () => { zmieniono = true; stanZapisu.textContent = t('scenariusz.zapisywanie'); clearTimeout(timer); timer = setTimeout(doTabeli, ZAPIS_PO_MS); };
  const zapisz = async () => { if (doTabeli()) await zaladujCel(); };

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

  // Podgląd kadru narysowanego na stronie komiksu (obraz w kadrze o tym numerze).
  const podgladKadru = (nrStrony, nrKadru) => {
    // kadr złożony z ujęcia (#451) – po ujęciu, na dowolnej stronie (slajdy); inaczej po numerze strony i kadru
    const o = stronyProjektu.flatMap((x) => x.obiekty || []).find((x) => x.z_ujecia?.strona === nrStrony && x.z_ujecia.kadr === nrKadru && x.zasob)
      || (stronyProjektu[nrStrony - 1]?.obiekty || []).find((x) => x.kadr_nr === nrKadru && x.zasob && !x.z_ujecia);
    const adres = o ? adresZasobu(stan.projekt.zasoby[o.zasob]) : null;
    return el('figure', { class: `podglad-kadru${adres ? '' : ' pusty'}` }, adres ? el('img', { src: adres, alt: t('scenariusz.podgladKadru', { nr: nrKadru }) }) : el('span', { class: 'ciche', tekst: t('scenariusz.kadrNieNarysowany') }));
  };

  const kadrKarta = (s, k) => {
    const kadr = el('article', { class: 'kadr-scenariusza', 'data-kadr': String(k.nr) });
    const usunKadr = przycisk('', 'kosz', () => { s.kadry = s.kadry.filter((x) => x !== k); s.kadry.forEach((x, i) => { x.nr = i + 1; }); if (!s.kadry.length) { strony = strony.filter((x) => x !== s); strony.forEach((x, i) => { x.nr = i + 1; }); } zmiana(); rysuj(); }, 'przycisk-ikona maly');
    usunKadr.setAttribute('aria-label', t('scenariusz.usunKadr', { nr: k.nr }));
    usunKadr.title = t('scenariusz.usunKadr', { nr: k.nr });
    const u = wybor('ujecie', [['', t('scenariusz.ujecieDowolne')], ...ujecia.map((x) => [x, x])], k.ujecie, t('scenariusz.ujecie'));
    u.addEventListener('change', () => { k.ujecie = u.value; zmiana(); rysuj(); });
    // Kształt obrazu ujęcia (#451): automatyczny albo wybrany.
    const ks = wybor('ksztalt', [['', t('scenariusz.ksztaltAuto', { ksztalt: nazwaKsztaltu(ksztaltAuto(k.ujecie, wyglad, ekran, s.kadry.length)) })], ...KSZTALTY.map((x) => [x, nazwaKsztaltu(x)])], k.ksztalt, t('scenariusz.ksztalt'));
    ks.addEventListener('change', () => { k.ksztalt = ks.value; zmiana(); });
    const m = wybor('miejsce', [['', t('scenariusz.miejsceBrak')], ...miejsca.map((x) => [x, x])], k.miejsce, t('scenariusz.miejsce'));
    m.addEventListener('change', () => { k.miejsce = m.value; zmiana(); });
    const opis = el('textarea', { name: 'opis', rows: '2', placeholder: t('scenariusz.opisPrzyklad'), 'aria-label': t('scenariusz.coWidac') });
    opis.value = k.opis;
    opis.addEventListener('input', () => { k.opis = opis.value; zmiana(); });

    // Postacie w kadrze (uwaga E3): kafelki z buzią; obecna postać rozwija emocję, strój i to, co robi.
    k.gra ||= [];
    const mowi = (imie) => k.kwestie.some((q) => male(q.postac) === male(imie));
    const jest = (imie) => mowi(imie) || k.wKadrze.some((x) => male(x) === male(imie));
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
      if (mowi(imie)) { c.disabled = true; c.title = t('scenariusz.mowiJestWKadrze'); }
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
      kto.addEventListener('change', () => { q.postac = kto.value; if (!kto.value) q.rodzaj = 'narracja'; else if (q.rodzaj === 'narracja') q.rodzaj = 'mowa'; zmiana(); rysuj(); });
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
      el('div', { class: 'naglowek-kadru' }, el('b', { tekst: t('komiks.kadrNr', { nr: k.nr }) }), u, m, ks, usunKadr),
      el('div', { class: 'cialo-kadru' },
        el('div', { class: 'pola-kadru' },
          el('label', { class: 'pole opis-kadru' }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.coWidac') }), opis),
          postacie.length ? wKadrze : null,
          rekwizyty.length ? rzeczy : null,
          el('div', { class: 'rozmowa' }, el('span', { class: 'etykieta-kadru', tekst: t('scenariusz.kwestie') }), kwestie,
            przycisk(t('scenariusz.dodajKwestie'), 'plus', () => { k.kwestie.push({ postac: postacie[0] || '', tekst: '', rodzaj: postacie.length ? 'mowa' : 'narracja' }); zmiana(); rysuj(); lista.querySelector(`[data-strona="${s.nr}"] [data-kadr="${k.nr}"] .kwestia:last-child input[name="tekst"]`)?.focus(); }))),
        podgladKadru(s.nr, k.nr)));
    return kadr;
  };

  const rysuj = () => {
    const przewiniecie = lista.scrollTop;
    lista.replaceChildren();
    for (const s of strony) {
      const naglowek = el('header', { class: 'naglowek-strony' }, el('h3', { tekst: t('scenariusz.strona', { nr: s.nr }) }));
      if (rysujStrone && K.stronaZeScenariusza(s.nr)) naglowek.append(przycisk(t('scenariusz.rysujStrone'), 'iskry', () => rysujStrone(s.nr), 'przycisk maly rysuj-strone'));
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
      for (const k of s.kadry) sekcja.append(kadrKarta(s, k));
      // slajdy (#445, #451): najwyżej 2 ujęcia na slajd – strona scenariusza z większą liczbą kadrów to kilka slajdów
      if (wyglad === 'slajdy' && s.kadry.length > NAJWIECEJ_NA_SLAJDZIE) sekcja.append(el('p', { class: 'ciche', tekst: t('scenariusz.kilkaSlajdow', { ile: Math.ceil(s.kadry.length / NAJWIECEJ_NA_SLAJDZIE) }) }));
      sekcja.append(przycisk(t('scenariusz.dodajKadr'), 'kadry', () => { s.kadry.push(nowyKadr(s.kadry.length + 1)); zmiana(); rysuj(); }, 'przycisk maly dodaj-kadr'));
      lista.append(sekcja);
    }
    lista.append(przycisk(t('scenariusz.dodajStrone'), 'strony', dodajStrone, 'przycisk'));
    lista.scrollTop = przewiniecie;
    rysujSpis();
  };

  kontener.replaceChildren(
    el('p', { class: 'ciche opis-scenariusza' }, postacie.length ? t('scenariusz.opis') : t('scenariusz.opisBezPostaci'), ' ', stanZapisu),
    el('div', { class: 'uklad-scenariusza' }, spis, lista));
  rysuj();
  return { zapisz };
}

// Okno „Scenariusz” = studio komiksu na sekcji Historia.
export async function oknoScenariusza() {
  if (!K.wKomiksie()) return;
  (await import('./komiks-okno.js')).oknoKomiksu('historia');
}
