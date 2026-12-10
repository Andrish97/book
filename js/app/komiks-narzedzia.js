/* global fabric */
// Narzędzia trybu „Komiks” (#364, plan komiksu A5–A7): pasek widoczny w sekcji typu „Komiks” – dymek, kadry (gotowe
// układy z rynną, kadry na spad), podział kadru dwoma kliknięciami (także ukośny), scenariusz (tabela) i „Ustaw dymki”
// (dymki z tabeli, js/dialogi.js). Działa bez AI; AI korzysta z tych samych kadrów, tabeli i dymków.

import { siatkaKadrow, podzielKadr, naSpad, numerujKadry, UKLADY_KADROW, kawalkiWebtoonu, UKLADY_SLAJDOW, NAJWIECEJ_NA_SLAJDZIE, wygladKadrow as wygladKadrowProjektu, rynnaWygladu, obszarKadrow, stylKadru } from '../kadry.js';
import { dymkiZTabeli, kolumnyDialogu, kolumnyTekstu, bezOgonkow as bezOgonkowDialogu } from '../dialogi.js';
import { zapiszBiezacyCel, zaladujCel, zaplanujZapis } from './zapis.js';
import { typSekcji } from '../typ-sekcji.js';
import { $, powiadom, pobierz } from '../ui.js';
import { stan, edytor, biezacaSekcja } from './kontekst.js';
import { t, biezacyJezyk } from '../jezyk.js';
import { stylKomiksu, wartosciStylu, zastosujStyl } from '../style-tekstu.js';
import { kolorPostaci } from '../postacie.js';
import { domyslnyDymek } from '../dymek.js';
import { oknoPostaci } from './komiks-postacie.js';
import { planImportu, wstawStrone, wstawDoKadru, pusteKadry } from '../import-stron.js';
import { przyjmijPlik, wymiaryPliku, poNazwie } from '../obrazy-projektu.js';
import { nowaStrona, nowaSekcja, uid, uporzadkujStrony, wymiaryFormatu } from '../projekt.js';
import { zmienFormat } from '../format-projektu.js';
import { wygladDymka, maWygladDymkow, zastosujWygladDymkow } from '../dymki-wyglad.js';
import { przeliczOkladki, jestOkladka, geometriaOkladki, przypiecie } from '../okladka.js';
import { biblioteka } from '../biblioteki.js';
import { kadryStrony, stylProjektu, STYL_DOMYSLNY, STYL_WLASNY, wzorStyluProjektu, JAKOSC_KOMIKSU, opisUjeciaBazowego, tekstZBazowego } from '../komiks-ai.js';
import { zapytanieScenariusza, scenariuszZOdpowiedzi, zapiszScenariusz } from '../komiks-scenariusz-ai.js';
import { tekstZOdpowiedzi } from '../ai-tekst.js';
import { zadanie } from '../ai-dostawcy.js';
import { MODEL_TEKSTU, kosztZUzycia, zapiszWydatek, szacujTekst } from '../ai-koszty.js';
import { czytajPlikTekstu } from '../import-tekstu.js';
import { otwartySejf } from './sejf-ai.js';
import { elementKadru } from '../kadry.js';
import { KOLUMNY_SCENARIUSZA, scenariuszZTabeli, scenariuszDoTabeli } from '../komiks-scenariusz.js';
import { proporcjaLiczbowo, KSZTALTY, ksztaltAuto, TRYBY_KOMIKSU, MIEJSCA, MIEJSCA_SLAJDU, MIEJSCA_KSIAZKA_SLAJDY, MIEJSCA_KSIAZKI, miejscaTrybu, miejsceAuto, miejsceNaSlajdzie, miejsceKsiazkiSlajdow, ksztaltMiejsca, najblizszyKsztalt, wymiarUjecia, poleMiejsca, podpowiedzMiejsca, pakujUjecia, kadryZCzesci, UKLADY_STRON } from '../komiks-ujecia.js';
import { menuPrzy } from './menu-przycisku.js';
import { generujIWstaw } from './generuj-obraz.js';
import { JAKOSCI_OBRAZU, szacujObraz, opisKosztu } from '../ai-koszty.js';
import { proporcjaRamki } from '../ai-obrazy.js';
import { dataUrlZasobu, adresZasobu } from '../zasoby.js';

export const wKomiksie = () => stan.tryb === 'strona' && typSekcji(biezacaSekcja()) === 'komiks';

export { UKLADY_KADROW };

