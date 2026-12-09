// Okno „Eksport do PDF”: zakres stron, jakość, spady i podział na pliki.

import { uzyteKoloryDruku, trybKolorow, trybyWSekcjach, TRYBY_KOLOROW } from './kolory-druku.js';
import { $, pobierz, powiadom, potwierdz } from './ui.js';
import { powazna, najpierwPowazne } from './kontrola-powaga.js';
import { rozwin } from './serie.js';
import { sprawdzProjekt } from './kontrola.js';
import { sprawdzMieszczenie } from './kontrola-skladu.js';
import { eksportujPdf, wybierzEgzemplarze, planPlikow, JAKOSCI_PDF, Przerwano } from './eksport.js';
import { wypelnijSekcje, wybraneSekcje, uwagaZakresu } from './zakres-eksportu.js';
import { WARUNKI_DRUKU } from './profil-icc.js';
import { postep } from './postep.js';
import * as chmura from './chmura.js';
import { planImpozycji, opisPlanu } from './impozycja.js';
import { t as tt } from './jezyk.js';

export class OknoPdf {
  // projekt() → bieżący projekt, sekcja() → bieżąca sekcja, przedEksportem() –
  // zapisuje to, co jest na płótnie, do projektu.
  // wersjeKomiksu() → { slajdy: id sekcji slajdów, druk: czy jest wersja druku } albo null (#468, #470).
  constructor({ projekt, sekcja, przedEksportem, wersjeKomiksu = () => null }) {
    this.zrodlo = { projekt, sekcja, przedEksportem, wersjeKomiksu };
    this.okno = $('#dlg-pdf');
    this.f = $('#form-pdf');
    this.trwa = false;
    this.przerwane = false;
    this.f.elements.dpi.replaceChildren(...JAKOSCI_PDF.map((j) => new Option(j.opis, j.dpi, j.dpi === 300, j.dpi === 300)));
    this.f.addEventListener('input', (e) => {
      // Plik bez czcionek w środku (obrazy stron, tekst na krzywe): pliki czcionek dołączają się do pobrania,
      // chyba że to pole zostało już przestawione ręcznie.
      const el = this.f.elements;
      if (e.target === el.czcionki) this.czcionkiRecznie = true;
      if (e.target === el.nawigacja) this.nawigacjaRecznie = true;
      else if (!this.czcionkiRecznie && (e.target === el.tryb || e.target === el.krzywe)) el.czcionki.checked = el.tryb.value === 'obraz' || el.krzywe.checked;
      if (e.target === el.wersjaKomiksu) this.ustawWersjeKomiksu(el.wersjaKomiksu.value);
      else if (e.target === el.zakres || e.target.name === 'sekcje_eksportu') this.dopasujWersjeKomiksu();
      this.odswiez();
    });
    // Profil od drukarni: plik .icc wczytany z dysku (zostaje w pamięci okna, nie w projekcie).
    this.profilWlasny = null;
    $('#pdf-wybierz-profil').addEventListener('click', () => $('#pdf-plik-profilu').click());
    $('#pdf-plik-profilu').addEventListener('change', async (e) => {
      const plik = e.target.files[0]; e.target.value = '';
      if (!plik) return;
      this.profilWlasny = { nazwa: plik.name, bajty: new Uint8Array(await plik.arrayBuffer()) };
      this.odswiez();
    });
    this.f.addEventListener('submit', (e) => { e.preventDefault(); this.eksportuj(); });
    $('#pdf-anuluj').addEventListener('click', () => this.zamknij());
    $('#pdf-zamknij').addEventListener('click', () => this.zamknij());
    this.okno.addEventListener('cancel', (e) => { if (this.trwa) { e.preventDefault(); this.przerwane = true; } });
  }

