// Zapis projektów w Supabase: tabela `projekty` (jsonb); pliki (obrazy, czcionki, obrazy stron linków)
// w Cloudflare R2 za przekaźnikiem api.makietka.app (cloudflare/api-worker.js, decyzja #92).

import { SUPABASE_URL, SUPABASE_ANON_KEY } from './konfiguracja.js';
import { publikujDoMagazynu } from './publikacja-magazyn.js';
import { blobZasobu } from './zasoby.js';
import { podstawaProjektu, kanon, pamiecZapisu } from './laczenie.js';
import { biblioteka } from './biblioteki.js';
import { t, jezykDat } from './jezyk.js';

// Biblioteka Supabase leży w repozytorium (js/zewnetrzne/) – aplikacja nie pobiera kodu z obcych serwerów.
const SUPABASE_JS = 'js/zewnetrzne/supabase-js-2.57.4.umd.js';
const BUCKET = 'zasoby';
const BUCKET_PODGLADOW = 'podglady'; // publiczny: obrazy stron udostępnionych linkiem
// Pliki pod daną ścieżką nigdy się nie zmieniają (podmiana i zmiana nazwy dają nowy identyfikator, #68).
const NA_ROK = 'private, max-age=31536000, immutable';

let klient = null;

// ---------- Pliki w R2 (przez przekaźnik) ----------
//
// /pliki/<ścieżka> – pliki konta i projektów („zasoby”), /podglady/<ścieżka> – obrazy stron linków (publiczne).
// Uprawnienia sprawdza przekaźnik tokenem sesji (właściciel, współpracownik projektu), limity – też on.

export class BladPliku extends Error {
  constructor(komunikat, status, kod = '') { super(komunikat); this.status = status; this.kod = kod; }
}

async function tokenSesji() {
  const sb = await supabase();
  const { data } = await sb.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error(t('chmura.niezalogowany'));
  return token;
}

const kodujSciezke = (s) => s.split('/').map(encodeURIComponent).join('/');
const sciezkaPliku = (bucket, klucz) => `${SUPABASE_URL}/${bucket === BUCKET_PODGLADOW ? 'podglady' : 'pliki'}/${kodujSciezke(klucz)}`;

async function zapytaniePliku(adres, { metoda = 'GET', tresc, typ, cache, bezLogowania = false } = {}) {
  const naglowki = {};
  if (!bezLogowania) naglowki.authorization = `Bearer ${await tokenSesji()}`;
  if (typ) naglowki['content-type'] = typ;
  if (cache) naglowki['x-cache-control'] = cache;
  const odp = await fetch(adres, { method: metoda, headers: naglowki, body: tresc });
  if (!odp.ok) {
    let dane = null;
    try { dane = await odp.json(); } catch { /* nie JSON */ }
    throw new BladPliku(dane?.blad || t('chmura.plikNiedostepny', { status: odp.status }), odp.status, dane?.kod || '');
  }
  return odp;
}

export const r2 = {
  wyslij: async (bucket, klucz, blob, { cache } = {}) => (await zapytaniePliku(sciezkaPliku(bucket, klucz), {
    metoda: 'PUT', tresc: blob, typ: blob.type || 'application/octet-stream', cache,
  })).json(),
  pobierz: async (bucket, klucz) => (await zapytaniePliku(sciezkaPliku(bucket, klucz))).blob(),
  // Wszystkie pliki pod prefiksem (z podfolderami): [{ klucz, rozmiar, czas }]. Tylko z własnego folderu.
  lista: async (bucket, prefiks) => (await zapytaniePliku(`${SUPABASE_URL}/pliki/_lista?bucket=${bucket}&prefiks=${encodeURIComponent(prefiks)}`)).json(),
  usun: async (bucket, klucze) => {
    for (let i = 0; i < klucze.length; i += 500) {
      await zapytaniePliku(`${SUPABASE_URL}/pliki/_usun`, { metoda: 'POST', tresc: JSON.stringify({ bucket, klucze: klucze.slice(i, i + 500) }), typ: 'application/json' });
    }
  },
  // { obrazy, czcionki, podglady, plikow, konto, limit_konta, limit_pliku, pliki_razem, limit_plikow }
  miejsce: async () => (await zapytaniePliku(`${SUPABASE_URL}/pliki/_miejsce`)).json(),
  // Załącznik poczty przychodzącej (klucz „poczta/<uuid>/<nazwa>”) – tylko administrator (panel, decyzja #95).
  zalacznikPoczty: async (klucz) => (await zapytaniePliku(`${SUPABASE_URL}/pliki/_${kodujSciezke(klucz)}`)).blob(),
  // Załącznik do wiadomości z panelu (#110): plik do R2 pod „poczta/<uuid>/<nazwa>” (do 10 MB) → { klucz, rozmiar }.
  wyslijZalacznikPoczty: async (plik) => {
    const nazwa = (plik.name || 'zalacznik').replace(/[^\p{L}\p{N}._-]+/gu, '_').slice(0, 150) || 'zalacznik';
    const klucz = `poczta/${crypto.randomUUID()}/${nazwa}`;
    return (await zapytaniePliku(`${SUPABASE_URL}/pliki/_${kodujSciezke(klucz)}`, { metoda: 'PUT', tresc: plik, typ: plik.type || 'application/octet-stream' })).json();
  },
  usunZalacznikPoczty: async (klucz) => (await zapytaniePliku(`${SUPABASE_URL}/pliki/_${kodujSciezke(klucz)}`, { metoda: 'DELETE' })).json(),
  // [{ bucket, nazwa, rozmiar }] – pliki konta bez odwołań (starsze niż 2 dni).
  osierocone: async () => (await zapytaniePliku(`${SUPABASE_URL}/pliki/_osierocone`)).json(),
};

export const chmuraSkonfigurowana = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export async function supabase() {
  if (!chmuraSkonfigurowana()) throw new Error('Supabase nie jest skonfigurowany (js/konfiguracja.js).');
  if (!klient) {
    const { createClient } = await biblioteka(SUPABASE_JS, 'supabase', 'biblioteki logowania');
    klient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, detectSessionInUrl: true, autoRefreshToken: true },
    });
  }
  return klient;
}

// Błąd z kodem Supabase (np. invalid_credentials), żeby komunikaty nie
// zależały od angielskiej treści.
function sprawdz({ data, error }) {
  if (error) {
    const e = new Error(error.message || String(error));
    e.kod = error.code || error.error_code || '';
    e.status = error.status;
    throw e;
  }
  return data;
}

export async function biezacyUzytkownik() {
  const sb = await supabase();
  const { data } = await sb.auth.getSession();
  return data.session?.user ?? null;
}

export async function naZmianeSesji(callback) {
  const sb = await supabase();
  sb.auth.onAuthStateChange((zdarzenie, sesja) => callback(sesja?.user ?? null, zdarzenie));
}

const adresPowrotu = () => location.origin + location.pathname;

// Klucze komunikatów (#409) – tekst w języku interfejsu dopiero przy pokazaniu (t).
const KOMUNIKATY = {
  invalid_credentials: 'chmura.bladLogowania',
  invalid_credentials_nazwa: 'chmura.bladLogowaniaNazwa',
  email_not_confirmed: 'chmura.kontoNiepotwierdzone',
  user_already_exists: 'chmura.kontoIstnieje',
  email_exists: 'chmura.adresZajety',
  weak_password: 'chmura.hasloSlabe',
  same_password: 'chmura.hasloTakieSame',
  email_address_invalid: 'chmura.adresNieprawidlowy',
  validation_failed: 'chmura.sprawdzDane',
  signup_disabled: 'chmura.rejestracjaWylaczona',
  over_email_send_rate_limit: 'chmura.limitWiadomosci',
  over_request_rate_limit: 'chmura.limitProb',
  otp_expired: 'chmura.linkWygasl',
  session_not_found: 'chmura.sesjaWygasla',
  user_not_found: 'chmura.brakKonta',
};

