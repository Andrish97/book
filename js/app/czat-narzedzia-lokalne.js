// Narzędzia czatu AI wykonywane w otwartej aplikacji (#376, plan AI B5 i komiksu C5): generowanie obrazu (do ramki
// albo na stronę), rysowanie kadrów strony komiksu ze scenariusza i kart, ustawienie dymków, szacunek kosztu.
// Kosztują – czat nie pyta o zgodę (uwaga E4), tylko pokazuje w rozmowie, co rysuje i ile to mniej więcej kosztuje;
// bezpiecznikiem jest miesięczny limit wydatków. Klucz Gemini – z sejfu (#241), jak w oknie Obraz AI.

import { pelnyOpis, DOPISEK_POPRAWKI } from './generuj-obraz.js';
import { dataUrlZasobu } from '../zasoby.js';
import { poNazwie } from '../obrazy-projektu.js';
import { generujObraz, PROPORCJE } from '../ai-obrazy.js';
import { zadanie } from '../ai-dostawcy.js';
import { otwartySejf } from './sejf-ai.js';
import { JAKOSCI_OBRAZU, szacujObraz, opisKosztu, kosztZUzycia, zapiszWydatek, wLimicie, wydatki } from '../ai-koszty.js';
import { planKadrowStrony, rysujPozycje, szacujPozycje, ustawDymki, stronyKomiksu, listaUjec, pozycjeUjec, szacujUjecia, rysujUjecia, opisPostepuUjec, MAX_BLEDOW_Z_RZEDU, zlozStrony, ukladyStrony, ustawPodzial, ustawKolejnosc } from './komiks-narzedzia.js';
import { postep as pasekPostepu } from '../postep.js';
import { JAKOSC_KOMIKSU } from '../komiks-ai.js';
import { stan } from './kontekst.js';
import { biezacyJezyk, t } from '../jezyk.js';

const JAKOSC = { type: 'string', enum: ['szkic', 'dokladny', 'pro'], description: 'szkic – najtaniej, płaski rysunek (domyślnie dla zwykłych obrazów), dokladny – do druku (domyślnie dla kadrów komiksu), pro – najlepszy; pro tylko, gdy użytkownik o nią prosi' };