  otworz() {
    this.zrodlo.przedEksportem();
    this.ciag = rozwin(this.zrodlo.projekt());
    const ile = this.ciag.egzemplarze.length;
    // Zakres (#312): wybrane sekcje (na start – bieżąca) i strony jak w Wordzie (na start – wszystkie).
    wypelnijSekcje($('#pdf-lista-sekcji'), this.zrodlo.projekt(), this.ciag, [this.zrodlo.sekcja()?.id].filter(Boolean));
    // Komiks w dwóch wersjach (#468): skrót „Wersja komiksu” – na start wersja bieżącej sekcji.
    const slajdy = this.sekcjaSlajdow();
    $('#pdf-pole-wersja').hidden = !slajdy;
    if (slajdy) this.ustawWersjeKomiksu(this.zrodlo.sekcja()?.id === slajdy.id || !this.zrodlo.wersjeKomiksu()?.druk ? 'slajdy' : 'druk');
    if (!this.f.elements.strony.value.trim()) this.f.elements.strony.value = ile > 1 ? `1-${ile}` : '1';
    $('#pdf-komunikat').textContent = '';
    // Rzeczy do sprawdzenia przed drukiem – nie blokują eksportu.
    const blok = $('#pdf-uwagi');
    const pokazUwagi = (wszystkie) => {
      const uwagi = najpierwPowazne(wszystkie);
      const powazneIle = uwagi.filter(powazna).length;
      this.powazneUwagi = uwagi.filter(powazna); // eksport pyta o potwierdzenie (#420)
      blok.hidden = !uwagi.length;
      blok.open = uwagi.length > 0 && (uwagi.length <= 3 || powazneIle > 0);
      blok.classList.toggle('powazne', powazneIle > 0);
      blok.querySelector('summary').textContent = powazneIle ? tt('oknoPdf.wTymPowazne', { uwagiIle: uwagi.length, powazneIle }) : tt('oknoPdf.doSprawdzeniaPrzedDrukiem', { uwagiIle: uwagi.length });
      blok.querySelector('ul').replaceChildren(...uwagi.map((u) => Object.assign(document.createElement('li'), { textContent: u.opis, className: powazna(u) ? 'powazna' : '' })));
    };
    const uwagi = sprawdzProjekt(this.zrodlo.projekt(), this.ciag);
    pokazUwagi(uwagi);
    // Składka z ustawień sekcji (#120), gdy jakaś sekcja ją ma.
    const skl = this.zrodlo.projekt().sekcje.map((s) => Number(s.skladka)).find((k) => [4, 8, 16, 32].includes(k));
    if (skl) this.f.elements.skladka.value = String(skl);
    // Na telefonie ustawienia zaawansowane zwinięte (podsumowanie w nagłówku); na większym ekranie rozwinięte (#103).
    $('#pdf-zaawansowane').open = document.documentElement.dataset.urzadzenie !== 'telefon';
    this.odswiez();
    this.okno.showModal();
    // Teksty w ramkach na wszystkich powielonych stronach – to trwa chwilę, więc lista uzupełnia się po otwarciu okna.
    const nr = this.nrSprawdzenia = (this.nrSprawdzenia || 0) + 1;
    sprawdzMieszczenie(this.zrodlo.projekt(), this.ciag, { przerwij: () => nr !== this.nrSprawdzenia || !this.okno.open }).then((teksty) => {
      if (nr === this.nrSprawdzenia && this.okno.open && teksty.length) pokazUwagi([...uwagi, ...teksty]);
    });
  }