// Komunikaty Supabase po polsku.
export function komunikatBledu(e) {
  if (e?.kod && KOMUNIKATY[e.kod]) return t(KOMUNIKATY[e.kod]);
  const m = String(e?.message || e || '');
  // Limity z bazy (migracja 20261114180000_pliki_r2_limity.sql): „limit_projektow: Masz już …”.
  // Kod przed dwukropkiem wybiera tekst w języku interfejsu (#409), liczba – z treści bazy.
  const limit = /\b(limit_projektow|limit_osob|za_duzo_prob_logowania):\s*(.+)$/s.exec(m);
  if (limit) {
    const n = Number(/\d+/.exec(limit[2])?.[0] || 0);
    if (limit[1] === 'limit_projektow') return t('chmura.limitProjektow', { n });
    if (limit[1] === 'limit_osob') return t(/zaprosz/.test(limit[2]) ? 'chmura.limitOsobZZaproszonymi' : 'chmura.limitOsob', { n });
    return t('chmura.zaDuzoProbLogowania');
  }
  const mapa = [
    [/invalid login credentials/i, KOMUNIKATY.invalid_credentials],
    [/email not confirmed/i, KOMUNIKATY.email_not_confirmed],
    [/already registered/i, KOMUNIKATY.user_already_exists],
    [/password should be at least (\d+)/i, (r) => t('chmura.hasloMusiMiecCo', { x: r[1] })],
    [/should be different from the old/i, KOMUNIKATY.same_password],
    [/unable to validate email|invalid email/i, KOMUNIKATY.email_address_invalid],
    [/rate limit|too many requests|security purposes/i, KOMUNIKATY.over_request_rate_limit],
    [/expired|invalid.*link/i, KOMUNIKATY.otp_expired],
    [/failed to fetch|network|load failed/i, 'chmura.brakPolaczenia'],
    [/signups not allowed/i, KOMUNIKATY.signup_disabled],
  ];
  for (const [wzor, tekst] of mapa) {
    const r = m.match(wzor);
    if (r) return typeof tekst === 'function' ? tekst(r) : t(tekst);
  }
  return m || t('chmura.nieznanyBlad');
}

// ---------- Konto ----------

export const nazwaUzytkownika = (u) => (u?.user_metadata?.nazwa || '').trim() || (u?.email || '').split('@')[0];

// login: adres e-mail albo nazwa użytkownika (#192). Nazwa → adres daje baza tylko przy zgodnym haśle
// (email_do_logowania), potem zwykłe logowanie adresem.
export async function zalogujHaslem(login, haslo) {
  const sb = await supabase();
  let email = String(login || '').trim();
  if (!email.includes('@')) {
    const { data, error } = await sb.rpc('email_do_logowania', { p_nazwa: email, p_haslo: haslo });
    if (error) throw error;
    if (!data) throw Object.assign(new Error(KOMUNIKATY.invalid_credentials_nazwa), { kod: 'invalid_credentials_nazwa' });
    email = data;
  }
  return sprawdz(await sb.auth.signInWithPassword({ email, password: haslo })).user;
}

// Zakłada konto. Zwraca 'potwierdz' (wysłano link) albo 'zalogowano'
// (gdy projekt Supabase nie wymaga potwierdzenia adresu).
export async function zarejestruj(email, haslo, nazwa) {
  const sb = await supabase();
  const dane = sprawdz(await sb.auth.signUp({
    email,
    password: haslo,
    options: { emailRedirectTo: adresPowrotu(), data: { nazwa: nazwa || '', nazwa_uzytkownika: nazwa || '' } },
  }));
  // Dla istniejącego, potwierdzonego adresu Supabase nie zwraca błędu,
  // tylko konto bez tożsamości – nie zdradzamy tego inaczej niż komunikatem.
  if (dane.user && Array.isArray(dane.user.identities) && dane.user.identities.length === 0) {
    const e = new Error('User already registered');
    e.kod = 'user_already_exists';
    throw e;
  }
  return dane.session ? 'zalogowano' : 'potwierdz';
}

// Link z wiadomości e-mail (rejestracja, reset hasła, zmiana adresu, link logowania): token z linku
// zamienia się na sesję. typ: signup | recovery | email_change | magiclink | invite | email.
export async function potwierdzLink(tokenHash, typ) {
  const sb = await supabase();
  return sprawdz(await sb.auth.verifyOtp({ token_hash: tokenHash, type: typ }));
}

export async function wyslijPotwierdzeniePonownie(email) {
  const sb = await supabase();
  sprawdz(await sb.auth.resend({ type: 'signup', email, options: { emailRedirectTo: adresPowrotu() } }));
}

export async function wyslijResetHasla(email) {
  const sb = await supabase();
  sprawdz(await sb.auth.resetPasswordForEmail(email, { redirectTo: adresPowrotu() }));
}

export async function ustawNoweHaslo(haslo) {
  const sb = await supabase();
  return sprawdz(await sb.auth.updateUser({ password: haslo })).user;
}

export async function zmienNazwe(nazwa) {
  const sb = await supabase();
  return sprawdz(await sb.auth.updateUser({ data: { nazwa } })).user;
}

// Wysyła link potwierdzający na nowy adres; do kliknięcia obowiązuje stary.
export async function zmienEmail(email) {
  const sb = await supabase();
  return sprawdz(await sb.auth.updateUser({ email }, { emailRedirectTo: adresPowrotu() })).user;
}

export async function wyloguj(wszedzie = false) {
  const sb = await supabase();
  sprawdz(await sb.auth.signOut({ scope: wszedzie ? 'global' : 'local' }));
}

// Usuwa pliki, projekty i samo konto (funkcja usun_konto w bazie).
export async function usunKonto() {
  const sb = await supabase();
  for (const p of await listaWChmurze()) await usunZChmury(p.id);
  // Wszystkie pozostałe pliki konta w R2 (czcionki, pliki porzuconych projektów, obrazy stron linków).
  const uzytkownik = await biezacyUzytkownik();
  if (uzytkownik) {
    for (const bucket of [BUCKET, BUCKET_PODGLADOW]) {
      try { await r2.usun(bucket, (await r2.lista(bucket, `${uzytkownik.id}/`)).map((p) => p.klucz)); } catch { /* zostaną dla sprzątania */ }
    }
  }
  sprawdz(await sb.rpc('usun_konto'));
  await sb.auth.signOut({ scope: 'local' }).catch(() => {});
}

export async function listaWChmurze() {
  const sb = await supabase();
  return sprawdz(await sb.from('projekty')
    .select('id, owner_id, nazwa, zmieniono, wersja, miniatura:dane->>miniatura, udostepnienie:dane->udostepnienie, udostepnienia:dane->udostepnienia')
    .order('zmieniono', { ascending: false }));
}

// Numer wersji projektu na koncie (tanie zapytanie o jedną liczbę) albo null, gdy projektu tam nie ma.
export async function wersjaNaKoncie(id) {
  const sb = await supabase();
  const wiersz = sprawdz(await sb.from('projekty').select('wersja, zmieniono').eq('id', id).maybeSingle());
  return wiersz ? { wersja: Number(wiersz.wersja), zmieniono: wiersz.zmieniono } : null;
}

// ---------- Zmiany na żywo (Supabase Realtime) ----------
//
// Każdy zapis projektu zmienia jego wiersz w tabeli `projekty` (rośnie numer wersji). Kanał Realtime
// przekazuje to od razu pozostałym urządzeniom zalogowanym na to samo konto; RLS pilnuje, żeby nikt
// nie dostał cudzych wierszy. Z wiadomości bierzemy tylko identyfikator i numer wersji – treść
// projektu aplikacja pobiera sama, zwykłym zapytaniem.
let kanal = null;

