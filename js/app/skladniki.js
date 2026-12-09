// Stałe części ekranu edytora, tworzone raz przy starcie: panel właściwości, linijki, panel warstw, menu widoku,
// okno danych i podgląd. Dostają funkcje z pozostałych modułów jako reakcje na zdarzenia.

import { MenuWidoku } from '../widok.js';
import { Linijki } from '../linijki.js';
import { Dane } from '../dane.js';
import { PanelWarstw } from '../warstwy.js';
import { PanelWlasciwosci } from '../wlasciwosci.js';
import { OknoCzcionek } from '../okno-czcionek.js';
import { rodzinyCzcionek, odmianyRodziny } from '../czcionki.js';
import { uzgodnijZKontem, rodzinySpozaProjektu, poznaj } from '../moje-czcionki.js';
import { uid } from '../projekt.js';
import { ustawProjektDanych } from '../elementy-danych.js';
import { toRysunekSvg, rozlozRysunek } from '../svg-elementy.js';
import * as chmura from '../chmura.js';
import { $, powiadom } from '../ui.js';
import { Podglad } from '../podglad.js';
import { odepnijStyl, zastosujStylWProjekcie, odepnijStylZnakowy, zastosujStylZnakowyWProjekcie } from '../style-tekstu.js';
import { edytor, stan, biezacaStrona, wlasciciel } from './kontekst.js';
import { zapiszBiezacyCel, zaladujCel, zaplanujZapis, odlaczPlotno, odswiezKsiazke } from './zapis.js';
import { doEdycji } from './podglad-ekran.js';
import { panelWzorca, panelStrony, polaDoWstawienia, tabelaStrony } from './panel-strony.js';
import { panelCzesci } from './skladanka-narzedzia.js';
import { generujMiniatury, ramkaNaNastepnejStronie, przejdzDoRamki, dokladajStrony, trescZTabeli, odswiezTresciZTabel } from './lista-stron.js';
import { edytujWzorzec } from './wzorce.js';
import { wybierzZrodloObrazu } from './zrodlo-obrazu.js';
import { t as tt } from '../jezyk.js';
import { panelUjecia } from './komiks-panel-ujecia.js';
import { wygladDymka, postacDymka } from '../dymki-wyglad.js';