  // Sekcja slajdów komiksu, gdy skrót ma sens: slajdy już złożone i obok nich inne sekcje (druk, okładka…); inaczej null.
  sekcjaSlajdow() {
    const w = this.zrodlo.wersjeKomiksu();
    const lista = [...$('#pdf-lista-sekcji').querySelectorAll('input[name="sekcje_eksportu"]')].map((i) => i.value);
    const sl = w && lista.includes(w.slajdy) && lista.length > 1 ? this.zrodlo.projekt().sekcje.find((s) => s.id === w.slajdy) : null;
    if (!sl) return null;
    // tryb Slajdy: bez „Druk”, a „cały projekt” to slajdy z okładką
    const e = this.f.elements.wersjaKomiksu;
    e.querySelector('option[value="druk"]').hidden = !w.druk;
    e.querySelector('option[value="obie"]').textContent = tt(w.druk ? 'formPdf.wersjaObie' : 'formPdf.wersjaZOkladka');
    return sl;
  }
  // druk – wszystkie sekcje bez slajdów; slajdy – sama sekcja slajdów, do oglądania; obie – cały projekt.
  ustawWersjeKomiksu(wersja) {
    const e = this.f.elements;
    const sl = this.sekcjaSlajdow();
    if (!sl || !['druk', 'slajdy', 'obie'].includes(wersja)) return;
    e.wersjaKomiksu.value = wersja;
    e.zakres.value = wersja === 'obie' ? 'wszystko' : 'sekcje';
    for (const i of $('#pdf-lista-sekcji').querySelectorAll('input[name="sekcje_eksportu"]')) i.checked = wersja === 'slajdy' ? i.value === sl.id : i.value !== sl.id;
    if (wersja === 'slajdy') e.druk.value = 'podglad';
    this.odswiez();
  }
  // Zakres zmieniony ręcznie – skrót pokazuje pasującą wersję albo „Własny wybór sekcji”.
  dopasujWersjeKomiksu() {
    const e = this.f.elements;
    const sl = this.sekcjaSlajdow();
    if (!sl) return;
    const wybrane = new Set(wybraneSekcje($('#pdf-lista-sekcji')));
    const wszystkie = [...$('#pdf-lista-sekcji').querySelectorAll('input[name="sekcje_eksportu"]')].map((i) => i.value);
    const druk = wszystkie.filter((id) => id !== sl.id);
    e.wersjaKomiksu.value = e.zakres.value === 'wszystko' ? 'obie'
      : e.zakres.value !== 'sekcje' ? 'wlasne'
        : wybrane.size === 1 && wybrane.has(sl.id) ? 'slajdy'
          : !wybrane.has(sl.id) && druk.every((id) => wybrane.has(id)) && !e.wersjaKomiksu.querySelector('option[value="druk"]').hidden ? 'druk' : 'wlasne';
  }

  zamknij() {
    if (this.trwa) { this.przerwane = true; return; }
    this.okno.close();
  }

  opcje() {
    const e = this.f.elements;
    return {
      zakres: e.zakres.value,
      sekcje: wybraneSekcje($('#pdf-lista-sekcji')),
      strony: e.strony.value,
      tryb: e.tryb.value,
      krzywe: e.tryb.value === 'wektor' && e.krzywe.checked,
      cmyk: e.tryb.value === 'wektor' && e.cmyk.checked,
      pdfx: e.pdfx.value,
      profilWlasny: e.pdfx.value === 'wlasny' ? this.profilWlasny : null,
      // W pliku wektorowym: zdjęcia przez profil; w obrazach stron: cały obraz strony przez profil.
      zdjeciaCmyk: Boolean(e.pdfx.value) && e.zdjeciaCmyk.checked,
      dpi: Number(e.dpi.value),
      spad: e.druk.value === 'drukarnia',
      znaki: e.druk.value === 'drukarnia' ? 'sekcje' : false,
      podzial: e.podzial.value,
      ileStron: Number(e.ile.value),
      dolaczCzcionki: e.czcionki.checked,
      uszlachetnienia: e.uszlachetnienia.value,
      uklad: e.uklad.value,
      formatArkusza: e.formatArkusza.value,
      skladka: Number(e.skladka.value),
      pelzanie: Math.max(0, Number(String(e.pelzanie.value).replace(',', '.')) || 0),
      // Zakładki i linki: nie w PDF/X (plik dla drukarni) i nie na arkuszach broszury.
      nawigacja: e.nawigacja.checked && !e.pdfx.value && e.uklad.value === 'zwykly',
    };
  }