// naZmiane({ id, wersja, zmieniono }) – projekt zapisano albo dodano na koncie (także z tego urządzenia);
// naStan(polaczony) – kanał działa albo przestał. Zwraca dopiero po zgłoszeniu kanału (nie po połączeniu).
export async function sluchajZmian(uzytkownik, naZmiane, naStan = () => {}) {
  const sb = await supabase();
  await przestanSluchac();
  // Kanał musi dołączyć już z tokenem zalogowanego konta – inaczej serwer traktuje go jak gościa
  // i (przez RLS) nie wysyła żadnych wierszy. Odświeżone tokeny biblioteka dosyła sama.
  const { data } = await sb.auth.getSession();
  if (data.session?.access_token) await sb.realtime.setAuth(data.session.access_token);
  // Bez filtra po właścicielu: RLS przepuszcza wiersze własnych projektów i projektów, do których to konto
  // zaproszono (współpraca, migracja 20261114120000_wspolpraca.sql).
  const filtr = { schema: 'public', table: 'projekty' };
  const przekaz = (z) => {
    const w = z?.new;
    if (w?.id) naZmiane({ id: w.id, wersja: Number(w.wersja), zmieniono: w.zmieniono });
  };
  // Usunięcie (np. przez AI z kluczem konta, decyzja #94, albo z innego urządzenia): Realtime podaje sam identyfikator.
  const usuniety = (z) => { const id = z?.old?.id; if (id) naZmiane({ id, usuniety: true }); };
  kanal = sb.channel(`projekty-${uzytkownik.id}`)
    .on('postgres_changes', { event: 'INSERT', ...filtr }, przekaz)
    .on('postgres_changes', { event: 'UPDATE', ...filtr }, przekaz)
    .on('postgres_changes', { event: 'DELETE', ...filtr }, usuniety)
    .subscribe((status) => naStan(status === 'SUBSCRIBED'));
}

export async function przestanSluchac() {
  if (!kanal) return;
  const stary = kanal;
  kanal = null;
  try { await (await supabase()).removeChannel(stary); } catch { /* kanał już zamknięty */ }
}

// Zapis odrzucony, bo na koncie jest wersja zapisana z innego urządzenia.
export class KonfliktZapisu extends Error {
  constructor(zmieniono) {
    super(t('chmura.zmienionyGdzieIndziej'));
    this.konflikt = true;
    this.zmieniono = zmieniono;
  }
}

// Wysyła brakujące zasoby do Storage i zapisuje projekt (bez dataUrl) w tabeli.
// Uzupełnia `sciezka` w projekt.zasoby i `wersja_chmury` w projekcie.
// Kolumna `wersja` rośnie przy każdym zapisie; zapis przechodzi tylko wtedy,
// gdy na koncie jest ta wersja, którą to urządzenie widziało ostatnio.
// wymus: nadpisz wersję z konta (po decyzji użytkownika).
export async function zapiszWChmurze(projekt, { wymus = false, postep = null } = {}) {
  const sb = await supabase();
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.niezalogowany'));

  // Obrazy wgrane przez AI (ścieżka „ai:<id>”) czekają w tabeli bazy – przy zapisie przechodzą do folderu
  // plików konta jak każdy nowy obraz, a po udanym zapisie projektu wiersz w tabeli jest usuwany.
  const odAi = [];
  // postep(gotowe, razem) – wysyłka nowych plików (duże zdjęcia trwają).
  // Kopia z łącznika AI (migracja 20261122140000_kopia_projektu_ai.sql) wskazuje na pliki oryginału – przy pierwszym
  // zapisie (obraz jest już pobrany na urządzenie) dostaje własne pliki w swoim folderze.
  const wlascicielPlikow = projekt.wspolpraca_chmury?.wlasciciel || uzytkownik.id;
  const cudzyFolder = (s) => { const m = /^([^/]+)\/([0-9a-f-]{36})\/[^/]+$/i.exec(String(s || '')); return Boolean(m) && m[1] === wlascicielPlikow && m[2] !== projekt.id; };
  const nowe = Object.entries(projekt.zasoby || {}).filter(([, z]) => z && (!z.sciezka || czyOdAi(z.sciezka) || cudzyFolder(z.sciezka)));
  let wyslane = 0;
  for (const [id, zasob] of nowe) {
    postep?.(wyslane, nowe.length);
    wyslane += 1;
    const blob = await blobZasobu(projekt, id); // świeży obraz ma treść w projekcie, zapisany – w magazynie przeglądarki
    if (!blob) continue;
    // Pliki projektu leżą w folderze jego właściciela – także te wgrane przez współpracownika.
    const sciezka = `${wlascicielPlikow}/${projekt.id}/${id}`;
    // Plik pod tą ścieżką nigdy się nie zmienia (podmiana i zmiana nazwy dają nowy identyfikator, #68), więc
    // przeglądarka może go trzymać długo – kolejne pobranie nie liczy się do transferu.
    const typ = blob.type || zasob.typ || 'application/octet-stream';
    await r2.wyslij(BUCKET, sciezka, blob.type ? blob : new Blob([blob], { type: typ }), { cache: NA_ROK });
    if (czyOdAi(zasob.sciezka)) odAi.push(zasob.sciezka);
    zasob.sciezka = sciezka;
  }

  const zasobyBezDanych = Object.fromEntries(Object.entries(projekt.zasoby || {})
    .map(([id, { dataUrl, ...reszta }]) => [id, reszta]));
  const { wersja_chmury: znana, strony, ...reszta } = projekt;
  delete reszta.podstawa_chmury; // odciski ostatnio uzgodnionego stanu – sprawa tego urządzenia, nie konta
  delete reszta.wspolpraca_chmury; // czyj to projekt i jaka moja rola – wie to baza, nie treść projektu
  // Odciski tego, co właśnie wysyłamy: po udanym zapisie to jest stan uzgodniony z kontem (js/laczenie.js).
  // Wspólna pamięć zapisów (#158): elementy stron są te same w odciskach i w liście stron do wysłania –
  // każdy zamieniany na tekst raz, nie dwa razy (przy dużym projekcie setki ms przy każdym zapisie).
  // Między zapisami (#446) nieruszone elementy nie są liczone od nowa; co 10. zapis, co minutę i przy wymuszeniu –
  // pełne liczenie, które łapie zmiany zrobione głębiej w tym samym obiekcie.
  const pelny = wymus || czyPelnyZapis(projekt.id);
  const pamiec = pamiecZapisu({ trwala: !pelny });
  const podstawa = podstawaProjektu(projekt, pamiec);
  // Strony leżą na koncie w osobnych wierszach. Wysyłamy tylko te, których treść
  // różni się od ostatnio wysłanej z tego urządzenia; przy wymuszeniu – wszystkie,
  // bo na koncie może być wersja z innego urządzenia. Porównujemy zapis o ustalonej
  // kolejności pól: baza oddaje pola w innej kolejności, niż je dostała.
  const teksty = new Map(strony.map((st) => [st.id, kanon(st, pamiec)]));
  const poprzednie = (!wymus && znana && wyslaneStrony.get(projekt.id)) || new Map();
  const zmienione = [...teksty].filter(([id, tekst]) => poprzednie.get(id) !== tekst).map(([id, tekst]) => ({ id, dane: JSON.parse(tekst) }));
  const wynik = sprawdz(await sb.rpc('zapisz_projekt', {
    p_id: projekt.id,
    p_znana_wersja: znana ?? null,
    p_wymus: wymus,
    p_nazwa: projekt.nazwa,
    p_dane: { ...reszta, zasoby: zasobyBezDanych, strony: strony.map((st) => st.id), strony_osobno: true },
    p_zmieniono: projekt.zmieniono,
    p_strony: zmienione,
  }));
  if (wynik.konflikt) throw new KonfliktZapisu(wynik.zmieniono);
  projekt.wersja_chmury = wynik.wersja;
  projekt.podstawa_chmury = podstawa;
  wyslaneStrony.set(projekt.id, teksty);
  // Skróty stron, które właśnie wysłaliśmy, policzy baza – przy następnym łączeniu te strony przyjdą z konta
  // (pozostałe na koncie się nie zmieniły i ich treść jest tu znana).
  const skroty = skrotyKonta.get(projekt.id);
  if (skroty) { for (const st of zmienione) skroty.delete(st.id); for (const k of [...skroty.keys()]) if (!teksty.has(k)) skroty.delete(k); }
  // Obraz od AI jest już w folderze konta i projekt na koncie na niego wskazuje – wiersz w tabeli niepotrzebny.
  for (const s of new Set(odAi)) {
    if (Object.values(projekt.zasoby || {}).some((z) => z.sciezka === s)) continue; // inny wpis wciąż go używa
    try { await usunZasobZKonta(s); } catch { /* zostanie; usunie go następny zapis albo usunięcie projektu */ }
  }
  return { wyslaneStrony: zmienione.length, wszystkieStrony: strony.length };
}