export { instrukcja } from './instrukcja-leniwa.js';
// Obraz, który dostanie plik wybrany przyciskiem „Podmień zdjęcie”.
export const podmiana = { obj: null, doKsztaltu: false };
let pisowniaPanelu = null;
export const ustawPisowniePanelu = (p) => { pisowniaPanelu = p; };
export const panel = new PanelWlasciwosci($('#wlasciwosci'), $('#tytul-wlasciwosci'), edytor, {
  tytulPusty: () => (stan.tryb === 'wzorzec' ? 'Wzorzec' : 'Strona'),
  projekt: () => stan.projekt, // tabele danych dla kalendarza i wykresu (#131A)
  // Moje elementy (#131C): kilka zaznaczonych elementów razem do Biblioteki.
  zapiszWBibliotece: () => import('./moje-elementy-okno.js').then((m) => m.zapiszWBibliotece()),
  // Pisownia (#131C): lista błędów i podpowiedzi w panelu tekstu.
  get pisownia() { return pisowniaPanelu; },
  // Książka (#131B): przypisy, odsyłacze, skorowidz, spis treści – po zmianie zapis i przeliczenie spisów.
  poZmianieKsiazki: () => { zaplanujZapis(); setTimeout(() => odswiezKsiazke().catch((e) => console.error(e)), 50); },
  budujPusty: (p) => (stan.tryb === 'wzorzec' ? panelWzorca(p) : panelStrony(p)),
  czesc: (p, obj) => panelCzesci(p, obj), // część składanki (#233)
  wygladDymka: (obj) => wygladDymka(stan.projekt, obj?.dymek?.rodzaj, postacDymka(obj)), // wspólny wygląd dymków (#473)
  przedElementem: (p, obj) => { if (obj?.z_ujecia && obj.kadr_nr != null && !obj.slajd_tytulowy) panelUjecia(p, obj); }, // ujęcie komiksu (#472)
  // Dodatkowe ustawienia elementu zależne od tego, co edytujemy.
  dodatkiElementu: (p, obj, sekcja) => {
    if (stan.tryb !== 'wzorzec') return;
    sekcja.append(p.przelacznik(tt('skladniki.nadTresciaStronyDomyslnie'), () => obj.warstwa === 'nad', (v) => { obj.warstwa = v ? 'nad' : undefined; }));
  },
  style: () => stan.projekt?.style || [],
  styleZnakowe: () => { if (!stan.projekt) return null; stan.projekt.style_znakowe ||= []; return stan.projekt.style_znakowe; },
  poZmianieStyliZnakowych: (zmiana) => poZmianieStyliZnakowych(zmiana),
  czcionki: () => { const { wlasne, wbudowane } = rodzinyCzcionek(stan.projekt); return [...wlasne, ...wbudowane]; },
  wgrajCzcionke: () => oknoCzcionek.wybierzPliki(),
  odmianyCzcionki: (rodzina) => odmianyRodziny(stan.projekt, rodzina),
  mojeCzcionki: () => stan.mojeRodziny || [],
  dodajMojaCzcionke: (rodzina) => oknoCzcionek.dodajZMoich(rodzina),
  pola: () => polaDoWstawienia(),
  kolumnyObrazu: () => (stan.tryb === 'strona' ? tabelaStrony(biezacaStrona())?.kolumny : stan.projekt.tabele.flatMap((t) => t.kolumny)) || [],
  obrazyProjektu: async () => (await import('./obrazy-okno.js')).otworzObrazy(),
  // „Podmień zdjęcie”: plik wybrany w oknie systemu trafia w ramkę tego obrazu (js/app/edytor-start.js).
  // „Podmień zdjęcie”: nowe z urządzenia albo jeden z obrazów projektu.
  podmienObraz: (obj) => wybierzZrodloObrazu({
    tytul: tt('skladniki.podmienZdjecie'),
    pomin: obj.zasob,
    zUrzadzenia: () => { podmiana.obj = obj; $('#plik-podmiana').click(); },
    zProjektu: async () => (await import('./obrazy-okno.js')).otworzObrazy({
      wybierz: { etykieta: tt('skladniki.podmien'), fn: async (id) => (await import('./edytor-start.js')).podmienZProjektu(obj, id) },
    }),
  }),
  // Kształt jako ramka obrazu (#123): obraz z urządzenia albo z obrazów projektu trafia do kształtu.
  wstawObrazDoKsztaltu: (obj) => wybierzZrodloObrazu({
    tytul: tt('skladniki.obrazWKsztalcie'),
    pomin: obj.zasob,
    zUrzadzenia: () => { podmiana.obj = obj; podmiana.doKsztaltu = true; $('#plik-podmiana').click(); },
    zProjektu: async () => (await import('./obrazy-okno.js')).otworzObrazy({
      wybierz: { etykieta: tt('skladniki.wstaw'), fn: (id) => edytor.wstawObrazDoKsztaltu(obj, id) },
    }),
  }),
  wyjmijObrazZKsztaltu: (obj) => edytor.wyjmijObrazZKsztaltu(obj),
  usunTlo: async (obj) => (await import('./usun-tlo.js')).otworzUsuwanieTla(obj),
  // Rysunek SVG zamieniany w grupę zwykłych kształtów i napisów.
  toRysunekSvg: (obj) => toRysunekSvg(stan.projekt, obj),
  rozlozRysunek: (obj) => rozlozRysunekNaStronie(obj),
  // Tekst płynący przez strony (tylko na stronach, nie we wzorcach).
  ramkaNaNastepnejStronie: () => (stan.tryb === 'strona' ? ramkaNaNastepnejStronie() : null),
  dokladajStrony: () => setTimeout(() => dokladajStrony(), 0),
  trescZTabeli: (obj, akcja, tabela) => trescZTabeli(obj, akcja, tabela),
  przejdzDoRamki: (strona, ramka) => przejdzDoRamki(strona, ramka),
  nazwaStrony: (id) => { const i = stan.projekt.strony.findIndex((s) => s.id === id); return i < 0 ? '' : `${i + 1} · ${stan.projekt.strony[i].nazwa}`; },
  naStronie: () => stan.tryb === 'strona',
  poZmianieStyli: (zmiana) => poZmianieStyli(zmiana),
});

