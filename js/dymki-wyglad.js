// Wygląd dymków komiksu w jednym miejscu (#473): sekcja „Dymki” w studiu. Osobno dla każdego rodzaju (mowa, myśl,
// krzyk, szept, narracja): wypełnienie, obrys i grubość obrysu; tło może brać kolor postaci z karty. Tekst dymków to
// styl „Dialog”, a efektów – „Efekt dźwiękowy” (te same style co w ustawieniach stylów, nie kopie).
// Zapis: projekt.komiks_dymki = { kolorPostaci: true|false, rodzaje: { mowa: { wypelnienie, obrys, grubosc }, … } }.
// Dymek zmieniony w edytorze (wypełnienie, obrys, grubość) to wyjątek: dymek.wlasny = true – wspólny wygląd go nie
// zmienia, dopóki nie przywróci się wyglądu z Dymków. Projekt bez komiks_dymki – dymki jak dotąd (nic się nie zmienia).

import { RODZAJE_DYMKA } from './dymek.js';
import { kolorPostaci } from './postacie.js';

export const DOMYSLNY_WYGLAD_DYMKA = { wypelnienie: '#ffffff', obrys: '#1a1a1a', grubosc: 0.35 };
const kolor = (v, d) => (/^#[0-9a-f]{6}$/i.test(String(v || '')) ? String(v).toLowerCase() : v === 'transparent' ? 'transparent' : d);

export function wygladDymkow(projekt) {
  const w = projekt?.komiks_dymki || {};
  const rodzaje = {};
  for (const r of RODZAJE_DYMKA) {
    const x = w.rodzaje?.[r] || {};
    rodzaje[r] = { wypelnienie: kolor(x.wypelnienie, DOMYSLNY_WYGLAD_DYMKA.wypelnienie), obrys: kolor(x.obrys, DOMYSLNY_WYGLAD_DYMKA.obrys), grubosc: Number(x.grubosc) >= 0 ? Number(x.grubosc) : DOMYSLNY_WYGLAD_DYMKA.grubosc };
  }
  return { kolorPostaci: w.kolorPostaci !== false, rodzaje };
}
export const maWygladDymkow = (projekt) => Boolean(projekt?.komiks_dymki);

// Wygląd jednego dymka: rodzaj i (dla tła) postać; null – projekt bez wspólnego wyglądu.
export function wygladDymka(projekt, rodzaj, postac = '') {
  if (!maWygladDymkow(projekt)) return null;
  const w = wygladDymkow(projekt);
  const r = w.rodzaje[RODZAJE_DYMKA.includes(rodzaj) ? rodzaj : 'mowa'];
  const kp = w.kolorPostaci && postac && rodzaj !== 'narracja' ? kolorPostaci(projekt, postac) : null;
  return { wypelnienie: kp || r.wypelnienie, obrys: r.obrys, grubosc: r.grubosc };
}
// Postać dymka ze scenariusza: z klucza „strona|kadr|postać|…”.
export const postacDymka = (o) => String(o?.z_dialogu?.klucz || '').split('|')[2] || '';

// Wspólny wygląd na wszystkich dymkach projektu (strony i wzorce) – bez wyjątków. Zwraca liczbę zmienionych.
export function zastosujWygladDymkow(projekt, listy = null) {
  if (!maWygladDymkow(projekt)) return 0;
  let n = 0;
  const wszystkie = listy || [...(projekt.strony || []), ...(projekt.wzorce || [])].map((s) => s.obiekty || []);
  const przejdz = (obiekty) => {
    for (const o of obiekty) {
      if (o.objects) przejdz(o.objects);
      if (!o.dymek || o.dymek.wlasny) continue;
      const w = wygladDymka(projekt, o.dymek.rodzaj, postacDymka(o));
      if (o.dymek.wypelnienie === w.wypelnienie && o.dymek.obrys === w.obrys && o.dymek.grubosc === w.grubosc) continue;
      o.dymek = { ...o.dymek, ...w };
      o.dirty = true;
      n += 1;
    }
  };
  for (const l of wszystkie) przejdz(l);
  return n;
}