// Kiedy zapis liczy wszystko od nowa (#446): id projektu → { zapisy od pełnego, czas pełnego }.
const pelneZapisy = new Map();
export const PELNY_CO_ZAPISOW = 10;
export const PELNY_CO_MS = 60000;
function czyPelnyZapis(id) {
  const z = pelneZapisy.get(id);
  const teraz = Date.now();
  if (!z || z.zapisy + 1 >= PELNY_CO_ZAPISOW || teraz - z.czas >= PELNY_CO_MS) { pelneZapisy.set(id, { zapisy: 0, czas: teraz }); return true; }
  z.zapisy += 1;
  return false;
}

// Treść stron ostatnio wysłanych na konto albo z niego wczytanych:
// id projektu → (id strony → JSON). Tylko w pamięci tej karty.
const wyslaneStrony = new Map();
// Skróty treści stron na koncie (kolumna projekty_strony.skrot liczona przez bazę, migracja
// 20261114150000_miejsce_na_koncie.sql) dla stron, których treść jest w wyslaneStrony: id projektu → (id strony → skrót).
const skrotyKonta = new Map();
// Pliki czcionek z konta już pobrane w tej karcie: ścieżka → data URL (plik pod ścieżką się nie zmienia).
const czcionkiZKonta = new Map();

// Usuwa z konta plik obrazu usuniętego z projektu (js/obrazy-projektu.js). Bez sieci plik zostaje –
// nic nie wskazuje na niego w projekcie, więc jest tylko zajętym miejscem.
// Projekty konta, które wskazują na pliki: { sciezka: [id projektu] } (bez sieci albo starej bazy – {}).
export async function odwolaniaPlikow(sciezki) {
  try { const sb = await supabase(); return sprawdz(await sb.rpc('odwolania_pliku', { p_sciezki: sciezki })) || {}; } catch { return {}; }
}

// projekt – id projektu, z którego obraz właśnie usunięto: plik zostaje, jeśli wskazuje na niego inny projekt (kopia).
export async function usunZasobZKonta(sciezka, { projekt = null } = {}) {
  if (!sciezka) return;
  if (projekt && !czyOdAi(sciezka) && ((await odwolaniaPlikow([sciezka]))[sciezka] || []).some((p) => p !== projekt)) return;
  if (czyOdAi(sciezka)) {
    const sb = await supabase();
    sprawdz(await sb.rpc('usun_obraz_ai', { p_id: sciezka.slice(3) }));
    return;
  }
  await r2.usun(BUCKET, [sciezka]);
}

// Obraz wgrany przez AI: czeka w tabeli obrazy_ai (migracja 20261112090000_obrazy_ai.sql), w projekcie ma
// ścieżkę „ai:<id wiersza>”.
export const czyOdAi = (sciezka) => typeof sciezka === 'string' && sciezka.startsWith('ai:');

// Pliki obrazów, które AI usunęło albo zastąpiło: funkcja bazy nie może usunąć pliku z folderu konta, więc
// zostawia listę – aplikacja właściciela usuwa te pliki przy otwarciu projektu i po połączeniu zmian.
export async function sprzatnijPliki(projektId) {
  const sb = await supabase();
  const sciezki = sprawdz(await sb.rpc('pliki_do_usuniecia', { p_projekt: projektId })) || [];
  if (!sciezki.length) return 0;
  // plik, na który wskazuje inny projekt (kopia z łącznika AI), zostaje
  const uzywane = await odwolaniaPlikow(sciezki.filter((x) => !czyOdAi(x)));
  const doUsuniecia = sciezki.filter((x) => !(uzywane[x] || []).some((p) => p !== projektId));
  if (doUsuniecia.length) await r2.usun(BUCKET, doUsuniecia);
  sprawdz(await sb.rpc('pliki_usuniete', { p_projekt: projektId, p_sciezki: sciezki }));
  return sciezki.length;
}

export async function wczytajZChmury(id) {
  const sb = await supabase();
  const wiersz = sprawdz(await sb.from('projekty').select('dane, wersja').eq('id', id).single());
  const projekt = wiersz.dane;
  projekt.wersja_chmury = wiersz.wersja;
  // Nowszy zapis: strony w osobnych wierszach, w projekcie ich kolejność.
  // Starszy zapis miał strony w środku – wtedy nie ma czego doczytywać.
  if (projekt.strony_osobno) {
    const strony = await stronyZKonta(sb, id);
    projekt.strony = projekt.strony.map((idStrony) => strony.get(idStrony)).filter(Boolean);
    delete projekt.strony_osobno;
    wyslaneStrony.set(id, new Map(projekt.strony.map((st) => [st.id, kanon(st)])));
  } else { wyslaneStrony.delete(id); skrotyKonta.delete(id); }
  // Czcionki własne są potrzebne od razu i są małe – wracają w projekcie. Obrazy pobiera dopiero
  // otwarcie projektu, prosto do magazynu plików przeglądarki (js/zasoby.js: podlaczZasoby),
  // i tylko te, których na tym urządzeniu jeszcze nie ma.
  const czcionki = new Set((projekt.czcionki || []).map((c) => c.id));
  for (const [idZasobu, zasob] of Object.entries(projekt.zasoby || {})) {
    if (!zasob.sciezka || !czcionki.has(idZasobu)) continue;
    if (!czcionkiZKonta.has(zasob.sciezka)) czcionkiZKonta.set(zasob.sciezka, await blobNaDataUrl(await pobierzZasob(zasob.sciezka)));
    zasob.dataUrl = czcionkiZKonta.get(zasob.sciezka);
  }
  return projekt;
}

// Wiersze stron projektu porcjami po 1000 (limit odpowiedzi bazy).
async function wszystkieWiersze(zapytanie) {
  const wynik = [];
  for (let od = 0; ; od += 1000) {
    const porcja = sprawdz(await zapytanie().order('strona_id').range(od, od + 999));
    wynik.push(...porcja);
    if (porcja.length < 1000) return wynik;
  }
}

// Strony projektu z konta: id strony → dane. Gdy ta karta zna już treść stron (wczytała je albo wysłała),
// pobiera najpierw same skróty (kilkadziesiąt bajtów na stronę) i ściąga tylko strony o innym skrócie –
// przy zmianie z innego urządzenia albo od AI nie cały projekt, tylko to, co się zmieniło.
async function stronyZKonta(sb, id) {
  const znane = skrotyKonta.get(id);
  const teksty = wyslaneStrony.get(id);
  const strony = new Map();
  const skroty = new Map();
  if (znane?.size && teksty) {
    let lista = null;
    try { lista = await wszystkieWiersze(() => sb.from('projekty_strony').select('strona_id, skrot').eq('projekt_id', id)); } catch { /* baza bez kolumny skrot */ }
    if (lista && lista.every((w) => w.skrot)) {
      const brak = [];
      for (const w of lista) {
        skroty.set(w.strona_id, w.skrot);
        if (znane.get(w.strona_id) === w.skrot && teksty.has(w.strona_id)) strony.set(w.strona_id, JSON.parse(teksty.get(w.strona_id)));
        else brak.push(w.strona_id);
      }
      for (let i = 0; i < brak.length; i += 100) {
        for (const w of sprawdz(await sb.from('projekty_strony').select('strona_id, skrot, dane').eq('projekt_id', id).in('strona_id', brak.slice(i, i + 100)))) {
          strony.set(w.strona_id, w.dane);
          skroty.set(w.strona_id, w.skrot);
        }
      }
      skrotyKonta.set(id, skroty);
      return strony;
    }
  }
  // Pierwsze wczytanie w tej karcie (albo baza bez kolumny skrot): wszystkie strony.
  let wiersze;
  try { wiersze = await wszystkieWiersze(() => sb.from('projekty_strony').select('strona_id, skrot, dane').eq('projekt_id', id)); } catch {
    wiersze = await wszystkieWiersze(() => sb.from('projekty_strony').select('strona_id, dane').eq('projekt_id', id));
  }
  for (const w of wiersze) { strony.set(w.strona_id, w.dane); if (w.skrot) skroty.set(w.strona_id, w.skrot); }
  if (skroty.size) skrotyKonta.set(id, skroty); else skrotyKonta.delete(id);
  return strony;
}

