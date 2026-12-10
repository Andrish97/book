// Tryb i format komiksu w jednym miejscu (#468) – w Przeglądzie studia. Cztery tryby: ręczny (strony układasz sam),
// rozkładany (druk – strony składają się same), rozkładany + slajdy (dwie wersje naraz) i slajdy. Format należy do
// trybu: druk – format strony (A4, B5, zeszyt…), slajdy – 16:9 albo 4:3; w trybie rozkładany + slajdy oba.
// Przełącznik Druk / Slajdy (oglądanie wersji) jest tylko w edytorze, podglądzie i eksporcie PDF.

import { trybKomiksu, ustawTrybKomiksu, maSlajdTytulowy, ustawSlajdTytulowy, przelaczWersje, wersjaKomiksu, wersjaSlajdow, dwieWersje, FORMATY_DRUKU_KOMIKSU, formatDrukuKomiksu } from './komiks-narzedzia.js';
import { TRYBY_KOMIKSU } from '../komiks-ujecia.js';
import { wymiaryFormatu } from '../projekt.js';
import { etykietaFormatu } from './formaty-opcje.js';
import { potwierdz, powiadom } from '../ui.js';
import { zaladujCel, zaplanujZapis } from './zapis.js';
import { stan } from './kontekst.js';
import { t } from '../jezyk.js';

const el = (tag, wl = {}, ...dzieci) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(wl)) { if (k === 'tekst') e.textContent = v; else e.setAttribute(k, v); }
  e.append(...dzieci.filter((d) => d != null && d !== false));
  return e;
};
const kluczTrybu = (x) => x.replace('-', '_');
export const nazwaTrybu = (tryb = trybKomiksu()) => t(`komiks.tryb_${kluczTrybu(tryb)}`);
const maDruk = (tryb) => tryb === 'ksiazka' || tryb === 'ksiazka-slajdy';
const maSlajdy = (tryb) => tryb === 'slajdy' || tryb === 'ksiazka-slajdy';
const formatSlajdowTeraz = (p = stan.projekt) => (dwieWersje(p) ? wersjaSlajdow(p) : wersjaKomiksu(p) !== 'druk' ? wersjaKomiksu(p) : wersjaSlajdow(p));

// Krótki opis do nagłówka studia: „Rozkładany + slajdy · A4 · 16:9”.
export function opisTrybu(p = stan.projekt) {
  const tryb = trybKomiksu(p);
  const czesci = [nazwaTrybu(tryb)];
  const f = formatDrukuKomiksu(p);
  // format spoza listy (np. własny) – wymiary strony druku
  const wd = p.sekcje.find((x) => x.typ === 'komiks' && x.komiks_wersja !== 'slajdy')?.wydruk;
  if (maDruk(tryb)) czesci.push(FORMATY_DRUKU_KOMIKSU.includes(f) ? etykietaFormatu(f) : wd ? `${Math.round(wd.szerokosc_mm)} × ${Math.round(wd.wysokosc_mm)} mm` : t('komiks.wersjaDrukObecny'));
  if (maSlajdy(tryb)) czesci.push(formatSlajdowTeraz(p));
  return czesci.join(' · ');
}

