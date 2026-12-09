// Ujęcia najpierw, strony potem (#451): kształt obrazu każdego kadru scenariusza (wybrany albo automatyczny – z ujęcia,
// w slajdach poziomy) i automatyczny układ strony z gotowych obrazów – rzędy w kolejności czytania, w każdym rzędzie
// obrazy obok siebie, wysokości dobrane tak, żeby obrazy jak najmniej się przycinały. Kilka wariantów od najlepszego –
// użytkownik może przełączyć układ, obrazy zostają. Moduł bez zależności od edytora.

import { idUjecia } from './komiks-scenariusz.js';

// Kształty obsługiwane przez Gemini (podzbiór czytelny dla użytkownika).
export const KSZTALTY = ['16:9', '4:3', '1:1', '3:4', '9:16', '21:9'];
// Kształt automatyczny z ujęcia (id z UJECIA): szeroki plan – poziomo, cała postać – pionowo, twarz i detal – kwadrat.
const Z_UJECIA = { ogolny: '16:9', pelny: '3:4', sredni: '4:3', zblizenie: '1:1', detal: '1:1', zGory: '4:3', zDolu: '3:4', zaPlecami: '4:3' };
// ekran – proporcje strony (slajdu), ile – ujęć na slajdzie: jedno – kształt slajdu, dwa obok siebie – połowa
// slajdu (16:9 → prawie kwadrat, 4:3 → pion 3:4).
export function ksztaltAuto(ujecie, wyglad = 'ramki', ekran = 16 / 9, ile = 1) {
  if (wyglad === 'slajdy') return ile >= 2 ? (ekran < 1.55 ? '3:4' : '1:1') : (ekran < 1.55 ? '4:3' : '16:9');
  return Z_UJECIA[idUjecia(ujecie)] || '4:3';
}
export const ksztaltKadru = (kadr, wyglad = 'ramki', ekran = 16 / 9, ile = 1) => (KSZTALTY.includes(kadr?.ksztalt) ? kadr.ksztalt : ksztaltAuto(kadr?.ujecie, wyglad, ekran, ile));
// Podział kadrów strony scenariusza na slajdy po 2 (#451): 5 kadrów → [2, 2, 1]. Druk – cała strona naraz.
export function kawalkiStrony(kadry, slajdy) {
  if (!slajdy) return [kadry];
  const wynik = [];
  for (let i = 0; i < kadry.length; i += 2) wynik.push(kadry.slice(i, i + 2));
  return wynik;
}
export const proporcjaLiczbowo = (k) => { const [a, b] = String(k).split(':').map(Number); return a > 0 && b > 0 ? a / b : 4 / 3; };

// Podziały ciągu n obrazów na kolejne rzędy (kolejność czytania zostaje), najwyżej `wRzedzie` w rzędzie.
function podzialy(n, wRzedzie) {
  if (n === 0) return [[]];
  const wynik = [];
  for (let k = 1; k <= Math.min(wRzedzie, n); k += 1) for (const reszta of podzialy(n - k, wRzedzie)) wynik.push([k, ...reszta]);
  return wynik;
}

