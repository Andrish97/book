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
