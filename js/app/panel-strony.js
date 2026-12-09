// Panel właściwości, gdy nic nie jest zaznaczone: ustawienia strony albo wzorca. Do tego lista pól, które można wstawić w tekst.

import { wymiaryFormatu, stronyZWzorcem, tloStrony, WZORCE_Z_SEKCJI, stronySekcji, normalizujWydruk } from '../projekt.js';
import { bokStrony, rozwin, tabelaSerii, tabeleSerii } from '../serie.js';
import { typSekcji } from '../typ-sekcji.js';
import { panelPolaczen } from './skladanka-narzedzia.js';
import { maElementyDoWklejenia, wklejElementy } from './schowek-okno.js';
import { POLA_DOKUMENTU, WSZYSTKIE_POLA_DOKUMENTU, nazwaPola } from '../pola.js';
import { wybranyJezyk } from '../jezyk.js';
import { etykietaFormatu } from './formaty-opcje.js';
import { $ } from '../ui.js';
import { ikona } from '../ikony.js';
import { liczba, stan, biezacyWzorzec, biezacaSekcja, biezacaStrona, edytor, tenSamRozmiar, jednaStrona } from './kontekst.js';
import { zapiszBiezacyCel, zaladujCel, zaplanujZapis } from './zapis.js';
import { panel, dane } from './skladniki.js';
import { renderujListe, przeniesStroneDoSekcji } from './lista-stron.js';
import { otworzUstawieniaSekcji } from './sekcje.js';
import { OPRAWY } from '../okladka.js';
import { opisTrybu } from './komiks-tryb.js';
import { t as tt } from '../jezyk.js';

function opisMarginesow(wydruk, rozkladowki) {
  const m = wydruk.marginesy;
  if (m.gora === m.dol && m.dol === m.wewnetrzny && m.wewnetrzny === m.zewnetrzny) return tt('panelStrony.marginesyMm', { liczba: liczba(m.gora) });
  const [a, b] = rozkladowki ? ['wewn.', 'zewn.'] : ['lewy', 'prawy'];
  return tt('panelStrony.marginesyGoraDolMm', { liczba: liczba(m.gora), liczba2: liczba(m.dol), a, liczba3: liczba(m.wewnetrzny), b, liczba4: liczba(m.zewnetrzny) });
}

export function nazwaFormatu(w, pelny = false, rozkladowki = false) {
  const standard = Boolean(wymiaryFormatu(w.format));
  const orient = standard && w.szerokosc_mm > w.wysokosc_mm ? ' poziomo' : '';
  if (!pelny) return standard ? `${etykietaFormatu(w.format)}${orient}` : `${liczba(w.szerokosc_mm)}×${liczba(w.wysokosc_mm)} mm`;
  return tt('panelStrony.mmSpadMm', { x: standard ? `${etykietaFormatu(w.format)}${orient}` : tt('panelStrony.formatWlasny'), liczba: liczba(w.szerokosc_mm), liczba2: liczba(w.wysokosc_mm), liczba3: liczba(w.spad_mm), opisMarginesow: opisMarginesow(w, rozkladowki) });
}

// Strona sama w rozkładówce (pierwsza albo ostatnia, np. pierwsza strona bloku) – przełącznik niczego na niej nie zmienia.
export function stronaBezPary() {
  if (stan.tryb === 'wzorzec' || !biezacaStrona()) return false;
  const egz = rozwin(stan.projekt).pierwszy.get(biezacaStrona().id);
  return Boolean(egz?.bok) && (!egz.sasiad || egz.sasiad.pusta);
}