// „Rozłóż rysunek na elementy”: obraz SVG znika, w jego miejscu staje grupa kształtów i napisów.
async function rozlozRysunekNaStronie(obj) {
  if (obj.group) { powiadom(tt('skladniki.najpierwRozgrupujRozlozycDa')); return; }
  if (obj.pole?.kolumna) { powiadom(tt('skladniki.tenObrazZmieniaSie')); return; }
  const w = await rozlozRysunek(stan.projekt, obj);
  if (w.blad) { powiadom(w.blad, true); return; }
  if (!edytor.zastapObiekt(obj, w.grupa)) return;
  const czesci = [tt('skladniki.rysunekRozlozonyNaW', { ile: w.ile })];
  if (w.obrazy) czesci.push(tt('skladniki.zEfektamiObrazemReszta', { obrazy: w.obrazy }));
  if (w.zastapione.length) czesci.push(tt('skladniki.czcionkiSpozaZestawuZastapila', { join: w.zastapione.join(', ') }));
  if (w.uwaga) czesci.push(w.uwaga);
  czesci.push('Ctrl+Z przywraca obraz.');
  powiadom(czesci.join(' '));
}

// zmiana: null (styl tylko przypisany), styl (zaktualizowany – przepisz do
// wszystkich tekstów projektu) albo { usuniety: id }.
export async function poZmianieStyli(zmiana) {
  const { projekt } = stan;
  if (!zmiana) { edytor.zatwierdz(); panel.odswiez(); return; }
  const zaznaczony = edytor.aktywny?.id;
  zapiszBiezacyCel();
  if (zmiana.usuniety) odepnijStyl(projekt, zmiana.usuniety);
  else {
    const n = zastosujStylWProjekcie(projekt, zmiana);
    powiadom(tt('skladniki.stylZaktualizowany', { nazwa: zmiana.nazwa, x: n > 1 ? tt('skladniki.zmienionoTekstyWProjekcie', { n }) : '' }));
  }
  stan.miniatury.clear();
  await zaladujCel();
  if (zaznaczony) edytor.zaznacz(zaznaczony);
  zaplanujZapis();
}

// Style znakowe (#131): jak style akapitu – zmiana przepisuje wygląd do wszystkich fragmentów projektu.
async function poZmianieStyliZnakowych(zmiana) {
  const { projekt } = stan;
  if (!zmiana) { edytor.zatwierdz(); panel.odswiez(); return; }
  const zaznaczony = edytor.aktywny?.id;
  zapiszBiezacyCel();
  if (zmiana.usuniety) odepnijStylZnakowy(projekt, zmiana.usuniety);
  else {
    const n = zastosujStylZnakowyWProjekcie(projekt, zmiana);
    powiadom(tt('skladniki.stylZnakowyZaktualizowany', { nazwa: zmiana.nazwa, x: n > 1 ? tt('skladniki.zmienionoTekstyWProjekcie', { n }) : '' }));
  }
  stan.miniatury.clear();
  await zaladujCel();
  if (zaznaczony) edytor.zaznacz(zaznaczony);
  zaplanujZapis();
}