  odswiez() {
    const o = this.opcje();
    $('#pdf-pole-strony').hidden = o.zakres !== 'strony';
    $('#pdf-pole-sekcje').hidden = o.zakres !== 'sekcje';
    $('#pdf-pole-ile').hidden = o.podzial !== 'czesci';
    const wektor = o.tryb === 'wektor';
    $('#pdf-opcje-wektora').hidden = !wektor;
    $('#pdf-etykieta-dpi').textContent = wektor ? tt('oknoPdf.jakoscElementowZapisanychJako') : tt('oknoPdf.jakosc');
    $('#pdf-opis-trybu').textContent = wektor
      ? (o.krzywe
        ? tt('oknoPdf.tekstJestZamienionyNa')
        : tt('oknoPdf.tekstJestPrawdziwymTekstem'))
      : tt('oknoPdf.kazdaStronaJestJednym');
    // Kolory do druku (#127): uszlachetnienia i kolory dodatkowe – tylko w pliku wektorowym.
    const druk = uzyteKoloryDruku(this.zrodlo.projekt());
    const tryb = trybKolorow(this.zrodlo.projekt());
    $('#pdf-pole-uszl').hidden = !druk.uszlachetnienia.length;
    const opisKolorow = [
      druk.spoty.length ? tt('kod.pdf.spoty', { lista: druk.spoty.map((x) => x.nazwa).join(', ') }) : '',
      druk.uszlachetnienia.length ? `Uszlachetnienia: ${druk.uszlachetnienia.map((x) => tt('oknoPdf.plyta', { etykieta: x.etykieta, plyta: x.plyta })).join(', ')} – z nadrukiem, bez wybijania farby pod spodem.` : '',
      tryb === 'szarosc' ? 'Projekt w skali szarości: wszystko jedną czarną farbą, zdjęcia w odcieniach szarości.' : '',
      tryb === 'czb1' ? 'Projekt czarno-biały + 1 kolor: czerń i jedna płyta koloru dodatkowego, zdjęcia w odcieniach szarości.' : '',
      trybyWSekcjach(this.zrodlo.projekt()) ? tt('kod.pdf.sekcjeTryby', { lista: this.zrodlo.projekt().sekcje.filter((s) => s.tryb_kolorow).map((s) => `„${s.nazwa}” – ${tt(TRYBY_KOLOROW.find((x) => x.id === s.tryb_kolorow).nazwa).toLowerCase()}`).join(', ') }) : '',
    ].filter(Boolean).join(' ');
    $('#pdf-opis-kolorow').hidden = !opisKolorow;
    $('#pdf-opis-kolorow').textContent = opisKolorow;
    // Standard dla drukarni: co plik będzie zawierał, prostymi słowami.
    $('#pdf-pole-zdjecia').hidden = !o.pdfx;
    $('#pdf-etykieta-zdjecia').textContent = wektor ? tt('oknoPdf.zdjeciaTezWCmyk') : tt('oknoPdf.obrazyStronWCmyk');
    $('#pdf-pole-profil').hidden = o.pdfx !== 'wlasny';
    $('#pdf-nazwa-profilu').textContent = this.profilWlasny ? this.profilWlasny.nazwa : tt('oknoPdf.nieWybranoPliku');
    const opisPdfx = $('#pdf-opis-pdfx');
    opisPdfx.hidden = !o.pdfx;
    if (o.pdfx) {
      const papier = o.pdfx === 'wlasny' ? 'warunki druku z profilu drukarni' : `warunki druku: ${WARUNKI_DRUKU[o.pdfx].nazwa}`;
      const kolory = !wektor
        ? (o.zdjeciaCmyk
          ? 'Obrazy stron są przeliczone na CMYK przez ten profil. Czarny i szary tekst, kształty i cienie idą samą czarną farbą (także gdy leżą na zdjęciu) i są zapisane bez strat, więc litery są ostre; same zdjęcia – czterema farbami, jak wynika z profilu, jako JPEG. Plik jest większy niż zwykłe obrazy stron.'
          : 'Obrazy stron zostają w RGB z opisem sRGB – na farby drukarskie przeliczy je drukarnia według dołączonego profilu.')
        : `${o.cmyk ? 'Tekst i kształty są przeliczone na CMYK przez ten profil (czerń i szarości samą czarną farbą).' : 'Tekst i kształty zostają w RGB z opisem sRGB.'} ${o.zdjeciaCmyk ? 'Zdjęcia są przeliczone na CMYK przez ten profil, w rozdzielczości z pola „Jakość” (zdjęcia JPEG zostają JPEG-iem w czterech farbach, pozostałe obrazy bez strat) – plik będzie większy.' : 'Zdjęcia zostają w RGB z opisem sRGB – na farby przeliczy je drukarnia według dołączonego profilu (to zgodne z PDF/X-4).'}`;
      opisPdfx.textContent = tt('oknoPdf.plikPdfX4', { papier, kolory, x: o.pdfx === 'fogra39' ? tt('oknoPdf.profilPapieruPowlekanegoDodaje') : '' });
    }
    // Układ arkuszy (#131C): broszura, składki, 2 albo 4 strony na arkuszu.
    const arkusze = o.uklad !== 'zwykly';
    $('#pdf-pole-arkusze').hidden = !arkusze;
    $('#pdf-pole-skladka').hidden = o.uklad !== 'skladki';
    $('#pdf-pole-pelzanie').hidden = o.uklad !== 'broszura' && o.uklad !== 'skladki';
    // PDF do czytania: domyślnie dla zwykłego pliku; przy PDF/X i arkuszach – wyłączone.
    const nawig = this.f.elements.nawigacja;
    nawig.disabled = Boolean(o.pdfx) || arkusze;
    if (!this.nawigacjaRecznie) nawig.checked = !o.pdfx && !arkusze;
    const projekt = this.zrodlo.projekt();
    const egz = wybierzEgzemplarze(this.ciag, o);
    if (arkusze) {
      $('#pdf-opis-arkuszy').textContent = tt('oknoPdf.stronyStojaRownoDo', { opisPlanu: opisPlanu(egz.length, o), x: o.formatArkusza === 'auto' ? '' : tt('oknoPdf.iWRaziePotrzeby'), x2: o.uklad === 'broszura' || o.uklad === 'skladki' ? tt('oknoPdf.iZlamuPrzerywane') : '' });
      pokazPlanArkuszy($('#pdf-plan-arkuszy'), egz, o);
    }
    const pliki = planPlikow(projekt, egz, o);
    const powielone = egz.filter((e) => e.nrEgz > 1).length;
    const stron = tt('oknoPdf.tekst', { egzIle: egz.length });
    $('#pdf-podsumowanie').textContent = egz.length
      ? tt('oknoPdf.doEksportu', { stron, x: powielone ? tt('oknoPdf.wTymZPowielen', { powielone }) : '', x2: pliki.length > 1 ? tt('oknoPdf.pdfWJednymArchiwum', { plikiIle: pliki.length }) : '' })
      : tt('oknoPdf.wWybranymZakresieNie');
    const uwagaStron = o.zakres === 'strony' ? uwagaZakresu(o.strony, this.ciag.egzemplarze.length) : null;
    if (uwagaStron) $('#pdf-podsumowanie').textContent = `${uwagaStron} ${$('#pdf-podsumowanie').textContent}`;
    // Podsumowanie zwiniętej sekcji „Zaawansowane”: jakość, kolory, standard, podział.
    const f = this.f.elements;
    const wybrana = (pole) => pole?.selectedOptions?.[0]?.textContent?.split(/ [–-] /)[0] || '';
    $('#pdf-zaawansowane-opis').textContent = [arkusze ? wybrana(f.uklad) : '', wybrana(f.dpi), o.cmyk && wektor ? 'CMYK' : 'RGB', o.pdfx ? 'PDF/X-4' : '', wybrana(f.podzial)].filter(Boolean).join(' · ');
    $('#pdf-eksportuj').disabled = this.trwa || !egz.length || (o.pdfx === 'wlasny' && !this.profilWlasny);
  }