// Blok „Tryb komiksu”: wybór trybu z opisem i pola formatu (druk, slajdy) zależnie od trybu.
export function blokTrybu({ poZmianie = () => {} } = {}) {
  const blad = el('p', { class: 'blad-ai', role: 'alert', hidden: '' });
  const pokazBlad = (e) => { blad.textContent = e?.message || String(e); blad.hidden = false; };
  const wyborTrybu = el('select', { name: 'tryb-komiksu', 'aria-label': t('komiks.tryb') },
    ...TRYBY_KOMIKSU.map((x) => el('option', { value: x, tekst: t(`komiks.tryb_${kluczTrybu(x)}`) })));
  const opis = el('p', { class: 'ciche opis-trybu' });
  const druk = el('select', { name: 'format-druku', 'aria-label': t('komiks.formatDruku') });
  const slajdy = el('select', { name: 'format-slajdow', 'aria-label': t('komiks.formatSlajdow') },
    el('option', { value: '16:9', tekst: t('komiks.formatSlajdu169') }), el('option', { value: '4:3', tekst: t('komiks.formatSlajdu43') }));
  const poleDruku = el('label', { class: 'pole format-komiksu' }, el('span', { tekst: t('komiks.formatDruku') }), druk);
  const poleSlajdow = el('label', { class: 'pole format-komiksu' }, el('span', { tekst: t('komiks.formatSlajdow') }), slajdy);
  // slajd tytułowy (#470): zamiast okładki na początku slajdów – tytuł i obraz z przodu okładki
  const tytulowy = el('input', { type: 'checkbox', name: 'slajd-tytulowy' });
  const poleTytulowego = el('div', { class: 'slajd-tytulowy' }, el('label', { class: 'przelacznik' }, tytulowy, el('span', { tekst: t('komiks.slajdTytulowyPole') })),
    el('p', { class: 'ciche', tekst: t('komiks.slajdTytulowyOpis') }));
  // Ujęcie bazowe sceny (#482): najpierw szeroki obraz sceny, z niego kadry – spójne tło i ustawienie postaci (drożej)
  const bazowe = el('input', { type: 'checkbox', name: 'ujecie-bazowe' });
  bazowe.checked = Boolean(stan.projekt.komiks_ai?.ujecie_bazowe);
  bazowe.addEventListener('change', () => { stan.projekt.komiks_ai = { ...(stan.projekt.komiks_ai || {}), ujecie_bazowe: bazowe.checked }; zaplanujZapis(); });
  const poleBazowego = el('div', { class: 'slajd-tytulowy ujecie-bazowe' }, el('label', { class: 'przelacznik' }, bazowe, el('span', { tekst: t('komiks.ujecieBazowePole') })),
    el('p', { class: 'ciche', tekst: t('komiks.ujecieBazoweOpis') }));
  tytulowy.addEventListener('change', () => wykonaj(async () => {
    stan.projekt.komiks_kadry = { ...(stan.projekt.komiks_kadry || {}), slajd_tytulowy: tytulowy.checked };
    ustawSlajdTytulowy(stan.projekt);
    await zaladujCel();
    (await import('./lista-stron.js')).renderujListe();
    zaplanujZapis();
  }));

  const wartoscDruku = () => { const f = formatDrukuKomiksu(); return FORMATY_DRUKU_KOMIKSU.includes(f) ? `druk:${f}` : 'druk'; };
  function odswiez() {
    const tryb = trybKomiksu();
    wyborTrybu.value = tryb;
    opis.textContent = t(`komiks.trybOpis_${kluczTrybu(tryb)}`);
    const obecny = wartoscDruku();
    druk.replaceChildren(...(obecny === 'druk' ? [el('option', { value: 'druk', tekst: t('komiks.wersjaDrukObecny') })] : []),
      ...FORMATY_DRUKU_KOMIKSU.map((f) => { const [sz, wy] = wymiaryFormatu(f); return el('option', { value: `druk:${f}`, tekst: `${etykietaFormatu(f)} (${sz} × ${wy} mm)` }); }));
    druk.value = obecny;
    slajdy.value = formatSlajdowTeraz();
    poleDruku.hidden = !maDruk(tryb);
    poleSlajdow.hidden = !maSlajdy(tryb);
    tytulowy.checked = maSlajdTytulowy();
    poleTytulowego.hidden = !maSlajdy(tryb);
  }
  async function wykonaj(fn) {
    blad.hidden = true;
    for (const x of [wyborTrybu, druk, slajdy, tytulowy]) x.disabled = true;
    try {
      const w = await fn();
      if (w?.stron) powiadom(t('komiks.ujeciaZlozone', { stron: w.stron, obrazow: w.obrazow, kadrow: w.kadrow }));
    } catch (e) { pokazBlad(e); }
    for (const x of [wyborTrybu, druk, slajdy, tytulowy]) x.disabled = false;
    odswiez(); poZmianie();
  }
  wyborTrybu.addEventListener('change', () => wykonaj(() => ustawTrybKomiksu(wyborTrybu.value)));
  const zmianaFormatu = (pole, wartosc) => async () => {
    if (!await potwierdz(t('komiks.wersjaTytul'), t('komiks.wersjaPytanie'), t('komiks.wersjaTak'))) { odswiez(); return; }
    await wykonaj(() => przelaczWersje(pole.value));
    if (wartosc() !== pole.value) odswiez();
  };
  druk.addEventListener('change', zmianaFormatu(druk, wartoscDruku));
  slajdy.addEventListener('change', zmianaFormatu(slajdy, formatSlajdowTeraz));
  odswiez();
  return el('section', { class: 'blok-trybu', 'data-blok': 'tryb' },
    el('h4', { tekst: t('komiks.tryb') }),
    el('div', { class: 'pole tryb-komiksu' }, wyborTrybu),
    opis, el('div', { class: 'formaty-komiksu' }, poleDruku, poleSlajdow), poleTytulowego, poleBazowego, blad);
}