// Siatka, przyciąganie, linijki – ustawienia projektu zmieniane z menu przy płótnie.
// Własne czcionki projektu. Po zmianie strona wczytuje się od nowa (tekst trzeba zmierzyć nową czcionką),
// a zaznaczony tekst dostaje właśnie wgraną czcionkę.
export const oknoCzcionek = new OknoCzcionek({
  projekt: () => stan.projekt,
  wlasciciel: () => wlasciciel(),
  poZmianieZbioru: () => odswiezMojeCzcionki({ zKontem: true }),
  przedZmiana: () => zapiszBiezacyCel(),
  poZmianie: async (rodzina) => {
    const zaznaczony = edytor.aktywny?.type === 'textbox' ? edytor.aktywny.id : null;
    if (zaznaczony && rodzina) {
      const { projekt } = stan;
      const znajdz = (obiekty) => { for (const o of obiekty || []) { if (o.id === zaznaczony) return o; const w = znajdz(o.objects); if (w) return w; } return null; };
      const o = [...projekt.strony, ...projekt.wzorce].map((c) => znajdz(c.obiekty)).find(Boolean);
      if (o) o.fontFamily = rodzina;
    }
    odlaczPlotno();
    stan.miniatury.clear();
    await zaladujCel();
    if (zaznaczony) edytor.zaznacz(zaznaczony);
    panel.zbuduj();
    generujMiniatury();
    zaplanujZapis();
  },
});

export const linijki = new Linijki(edytor, $('#obszar-roboczy'));
export const panelWarstw = new PanelWarstw($('#lista-warstw'), edytor, { doWzorca: (id) => edytujWzorzec(id) });
export const menuWidoku = new MenuWidoku({
  widok: () => stan.projekt?.widok,
  poZmianie: (widok) => { edytor.ustawWidok(widok); linijki.ustaw(widok.linijki); zaplanujZapis(); },
});

// Kalendarze i wykresy w edytorze liczą się z danych otwartego projektu (#131A).
ustawProjektDanych(() => stan.projekt);

// Dane: tabele i serie. Po zmianie danych strony trzeba narysować od nowa.
export const dane = new Dane({
  projekt: () => stan.projekt,
  // Okna danych zmieniają projekt bezpośrednio (np. nazwę pola we wszystkich
  // tekstach), więc płótno najpierw oddaje swoją treść i zostaje odłączone –
  // inaczej automatyczny zapis nadpisałby te zmiany starą treścią płótna.
  przedOtwarciem: () => { zapiszBiezacyCel(); odlaczPlotno(); },
  poZmianie: () => { stan.miniatury.clear(); zaplanujZapis(); },
  poZamknieciu: async () => {
    if (!stan.projekt) return;
    await zaladujCel();
    await odswiezTresciZTabel(); // treść z tabeli (#432) ułożona z nowych danych
    panel.zbuduj();
    generujMiniatury();
  },
});

// ---------- Podgląd bez edycji ----------

export const podglad = new Podglad({
  naKlik: (idStrony) => doEdycji(idStrony),
});

// „Moje czcionki”: czcionki wgrane w innych projektach. Lista rodzin spoza otwartego projektu
// trafia do listy czcionek w panelu; przy pracy z kontem zbiór jest uzgadniany z kontem.
// Wywołania idą jedno po drugim, żeby dwa uzgodnienia nie wysłały tego samego pliku.
let kolejkaCzcionek = Promise.resolve();
export function odswiezMojeCzcionki({ zKontem = false, projekt = null } = {}) {
  kolejkaCzcionek = kolejkaCzcionek.then(async () => {
    const kto = wlasciciel();
    try {
      if (projekt && await poznaj(kto, projekt)) zKontem = true;
      if (zKontem && stan.uzytkownik) await uzgodnijZKontem(kto, await chmura.kontoCzcionek(), uid);
    } catch { /* bez połączenia zbiór zostaje na urządzeniu i uzgodni się następnym razem */ }
    const przedtem = JSON.stringify(stan.mojeRodziny || []);
    try { stan.mojeRodziny = stan.projekt ? await rodzinySpozaProjektu(kto, stan.projekt) : []; } catch { stan.mojeRodziny = []; }
    if (oknoCzcionek.okno.open) oknoCzcionek.rysuj();
    // Lista czcionek w panelu tekstu ma nowe pozycje – ale nie w trakcie pisania.
    if (przedtem !== JSON.stringify(stan.mojeRodziny) && edytor.aktywny?.type === 'textbox' && !edytor.aktywny.isEditing) panel.zbuduj();
  });
  return kolejkaCzcionek;
}