export const NARZEDZIA_LOKALNE = [
  {
    name: 'generuj_obraz',
    description: 'Generuje obraz z opisu (Google Gemini, klucz użytkownika), wgrywa go do obrazów projektu i wstawia: do ramki (element – id kształtu, kadru albo prostokąta na stronie gdzie; obraz ją wypełnia) albo na środek strony. Kosztuje (szkic ok. 0,14 zł) – użytkownik widzi koszt w rozmowie. Nie umieszczaj tekstu w obrazie; napisy dodaje się w Makietce.',
    inputSchema: { type: 'object', properties: { opis: { type: 'string', description: 'Co ma być na obrazie – w języku, w którym pisze użytkownik (zobaczy ten opis przy pytaniu o zgodę).' }, gdzie: { type: 'string', description: '„strona:<id strony>” – strona z ramką albo strona, na którą wstawić obraz.' }, element: { type: 'string', description: 'Id ramki na tej stronie (opcjonalnie).' }, jakosc: JAKOSC, proporcja: { type: 'string', description: 'Kształt obrazu, np. 3:4 (pion), 4:3 (poziom), 1:1 – zgodny z ramką.' }, popraw: { type: 'boolean', description: 'true – popraw obraz, który już jest w elemencie (element wymagany): opis to TYLKO zmiana, np. „dodaj kapelusz”; reszta obrazu zostaje.' }, wzor_stylu: { type: 'string', description: 'Obraz projektu (nazwa albo id), którego STYL ma mieć nowy obraz – technika, kreska, kolory, światło (bez kopiowania treści).' }, wzorce: { type: 'array', items: { type: 'string' }, maxItems: 6, description: 'Obrazy projektu (nazwy albo id) jako obrazy wzorcowe, np. postać do zachowania wyglądu.' } }, required: ['opis', 'gdzie'] },
  },
  {
    name: 'rysuj_kadry',
    description: 'Komiks: rysuje obrazy do kadrów strony komiksu ze scenariusza (opis sceny, kto mówi) i kart postaci/miejsc (wygląd, obrazy wzorcowe), w stylu projektu. strona – numer strony komiksu (1 = pierwsza strona sekcji Komiks). Domyślnie tylko kadry bez obrazu. Kosztuje – użytkownik widzi koszt w rozmowie.',
    inputSchema: { type: 'object', properties: { strona: { type: 'integer', minimum: 1 }, kadry: { type: 'array', items: { type: 'integer' }, description: 'Numery kadrów (opcjonalnie; domyślnie puste kadry).' }, jakosc: JAKOSC, wzor_stylu: { type: 'string', description: 'Obraz projektu (nazwa albo id), którego styl mają mieć kadry – tylko w tym rysowaniu; "" – bez obrazu stylu.' } }, required: ['strona'] },
  },
  {
    name: 'rysuj_ujecia',
    description: 'Komiks, najpierw ujęcia: rysuje obrazy kadrów wprost ze scenariusza, każdy w kształcie ujęcia (kolumna „kształt”, pusta – automatycznie), do obrazów projektu – bez stron; potem zloz_strony. Domyślnie ujęcia bez obrazu; strona i kadry zawężają (kadry – rysuje od nowa). Kosztuje.',
    inputSchema: { type: 'object', properties: { strona: { type: 'integer', minimum: 1 }, kadry: { type: 'array', items: { type: 'integer' } }, jakosc: JAKOSC, wzor_stylu: { type: 'string' } } },
  },
  {
    name: 'zloz_strony',
    description: 'Komiks: składa strony z ujęć – ujęcia to lista (kolejność scenariusza albo kolejnosc), strony to kolejne grupy ujęć; układ dobrany do kształtów obrazów, obrazy w kadrach, dymki idą za kadrami. podzial – ujęcia „strona/kadr”, od których zaczynają się strony; strony – numery stron komiksu (domyślnie wszystkie); uklad – wariant układu (1 – najlepszy). Nic nie kosztuje.',
    inputSchema: { type: 'object', properties: { podzial: { type: 'array', items: { type: 'string' } }, kolejnosc: { type: 'array', items: { type: 'string' } }, strony: { type: 'array', items: { type: 'integer' } }, uklad: { type: 'integer', minimum: 1 } } },
  },
  {
    name: 'ustaw_dymki',
    description: 'Komiks: stawia dymki z tabeli scenariusza na stronach komiksu (ponownie – zmienia tylko tekst, przesunięte dymki zostają). kolumna – kolumna tekstu dla innej wersji językowej (np. tekst_en).',
    inputSchema: { type: 'object', properties: { kolumna: { type: 'string' } } },
  },
  {
    name: 'szacuj_koszt',
    description: 'Szacuje koszt w zł: obrazy (ile, jakosc) albo kadry strony komiksu (strona). Nic nie generuje i nic nie kosztuje.',
    inputSchema: { type: 'object', properties: { obrazow: { type: 'integer', minimum: 1 }, strona: { type: 'integer', minimum: 1 }, jakosc: JAKOSC } },
  },
];
export const nazwyLokalne = new Set(NARZEDZIA_LOKALNE.map((n) => n.name));

// Obrazy projektu po nazwie albo id → { typ, dane } dla modelu; brakujący obraz – błąd z listą obrazów (#448).
async function obrazyProjektuDoModelu(nazwy) {
  const wynik = [];
  for (const n of nazwy) {
    const id = stan.projekt.zasoby?.[n] ? n : poNazwie(stan.projekt, n);
    if (!id) throw new Error(`W projekcie nie ma obrazu „${n}”. Obrazy projektu: ${Object.values(stan.projekt.zasoby || {}).map((z) => z.nazwa).filter(Boolean).slice(0, 30).join(', ') || 'brak'}. Nowy obraz użytkownik wgrywa przez link_do_wgrywania albo wgraj_obraz.`);
    const m = /^data:([^;]+);base64,(.*)$/.exec(await dataUrlZasobu(stan.projekt, id).catch(() => '') || '');
    if (!m) throw new Error(`Nie udało się wczytać obrazu „${n}”.`);
    wynik.push({ typ: m[1], dane: m[2] });
  }
  return wynik;
}

