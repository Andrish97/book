// Okno „Komiks” – studio na cały ekran (#377, uwagi D9–D10; #450): z lewej menu sekcji ze stanem (Przegląd,
// Historia, Postacie i świat, Kadry i obrazy, Dymki, Gotowe), z prawej treść wybranej sekcji. Scenariusz i karty
// postaci otwierają się w samym studiu (bez skakania między oknami) i zapisują się same na bieżąco. Akcje na
// stronach (układ kadrów, rysowanie, dymki, PDF) zamykają studio – wynik widać na stronie.

import { karty } from '../postacie.js';
import { adresZasobu } from '../zasoby.js';
import { poNazwie } from '../obrazy-projektu.js';
import { STYL_DOMYSLNY } from '../komiks-ai.js';
import { $ } from '../ui.js';
import { ikona } from '../ikony.js';
import { stan, edytor } from './kontekst.js';
import { t } from '../jezyk.js';
import * as K from './komiks-narzedzia.js';
import { postacieW } from './komiks-postacie.js';
import { edytorScenariusza } from './komiks-scenariusz-okno.js';
import { galeriaUjec } from './komiks-ujecia-okno.js';
import { blokTrybu, opisTrybu } from './komiks-tryb.js';
import { blokWygladuDymkow } from './komiks-dymki-wyglad.js';

const el = (tag, wl = {}, ...dzieci) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(wl)) { if (k === 'tekst') e.textContent = v; else e.setAttribute(k, v); }
  e.append(...dzieci.filter(Boolean));
  return e;
};

// Stan komiksu do opisu kroków.
export function stanKomiksu(p = stan.projekt) {
  const tb = K.scenariuszProjektu();
  const iTekst = tb ? tb.kolumny.findIndex((k) => /^(tekst|text|текст)/i.test(k)) : -1;
  const wiersze = tb ? tb.wiersze.filter((w) => String(w[iTekst] ?? '').trim()) : [];
  const strony = K.stronyKomiksu(p);
  const kadry = strony.flatMap((s) => (s.obiekty || []).filter((o) => o.kadr_nr != null));
  const zObrazem = kadry.filter((o) => o.zasob).length + strony.filter((s) => (s.obiekty || []).some((o) => o.type === 'image')).length;
  const dymki = strony.reduce((a, s) => a + (s.obiekty || []).filter((o) => o.dymek).length, 0);
  const stronScen = tb ? new Set(tb.wiersze.map((w) => w[0]).filter(Boolean)).size : 0;
  return { kwestii: wiersze.length, stronScen, postacie: karty(p, 'postacie'), miejsca: karty(p, 'miejsca'), stron: strony.length, kadrow: kadry.length, zObrazem, dymki, styl: p.komiks_ai?.styl || STYL_DOMYSLNY };
}

function miniatury(lista) {
  const w = el('span', { class: 'miniatury-komiksu' });
  for (const k of lista.slice(0, 6)) {
    const id = k.obraz ? poNazwie(stan.projekt, k.obraz) : null;
    const a = id ? adresZasobu(stan.projekt.zasoby[id]) : null;
    const m = a ? el('img', { src: a, alt: '' }) : el('span', { class: 'bez-obrazu', 'aria-hidden': 'true', tekst: (k.imie || k.nazwa || '?').slice(0, 1) });
    m.title = k.imie || k.nazwa;
    w.append(m);
  }
  return w;
}

const SEKCJE = ['przeglad', 'historia', 'postacie', 'obrazy', 'dymki', 'gotowe'];
const IKONY = { przeglad: 'komiks', historia: 'tabela', postacie: 'uzytkownik', obrazy: 'kadry', dymki: 'dymek', gotowe: 'oko' };

let biezaca = 'przeglad';
let zamknijSekcje = null; // zapis bieżącej sekcji (scenariusz) przy zmianie sekcji i zamknięciu studia
const domknijSekcje = async () => { const z = zamknijSekcje; zamknijSekcje = null; await z?.(); };