export function odswiezPasekEdytora() {
  const wz = stan.tryb === 'wzorzec';
  // Przycisk „rozkładówka / jedna strona” – tylko w sekcji z rozkładówkami (#148).
  const przRozk = $('#przycisk-rozkladowka');
  if (przRozk) {
    const rozk = !wz && biezacaSekcja()?.uklad === 'rozkladowki';
    przRozk.hidden = !rozk;
    if (rozk) {
      const jedna = jednaStrona();
      const bezPary = stronaBezPary();
      przRozk.setAttribute('aria-pressed', String(!jedna));
      przRozk.classList.toggle('bez-pary', bezPary);
      przRozk.title = bezPary ? tt('panelStrony.stronaBezPary') : jedna ? tt('panelStrony.pokazCalaRozkladowke') : tt('panelStrony.pokazJednaStrone');
      przRozk.setAttribute('aria-label', przRozk.title);
      przRozk.innerHTML = ikona(jedna ? 'rozkladowka' : 'jednaStrona', { rozmiar: 20 });
    }
  }
  document.body.classList.toggle('tryb-wzorca', wz);
  document.body.classList.toggle('w-skladance', !wz && typSekcji(biezacaSekcja()) === 'skladanka'); // narzędzia składanki (#233)
  document.body.classList.toggle('w-komiksie', !wz && typSekcji(biezacaSekcja()) === 'komiks'); // narzędzia komiksu (#364)
  // slajdy w trybie rozkładanym (#472): bez [Kadry] – wygląd slajdów wynika z trybu, układ – ze składania
  import('./komiks-narzedzia.js').then((K) => document.body.classList.toggle('komiks-bez-kadrow', K.bezOknaKadrow())).catch(() => {});
  // komiks książka + slajdy (#462): przełącznik Druk / Slajdy także w edytorze
  const grupaWersji = $('#edytor-wersja');
  if (grupaWersji) {
    const kk = stan.projekt?.komiks_kadry;
    grupaWersji.hidden = !(!wz && typSekcji(biezacaSekcja()) === 'komiks' && kk?.tryb === 'ksiazka-slajdy');
    // dwie sekcje (#467): wersja z sekcji bieżącej strony; jedna sekcja – z wyglądu kadrów
    const sek = biezacaSekcja();
    const slajdy = sek?.komiks_wersja === 'slajdy' || (!(stan.projekt?.sekcje || []).some((x) => x.komiks_wersja === 'slajdy') && kk?.wyglad === 'slajdy');
    for (const x of grupaWersji.querySelectorAll('button')) x.setAttribute('aria-pressed', String((x.dataset.akcja === 'edytor-slajdy') === slajdy));
  }
  $('#pasek-wzorca').hidden = !wz;
  if (wz) {
    const w = biezacyWzorzec();
    const n = stronyZWzorcem(stan.projekt, w.id).length;
    $('#pasek-wzorca-tekst').textContent = tt('panelStrony.edytujeszWzorzec', { nazwa: w.nazwa, x: n ? tt('panelStrony.widocznyNa', { n, x: n === 1 ? tt('panelStrony.stronie') : tt('panelStrony.stronach') }) : tt('panelStrony.nieuzywany') });
    $('#opis-formatu').textContent = tt('panelStrony.wzorzec2', { liczba: liczba(w.wydruk.szerokosc_mm), liczba2: liczba(w.wydruk.wysokosc_mm) });
  } else {
    const sek = biezacaSekcja();
    const bok = bokStrony(biezacaStrona(), rozwin(stan.projekt));
    $('#opis-formatu').textContent = `${sek.nazwa} · ${nazwaFormatu(sek.wydruk)}${bok ? ` · ${bok}` : ''}`;
  }
  $('#przycisk-format').disabled = wz;
}

// ---------- Pola: co można wstawić i co jest znane na otwartej stronie ----------

const POLA_USTAWIEN = new Set(['projekt', 'format', 'oprawa', 'grzbiet', 'stron_bloku', 'papier', 'rok_kalendarza']);
export const NAZWY_POL_DOKUMENTU = WSZYSTKIE_POLA_DOKUMENTU;

// Tabela, z której strona bierze dane (przez swoją serię), albo null.
export function tabelaStrony(strona) {
  const seria = stan.projekt.serie.find((s) => s.id === strona?.seria);
  return seria ? tabelaSerii(stan.projekt, seria) : null;
}

// Wszystkie tabele serii strony: główna i dodatkowe (albo pusta lista).
export function tabeleStrony(strona) {
  const seria = stan.projekt.serie.find((s) => s.id === strona?.seria);
  return seria ? tabeleSerii(stan.projekt, seria) : [];
}