async function naStronieKomiksu(nr) {
  const strony = stronyKomiksu(stan.projekt);
  const s = strony[nr - 1];
  if (!s) throw new Error(`Komiks nie ma strony ${nr} (stron: ${strony.length}).`);
  await window.seriodruk.przejdzDoStrony(stan.projekt.strony.indexOf(s));
}
function wybraneKadry({ kadry }) {
  const { pozycje } = planKadrowStrony();
  return pozycje.filter((x) => (kadry?.length ? kadry.includes(x.kadr) : !x.obiekt.zasob));
}

// informuj(tekst) – linijka w rozmowie: co AI rysuje i za ile (bez pytania o zgodę, E4). Ponad limit miesięczny – błąd.
const limit = (zl, j) => { if (!wLimicie(zl)) throw new Error(`To przekroczyłoby miesięczny limit wydatków na AI (${opisKosztu(wydatki().limit, j)}) – użytkownik może go zmienić w Ustawieniach konta → Sztuczna inteligencja.`); };
export async function wykonajLokalne(nazwa, a, { informuj = () => {}, wolaj, pasek = null }) {
  const j = biezacyJezyk();
  if (nazwa === 'szacuj_koszt') {
    if (a.strona) { await naStronieKomiksu(a.strona); const p = wybraneKadry(a); return `Strona ${a.strona}: ${p.length} kadrów do narysowania, ok. ${opisKosztu(szacujPozycje(p, a.jakosc || JAKOSC_KOMIKSU), j)}.`; }
    const q = JAKOSCI_OBRAZU[a.jakosc || 'szkic'];
    return `${a.obrazow || 1} obraz(ów), jakość ${a.jakosc || 'szkic'}: ok. ${opisKosztu(szacujObraz({ ...q, ile: a.obrazow || 1 }), j)}.`;
  }
  if (nazwa === 'ustaw_dymki') {
    const w = await ustawDymki({ kolumnaTekstu: a.kolumna || null });
    if (!w) throw new Error('W projekcie nie ma scenariusza.');
    return `Dymki: nowe ${w.dodane}, zmienione ${w.zmienione}, usunięte ${w.usuniete}.${w.pominiete.length ? ` Pominięto: ${w.pominiete.join('; ')}` : ''}`;
  }
  if (nazwa === 'generuj_obraz') {
    // Cały wynik idzie przez narzędzia łącznika (wolaj) – jak reszta rozmowy, bez wysyłania projektu z edytora,
    // więc nic nie nadpisuje zmian, które AI zrobiło przed chwilą (#380).
    const q = JAKOSCI_OBRAZU[a.jakosc || 'szkic'];
    const zl = szacujObraz({ ...q, znakiOpisu: String(a.opis).length + 200, wzorce: (a.wzorce?.length || 0) + (a.wzor_stylu ? 1 : 0) });
    limit(zl, j);
    informuj(t('czatAi.rysujeObraz', { opis: String(a.opis).slice(0, 80), zl: opisKosztu(zl, j) }));
    const klucz = (await otwartySejf())?.klucz('gemini');
    if (!klucz) throw new Error('Użytkownik nie ma klucza Google Gemini – obrazy rysuje tylko Gemini. Poproś o dodanie klucza w Ustawieniach konta → Sztuczna inteligencja.');
    const proporcja = PROPORCJE.includes(a.proporcja) ? a.proporcja : '1:1';
    // Poprawka (E5): obraz z elementu jako wzorzec, opis to sama zmiana.
    let wzorce = [];
    if (a.popraw) {
      const el = a.element && stan.projekt.strony.flatMap((s) => s.obiekty || []).find((o) => o.id === a.element);
      const m = el?.zasob ? /^data:([^;]+);base64,(.*)$/.exec(await dataUrlZasobu(stan.projekt, el.zasob).catch(() => '') || '') : null;
      if (!m) throw new Error('Do poprawki podaj element, w którym jest już obraz (element = id ramki albo obrazu).');
      wzorce = [{ typ: m[1], dane: m[2] }];
    }
    // Obrazy projektu wskazane przez AI (#448): obraz stylu (pierwszy, z dopiskiem o stylu) i obrazy wzorcowe.
    const styl = !a.popraw && a.wzor_stylu ? await obrazyProjektuDoModelu([a.wzor_stylu]) : [];
    wzorce = [...styl, ...wzorce, ...(a.wzorce?.length ? await obrazyProjektuDoModelu(a.wzorce.slice(0, 6)) : [])];
    const w = await generujObraz({ klucz, model: q.model, fetchJson: zadanie, opis: pelnyOpis(String(a.opis), { dopisek: a.popraw ? DOPISEK_POPRAWKI : '', wzorStylu: styl.length > 0 }), proporcja, rozdzielczosc: q.rozdzielczosc, wzorce });
    const koszt = kosztZUzycia(q.model, w.uzycie) ?? zl;
    zapiszWydatek(koszt, { model: q.model, rodzaj: 'obraz' });
    const tekst = (r) => (r?.content || []).map((c) => c.text || '').join('\n');
    const slowa = String(a.opis).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || 'obraz';
    const roz = w.typ.includes('jpeg') ? 'jpg' : 'png';
    const wgrany = tekst(await wolaj('tools/call', { name: 'wgraj_obraz', arguments: { nazwa: `ai-${slowa}.${roz}`, dane_base64: `data:${w.typ};base64,${w.dane}` } }));
    const id = /\(id ([^,)\s]+)/.exec(wgrany)?.[1];
    if (!id) throw new Error(`Nie udało się wgrać obrazu: ${wgrany}`);
    const r = a.element
      ? await wolaj('tools/call', { name: 'zmien_elementy', arguments: { gdzie: a.gdzie, zmiany: [{ id: a.element, pola: { zasob: id, obraz_kadr: { x: 0, y: 0, skala: 1 } } }] } })
      : await wolaj('tools/call', { name: 'wstaw_obraz', arguments: { obraz: id, gdzie: a.gdzie } });
    if (r?.isError) throw new Error(tekst(r));
    return `Obraz gotowy (id ${id})${a.element ? ` w elemencie ${a.element}` : ' na stronie'} – koszt ok. ${opisKosztu(koszt, j)}. ${tekst(r)}`;
  }
  if (nazwa === 'rysuj_kadry') {
    await naStronieKomiksu(a.strona);
    const p = wybraneKadry(a);
    if (!p.length) return `Na stronie ${a.strona} nie ma kadrów do narysowania.`;
    const zl = szacujPozycje(p, a.jakosc || JAKOSC_KOMIKSU);
    limit(zl, j);
    informuj(t('czatAi.rysujeKadry', { strona: a.strona, ile: p.length, zl: opisKosztu(zl, j) }));
    if (a.wzor_stylu) await obrazyProjektuDoModelu([a.wzor_stylu]); // nieznany obraz – błąd przed wydatkiem
    const w = await rysujPozycje(p, { jakosc: a.jakosc || JAKOSC_KOMIKSU, ...(a.wzor_stylu != null ? { wzorStylu: a.wzor_stylu } : {}) });
    return `Narysowano ${w.gotowe} kadr(y) strony ${a.strona} (koszt ok. ${opisKosztu(w.zl, j)}).${w.pasy?.length ? ` Uwaga: kadry ${w.pasy.join(', ')} mają pusty jednolity pas (miejsce zostawione na tekst) – narysuj je jeszcze raz (kadry: […]).` : ''}`;
  }
  if (nazwa === 'rysuj_ujecia') {
    // Najpierw ujęcia (#451): ze scenariusza, bez stron.
    const wybrane = listaUjec().filter((u) => (!a.strona || u.strona === a.strona) && (a.kadry?.length ? a.strona && a.kadry.includes(u.kadr) : !u.obraz));
    if (!wybrane.length) return a.strona ? `Na stronie ${a.strona} scenariusza nie ma ujęć do narysowania.` : 'Wszystkie ujęcia scenariusza mają już obraz (albo nie ma scenariusza). Złóż strony: zloz_strony.';
    const poz = pozycjeUjec(wybrane);
    const zl = szacujUjecia(poz, a.jakosc || JAKOSC_KOMIKSU);
    limit(zl, j);
    informuj(t('czatAi.rysujeUjecia', { ile: poz.length, zl: opisKosztu(zl, j) }));
    if (a.wzor_stylu) await obrazyProjektuDoModelu([a.wzor_stylu]); // nieznany obraz – błąd przed wydatkiem
    // postęp na pasku zlecenia (#459): które ujęcie, krok i czas – co sekundę
    let teraz = null; let start = Date.now();
    // pasek zlecenia od łącznika albo własny (czat w aplikacji – bez linijki co sekundę w rozmowie)
    const wlasny = pasek ? null : pasekPostepu(t('komiks.ujeciaRysujTytul'), { razem: poz.length, opoznienie: 0 });
    const p = pasek || wlasny;
    const pokaz = () => { if (teraz) p.opis(opisPostepuUjec(teraz, start)); };
    const zegar = setInterval(pokaz, 1000);
    let w;
    try {
      w = await rysujUjecia(poz, { jakosc: a.jakosc || JAKOSC_KOMIKSU, ...(a.wzor_stylu != null ? { wzorStylu: a.wzor_stylu } : {}), postep: (info) => { if (info.ref !== teraz?.ref) start = Date.now(); teraz = info; p.krok?.(info.nr - 1, info.ile); pokaz(); }, poKazdym: (x) => p.krok?.(x.gotowe + x.bledy.length + x.puste.length, poz.length) });
    } finally { clearInterval(zegar); wlasny?.koniec(); }
    const nieudane = [...w.bledy.map((b) => `${b.ref} (${b.blad})`), ...w.pominiete.map((r) => `${r} (nie rysowano – przerwano po ${MAX_BLEDOW_Z_RZEDU} błędach z rzędu)`)];
    const gotoweRef = poz.map((x) => `${x.strona}/${x.kadr}`).filter((r) => !w.bledy.some((b) => b.ref === r) && !w.pominiete.includes(r));
    return `Narysowano ${w.gotowe} z ${poz.length} ujęć (${wybrane.filter((u) => gotoweRef.includes(`${u.strona}/${u.kadr}`)).map((u) => `${u.strona}/${u.kadr} ${u.ksztalt}`).join(', ')}), koszt ok. ${opisKosztu(w.zl, j)}.${nieudane.length ? ` Nie udało się: ${nieudane.join('; ')} – narysuj je jeszcze raz (strona i kadry).` : ''}${w.pasy.length ? ` Uwaga: ujęcia ${w.pasy.join(', ')} mają pusty jednolity pas (miejsce zostawione na tekst) – narysuj je jeszcze raz (strona i kadry).` : ''} Teraz zloz_strony.`;
  }
  if (nazwa === 'zloz_strony') {
    const czysty = (l) => l.map((r) => String(r).replace(/\s/g, ''));
    if (a.kolejnosc?.length) {
      const znane = new Set(listaUjec().map((u) => u.ref));
      const zle = czysty(a.kolejnosc).filter((r) => !znane.has(r));
      if (zle.length) throw new Error(`Nie ma ujęć ${zle.join(', ')} – ujęcia to „strona/kadr” scenariusza: ${[...znane].join(', ')}.`);
      ustawKolejnosc(czysty(a.kolejnosc));
    }
    if (a.podzial?.length) {
      const znane = new Set(listaUjec().map((u) => u.ref));
      const zle = a.podzial.filter((r) => !znane.has(String(r).replace(/\s/g, '')));
      if (zle.length) throw new Error(`Nie ma ujęć ${zle.join(', ')} – ujęcia to „strona/kadr” scenariusza: ${[...znane].join(', ')}.`);
      ustawPodzial(a.podzial.map((r) => String(r).replace(/\s/g, '')));
    }
    const strony = a.strony?.length ? a.strony : null;
    const warianty = a.uklad ? Object.fromEntries((strony || [...new Set(listaUjec().map((u) => u.naStronie))]).map((n) => [n, a.uklad - 1])) : {};
    const w = await zlozStrony({ strony, warianty });
    const plan = listaUjec();
    const nr = [...new Set(plan.map((u) => u.naStronie))].filter((n) => !strony || strony.includes(n));
    return `Złożono ${w.stron} stron(y): ${w.kadrow} kadrów, w tym ${w.obrazow} z obrazem. Strony: ${nr.map((n) => `${n} – ujęcia ${plan.filter((u) => u.naStronie === n).map((u) => u.ref).join(', ')} (wariantów układu: ${ukladyStrony(n).length})`).join('; ')}. Dymki z kwestii: ustaw_dymki.`;
  }
  throw new Error(`Nieznane narzędzie ${nazwa}.`);
}