function zBase64Bajty(b64) {
  const tekst = atob(String(b64 || '').replace(/\s+/g, ''));
  const bajty = new Uint8Array(tekst.length);
  for (let i = 0; i < tekst.length; i += 1) bajty[i] = tekst.charCodeAt(i);
  return bajty;
}

// Plik zasobu z konta (obraz albo czcionka) jako Blob.
export async function pobierzZasob(sciezka) {
  const sb = await supabase();
  if (czyOdAi(sciezka)) {
    const id = sciezka.slice(3);
    const w = sprawdz(await sb.rpc('pobierz_obraz_ai', { p_id: id }));
    if (!w.czesci) return new Blob([zBase64Bajty(w.dane)], { type: w.typ });
    // Większy plik czeka w kawałkach po 512 KB (migracja 20261112150000_obrazy_ai_kawalki.sql): pobieramy je
    // po trzy naraz i sklejamy tutaj; rozmiar i skrót muszą się zgadzać z opisem obrazu.
    const kawalki = new Array(w.czesci);
    const kolejka = Array.from({ length: w.czesci }, (_, i) => i);
    const robotnik = async () => {
      for (let nr = kolejka.shift(); nr !== undefined; nr = kolejka.shift()) {
        kawalki[nr] = zBase64Bajty(sprawdz(await sb.rpc('pobierz_czesc_obrazu_ai', { p_id: id, p_nr: nr })));
      }
    };
    await Promise.all(Array.from({ length: Math.min(3, w.czesci) }, robotnik));
    const blob = new Blob(kawalki, { type: w.typ });
    if (w.rozmiar && blob.size !== w.rozmiar) throw new Error(t('chmura.obrazNiepelny', { nazwa: w.nazwa, ile: blob.size, razem: w.rozmiar }));
    if (w.skrot) {
      const { skrotSha256 } = await import('./obrazy-wspolne.js');
      if (await skrotSha256(await blob.arrayBuffer()) !== w.skrot) throw new Error(t('chmura.obrazUszkodzony', { nazwa: w.nazwa }));
    }
    return blob;
  }
  return r2.pobierz(BUCKET, sciezka);
}

export async function usunZChmury(id) {
  const sb = await supabase();
  const uzytkownik = await biezacyUzytkownik();
  sprawdz(await sb.from('projekty').delete().eq('id', id));
  if (uzytkownik) {
    // Pliki folderu projektu – bez tych, na które wskazuje inny projekt (kopia z łącznika AI, zanim dostała własne).
    const pliki = (await r2.lista(BUCKET, `${uzytkownik.id}/${id}/`)).map((p) => p.klucz);
    const uzywane = pliki.length ? await odwolaniaPlikow(pliki) : {};
    const doUsuniecia = pliki.filter((k) => !uzywane[k]?.length);
    if (doUsuniecia.length) await r2.usun(BUCKET, doUsuniecia);
    await usunPodglady(`${uzytkownik.id}/${id}`);
  }
}

// ---------- „Moje czcionki” na koncie ----------
//
// Pliki czcionek użytkownika i ich spis leżą w jego prywatnym folderze w buckecie
// zasobów (<konto>/_czcionki/), więc obowiązują je te same zasady dostępu co obrazy projektów.
const FOLDER_CZCIONEK = '_czcionki';
const SPIS_CZCIONEK = 'spis.json';

export async function kontoCzcionek() {
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.niezalogowany'));
  const folder = `${uzytkownik.id}/${FOLDER_CZCIONEK}`;
  // [{ name }] – pliki bezpośrednio w folderze czcionek.
  const pliki = async () => (await r2.lista(BUCKET, `${folder}/`))
    .map((p) => ({ name: p.klucz.slice(folder.length + 1) })).filter((p) => p.name && !p.name.includes('/'));
  return {
    pliki,
    // Najpierw lista plików: brak spisu to pusty zbiór, a brak połączenia to błąd (nie „pusto”).
    spis: async () => {
      if (!(await pliki()).some((p) => p.name === SPIS_CZCIONEK)) return { czcionki: [], usuniete: [] };
      return JSON.parse(await (await r2.pobierz(BUCKET, `${folder}/${SPIS_CZCIONEK}`)).text());
    },
    zapiszSpis: (spis) => r2.wyslij(BUCKET, `${folder}/${SPIS_CZCIONEK}`, new Blob([JSON.stringify(spis)], { type: 'application/json' }), { cache: 'no-cache' }),
    wyslij: (plik, blob) => r2.wyslij(BUCKET, `${folder}/${plik}`, blob, { cache: 'private, max-age=3600' }),
    pobierz: (plik) => r2.pobierz(BUCKET, `${folder}/${plik}`),
    usun: async (lista) => (lista.length ? r2.usun(BUCKET, lista.map((n) => `${folder}/${n}`)) : null),
  };
}

// „Moje elementy” (#131C): spis i pliki elementów zapisanych w Bibliotece, w folderze <konto>/_elementy/
// (pliki na „_” nie są sprzątane jako osierocone – jak „Moje czcionki”).
export async function kontoElementow() {
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.mojeElementyZaloguj'));
  const folder = `${uzytkownik.id}/_elementy`;
  const json = (dane) => new Blob([JSON.stringify(dane)], { type: 'application/json' });
  return {
    spis: async () => {
      const pliki = await r2.lista(BUCKET, `${folder}/`);
      if (!pliki.some((p) => p.klucz.endsWith('/spis.json'))) return { elementy: [] };
      return JSON.parse(await (await r2.pobierz(BUCKET, `${folder}/spis.json`)).text());
    },
    zapiszSpis: (spis) => r2.wyslij(BUCKET, `${folder}/spis.json`, json(spis), { cache: 'no-cache' }),
    wyslij: (id, dane) => r2.wyslij(BUCKET, `${folder}/${id}.json`, json(dane), { cache: 'private, max-age=3600' }),
    pobierz: async (id) => JSON.parse(await (await r2.pobierz(BUCKET, `${folder}/${id}.json`)).text()),
    usun: (id) => r2.usun(BUCKET, [`${folder}/${id}.json`]),
  };
}

// Zestaw marki (#131D): <konto>/_marka/marka.json (kolory, czcionki, opis logo) i pliki logo obok.
// Folder na „_” nie jest sprzątany jako osierocony – jak „Moje elementy”.
export async function kontoMarki() {
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.zestawMarkiZaloguj'));
  const folder = `${uzytkownik.id}/_marka`;
  return {
    wczytaj: async () => {
      const pliki = await r2.lista(BUCKET, `${folder}/`);
      if (!pliki.some((p) => p.klucz.endsWith('/marka.json'))) return null;
      return JSON.parse(await (await r2.pobierz(BUCKET, `${folder}/marka.json`)).text());
    },
    zapisz: (marka) => r2.wyslij(BUCKET, `${folder}/marka.json`, new Blob([JSON.stringify(marka)], { type: 'application/json' }), { cache: 'no-cache' }),
    wyslijLogo: (plik, blob) => r2.wyslij(BUCKET, `${folder}/${plik}`, blob, { cache: 'private, max-age=31536000' }),
    pobierzLogo: (plik) => r2.pobierz(BUCKET, `${folder}/${plik}`),
    usunLogo: (plik) => r2.usun(BUCKET, [`${folder}/${plik}`]),
  };
}

