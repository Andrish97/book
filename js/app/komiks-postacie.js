// Okno „Postacie i miejsca” trybu Komiks (#368, plan komiksu A9): karty postaci (imię, wygląd, znak rozpoznawczy,
// charakter, obraz wzorcowy, kolor dymka), miejsc (opis, pora dnia, światło, obraz) i rekwizytów (opis, czyj, obraz – F6). Jedno okno: lista kart albo
// formularz jednej karty. Dane w zwykłych tabelach projektu (js/postacie.js) – widać je też w oknie Dane, a AI
// składa z nich opisy do obrazów. Kolor dymka postaci dostają dymki z [Ustaw dymki].

import { karty, zapiszKarte, usunKarte, RODZAJE_KART, strojePostaci } from '../postacie.js';
import { przyjmijPlik, poNazwie } from '../obrazy-projektu.js';
import { adresZasobu } from '../zasoby.js';
import { zapiszBiezacyCel, zaplanujZapis } from './zapis.js';
import { powiadom, potwierdz } from '../ui.js';
import { stan } from './kontekst.js';
import { t, biezacyJezyk } from '../jezyk.js';
import { STYLE_RYSUNKOW, STYL_DOMYSLNY, STYL_WLASNY, JAKOSC_KOMIKSU, wzorStyluProjektu, stylProjektu, opisWzorcaPostaci, opisWzorcaMiejsca, opisWzorcaRekwizytu, opisTwarzyPostaci, opisArkuszaPostaci, opisWzorcaStroju } from '../komiks-ai.js';
import { generujIWstaw } from './generuj-obraz.js';
import { JAKOSCI_OBRAZU, szacujObraz, opisKosztu } from '../ai-koszty.js';

const el = (tag, wl = {}, ...dzieci) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(wl)) {
    if (k === 'tekst') e.textContent = v;
    else if (k in e && typeof v !== 'string') e[k] = v;
    else e.setAttribute(k, v);
  }
  e.append(...dzieci.filter(Boolean));
  return e;
};

// Pola formularza: [pole karty, klucz etykiety, klucz podpowiedzi, wieloliniowe]
const POLA = {
  postacie: [['imie', 'komiks.imie', 'komiks.imiePrzyklad'], ['wyglad', 'komiks.wyglad', 'komiks.wygladPrzyklad', true],
    ['znak', 'komiks.znak', 'komiks.znakPrzyklad'], ['charakter', 'komiks.charakter', 'komiks.charakterPrzyklad']],
  miejsca: [['nazwa', 'komiks.miejsce', 'komiks.miejscePrzyklad'], ['opis', 'komiks.opisMiejsca', 'komiks.opisMiejscaPrzyklad', true],
    ['pora', 'komiks.pora', 'komiks.poraPrzyklad'], ['swiatlo', 'komiks.swiatlo', 'komiks.swiatloPrzyklad']],
  rekwizyty: [['nazwa', 'komiks.rekwizyt', 'komiks.rekwizytPrzyklad'], ['opis', 'komiks.opisRekwizytu', 'komiks.opisRekwizytuPrzyklad', true],
    ['czyj', 'komiks.czyj', 'komiks.czyjPrzyklad']],
  stroje: [['nazwa', 'komiks.stroj', 'komiks.strojPrzyklad'], ['opis', 'komiks.opisStroju', 'komiks.opisStrojuPrzyklad', true]],
};
// Napisy zależne od rodzaju karty.
const NAPISY = {
  postacie: { dodaj: 'komiks.dodajPostac', naglowek: 'komiks.postacie', nowa: 'komiks.nowaPostac', obraz: 'komiks.obrazPostaciOpis' },
  miejsca: { dodaj: 'komiks.dodajMiejsce', naglowek: 'komiks.miejsca', nowa: 'komiks.noweMiejsce', obraz: 'komiks.obrazMiejscaOpis' },
  rekwizyty: { dodaj: 'komiks.dodajRekwizyt', naglowek: 'komiks.rekwizyty', nowa: 'komiks.nowyRekwizyt', obraz: 'komiks.obrazRekwizytuOpis' },
  stroje: { dodaj: 'komiks.dodajStroj', naglowek: 'komiks.stroje', nowa: 'komiks.nowyStroj', obraz: 'komiks.obrazStrojuOpis' },
};
// Style z przykładowym obrazkiem w img/style/ (nowsze style – sam podpis).
const OBRAZKI_STYLOW = new Set(['bajka', 'akwarela', 'cartoon', 'manga', 'retro', 'olowek', 'ligne', 'superbohater', 'anime', 'wycinanka', 'polrealizm', 'fotorealizm']);
const OPIS_WZORCA = { postacie: opisWzorcaPostaci, miejsca: opisWzorcaMiejsca, rekwizyty: opisWzorcaRekwizytu };
const PROPORCJA_WZORCA = { postacie: '3:4', miejsca: '4:3', rekwizyty: '1:1' };