// Grupy do listy „Wstaw pole”: najpierw tabele bieżącej strony (główna, potem dodatkowe),
// dalej pozostałe, na końcu pola dokumentu. Pole z tabeli dodatkowej wstawia się z nazwą
// tabeli („Tygodnie.haslo”), żeby było jasne, skąd pochodzi.
export function polaDoWstawienia() {
  const { projekt } = stan;
  const wlasne = stan.tryb === 'strona' ? tabeleStrony(biezacaStrona()) : [];
  const [glowna, ...dodatkowe] = wlasne.length && tabelaStrony(biezacaStrona()) === wlasne[0] ? wlasne : [null, ...wlasne];
  const reszta = projekt.tabele.filter((t) => !wlasne.includes(t));
  return [
    ...(glowna ? [{ grupa: `Tabela tej strony: ${glowna.nazwa}`, pola: glowna.kolumny.map((k) => [k, '']) }] : []),
    ...dodatkowe.map((t) => ({ grupa: `Tabela dodatkowa serii: ${t.nazwa}`, pola: t.kolumny.map((k) => [`${t.nazwa}.${k}`, '']) })),
    ...reszta.map((t) => ({ grupa: `Tabela: ${t.nazwa}`, pola: t.kolumny.map((k) => [k, '']) })),
    // Pola z ustawień projektu osobną grupą (#209) – łatwo je znaleźć na liście.
    // Nazwy pól w języku aplikacji (#365): po angielsku {page}, po ukraińsku {номер} – działają tak samo jak {nr}.
    { grupa: 'Pola dokumentu', pola: POLA_DOKUMENTU.filter(([n]) => !POLA_USTAWIEN.has(n)).map(([n, o]) => [nazwaPola(n, wybranyJezyk()), o]) },
    { grupa: 'Z ustawień projektu', pola: POLA_DOKUMENTU.filter(([n]) => POLA_USTAWIEN.has(n)).map(([n, o]) => [nazwaPola(n, wybranyJezyk()), o]) },
  ];
}

// ---------- Panel: strona i wzorzec ----------

export function nazwyWzorcow(ids) {
  const nazwy = stan.projekt.wzorce.filter((w) => ids.includes(w.id)).map((w) => w.nazwa);
  return nazwy.length ? nazwy.join(', ') : 'bez wzorców';
}

export async function poZmianieWzorcowStrony(strona) {
  zapiszBiezacyCel();
  stan.miniatury.delete(strona.id);
  await zaladujCel();
  panel.zbuduj();
  zaplanujZapis();
}