export function blobNaDataUrl(blob) {
  return new Promise((ok, blad) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = () => blad(r.error);
    r.readAsDataURL(blob);
  });
}

// ---------- Podgląd udostępniany linkiem ----------
//
// Udostępnienie to migawka: obrazy stron i manifest w publicznym buckecie pod
// ścieżką <konto>/<projekt>/<losowy kod>/. Kto zna link, widzi obrazy; do
// projektu i jego danych nie ma dostępu. Wyłączenie linku usuwa pliki.

export const adresPodgladu = (sciezka) => sciezkaPliku(BUCKET_PODGLADOW, sciezka);

// Pliki folderu linku (ścieżki pełne) – z podfolderami.
const plikiFolderu = async (folder) => (await r2.lista(BUCKET_PODGLADOW, `${folder}/`)).map((p) => p.klucz);
const usunPliki = (sciezki) => (sciezki.length ? r2.usun(BUCKET_PODGLADOW, sciezki) : null);

// Czy link działa pod numerem TEGO projektu – tak, jak sprawdza go oglądający (#201): publiczny opis podglądu
// albo stan linku z ochroną. true / false; null, gdy nie da się rozstrzygnąć (np. brak sieci).
export async function linkDzialaDlaProjektu(konto, projektId, kod) {
  try { await wczytajPodgladPubliczny(konto, projektId, kod); return true; } catch { /* może z ochroną */ }
  try { await sprawdzLinkChroniony(konto, projektId, kod); return true; } catch (e) {
    if (e?.stanLinku === 'haslo' || e?.stanLinku === 'wygasl') return true;
    if (e?.stanLinku === 'brak') return false;
    return null;
  }
}

// Usuwa wszystkie udostępnienia projektu (folder <konto>/<projekt>).
async function usunPodglady(folderProjektu) {
  try {
    await usunPliki(await plikiFolderu(folderProjektu));
  } catch { /* brak plików albo sieci – nie blokuje usuwania projektu; zostaną dla sprzątania */ }
}

// Obrazy stron linku: WebP (o ok. 30–40% lżejszy od JPEG przy tej samej jakości), a w przeglądarce, która
// nie umie zapisać WebP – JPEG. Rozszerzenie pliku jest w opisie linku (manifest.rozszerzenie; dawne linki: jpg).
// Adres obrazu strony zmienia się tylko wtedy, gdy zmienia się obraz (skrót z opisu linku) – niezmienione strony
// po aktualizacji linku przeglądarka bierze ze swojej pamięci zamiast pobierać jeszcze raz.
const wersjaObrazu = (manifest, id) => (manifest.skroty?.[id] || '').slice(0, 16) || manifest.v;
// Plik obrazu strony (#438, A2): nazwa z opisu linku (według treści strony), w dawnych linkach – id strony.
const adresyObrazow = (folder, manifest) => (id) => `${adresPodgladu(`${folder}/${manifest.pliki?.[id] || id}.${manifest.rozszerzenie || 'jpg'}`)}?v=${wersjaObrazu(manifest, id)}`;

// Magazyn podglądów w R2 przez worker (sesja właściciela) – dla wspólnej publikacji (js/publikacja-magazyn.js).
const magazynR2 = {
  czytajOpis: async (folder) => {
    const odp = await fetch(`${adresPodgladu(`${folder}/manifest.json`)}?t=${Date.now()}`, { cache: 'no-store' });
    return odp.ok ? odp.json() : null;
  },
  wyslij: (klucz, blob, opcje) => r2.wyslij(BUCKET_PODGLADOW, klucz, blob, opcje),
  lista: plikiFolderu,
  usun: usunPliki,
};
const publikujDoFolderu = (...a) => publikujDoMagazynu(magazynR2, ...a);

// uklad: sekcje → wiersze → strony (podglad.js); obraz(strona) → Blob WebP albo JPEG (rozszerzenie: 'webp' | 'jpg').
// Zwraca { konto, zaktualizowano, wyslane, wszystkie }.
// odciski: { idStrony: skrót treści } – strona o tym samym skrócie co poprzednio nie jest nawet rysowana.
export async function opublikujPodglad(projektId, kod, uklad, strony, obraz, postep = () => {}, odciski = null, { rozszerzenie = 'jpg', naLink = null, przedStrona = null, ogladane = [] } = {}) {
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.niezalogowany'));
  const w = await publikujDoFolderu(`${uzytkownik.id}/${projektId}/${kod}`, uklad, strony, obraz, postep, odciski, { rozszerzenie, przedStrona, ogladane, naLink: naLink && (() => naLink({ konto: uzytkownik.id })) });
  return { konto: uzytkownik.id, ...w };
}


// Wybór motywu zapisany na koncie – ten sam na każdym urządzeniu.
export async function zapiszMotyw(motyw) {
  const sb = await supabase();
  return sprawdz(await sb.auth.updateUser({ data: { motyw } })).user;
}

// Słownik użytkownika do sprawdzania pisowni (#131C) – słowa dodane „Do słownika”, na każdym urządzeniu.
export async function zapiszSlownik(slowa) {
  const sb = await supabase();
  return sprawdz(await sb.auth.updateUser({ data: { slownik: slowa } })).user;
}

// Krótkie linki podglądu (#195, migracja krotkie_linki): makietka.app/<kod z 6 znaków>.
export async function krotkiLink(projektId, kodLinku) {
  const sb = await supabase();
  const { data, error } = await sb.rpc('krotki_link_utworz', { p_projekt: projektId, p_kod_linku: kodLinku });
  if (error) throw error;
  return data;
}
// Linki podglądu projektu zapisane w bazie (#428): [{ kod, krotki, konto, chroniony, haslo, wazny_do }].
export async function linkiProjektuWBazie(projektId) {
  const sb = await supabase();
  const { data, error } = await sb.rpc('linki_projektu', { p_projekt: projektId });
  if (error) throw error;
  return Array.isArray(data) ? data : [];
}
export async function rozwinKrotkiLink(kod) {
  const sb = await supabase();
  const { data, error } = await sb.rpc('krotki_link', { p_kod: kod });
  if (error) throw error;
  return data; // { konto, projekt, kod } albo null
}
// kodLinku – tylko krótki kod tego linku (#426: projekt może mieć kilka linków); bez – wszystkie linki projektu.
export async function usunKrotkiLink(projektId, kodLinku = null) {
  const sb = await supabase();
  const { error } = kodLinku
    ? await sb.rpc('krotki_link_usun_kod', { p_projekt: projektId, p_kod_linku: kodLinku })
    : await sb.rpc('krotki_link_usun', { p_projekt: projektId });
  if (error) throw error;
}

export async function wylaczPodglad(projektId, kod) {
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.niezalogowany'));
  await usunPliki(await plikiFolderu(`${uzytkownik.id}/${projektId}/${kod}`));
}

// Odczyt bez logowania (zwykłe pobranie pliku z publicznego adresu).
export async function wczytajPodgladPubliczny(konto, projektId, kod) {
  if (!chmuraSkonfigurowana()) throw new Error(t('chmura.podgladNiedostepny'));
  const folder = `${konto}/${projektId}/${kod}`;
  const odp = await fetch(`${adresPodgladu(`${folder}/manifest.json`)}?t=${Date.now()}`, { cache: 'no-store' });
  if (!odp.ok) throw new Error(t('chmura.linkNieDziala'));
  const manifest = await odp.json();
  if (manifest.format !== 'seriodruk-podglad') throw new Error(t('chmura.toNiePodglad'));
  return { manifest, adresObrazu: adresyObrazow(folder, manifest) };
}