const miniatura = (nazwa) => {
  const id = nazwa ? poNazwie(stan.projekt, nazwa) : null;
  const adres = id ? adresZasobu(stan.projekt.zasoby[id]) : null;
  return adres ? el('img', { src: adres, alt: '' }) : el('span', { class: 'bez-obrazu', 'aria-hidden': 'true' });
};

// Pole obrazu karty: podgląd, plik z urządzenia, rysowanie z AI (opis z pól karty, styl projektu). ai: [[napis, akcja,
// () => opis, proporcja]] – np. „Narysuj z opisu” i „Narysuj arkusz postaci” (#443).
function poleObrazu(k, pole, { etykieta, opis, sprawdz, ai = [] }) {
  const podglad = el('div', { class: 'obraz-karty' }, miniatura(k[pole]));
  const plik = el('input', { type: 'file', accept: 'image/*', hidden: true, name: pole === 'obraz' ? 'plik' : `plik-${pole}` });
  const wybierz = el('button', { type: 'button', class: 'przycisk', 'data-akcja-karty': pole === 'obraz' ? 'obraz' : `${pole}-plik`, tekst: t(k[pole] ? 'komiks.zmienObraz' : 'komiks.wybierzObraz') });
  const ustaw = (nazwa) => { k[pole] = nazwa; podglad.replaceChildren(miniatura(nazwa)); wybierz.textContent = t('komiks.zmienObraz'); };
  wybierz.addEventListener('click', () => plik.click());
  plik.addEventListener('change', async () => {
    const p = plik.files?.[0];
    if (!p) return;
    if (!p.type.startsWith('image/')) { powiadom(t('edytorStart.toNieJestPlik'), true); return; }
    ustaw((await przyjmijPlik(stan.projekt, p, p.name)).nazwa);
  });
  // Obraz referencyjny jednorazowo (#478): plik z urządzenia i „co z niego wziąć” – idą do AI tylko przy najbliższym
  // rysowaniu tej karty; nie zapisują się w karcie ani w obrazach projektu. Po udanym rysunku pole się czyści.
  const ref = { dane: null, typ: null };
  const refPlik = el('input', { type: 'file', accept: 'image/*', hidden: true, name: `referencja-${pole}` });
  const refPodglad = el('span', { class: 'referencja-podglad' });
  const refWybierz = el('button', { type: 'button', class: 'przycisk maly', 'data-akcja-karty': `${pole}-referencja`, tekst: t('komiks.referencjaWybierz') });
  const refUsun = el('button', { type: 'button', class: 'przycisk maly', 'data-akcja-karty': `${pole}-referencja-usun`, tekst: t('komiks.referencjaUsun'), hidden: true });
  const refCo = el('textarea', { name: `referencja-co-${pole}`, rows: '2', placeholder: t('komiks.referencjaCoPrzyklad'), 'aria-label': t('komiks.referencjaCo') });
  const czyscRef = () => { ref.dane = null; ref.typ = null; refCo.value = ''; refPodglad.replaceChildren(); refUsun.hidden = true; refPlik.value = ''; };
  refWybierz.addEventListener('click', () => refPlik.click());
  refUsun.addEventListener('click', czyscRef);
  refPlik.addEventListener('change', async () => {
    const p = refPlik.files?.[0];
    if (!p) return;
    if (!p.type.startsWith('image/')) { powiadom(t('edytorStart.toNieJestPlik'), true); return; }
    const w = await obrazDoWzorca(p);
    Object.assign(ref, w);
    refPodglad.replaceChildren(el('img', { src: `data:${w.typ};base64,${w.dane}`, alt: t('komiks.referencja') }));
    refUsun.hidden = false;
  });
  const blokRef = ai.length ? el('details', { class: 'referencja-karty', 'data-referencja': pole },
    el('summary', { tekst: t('komiks.referencja') }),
    el('p', { class: 'ciche', tekst: t('komiks.referencjaOpis') }),
    el('div', { class: 'rzad' }, refPodglad, refWybierz, refUsun, refPlik),
    el('label', { class: 'pole' }, el('span', { tekst: t('komiks.referencjaCo') }), refCo)) : null;
  const przyciskiAi = ai.map(([napis, akcja, opisAi, proporcja]) => {
    const b = el('button', { type: 'button', class: 'przycisk', 'data-akcja-karty': akcja, tekst: t(napis) });
    b.title = t('komiks.narysujZOpisuKoszt', { zl: opisKosztu(szacujObraz({ ...JAKOSCI_OBRAZU[JAKOSC_KOMIKSU], znakiOpisu: 500 }), biezacyJezyk()) });
    import('./sejf-ai.js').then(({ maKluczGemini }) => maKluczGemini()).then((ma) => { if (!ma) { b.disabled = true; b.title = t('aiMenu.brakKluczaOpis'); } }); // F3
    b.addEventListener('click', async () => {
      if (!sprawdz()) return;
      b.disabled = true; b.textContent = t('aiObraz.trwa');
      try {
        const zRef = Boolean(ref.dane);
        const co = refCo.value.trim();
        const opisZRef = zRef ? `${opisAi().trim().replace(/[.!]?$/, '.')} ${co ? t('komiks.referencjaPolecenie', { co }) : t('komiks.referencjaPolecenieOgolne')}` : opisAi();
        const w = await generujIWstaw({ opis: opisZRef, jakosc: JAKOSC_KOMIKSU, proporcja, styl: stylProjektu(stan.projekt), wzorStylu: wzorStyluProjektu(stan.projekt), wzorce: zRef ? [{ typ: ref.typ, dane: ref.dane }] : [], naStrone: false, potwierdzono: true });
        ustaw(w.nazwa);
        if (zRef) { czyscRef(); if (blokRef) blokRef.open = false; } // jednorazowo
        powiadom(t('aiObraz.gotowe', { zl: opisKosztu(w.zl, biezacyJezyk()) }));
      } catch (er) { powiadom(er.message, true); } finally { b.disabled = false; b.textContent = t(napis); }
    });
    return b;
  });
  return el('div', { class: 'pole', 'data-pole-obrazu': pole }, el('span', { tekst: t(etykieta) }), el('div', { class: 'rzad' }, podglad, wybierz, ...przyciskiAi, plik),
    el('span', { class: 'ciche', tekst: t(opis) }), blokRef);
}
// Plik obrazu jako wzorzec dla AI (#478): pomniejszony do 1536 px dłuższego boku (JPEG) – mniej danych, ta sama treść.
async function obrazDoWzorca(plik, maks = 1536) {
  const bitmapa = await window.createImageBitmap(plik);
  const k = Math.min(1, maks / Math.max(bitmapa.width, bitmapa.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bitmapa.width * k); c.height = Math.round(bitmapa.height * k);
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); // przezroczystość PNG – białe tło
  g.drawImage(bitmapa, 0, 0, c.width, c.height);
  bitmapa.close?.();
  const url = c.toDataURL('image/jpeg', 0.9);
  return { typ: 'image/jpeg', dane: url.slice(url.indexOf(',') + 1) };
}