export function panelStrony(p) {
  const { projekt } = stan;
  const strona = biezacaStrona();
  const sekcja = biezacaSekcja();
  const bok = bokStrony(strona, rozwin(projekt));
  const s = p.sekcja(tt('panelStrony.strona'));
  s.append(p.tekst(tt('panelStrony.nazwaStrony'), () => strona.nazwa, (v) => {
    strona.nazwa = v || strona.nazwa;
    renderujListe();
    zaplanujZapis();
  }, true, false));

  const sel = p.wybor(tt('panelStrony.sekcja'), projekt.sekcje.map((x) => [x.id, x.nazwa]), () => strona.sekcja, (v) => przeniesStroneDoSekcji(strona, v));
  sel.classList.add('szeroki');
  s.append(sel);

  // Folia (#213): tło „przezroczyste” – próbka biała; zmiana koloru da kolor nadrukowany na folii.
  s.append(p.kolor(tt('panelStrony.tlo'), () => (edytor.tloAktywnej === 'transparent' ? '#ffffff' : edytor.tloAktywnej), (v) => edytor.ustawTlo(v), { bezZatwierdzania: true }));
  if (sekcja.podloze?.rodzaj) s.append(p.wskazowka(sekcja.podloze.rodzaj === 'folia' ? tt('panelStrony.podlozeSekcjiPrzezroczystaFolia') : tt('panelStrony.podlozeSekcjiKolorowyPapier')));
  if (strona.tlo) {
    s.append(p.akcje([['cofnij', sekcja.podloze?.rodzaj ? 'Tło z wzorca / podłoża' : 'Tło z wzorca', () => {
      edytor.ustawTlo(tloStrony(projekt, { ...strona, tlo: null }));
      strona.tlo = null;
      panel.zbuduj();
    }]]));
  }

  if (maElementyDoWklejenia()) {
    s.append(p.akcje([['wklej', 'Wklej skopiowane elementy', () => wklejElementy()]]));
  }
  // Składanka (#235): połączenia całej sekcji.
  if (typSekcji(sekcja) === 'skladanka') panelPolaczen(p, { przejdz: (idS, idO) => window.seriodruk?.oknoKontroli?.zrodlo.pokaz(idS, idO) });

  // Seria: powielanie strony według tabeli albo zadaną liczbę razy.
  const se = p.sekcja(tt('panelStrony.seriaPowielanie'));
  const seria = projekt.serie.find((x) => x.id === strona.seria);
  const wyborSerii = p.wybor(tt('panelStrony.seria'), [['', tt('panelStrony.brakStronaPojedyncza')], ...projekt.serie.map((x) => [x.id, x.nazwa]), ['+', tt('panelStrony.nowaSeria')]], () => strona.seria || '', async (v) => {
    const nowa = v === '+' ? dane.nowaSeria() : null;
    if (v === '') delete strona.seria; else strona.seria = nowa ? nowa.id : v;
    zapiszBiezacyCel();
    stan.miniatury.clear();
    await zaladujCel();
    panel.zbuduj();
    zaplanujZapis();
    if (nowa) dane.otworzSerie(nowa.id);
  });
  wyborSerii.classList.add('szeroki');
  se.append(wyborSerii);
  if (seria) {
    se.append(p.wskazowka(dane.opisSerii(seria)));
    const braki = dane.brakiSerii(seria);
    if (braki) se.append(p.wskazowka(braki, true));
    se.append(p.akcje([['suwaki', 'Ustawienia serii', () => dane.otworzSerie(seria.id)], ['dane', 'Dane', () => dane.otworz(seria.tabela)]]));
  } else {
    se.append(p.wskazowka(tt('panelStrony.stronyZTaSama')));
  }

  if (projekt.wzorce.length) {
    const w = p.sekcja(tt('panelStrony.wzorce'));
    const tryb = p.wybor(tt('panelStrony.wzorceNaTejStronie'), [
      ['sekcja', tt('panelStrony.jakWSekcji', { nazwyWzorcow: nazwyWzorcow(sekcja.wzorce) })],
      ['wlasne', tt('panelStrony.wlasnyWybor')],
    ], () => (strona.wzorce === WZORCE_Z_SEKCJI ? 'sekcja' : 'wlasne'), (v) => {
      strona.wzorce = v === 'sekcja' ? WZORCE_Z_SEKCJI : [...sekcja.wzorce];
      poZmianieWzorcowStrony(strona);
    });
    tryb.classList.add('szeroki');
    w.append(tryb);
    if (strona.wzorce !== WZORCE_Z_SEKCJI) {
      for (const wz of projekt.wzorce) {
        w.append(p.przelacznik(wz.nazwa, () => strona.wzorce.includes(wz.id), (v) => {
          strona.wzorce = v ? [...strona.wzorce, wz.id] : strona.wzorce.filter((id) => id !== wz.id);
          poZmianieWzorcowStrony(strona);
        }));
      }
    }
    w.append(p.akcje([['wzorzec', 'Wzorce stron…', () => document.querySelector('[data-akcja="wzorce"]')?.click()]]));
  }

  else {
    // Pusty stan (#164): skąd wiadomo, po co są wzorce – i jedno kliknięcie do galerii gotowych.
    const w = p.sekcja(tt('panelStrony.wzorce'));
    w.append(p.wskazowka(tt('panelStrony.numerStronyNaglowekStopka')));
    w.append(p.akcje([['wzorzec', 'Wybierz gotowy wzorzec…', () => document.querySelector('[data-akcja="wzorce"]')?.click()]]));
  }

  const f = p.sekcja(tt('panelStrony.sekcja2', { nazwa: sekcja.nazwa }));
  f.append(p.wskazowka(`${sekcja.uklad === 'rozkladowki' ? `Rozkładówki – to strona ${bok}. ` : ''}${nazwaFormatu(sekcja.wydruk, true, sekcja.uklad === 'rozkladowki')}`));
  if (edytor.rozkladowka) f.append(p.wskazowka(tt('panelStrony.obieStronyRozkladowkiEdytujesz')));
  const okl = sekcja.okladka?.wynik;
  if (okl) {
    // Okładka (#119): wynik przeliczenia – liczby, które drukarnia chce znać.
    const grzbiet = okl.grzbiet ? `grzbiet ${liczba(okl.grzbiet)} mm` : 'bez grzbietu';
    f.append(p.wskazowka(tt('panelStrony.okladkaCalaOkladkaMm', { toLowerCase: OPRAWY[sekcja.okladka.oprawa].split(' (')[0].toLowerCase(), grzbiet, liczba: liczba(okl.szerokosc), liczba2: liczba(okl.wysokosc), stron: okl.stron })));
  }
  // Szybka zamiana stron lewa ↔ prawa (zgłoszenie 19.11: „np. dodaję pojedynczą stronę” – reszta rozkładówek się
  // przesuwa): to samo co „Pierwsza strona sekcji” w ustawieniach, jednym kliknięciem; Cofnij przywraca.
  if (sekcja.uklad === 'rozkladowki') {
    f.append(p.przelacznik(tt('panelStrony.zacznijSekcjeOdLewej'), () => sekcja.pierwsza === 'lewa', async (v) => {
      zapiszBiezacyCel();
      sekcja.pierwsza = v ? 'lewa' : 'prawa';
      stan.miniatury.clear();
      await zaladujCel();
      renderujListe();
      p.zbuduj();
      zaplanujZapis();
    }));
  }
  // Komiks (#470): tryb należy do sekcji komiksu – tu widać, jaki jest; zmienia się w studiu (Przegląd)
  if (typSekcji(sekcja) === 'komiks') {
    const w = p.wskazowka(tt('panelStrony.komiksTryb', { tryb: opisTrybu(projekt) }));
    w.dataset.trybSekcji = '';
    f.append(w, p.akcje([['komiks', tt('panelStrony.komiksTrybZmien'), async () => (await import('./komiks-okno.js')).oknoKomiksu('przeglad')]]));
  }
  f.append(p.akcje([['format', okl ? 'Ustawienia okładki' : 'Ustawienia sekcji', () => otworzUstawieniaSekcji(sekcja.id)]]));

  p.legendaProwadnic(Boolean(bok));
}