  async eksportuj() {
    if (this.trwa) return;
    // Poważne uwagi (#420): tekst ucięty, brak obrazu albo czcionki, zdjęcie poniżej 150 dpi… – najpierw pytanie.
    const powazne = this.powazneUwagi || [];
    if (powazne.length) {
      const lista = powazne.slice(0, 3).map((u) => `• ${u.opis}`).join('\n') + (powazne.length > 3 ? `\n${tt('oknoPdf.iJeszcze', { n: powazne.length - 3 })}` : '');
      const tak = await potwierdz(tt('oknoPdf.powazneTytul', { n: powazne.length }), `${lista}\n\n${tt('oknoPdf.powazneTresc')}`, tt('oknoPdf.eksportujMimoTo'), true, tt('oknoPdf.wrocIPopraw'));
      if (!tak) return;
    }
    const komunikat = $('#pdf-komunikat');
    this.trwa = true; this.przerwane = false;
    $('#pdf-eksportuj').disabled = true;
    $('#pdf-anuluj').textContent = tt('oknoPdf.przerwij');
    komunikat.textContent = tt('oknoPdf.przygotowujeStrony');
    // Wspólny wskaźnik postępu (js/postep.js): pasek „strona i z n” i „Anuluj”, jak przy innych dłuższych czynnościach.
    const pasek = postep(tt('oknoPdf.eksportDoPdf'), { anuluj: () => { this.przerwane = true; } });
    try {
      const krok = (i, n) => { komunikat.textContent = tt('oknoPdf.stronaZ', { i, n }); pasek.krok(i, n); };
      // Duży projekt (#338): plik robi serwer – urządzenie nie mieli setek stron; przy kłopocie z serwerem – jak dotąd.
      const wynik = await pdfNaSerwerze(this.zrodlo.projekt(), this.opcje(), {
        postep: krok, przerwij: () => this.przerwane, start: () => { pasek.opis(tt('oknoPdf.eksportDoPdfPlik')); komunikat.textContent = tt('oknoPdf.plikRobiSerwerMakietki'); },
      }) || await eksportujPdf(this.zrodlo.projekt(), {
        ...this.opcje(),
        postep: krok,
        przerwij: () => this.przerwane,
      });
      this.ostatni = wynik; // do testów i ponownego pobrania
      pobierz(wynik.nazwa, URL.createObjectURL(wynik.blob));
      this.trwa = false;
      this.okno.close();
      // Co w pliku wektorowym zapisano inaczej niż tekstem i wektorem: osobno obrazy, osobno tekst jako krzywe.
      const lista = (pary) => pary.map(([powod, n]) => `${powod}${n > 1 ? ` (${n})` : ''}`).join('; ');
      const suma = (pary) => pary.reduce((s, [, n]) => s + n, 0);
      const jakoObraz = wynik.uwagi || [];
      const jakoKrzywe = wynik.krzywe || [];
      const ile = suma(jakoObraz);
      const ileKrzywych = suma(jakoKrzywe);
      const czesci = [`Gotowe: ${wynik.nazwa}${ile || ileKrzywych ? '.' : ''}`];
      if (ile) czesci.push(tt('oknoPdf.jakoObraz', { ile, lista: lista(jakoObraz) }));
      if (ileKrzywych) czesci.push(tt('oknoPdf.tekstJakoKrzyweNie', { ileKrzywych, lista: lista(jakoKrzywe) }));
      powiadom(czesci.join(' '));
    } catch (blad) {
      komunikat.textContent = blad instanceof Przerwano ? tt('oknoPdf.eksportPrzerwany') : (blad.message || tt('oknoPdf.nieUdaloSiePrzygotowac'));
    } finally {
      pasek.koniec();
      this.trwa = false;
      $('#pdf-anuluj').textContent = tt('oknoPdf.anuluj');
      this.odswiez();
    }
  }
}