const podgladUkladu = (u) => {
  const r = 2; const w = 40; const h = 54;
  const k = siatkaKadrow({ x: 3, y: 3, w: w - 6, h: h - 6 }, u.wiersze, r);
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="currentColor" stroke-opacity=".35"/>${k.map((q) => `<rect x="${q[0].x}" y="${q[0].y}" width="${q[1].x - q[0].x}" height="${q[2].y - q[1].y}" fill="currentColor" fill-opacity=".18" stroke="currentColor"/>`).join('')}</svg>`;
};

// Obszar kadrów na bieżącej stronie płótna (w marginesach) i format strony; i – strona płótna (w rozkładówce 0 albo 1).
function obszarStrony(i = edytor.aktywna) {
  const s = edytor.strony[i];
  const { szerokosc_mm: w, wysokosc_mm: h, spad_mm: spad = 0 } = edytor.wydruk;
  const m = s.marg;
  return { x0: s.x, obszar: { x: s.x + m.lewy, y: m.gora, w: w - m.lewy - m.prawy, h: h - m.gora - m.dol }, strona: { w, h }, spad };
}

const STYL_KADRU = { fill: '#ffffff', stroke: '#1a1a1a', strokeWidth: 0.6, strokeUniform: true, strokeLineJoin: 'miter' };

// Kadr na płótnie z punktów w układzie płótna; wygląd (#445) – ramki z obrysem albo bez obrysu.
function nowyKadr(punkty, nr, wyglad = 'ramki') {
  const st = stylKadru(wyglad);
  const styl = wyglad === 'ramki' ? STYL_KADRU : { ...STYL_KADRU, fill: st.tlo, stroke: null, strokeWidth: 0 };
  const k = new fabric.Polygon(punkty.map((p) => ({ x: p.x, y: p.y })), { ...styl, kadr_nr: nr, nazwa: t('komiks.kadrNr', { nr }) });
  return k;
}

// Punkty kadru (wielokąta) w układzie płótna.
function punktyKadru(o) {
  const m = o.calcTransformMatrix();
  return o.points.map((p) => new fabric.Point(p.x - o.pathOffset.x, p.y - o.pathOffset.y).transform(m)).map((p) => ({ x: p.x, y: p.y }));
}

const kadryNaStronie = (i = edytor.aktywna) => {
  const { x0, strona } = obszarStrony(i);
  // w rozkładówce – ta sama strona, na którą element trafi przy zapisie (kadr przez grzbiet: lewa, #445)
  if (edytor.rozkladowka) return edytor.canvas.getObjects().filter((o) => o.kadr_nr != null && !o.zWzorca && edytor.stronaObiektu(o) === i);
  return edytor.canvas.getObjects().filter((o) => o.kadr_nr != null && !o.zWzorca && o.left >= x0 - 20 && o.left < x0 + strona.w + 20);
};

// Numery kadrów w kolejności czytania (po każdej zmianie kadrów).
function przenumeruj(i = edytor.aktywna) {
  const kadry = kadryNaStronie(i);
  const kolejne = numerujKadry(kadry.map((o) => punktyKadru(o)));
  for (const o of kadry) {
    const pk = JSON.stringify(punktyKadru(o));
    const nr = kolejne.findIndex((q) => JSON.stringify(q) === pk) + 1;
    o.set({ kadr_nr: nr, nazwa: t('komiks.kadrNr', { nr }) });
  }
}

// Układ kadrów na stronie (zastępuje dotychczasowe kadry tej strony; obraz kadru przechodzi do nowego kadru o tym samym
// numerze – #451, zmiana układu bez rysowania od nowa).
// wyglad (#445): ramki | bez-ramek | slajdy; przezRozkladowke – jeden układ na obie strony widocznej rozkładówki
// (kadry mogą przechodzić przez grzbiet – ciągłość obrazu na rozkładówce).
export function ulozKadry(idUkladu, { rynna = 4, naSpadStrony = false, wyglad = 'ramki', przezRozkladowke = false } = {}) {
  const u = UKLADY_KADROW.find((x) => x.id === idUkladu) || UKLADY_KADROW[0];
  const dwie = przezRozkladowke && edytor.rozkladowka;
  const strony = dwie ? [0, 1] : [edytor.aktywna];
  const a = obszarStrony(strony[0]);
  const { strona, spad, x0 } = a;
  const obrazy = new Map();
  for (const i of strony) for (const o of kadryNaStronie(i)) { if (o.zasob) obrazy.set(`${i}|${o.kadr_nr}`, o.zasob); edytor.canvas.remove(o); }
  const r = rynnaWygladu(wyglad, rynna);
  let obszar;
  if (dwie) {
    const b = obszarStrony(1);
    const lewa = obszarKadrow(wyglad, { wMarginesach: { ...a.obszar, x: a.obszar.x - a.x0 }, strona, spad });
    const prawa = obszarKadrow(wyglad, { wMarginesach: { ...b.obszar, x: b.obszar.x - b.x0 }, strona: b.strona, spad: b.spad });
    const od = a.x0 + lewa.x; const doX = b.x0 + prawa.x + prawa.w;
    obszar = { x: od, y: Math.max(lewa.y, prawa.y), w: doX - od, h: Math.min(lewa.y + lewa.h, prawa.y + prawa.h) - Math.max(lewa.y, prawa.y) };
  } else {
    const o = obszarKadrow(wyglad, { wMarginesach: { ...a.obszar, x: a.obszar.x - x0 }, strona, spad });
    obszar = { ...o, x: o.x + x0 };
  }
  let kadry = siatkaKadrow(obszar, u.wiersze, r);
  if (naSpadStrony && wyglad === 'ramki' && !dwie) {
    const lok = { ...obszar, x: obszar.x - x0 };
    kadry = kadry.map((k) => naSpad(k.map((p) => ({ x: p.x - x0, y: p.y })), lok, strona, spad).map((p) => ({ x: p.x + x0, y: p.y })));
  }
  const nowe = kadry.map((k, i) => nowyKadr(k, i + 1, wyglad));
  // kadry na spodzie strony – obrazy i dymki nad nimi
  nowe.forEach((k, i) => edytor.canvas.insertAt(i, k));
  // numery w kolejności czytania – osobno na każdej stronie (kadr przez grzbiet należy do lewej strony)
  for (const i of strony) przenumeruj(i);
  for (const k of nowe) {
    const id = obrazy.get(`${dwie ? edytor.stronaObiektu(k) : strony[0]}|${k.kadr_nr}`);
    if (id) edytor.wstawObrazDoKsztaltu(k, id);
  }
  edytor.canvas.requestRenderAll();
  edytor.zatwierdz();
  return nowe.length;
}

// Układ na wszystkich stronach komiksu (#445, np. po przejściu na slajdy) – w danych stron; strony z obrazami
// w kadrach albo z obrazami na stronie zostają bez zmian. Zwraca liczbę zmienionych stron.
export function ulozKadryWszedzie(idUkladu, { rynna = 4, wyglad = 'ramki' } = {}) {
  zapiszBiezacyCel();
  const p = stan.projekt;
  const u = UKLADY_KADROW.find((x) => x.id === idUkladu) || UKLADY_KADROW[0];
  let ile = 0;
  for (const st of stronyKomiksu(p)) {
    if ((st.obiekty || []).some((o) => (o.kadr_nr != null && o.zasob) || o.type === 'image')) continue;
    const sekcja = p.sekcje.find((x) => x.id === st.sekcja) || p.sekcje[0];
    const nowe = kadryDanych(sekcja, u, { rynna, wyglad });
    st.obiekty = [...nowe, ...(st.obiekty || []).filter((o) => o.kadr_nr == null)];
    ile += 1;
  }
  return ile;
}
// Kadry układu w danych strony (bez płótna) – do scenariusza z AI i układu na wszystkich stronach.
function kadryDanych(sekcja, u, { rynna = 4, wyglad = 'ramki' } = {}) {
  const w = sekcja.wydruk; const m = w.marginesy || {};
  const wMarginesach = { x: m.zewnetrzny ?? 10, y: m.gora ?? 10, w: w.szerokosc_mm - (m.zewnetrzny ?? 10) - (m.wewnetrzny ?? 10), h: w.wysokosc_mm - (m.gora ?? 10) - (m.dol ?? 10) };
  const obszar = obszarKadrow(wyglad, { wMarginesach, strona: { w: w.szerokosc_mm, h: w.wysokosc_mm }, spad: w.spad_mm || 0 });
  return siatkaKadrow(obszar, u.wiersze, rynnaWygladu(wyglad, rynna)).map((q, j) => elementKadru(q, j + 1, { id: uid('o'), ...stylKadru(wyglad) }));
}

// Format slajdu (#451): ekran 16:9 (1920 × 1080) albo rzutnik 4:3 (1440 × 1080) – wymiary jak slajdy prezentacji
// (13,33 × 7,5 i 10 × 7,5 cala, 144 dpi → 1080 px wysokości), bez spadu i marginesów, strony pojedyncze.
export const FORMATY_SLAJDU = { '16:9': [338.67, 190.5], '4:3': [254, 190.5] };
export function formatSlajdu(sekcja) {
  const w = sekcja?.wydruk; if (!w) return '';
  return Object.keys(FORMATY_SLAJDU).find((k) => Math.abs(w.szerokosc_mm / w.wysokosc_mm - FORMATY_SLAJDU[k][0] / FORMATY_SLAJDU[k][1]) < 0.02) || '';
}
export function ustawFormatSlajdu(id) {
  const f = FORMATY_SLAJDU[id];
  if (!f) return false;
  const p = stan.projekt;
  for (const sekcja of dwieWersje(p) ? [sekcjaSlajdow(p)] : p.sekcje.filter((x) => typSekcji(x) === 'komiks')) {
    sekcja.wydruk = { ...sekcja.wydruk, format: 'wlasny', szerokosc_mm: f[0], wysokosc_mm: f[1], spad_mm: 0, marginesy: { gora: 0, dol: 0, wewnetrzny: 0, zewnetrzny: 0 }, znaki_ciecia: false };
    sekcja.uklad = 'pojedyncze';
    // slajdy nie mają składek (#471) – bez „brakuje N do pełnej składki”; składka druku wraca z drukiem
    if (Number(sekcja.skladka)) { sekcja.skladka_druku = sekcja.skladka; sekcja.skladka = 0; }
  }
  return true;
}

// Tryb wybrany wprost jako rozkładany (druk, druk + slajdy, slajdy) – projekty bez wybranego trybu działają jak dotąd.
export const trybRozkladany = (p = stan.projekt) => ['ksiazka', 'ksiazka-slajdy', 'slajdy'].includes(p?.komiks_kadry?.tryb);
export const bezOknaKadrow = (p = stan.projekt) => trybRozkladany(p) && wygladKadrow(p) === 'slajdy'; // slajdy: wygląd to tryb
export function oknoKadrow() {
  if (!wKomiksie() || bezOknaKadrow()) return;
  let dlg = $('#dlg-kadry');
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.id = 'dlg-kadry';
    document.body.append(dlg);
  }
  // Wygląd kadrów (#445): ramki | bez ramek – tylko przerwy | slajdy (bez przerw, 1–2 ujęcia); zapamiętany w projekcie.
  const wyglad = wygladKadrow(stan.projekt);
  const rynna0 = stan.projekt.komiks_kadry?.rynna ?? 4;
  const wyglady = ['ramki', 'bez-ramek', 'slajdy'].map((w) => `<label><input type="radio" name="wyglad" value="${w}"${w === wyglad ? ' checked' : ''}><span>${t(`komiks.wyglad_${w}`)}</span></label>`).join('');
  dlg.innerHTML = `<form method="dialog" class="formularz"><h2>${t('komiks.kadry')}</h2>
      <p class="ciche">${t('komiks.kadryOpis')}</p>
      <fieldset class="pole"><legend>${t('komiks.wygladKadrow')}</legend><div class="przelacznik-segmentowy" role="radiogroup">${wyglady}</div><p class="ciche" data-rola="opis-wygladu"></p></fieldset>
      <label class="pole" data-rola="format-slajdu"><span>${t('komiks.formatSlajdu')}</span><select name="format_slajdu"><option value="16:9">${t('komiks.formatSlajdu169')}</option><option value="4:3">${t('komiks.formatSlajdu43')}</option><option value="">${t('komiks.formatSlajduBezZmiany')}</option></select></label>
      <div class="uklady-kadrow" role="radiogroup">${UKLADY_KADROW.map((u, i) => `<label class="uklad-kadrow" data-uklad="${u.id}"><input type="radio" name="uklad" value="${u.id}"${i === 5 ? ' checked' : ''}>${podgladUkladu(u)}</label>`).join('')}</div>
      <div class="rzad"><label class="pole waskie" data-rola="rynna"><span>${t('komiks.rynna')}</span><input type="number" name="rynna" min="0" max="20" step="0.5" value="${rynna0}" inputmode="decimal"></label>
      <label class="przelacznik szeroki" data-rola="spad"><input type="checkbox" name="spad"><span>${t('komiks.naSpad')}</span></label></div>
      <label class="przelacznik szeroki" data-rola="rozkladowka"${edytor.rozkladowka ? '' : ' hidden'}><input type="checkbox" name="rozkladowka"><span>${t('komiks.przezRozkladowke')}</span></label>
      <label class="przelacznik szeroki" data-rola="wszedzie"><input type="checkbox" name="wszedzie"><span>${t('komiks.naWszystkichStronach')}</span></label>
      <p class="ciche">${t('komiks.kadryZastapia')}</p>
      <div class="przyciski-dialogu"><button class="przycisk" value="podziel" data-ikona="linia" title="${t('pasekNarzedzi.komiksPodzielOpis')}">${t('pasekNarzedzi.komiksPodziel')}</button><button class="przycisk" value="nie">${t('komiks.anuluj')}</button><button class="przycisk glowny" value="tak">${t('komiks.ulozKadry')}</button></div></form>`;
  const f = dlg.querySelector('form');
  f.elements.format_slajdu.value = formatSlajdu(biezacaSekcja()) || '16:9';
  // Tryby rozkładane (#472): strony składają się same – tu tylko wygląd kadrów (ramki albo przerwy) i odstęp; gotowe
  // układy, podział kadru i slajdy (to tryb) – w trybie ręcznym. Zastosowanie składa strony od nowa.
  const auto = trybRozkladany();
  if (auto) {
    for (const x of f.querySelectorAll('.uklady-kadrow, [data-rola="wszedzie"], [data-rola="rozkladowka"], [data-rola="format-slajdu"], button[value="podziel"]')) x.remove();
    f.querySelector('input[name="wyglad"][value="slajdy"]')?.closest('label').remove();
    if (!f.elements.wyglad.value) f.querySelector('input[name="wyglad"][value="ramki"]').checked = true;
    const uwaga = [...f.querySelectorAll('p.ciche')].at(-1);
    uwaga.textContent = t('komiks.kadryAutoOpis');
    uwaga.dataset.rola = 'kadry-auto';
    f.querySelector('button[value="tak"]').textContent = t('komiks.kadryAutoZastosuj');
  }
  const odswiez = () => {
    const w = f.elements.wyglad.value;
    const slajdy = w === 'slajdy';
    f.querySelector('[data-rola="rynna"]').hidden = slajdy;
    f.querySelector('[data-rola="spad"]').hidden = w !== 'ramki' || auto;
    if (auto) { f.querySelector('[data-rola="opis-wygladu"]').textContent = t(`komiks.wygladOpis_${w}`); return; }
    f.querySelector('[data-rola="format-slajdu"]').hidden = !slajdy;
    for (const l of f.querySelectorAll('[data-uklad]')) l.hidden = slajdy && !UKLADY_SLAJDOW.includes(l.dataset.uklad);
    if (slajdy && !UKLADY_SLAJDOW.includes(f.elements.uklad.value)) f.querySelector('input[name="uklad"][value="1"]').checked = true;
    f.querySelector('[data-rola="rozkladowka"]').hidden = !edytor.rozkladowka || slajdy;
    f.querySelector('[data-rola="opis-wygladu"]').textContent = t(`komiks.wygladOpis_${w}`);
  };
  f.addEventListener('change', (e) => { if (e.target.name === 'wyglad') odswiez(); });
  odswiez();
  dlg.addEventListener('close', async () => {
    if (dlg.returnValue === 'podziel') { zacznijPodzial(); return; } // podział kadru linią (#377 – zamiast osobnego przycisku)
    if (dlg.returnValue !== 'tak') return;
    const w = f.elements.wyglad.value;
    if (auto) {
      const rynnaA = Math.max(0, Math.min(20, Number(String(f.elements.rynna.value).replace(',', '.')) || 0));
      zapiszBiezacyCel();
      stan.projekt.komiks_kadry = { ...(stan.projekt.komiks_kadry || {}), wyglad: w, rynna: rynnaA };
      if (!zlozoneZUjec(stan.projekt)) { zaplanujZapis(); return; }
      try { const wy = await zlozStrony({ zPlotna: false }); powiadom(t('komiks.ujeciaZlozone', { stron: wy.stron, obrazow: wy.obrazow, kadrow: wy.kadrow })); } catch (e) { powiadom(e.message, true); }
      return;
    }
    // slajdy: format ekranu albo rzutnika (#451) – przed układem, bo kadry liczą się z wymiarów strony
    if (w === 'slajdy' && f.elements.format_slajdu.value && f.elements.format_slajdu.value !== formatSlajdu(biezacaSekcja())) {
      zapiszBiezacyCel();
      ustawFormatSlajdu(f.elements.format_slajdu.value);
      await zaladujCel();
    }
    const rynna = Math.max(0, Math.min(20, Number(String(f.elements.rynna.value).replace(',', '.')) || 0));
    stan.projekt.komiks_kadry = { ...(stan.projekt.komiks_kadry || {}), wyglad: w, rynna };
    if (f.elements.wszedzie.checked) {
      const ile = ulozKadryWszedzie(f.elements.uklad.value, { rynna, wyglad: w });
      zaladujCel().then(() => zaplanujZapis());
      powiadom(t('komiks.ulozonoNaStronach', { ile }));
      return;
    }
    const ile = ulozKadry(f.elements.uklad.value, { rynna, naSpadStrony: f.elements.spad.checked, wyglad: w, przezRozkladowke: f.elements.rozkladowka.checked });
    zaplanujZapis();
    powiadom(t('komiks.ulozonoKadry', { ile }));
  }, { once: true });
  dlg.returnValue = '';
  dlg.showModal();
}

// ---------- Podział kadru: dwa kliknięcia wyznaczają linię (także ukośną) ----------
let podzial = null; // { a } po pierwszym kliknięciu
export const narzedziePodzialu = () => Boolean(podzial);
export function zacznijPodzial() {
  if (!wKomiksie()) return;
  podzial = { a: null };
  document.querySelector('[data-akcja="komiks-kadry"]')?.setAttribute('aria-pressed', 'true');
  powiadom(t('komiks.podzielPodpowiedz'));
}
export function zakonczPodzial() {
  podzial = null;
  document.querySelector('[data-akcja="komiks-kadry"]')?.setAttribute('aria-pressed', 'false');
}

// Dzieli kadry przecięte linią a→b; zwraca liczbę podzielonych kadrów.
export function podzielKadryLinia(a, b, rynna = 4) {
  let ile = 0;
  for (const o of kadryNaStronie()) {
    const czesci = podzielKadr(punktyKadru(o), a, b, rynna);
    if (!czesci) continue;
    const i = edytor.canvas.getObjects().indexOf(o);
    edytor.canvas.remove(o);
    czesci.forEach((q, j) => edytor.canvas.insertAt(i + j, nowyKadr(q, 0)));
    ile += 1;
  }
  if (ile) { przenumeruj(); edytor.canvas.requestRenderAll(); edytor.zatwierdz(); }
  return ile;
}

export function podlaczKomiks() {
  const c = edytor.canvas;
  if (!c || c._komiks) return;
  c._komiks = true;
  c.on('mouse:down', (opt) => {
    if (!podzial) return;
    if (!wKomiksie()) { zakonczPodzial(); return; }
    const p = opt.scenePoint || c.getScenePoint?.(opt.e) || c.getPointer(opt.e);
    if (!podzial.a) { podzial.a = { x: p.x, y: p.y }; return; }
    const ile = podzielKadryLinia(podzial.a, { x: p.x, y: p.y });
    zakonczPodzial();
    powiadom(ile ? t('komiks.podzielono', { ile }) : t('komiks.liniaNieTnie'), !ile);
  });
  document.addEventListener('keydown', (e) => { if (podzial && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); zakonczPodzial(); } }, true);
  // Kadr ujęcia z dymkami to jedna całość (#455): dymki ze scenariusza idą za kadrem przy przesuwaniu i skalowaniu
  // (to samo miejsce w kadrze). Zmieniony ręcznie kadr ujęcia oznacza stronę jako ułożoną ręcznie (z_ujecia.reczny) –
  // [Złóż strony] jej nie nadpisze bez pytania.
  let ruch = null;
  c.on('before:transform', ({ transform }) => {
    const o = transform?.target;
    ruch = o?.z_ujecia && o.kadr_nr != null ? { o, r: prostokat(o), dymki: dymkiKadru(o).map((d) => ({ d, left: d.left, top: d.top })) } : null;
  });
  const idzZaKadrem = (e) => {
    if (!ruch || e.target !== ruch.o) return;
    const n = prostokat(ruch.o);
    for (const { d, left, top } of ruch.dymki) {
      d.set({ left: n.x + (left - ruch.r.x) * (ruch.r.w ? n.w / ruch.r.w : 1), top: n.y + (top - ruch.r.y) * (ruch.r.h ? n.h / ruch.r.h : 1) });
      d.setCoords();
    }
  };
  c.on('object:moving', idzZaKadrem);
  c.on('object:scaling', idzZaKadrem);
  c.on('object:modified', (e) => {
    idzZaKadrem(e);
    const o = e.target;
    if (o?.z_ujecia && o.kadr_nr != null && !o.z_ujecia.reczny) o.set({ z_ujecia: { ...o.z_ujecia, reczny: true } });
    ruch = null;
  });
}
// Dymki ze scenariusza kadru ujęcia na płótnie (klucz dymka zaczyna się od „strona|kadr|”).
function dymkiKadru(o) {
  const pref = `${o.z_ujecia.strona}|${o.z_ujecia.kadr}|`;
  return edytor.canvas.getObjects().filter((d) => d !== o && String(d.z_dialogu?.klucz || '').startsWith(pref) && !d.group);
}

// ---------- Scenariusz i dymki z tabeli ----------
export { KOLUMNY_SCENARIUSZA };
export const scenariuszProjektu = () => (stan.projekt.tabele || []).find((tb) => kolumnyDialogu(tb).strona >= 0 && kolumnyDialogu(tb).tekst >= 0);

// Tabela scenariusza (tworzona przy pierwszym użyciu – z przykładowym wierszem) i okno Dane na niej.
export async function otworzScenariusz({ bezOkna = false } = {}) {
  const p = stan.projekt;
  let tb = scenariuszProjektu();
  if (!tb) {
    zapiszBiezacyCel();
    tb = { id: `t_scenariusz_${Date.now().toString(36)}`, nazwa: t('komiks.scenariusz'), kolumny: [...KOLUMNY_SCENARIUSZA], wiersze: [['1', '1', '', '', '', '', '', '', t('komiks.przykladPostac'), t('komiks.przykladTekst'), 'mowa']] };
    p.tabele = [...(p.tabele || []), tb];
    zaplanujZapis();
  }
  const dane = window.seriodruk?.dane;
  if (dane && !bezOkna) { dane.otworz(); dane.idTabeli = tb.id; dane.rysuj?.(); }
  return tb;
}

// Dymki ze scenariusza na stronach komiksu: strona 1 w tabeli = pierwsza strona sekcji „Komiks” (okładka i inne
// sekcje się nie liczą); projekt bez sekcji komiksu – numer strony w projekcie.
// Dwie wersje naraz (#467, tryb książka + slajdy): sekcja druku i osobna sekcja slajdów (sekcja.komiks_wersja = 'slajdy'),
// składane z tych samych ujęć. Wersja robocza – ta, w której jest bieżąca strona edytora (albo wymuszona na czas
// operacji); narzędzia komiksu (sekcja, strony, wygląd kadrów) działają w niej.
const sekcjeKomiksu = (p) => (p?.sekcje || []).filter((x) => typSekcji(x) === 'komiks');
export const sekcjaSlajdow = (p = stan.projekt) => sekcjeKomiksu(p).find((x) => x.komiks_wersja === 'slajdy') || null;
const sekcjaDruku = (p) => sekcjeKomiksu(p).find((x) => x.komiks_wersja !== 'slajdy') || null;
export const dwieWersje = (p = stan.projekt) => p?.komiks_kadry?.tryb === 'ksiazka-slajdy' && Boolean(sekcjaSlajdow(p)) && Boolean(sekcjaDruku(p));
let wymuszonaWersja = null;
export function wersjaRobocza(p = stan.projekt) {
  if (!dwieWersje(p)) return null;
  if (wymuszonaWersja) return wymuszonaWersja;
  const st = p.strony?.[stan.indeks];
  const sek = st && p.sekcje.find((x) => x.id === st.sekcja);
  if (sek && typSekcji(sek) === 'komiks') return sek.komiks_wersja === 'slajdy' ? 'slajdy' : 'druk';
  return 'druk';
}
export async function wWersji(wersja, fn) {
  const przed = wymuszonaWersja;
  wymuszonaWersja = wersja;
  try { return await fn(); } finally { wymuszonaWersja = przed; }
}
function wWersjiTeraz(wersja, fn) { const przed = wymuszonaWersja; wymuszonaWersja = wersja; try { return fn(); } finally { wymuszonaWersja = przed; } }
// Wygląd kadrów wersji: slajdy – zawsze „slajdy”, druk – zapisany wygląd druku.
function wygladKadrow(p) {
  const w = wersjaRobocza(p);
  const g = wygladKadrowProjektu(p);
  if (w === 'slajdy') return 'slajdy';
  if (w === 'druk' && g === 'slajdy') return p.komiks_kadry?.druk?.wyglad && p.komiks_kadry.druk.wyglad !== 'slajdy' ? p.komiks_kadry.druk.wyglad : 'ramki';
  return g;
}
// Strony komiksu bez slajdu tytułowego (#470) – tylko strony z ujęciami scenariusza.
export const stronyKomiksu = (p) => {
  const w = wersjaRobocza(p);
  const sekcje = new Set((w ? [w === 'slajdy' ? sekcjaSlajdow(p) : sekcjaDruku(p)] : sekcjeKomiksu(p)).map((s) => s.id));
  return (sekcje.size ? p.strony.filter((s) => sekcje.has(s.sekcja)) : p.strony).filter((s) => !s.slajd_tytulowy);
};

// Slajd tytułowy (#470): okładka zostaje w formacie druku i nie idzie do slajdów – zamiast niej pierwszy slajd z tytułem
// i obrazem z przodu okładki (bez okładki albo obrazu na przodzie – obraz pierwszego ujęcia). Tryb Slajdy – w sekcji
// komiksu, Rozkładany + slajdy – w sekcji slajdów; w druku go nie ma. Wyłączany w Przeglądzie studia
// (komiks_kadry.slajd_tytulowy = false). Elementy z_tytulu odnawiają się przy składaniu, dodane ręcznie zostają.
export const maSlajdTytulowy = (p = stan.projekt) => p?.komiks_kadry?.slajd_tytulowy !== false;
export function przodOkladki(p = stan.projekt) {
  const sek = p.sekcje.find((x) => jestOkladka(x));
  const st = sek && p.strony.find((x) => x.sekcja === sek.id);
  if (!st) return { obraz: null, tytul: '', pismo: null };
  let g = null;
  try { g = geometriaOkladki(p, sek); } catch { g = null; }
  const naPrzodzie = (o) => !g || przypiecie(o, g, sek.wydruk?.spad_mm || 0) === 'przod';
  const pole = (o) => (o.width || 0) * Math.abs(o.scaleX ?? 1) * (o.height || 0) * Math.abs(o.scaleY ?? 1);
  const pismo = (o) => (o.fontSize || 0) * Math.abs(o.scaleY ?? 1);
  const obraz = (st.obiekty || []).filter((o) => o.zasob && p.zasoby?.[o.zasob] && naPrzodzie(o)).sort((a, b) => pole(b) - pole(a))[0];
  const tytul = (st.obiekty || []).filter((o) => o.type === 'textbox' && String(o.text || '').trim() && naPrzodzie(o)).sort((a, b) => pismo(b) - pismo(a))[0];
  return { obraz: obraz?.zasob || null, tytul: String(tytul?.text || '').trim(), pismo: tytul?.fontFamily || null };
}
// Sekcja, w której powinien być slajd tytułowy (null – nie ma slajdów albo tryb ręczny).
function sekcjaTytulowa(p) {
  if (dwieWersje(p)) return sekcjaSlajdow(p);
  const tryb = trybKomiksu(p);
  if (tryb === 'swobodny' || tryb === 'ksiazka-slajdy') return null;
  const sek = sekcjeKomiksu(p)[0];
  return sek && formatSlajdu(sek) && wygladKadrowProjektu(p) === 'slajdy' ? sek : null;
}
// Wersje do eksportu PDF (#468, #470): sekcja slajdów i czy jest wersja druku (Rozkładany + slajdy); w trybie Slajdy
// slajdy to sekcja komiksu, a reszta projektu (okładka…) – dodatki z druku. null – komiks bez slajdów.
export function wersjeEksportu(p = stan.projekt) {
  if (dwieWersje(p)) return { slajdy: sekcjaSlajdow(p).id, druk: true };
  const sek = sekcjaTytulowa(p) || (trybKomiksu(p) === 'slajdy' ? sekcjeKomiksu(p)[0] : null);
  return sek ? { slajdy: sek.id, druk: false } : null;
}
export function ustawSlajdTytulowy(p = stan.projekt) {
  const biezaca = p === stan.projekt ? p.strony[stan.indeks]?.id : null;
  const st = slajdTytulowyW(p);
  // dodany albo usunięty slajd – edytor zostaje na tej samej stronie (usunięta – pierwsza strona komiksu)
  if (biezaca) { const i = p.strony.findIndex((x) => x.id === biezaca); stan.indeks = i >= 0 ? i : Math.max(0, p.strony.indexOf(stronyKomiksu(p)[0])); }
  return st;
}
function slajdTytulowyW(p) {
  const sek = maSlajdTytulowy(p) ? sekcjaTytulowa(p) : null;
  // w innych sekcjach (druk, po wyjściu ze slajdów) – bez slajdu tytułowego
  const zbedne = p.strony.filter((st) => st.slajd_tytulowy && st.sekcja !== sek?.id);
  if (zbedne.length) p.strony = p.strony.filter((st) => !zbedne.includes(st));
  if (!sek) return null;
  let st = p.strony.find((x) => x.slajd_tytulowy && x.sekcja === sek.id);
  if (!st) {
    st = { ...nowaStrona(t('komiks.slajdTytulowy'), sek.id), slajd_tytulowy: true };
    const i = p.strony.findIndex((x) => x.sekcja === sek.id);
    p.strony.splice(i >= 0 ? i : p.strony.length, 0, st);
    uporzadkujStrony(p);
  }
  const w = sek.wydruk.szerokosc_mm; const h = sek.wydruk.wysokosc_mm;
  const przod = przodOkladki(p);
  const pierwsze = planStron(p)[0]?.ujecia?.[0];
  const obraz = przod.obraz || (pierwsze ? obrazUjecia(p, pierwsze.s.nr, pierwsze.k.nr, true) : null);
  const tytul = przod.tytul || p.nazwa || '';
  const r = (v) => Math.round(v * 100) / 100;
  const tlo = { ...elementKadru([{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }], 1, { id: uid('o'), obrys: null, grubosc: 0, tlo: '#1a1a1a' }),
    nazwa: t('komiks.slajdTytulowyObraz'), z_tytulu: true, ...(obraz ? { zasob: obraz, obraz_kadr: { x: 0, y: 0, skala: 1 } } : {}) };
  const pas = { type: 'rect', id: uid('o'), left: 0, top: r(h * 0.7), width: r(w), height: r(h * 0.3), fill: '#000000', opacity: 0.55, strokeWidth: 0, nazwa: t('komiks.slajdTytulowyPas'), z_tytulu: true };
  const napis = { type: 'textbox', id: uid('o'), left: r(w * 0.06), top: r(h * 0.76), width: r(w * 0.88), text: tytul, tytul_auto: tytul, styles: [], fontFamily: przod.pismo || (biezacyJezyk() === 'uk' ? 'Pangolin' : 'Bangers'), fontSize: r(h * 0.1), fill: '#ffffff',
    textAlign: 'center', lineHeight: 1.05, nazwa: t('komiks.slajdTytulowyNapis'), z_tytulu: true };
  // napis zostaje z wyglądem i miejscem z edytora; tekst – nowy tytuł, chyba że wpisano własny
  const stary = (st.obiekty || []).find((o) => o.z_tytulu && o.type === 'textbox');
  if (stary && stary.text === stary.tytul_auto) Object.assign(stary, { text: tytul, tytul_auto: tytul });
  // obraz – zawsze aktualny z okładki (albo pierwszego ujęcia); pas zostaje, jak go ustawiono
  const staryPas = (st.obiekty || []).find((o) => o.z_tytulu && o.type === 'rect');
  st.obiekty = [tlo, staryPas || pas, stary || napis, ...(st.obiekty || []).filter((o) => !o.z_tytulu)];
  stan.miniatury?.delete?.(st.id);
  return st;
}
export async function ustawDymki({ kolumnaTekstu = null } = {}) {
  const tb = scenariuszProjektu();
  if (!tb) { powiadom(t('komiks.brakScenariusza'), true); return null; }
  zapiszBiezacyCel();
  const p = stan.projekt;
  zapamietajUkladyDymkow(p); // dymki przesunięte na stronie – ułożenie ujęcia (#462)
  const wynik = dymkiZKwestii(p, { kolumnaTekstu });
  if (dwieWersje(p) && !wymuszonaWersja) wWersjiTeraz(wersjaRobocza(p) === 'slajdy' ? 'druk' : 'slajdy', () => dymkiZKwestii(p, { kolumnaTekstu })); // #467
  await zaladujCel();
  zaplanujZapis();
  powiadom(t('komiks.ustawionoDymki', { dodane: wynik.dodane, zmienione: wynik.zmienione, usuniete: wynik.usuniete }) + (wynik.pominiete.length ? ` ${t('komiks.pominieto', { lista: wynik.pominiete.slice(0, 3).join('; ') })}` : ''), wynik.pominiete.length > 0);
  return wynik;
}
// Dymki z kwestii scenariusza na stronach komiksu (bez zapisu i powiadomienia): nowe – w miejscu z ułożenia ujęcia.
function dymkiZKwestii(p, { kolumnaTekstu = null } = {}) {
  const tb = scenariuszProjektu();
  if (!tb) return { dodane: 0, zmienione: 0, usuniete: 0, pominiete: [] };
  const sekcja = (s) => p.sekcje.find((x) => x.id === s.sekcja) || p.sekcje[0];
  const wymiaryStrony = (s) => {
    const w = sekcja(s).wydruk; const m = w.marginesy || {};
    const lewy = m.zewnetrzny ?? m.lewy ?? 10; const prawy = m.wewnetrzny ?? m.prawy ?? 10;
    return { lewy, gora: m.gora ?? 10, szer: w.szerokosc_mm - lewy - prawy, wys: w.wysokosc_mm - (m.gora ?? 10) - (m.dol ?? 10) };
  };
  let n = 0;
  const dialog = stylKomiksu(p, 'dialog');
  // wspólny wygląd dymków (#473): kolory nadaje zastosujWygladDymkow (z wyjątkami), nie kolor postaci w dialogach
  const wspolny = maWygladDymkow(p);
  const wynik = dymkiZTabeli({ strony: stronyKomiksu(p) }, tb, { kolorPostaci: (imie) => (wspolny ? null : kolorPostaci(p, imie)), styl: { id: dialog.id, wartosci: wartosciStylu(dialog) }, kolumnaTekstu, wymiaryStrony, noweId: () => `dym_${Date.now().toString(36)}_${(n += 1)}`, uklad: (klucz) => zapisanyUklad(p, klucz) });
  ulozDymkiWedlugUjec(p); // każdy dymek z ułożeniem – według obrazu ujęcia w swoim kadrze (#464), także nowy
  if (wspolny) zastosujWygladDymkow(p, stronyKomiksu(p).map((s) => s.obiekty || []));
  return wynik;
}
function ulozDymkiWedlugUjec(p) {
  for (const st of stronyKomiksu(p)) {
    for (const d of st.obiekty || []) {
      const u = d.z_dialogu?.klucz && zapisanyUklad(p, d.z_dialogu.klucz);
      if (!u) continue;
      const [a, b] = d.z_dialogu.klucz.split('|').map(Number);
      const kadr = (st.obiekty || []).find((o) => o.kadr_nr != null && o.z_ujecia?.strona === a && o.z_ujecia.kadr === b);
      if (kadr) ulozDymek(d, prostokatObrazu(p, kadr), u);
    }
  }
}
// Dwie wersje (#467): dymki przesunięte w wersji roboczej – ułożenie ujęcia – i te same dymki w drugiej wersji.
export function synchronizujWersje(p = stan.projekt) {
  if (!dwieWersje(p)) return;
  zapamietajUkladyDymkow(p);
  wWersjiTeraz(wersjaRobocza(p) === 'slajdy' ? 'druk' : 'slajdy', () => ulozDymkiWedlugUjec(p));
}

// Wybór wersji językowej przed ustawieniem dymków, gdy scenariusz ma kilka kolumn tekstu (tekst_pl, tekst_en…).
export async function ustawDymkiZWyborem() {
  const tb = scenariuszProjektu();
  const kolumny = tb ? kolumnyTekstu(tb) : [];
  if (kolumny.length <= 1) return ustawDymki();
  let dlg = $('#dlg-dymki-jezyk');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'dlg-dymki-jezyk'; document.body.append(dlg); }
  dlg.innerHTML = `<form method="dialog" class="formularz"><h2>${t('komiks.ustawDymki')}</h2><p class="ciche">${t('komiks.ktoraKolumna')}</p>
    <label class="pole"><span>${t('komiks.kolumnaTekstu')}</span><select name="kolumna">${kolumny.map((k) => `<option>${k}</option>`).join('')}</select></label>
    <div class="przyciski-dialogu"><button class="przycisk" value="nie">${t('komiks.anuluj')}</button><button class="przycisk glowny" value="tak">${t('komiks.ustawDymki')}</button></div></form>`;
  return new Promise((ok) => {
    dlg.addEventListener('close', async () => ok(dlg.returnValue === 'tak' ? await ustawDymki({ kolumnaTekstu: dlg.querySelector('select').value }) : null), { once: true });
    dlg.returnValue = '';
    dlg.showModal();
  });
}

// Dymek w stylu „Dialog” i napis w stylu „Efekt dźwiękowy” (#367) – styl dochodzi do projektu przy pierwszym użyciu.
export function wStyluKomiksu(obj, rodzaj) {
  if (!obj) return obj;
  const styl = stylKomiksu(stan.projekt, rodzaj);
  zastosujStyl(obj, styl);
  const w = obj.dymek && wygladDymka(stan.projekt, obj.dymek.rodzaj); // nowy dymek – we wspólnym wyglądzie (#473)
  if (w) { obj.dymek = { ...obj.dymek, ...w }; obj.dirty = true; }
  edytor.canvas.requestRenderAll();
  edytor.zatwierdz?.();
  zaplanujZapis();
  return obj;
}
export const dymekWStylu = () => wStyluKomiksu(edytor.dodajDymek('mowa'), 'dialog');
export const efektDzwiekowy = () => {
  const o = edytor.dodajTekst(t('komiks.efektTekst'));
  if (o) o.set({ width: 70, nazwa: t('komiks.stylEfekt') });
  return wStyluKomiksu(o, 'efekt');
};

// ---------- Wgraj strony (#369): wiele plików albo ZIP; numer w nazwie mówi, gdzie trafia obraz ----------
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif', svg: 'image/svg+xml' };
async function plikiZWyboru(pliki) {
  const wynik = [];
  for (const f of pliki) {
    if (/\.zip$/i.test(f.name)) {
      const JSZip = await biblioteka('js/zewnetrzne/jszip-3.10.1.min.js', 'JSZip', 'modułu ZIP');
      const zip = await JSZip.loadAsync(await f.arrayBuffer());
      for (const w of Object.values(zip.files)) {
        if (w.dir || /(^|\/)(__MACOSX|\.)/.test(w.name)) continue;
        const nazwa = w.name.split('/').pop();
        const typ = MIME[(nazwa.split('.').pop() || '').toLowerCase()];
        if (typ) wynik.push({ nazwa, blob: new Blob([await w.async('arraybuffer')], { type: typ }) });
      }
    } else wynik.push({ nazwa: f.name, blob: f });
  }
  return wynik;
}

export async function importujStrony(pliki) {
  const p = stan.projekt;
  if (!p) return null;
  const lista = await plikiZWyboru([...pliki]);
  const plan = planImportu(lista.map((x) => x.nazwa));
  if (!plan.strony.length && !plan.kadry.length && !plan.bezNumeru.length) { powiadom(t('komiks.nicDoWgrania'), true); return null; }
  zapiszBiezacyCel();
  const sekcja = typSekcji(biezacaSekcja()) === 'komiks' ? biezacaSekcja() : (p.sekcje.find((x) => typSekcji(x) === 'komiks') || biezacaSekcja());
  // brakujące strony komiksu dochodzą na końcu sekcji
  const potrzeba = Math.max(0, ...plan.strony.map((x) => x.strona), ...plan.kadry.map((x) => x.strona));
  let strony = stronyKomiksu(p);
  for (let n = strony.length + 1; n <= potrzeba; n += 1) p.strony.push(nowaStrona(`Strona ${n}`, sekcja.id));
  uporzadkujStrony(p);
  strony = stronyKomiksu(p);
  const plik = (nazwa) => lista.find((x) => x.nazwa === nazwa).blob;
  const obraz = async (nazwa) => {
    const blob = plik(nazwa);
    const { id, nazwa: n } = await przyjmijPlik(p, blob, nazwa);
    return { id, nazwa: n, idElementu: uid('o'), ...(await wymiaryPliku(blob)) };
  };
  const { szerokosc_mm: w, wysokosc_mm: h, spad_mm: spad = 0 } = sekcja.wydruk;
  const pominiete = [...plan.pominiete];
  for (const x of plan.strony) wstawStrone(strony[x.strona - 1], await obraz(x.nazwa), { w, h, spad });
  let kadry = 0;
  for (const x of plan.kadry) {
    if (wstawDoKadru(strony[x.strona - 1], x.kadr, await obraz(x.nazwa))) kadry += 1;
    else pominiete.push(t('komiks.brakKadru', { plik: x.nazwa, strona: x.strona, kadr: x.kadr }));
  }
  // G2: pliki bez numeru (np. z Gemini albo Flow) – po kolei do pustych kadrów, od bieżącej strony komiksu dalej.
  if (plan.bezNumeru.length) {
    const od = Math.max(0, strony.indexOf(p.strony[stan.indeks]));
    const wolne = pusteKadry(strony, od);
    plan.bezNumeru.forEach((nazwa, i) => { if (!wolne[i]) pominiete.push(t('komiks.brakPustegoKadru', { plik: nazwa })); });
    for (const [i, nazwa] of plan.bezNumeru.entries()) {
      if (!wolne[i]) break;
      if (wstawDoKadru(wolne[i].strona, wolne[i].kadr, await obraz(nazwa))) kadry += 1;
    }
  }
  await zaladujCel();
  zaplanujZapis();
  powiadom(t('komiks.wgrano', { strony: plan.strony.length, kadry }) + (pominiete.length ? ` ${t('komiks.pominieto', { lista: pominiete.slice(0, 3).join('; ') })}` : ''), pominiete.length > 0);
  return { strony: plan.strony.length, kadry, pominiete };
}
export function wybierzStrony() {
  let wej = $('#plik-strony-komiksu');
  if (!wej) {
    wej = Object.assign(document.createElement('input'), { type: 'file', id: 'plik-strony-komiksu', multiple: true, accept: 'image/*,.zip', hidden: true });
    wej.addEventListener('change', async () => {
      try { await importujStrony(wej.files); } catch (e) { console.error(e); powiadom(e.message, true); }
      wej.value = '';
    });
    document.body.append(wej);
  }
  wej.click();
}

// ---------- Webtoon (#371): strony komiksu jedna pod drugą, 800 px szerokości, kawałki do 1280 px w ZIP-ie ----------
const wczytajObraz = (url) => new Promise((ok, zle) => { const i = new Image(); i.onload = () => ok(i); i.onerror = zle; i.src = url; });
export async function eksportWebtoon({ szerokosc = 800, max = 1280, pobierzPlik = true } = {}) {
  const p = stan.projekt;
  if (!p) return null;
  zapiszBiezacyCel();
  const { rozwin } = await import('../serie.js');
  const { renderujCel } = await import('../zlozenie.js');
  const ciag = rozwin(p);
  const egz = ciag.egzemplarze.filter((e) => !e.pusta && typSekcji(e.sekcja) === 'komiks');
  if (!egz.length) { powiadom(t('komiks.webtoonBrak'), true); return null; }
  powiadom(t('komiks.webtoonTrwa', { ile: egz.length }));
  const obrazy = [];
  for (const e of egz) obrazy.push(await wczytajObraz(await renderujCel(p, e, { szerokoscPx: szerokosc, spad: false, ciag, oryginaly: true })));
  const kawalki = kawalkiWebtoonu(obrazy.map((o) => Math.round((o.naturalHeight * szerokosc) / o.naturalWidth)), max);
  const JSZip = await biblioteka('js/zewnetrzne/jszip-3.10.1.min.js', 'JSZip', 'modułu ZIP');
  const zip = new JSZip();
  for (const [i, k] of kawalki.entries()) {
    const c = Object.assign(document.createElement('canvas'), { width: szerokosc, height: k.h });
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, szerokosc, k.h);
    for (const q of k.czesci) {
      const o = obrazy[q.strona]; const skala = o.naturalWidth / szerokosc;
      ctx.drawImage(o, 0, q.sy * skala, o.naturalWidth, q.h * skala, 0, q.dy, szerokosc, q.h);
    }
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/png'));
    zip.file(`${String(i + 1).padStart(2, '0')}.png`, blob);
  }
  const plik = await zip.generateAsync({ type: 'blob' });
  const nazwa = `${String(p.nazwa || 'komiks').replace(/[\\/:*?"<>|]+/g, '_')} – webtoon.zip`;
  if (pobierzPlik) {
    const url = URL.createObjectURL(plik);
    pobierz(nazwa, url);
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  powiadom(t('komiks.webtoonGotowe', { ile: kawalki.length }));
  return { nazwa, kawalki: kawalki.map((k) => k.h), plik };
}

// ---------- Mostek (#371): dwa zaznaczone dymki – połącz; jeden połączony – rozłącz ----------
export function mostekDymkow() {
  const a = edytor.canvas.getActiveObject();
  const lista = (a instanceof fabric.ActiveSelection ? a.getObjects() : [a]).filter((o) => o?.dymek);
  const wszystkie = edytor.canvas.getObjects();
  if (lista.length === 2) {
    const [x, y] = lista.sort((p, q) => wszystkie.indexOf(p) - wszystkie.indexOf(q));
    for (const o of wszystkie) if (o.dymek?.mostek && [x.id, y.id].includes(o.dymek.mostek)) o.dymek = { ...o.dymek, mostek: undefined };
    x.dymek = { ...x.dymek, mostek: y.id };
    y.dymek = { ...y.dymek, mostek: undefined };
    powiadom(t('komiks.mostekPolaczono'));
  } else if (lista.length === 1 && wszystkie.some((o) => o.dymek?.mostek && (o === lista[0] || o.dymek.mostek === lista[0].id))) {
    for (const o of wszystkie) if (o.dymek?.mostek && (o === lista[0] || o.dymek.mostek === lista[0].id)) o.dymek = { ...o.dymek, mostek: undefined };
    powiadom(t('komiks.mostekRozlaczono'));
  } else { powiadom(t('komiks.mostekPodpowiedz'), true); return false; }
  for (const o of wszystkie) if (o.dymek && o.dymek.mostek === undefined && 'mostek' in o.dymek) delete o.dymek.mostek;
  edytor.canvas.requestRenderAll();
  edytor.zatwierdz?.();
  zaplanujZapis();
  return true;
}

// ---------- Rysuj kadry z AI (C3, #374): opisy ze scenariusza i kart, obrazy wzorcowe, styl projektu ----------
async function wzorzecKarty(nazwa) {
  const id = nazwa ? poNazwie(stan.projekt, nazwa) : null;
  if (!id) return null;
  const url = await dataUrlZasobu(stan.projekt, id).catch(() => null);
  const m = /^data:([^;]+);base64,(.*)$/.exec(url || '');
  return m ? { typ: m[1], dane: m[2] } : null;
}
export function planKadrowStrony() {
  const p = stan.projekt;
  const strony = stronyKomiksu(p);
  const nr = strony.indexOf(p.strony[stan.indeks]) + 1;
  const kadry = kadryNaStronie().sort((a, b) => a.kadr_nr - b.kadr_nr);
  // kadry złożone z ujęć (#451, także slajdy): opis z ujęcia scenariusza przypisanego do kadru
  const plan = kadry.length && kadry.every((o) => o.z_ujecia) ? pozycjeUjec(kadry.map((o) => o.z_ujecia)).map((x, i) => ({ ...x, kadr: kadry[i].kadr_nr }))
    : kadryStrony(p, scenariuszProjektu(), nr, kadry.length, biezacyJezyk());
  // kadr z obrazem z AI: opis, z którego powstał (D11 – „jeszcze raz” bez składania od nowa)
  return { nr, pozycje: plan.map((x, i) => ({ ...x, obiekt: kadry[i], poprzedni: kadry[i]?.zasob ? p.zasoby[kadry[i].zasob]?.ai?.opis || '' : '' })) };
}
// Czy obraz jest pusty (#443): nie wczytuje się albo prawie cały jest biały lub przezroczysty – model czasem oddaje
// pustą kartkę zamiast kadru. Próbka 32 × 32 piksele.
export async function obrazPusty(dataUrl) {
  try {
    const img = new Image();
    img.src = dataUrl;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = 32; c.height = 32;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, 32, 32);
    const d = g.getImageData(0, 0, 32, 32).data;
    let tresc = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 16 && Math.min(d[i], d[i + 1], d[i + 2]) < 240) tresc += 1;
    return tresc < 0.02 * 32 * 32;
  } catch { return true; }
}
// Pusty pas na obrazie (#456): model czasem zostawia „miejsce na tekst” – jednolity pas (biały, czarny albo szary)
// przez całą szerokość albo wysokość. Próbka 64 × 64: rzędy (gdziekolwiek) albo kolumny przy krawędzi, jednolite
// i do siebie podobne, na co najmniej 1/8 obrazu.
export async function pustyPas(dataUrl) {
  try {
    const img = new Image();
    img.src = dataUrl;
    await img.decode();
    const N = 64;
    const c = document.createElement('canvas');
    c.width = N; c.height = N;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data;
    const px = (x, y) => { const i = (y * N + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    // linia jednolita: mały rozrzut jasności i barwa neutralna (biel, czerń, szarość) – niebo czy ściana mają kolor
    const linia = (punkty) => {
      const j = punkty.map(([a, b, cc]) => 0.299 * a + 0.587 * b + 0.114 * cc);
      const sr = punkty.reduce((acc, q) => acc.map((v, i) => v + q[i] / punkty.length), [0, 0, 0]);
      const nas = (Math.max(...sr) - Math.min(...sr)) / Math.max(1, Math.max(...sr));
      return { jedn: Math.max(...j) - Math.min(...j) < 14 && nas < 0.12, sr };
    };
    const podobne = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 14);
    const najdluzszy = (linie) => {
      let naj = 0; let dl = 0; let pop = null;
      for (const l of linie) {
        if (l.jedn && pop && podobne(l.sr, pop.sr)) dl += 1; else dl = l.jedn ? 1 : 0;
        pop = l.jedn ? l : null;
        naj = Math.max(naj, dl);
      }
      return naj;
    };
    const rzedy = Array.from({ length: N }, (_, y) => linia(Array.from({ length: N }, (__, x) => px(x, y))));
    const kolumny = Array.from({ length: N }, (_, x) => linia(Array.from({ length: N }, (__, y) => px(x, y))));
    const prog = N / 8;
    const krawedz = (l) => Math.max(najdluzszy(l.slice(0, Math.ceil(prog) + 4)), najdluzszy([...l].reverse().slice(0, Math.ceil(prog) + 4)));
    return najdluzszy(rzedy) >= prog || krawedz(kolumny) >= prog;
  } catch { return false; }
}
// Rysowanie kadrów po kolei (okno [Rysuj kadry] i czat AI): obrazy wzorcowe kart, styl projektu, proporcje kadru.
// Kadr, który po rysowaniu nie ma obrazu albo ma pusty, to błąd – nie sukces (#443).
// wzorStylu (#448): obraz stylu tylko dla tego rysowania (nazwa obrazu projektu; "" – bez); domyślnie – z projektu.
export async function rysujPozycje(pozycje, { jakosc = JAKOSC_KOMIKSU, postep = () => {}, wynik = { zl: 0, gotowe: 0 }, wzorStylu = wzorStyluProjektu(stan.projekt) } = {}) {
  const puste = [];
  for (const x of pozycje) {
    postep(wynik.gotowe + 1);
    const wzorce = (await Promise.all(x.obrazy.map(wzorzecKarty))).filter(Boolean);
    const o = x.obiekt;
    const w = await generujIWstaw({ opis: x.opis, jakosc, proporcja: proporcjaRamki(o.width * o.scaleX, o.height * o.scaleY), cel: o, wzorce, styl: stylProjektu(stan.projekt), wzorStylu: wzorStylu || null, potwierdzono: true });
    wynik.zl += w.zl;
    const wRamce = o.zasob === w.id || edytor.canvas?.getObjects().some((q) => q.zasob === w.id);
    const dane = await dataUrlZasobu(stan.projekt, w.id).catch(() => '');
    if (!wRamce || await obrazPusty(dane)) { puste.push(x.kadr); continue; }
    if (await pustyPas(dane)) { stan.projekt.zasoby[w.id].ai = { ...(stan.projekt.zasoby[w.id].ai || {}), pustyPas: true }; (wynik.pasy ||= []).push(x.kadr); }
    wynik.gotowe += 1;
  }
  wynik.puste = puste;
  if (puste.length) throw new Error(t('komiks.kadryPuste', { kadry: puste.join(', '), zl: opisKosztu(wynik.zl, biezacyJezyk()) }));
  return wynik;
}
const zWzoremStylu = () => (wzorStyluProjektu(stan.projekt) ? 1 : 0);
export const szacujPozycje = (pozycje, jakosc = JAKOSC_KOMIKSU) => pozycje.reduce((a, x) => a + szacujObraz({ ...JAKOSCI_OBRAZU[jakosc], znakiOpisu: x.opis.length + 300, wzorce: x.obrazy.length + zWzoremStylu() }), 0);

// Cała strona komiksu jednym obrazem (C3, E5): jeden obraz z ramkami kadrów narysowanymi przez AI – taniej niż kadr po
// kadrze i spójniej (jedno światło, jedna kreska). Opisy kadrów w kolejności czytania, układ rzędów z kadrów strony,
// obrazy wzorcowe wszystkich postaci i miejsc. Obraz idzie na całą stronę ze spadem, kadry strony znikają (są na
// obrazie), dymki zostają nad nim.
export function opisCalejStrony(pozycje, opisy) {
  const rzedy = [];
  for (const x of [...pozycje].sort((a, b) => a.obiekt.top - b.obiekt.top || a.obiekt.left - b.obiekt.left)) {
    const r = rzedy.find((q) => Math.abs(q.top - x.obiekt.top) < 8);
    if (r) r.ile += 1; else rzedy.push({ top: x.obiekt.top, ile: 1 });
  }
  const uklad = rzedy.map((r, i) => `row ${i + 1}: ${r.ile} panel${r.ile > 1 ? 's' : ''}`).join(', ');
  return `One complete comic book page with ${pozycje.length} panels in reading order (${uklad}), thin black panel borders and narrow white gutters between panels. Every panel is filled with its scene to the panel borders – never leave space for speech bubbles or text: no empty bands, blank or solid-colour areas; do not draw any speech bubbles, caption boxes or empty frames (bubbles are laid over the finished page later). ${opisy.map((o) => o.trim()).join(' ')}`;
}
export async function rysujCalaStrone(pozycje, opisy, { jakosc = JAKOSC_KOMIKSU } = {}) {
  zapiszBiezacyCel();
  const strona = stan.projekt.strony[stan.indeks];
  const { szerokosc_mm: w, wysokosc_mm: h, spad_mm: spad = 0 } = biezacaSekcja().wydruk;
  const imiona = [...new Set(pozycje.flatMap((x) => x.obrazy))].slice(0, 6);
  const wzorce = (await Promise.all(imiona.map(wzorzecKarty))).filter(Boolean);
  const wynik = await generujIWstaw({ opis: opisCalejStrony(pozycje, opisy), jakosc, proporcja: proporcjaRamki(w + 2 * spad, h + 2 * spad), wzorce, styl: stylProjektu(stan.projekt), wzorStylu: wzorStyluProjektu(stan.projekt), naStrone: false, potwierdzono: true });
  const blob = await (await fetch(await dataUrlZasobu(stan.projekt, wynik.id))).blob();
  wstawStrone(strona, { id: wynik.id, nazwa: wynik.nazwa, idElementu: uid('o'), ...(await wymiaryPliku(blob)) }, { w, h, spad });
  await zaladujCel();
  zaplanujZapis();
  return wynik;
}

export function oknoRysujKadry() {
  if (!wKomiksie()) return;
  zapiszBiezacyCel();
  const { nr, pozycje } = planKadrowStrony();
  if (!pozycje.length) { powiadom(t('komiks.rysujBrakKadrow'), true); return; }
  let dlg = $('#dlg-rysuj-kadry');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'dlg-rysuj-kadry'; document.body.append(dlg); }
  dlg.innerHTML = `<form method="dialog" class="formularz"><h2>${t('komiks.rysujTytul', { nr })}</h2><p class="ciche">${t('komiks.rysujOpis')}</p>
    <div class="kadry-ai">${pozycje.map((x, i) => `<div class="kadr-ai"><div class="naglowek-kadru-ai">${x.obiekt.zasob ? `<img class="miniatura-kadru" alt="" src="${adresZasobu(stan.projekt.zasoby[x.obiekt.zasob]) || ''}">` : '<span class="miniatura-kadru pusta" aria-hidden="true"></span>'}<label class="przelacznik"><input type="checkbox" name="k${i}"${x.obiekt.zasob ? '' : ' checked'}><span>${t('komiks.kadrNr', { nr: x.kadr })}${x.postacie.length ? ` – ${x.postacie.map((q) => q.imie).join(', ')}` : ''}${x.obiekt.zasob ? ` ${t('komiks.rysujMaObraz')}` : ''}</span></label>${x.poprzedni ? `<button type="button" class="przycisk maly" data-ze-scenariusza="${i}">${t('komiks.rysujZeScenariusza')}</button>` : ''}</div><textarea name="o${i}" rows="3"></textarea>${x.poprzedni ? `<p class="ciche">${t('komiks.rysujPoprzedni')}</p>` : ''}</div>`).join('')}</div>
    <label class="przelacznik"><input type="checkbox" name="cala"><span>${t('komiks.rysujCalaStrone')}</span></label>
    <label class="pole"><span>${t('aiObraz.jakosc')}</span><select name="jakosc"><option value="szkic">${t('aiObraz.jakoscSzkic')}</option><option value="dokladny" selected>${t('aiObraz.jakoscDokladny')}</option><option value="pro">${t('aiObraz.jakoscPro')}</option></select><span class="ciche">${t('komiks.jakoscPodpowiedz')}</span></label>
    <p class="koszt-ai" aria-live="polite"></p><p class="blad-ai" role="alert" hidden></p>
    <p class="uwaga-ai" data-rola="bez-klucza" hidden>${t('komiks.rysujBezKlucza')}</p>
    <div class="przyciski-dialogu"><button class="przycisk" type="button" data-rola="kopiuj-opisy">${t('komiks.kopiujOpisy')}</button><button class="przycisk" type="button" data-rola="anuluj">${t('komiks.anuluj')}</button><button class="przycisk glowny" type="submit" value="tak">${t('komiks.rysuj')}</button></div></form>`;
  const f = dlg.querySelector('form');
  pozycje.forEach((x, i) => { f.elements[`o${i}`].value = x.poprzedni || x.opis; });
  for (const b of dlg.querySelectorAll('[data-ze-scenariusza]')) b.addEventListener('click', () => { const i = Number(b.dataset.zeScenariusza); f.elements[`o${i}`].value = pozycje[i].opis; f.elements[`k${i}`].checked = true; f.dispatchEvent(new Event('change')); });
  const wybrane = () => pozycje.map((x, i) => i).filter((i) => f.elements[`k${i}`].checked);
  const policz = () => {
    const j = JAKOSCI_OBRAZU[f.elements.jakosc.value];
    if (f.elements.cala.checked) {
      // jeden obraz: wszystkie opisy, wzorce wszystkich postaci i miejsc
      const zl = szacujObraz({ ...j, znakiOpisu: pozycje.reduce((a, x, i) => a + f.elements[`o${i}`].value.length, 400), wzorce: Math.min(6, new Set(pozycje.flatMap((x) => x.obrazy)).size) + zWzoremStylu() });
      dlg.querySelector('.koszt-ai').textContent = t('komiks.rysujKosztStrony', { zl: opisKosztu(zl, biezacyJezyk()) });
      return;
    }
    const zl = wybrane().reduce((a, i) => a + szacujObraz({ ...j, znakiOpisu: f.elements[`o${i}`].value.length + 300, wzorce: pozycje[i].obrazy.length + zWzoremStylu() }), 0);
    dlg.querySelector('.koszt-ai').textContent = t('komiks.rysujKoszt', { ile: wybrane().length, zl: opisKosztu(zl, biezacyJezyk()) });
  };
  f.addEventListener('change', policz);
  policz();
  const blad = dlg.querySelector('.blad-ai');
  dlg.querySelector('[data-rola="anuluj"]').onclick = () => dlg.close('nie');
  // G3: opisy kadrów do darmowego AI (Gemini, Flow…) – ze stylem i prośbą o brak napisów; obrazy wracają przeciągnięciem.
  dlg.querySelector('[data-rola="kopiuj-opisy"]').onclick = async () => {
    const id = stan.projekt.komiks_ai?.styl || STYL_DOMYSLNY;
    const styl = id === STYL_WLASNY ? stylProjektu(stan.projekt) : `${t(`komiks.styl_${id}`)} (${stylProjektu(stan.projekt)})`;
    const tekst = [t('komiks.opisyNaglowek', { nr, styl }), ...pozycje.map((x, i) => `${f.elements[`o${i}`].value.trim()}\n${t('komiks.opisyBezNapisow')}`)].join('\n\n');
    try { await navigator.clipboard.writeText(tekst); powiadom(t('komiks.opisySkopiowane', { ile: pozycje.length })); } catch { powiadom(t('komiks.opisyNieSkopiowane'), true); }
  };
  // Bez klucza Gemini (F3): rysowanie wyszarzone, kopiowanie opisów działa.
  import('./sejf-ai.js').then(({ maKluczGemini }) => maKluczGemini()).then((ma) => {
    if (ma) return;
    f.querySelector('button[value="tak"]').disabled = true;
    dlg.querySelector('[data-rola="bez-klucza"]').hidden = false;
  });
  f.onsubmit = async (e) => {
    e.preventDefault();
    const lista = wybrane();
    const przycisk = f.querySelector('button[value="tak"]');
    if (f.elements.cala.checked) {
      przycisk.disabled = true; blad.hidden = true; przycisk.textContent = t('aiObraz.trwa');
      try {
        const w = await rysujCalaStrone(pozycje, pozycje.map((x, i) => f.elements[`o${i}`].value), { jakosc: f.elements.jakosc.value });
        dlg.close('tak');
        powiadom(t('komiks.rysujStroneGotowe', { zl: opisKosztu(w.zl, biezacyJezyk()) }));
      } catch (er) { blad.textContent = er.message; blad.hidden = false; } finally { przycisk.disabled = false; przycisk.textContent = t('komiks.rysuj'); }
      return;
    }
    if (!lista.length) return;
    przycisk.disabled = true; blad.hidden = true;
    const stan0 = { zl: 0, gotowe: 0 };
    try {
      await rysujPozycje(lista.map((i) => ({ ...pozycje[i], opis: f.elements[`o${i}`].value })), { jakosc: f.elements.jakosc.value, postep: (z) => { przycisk.textContent = t('komiks.rysujTrwa', { z, ile: lista.length }); }, wynik: stan0 });
      dlg.close('tak');
      powiadom(t('komiks.rysujGotowe', { ile: stan0.gotowe, zl: opisKosztu(stan0.zl, biezacyJezyk()) }));
      if (stan0.pasy?.length) powiadom(t('komiks.kadryPustyPas', { lista: stan0.pasy.join(', ') }), true); // #456
    } catch (er) {
      blad.textContent = `${stan0.gotowe ? `${t('komiks.rysujCzesciowo', { ile: stan0.gotowe })} ` : ''}${er.message}`; blad.hidden = false;
    } finally { przycisk.disabled = false; przycisk.textContent = t('komiks.rysuj'); }
  };
  dlg.returnValue = '';
  dlg.showModal();
}

// ---------- Scenariusz z AI (C4, C6, #375): z pomysłu albo z dokumentu → podgląd → tabela scenariusza i karty ----------
const UKLAD_DLA = { 1: '1', 2: '2-pion', 3: '3-duzy-gora', 4: '4-siatka', 5: '5', 6: '6-siatka' };
// Strony komiksu z za małą liczbą kadrów (i bez obrazów w kadrach) dostają układ na tyle kadrów, ile ma scenariusz.
function dopasujKadry(p, sc) {
  const sekcja = p.sekcje.find((x) => typSekcji(x) === 'komiks') || p.sekcje[0];
  const potrzeba = Math.max(...sc.sceny.map((w) => w.strona));
  for (let n = stronyKomiksu(p).length + 1; n <= potrzeba; n += 1) p.strony.push(nowaStrona(`Strona ${n}`, sekcja.id));
  uporzadkujStrony(p);
  const strony = stronyKomiksu(p);
  const wyglad = wygladKadrow(p);
  for (let n = 1; n <= potrzeba; n += 1) {
    const ile = Math.min(wyglad === 'slajdy' ? NAJWIECEJ_NA_SLAJDZIE : 6, Math.max(...sc.sceny.filter((x) => x.strona === n).map((x) => x.kadr), 1));
    const st = strony[n - 1];
    const kadry = (st.obiekty || []).filter((o) => o.kadr_nr != null);
    if (kadry.length >= ile || kadry.some((o) => o.zasob) || (st.obiekty || []).some((o) => o.type === 'image')) continue;
    const nowe = kadryDanych(sekcja, UKLADY_KADROW.find((u) => u.id === (wyglad === 'slajdy' && ile === 2 ? '2-poziom' : UKLAD_DLA[ile])), { wyglad, rynna: p.komiks_kadry?.rynna ?? 4 });
    st.obiekty = [...nowe, ...(st.obiekty || []).filter((o) => o.kadr_nr == null)];
  }
}
export async function rozpiszScenariusz({ zrodlo, tekst, stron, jezyk }) {
  const klucz = (await otwartySejf())?.klucz('gemini');
  if (!klucz) throw new Error(t('aiObraz.brakKlucza'));
  const odp = await zadanie(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_TEKSTU}:generateContent`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': klucz }, body: JSON.stringify(zapytanieScenariusza({ zrodlo, tekst, stron, jezyk, najwyzej: wygladKadrow(stan.projekt) === 'slajdy' ? NAJWIECEJ_NA_SLAJDZIE : null })),
  });
  const { tekst: json, uzycie } = tekstZOdpowiedzi(odp);
  const zl = kosztZUzycia(MODEL_TEKSTU, uzycie) || 0;
  zapiszWydatek(zl, { projekt: stan.projekt, model: MODEL_TEKSTU, rodzaj: 'scenariusz' });
  return { sc: scenariuszZOdpowiedzi(json), zl };
}
export function oknoScenariuszaAi() {
  if (!wKomiksie()) return;
  let dlg = $('#dlg-scenariusz-ai');
  if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'dlg-scenariusz-ai'; document.body.append(dlg); }
  dlg.innerHTML = `<form method="dialog" class="formularz"><h2>${t('komiks.scenAiTytul')}</h2>
    <div class="przelacznik-segmentowy" role="radiogroup"><label><input type="radio" name="zrodlo" value="pomysl" checked><span>${t('komiks.scenAiZPomyslu')}</span></label><label><input type="radio" name="zrodlo" value="dokument"><span>${t('komiks.scenAiZDokumentu')}</span></label></div>
    <div data-zrodlo="pomysl"><label class="pole"><span>${t('komiks.scenAiPomysl')}</span><textarea name="pomysl" rows="4"></textarea></label>
      <label class="pole waskie"><span>${t('komiks.scenAiStron')}</span><input type="number" name="stron" min="1" max="12" value="3"></label></div>
    <div data-zrodlo="dokument" hidden><label class="pole"><span>${t('komiks.scenAiPlik')}</span><input type="file" name="plik" accept=".txt,.md,.markdown,.docx,.odt"></label><p class="ciche">${t('komiks.scenAiPlikOpis')}</p></div>
    <p class="ciche">${t('komiks.scenAiOpis')}</p>
    <div class="podglad-scenariusza" hidden></div>
    <p class="koszt-ai" aria-live="polite">${t('komiks.scenAiKoszt', { zl: opisKosztu(szacujTekst({ znakiWe: 3000, znakiWy: 4000 }), biezacyJezyk()) })}</p><p class="blad-ai" role="alert" hidden></p>
    <div class="przyciski-dialogu"><button class="przycisk" type="button" data-rola="anuluj">${t('komiks.anuluj')}</button><button class="przycisk" type="button" data-rola="rozpisz">${t('komiks.scenAiRozpisz')}</button><button class="przycisk glowny" type="submit" value="tak" disabled>${t('komiks.scenAiZapisz')}</button></div></form>`;
  const f = dlg.querySelector('form');
  f.elements.pomysl.placeholder = t('komiks.scenAiPrzyklad');
  const blad = dlg.querySelector('.blad-ai');
  const podglad = dlg.querySelector('.podglad-scenariusza');
  const zapisz = f.querySelector('button[value="tak"]');
  let wynik = null;
  f.addEventListener('change', (e) => {
    if (e.target.name !== 'zrodlo') return;
    for (const d of dlg.querySelectorAll('[data-zrodlo]')) d.hidden = d.dataset.zrodlo !== f.elements.zrodlo.value;
  });
  dlg.querySelector('[data-rola="anuluj"]').onclick = () => dlg.close('nie');
  dlg.querySelector('[data-rola="rozpisz"]').onclick = async (e) => {
    const b = e.currentTarget;
    blad.hidden = true;
    try {
      const zrodlo = f.elements.zrodlo.value;
      let tekst = f.elements.pomysl.value.trim();
      if (zrodlo === 'dokument') {
        const plik = f.elements.plik.files?.[0];
        if (!plik) throw new Error(t('komiks.scenAiBrakPliku'));
        const JSZip = /\.(docx|odt)$/i.test(plik.name) ? await biblioteka('js/zewnetrzne/jszip-3.10.1.min.js', 'JSZip', 'modułu ZIP') : null;
        tekst = (await czytajPlikTekstu(plik, JSZip)).akapity.map((a) => a.tekst).join('\n').slice(0, 60000);
      }
      if (!tekst) throw new Error(t('komiks.scenAiBrakPomyslu'));
      b.disabled = true; b.textContent = t('aiTekst.trwa');
      const r = await rozpiszScenariusz({ zrodlo, tekst, stron: Number(f.elements.stron.value) || 3, jezyk: biezacyJezyk() });
      wynik = r.sc;
      const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      podglad.innerHTML = `<p><b>${esc(wynik.tytul)}</b> – ${t('komiks.scenAiPodsumowanie', { stron: Math.max(...wynik.sceny.map((w) => w.strona)), wierszy: wynik.sceny.length })}</p>
        <p class="ciche">${t('komiks.postacie')}: ${wynik.postacie.map((p) => esc(p.imie)).join(', ') || '–'} · ${t('komiks.miejsca')}: ${wynik.miejsca.map((m) => esc(m.nazwa)).join(', ') || '–'}</p>
        <div class="przewijany"><table class="tabela-podgladu"><tbody>${wynik.sceny.map((w) => `<tr><td>${w.strona}/${w.kadr}</td><td>${esc(w.postac)}</td><td>${esc(w.tekst)}</td><td class="ciche">${esc(w.opis_sceny)}</td></tr>`).join('')}</tbody></table></div>`;
      podglad.hidden = false;
      zapisz.disabled = false;
      dlg.querySelector('.koszt-ai').textContent = t('komiks.scenAiKosztPo', { zl: opisKosztu(r.zl, biezacyJezyk()) });
    } catch (er) { blad.textContent = er.message; blad.hidden = false; } finally { b.disabled = false; b.textContent = t('komiks.scenAiRozpisz'); }
  };
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (!wynik) return;
    zapiszBiezacyCel();
    const p = stan.projekt;
    const tb = scenariuszProjektu() || await otworzScenariusz({ bezOkna: true });
    const w = zapiszScenariusz(p, tb, wynik, { postacie: { nazwa: t('komiks.postacie') }, miejsca: { nazwa: t('komiks.miejsca') }, rekwizyty: { nazwa: t('komiks.rekwizyty') } });
    dopasujKadry(p, wynik);
    await zaladujCel();
    zaplanujZapis();
    dlg.close('tak');
    powiadom(t('komiks.scenAiZapisano', { wierszy: w.wierszy, stron: w.stron }));
  };
  dlg.returnValue = '';
  dlg.showModal();
}

// [Dymek ▾] (#377): rodzaje dymków, efekt dźwiękowy i mostek w jednym menu.
export function menuDymka() {
  const b = document.querySelector('[data-akcja="komiks-dymek"]');
  const dymek = (rodzaj) => () => wStyluKomiksu(edytor.dodajDymek(rodzaj), 'dialog');
  menuPrzy(b, [
    ...['mowa', 'mysl', 'krzyk', 'szept', 'narracja'].map((r) => ({ ikona: 'dymek', tekst: t(`komiks.rodzaj_${r}`), wartosc: r, wykonaj: dymek(r) })),
    '-',
    { ikona: 'tekst', tekst: t('komiks.stylEfekt'), opis: t('komiks.efektOpis'), wartosc: 'efekt', wykonaj: efektDzwiekowy },
    { ikona: 'link', tekst: t('pasekNarzedzi.komiksMostek'), opis: t('komiks.mostekOpis'), wartosc: 'mostek', wykonaj: mostekDymkow },
  ]);
}

// Pasek narzędzi: przyciski z data-akcja="komiks-…".
export function obsluzAkcjeKomiksu(akcja) {
  if (akcja === 'komiks-dymek') return menuDymka();
  const rodzaj = /^komiks-dymek-(mowa|mysl|krzyk|szept|narracja)$/.exec(akcja)?.[1];
  if (rodzaj) return wStyluKomiksu(edytor.dodajDymek(rodzaj), 'dialog');
  if (akcja === 'komiks-efekt') return efektDzwiekowy();
  if (akcja === 'komiks-kadry') return oknoKadrow();
  if (akcja === 'komiks-podziel') return narzedziePodzialu() ? zakonczPodzial() : zacznijPodzial();
  if (akcja === 'komiks-scenariusz') return otworzScenariusz();
  if (akcja === 'komiks-dymki') return ustawDymkiZWyborem();
  if (akcja === 'komiks-postacie') return oknoPostaci();
  if (akcja === 'komiks-rysuj') return oknoRysujKadry();
  if (akcja === 'komiks-scenariusz-ai') return oknoScenariuszaAi();
  if (akcja === 'komiks-wgraj') return wybierzStrony();
  if (akcja === 'komiks-mostek') return mostekDymkow();
  if (akcja === 'komiks-webtoon') return eksportWebtoon().catch((e) => { console.error(e); powiadom(e.message, true); });
  return null;
}

// ── Najpierw ujęcia, potem strony (#451), tryby i miejsca na stronie (#454) ─────────────────────────────────────
const sekcjaKomiksu = (p) => { const w = wersjaRobocza(p); return (w ? (w === 'slajdy' ? sekcjaSlajdow(p) : sekcjaDruku(p)) : sekcjeKomiksu(p)[0]) || p.sekcje[0]; };
const naSlajdach = (p) => wygladKadrow(p) === 'slajdy';
// Tryb komiksu (#454): ksiazka | slajdy | ksiazka-slajdy | swobodny; bez wyboru – z obecnej wersji.
export const trybKomiksu = (p = stan.projekt) => (TRYBY_KOMIKSU.includes(p?.komiks_kadry?.tryb) ? p.komiks_kadry.tryb : naSlajdach(p) ? 'slajdy' : 'ksiazka');
// Obszar kadrów z formatu (mm): jak w kadryDanych.
function obszarZWydruku(w, wyglad) {
  const m = w.marginesy || {};
  const wMarginesach = { x: m.zewnetrzny ?? 10, y: m.gora ?? 10, w: w.szerokosc_mm - (m.zewnetrzny ?? 10) - (m.wewnetrzny ?? 10), h: w.wysokosc_mm - (m.gora ?? 10) - (m.dol ?? 10) };
  return obszarKadrow(wyglad, { wMarginesach, strona: { w: w.szerokosc_mm, h: w.wysokosc_mm }, spad: w.spad_mm || 0 });
}
const obszarDanych = (sekcja, wyglad) => obszarZWydruku(sekcja.wydruk, wyglad);
// Obszar kadrów książki i slajdu – także tej wersji, której teraz nie widać (kształty obu obrazów ujęcia).
function obszarWersji(p, slajd) {
  // dwie sekcje (#467): każda wersja ze swojej sekcji
  if (dwieWersje(p)) return slajd ? obszarZWydruku(sekcjaSlajdow(p).wydruk, 'slajdy') : obszarZWydruku(sekcjaDruku(p).wydruk, wWersjiTeraz('druk', () => wygladKadrow(p)));
  const w = sekcjaKomiksu(p).wydruk;
  if (slajd) return naSlajdach(p) ? obszarZWydruku(w, 'slajdy') : { x: 0, y: 0, w: FORMATY_SLAJDU['16:9'][0], h: FORMATY_SLAJDU['16:9'][1] };
  const druk = naSlajdach(p) ? p.komiks_kadry?.druk : null;
  return obszarZWydruku(druk?.wydruk || w, druk?.wyglad && druk.wyglad !== 'slajdy' ? druk.wyglad : naSlajdach(p) ? 'ramki' : wygladKadrow(p));
}
// Dobór miejsc automatycznych strony (#461): miejsca mogą maleć i rosnąć (do 2× pola), żeby strona była pełna – bez
// pustych pól obok ujęć. Najlepszy wariant: mieści się na stronie, najpełniejszy, najmniej zmian (log pola) i zmian
// kształtu (pas ↔ kolumna). Strona przepełniona bez wyjścia – jak dawniej (reszta na następną stronę). Wynik pamiętany.
const pamiecMiejsc = new Map();
function dobierzMiejsca(start, auto, tryb, miesciSie, pole) {
  if (!auto.some(Boolean)) return start;
  if (miesciSie(start) && pole(start) > 1 - 1e-6) return start;
  const klucz = `${tryb}|${start.map((m, i) => (auto[i] ? `a${m}` : m)).join(',')}`;
  if (pamiecMiejsc.has(klucz)) return pamiecMiejsc.get(klucz);
  const typ = (m) => (MIEJSCA[m][0] >= MIEJSCA[m][1] ? 'p' : 'k');
  const blisko = (m, x) => Math.abs(Math.log2(poleMiejsca(x) / poleMiejsca(m))) + (typ(x) !== typ(m) ? 0.6 : 0);
  const ileAuto = auto.filter(Boolean).length;
  const K = Math.max(2, Math.floor(3000 ** (1 / ileAuto)));
  const opcje = start.map((m, i) => {
    if (!auto[i]) return [m];
    const lista = tryb === 'ksiazka-slajdy' ? MIEJSCA_KSIAZKA_SLAJDY : MIEJSCA_KSIAZKI.filter((x) => poleMiejsca(x) >= poleMiejsca(m) / 2 - 1e-6 && poleMiejsca(x) <= poleMiejsca(m) * 2 + 1e-6);
    return [...new Set([m, ...lista])].sort((a, b) => blisko(m, a) - blisko(m, b)).slice(0, K);
  });
  let najlepszy = null;
  const idx = opcje.map(() => 0);
  const ile = opcje.reduce((a, o) => a * o.length, 1);
  for (let n = 0; n < ile; n += 1) {
    const lista = idx.map((j, i) => opcje[i][j]);
    if (miesciSie(lista)) {
      const ocena = Math.min(1, pole(lista)) * 100 - lista.reduce((a, m, i) => a + blisko(start[i], m), 0);
      if (!najlepszy || ocena > najlepszy.ocena + 1e-9) najlepszy = { lista, ocena };
    }
    for (let i = idx.length - 1; i >= 0; i -= 1) { idx[i] += 1; if (idx[i] < opcje[i].length) break; idx[i] = 0; }
  }
  const wynik = najlepszy ? najlepszy.lista : start;
  if (pamiecMiejsc.size > 500) pamiecMiejsc.clear();
  pamiecMiejsc.set(klucz, wynik);
  return wynik;
}
// Automatyczne miejsca dobierane razem dla strony scenariusza (dobierzMiejsca); wybrane ręcznie zostają. Wynik w k._auto
// (pole robocze, nie trafia do tabeli). Slajdy – połówki parami.
export function uzupelnijAuto(strony, p = stan.projekt) {
  const tryb = trybKomiksu(p);
  if (tryb === 'swobodny') return strony;
  // Slajdy (#460): połówki idą parami na jeden slajd. Samotna automatyczna połówka dostaje cały slajd; ręcznie wybrana
  // połówka dobiera automatycznego sąsiada (też połówka) – bez pustej połowy slajdu.
  if (tryb === 'slajdy') {
    for (const s of strony) {
      const auto = s.kadry.map((k) => !MIEJSCA[k.naStronie]);
      const m = s.kadry.map((k, i) => (auto[i] ? miejsceAuto(k.ujecie, tryb) : MIEJSCA_SLAJDU.includes(String(k.naStronie)) ? String(k.naStronie) : miejsceNaSlajdzie(String(k.naStronie))));
      for (let i = 0; i < m.length; i += 1) {
        if (m[i] === '1') continue;
        if (i + 1 < m.length && m[i + 1] !== '1') { i += 1; continue; }
        if (auto[i]) m[i] = '1';
        else if (i + 1 < m.length && auto[i + 1]) { m[i + 1] = m[i]; i += 1; }
      }
      s.kadry.forEach((k, i) => { if (auto[i]) k._auto = m[i]; else delete k._auto; });
    }
    return strony;
  }
  const miesciSie = (lista) => pakujUjecia(lista.map((m, i) => ({ ref: String(i), miejsce: m }))).length <= 1;
  const pole = (lista) => lista.reduce((a, m) => a + poleMiejsca(m), 0);
  for (const s of strony) {
    const kad = s.kadry;
    const auto = kad.map((k) => !MIEJSCA[k.naStronie]);
    const start = kad.map((k) => (MIEJSCA[k.naStronie] ? (tryb === 'ksiazka-slajdy' ? miejsceKsiazkiSlajdow(String(k.naStronie)) : String(k.naStronie)) : miejsceAuto(k.ujecie, tryb)));
    const cur = dobierzMiejsca(start, auto, tryb, miesciSie, pole);
    kad.forEach((k, i) => { if (MIEJSCA[k.naStronie]) delete k._auto; else k._auto = cur[i]; });
    // książka + slajdy (#460): w wersji slajdów samotna połówka (bez drugiej obok) dostaje cały slajd
    if (tryb === 'ksiazka-slajdy') {
      const sl = cur.map((m) => miejsceNaSlajdzie(m));
      for (let i = 0; i < sl.length; i += 1) {
        if (sl[i] === '1') continue;
        if (i + 1 < sl.length && sl[i + 1] !== '1') { i += 1; continue; }
        sl[i] = '1';
      }
      kad.forEach((k, i) => { k._slajd = sl[i]; });
    }
  }
  return strony;
}
// Miejsce kadru na stronie (książka albo slajd): wybrane w scenariuszu albo automatyczne (dobrane dla strony).
export function miejsceKadru(k, p = stan.projekt, slajd = naSlajdach(p)) {
  const tryb = trybKomiksu(p);
  if (tryb === 'swobodny') return null;
  const m0 = MIEJSCA[k?.naStronie] ? String(k.naStronie) : (MIEJSCA[k?._auto] ? k._auto : miejsceAuto(k?.ujecie, tryb));
  const m = tryb === 'ksiazka-slajdy' ? miejsceKsiazkiSlajdow(m0) : m0;
  if (tryb === 'slajdy') return MIEJSCA_SLAJDU.includes(m) ? m : miejsceNaSlajdzie(m);
  return slajd && tryb === 'ksiazka-slajdy' ? (MIEJSCA_SLAJDU.includes(k?._slajd) ? k._slajd : miejsceNaSlajdzie(m)) : m;
}
// Kształt obrazu ujęcia: wybrany; w trybie swobodnym – z wymiaru albo z ujęcia; inaczej – z miejsca na stronie.
export function ksztaltUjecia(k, p = stan.projekt, slajd = naSlajdach(p)) {
  if (KSZTALTY.includes(k?.ksztalt)) return k.ksztalt;
  if (trybKomiksu(p) === 'swobodny') { const w = wymiarUjecia(k?.wymiar); return w ? najblizszyKsztalt(w[0], w[1]) : ksztaltAuto(k?.ujecie); }
  return ksztaltMiejsca(miejsceKadru(k, p, slajd), obszarWersji(p, slajd));
}
// Obraz ujęcia: obraz projektu z polem ujecie { strona, kadr[, wersja: 'slajdy'] } – najnowszy. slajd – obraz
// narysowany dla slajdów, gdy jest (inaczej obraz główny).
export function obrazUjecia(p, strona, kadr, slajd = false) {
  const ids = Object.keys(p.zasoby || {}).filter((id) => p.zasoby[id]?.ujecie?.strona === strona && p.zasoby[id].ujecie.kadr === kadr);
  const glowne = ids.filter((id) => p.zasoby[id].ujecie.wersja !== 'slajdy');
  const slajdowe = ids.filter((id) => p.zasoby[id].ujecie.wersja === 'slajdy');
  return (slajd && slajdowe.at(-1)) || glowne.at(-1) || null;
}
// Ujęcia to jedna lista; strony komiksu to kolejne grupy ujęć (#451 – „przypisuj ujęcia do stron”). Podział: ujęcia,
// od których zaczyna się strona – osobno dla druku i slajdów (komiks_kadry.podzial), domyślnie początek każdej strony
// scenariusza. W grupie ujęcia pakują się na stronę według miejsc (#454) – co się nie mieści, idzie na następną.
const refUjecia = (strona, kadr) => `${strona}/${kadr}`;
const kluczWersji = (p) => (naSlajdach(p) ? 'slajdy' : 'druk');
// Kolejność ujęć: scenariusza, chyba że ujęcia przeciągnięto (#452, komiks_kadry.kolejnosc – wspólna dla wersji);
// nowe ujęcia, których nie ma w zapisanej kolejności, idą za ujęciem poprzedzającym je w scenariuszu.
function kolejnoscUjec(p) {
  const tb = scenariuszProjektu();
  const ujecia = tb ? uzupelnijAuto(scenariuszZTabeli(tb), p).flatMap((s) => s.kadry.map((k) => ({ ref: refUjecia(s.nr, k.nr), s, k }))) : [];
  const zap = p.komiks_kadry?.kolejnosc;
  if (!Array.isArray(zap) || !zap.length) return ujecia;
  const wynik = zap.map((r) => ujecia.find((u) => u.ref === r)).filter(Boolean);
  ujecia.forEach((u, i) => {
    if (wynik.includes(u)) return;
    const przed = i > 0 ? wynik.indexOf(ujecia[i - 1]) : -1;
    wynik.splice(przed + 1, 0, u);
  });
  return wynik;
}
function poczatkiStron(p, ujecia = kolejnoscUjec(p)) {
  const zapisane = p.komiks_kadry?.podzial?.[kluczWersji(p)];
  const refy = new Set(ujecia.map((u) => u.ref));
  if (Array.isArray(zapisane)) return new Set(zapisane.filter((r) => refy.has(r)));
  return new Set(ujecia.filter((u) => u.k === u.s.kadry[0]).map((u) => u.ref));
}
// Plan stron: [{ nr, ujecia: [{ ref, s, k, czesc: { x, y, w, h } }] }] – części obszaru kadrów strony (0–1).
// Tryb swobodny – bez planu (układanie ręczne).
function planStron(p) {
  if (trybKomiksu(p) === 'swobodny') return [];
  const ujecia = kolejnoscUjec(p);
  const poczatki = poczatkiStron(p, ujecia);
  const po = new Map(ujecia.map((u) => [u.ref, u]));
  const strony = pakujUjecia(ujecia.map((u) => ({ ref: u.ref, miejsce: miejsceKadru(u.k, p), nowaStrona: poczatki.has(u.ref) })));
  return strony.map((czesci, i) => ({ nr: i + 1, ujecia: czesci.map((c) => ({ ...po.get(c.ref), czesc: c })) }));
}
// Ujęcia: [{ ref, nr, strona, kadr, ksztalt, auto, miejsce, opis, obraz, obrazSlajdu, przyciete, naStronie, poczatek }]
// – strona/kadr ze scenariusza, nr – kolejne ujęcie, naStronie – strona komiksu (w trybie swobodnym null).
export function listaUjec(p = stan.projekt) {
  const tryb = trybKomiksu(p);
  const plan = planStron(p);
  const strona = new Map(plan.flatMap((e) => e.ujecia.map((u, i) => [u.ref, { nr: e.nr, poczatek: i === 0 }])));
  return kolejnoscUjec(p).map((u, i) => {
    const glowny = obrazUjecia(p, u.s.nr, u.k.nr);
    const slajdowy = tryb === 'ksiazka-slajdy' ? obrazUjecia(p, u.s.nr, u.k.nr, true) : null;
    // w slajdach obraz z książki mocno przycięty, gdy kształty się różnią, a nie ma obrazu dla slajdów
    const przyciete = tryb === 'ksiazka-slajdy' && glowny && slajdowy === glowny
      && Math.abs(Math.log(proporcjaLiczbowo(ksztaltUjecia(u.k, p, false)) / proporcjaLiczbowo(ksztaltUjecia(u.k, p, true)))) > 0.2;
    return { ref: u.ref, nr: i + 1, strona: u.s.nr, kadr: u.k.nr, ksztalt: ksztaltUjecia(u.k, p), auto: !u.k.ksztalt && !u.k.naStronie, miejsce: miejsceKadru(u.k, p),
      opis: u.k.opis, obraz: obrazUjecia(p, u.s.nr, u.k.nr, naSlajdach(p)), obrazGlowny: glowny, obrazSlajdu: slajdowy !== glowny ? slajdowy : null, przyciete,
      pustyPas: Boolean(p.zasoby[obrazUjecia(p, u.s.nr, u.k.nr, naSlajdach(p))]?.ai?.pustyPas), blad: bledyUjec.get(u.ref, p) || null,
      naStronie: strona.get(u.ref)?.nr ?? null, poczatek: strona.get(u.ref)?.poczatek ?? false, kwestii: u.k.kwestie.filter((q) => q.tekst).length };
  });
}
// Pozycje do rysowania ujęć (opis i obrazy wzorcowe – jak przy kadrach strony, ale z samego scenariusza).
// slajd – obraz dla slajdów (kształt miejsca na slajdzie, #454).
export function pozycjeUjec(wybrane, { slajd = null } = {}) {
  const p = stan.projekt;
  const tb = scenariuszProjektu();
  const sc = uzupelnijAuto(scenariuszZTabeli(tb), p);
  return wybrane.map(({ strona, kadr }) => {
    const s = sc.find((x) => x.nr === strona);
    const k = s?.kadry.find((x) => x.nr === kadr);
    if (!k) throw new Error(t('komiks.ujecieBrak', { strona, kadr }));
    const plan = kadryStrony(p, tb, strona, Math.max(...s.kadry.map((x) => x.nr)), biezacyJezyk())[kadr - 1];
    // obraz główny: w kształcie slajdu tylko w trybie slajdów (w książce + slajdach – w kształcie z książki)
    const tryb = trybKomiksu(p);
    const ksztaltSlajdu = slajd ?? (tryb === 'slajdy' || (tryb !== 'ksiazka-slajdy' && naSlajdach(p)));
    // rysowanie z zapasem (#474): w trybie rozkładany + slajdy obraz główny w proporcji pośredniej między kadrem
    // druku a slajdem – oba docinają mało, a ważne rzeczy są w środku (polecenie dla AI)
    let ksztalt = ksztaltUjecia(k, p, ksztaltSlajdu);
    if (tryb === 'ksiazka-slajdy' && !slajd && !KSZTALTY.includes(k.ksztalt)) {
      const r = Math.sqrt(proporcjaLiczbowo(ksztaltUjecia(k, p, false)) * proporcjaLiczbowo(ksztaltUjecia(k, p, true)));
      ksztalt = najblizszyKsztalt(r, 1);
    }
    return { ...plan, strona, kadr, slajd: Boolean(slajd), ksztalt };
  });
}
// Ujęcie bazowe sceny (#482, opcja w Przeglądzie): scena = kadry jednej strony scenariusza w jednym miejscu. Najpierw
// szeroki obraz wszystkich postaci sceny na tle z obrazu miejsca (zapisany w obrazach projektu: zasob.bazowe), potem
// każdy kadr z tym obrazem jako pierwszym wzorcem – to samo tło, ustawienie i światło, kamera według ujęcia.
// Nowe ujęcie bazowe powstaje, gdy rysuje się naraz co najmniej 2 kadry sceny; pojedynczy kadr korzysta z istniejącego.
export const maUjecieBazowe = (p = stan.projekt) => Boolean(p?.komiks_ai?.ujecie_bazowe);
const kluczSceny = (x) => `${x.strona}|${bezOgonkowDialogu(x.miejsce?.nazwa || '')}`;
export const obrazBazowy = (p, x) => Object.keys(p.zasoby || {}).filter((id) => p.zasoby[id]?.bazowe?.klucz === kluczSceny(x)).at(-1) || null;
export function planBazowych(pozycje, p = stan.projekt) {
  if (!maUjecieBazowe(p)) return [];
  const grupy = new Map();
  for (const x of pozycje) { const k = kluczSceny(x); if (!grupy.has(k)) grupy.set(k, []); grupy.get(k).push(x); }
  return [...grupy.entries()].filter(([, g]) => g.length >= 2 && !obrazBazowy(p, g[0])).map(([klucz, grupa]) => ({ klucz, grupa, ...opisUjeciaBazowego(p, grupa, biezacyJezyk()) }));
}
export const szacujUjecia = (pozycje, jakosc = JAKOSC_KOMIKSU) => pozycje.reduce((a, x) => a + szacujObraz({ ...JAKOSCI_OBRAZU[jakosc], znakiOpisu: x.opis.length + 300, wzorce: x.obrazy.length + zWzoremStylu() + (maUjecieBazowe() ? 1 : 0) }), 0)
  + planBazowych(pozycje).reduce((a, b) => a + szacujObraz({ ...JAKOSCI_OBRAZU[jakosc], znakiOpisu: b.opis.length + 300, wzorce: b.obrazy.length + zWzoremStylu() }), 0);
// Rysowanie ujęć bez stron: obraz w kształcie ujęcia trafia do obrazów projektu z przypisaniem do kadru scenariusza
// (obraz dla slajdów – z wersja: 'slajdy').
// Postęp i błędy rysowania ujęć (#459): postep({ nr, ile, ref, krok }) przy każdym kroku, poKazdym(wynik) po każdym
// ujęciu (galeria pokazuje obraz od razu). Błąd jednego ujęcia nie przerywa reszty – ujęcie dostaje znaczek (bledyUjec);
// po MAX_BLEDOW_Z_RZEDU błędach z rzędu (np. brak środków u dostawcy) reszta czeka – każde ujęcie kosztuje.
const bledy = new Map();
export const bledyUjec = {
  get: (ref, p = stan.projekt) => bledy.get(`${p?.id}|${ref}`),
  set: (ref, b, p = stan.projekt) => bledy.set(`${p?.id}|${ref}`, b),
  delete: (ref, p = stan.projekt) => bledy.delete(`${p?.id}|${ref}`),
};
export const MAX_BLEDOW_Z_RZEDU = 2;
export async function rysujUjecia(pozycje, { jakosc = JAKOSC_KOMIKSU, postep = () => {}, poKazdym = () => {}, wzorStylu = wzorStyluProjektu(stan.projekt) } = {}) {
  const wynik = { zl: 0, gotowe: 0, ile: pozycje.length, puste: [], pasy: [], bledy: [], pominiete: [] };
  let zRzedu = 0;
  // ujęcia bazowe scen (#482) – przed kadrami; nieudane: kadry tej sceny rysują się jak zwykle
  for (const b of planBazowych(pozycje)) {
    try {
      postep({ nr: 0, ile: pozycje.length, ref: `${b.grupa[0].strona}/*`, krok: 'bazowe' });
      const wz = (await Promise.all(b.obrazy.map(wzorzecKarty))).filter(Boolean);
      const w = await generujIWstaw({ opis: b.opis, jakosc, proporcja: '16:9', wzorce: wz, styl: stylProjektu(stan.projekt), wzorStylu: wzorStylu || null, naStrone: false, potwierdzono: true });
      wynik.zl += w.zl;
      stan.projekt.zasoby[w.id].bazowe = { klucz: b.klucz, strona: b.grupa[0].strona, miejsce: b.grupa[0].miejsce?.nazwa || '' };
      zaplanujZapis();
    } catch (e) { wynik.bledy.push({ ref: `${b.grupa[0].strona}/*`, blad: e?.message || String(e) }); }
  }
  for (const [i, x] of pozycje.entries()) {
    const ref = `${x.strona}/${x.kadr}`;
    if (zRzedu >= MAX_BLEDOW_Z_RZEDU) { wynik.pominiete.push(ref); continue; }
    const krok = (k) => postep({ nr: i + 1, ile: pozycje.length, ref, krok: k });
    try {
      krok('wzorce');
      const baza = maUjecieBazowe() ? obrazBazowy(stan.projekt, x) : null;
      const wzorce = (await Promise.all([...(baza ? [stan.projekt.zasoby[baza].nazwa] : []), ...x.obrazy].map(wzorzecKarty))).filter(Boolean);
      krok('rysuje');
      const w = await generujIWstaw({ opis: baza ? `${x.opis} ${tekstZBazowego(biezacyJezyk())}` : x.opis, jakosc, proporcja: x.ksztalt, wzorce, styl: stylProjektu(stan.projekt), wzorStylu: wzorStylu || null, naStrone: false, potwierdzono: true });
      wynik.zl += w.zl;
      krok('sprawdza');
      const dane = await dataUrlZasobu(stan.projekt, w.id).catch(() => '');
      if (await obrazPusty(dane)) { wynik.puste.push(ref); bledyUjec.set(ref, t('komiks.ujecieBlad')); zRzedu += 1; continue; }
      // pusty pas (#456) – obraz zostaje, ujęcie dostaje znaczek i ostrzeżenie (narysuj jeszcze raz)
      if (await pustyPas(dane)) { stan.projekt.zasoby[w.id].ai = { ...(stan.projekt.zasoby[w.id].ai || {}), pustyPas: true }; wynik.pasy.push(ref); }
      stan.projekt.zasoby[w.id].ujecie = { strona: x.strona, kadr: x.kadr, ...(x.slajd ? { wersja: 'slajdy' } : {}) };
      zaplanujZapis(); // przypisanie od razu w zapisie (#457)
      bledyUjec.delete(ref);
      zRzedu = 0;
      wynik.gotowe += 1;
    } catch (e) {
      wynik.bledy.push({ ref, blad: e?.message || String(e) });
      bledyUjec.set(ref, e?.message || String(e));
      zRzedu += 1;
    } finally {
      poKazdym(wynik);
    }
  }
  if (odswiezObrazyUjec()) await zaladujCel(); // #467 – obraz od razu na stronach obu wersji
  zaplanujZapis();
  if (wynik.puste.length) throw new Error(t('komiks.kadryPuste', { kadry: wynik.puste.join(', '), zl: opisKosztu(wynik.zl, biezacyJezyk()) }));
  // nic się nie udało – jak dawniej błąd (np. zły klucz), z komunikatem dostawcy
  if (!wynik.gotowe && wynik.bledy.length) throw new Error(wynik.bledy[0].blad);
  return wynik;
}
const KROKI_UJEC = { wzorce: 'komiks.krokWzorce', rysuje: 'komiks.krokRysuje', sprawdza: 'komiks.krokSprawdza', bazowe: 'komiks.krokBazowe' };
// Tekst postępu (#459): które ujęcie, który krok i ile trwa (od startu ujęcia).
export function opisPostepuUjec({ nr, ile, ref, krok }, startMs, teraz = Date.now()) {
  const s = Math.max(0, Math.round((teraz - startMs) / 1000));
  return t('komiks.postepUjecia', { ref, nr, ile, krok: t(KROKI_UJEC[krok] || KROKI_UJEC.rysuje), czas: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` });
}
// Podsumowanie rysowania ujęć (#459): ile z ilu, koszt, nieudane i pominięte.
export function podsumowanieUjec(w) {
  return [
    t('komiks.ujeciaPodsumowanie', { gotowe: w.gotowe, ile: w.ile, zl: opisKosztu(w.zl, biezacyJezyk()) }),
    w.bledy.length ? t('komiks.ujeciaBledy', { lista: w.bledy.map((b) => `${b.ref} (${b.blad})`).join('; ') }) : '',
    w.pominiete.length ? t('komiks.ujeciaPominiete', { n: MAX_BLEDOW_Z_RZEDU, lista: w.pominiete.join(', ') }) : '',
  ].filter(Boolean).join(' ');
}
// Nowy obraz ujęcia od razu w kadrach złożonych stron (#467) – w każdej wersji ten, który do niej należy (slajdy – obraz
// dla slajdów, gdy jest). Kadr z innym obrazem dostaje nowy obraz z kadrowaniem od nowa.
function odswiezObrazyUjec(p = stan.projekt) {
  const wersje = dwieWersje(p) ? ['druk', 'slajdy'] : [null];
  let zmiana = false;
  for (const w of wersje) {
    const zmien = () => {
      const slajd = naSlajdach(p);
      for (const st of stronyKomiksu(p)) for (const o of st.obiekty || []) {
        if (!o.z_ujecia || o.kadr_nr == null) continue;
        const id = obrazUjecia(p, o.z_ujecia.strona, o.z_ujecia.kadr, slajd);
        if (id && o.zasob !== id) { o.zasob = id; o.obraz_kadr = kadrObrazu(p, id); zmiana = true; }
      }
    };
    if (w) wWersjiTeraz(w, zmien); else zmien();
  }
  return zmiana;
}
// Obraz z urządzenia jako ujęcie kadru (podmiana obrazu z AI); slajd – obraz dla slajdów.
export async function wgrajUjecie(plik, strona, kadr, { slajd = false } = {}) {
  const { id } = await przyjmijPlik(stan.projekt, plik, plik.name);
  stan.projekt.zasoby[id].ujecie = { strona, kadr, ...(slajd ? { wersja: 'slajdy' } : {}) };
  if (odswiezObrazyUjec()) await zaladujCel(); // #467
  zaplanujZapis();
  return id;
}
// Warianty układu strony planu: układ z miejsc i jego lustro (gdy inne).
function wariantyUkladu(p, e) {
  const wyglad = wygladKadrow(p);
  const obszar = obszarDanych(sekcjaKomiksu(p), wyglad);
  const rynna = rynnaWygladu(wyglad, p.komiks_kadry?.rynna ?? 4);
  const czesci = e.ujecia.map((u) => ({ ...u.czesc, ref: u.ref }));
  const zwykly = kadryZCzesci(czesci, obszar, rynna, false);
  const lustro = kadryZCzesci(czesci, obszar, rynna, true);
  const tenSam = JSON.stringify(zwykly.map((k) => k.punkty)) === JSON.stringify(lustro.map((k) => k.punkty));
  return (tenSam ? [zwykly] : [zwykly, lustro]).map((kadry) => ({ kadry: kadry.map((k) => k.punkty) }));
}
// Warianty układu strony komiksu nr (z planu) do podglądu i przełączania.
export function ukladyStrony(nr) {
  const p = stan.projekt;
  const e = planStron(p).find((x) => x.nr === nr);
  return e ? wariantyUkladu(p, e) : [];
}
export const liczbaStronPlanu = (p = stan.projekt) => planStron(p).length;
// Gotowe układy dla strony nr (#454): układy trybu o tylu miejscach, ile ujęć ma strona (i ±1).
export function gotoweUkladyStrony(nr) {
  const p = stan.projekt;
  const e = planStron(p).find((x) => x.nr === nr);
  const lista = UKLADY_STRON[trybKomiksu(p)] || [];
  if (!e) return [];
  const n = e.ujecia.length;
  return [...lista.filter((u) => u.length === n), ...lista.filter((u) => Math.abs(u.length - n) === 1)];
}
// Gotowy układ na stronie nr: miejsca ujęć strony po kolei (zapis w scenariuszu, kolumna „miejsce na stronie”).
// Gdy układ ma mniej miejsc niż strona ujęć – reszta przechodzi na następną stronę; więcej – następne ujęcia dołączają.
export async function ustawUkladStrony(nr, uklad) {
  const p = stan.projekt;
  const plan = planStron(p);
  const e = plan.find((x) => x.nr === nr);
  if (!e) return null;
  zapiszBiezacyCel();
  const tb = scenariuszProjektu();
  const sc = scenariuszZTabeli(tb);
  const kolej = kolejnoscUjec(p);
  const od = kolej.findIndex((u) => u.ref === e.ujecia[0].ref);
  const nowe = kolej.slice(od, od + uklad.length);
  nowe.forEach((u, i) => { const k = sc.find((s) => s.nr === u.s.nr)?.kadry.find((x) => x.nr === u.k.nr); if (k) k.naStronie = naSlajdach(p) && trybKomiksu(p) === 'ksiazka-slajdy' ? k.naStronie : uklad[i]; });
  scenariuszDoTabeli(tb, sc);
  // początek strony – jej pierwsze ujęcie, następna strona – od ujęcia za układem
  const poczatki = poczatkiStron(p, kolej);
  for (const u of nowe.slice(1)) poczatki.delete(u.ref);
  if (kolej[od + uklad.length]) poczatki.add(kolej[od + uklad.length].ref);
  poczatki.add(nowe[0].ref);
  ustawPodzial(kolej.map((u) => u.ref).filter((r) => poczatki.has(r)));
  return zlozStrony({ zPlotna: false, sila: false, wymusStrony: [nr] });
}
// Strona komiksu, na której jest ujęcie ze strony scenariusza nr (pierwsza); bez złożonych ujęć – po numerze (druk).
export function stronaZeScenariusza(nr, p = stan.projekt) {
  const strony = stronyKomiksu(p);
  return strony.find((st) => (st.obiekty || []).some((o) => o.z_ujecia?.strona === nr)) || (naSlajdach(p) ? null : strony[nr - 1]) || null;
}
const prostokat = (o) => ({ x: o.left || 0, y: o.top || 0, w: (o.width || 0) * Math.abs(o.scaleX ?? 1), h: (o.height || 0) * Math.abs(o.scaleY ?? 1) });
// Kolejność ujęć podana wprost (łącznik, #452): refy „strona/kadr”; pozostałe ujęcia – za poprzednim ze scenariusza.
export function ustawKolejnosc(refy) {
  const p = stan.projekt;
  p.komiks_kadry = { ...(p.komiks_kadry || {}), kolejnosc: [...refy] };
  zaplanujZapis();
}
// Podział na strony podany wprost (łącznik): ujęcia „strona/kadr”, od których zaczynają się strony tej wersji.
export function ustawPodzial(refy) {
  const p = stan.projekt;
  const kk = { ...(p.komiks_kadry || {}) };
  kk.podzial = { ...(kk.podzial || {}), [kluczWersji(p)]: [...refy] };
  p.komiks_kadry = kk;
  zaplanujZapis();
}
const zlozoneZUjec = (p) => stronyKomiksu(p).some((st) => (st.obiekty || []).some((o) => o.z_ujecia));
// Ujęcie od tego miejsca zaczyna stronę (czy = true) albo dołącza do poprzedniej. Złożone strony składają się od nowa.
export async function ustawPoczatekStrony(ref, czy) {
  const p = stan.projekt;
  const ujecia = kolejnoscUjec(p);
  const poczatki = new Set(planStron(p).map((e) => e.ujecia[0].ref));
  if (czy) poczatki.add(ref); else poczatki.delete(ref);
  ustawPodzial(ujecia.map((u) => u.ref).filter((r) => poczatki.has(r)));
  return zlozoneZUjec(p) ? zlozStrony() : null;
}
// Przeniesienie ujęcia (#452 – przeciąganie w galerii): przed inne ujęcie (przed – jego ref, na jego stronę) albo na
// koniec strony naStrone (numer strony planu; za ostatnią – nowa strona). Zmienia kolejność ujęć i podział na strony
// tej wersji; złożone strony składają się od nowa.
export async function przeniesUjecie(ref, { przed = null, naStrone = null } = {}) {
  const p = stan.projekt;
  if (ref === przed) return null;
  const plan = planStron(p);
  const grupy = plan.length ? plan.map((e) => e.ujecia.map((u) => u.ref)) : [kolejnoscUjec(p).map((u) => u.ref)];
  if (!grupy.some((g) => g.includes(ref))) throw new Error(t('komiks.ujecieBrakRef', { ref }));
  // pusta grupa zostaje do końca, żeby numer strony docelowej się nie przesunął
  for (const g of grupy) { const i = g.indexOf(ref); if (i >= 0) g.splice(i, 1); }
  const cel = przed ? grupy.find((g) => g.includes(przed)) : null;
  if (cel) cel.splice(cel.indexOf(przed), 0, ref);
  else if (naStrone && grupy[naStrone - 1]) grupy[naStrone - 1].push(ref);
  else grupy.push([ref]);
  const pelne = grupy.filter((g) => g.length);
  const kk = { ...(p.komiks_kadry || {}) };
  kk.kolejnosc = pelne.flat();
  if (plan.length) kk.podzial = { ...(kk.podzial || {}), [kluczWersji(p)]: pelne.map((g) => g[0]) };
  p.komiks_kadry = kk;
  zaplanujZapis();
  return zlozoneZUjec(p) && plan.length ? zlozStrony() : null;
}
// Ujęcie o jedno miejsce wcześniej (kierunek -1) albo później (+1) – bez myszy (telefon, klawiatura). Na granicy
// strony przechodzi na koniec poprzedniej albo początek następnej strony.
export function przesunUjecie(ref, kierunek) {
  const p = stan.projekt;
  const plan = planStron(p);
  if (!plan.length) {
    const kol = kolejnoscUjec(p).map((u) => u.ref);
    const i = kol.indexOf(ref);
    if (kierunek < 0) return i > 0 ? przeniesUjecie(ref, { przed: kol[i - 1] }) : null;
    return i < kol.length - 2 ? przeniesUjecie(ref, { przed: kol[i + 2] }) : i === kol.length - 2 ? przeniesUjecie(ref, { naStrone: 1 }) : null;
  }
  const e = plan.find((x) => x.ujecia.some((u) => u.ref === ref));
  if (!e) return null;
  const i = e.ujecia.findIndex((u) => u.ref === ref);
  if (kierunek < 0) {
    if (i > 0) return przeniesUjecie(ref, { przed: e.ujecia[i - 1].ref });
    return e.nr > 1 ? przeniesUjecie(ref, { naStrone: e.nr - 1 }) : null;
  }
  if (i < e.ujecia.length - 2) return przeniesUjecie(ref, { przed: e.ujecia[i + 2].ref });
  if (i === e.ujecia.length - 2) return przeniesUjecie(ref, { naStrone: e.nr });
  const dalej = plan[e.nr]; // następna strona
  return dalej ? przeniesUjecie(ref, { przed: dalej.ujecia[0].ref }) : null;
}
// Ujęcie na bieżącej stronie (tryb swobodny i ręczne układanie, #454): kadr z obrazem ujęcia na środku strony –
// w wymiarze ujęcia (tryb swobodny) albo 100 mm szerokości w kształcie ujęcia; potem przesuwasz i zmieniasz.
export async function wstawUjecieNaStrone(ref) {
  const p = stan.projekt;
  const u = kolejnoscUjec(p).find((x) => x.ref === ref);
  if (!u) throw new Error(t('komiks.ujecieBrakRef', { ref }));
  zapiszBiezacyCel();
  const st = p.strony[stan.indeks];
  const sekcja = p.sekcje.find((x) => x.id === st.sekcja) || sekcjaKomiksu(p);
  const W = sekcja.wydruk.szerokosc_mm; const H = sekcja.wydruk.wysokosc_mm;
  const wym = trybKomiksu(p) === 'swobodny' ? wymiarUjecia(u.k.wymiar) : null;
  const r = proporcjaLiczbowo(ksztaltUjecia(u.k, p));
  let [w, h] = wym || [100, 100 / r];
  const skala = Math.min(1, (W - 20) / w, (H - 20) / h);
  w *= skala; h *= skala;
  const x = (W - w) / 2; const y = (H - h) / 2;
  const nr = Math.max(0, ...(st.obiekty || []).filter((o) => o.kadr_nr != null).map((o) => Number(o.kadr_nr))) + 1;
  const id = obrazUjecia(p, u.s.nr, u.k.nr, naSlajdach(p));
  st.obiekty = [elementKadru([{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }], nr, { id: uid('o'), ...stylKadru(wygladKadrow(p)) }),
    ...(st.obiekty || [])].map((o, i) => (i === 0 ? { ...o, z_ujecia: { strona: u.s.nr, kadr: u.k.nr }, ...(id ? { zasob: id, obraz_kadr: kadrObrazu(p, id) } : {}) } : o));
  await zaladujCel();
  zaplanujZapis();
  return nr;
}
// Złożenie stron komiksu z ujęć: dla każdej strony planu kadry w miejscach ujęć (wariant – numer z ukladyStrony,
// domyślnie zapamiętany przy stronie) z obrazami ujęć. Brakujące strony komiksu dochodzą, zbędne (same kadry ujęć
// i dymki) przy składaniu całości znikają. Dymki ze scenariusza idą za swoim kadrem – w to samo miejsce kadru, także na
// inną stronę. Inne elementy stron zostają. strony – numery stron komiksu (planu). zPlotna=false – dane stron są już
// aktualne. Strony ułożone ręcznie (kadr ujęcia zmieniony na stronie – z_ujecia.reczny, #455) zostają, chyba że
// sila = true. Tryb swobodny – błąd (układanie ręczne). Zwraca { stron, obrazow, kadrow, pominiete: [nr strony] }.
export const stronaReczna = (st) => (st?.obiekty || []).some((o) => o.z_ujecia?.reczny);
// Dzielnik dwóch ujęć na slajdzie (#465): lekka czarna linia na wspólnej krawędzi (pionowa albo pozioma), zablokowana;
// przy składaniu od nowa zastępowana, w druku jej nie ma.
export const GRUBOSC_DZIELNIKA_MM = 0.8;
function dzielnikSlajdu(a, b) {
  const g = GRUBOSC_DZIELNIKA_MM;
  const pion = Math.abs(a.x + a.w - b.x) < 1 || Math.abs(b.x + b.w - a.x) < 1;
  const poziom = Math.abs(a.y + a.h - b.y) < 1 || Math.abs(b.y + b.h - a.y) < 1;
  if (!pion && !poziom) return null;
  const wspolne = { type: 'rect', id: uid('o'), fill: '#000000', opacity: 0.85, strokeWidth: 0, zablokowany: true, dzielnik_slajdu: true, nazwa: t('komiks.dzielnikSlajdu') };
  if (pion) { const x = Math.max(a.x, b.x); const y = Math.min(a.y, b.y); return { ...wspolne, left: x - g / 2, top: y, width: g, height: Math.max(a.y + a.h, b.y + b.h) - y }; }
  const y = Math.max(a.y, b.y); const x = Math.min(a.x, b.x);
  return { ...wspolne, left: x, top: y - g / 2, width: Math.max(a.x + a.w, b.x + b.w) - x, height: g };
}
// Złożenie stron; w dwóch wersjach (#467) – obie: najpierw wersja robocza (wybrane strony i warianty dotyczą jej), potem druga.
export async function zlozStrony(opcje = {}) {
  const p = stan.projekt;
  if (!dwieWersje(p) || wymuszonaWersja) return zlozWersje(opcje);
  if (opcje.zPlotna !== false) zapiszBiezacyCel();
  if (opcje.zapamietaj !== false) zapamietajUkladyDymkow(p);
  const aktywna = wersjaRobocza(p);
  const wynik = await wWersji(aktywna, () => zlozWersje({ ...opcje, zPlotna: false, zapamietaj: false }));
  if (!opcje.strony?.length) await wWersji(aktywna === 'slajdy' ? 'druk' : 'slajdy', () => zlozWersje({ ...opcje, warianty: {}, wymusStrony: [], zPlotna: false, zapamietaj: false }));
  return wynik;
}
async function zlozWersje({ strony: wybrane = null, warianty = {}, zPlotna = true, sila = false, wymusStrony = [], zapamietaj = true } = {}) {
  if (zPlotna) zapiszBiezacyCel();
  const p = stan.projekt;
  if (zapamietaj) zapamietajUkladyDymkow(p); // dymki przesunięte na stronie – ułożenie ujęcia (#462)
  const biezacaStrona = p.strony[stan.indeks]?.id;
  if (!scenariuszProjektu()) throw new Error(t('komiks.brakScenariusza'));
  if (trybKomiksu(p) === 'swobodny') throw new Error(t('komiks.trybSwobodnyBezSkladania'));
  const plan = planStron(p);
  const doZlozenia = plan.filter((e) => !wybrane?.length || wybrane.includes(e.nr));
  if (!doZlozenia.length) throw new Error(t('komiks.brakScenariusza'));
  const sekcja = sekcjaKomiksu(p);
  const slajd = naSlajdach(p);
  // gdzie były kadry ujęć (do przeniesienia dymków)
  const stare = new Map();
  for (const st of stronyKomiksu(p)) for (const o of st.obiekty || []) if (o.z_ujecia && o.kadr_nr != null) stare.set(refUjecia(o.z_ujecia.strona, o.z_ujecia.kadr), prostokat(o));
  for (let n = stronyKomiksu(p).length + 1; n <= Math.max(...doZlozenia.map((e) => e.nr)); n += 1) p.strony.push(nowaStrona(dwieWersje(p) && slajd ? t('komiks.slajdNr', { nr: n }) : `Strona ${n}`, sekcja.id));
  uporzadkujStrony(p);
  const strony = stronyKomiksu(p);
  const wyglad = wygladKadrow(p);
  const wynik = { stron: 0, obrazow: 0, kadrow: 0, pominiete: [] };
  const nowe = new Map(); // ref → { st, prostokąt }
  for (const e of doZlozenia) {
    const st = strony[e.nr - 1];
    if (!sila && !wymusStrony.includes(e.nr) && stronaReczna(st)) { wynik.pominiete.push(e.nr); continue; }
    const uklady = wariantyUkladu(p, e);
    const nr = Math.min(uklady.length - 1, Math.max(0, warianty[e.nr] ?? st.uklad_ujec ?? 0));
    const u = uklady[nr];
    if (!u) continue;
    const kadry = u.kadry.map((q, j) => {
      const x = e.ujecia[j];
      const id = obrazUjecia(p, x.s.nr, x.k.nr, slajd);
      if (id) wynik.obrazow += 1;
      const o = { ...elementKadru(q, j + 1, { id: uid('o'), ...stylKadru(wyglad) }), z_ujecia: { strona: x.s.nr, kadr: x.k.nr }, ...(id ? { zasob: id, obraz_kadr: kadrObrazu(p, id) } : {}) };
      nowe.set(x.ref, { st, r: prostokat(o), obraz: prostokatObrazu(p, o) });
      return o;
    });
    // na stronie zostaje wszystko poza kadrami
    // slajd z dwoma ujęciami (#465): cienka czarna linia na styku – nad obrazami, pod dymkami
    const dzielnik = slajd && kadry.length === 2 ? dzielnikSlajdu(prostokat(kadry[0]), prostokat(kadry[1])) : null;
    st.obiekty = [...kadry, ...(dzielnik ? [dzielnik] : []), ...(st.obiekty || []).filter((o) => o.kadr_nr == null && !o.dzielnik_slajdu)];
    st.uklad_ujec = nr;
    wynik.stron += 1;
    wynik.kadrow += kadry.length;
  }
  // dymki ze scenariusza za swoim kadrem: to samo miejsce w kadrze (proporcjonalnie), także na inną stronę
  for (const st of strony) {
    for (const o of [...(st.obiekty || [])]) {
      const [a, b] = String(o.z_dialogu?.klucz || '').split('|');
      const ref = o.z_dialogu ? refUjecia(a, b) : null;
      const cel = ref && nowe.get(ref);
      if (!cel) continue;
      const z = stare.get(ref);
      const u = zapisanyUklad(p, o.z_dialogu.klucz, slajd); // dymek należy do ujęcia (#462)
      if (u) ulozDymek(o, cel.obraz, u);
      else if (z && z.w > 0 && z.h > 0) {
        o.left = Math.round((cel.r.x + ((o.left || 0) - z.x) * (cel.r.w / z.w)) * 100) / 100;
        o.top = Math.round((cel.r.y + ((o.top || 0) - z.y) * (cel.r.h / z.h)) * 100) / 100;
      } else { o.left = cel.r.x + 3; o.top = cel.r.y + 3; }
      if (cel.st !== st) { st.obiekty = st.obiekty.filter((x) => x !== o); cel.st.obiekty.push(o); }
    }
  }
  // całość: zbędne strony na końcu, złożone wcześniej z ujęć (same kadry ujęć i dymki ze scenariusza), znikają;
  // strony użytkownika (puste, z szablonu, z innymi elementami) zostają
  if (!wybrane?.length) {
    // slajdy (#460): także puste strony z szablonu (same kadry bez obrazów) – bez nich zostawały slajdy-widma
    const pustaZSzablonu = (st) => slajd && (st.obiekty || []).every((o) => (o.kadr_nr != null && !o.zasob) || o.z_dialogu || o.dzielnik_slajdu);
    const nadmiar = stronyKomiksu(p).slice(plan.length).filter((st) => ((st.obiekty || []).some((o) => o.z_ujecia) && st.obiekty.every((o) => o.z_ujecia || o.z_dialogu || o.dzielnik_slajdu)) || pustaZSzablonu(st));
    if (nadmiar.length) { p.strony = p.strony.filter((st) => !nadmiar.includes(st)); uporzadkujStrony(p); }
  }
  // slajd tytułowy na początku slajdów (#470)
  if (!wybrane?.length) ustawSlajdTytulowy(p);
  // strony doszły albo zniknęły (#466) – edytor zostaje na tej samej stronie, a gdy jej nie ma, na pierwszej stronie komiksu
  { const i = p.strony.findIndex((st) => st.id === biezacaStrona); stan.indeks = i >= 0 ? i : Math.max(0, p.strony.indexOf(stronyKomiksu(p)[0])); }
  // dymki z kwestii zawsze razem z ujęciem (#462): brakujące dochodzą w miejscu z ułożenia ujęcia
  if (!wybrane?.length) dymkiZKwestii(p);
  await zaladujCel();
  // miniatury złożonych stron od nowa (#460) – inaczej lista stron pokazywała dawne układy kadrów
  const L = await import('./lista-stron.js');
  for (const st of strony) stan.miniatury?.delete?.(st.id);
  L.renderujListe();
  L.odrysujMiniaturyWTle(stronyKomiksu(p).map((st) => st.id));
  zaplanujZapis();
  return wynik;
}
// Wersja komiksu (#451): „druk” albo slajdy „16:9” / „4:3”. Ten sam scenariusz i te same obrazy ujęć – strony składają
// się od nowa (każda wersja ma swój podział ujęć na strony), dymki idą za swoimi kadrami. Format druku zapamiętany przy
// przejściu na slajdy wraca przy powrocie.
export const wersjaKomiksu = (p = stan.projekt) => (naSlajdach(p) ? formatSlajdu(sekcjaKomiksu(p)) || '16:9' : 'druk');
// Formaty druku w przełączniku wersji (#453): popularne formaty komiksów i A4, A5, B5.
export const FORMATY_DRUKU_KOMIKSU = ['komiks-us', 'komiks-album', 'komiks-gn', 'komiks-manga', 'A4', 'A5', 'B5'];
export const formatDrukuKomiksu = (p = stan.projekt) => (dwieWersje(p) ? sekcjaDruku(p).wydruk.format || '' : naSlajdach(p) ? p.komiks_kadry?.druk?.wydruk?.format || '' : sekcjaKomiksu(p).wydruk.format || '');
// cel: „druk”, „druk:<format>” (np. druk:komiks-us – zmiana formatu stron, elementy skalowane) albo „16:9” / „4:3”.
// zloz=false – bez składania stron (zmiana trybu na swobodny).
// Wersja, na którą przełącza podgląd w trybie książka + slajdy (#460): ostatni format slajdów albo 16:9.
export const wersjaSlajdow = (p = stan.projekt) => (FORMATY_SLAJDU[p?.komiks_kadry?.slajd] ? p.komiks_kadry.slajd : '16:9');
export async function przelaczWersje(celWersji, { zloz = true } = {}) {
  const p = stan.projekt;
  const obecna = wersjaKomiksu(p);
  const [cel, format] = String(celWersji).startsWith('druk:') ? ['druk', String(celWersji).slice(5)] : [String(celWersji), null];
  if (!['druk', ...Object.keys(FORMATY_SLAJDU)].includes(cel) || (format && (cel !== 'druk' || !wymiaryFormatu(format)))) return null;
  if (dwieWersje(p)) return przelaczWDwochWersjach(cel, format);
  if (cel === obecna && (!format || format === sekcjaKomiksu(p).wydruk.format)) return null;
  zapiszBiezacyCel();
  zapamietajUkladyDymkow(p); // przed zmianą formatu – dymki w częściach kadru (#462)
  const kk = { ...(p.komiks_kadry || {}) };
  const sekcje = p.sekcje.filter((x) => typSekcji(x) === 'komiks');
  if (obecna === 'druk' && cel !== 'druk') kk.druk = { wydruk: JSON.parse(JSON.stringify(sekcjaKomiksu(p).wydruk)), uklad: sekcjaKomiksu(p).uklad, wyglad: wygladKadrow(p) };
  if (obecna !== 'druk' && cel === 'druk') kk.slajd = obecna; // ostatni format slajdów – powrót z podglądu (#460)
  if (cel === 'druk') {
    if (kk.druk) for (const s of sekcje) { s.wydruk = JSON.parse(JSON.stringify(kk.druk.wydruk)); s.uklad = kk.druk.uklad || s.uklad; }
    for (const s of sekcje) if (s.skladka_druku) { s.skladka = s.skladka_druku; delete s.skladka_druku; }
    kk.wyglad = kk.druk?.wyglad && kk.druk.wyglad !== 'slajdy' ? kk.druk.wyglad : 'ramki';
  } else {
    ustawFormatSlajdu(cel);
    kk.wyglad = 'slajdy';
  }
  p.komiks_kadry = kk;
  ustawSlajdTytulowy(p); // slajd tytułowy tylko w slajdach (#470)
  // format druku (#453): wybrany albo – po slajdach bez zapamiętanego druku – A4; elementy stron przeskalowane
  const fmt = cel === 'druk' ? (format || (!kk.druk && obecna !== 'druk' ? 'A4' : null)) : null;
  if (fmt) {
    const [w, h] = wymiaryFormatu(fmt);
    zmienFormat(p, sekcje.map((x) => x.id), { szerokosc_mm: w, wysokosc_mm: h }, { sposob: 'skaluj', dopasowanie: 'zmiesc' });
    for (const x of sekcje) x.wydruk = { ...x.wydruk, format: fmt };
    przeliczOkladki(p);
    stan.miniatury?.clear?.();
  }
  for (const st of stronyKomiksu(p)) delete st.uklad_ujec;
  if (!zloz || trybKomiksu(p) === 'swobodny') { await zaladujCel(); zaplanujZapis(); return { stron: 0, obrazow: 0, kadrow: 0, pominiete: [] }; }
  return zlozStrony({ zPlotna: false, sila: true, zapamietaj: false }); // nowa wersja – wszystkie strony od nowa
}
// Dwie wersje (#467): przełączenie to przejście do drugiej sekcji (strona z tym samym ujęciem); zmiana formatu
// (druku albo slajdów) przebudowuje tylko tę wersję. Dymki przesunięte w wersji roboczej idą do drugiej.
async function przelaczWDwochWersjach(cel, format) {
  const p = stan.projekt;
  zapiszBiezacyCel();
  synchronizujWersje(p);
  const docelowa = cel === 'druk' ? 'druk' : 'slajdy';
  const biezaca = p.strony[stan.indeks];
  // ujęcie zaznaczone na płótnie (kadr albo jego dymek), inaczej pierwsze na stronie
  const zazn = edytor.aktywny;
  const [za, zb] = String(zazn?.z_dialogu?.klucz || '').split('|').map(Number);
  const ujecie = (zazn?.z_ujecia && zazn) || (za && zb ? { z_ujecia: { strona: za, kadr: zb } } : null) || (biezaca?.obiekty || []).find((o) => o.z_ujecia);
  let wynik = { stron: 0, obrazow: 0, kadrow: 0, pominiete: [] };
  if (docelowa === 'slajdy' && formatSlajdu(sekcjaSlajdow(p)) !== cel) {
    p.komiks_kadry = { ...(p.komiks_kadry || {}), slajd: cel };
    wynik = await wWersji('slajdy', async () => { ustawFormatSlajdu(cel); return zlozWersje({ zPlotna: false, sila: true, zapamietaj: false }); });
  }
  if (docelowa === 'druk' && format && format !== sekcjaDruku(p).wydruk.format) {
    const [w, h] = wymiaryFormatu(format);
    const sek = sekcjaDruku(p);
    zmienFormat(p, [sek.id], { szerokosc_mm: w, wysokosc_mm: h }, { sposob: 'skaluj', dopasowanie: 'zmiesc' });
    sek.wydruk = { ...sek.wydruk, format };
    przeliczOkladki(p);
    stan.miniatury?.clear?.();
    wynik = await wWersji('druk', () => zlozWersje({ zPlotna: false, sila: true, zapamietaj: false }));
  }
  // strona drugiej wersji z tym samym ujęciem (albo pierwsza strona tej wersji)
  const strony = wWersjiTeraz(docelowa, () => stronyKomiksu(p));
  const cel2 = (ujecie && strony.find((st) => (st.obiekty || []).some((o) => o.z_ujecia?.strona === ujecie.z_ujecia.strona && o.z_ujecia.kadr === ujecie.z_ujecia.kadr))) || strony[0];
  if (cel2 && cel2 !== biezaca) {
    const { przejdzDoStrony } = await import('./lista-stron.js');
    await przejdzDoStrony(p.strony.indexOf(cel2));
  } else await zaladujCel();
  zaplanujZapis();
  return wynik;
}
// Sekcja slajdów obok sekcji druku (#467): ten sam typ (komiks), format slajdu (ostatni albo 16:9), bez marginesów i spadu.
function utworzSekcjeSlajdow(p) {
  const druk = sekcjaDruku(p);
  const f = FORMATY_SLAJDU[p.komiks_kadry?.slajd] || FORMATY_SLAJDU['16:9'];
  const s = { ...nowaSekcja(t('komiks.sekcjaSlajdow'), { ...druk.wydruk, format: 'wlasny', szerokosc_mm: f[0], wysokosc_mm: f[1], spad_mm: 0, marginesy: { gora: 0, dol: 0, wewnetrzny: 0, zewnetrzny: 0 }, znaki_ciecia: false }),
    typ: druk.typ, komiks_wersja: 'slajdy', numeracja: { tryb: 'brak' } };
  p.sekcje.splice(p.sekcje.indexOf(druk) + 1, 0, s);
  return s;
}
// Bez trybu książka + slajdy – sekcja slajdów i jej strony znikają (strony składa się z ujęć, więc nic nie przepada).
async function usunSekcjeSlajdow(p) {
  const s = sekcjaSlajdow(p);
  if (!s) return;
  const biezaca = p.strony[stan.indeks];
  p.strony = p.strony.filter((st) => st.sekcja !== s.id);
  p.sekcje = p.sekcje.filter((x) => x !== s);
  uporzadkujStrony(p);
  const i = p.strony.indexOf(biezaca);
  stan.indeks = i >= 0 ? i : Math.max(0, p.strony.indexOf(stronyKomiksu(p)[0]));
  stan.miniatury?.clear?.();
  await zaladujCel();
  (await import('./lista-stron.js')).renderujListe();
}
// Przełącznik Druk / Slajdy w edytorze (#462): ta sama strona po zmianie – pierwsza strona komiksu.
export async function przelaczWersjeEdytora(naSlajdy) {
  const p = stan.projekt;
  if (!p || trybKomiksu(p) !== 'ksiazka-slajdy' || (wersjaKomiksu(p) !== 'druk') === naSlajdy) return null;
  const w = await przelaczWersje(naSlajdy ? wersjaSlajdow(p) : 'druk');
  (await import('./panel-strony.js')).odswiezPasekEdytora();
  return w;
}
// Tryb komiksu (#454). Slajdy – wersja na ekran (16:9, gdy był druk), książka – wersja druku; swobodny – strony zostają.
export async function ustawTrybKomiksu(tryb) {
  const p = stan.projekt;
  if (!TRYBY_KOMIKSU.includes(tryb)) return null;
  if (tryb === trybKomiksu(p)) {
    // tryb tylko domyślny (projekt sprzed wyboru trybu) – zapamiętany wprost (#472)
    if (p.komiks_kadry?.tryb !== tryb) { p.komiks_kadry = { ...(p.komiks_kadry || {}), tryb }; zaplanujZapis(); import('./panel-strony.js').then((m) => m.odswiezPasekEdytora()).catch(() => {}); }
    return null;
  }
  zapiszBiezacyCel();
  // dwie wersje (#467): wejście – sekcja slajdów obok druku (druk wraca, gdy była jedna sekcja na slajdach); wyjście – bez niej
  if (dwieWersje(p)) { synchronizujWersje(p); await usunSekcjeSlajdow(p); }
  if (tryb === 'ksiazka-slajdy' && !sekcjaSlajdow(p)) {
    if (naSlajdach(p)) await przelaczWersje('druk', { zloz: false });
    utworzSekcjeSlajdow(p);
  }
  p.komiks_kadry = { ...(p.komiks_kadry || {}), tryb };
  ustawSlajdTytulowy(p); // #470: slajdy – z tytułowym, ręczny i druk – bez
  zaplanujZapis();
  import('./panel-strony.js').then((m) => m.odswiezPasekEdytora()).catch(() => {}); // przełącznik Druk / Slajdy (#462)
  if (tryb === 'slajdy' && !naSlajdach(p)) return przelaczWersje('16:9');
  if (tryb === 'ksiazka' && naSlajdach(p)) return przelaczWersje('druk');
  if (tryb !== 'swobodny' && zlozoneZUjec(p)) return zlozStrony({ zPlotna: false });
  return null;
}
// Stan stron scenariusza do podpowiedzi (#454): kadry → miejsce (wybrane albo auto), zajęta część strony
// i podpowiedź miejsca, które ją dopełni. strony – struktura scenariusza (także niezapisana, z okna Scenariusz).
export function miejscaScenariusza(strony, p = stan.projekt) {
  const tryb = trybKomiksu(p);
  const dozwolone = tryb === 'ksiazka-slajdy' ? MIEJSCA_KSIAZKA_SLAJDY : miejscaTrybu(tryb);
  uzupelnijAuto(strony, p);
  return strony.map((s) => {
    const kadry = s.kadry.map((k) => ({ nr: k.nr, miejsce: tryb === 'swobodny' ? null : miejsceKadru(k, p, tryb === 'slajdy'), auto: !k.naStronie }));
    const zajete = kadry.reduce((a, k) => a + poleMiejsca(k.miejsce), 0);
    const podpowiedzi = new Map(kadry.map((k) => [k.nr, tryb === 'swobodny' ? null : podpowiedzMiejsca(1 - (zajete - poleMiejsca(k.miejsce)), dozwolone)]));
    return { nr: s.nr, zajete, kadry, podpowiedzi };
  });
}
// ── Etap 2 (#455): dymki przy ujęciu, ujęcia przeciągane na stronę ─────────────────────────────────────────────────
// Klucze dymków kwestii kadru – te same co w dialogi.js (strona|kadr|postać|która): kwestie z tekstem po kolei.
export function kwestieKadru(s, k) {
  const ile = new Map();
  return k.kwestie.filter((q) => q.tekst).map((q) => {
    const kp = `${s.nr}|${k.nr}|${bezOgonkowDialogu(q.postac)}`;
    const i = ile.get(kp) || 0; ile.set(kp, i + 1);
    return { klucz: `${kp}|${i}`, q };
  });
}
// Ułożenie dymka w kadrze: zapisane przy ujęciu albo domyślne (na zmianę z lewej i prawej, schodkami w dół).
// Ułożenie dymków należy do ujęcia (#462) – jedno miejsce zapisu (komiks_kadry.dymki, części kadru). Strony i slajdy tylko
// je pokazują; dymek przesunięty na stronie zmienia to samo ułożenie. Osobne ułożenie (komiks_kadry.dymkiSlajdy) tylko
// dla slajdu z własnym obrazem (książka + slajdy, [Narysuj dla slajdów]) – na start takie jak w druku.
const wlasnyObrazSlajdu = (p, a, b) => { const sl = obrazUjecia(p, a, b, true); return Boolean(sl) && sl !== obrazUjecia(p, a, b, false); };
export function magazynDymkow(p, klucz, slajd = naSlajdach(p)) {
  const [a, b] = String(klucz).split('|').map(Number);
  return slajd && wlasnyObrazSlajdu(p, a, b) ? 'dymkiSlajdy' : 'dymki';
}
export function zapisanyUklad(p, klucz, slajd = naSlajdach(p)) {
  const m = magazynDymkow(p, klucz, slajd);
  return p.komiks_kadry?.[m]?.[klucz] || (m === 'dymkiSlajdy' ? p.komiks_kadry?.dymki?.[klucz] : null) || null;
}
// Obraz ujęcia w kadrze (#464): prostokąt całego obrazu (także części ucięte przez kadr) – kadr pokazuje obraz „cover”
// razy obraz_kadr.skala, przesunięty o obraz_kadr.x / y (części kadru). Bez wymiarów obrazu – sam kadr.
function prostokatObrazu(p, kadr) {
  const r = prostokat(kadr);
  const z = kadr.zasob && p.zasoby?.[kadr.zasob];
  const nw = Number(z?.szer); const nh = Number(z?.wys);
  if (!(nw > 0 && nh > 0) || !(r.w > 0 && r.h > 0)) return { ...r, ramka: r };
  const k = kadr.obraz_kadr || {};
  const sk = Math.max(r.w / nw, r.h / nh) * Math.max(1, k.skala || 1);
  const w = nw * sk; const h = nh * sk;
  // punkt obrazu na środku kadru (#474, jak ukladObrazu) albo przesunięcie x / y w częściach kadru
  const dx = k.punkt ? ogranicz((0.5 - k.punkt.x) * w, (w - r.w) / 2) : (k.x || 0) * r.w;
  const dy = k.punkt ? ogranicz((0.5 - k.punkt.y) * h, (h - r.h) / 2) : (k.y || 0) * r.h;
  return { x: r.x + r.w / 2 + dx - w / 2, y: r.y + r.h / 2 + dy - h / 2, w, h, ramka: r };
}
const ogranicz = (v, m) => Math.max(-Math.max(0, m), Math.min(Math.max(0, m), v));

// Kadrowanie ujęcia (#474): który punkt obrazu (0–1) ma być na środku kadru – zapisany przy obrazie (zasob.ognisko
// = { x, y, skala }), więc ten sam w druku, na slajdach i po każdym składaniu. Bez ogniska – środek obrazu.
export function ogniskoObrazu(p, id) {
  const o = id && p?.zasoby?.[id]?.ognisko;
  return o && Number.isFinite(o.x) && Number.isFinite(o.y) ? o : null;
}
export function kadrObrazu(p, id) {
  const o = ogniskoObrazu(p, id);
  return o ? { x: 0, y: 0, skala: Number(o.skala) > 1 ? Number(o.skala) : 1, punkt: { x: o.x, y: o.y } } : { x: 0, y: 0, skala: 1 };
}
// Wszystkie kadry ujęć w obu wersjach (strony wszystkich sekcji komiksu).
const kadryUjecWszedzie = (p) => {
  const sekcje = new Set(sekcjeKomiksu(p).map((s) => s.id));
  return p.strony.filter((st) => sekcje.has(st.sekcja)).flatMap((st) => (st.obiekty || []).filter((o) => o.z_ujecia && o.kadr_nr != null && o.zasob));
};
// Kadrowanie z edytora (podwójne kliknięcie w kadr – przesunięcie x / y, powiększenie) staje się ogniskiem obrazu –
// jedno źródło dla wszystkich miejsc tego obrazu.
export function zapamietajKadrowanie(p = stan.projekt) {
  let zmiana = false;
  for (const o of kadryUjecWszedzie(p)) {
    const k = o.obraz_kadr || {};
    if (k.punkt || (!k.x && !k.y && !(k.skala > 1))) continue;
    const z = p.zasoby?.[o.zasob]; const nw = Number(z?.szer); const nh = Number(z?.wys);
    const r = prostokat(o);
    if (!(nw > 0 && nh > 0) || !(r.w > 0 && r.h > 0)) continue;
    const sk = Math.max(r.w / nw, r.h / nh) * Math.max(1, k.skala || 1);
    const w = nw * sk; const h = nh * sk;
    const zaokr = (v) => Math.round(v * 1e4) / 1e4;
    z.ognisko = { x: zaokr(0.5 - ogranicz((k.x || 0) * r.w, (w - r.w) / 2) / w), y: zaokr(0.5 - ogranicz((k.y || 0) * r.h, (h - r.h) / 2) / h), ...(k.skala > 1 ? { skala: zaokr(k.skala) } : {}) };
    zmiana = true;
  }
  if (zmiana) for (const o of kadryUjecWszedzie(p)) if (ogniskoObrazu(p, o.zasob)) o.obraz_kadr = kadrObrazu(p, o.zasob);
  return zmiana;
}
// Nowe ognisko obrazu (null – środek): wszystkie kadry z tym obrazem w obu wersjach od razu, dymki za obrazem.
export async function ustawOgnisko(id, ognisko) {
  const p = stan.projekt;
  if (!p.zasoby?.[id]) return false;
  zapiszBiezacyCel();
  zapamietajUkladyDymkow(p);
  if (dwieWersje(p)) wWersjiTeraz(wersjaRobocza(p) === 'slajdy' ? 'druk' : 'slajdy', () => zapamietajUkladyDymkow(p));
  const zaokr = (v) => Math.round(Math.min(1, Math.max(0, v)) * 1e4) / 1e4;
  if (ognisko) p.zasoby[id].ognisko = { x: zaokr(ognisko.x), y: zaokr(ognisko.y), ...(ognisko.skala > 1 ? { skala: ognisko.skala } : {}) };
  else delete p.zasoby[id].ognisko;
  const strony = new Set();
  for (const st of p.strony) for (const o of st.obiekty || []) if (o.z_ujecia && o.kadr_nr != null && o.zasob === id) { o.obraz_kadr = kadrObrazu(p, id); strony.add(st.id); }
  for (const w of dwieWersje(p) ? ['druk', 'slajdy'] : [null]) if (w) wWersjiTeraz(w, () => ulozDymkiWedlugUjec(p)); else ulozDymkiWedlugUjec(p);
  for (const sid of strony) stan.miniatury?.delete?.(sid);
  await zaladujCel();
  zaplanujZapis();
  return true;
}
// Co widać z obrazu ujęcia w każdej wersji (#474) – prostokąty w częściach obrazu (0–1) dla podglądu w karcie ujęcia:
// druk i slajdy (kadr na złożonej stronie, a gdy go nie ma – kształt miejsca). Wersja z innym obrazem – bez ramki.
export function widokUjecia(strona, kadr, ognisko = undefined, p = stan.projekt) {
  const k = (scenariuszZTabeli(scenariuszProjektu()).find((s) => s.nr === strona)?.kadry || []).find((x) => x.nr === kadr) || { nr: kadr };
  const id = obrazUjecia(p, strona, kadr);
  const z = id && p.zasoby[id]; const nw = Number(z?.szer); const nh = Number(z?.wys);
  if (!(nw > 0 && nh > 0)) return { id, ramki: [] };
  const og = ognisko === undefined ? ogniskoObrazu(p, id) : ognisko;
  const wersje = dwieWersje(p) ? ['druk', 'slajdy'] : [naSlajdach(p) ? 'slajdy' : 'druk'];
  const ramki = [];
  for (const w of wersje) {
    const slajd = w === 'slajdy';
    if (obrazUjecia(p, strona, kadr, slajd) !== id) continue;
    // kadr tego ujęcia na złożonej stronie tej wersji, a bez niego – kształt miejsca
    const sekcje = new Set((dwieWersje(p) ? [slajd ? sekcjaSlajdow(p) : sekcjaDruku(p)] : sekcjeKomiksu(p)).map((x) => x.id));
    const o = p.strony.filter((st) => sekcje.has(st.sekcja)).flatMap((st) => st.obiekty || []).find((x) => x.kadr_nr != null && x.z_ujecia?.strona === strona && x.z_ujecia.kadr === kadr);
    const r = o && prostokat(o);
    const a = r?.w > 0 && r.h > 0 ? r.w / r.h : trybKomiksu(p) === 'swobodny' ? null : proporcjaLiczbowo(ksztaltUjecia(k, p, slajd));
    if (!a) continue;
    const ia = nw / nh; const sk = Math.max(1, og?.skala || 1);
    const fw = (ia > a ? a / ia : 1) / sk; const fh = (ia > a ? 1 : ia / a) / sk;
    const cx = Math.min(1 - fw / 2, Math.max(fw / 2, og ? og.x : 0.5)); const cy = Math.min(1 - fh / 2, Math.max(fh / 2, og ? og.y : 0.5));
    ramki.push({ wersja: w, x: cx - fw / 2, y: cy - fh / 2, w: fw, h: fh });
  }
  return { id, ognisko: og, ramki };
}
// Dymek d na obrazie o (prostokąt obrazu z ramką kadru) według ułożenia u (części obrazu; stare – części kadru).
// Pismo rośnie i maleje z obrazem (u.f – wielkość pisma / szerokość obrazu): na slajdzie i w druku dymek wygląda tak samo
// względem obrazu. Dymek zostaje w ramce kadru (obraz bywa przycięty).
function ulozDymek(d, o, u) {
  const r = u.wzgl === 'obraz' ? o : (o.ramka || o);
  const ramka = o.ramka || o;
  if (u.f > 0 && r.w > 0) d.fontSize = Math.round(u.f * r.w * 1000) / 1000;
  const w = Math.max(10, Math.min(ramka.w, Math.round(u.w * r.w * 100) / 100));
  let x = r.x + u.x * r.w; let y = r.y + u.y * r.h;
  const wys = (d.fontSize || 4) * 2.4;
  x = Math.min(Math.max(x, ramka.x), ramka.x + ramka.w - w);
  y = Math.min(Math.max(y, ramka.y), Math.max(ramka.y, ramka.y + ramka.h - wys));
  d.left = Math.round(x * 100) / 100;
  d.top = Math.round(y * 100) / 100;
  d.width = Math.round(w * 100) / 100;
  d.scaleX = 1;
  if (d.dymek) d.dymek = { ...d.dymek, ogonek: u.ox == null ? null : { x: Math.round((r.x + u.ox * r.w - d.left) * 100) / 100, y: Math.round((r.y + u.oy * r.h - d.top) * 100) / 100 } };
}
// Ułożenie dymka odczytane ze strony (części obrazu ujęcia, wielkość pisma) – po przesunięciu dymka na stronie.
function ukladZeStrony(d, r) {
  const ok = (v) => Math.round(v * 10000) / 10000;
  const og = d.dymek?.ogonek;
  return { wzgl: 'obraz', x: ok(((d.left || 0) - r.x) / r.w), y: ok(((d.top || 0) - r.y) / r.h), w: ok(((d.width || 0) * Math.abs(d.scaleX ?? 1)) / r.w),
    ox: og ? ok(((d.left || 0) + og.x - r.x) / r.w) : null, oy: og ? ok(((d.top || 0) + og.y - r.y) / r.h) : null,
    ...(d.fontSize ? { f: Math.round(((d.fontSize * Math.abs(d.scaleY ?? 1)) / r.w) * 1e5) / 1e5 } : {}) };
}
// Ułożenia dymków ze stron do ujęć (przed składaniem i zmianą wersji): dymek obok swojego kadru na tej samej stronie.
export function zapamietajUkladyDymkow(p = stan.projekt, slajd = naSlajdach(p)) {
  zapamietajKadrowanie(p); // kadrowanie z edytora – ognisko obrazu (#474)
  const kk = { ...(p.komiks_kadry || {}) };
  for (const st of stronyKomiksu(p)) {
    for (const d of st.obiekty || []) {
      if (!d.z_dialogu?.klucz) continue;
      const [a, b] = d.z_dialogu.klucz.split('|').map(Number);
      const kadr = (st.obiekty || []).find((o) => o.kadr_nr != null && o.z_ujecia?.strona === a && o.z_ujecia.kadr === b);
      const r = kadr && prostokatObrazu(p, kadr);
      if (!r || r.w <= 0 || r.h <= 0) continue;
      const m = magazynDymkow(p, d.z_dialogu.klucz, slajd);
      kk[m] = { ...(kk[m] || {}), [d.z_dialogu.klucz]: ukladZeStrony(d, r) };
    }
  }
  p.komiks_kadry = kk;
}
// Przed oknem „Dymki ujęcia” (#462): to, co przesunięto w edytorze, staje się ułożeniem ujęcia – jedno źródło.
export function ulozeniaZEdytora() { zapiszBiezacyCel(); zapamietajUkladyDymkow(stan.projekt); }
// Wzory dymków do okna „Dymki ujęcia” (#464): prawdziwe dymki – ze strony, a gdy ich jeszcze nie ma, ze stylu „Dialog”
// projektu i koloru postaci; f – wielkość pisma / szerokość obrazu ujęcia; szerokoscMm – obraz ujęcia w bieżącej wersji.
export function dymkiUjeciaWzor(nrStrony, nrKadru, kwestie, p = stan.projekt) {
  const strony = stronyKomiksu(p);
  let obraz = null;
  for (const st of strony) {
    const kadr = (st.obiekty || []).find((o) => o.kadr_nr != null && o.z_ujecia?.strona === nrStrony && o.z_ujecia.kadr === nrKadru);
    if (kadr) { obraz = prostokatObrazu(p, kadr); break; }
  }
  const szerokoscMm = obraz?.w > 0 ? obraz.w : (sekcjaKomiksu(p).wydruk?.szerokosc_mm || 170) * 0.6;
  const dialog = stylKomiksu(p, 'dialog');
  const wartosci = dialog ? wartosciStylu(dialog) : {};
  const wzory = new Map();
  for (const { klucz, q } of kwestie) {
    const naStronie = strony.flatMap((st) => st.obiekty || []).find((o) => o.z_dialogu?.klucz === klucz);
    const rodzaj = q.postac ? q.rodzaj || 'mowa' : 'narracja';
    const obiekt = naStronie ? JSON.parse(JSON.stringify(naStronie)) : {
      type: 'textbox', text: q.tekst, styles: [], fontFamily: 'Comic Neue', fontSize: Math.round((10 * 25.4 / 72) * 1000) / 1000, fill: '#1a1a1a', lineHeight: 1.1,
      wielkosc_liter: 'wielkie', ...wartosci, ...(rodzaj === 'krzyk' ? { fontWeight: 'bold' } : {}), textAlign: rodzaj === 'narracja' ? 'left' : 'center',
      dymek: domyslnyDymek({ rodzaj, ...(wygladDymka(p, rodzaj, q.postac) || { wypelnienie: (q.postac && kolorPostaci(p, q.postac)) || undefined }) }),
    };
    obiekt.text = q.tekst;
    obiekt.styles = [];
    const f = zapisanyUklad(p, klucz)?.f || ((obiekt.fontSize || 4) * Math.abs(obiekt.scaleY ?? 1)) / szerokoscMm;
    wzory.set(klucz, { obiekt, f });
  }
  return { szerokoscMm, wzory };
}
export function ukladDymka(klucz, nr, rodzaj = 'mowa', p = stan.projekt) {
  const z = zapisanyUklad(p, klucz);
  if (z) return { ...z };
  const w = 0.42; const x = nr % 2 ? 1 - w - 0.03 : 0.03; const y = Math.min(0.7, 0.03 + nr * 0.14);
  return { x, y, w, ...(rodzaj === 'narracja' ? { ox: null, oy: null } : { ox: x + w * (nr % 2 ? 0.7 : 0.3), oy: Math.min(0.95, y + 0.3) }) };
}
// Zapis ułożenia dymków ujęcia (części kadru) i przeniesienie na dymki, które już są na stronach.
export async function zapiszUkladDymkow(uklady) {
  const p = stan.projekt;
  zapiszBiezacyCel();
  const kk = { ...(p.komiks_kadry || {}) };
  for (const [klucz, u] of Object.entries(uklady)) { const m = magazynDymkow(p, klucz); kk[m] = { ...(kk[m] || {}), [klucz]: { ...u, wzgl: 'obraz' } }; }
  p.komiks_kadry = kk;
  let zmienione = 0;
  for (const st of stronyKomiksu(p)) {
    for (const d of st.obiekty || []) {
      const u = d.z_dialogu && uklady[d.z_dialogu.klucz];
      if (!u) continue;
      const [a, b] = d.z_dialogu.klucz.split('|').map(Number);
      const kadr = (st.obiekty || []).find((o) => o.kadr_nr != null && o.z_ujecia?.strona === a && o.z_ujecia.kadr === b);
      if (!kadr) continue;
      ulozDymek(d, prostokatObrazu(p, kadr), u);
      zmienione += 1;
    }
  }
  if (dwieWersje(p)) wWersjiTeraz(wersjaRobocza(p) === 'slajdy' ? 'druk' : 'slajdy', () => ulozDymkiWedlugUjec(p)); // #467
  await zaladujCel();
  zaplanujZapis();
  return zmienione;
}
// Ujęcie upuszczone na stronę (panel Ujęcia, #455): na kadr – obraz ujęcia w kadrze; na wolne miejsce – nowy kadr
// w kształcie ujęcia (80 mm szerokości, w trybie swobodnym – w wymiarze ujęcia). Kadr dostaje z_ujecia (ręcznie).
export async function upuscUjecie(ref, punkt = null) {
  const p = stan.projekt;
  const u = listaUjec(p).find((x) => x.ref === ref);
  if (!u) throw new Error(t('komiks.ujecieBrakRef', { ref }));
  const c = edytor.canvas;
  const znacznik = { strona: u.strona, kadr: u.kadr, reczny: true };
  const cel = punkt ? c.getObjects().find((o) => o.kadr_nr != null && !o.zWzorca && o.containsPoint(new fabric.Point(punkt.x, punkt.y))) : null;
  if (cel) {
    if (u.obraz) await edytor.wstawObrazDoKsztaltu(cel, u.obraz);
    cel.set({ z_ujecia: znacznik });
  } else {
    const { x0, strona } = obszarStrony();
    const k = kolejnoscUjec(p).find((x) => x.ref === ref).k;
    const wym = trybKomiksu(p) === 'swobodny' ? wymiarUjecia(k.wymiar) : null;
    const r = proporcjaLiczbowo(u.ksztalt);
    let [w, h] = wym || [80, 80 / r];
    const skala = Math.min(1, (strona.w - 10) / w, (strona.h - 10) / h);
    w *= skala; h *= skala;
    const sx = punkt ? punkt.x : x0 + strona.w / 2; const sy = punkt ? punkt.y : strona.h / 2;
    const x = Math.min(Math.max(x0, sx - w / 2), x0 + strona.w - w); const y = Math.min(Math.max(0, sy - h / 2), strona.h - h);
    const nr = Math.max(0, ...kadryNaStronie().map((o) => Number(o.kadr_nr))) + 1;
    const kadr = nowyKadr([{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }], nr, wygladKadrow(p));
    kadr.set({ z_ujecia: znacznik });
    c.add(kadr);
    przenumeruj();
    if (u.obraz) await edytor.wstawObrazDoKsztaltu(kadr, u.obraz);
    c.setActiveObject(kadr);
  }
  c.requestRenderAll();
  edytor.zatwierdz();
  zaplanujZapis();
  return true;
}