// Widok w studiu komiksu (#450): z lewej lista kart i styl, z prawej formularz wybranej karty.
function lista(w) {
  w.lewa.replaceChildren();
  if (!w.prawa.firstChild) w.prawa.append(el('p', { class: 'ciche pusta-karta', tekst: t('komiks.wybierzKarte') }));
  const f = el('div', { class: 'formularz' });
  f.append(el('h2', { tekst: t('komiks.postacieIMiejsca') }), el('p', { class: 'ciche', tekst: t('komiks.postacieOpis') }));
  // Styl rysunków projektu (C1, #374) – dopisywany do każdego obrazu z AI w komiksie. Kafelki z przykładowym obrazkiem
  // tej samej sceny w każdym stylu (img/style/, E5) – widać różnicę bez czytania opisu.
  const wybrany = stan.projekt.komiks_ai?.styl || STYL_DOMYSLNY;
  const style = el('div', { class: 'style-rysunkow', role: 'radiogroup', 'aria-label': t('komiks.stylRysunkow') });
  const ustawKomiks = (zmiana) => { stan.projekt.komiks_ai = { ...(stan.projekt.komiks_ai || {}), ...zmiana }; zaplanujZapis(); };
  // Własny styl (#444): pole z opisem stylu, widoczne po wybraniu kafelka „Własny styl”.
  const wlasny = el('textarea', { name: 'styl_opis', rows: '2', placeholder: t('komiks.stylWlasnyPrzyklad'), 'aria-label': t('komiks.styl_wlasny') });
  wlasny.value = stan.projekt.komiks_ai?.styl_opis || '';
  wlasny.addEventListener('input', () => ustawKomiks({ styl_opis: wlasny.value }));
  const poleWlasne = el('label', { class: 'pole styl-wlasny' }, el('span', { tekst: t('komiks.stylWlasnyOpis') }), wlasny);
  poleWlasne.hidden = wybrany !== STYL_WLASNY;
  for (const id of [...Object.keys(STYLE_RYSUNKOW), STYL_WLASNY]) {
    const r = el('input', { type: 'radio', name: 'styl', value: id });
    r.checked = id === wybrany;
    r.addEventListener('change', () => { ustawKomiks({ styl: id }); poleWlasne.hidden = id !== STYL_WLASNY; if (id === STYL_WLASNY) wlasny.focus(); });
    // kafelki bez przykładowego obrazka (nowe style, własny) – sam podpis na tle
    const obrazek = OBRAZKI_STYLOW.has(id) ? el('img', { src: `img/style/${id}.webp`, alt: '', width: '80', height: '80', loading: 'lazy' }) : el('span', { class: 'bez-obrazu', 'aria-hidden': 'true', tekst: id === STYL_WLASNY ? '✎' : '' });
    style.append(el('label', { class: 'styl-rysunkow', 'data-styl': id }, r, obrazek, el('span', { tekst: t(`komiks.styl_${id}`) })));
  }
  // Obraz wzorcowy stylu (#444): jeden przykładowy kadr idzie do modelu jako pierwszy przy każdym rysunku komiksu.
  const podgladStylu = el('div', { class: 'obraz-karty' }, miniatura(stan.projekt.komiks_ai?.wzor_stylu));
  const plikStylu = el('input', { type: 'file', accept: 'image/*', hidden: true, name: 'plik-stylu' });
  const ustawWzor = (nazwa) => { ustawKomiks({ wzor_stylu: nazwa || '' }); podgladStylu.replaceChildren(miniatura(nazwa)); usunWzor.hidden = !nazwa; };
  plikStylu.addEventListener('change', async () => {
    const p = plikStylu.files?.[0];
    if (!p) return;
    if (!p.type.startsWith('image/')) { powiadom(t('edytorStart.toNieJestPlik'), true); return; }
    ustawWzor((await przyjmijPlik(stan.projekt, p, p.name)).nazwa);
  });
  const wybierzWzor = el('button', { type: 'button', class: 'przycisk', 'data-akcja-karty': 'wzor-stylu', tekst: t('komiks.wybierzObraz') });
  wybierzWzor.addEventListener('click', () => plikStylu.click());
  const zKadru = el('button', { type: 'button', class: 'przycisk', 'data-akcja-karty': 'wzor-stylu-kadr', tekst: t('komiks.wzorStyluZKadru') });
  const zaznaczony = w.zaznaczony;
  const nazwaZKadru = zaznaczony?.zasob ? stan.projekt.zasoby[zaznaczony.zasob]?.nazwa : null;
  zKadru.hidden = !nazwaZKadru;
  zKadru.addEventListener('click', () => ustawWzor(nazwaZKadru));
  const usunWzor = el('button', { type: 'button', class: 'przycisk', 'data-akcja-karty': 'wzor-stylu-usun', tekst: t('komiks.wzorStyluUsun') });
  usunWzor.hidden = !stan.projekt.komiks_ai?.wzor_stylu;
  usunWzor.addEventListener('click', () => ustawWzor(''));
  f.append(el('fieldset', { class: 'pole wybor-stylu' }, el('legend', { tekst: t('komiks.stylRysunkow') }), style, poleWlasne, el('span', { class: 'ciche', tekst: t('komiks.stylRysunkowOpis') }),
    el('div', { class: 'pole wzor-stylu' }, el('span', { tekst: t('komiks.wzorStylu') }), el('div', { class: 'rzad' }, podgladStylu, wybierzWzor, zKadru, usunWzor, plikStylu), el('span', { class: 'ciche', tekst: t('komiks.wzorStyluOpis') }))));
  for (const rodzaj of ['postacie', 'miejsca', 'rekwizyty']) {
    const lst = karty(stan.projekt, rodzaj);
    const siatka = el('div', { class: 'karty-komiksu', 'data-rodzaj': rodzaj });
    for (const k of lst) {
      const nazwa = rodzaj === 'postacie' ? k.imie : k.nazwa;
      const opis = rodzaj === 'postacie' ? (k.znak || k.wyglad) : rodzaj === 'rekwizyty' ? (k.czyj || k.opis) : (k.opis || k.pora);
      const b = el('button', { type: 'button', class: 'karta-komiksu', 'data-wiersz': String(k.wiersz) },
        miniatura(k.obraz), el('b', { tekst: nazwa }), opis ? el('span', { class: 'ciche', tekst: opis }) : null);
      if (rodzaj === 'postacie' && k.kolor) b.style.setProperty('--kolor-karty', k.kolor);
      b.addEventListener('click', () => formularz(w, rodzaj, k));
      siatka.append(b);
    }
    const dodaj = el('button', { type: 'button', class: 'karta-komiksu dodaj', 'data-akcja-karty': `dodaj-${rodzaj}` },
      el('span', { class: 'plus', 'aria-hidden': 'true', tekst: '+' }), el('b', { tekst: t(NAPISY[rodzaj].dodaj) }));
    dodaj.addEventListener('click', () => formularz(w, rodzaj, null));
    siatka.append(dodaj);
    f.append(el('h3', { tekst: t(NAPISY[rodzaj].naglowek) }), siatka);
  }
  w.lewa.append(f);
}