// ---------- Link chroniony: hasło albo data ważności ----------
//
// Obrazy stron linku z hasłem albo z datą ważności leżą w R2 (#97) w folderze <konto>/<projekt>/<kod>.<sekret>.
// Sekret zna właściciel i ten, kto podał dobre hasło: funkcja bazy podglad_chroniony sprawdza datę ważności
// i hasło i dopiero wtedy zwraca nazwę folderu. Przekaźnik wydaje pliki z takiego folderu tylko wtedy, gdy link
// żyje (sekret aktualny, data ważności nie minęła). Zmiana hasła daje nowy sekret – stare adresy przestają działać.
// Hasło jest w bazie tylko jako skrót bcrypt.

// Błąd z czytelnym stanem linku (pole stanLinku): 'brak', 'wygasl', 'haslo', 'zle_haslo', 'blokada'.
function bladLinku(stan, doKiedy = null) {
  const teksty = {
    brak: t('chmura.linkNieDziala'),
    wygasl: t('chmura.linkPoTerminie'),
    haslo: t('chmura.chronionyHaslem'),
    zle_haslo: t('chmura.zleHaslo'),
    blokada: doKiedy ? t('chmura.blokadaDo', { godzina: new Date(doKiedy).toLocaleTimeString(jezykDat(), { hour: '2-digit', minute: '2-digit' }) }) : t('chmura.blokadaKwadrans'),
  };
  const e = new Error(teksty[stan] || teksty.brak);
  e.stanLinku = teksty[stan] ? stan : 'brak';
  return e;
}

async function wywolajPodgladChroniony(sb, konto, projektId, kod, haslo) {
  const w = sprawdz(await sb.rpc('podglad_chroniony', { p_konto: konto, p_projekt: projektId, p_kod: kod, p_haslo: haslo || null }));
  if (w?.stan !== 'ok') throw bladLinku(w?.stan, w?.do);
  return w;
}

// Pliki wszystkich folderów linku z ochroną (<kod>.<sekret>) w projekcie – przy zmianie hasła i unieważnieniu.
async function usunFolderyChronione(konto, projektId, kod, tylko = null) {
  const lista = await r2.lista(BUCKET_PODGLADOW, `${konto}/${projektId}/${tylko || `${kod}.`}`);
  await usunPliki(lista.map((p) => p.klucz).filter((k) => !tylko || k.startsWith(`${konto}/${projektId}/${tylko}/`)));
}

// Właściciel: hasło (zmienHaslo: false – bez zmian; puste hasło – bez hasła) i data ważności (ISO albo null).
// Zwraca { haslo: bool, wazny_do, nowyFolder: bool } – nowyFolder: zmienił się sekret (strony trzeba wysłać od nowa;
// stary folder jest już usunięty).
export async function ustawOchroneLinku(projektId, kod, { zmienHaslo = false, haslo = '', waznyDo = null } = {}) {
  const sb = await supabase();
  const w = sprawdz(await sb.rpc('ustaw_ochrone_udostepnienia', {
    p_projekt: projektId, p_kod: kod, p_zmien_haslo: Boolean(zmienHaslo), p_haslo: haslo || null, p_wazny_do: waznyDo || null,
  }));
  if (w?.stary_folder) {
    const uzytkownik = await biezacyUzytkownik();
    try { await usunFolderyChronione(uzytkownik.id, projektId, kod, w.stary_folder); } catch { /* zostanie dla sprzątania */ }
  }
  return { haslo: Boolean(w?.haslo), wazny_do: w?.wazny_do || null, nowyFolder: Boolean(w?.stary_folder) };
}

// Właściciel: koniec ochrony albo unieważnienie chronionego linku (pliki w R2 i ustawienia znikają).
export async function usunPodgladChroniony(projektId, kod) {
  const sb = await supabase();
  const uzytkownik = await biezacyUzytkownik();
  if (uzytkownik) await usunFolderyChronione(uzytkownik.id, projektId, kod);
  sprawdz(await sb.rpc('usun_udostepnienie_chronione', { p_projekt: projektId, p_kod: kod }));
}

// Właściciel: ta sama publikacja co opublikujPodglad, ale do folderu linku z ochroną.
// pelna: true – wysyła wszystkie strony (np. przy przejściu z linku publicznego albo po zmianie hasła).
export async function opublikujPodgladChroniony(projektId, kod, uklad, strony, obraz, postep = () => {}, odciski = null, { pelna = false, rozszerzenie = 'jpg', naLink = null, przedStrona = null, ogladane = [] } = {}) {
  const sb = await supabase();
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.niezalogowany'));
  const w = await wywolajPodgladChroniony(sb, uzytkownik.id, projektId, kod, null);
  const folder = `${uzytkownik.id}/${projektId}/${w.folder}`;
  const wynik = await publikujDoFolderu(folder, uklad, strony, obraz, postep, odciski, { rozszerzenie, przedStrona, ogladane, pelna: pelna || w.nowy, chroniony: true, naLink: naLink && (() => naLink({ konto: uzytkownik.id })) });
  return { konto: uzytkownik.id, ...wynik };
}

// ---------- Rysowanie linku na serwerze (#335, cloudflare/rysowanie.js) ----------

// Folder linku właściciela: zwykły <konto>/<projekt>/<kod> albo z ochroną <konto>/<projekt>/<kod>.<sekret>.
// nowy: sekret dopiero powstał (strony trzeba narysować od nowa).
export async function folderLinku(projektId, kod, chroniony) {
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.niezalogowany'));
  if (!chroniony) return { konto: uzytkownik.id, folder: `${uzytkownik.id}/${projektId}/${kod}`, nowy: false };
  const w = await wywolajPodgladChroniony(await supabase(), uzytkownik.id, projektId, kod, null);
  return { konto: uzytkownik.id, folder: `${uzytkownik.id}/${projektId}/${w.folder}`, nowy: Boolean(w.nowy) };
}

// Opis (manifest) linku w folderze – null, gdy go jeszcze nie ma.
export const opisLinku = (folder) => magazynR2.czytajOpis(folder);

// Zlecenie rysowania linku na serwerze. Błąd z polem status (503 – rysowanie na serwerze wyłączone).
export async function zlecRysowanieLinku(projekt, folder, pelna = false) {
  const odp = await fetch(`${SUPABASE_URL}/rysuj/link`, {
    method: 'POST',
    headers: { authorization: `Bearer ${await tokenSesji()}`, 'content-type': 'application/json' },
    body: JSON.stringify({ projekt, folder, pelna }),
  });
  const dane = await odp.json().catch(() => ({}));
  if (!odp.ok) { const e = new Error(dane.blad || t('chmura.rysowanieNiedostepne', { status: odp.status })); e.status = odp.status; throw e; }
  return dane;
}

// PDF z okna „Eksportuj do PDF” na serwerze (#338): projekt i opcje eksportu; plik wraca na konto zlecającego.
export async function zlecPdfNaSerwerze(projekt, opcje) {
  const odp = await fetch(`${SUPABASE_URL}/rysuj/pdf`, {
    method: 'POST',
    headers: { authorization: `Bearer ${await tokenSesji()}`, 'content-type': 'application/json' },
    body: JSON.stringify({ projekt, opcje }),
  });
  const dane = await odp.json().catch(() => ({}));
  if (!odp.ok) { const e = new Error(dane.blad || t('chmura.eksportNiedostepny', { status: odp.status })); e.status = odp.status; throw e; }
  return dane;
}
// Plik zrobiony na serwerze: pobranie z konta i usunięcie (plik tylko dla tego eksportu).
export async function odbierzPlikSerwera(plik) {
  const blob = await r2.pobierz(BUCKET, plik);
  r2.usun(BUCKET, [plik]).catch(() => {});
  return blob;
}