// Otwiera studio na sekcji (domyślnie Przegląd – tam są wszystkie kroki).
export async function oknoKomiksu(sekcja = null, opcje = {}) {
  if (!K.wKomiksie()) return;
  let dlg = $('#dlg-komiks');
  if (!dlg) {
    dlg = el('dialog', { id: 'dlg-komiks', class: 'okno-komiksu studio-komiksu' });
    document.body.append(dlg);
    dlg.addEventListener('close', domknijSekcje); // Esc i zamknięcie bez przycisku
  }
  // zaznaczony kadr – dla „Z zaznaczonego kadru” w stylu (karty postaci)
  const zaznaczony = edytor.canvas?.getActiveObject() || null;
  edytor.canvas?.discardActiveObject();
  const menu = el('nav', { class: 'menu-studia', 'aria-label': t('komiksOkno.tytul') });
  const tresc = el('div', { class: 'tresc-studia' });
  const zamknij = el('button', { type: 'button', class: 'przycisk glowny', value: 'zamknij', tekst: t('komiks.gotowe') });
  zamknij.addEventListener('click', async () => { await domknijSekcje(); dlg.close('zamknij'); });
  // tryb i format (#468) – widoczne zawsze, klik prowadzi do Przeglądu, gdzie się je zmienia
  const trybStudia = el('button', { type: 'button', class: 'przycisk maly tryb-studia', 'data-krok-akcja': 'tryb', title: t('komiksOkno.trybZmien') });
  trybStudia.addEventListener('click', () => pokaz('przeglad'));
  const f = el('div', { class: 'formularz-studia' },
    el('header', { class: 'gora-studia' }, el('h2', { tekst: t('komiksOkno.tytul') }), el('span', { class: 'ciche nazwa-komiksu', tekst: stan.projekt.nazwa || '' }), trybStudia, zamknij),
    el('div', { class: 'cialo-studia' }, menu, tresc));
  dlg.replaceChildren(f);

  const wykonaj = (fn) => async () => { await domknijSekcje(); dlg.close(); fn(); };
  const przyciskAkcji = ([tekst, ikonaN, fn, glowny, akcja]) => {
    const b = el('button', { type: 'button', class: `przycisk${glowny ? ' glowny' : ''}`, 'data-krok-akcja': akcja });
    b.innerHTML = `${ikona(ikonaN)}<span></span>`;
    b.querySelector('span').textContent = tekst;
    b.addEventListener('click', fn);
    return b;
  };
  const rysujMenu = () => {
    trybStudia.textContent = t('komiksOkno.trybNaglowek', { tryb: opisTrybu() });
    const s = stanKomiksu();
    const znaczniki = {
      przeglad: '',
      historia: s.kwestii ? t('komiksOkno.znacznikHistoria', { kwestii: s.kwestii }) : '',
      postacie: s.postacie.length || s.miejsca.length ? t('komiksOkno.znacznikPostacie', { postaci: s.postacie.length, miejsc: s.miejsca.length }) : '',
      obrazy: s.kadrow ? `${s.zObrazem}/${s.kadrow}` : '',
      dymki: s.dymki ? String(s.dymki) : '',
      gotowe: '',
    };
    menu.replaceChildren(...SEKCJE.map((id) => {
      const b = el('button', { type: 'button', class: 'pozycja-studia', 'data-sekcja': id, ...(id === 'historia' ? { 'data-krok-akcja': 'scenariusz' } : id === 'postacie' ? { 'data-krok-akcja': 'postacie' } : {}) });
      b.innerHTML = `${ikona(IKONY[id])}<span class="nazwa"></span><span class="znacznik-studia"></span>`;
      b.querySelector('.nazwa').textContent = t(`komiksOkno.sekcja_${id}`);
      b.querySelector('.znacznik-studia').textContent = znaczniki[id];
      if (id === biezaca) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => pokaz(id));
      return b;
    }));
  };

  const przeglad = () => {
    const s = stanKomiksu();
    const krok = (nr, tytul, opis, stanTekst, przyciski, dodatek = null) => el('li', { class: 'krok-komiksu', 'data-krok': String(nr) },
      el('span', { class: 'nr-kroku', 'aria-hidden': 'true', tekst: String(nr) }),
      el('div', { class: 'tresc-kroku' }, el('h3', { tekst: tytul }), el('p', { class: 'ciche', tekst: opis }), stanTekst ? el('p', { class: 'stan-kroku', tekst: stanTekst }) : null, dodatek,
        el('div', { class: 'przyciski-kroku' }, ...przyciski.map(przyciskAkcji))));
    return [el('p', { class: 'ciche', tekst: t('komiksOkno.opis') }), blokTrybu({ poZmianie: rysujMenu }), el('ol', { class: 'kroki-komiksu' },
      krok(1, t('komiksOkno.historia'), t('komiksOkno.historiaOpis'),
        s.kwestii ? t('komiksOkno.historiaStan', { kwestii: s.kwestii, stron: s.stronScen }) : t('komiksOkno.historiaBrak'),
        [[t('komiksOkno.scenariusz'), 'tabela', () => pokaz('historia'), !s.kwestii, 'scenariusz-przeglad'], [t('komiksOkno.scenariuszAi'), 'iskry', wykonaj(() => K.oknoScenariuszaAi()), false, 'scenariusz-ai']]),
      krok(2, t('komiksOkno.postacie'), t('komiksOkno.postacieOpis'),
        s.postacie.length || s.miejsca.length ? t('komiksOkno.postacieStan', { postaci: s.postacie.length, miejsc: s.miejsca.length, styl: t(`komiks.styl_${s.styl}`) }) : t('komiksOkno.postacieBrak'),
        [[t('komiksOkno.postacieOtworz'), 'uzytkownik', () => pokaz('postacie'), false, 'postacie-przeglad']], miniatury([...s.postacie, ...s.miejsca])),
      ...obrazyDymkiGotowe(s, true))];
  };
  // Kroki 3–5: w przeglądzie i każdy w swojej sekcji.
  const obrazyDymkiGotowe = (s, wszystkie, tylko = null) => {
    // Ręczny – układ kadrów, rysowanie w kadrach i wgranie stron; tryby rozkładane – ujęcia w scenariuszu, potem Strony (#471)
    const reczny = K.trybKomiksu() === 'swobodny';
    const kroki = [
      ['obrazy', 3, t('komiksOkno.obrazy'), t(reczny ? 'komiksOkno.obrazyOpis' : 'komiksOkno.obrazyOpisAuto'), t('komiksOkno.obrazyStan', { zObrazem: s.zObrazem, kadrow: s.kadrow, stron: s.stron }),
        reczny ? [[t('komiksOkno.uklad'), 'kadry', wykonaj(() => K.oknoKadrow()), false, 'kadry'], [t('komiksOkno.rysuj'), 'iskry', wykonaj(() => K.oknoRysujKadry()), false, 'rysuj'], [t('komiksOkno.wgraj'), 'obraz', wykonaj(() => K.wybierzStrony()), false, 'wgraj']]
          : [[t('komiksOkno.ujeciaWScenariuszu'), 'tabela', () => pokaz('historia'), false, 'ujecia-scenariusz'], [t('komiksOkno.sekcja_obrazy'), 'kadry', () => pokaz('obrazy'), false, 'strony']]],
      ['dymki', 4, t('komiksOkno.dymki'), t('komiksOkno.dymkiOpis'), s.dymki ? t('komiksOkno.dymkiStan', { dymki: s.dymki }) : t('komiksOkno.dymkiBrak'),
        [[t('komiks.ustawDymki'), 'dymek', wykonaj(() => K.ustawDymkiZWyborem()), Boolean(s.kwestii) && !s.dymki, 'dymki']]],
      ['gotowe', 5, t('komiksOkno.gotowe'), t('komiksOkno.gotoweOpis'), '',
        [[t('komiksOkno.podglad'), 'oko', wykonaj(() => document.querySelector('[data-akcja="podglad"]')?.click()), false, 'podglad'], [t('komiksOkno.pdf'), 'pdf', wykonaj(() => document.querySelector('[data-akcja="pdf"]')?.click()), false, 'pdf'], [t('pasekNarzedzi.komiksWebtoon'), 'pobierz', wykonaj(() => K.eksportWebtoon()), false, 'webtoon']]],
    ].filter(([id]) => wszystkie || id === tylko);
    return kroki.map(([, nr, tytul, opis, stanTekst, przyciski]) => el('li', { class: 'krok-komiksu', 'data-krok': String(nr) },
      el('span', { class: 'nr-kroku', 'aria-hidden': 'true', tekst: String(nr) }),
      el('div', { class: 'tresc-kroku' }, el('h3', { tekst: tytul }), el('p', { class: 'ciche', tekst: opis }), stanTekst ? el('p', { class: 'stan-kroku', tekst: stanTekst }) : null,
        el('div', { class: 'przyciski-kroku' }, ...przyciski.map(przyciskAkcji)))));
  };
  // Podgląd stron komiksu w sekcji „Kadry i obrazy” – miniatury stron, klik przechodzi do strony.
  const stronyKomiksu = () => {
    const strony = K.stronyKomiksu(stan.projekt);
    const siatka = el('div', { class: 'strony-studia' });
    strony.forEach((s, i) => {
      const m = stan.miniatury?.get(s.id);
      const b = el('button', { type: 'button', class: 'strona-studia', 'data-strona-komiksu': String(i + 1) },
        m ? el('img', { src: m, alt: '' }) : el('span', { class: 'bez-obrazu', 'aria-hidden': 'true', tekst: String(i + 1) }),
        el('span', { tekst: t('scenariusz.strona', { nr: i + 1 }) }));
      b.addEventListener('click', wykonaj(() => window.seriodruk?.przejdzDoStrony(stan.projekt.strony.indexOf(s))));
      siatka.append(b);
    });
    return strony.length ? siatka : null;
  };

  async function pokaz(id, { doKadru = null } = {}) {
    await domknijSekcje();
    biezaca = id;
    rysujMenu();
    tresc.replaceChildren();
    tresc.dataset.sekcjaTresc = id;
    tresc.scrollTop = 0;
    const s = stanKomiksu();
    if (id === 'przeglad') tresc.append(el('h3', { class: 'tytul-sekcji', tekst: t('komiksOkno.sekcja_przeglad') }), ...przeglad());
    else if (id === 'historia') {
      tresc.append(el('div', { class: 'naglowek-sekcji' }, el('h3', { class: 'tytul-sekcji', tekst: t('scenariusz.tytul') }),
        el('div', { class: 'przyciski-kroku' }, przyciskAkcji([t('komiksOkno.scenariuszAi'), 'iskry', wykonaj(() => K.oknoScenariuszaAi()), false, 'scenariusz-ai']),
          przyciskAkcji([t('scenariusz.tabela'), 'tabela', wykonaj(() => K.otworzScenariusz()), false, 'scenariusz-tabela']))));
      const kontener = el('div', { class: 'scenariusz-studio' });
      tresc.append(kontener);
      const ed = await edytorScenariusza(kontener, { poZmianie: rysujMenu, doKadru, rysujStrone: (nr) => wykonaj(() => rysujStroneKomiksu(nr))() });
      zamknijSekcje = ed.zapisz;
    } else if (id === 'postacie') {
      const kontener = el('div', { class: 'postacie-studio' });
      tresc.append(kontener);
      postacieW(kontener, { zaznaczony, poZmianie: rysujMenu });
    } else {
      tresc.append(el('h3', { class: 'tytul-sekcji', tekst: t(`komiksOkno.sekcja_${id}`) }));
      // Kadry i obrazy (#451): najpierw ujęcia (galeria), niżej druga droga – najpierw układ kadrów, potem obrazy w ramkach.
      // Strony (#471): tylko układanie ujęć; „inna droga” (kadry, potem obrazy w ramkach) – w trybie ręcznym
      const reczny = K.trybKomiksu() === 'swobodny';
      if (id === 'obrazy') {
        const galeria = el('div', { class: 'ujecia-studio' });
        tresc.append(galeria);
        if (reczny) tresc.append(el('h4', { class: 'inna-droga', tekst: t('komiksOkno.innaDroga') }));
        galeriaUjec(galeria, { poZmianie: rysujMenu, zamknijStudio: () => dlg.close(), otworzKarte: (st, kadr) => pokaz('historia', { doKadru: `${st}/${kadr}` }) });
      }
      if (id !== 'obrazy' || reczny) tresc.append(el('ol', { class: 'kroki-komiksu' }, ...obrazyDymkiGotowe(s, false, id)));
      if (id === 'dymki') tresc.append(blokWygladuDymkow({ poZmianie: rysujMenu })); // wygląd wszystkich dymków (#473)
      if (id === 'obrazy') { const st = stronyKomiksu(); if (st) tresc.append(st); }
    }
    braKluczaAi();
  }
  // Bez klucza Gemini przyciski AI wyszarzone, z informacją (uwaga F3).
  const braKluczaAi = () => import('./sejf-ai.js').then(({ maKluczGemini }) => maKluczGemini()).then((ma) => {
    if (ma) return;
    for (const b of dlg.querySelectorAll('[data-krok-akcja="scenariusz-ai"]')) { b.disabled = true; b.title = t('aiMenu.brakKluczaOpis'); }
    if (!tresc.querySelector('.uwaga-ai') && tresc.querySelector('[data-krok-akcja="scenariusz-ai"]')) tresc.prepend(el('p', { class: 'uwaga-ai', tekst: t('aiMenu.brakKluczaOpis') }));
  });

  dlg.returnValue = '';
  if (!dlg.open) dlg.showModal();
  await pokaz(SEKCJE.includes(sekcja) ? sekcja : 'przeglad', opcje); // opcje.doKadru – karta ujęcia w scenariuszu (#472)
}

// „Narysuj kadry tej strony” ze scenariusza: przejście do strony komiksu i okno rysowania.
async function rysujStroneKomiksu(nr) {
  const s = K.stronaZeScenariusza(nr);
  if (s) await window.seriodruk?.przejdzDoStrony(stan.projekt.strony.indexOf(s));
  K.oknoRysujKadry();
}