export function panelWzorca(p) {
  const { projekt } = stan;
  const w = biezacyWzorzec();
  const s = p.sekcja(tt('panelStrony.wzorzec'));
  s.append(p.tekst(tt('panelStrony.nazwaWzorca'), () => w.nazwa, (v) => {
    w.nazwa = v || w.nazwa;
    renderujListe();
    odswiezPasekEdytora();
    zaplanujZapis();
  }, true, false));
  s.append(p.kolor(tt('panelStrony.tloStron'), () => edytor.tloAktywnej, (v) => edytor.ustawTlo(v), { bezZatwierdzania: true }));
  s.append(p.wskazowka(tt('panelStrony.bialeTloZnaczyBez')));
  s.append(p.przelacznik(tt('panelStrony.odbijajLustrzanieNaLewych'), () => w.lustro, (v) => {
    w.lustro = v;
    for (const st of stronyZWzorcem(projekt, w.id)) stan.miniatury.delete(st.id);
    zaplanujZapis();
  }));
  s.append(p.wskazowka(tt('panelStrony.elementyWzorcaLezaPod')));

  const u = p.sekcja(tt('panelStrony.gdzieJestUzywany'));
  for (const sek of projekt.sekcje) {
    const inny = tenSamRozmiar(sek.wydruk, w.wydruk) ? '' : ' – inny rozmiar';
    u.append(p.przelacznik(tt('panelStrony.sekcja3', { nazwa: sek.nazwa, inny }), () => sek.wzorce.includes(w.id), (v) => {
      sek.wzorce = v ? [...sek.wzorce, w.id] : sek.wzorce.filter((id) => id !== w.id);
      for (const st of stronySekcji(projekt, sek)) stan.miniatury.delete(st.id);
      odswiezPasekEdytora();
      renderujListe();
      zaplanujZapis();
    }));
  }
  u.append(p.wskazowka(tt('panelStrony.stronaMozeMiecKilka')));

  const r = p.sekcja(tt('panelStrony.rozmiar'));
  r.append(p.wskazowka(nazwaFormatu(w.wydruk, true)));
  const dopasuj = p.wybor(tt('panelStrony.ustawRozmiarJakW'), [['', tt('panelStrony.wybierzSekcje')], ...projekt.sekcje.map((x) => [x.id, x.nazwa])], () => '', async (v) => {
    const sek = projekt.sekcje.find((x) => x.id === v);
    if (!sek) return;
    zapiszBiezacyCel();
    w.wydruk = normalizujWydruk(sek.wydruk);
    await zaladujCel({ dopasuj: true });
    panel.zbuduj();
    zaplanujZapis();
  });
  dopasuj.classList.add('szeroki');
  r.append(dopasuj);

  const z = p.sekcja(tt('panelStrony.numerStronyIInne'));
  const lista = document.createElement('ul');
  lista.className = 'lista-zmiennych szeroki';
  lista.innerHTML = [
    ['{nr}', 'numer strony (według numeracji sekcji)'],
    ['{nr_w_sekcji}', 'kolejny numer strony w jej sekcji'],
    ['{liczba_stron}', 'najwyższy numer strony'],
    ['{sekcja}', 'nazwa sekcji'],
    ['{strona}', 'nazwa strony'],
  ].map(([k, o]) => `<li><code>${k}</code> ${o}</li>`).join('');
  z.append(p.wskazowka('Wpisz w dowolnym tekście wzorca, np. „Strona {nr} z {liczba_stron}”. Na stronach pojawi się właściwa wartość.'), lista);

  p.legendaProwadnic();
}