// Zużycie przeglądarki serwera (#340, panel administratora): { dni: [{ dzien, ms, stron, zlecen, rodzaje }], miesiac, planGodzin }.
export async function zuzycieSerwera() {
  const odp = await fetch(`${SUPABASE_URL}/rysuj/zuzycie`, { headers: { authorization: `Bearer ${await tokenSesji()}` }, cache: 'no-store', signal: globalThis.AbortSignal.timeout(8000) });
  const dane = await odp.json().catch(() => ({}));
  if (!odp.ok) throw new Error(dane.blad || t('chmura.zuzycieNiedostepne', { status: odp.status }));
  return dane;
}

// Stan rysowania: { stan: 'w_kolejce' | 'rysuje' | 'gotowe' | 'blad' | 'limit' | 'brak', gotowe, wszystkie, wyslane, koniec, blad }.
// rodzaj: 'link' albo 'pdf' (#338).
export async function stanRysowaniaLinku(projektId, rodzaj = 'link') {
  const odp = await fetch(`${SUPABASE_URL}/rysuj/stan?projekt=${encodeURIComponent(projektId)}&rodzaj=${rodzaj}`, { headers: { authorization: `Bearer ${await tokenSesji()}` }, cache: 'no-store' });
  if (!odp.ok) { const e = new Error(t('chmura.stanRysowaniaNiedostepny', { status: odp.status })); e.status = odp.status; throw e; }
  return odp.json();
}

// Oglądający: stan chronionego linku bez hasła. Rzuca błąd z polem stanLinku ('brak', 'wygasl',
// 'haslo', 'blokada'); dla linku z samą datą ważności zwraca { stan: 'ok', folder }.
export async function sprawdzLinkChroniony(konto, projektId, kod) {
  if (!chmuraSkonfigurowana()) throw new Error(t('chmura.podgladNiedostepny'));
  const sb = await supabase();
  return wywolajPodgladChroniony(sb, konto, projektId, kod, null);
}

// Oglądający: opis podglądu i adresy obrazów stron chronionego linku (pliki z R2, folder z sekretem).
export async function wczytajPodgladChroniony(konto, projektId, kod, haslo = '') {
  const sb = await supabase();
  const w = await wywolajPodgladChroniony(sb, konto, projektId, kod, haslo);
  const folder = `${konto}/${projektId}/${w.folder}`;
  const odp = await fetch(`${adresPodgladu(`${folder}/manifest.json`)}?t=${Date.now()}`, { cache: 'no-store' });
  if (!odp.ok) throw bladLinku('brak');
  const manifest = await odp.json();
  if (manifest.format !== 'seriodruk-podglad') throw new Error(t('chmura.toNiePodglad'));
  return { manifest, adresObrazu: adresyObrazow(folder, manifest) };
}

// Właściciel: opis i adresy obrazów własnego linku – zwykłego albo z ochroną (folder z sekretem bez hasła,
// jak przy publikacji). Ujęcia makiety dla urządzeń bez 3D (#307, #311).
export async function wczytajPodgladWlasciciela(projektId, kod, chroniony = false) {
  const uzytkownik = await biezacyUzytkownik();
  if (!uzytkownik) throw new Error(t('chmura.niezalogowany'));
  let folder = `${uzytkownik.id}/${projektId}/${kod}`;
  if (chroniony) {
    const sb = await supabase();
    const w = await wywolajPodgladChroniony(sb, uzytkownik.id, projektId, kod, null);
    folder = `${uzytkownik.id}/${projektId}/${w.folder}`;
  }
  const odp = await fetch(`${adresPodgladu(`${folder}/manifest.json`)}?t=${Date.now()}`, { cache: 'no-store' });
  if (!odp.ok) throw bladLinku('brak');
  const manifest = await odp.json();
  return { manifest, adresObrazu: adresyObrazow(folder, manifest) };
}

// ---------- Sztuczna inteligencja (klucze konta, decyzja #94) ----------
//
// Klucz tworzy i odbiera właściciel konta; w bazie zostaje tylko jego skrót. Asystent AI używa
// klucza w funkcjach ai_projekt i ai_zapisz (supabase/migrations/20261111200000_dostep_ai.sql).

// Klucz konta (decyzja #94, migracja 20261114200000_klucze_ai_konta.sql): zakres 'wybrane' (projekty – własne
// albo udostępnione mi) albo 'pelny' (wszystkie projekty, także tworzenie i usuwanie). dni: liczba albo null
// (bez terminu). Zwraca { id, klucz, wazny_do } – klucz jest w odpowiedzi jedyny raz.
export async function utworzKluczAi({ opis = '', rola = 'edycja', dni = 30, zakres = 'wybrane', projekty = [] } = {}) {
  const sb = await supabase();
  return sprawdz(await sb.rpc('utworz_dostep_ai', { p_opis: opis, p_rola: rola, p_dni: dni, p_zakres: zakres, p_projekty: projekty }));
}

// Skrót: klucz do jednego projektu.
export const utworzDostepAi = (projektId, { opis = '', rola = 'edycja', dni = 7 } = {}) => utworzKluczAi({ opis, rola, dni, zakres: 'wybrane', projekty: [projektId] });

// Klucze konta: [{ id, opis, rola, zakres, projekty: [{ id, nazwa }], wazny_do (null – bez terminu), ostatnie_uzycie, aktywny }].
export async function dostepyAi() {
  const sb = await supabase();
  return sprawdz(await sb.rpc('dostepy_ai')) || [];
}

export async function zmienDostepAi(id, { zakres, projekty = [] }) {
  const sb = await supabase();
  sprawdz(await sb.rpc('zmien_dostep_ai', { p_id: id, p_zakres: zakres, p_projekty: projekty }));
}

// #248: sekcja klucza (lacznik / zwykly / czat) i nowy czas ważności od teraz (dni null – bez terminu).
export async function oznaczDostepAi(id, sposob) {
  const sb = await supabase();
  sprawdz(await sb.rpc('oznacz_dostep_ai', { p_id: id, p_sposob: sposob }));
}
// #252: co jeszcze wolno kluczowi (podzbiór strony, wzorce, tabele, obrazy, eksport); null – wszystko.
export async function ustawUprawnieniaAi(id, uprawnienia) {
  const sb = await supabase();
  sprawdz(await sb.rpc('ustaw_uprawnienia_ai', { p_id: id, p_uprawnienia: uprawnienia }));
}
export async function zmienWaznoscAi(id, dni) {
  const sb = await supabase();
  return sprawdz(await sb.rpc('zmien_waznosc_ai', { p_id: id, p_dni: dni }));
}

export async function odwolajDostepAi(id) {
  const sb = await supabase();
  sprawdz(await sb.rpc('odwolaj_dostep_ai', { p_id: id }));
}

// Sejf kluczy AI (#241): sam szyfrogram kluczy dostawców (szyfruje i odszyfrowuje przeglądarka – js/sejf-kluczy.js).
export async function sejfAiPobierz() {
  const sb = await supabase();
  return sprawdz(await sb.rpc('sejf_ai_pobierz')) || null;
}
export async function sejfAiZapisz({ sol, kontrolny, klucze }) {
  const sb = await supabase();
  sprawdz(await sb.rpc('sejf_ai_zapisz', { p_sol: sol, p_kontrolny: kontrolny, p_klucze: klucze }));
}
export async function sejfAiUsun() {
  const sb = await supabase();
  sprawdz(await sb.rpc('sejf_ai_usun'));
}

// Łącznik z logowaniem (#244): strona zgody – kto prosi, zgoda (klucz z zakresem + kod dla aplikacji AI), odmowa.
export async function oauthZadanie(id) {
  const sb = await supabase();
  return sprawdz(await sb.rpc('oauth_zadanie', { p_id: id }));
}
export async function oauthZatwierdz(id, { rola, dni, zakres, projekty }) {
  const sb = await supabase();
  return sprawdz(await sb.rpc('oauth_zatwierdz', { p_id: id, p_rola: rola, p_dni: dni, p_zakres: zakres, p_projekty: projekty }));
}
export async function oauthOdmow(id) {
  const sb = await supabase();
  return sprawdz(await sb.rpc('oauth_odmow', { p_id: id }));
}