// Układy strony dla obrazów o proporcjach `proporcje` (szer./wys.) w obszarze { x, y, w, h } z przerwą `rynna` (mm).
// Zwraca warianty od najlepszego: [{ rzedy: [ile w rzędzie], kadry: [[4 punkty]], ocena }] – ocena to suma |ln| różnicy
// proporcji kadru i obrazu (0 – nic się nie przycina). Slajdy: najwyżej 2 obrazy obok siebie.
export function ukladyUjec(proporcje, obszar, { rynna = 4, wRzedzie = 3, ile = 4 } = {}) {
  const n = proporcje.length;
  if (!n) return [];
  const warianty = podzialy(n, wRzedzie).map((rzedy) => {
    let i = 0;
    const rz = rzedy.map((k) => {
      const a = proporcje.slice(i, i + k); i += k;
      const szer = obszar.w - (k - 1) * rynna;
      return { a, szer, h: szer / a.reduce((s, x) => s + x, 0) };
    });
    // wysokości rzędów skalowane razem, żeby wypełnić obszar w pionie
    const naturalna = rz.reduce((s, r) => s + r.h, 0);
    const skala = (obszar.h - (rz.length - 1) * rynna) / naturalna;
    if (skala <= 0) return null;
    const kadry = [];
    let ocena = 0;
    let y = obszar.y;
    for (const r of rz) {
      const h = r.h * skala;
      let x = obszar.x;
      for (const a of r.a) {
        const w = a * r.h; // szerokość z naturalnej wysokości – rząd wypełnia szerokość
        ocena += Math.abs(Math.log((w / h) / a));
        kadry.push([{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }].map((p) => ({ x: Math.round(p.x * 100) / 100, y: Math.round(p.y * 100) / 100 })));
        x += w + rynna;
      }
      y += h + rynna;
    }
    return { rzedy, kadry, ocena };
  }).filter(Boolean);
  return warianty.sort((p, q) => p.ocena - q.ocena || p.rzedy.length - q.rzedy.length).slice(0, ile);
}
// Rodzaj kształtu do napisu (klucz aiObraz.ksztalt_*): kwadrat, pionowy, wysoki, poziomy, szeroki (panorama).
export function rodzajKsztaltu(k) {
  const r = proporcjaLiczbowo(k);
  if (Math.abs(r - 1) < 0.01) return 'kwadrat';
  if (r < 1) return r < 0.6 ? 'wysoki' : 'pionowy';
  return r > 2 ? 'szeroki' : 'poziomy';
}