// ---------- PDF dużego projektu na serwerze (#338) ----------
// Od PROG_PDF_SERWERA stron w pliku (jeden plik, bez własnego profilu ICC): zlecenie do serwera (projekt i opcje
// okna), postęp stron, plik z konta (pobrany i usunięty z serwera). null – robi urządzenie.
export const PROG_PDF_SERWERA = 150;
const czekaj = (ms) => new Promise((ok) => { setTimeout(ok, ms); });
async function pdfNaSerwerze(projekt, opcje, { postep: krok, przerwij, start }) {
  if (globalThis.__bezSerwera || !navigator.onLine || opcje.profilWlasny || opcje.podzial !== 'jeden') return null;
  if (wybierzEgzemplarze(rozwin(projekt), opcje).length < (globalThis.__progPdfSerwera ?? PROG_PDF_SERWERA)) return null;
  try {
    if (!chmura.chmuraSkonfigurowana() || !await chmura.biezacyUzytkownik()) return null;
    // Projekt bez treści plików, które są już na koncie (serwer bierze je z magazynu).
    const kopia = JSON.parse(JSON.stringify(projekt));
    for (const z of Object.values(kopia.zasoby || {})) if (z?.sciezka && !String(z.sciezka).startsWith('ai:')) delete z.dataUrl;
    const { id } = await chmura.zlecPdfNaSerwerze(kopia, opcje);
    start();
    for (let proba = 0; proba < 1800; proba += 1) {
      await czekaj(proba ? 2000 : 800);
      if (przerwij()) throw new Przerwano();
      const st = await chmura.stanRysowaniaLinku(projekt.id, 'pdf');
      if (st.id && id && st.id !== id) continue;
      if (st.stan === 'rysuje' && st.wszystkie) krok(st.gotowe || 0, st.wszystkie);
      if (st.stan === 'gotowe' && st.plik) return { blob: await chmura.odbierzPlikSerwera(st.plik), nazwa: st.nazwa, uwagi: [], krzywe: [], naSerwerze: true };
      if (['blad', 'limit', 'brak'].includes(st.stan)) return null;
    }
    return null;
  } catch (e) {
    if (e instanceof Przerwano) throw e;
    return null;
  }
}