function formularz(w, rodzaj, karta, rodzic = null) {
  w.prawa.replaceChildren();
  const k = { ...(karta || {}) };
  const f = el('form', { method: 'dialog', class: 'formularz', 'data-rodzaj': rodzaj });
  const tytul = karta?.wiersz != null ? (rodzaj === 'postacie' ? k.imie : k.nazwa) : t(NAPISY[rodzaj].nowa);
  // Bez „null” w oknie: Element.append wypisuje null jako tekst (#449).
  f.append(...[el('h2', { tekst: tytul }), rodzaj === 'stroje' ? el('p', { class: 'ciche', tekst: t('komiks.strojPostaci', { imie: k.postac }) }) : null].filter(Boolean));
  for (const [pole, etyk, przyklad, dlugie] of POLA[rodzaj]) {
    const wej = dlugie ? el('textarea', { name: pole, rows: '3' }) : el('input', { name: pole, type: 'text' });
    wej.value = k[pole] || '';
    wej.placeholder = t(przyklad);
    if (pole === RODZAJE_KART[rodzaj].pola[0]) wej.required = true;
    f.append(el('label', { class: 'pole' }, el('span', { tekst: t(etyk) }), wej));
  }
  const czytajPola = () => { for (const [pole] of POLA[rodzaj]) k[pole] = f.elements[pole].value; };
  const sprawdzNazwe = () => {
    czytajPola();
    if (k[RODZAJE_KART[rodzaj].pola[0]]) return true;
    f.elements[RODZAJE_KART[rodzaj].pola[0]].reportValidity();
    return false;
  };
  if (rodzaj === 'postacie') {
    // #443: cała postać (strój domyślny, najlepiej arkusz postaci) i osobno twarz – twarz trzyma tożsamość.
    f.append(poleObrazu(k, 'obraz', { etykieta: 'komiks.calaPostac', opis: 'komiks.calaPostacOpis', sprawdz: sprawdzNazwe,
      ai: [['komiks.narysujZOpisu', 'obraz-ai', () => opisWzorcaPostaci(k, biezacyJezyk()), '3:4'], ['komiks.narysujArkusz', 'arkusz', () => opisArkuszaPostaci(k, null, biezacyJezyk()), '16:9']] }));
    f.append(poleObrazu(k, 'twarz', { etykieta: 'komiks.twarz', opis: 'komiks.twarzOpis', sprawdz: sprawdzNazwe,
      ai: [['komiks.narysujZOpisu', 'twarz-ai', () => opisTwarzyPostaci(k, biezacyJezyk()), '1:1']] }));
  } else if (rodzaj === 'stroje') {
    const postac = karty(stan.projekt, 'postacie').find((x) => x.imie === k.postac) || { imie: k.postac };
    const stroj = () => ({ nazwa: k.nazwa, opis: k.opis });
    f.append(poleObrazu(k, 'obraz', { etykieta: 'komiks.obrazWzorcowy', opis: NAPISY[rodzaj].obraz, sprawdz: sprawdzNazwe,
      ai: [['komiks.narysujArkusz', 'arkusz', () => opisArkuszaPostaci(postac, stroj(), biezacyJezyk()), '16:9'], ['komiks.narysujZOpisu', 'obraz-ai', () => opisWzorcaStroju(postac, stroj(), biezacyJezyk()), '3:4']] }));
  } else {
    f.append(poleObrazu(k, 'obraz', { etykieta: 'komiks.obrazWzorcowy', opis: NAPISY[rodzaj].obraz, sprawdz: sprawdzNazwe,
      ai: [['komiks.narysujZOpisu', 'obraz-ai', () => OPIS_WZORCA[rodzaj](k, biezacyJezyk()), PROPORCJA_WZORCA[rodzaj]]] }));
  }
  if (rodzaj === 'postacie') {
    const kolor = el('input', { type: 'color', name: 'kolor' });
    kolor.value = /^#[0-9a-f]{6}$/i.test(k.kolor) ? k.kolor : '#ffffff';
    f.append(el('label', { class: 'pole' }, el('span', { tekst: t('komiks.kolorDymka') }), kolor, el('span', { class: 'ciche', tekst: t('komiks.kolorDymkaOpis') })));
    // Stroje postaci (#443): lista – nazwa, opis, własny obraz wzorcowy; pierwszy jest domyślny.
    const stroje = el('div', { class: 'karty-komiksu stroje-postaci', 'data-rodzaj': 'stroje' });
    if (karta) {
      for (const st of strojePostaci(stan.projekt, karta.imie)) {
        const b = el('button', { type: 'button', class: 'karta-komiksu', 'data-wiersz': String(st.wiersz) }, miniatura(st.obraz), el('b', { tekst: st.nazwa }), st.opis ? el('span', { class: 'ciche', tekst: st.opis }) : null);
        b.addEventListener('click', () => { zapiszPostac(); formularz(w, 'stroje', st, k); });
        stroje.append(b);
      }
      const dodaj = el('button', { type: 'button', class: 'karta-komiksu dodaj', 'data-akcja-karty': 'dodaj-stroje' }, el('span', { class: 'plus', 'aria-hidden': 'true', tekst: '+' }), el('b', { tekst: t('komiks.dodajStroj') }));
      dodaj.addEventListener('click', () => { if (!zapiszPostac()) return; formularz(w, 'stroje', { postac: k.imie }, k); });
      stroje.append(dodaj);
    }
    f.append(el('div', { class: 'pole' }, el('span', { tekst: t('komiks.stroje') }), karta ? stroje : null, el('span', { class: 'ciche', tekst: t(karta ? 'komiks.strojeOpis' : 'komiks.strojePoZapisie') })));
  }
  const przyciski = el('div', { class: 'przyciski-dialogu' });
  if (karta?.wiersz != null) {
    const usun = el('button', { type: 'button', class: 'przycisk niebezpieczny', 'data-akcja-karty': 'usun', tekst: t('komiks.usunKarte') });
    usun.addEventListener('click', async () => {
      if (!await potwierdz(t('komiks.usunKarte'), t('komiks.usunKartePytanie', { nazwa: tytul }), t('komiks.usunKarte'), true)) return;
      zapiszBiezacyCel();
      usunKarte(stan.projekt, rodzaj, karta.wiersz);
      zaplanujZapis();
      wroc();
    });
    przyciski.append(usun);
  }
  const wroc = () => { if (rodzaj === 'stroje' && rodzic) { const p = karty(stan.projekt, 'postacie').find((x) => x.imie === rodzic.imie); formularz(w, 'postacie', p || null); } else w.prawa.replaceChildren(); lista(w); w.poZmianie(); };
  const wstecz = el('button', { type: 'button', class: 'przycisk', tekst: t('komiks.wstecz') });
  wstecz.addEventListener('click', wroc);
  przyciski.append(wstecz, el('button', { class: 'przycisk glowny', type: 'submit', value: 'zapisz', tekst: t('komiks.zapiszKarte') }));
  f.append(przyciski);
  // Zapis karty; przy zmianie imienia postaci jej stroje idą za nią (#443).
  let wiersz = karta ? karta.wiersz : null;
  function zapiszPostac() {
    if (!f.reportValidity()) return false;
    czytajPola();
    if (rodzaj === 'postacie') k.kolor = f.elements.kolor.value.toLowerCase() === '#ffffff' ? '' : f.elements.kolor.value.toLowerCase();
    zapiszBiezacyCel();
    if (rodzaj === 'postacie' && karta && karta.imie !== k.imie) {
      for (const st of strojePostaci(stan.projekt, karta.imie)) zapiszKarte(stan.projekt, 'stroje', { ...st, postac: k.imie });
    }
    wiersz = zapiszKarte(stan.projekt, rodzaj, { ...k, wiersz }, { nazwa: t(NAPISY[rodzaj].naglowek) });
    if (karta) karta.imie = k.imie;
    zaplanujZapis();
    return true;
  }
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!zapiszPostac()) return;
    wroc();
  });
  w.prawa.append(f);
  w.prawa.scrollTop = 0;
  // na wąskim ekranie formularz jest pod listą – przewinięcie do niego
  if (w.prawa.offsetTop > w.lewa.offsetTop) w.prawa.scrollIntoView?.({ block: 'start' });
  f.querySelector('input, textarea')?.focus({ preventScroll: true });
}

// Karty w studiu komiksu: kontener dostaje listę i miejsce na formularz.
export function postacieW(kontener, { zaznaczony = null, poZmianie = () => {} } = {}) {
  const w = { lewa: el('div', { class: 'lista-kart' }), prawa: el('div', { class: 'formularz-karty' }), zaznaczony, poZmianie };
  kontener.replaceChildren(w.lewa, w.prawa);
  lista(w);
}

// Okno „Postacie i miejsca” = studio komiksu na tej sekcji.
export async function oknoPostaci() {
  if (!stan.projekt) return;
  (await import('./komiks-okno.js')).oknoKomiksu('postacie');
}