// ── Tryby i miejsca na stronie (#454) ──────────────────────────────────────────────────────────────────────────────
// Tryb komiksu: książka (miejsca na stronie, układy), slajdy (cały slajd / pół), książka + slajdy (podpowiedzi 1/3 i 1/6
// – pasują i do strony, i do slajdu), swobodny (proporcja albo wymiar ujęcia, układanie ręczne).
export const TRYBY_KOMIKSU = ['swobodny', 'ksiazka', 'ksiazka-slajdy', 'slajdy']; // #468: ręczny, rozkładany (druk), rozkładany + slajdy, slajdy
// Miejsce na stronie: [część szerokości, część wysokości] obszaru kadrów. Pas – na całą szerokość, kolumna – wysoka.
export const MIEJSCA = {
  1: [1, 1], '1/2': [1, 1 / 2], '1/2k': [1 / 2, 1], '1/3': [1, 1 / 3], '1/3k': [1 / 3, 1], '2/3': [1, 2 / 3], '2/3k': [2 / 3, 1],
  '1/4': [1 / 2, 1 / 2], '1/4p': [1, 1 / 4], '1/6': [1 / 2, 1 / 3], '1/6k': [1 / 3, 1 / 2],
};
export const MIEJSCA_KSIAZKI = ['1', '1/2', '1/2k', '1/3', '1/3k', '2/3', '2/3k', '1/4', '1/4p', '1/6', '1/6k'];
export const MIEJSCA_SLAJDU = ['1', '1/2k'];
export const MIEJSCA_KSIAZKA_SLAJDY = ['1/3', '1/6'];
export const poleMiejsca = (m) => (MIEJSCA[m] ? MIEJSCA[m][0] * MIEJSCA[m][1] : 0);
// Książka + slajdy (#467): tylko 1/3 (pas – cały slajd) i 1/6 (pół rzędu – pół slajdu); strona druku = 3 rzędy = 3 slajdy.
export const miejscaTrybu = (tryb) => (tryb === 'slajdy' ? MIEJSCA_SLAJDU : tryb === 'swobodny' ? [] : tryb === 'ksiazka-slajdy' ? MIEJSCA_KSIAZKA_SLAJDY : MIEJSCA_KSIAZKI);
// Miejsce wybrane wcześniej (inne niż 1/3 i 1/6) w trybie książka + slajdy: od 1/3 strony – 1/3, mniejsze – 1/6.
export const miejsceKsiazkiSlajdow = (m) => (MIEJSCA_KSIAZKA_SLAJDY.includes(m) ? m : poleMiejsca(m) >= 1 / 3 - 1e-6 ? '1/3' : '1/6');
// Miejsce domyślne z ujęcia: plan ogólny – duże, zbliżenie i detal – małe. Książka + slajdy: tylko 1/3 albo 1/6.
const MIEJSCE_Z_UJECIA = { ogolny: '1/2', pelny: '1/4', sredni: '1/3', zblizenie: '1/6', detal: '1/6', zGory: '1/3', zDolu: '1/4', zaPlecami: '1/3' };
export function miejsceAuto(ujecie, tryb = 'ksiazka') {
  const id = idUjecia(ujecie);
  if (tryb === 'slajdy') return ['zblizenie', 'detal', 'pelny', 'zDolu'].includes(id) ? '1/2k' : '1';
  if (tryb === 'ksiazka-slajdy') return ['zblizenie', 'detal', 'pelny', 'zDolu'].includes(id) ? '1/6' : '1/3';
  return MIEJSCE_Z_UJECIA[id] || '1/3';
}
// Miejsce ujęcia z książki na slajdzie (książka + slajdy): od 1/3 strony – cały slajd, mniejsze – pół slajdu.
export const miejsceNaSlajdzie = (m) => (poleMiejsca(m) >= 1 / 3 - 1e-6 ? '1' : '1/2k');
// Najbliższy kształt obrazu (proporcje Gemini) dla prostokąta w × h.
const PROPORCJE_OBRAZU = ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'];
export function najblizszyKsztalt(w, h) {
  const r = Math.log(w / h);
  return PROPORCJE_OBRAZU.reduce((a, k) => (Math.abs(Math.log(proporcjaLiczbowo(k)) - r) < Math.abs(Math.log(proporcjaLiczbowo(a)) - r) ? k : a), '1:1');
}
export const ksztaltMiejsca = (m, obszar) => { const [fw, fh] = MIEJSCA[m] || MIEJSCA['1/3']; return najblizszyKsztalt(fw * obszar.w, fh * obszar.h); };
// Wymiar ujęcia w trybie swobodnym: „120×80” (mm) → [120, 80] albo null.
export function wymiarUjecia(t) {
  const m = /^\s*(\d+(?:[.,]\d+)?)\s*[x×*]\s*(\d+(?:[.,]\d+)?)\s*(mm)?\s*$/i.exec(String(t || ''));
  return m ? [Number(m[1].replace(',', '.')), Number(m[2].replace(',', '.'))] : null;
}
// Podpowiedź miejsca, które dopełni stronę: zostało – wolna część strony bez tego kadru; dozwolone – miejsca trybu.
// Zwraca { miejsce, dopelnia } albo null (strona pełna albo nic nie pasuje).
export function podpowiedzMiejsca(zostalo, dozwolone) {
  if (zostalo <= 1e-6) return null;
  const pasujace = dozwolone.filter((m) => poleMiejsca(m) <= zostalo + 1e-6).sort((a, b) => poleMiejsca(b) - poleMiejsca(a));
  if (!pasujace.length) return null;
  return { miejsce: pasujace[0], dopelnia: Math.abs(poleMiejsca(pasujace[0]) - zostalo) < 1e-6 };
}
// Pakowanie ujęć na strony (półki): rzędy w kolejności czytania; w rzędzie kolumny obok siebie, w kolumnie ujęcia tej
// samej szerokości jedno pod drugim. elementy: [{ ref, miejsce, nowaStrona }] → strony: [[{ ref, x, y, w, h }]] (części
// obszaru 0–1). Ujęcie, które się nie mieści, przechodzi na następną stronę.
export function pakujUjecia(elementy) {
  const E = 1e-6;
  const strony = [];
  let rzedy = []; let rzad = null; let wysokosc = 0;
  const zamknijRzad = () => { if (rzad) { rzedy.push(rzad); wysokosc += rzad.h; rzad = null; } };
  const zamknijStrone = () => { zamknijRzad(); if (rzedy.length) strony.push(rzedy); rzedy = []; wysokosc = 0; };
  for (const el of elementy) {
    const [fw, fh] = MIEJSCA[el.miejsce] || MIEJSCA['1/3'];
    if (el.nowaStrona) zamknijStrone();
    const kol = rzad?.kolumny.at(-1);
    if (kol && Math.abs(kol.w - fw) < E && kol.zajete + fh <= rzad.h + E) { kol.el.push({ ...el, fw, fh }); kol.zajete += fh; continue; }
    const szer = rzad ? rzad.kolumny.reduce((a, k) => a + k.w, 0) : 0;
    if (rzad && szer + fw <= 1 + E && wysokosc + Math.max(rzad.h, fh) <= 1 + E) {
      rzad.kolumny.push({ w: fw, zajete: fh, el: [{ ...el, fw, fh }] }); rzad.h = Math.max(rzad.h, fh); continue;
    }
    zamknijRzad();
    if (wysokosc + fh > 1 + E) zamknijStrone();
    rzad = { h: fh, kolumny: [{ w: fw, zajete: fh, el: [{ ...el, fw, fh }] }] };
  }
  zamknijStrone();
  return strony.map((rz) => {
    const wynik = [];
    let y = 0;
    for (const r of rz) {
      let x = 0;
      for (const k of r.kolumny) {
        let yy = y;
        for (const e of k.el) { wynik.push({ ref: e.ref, x, y: yy, w: e.fw, h: e.fh }); yy += e.fh; }
        x += k.w;
      }
      y += r.h;
    }
    return wynik;
  });
}
// Prostokąty części strony → punkty kadrów w obszarze (mm), z przerwą między kadrami (nie przy krawędzi obszaru).
// lustro – układ odbity w poziomie (wariant „Inny układ”).
export function kadryZCzesci(czesci, obszar, rynna = 4, lustro = false) {
  const E = 1e-6;
  return czesci.map((c) => {
    const x0 = lustro ? 1 - c.x - c.w : c.x;
    let l = obszar.x + x0 * obszar.w; let p = obszar.x + (x0 + c.w) * obszar.w;
    let g = obszar.y + c.y * obszar.h; let d = obszar.y + (c.y + c.h) * obszar.h;
    if (x0 > E) l += rynna / 2;
    if (x0 + c.w < 1 - E) p -= rynna / 2;
    if (c.y > E) g += rynna / 2;
    if (c.y + c.h < 1 - E) d -= rynna / 2;
    const z = (v) => Math.round(v * 100) / 100;
    return { ref: c.ref, punkty: [{ x: z(l), y: z(g) }, { x: z(p), y: z(g) }, { x: z(p), y: z(d) }, { x: z(l), y: z(d) }] };
  });
}
// Gotowe układy stron (#454): ciągi miejsc – wybór układu ustawia miejsca ujęć strony po kolei.
export const UKLADY_STRON = {
  ksiazka: [['1'], ['1/2', '1/2'], ['1/3', '1/3', '1/3'], ['2/3', '1/3'], ['1/2', '1/4', '1/4'], ['1/4', '1/4', '1/2'], ['1/3k', '2/3k'],
    ['1/4', '1/4', '1/4', '1/4'], ['1/3', '1/6', '1/6', '1/3'], ['1/3', '1/6', '1/6', '1/6', '1/6'], ['1/6', '1/6', '1/6', '1/6', '1/6', '1/6'], ['1/4p', '1/4p', '1/4p', '1/4p']],
  slajdy: [['1'], ['1/2k', '1/2k']],
  'ksiazka-slajdy': [['1/3', '1/3', '1/3'], ['1/3', '1/6', '1/6', '1/3'], ['1/6', '1/6', '1/3', '1/3'], ['1/3', '1/6', '1/6', '1/6', '1/6'], ['1/6', '1/6', '1/6', '1/6', '1/6', '1/6']],
};