// Podgląd układu: miniaturki arkuszy z numerami stron (pierwsze 12 stron arkuszy; reszta jako „…”).
export function pokazPlanArkuszy(lista, egz, o) {
  const plan = planImpozycji(egz.length, o);
  const numer = (i) => (i === null || i === undefined ? '' : String(egz[i]?.nr ?? i + 1));
  const broszura = o.uklad === 'broszura' || o.uklad === 'skladki';
  const pozycje = plan.strony.slice(0, 12).map((a, k) => {
    const li = document.createElement('li');
    li.className = `arkusz-planu${a.wiersze > 1 ? ' cztery' : ''}${a.falc ? ' falc' : ''}`;
    li.title = broszura ? tt('oknoPdf.arkusz', { x: Math.floor(k / 2) + 1, x2: k % 2 ? tt('oknoPdf.tyl') : tt('oknoPdf.przod') }) : tt('oknoPdf.arkusz2', { x: k + 1 });
    li.innerHTML = a.pola.map((i) => `<span class="${i === null ? 'pusta' : ''}">${numer(i)}</span>`).join('') + (broszura ? `<small>${Math.floor(k / 2) + 1}${k % 2 ? ' tył' : ' przód'}</small>` : '');
    return li;
  });
  if (plan.strony.length > 12) pozycje.push(Object.assign(document.createElement('li'), { className: 'arkusz-planu reszta', textContent: `+${plan.strony.length - 12}` }));
  lista.replaceChildren(...pozycje);
}
