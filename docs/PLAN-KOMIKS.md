# Plan – AI w Makietce i tryb „Komiks”

Źródła: uwagi z 21–22.11.2026 i dokument „Makietka: komiksy z AI — projekt funkcji” (22.11.2026).

## Podział (najważniejsze)

**AI w każdym projekcie – niezależnie od komiksu.** Gdy jest klucz API, w każdym projekcie (książka, kalendarz,
planer…) działają: czat AI, generowanie obrazu (także „do ramki”), poprawki tekstu (skróć, wydłuż, zmień ton,
przetłumacz), wypełnianie kolumny tabeli. To osobna część aplikacji – komiks z niej korzysta, ale jej nie wymaga.

**Tryb „Komiks” – rzeczy typowe dla komiksu.** Typ projektu/sekcji „Komiks” z własnym paskiem narzędzi (jak składanka):
postacie i miejsca (karty z obrazem wzorcowym), gotowe prompty do obrazów składane same ze sceny, stylu i postaci,
scenariusz (tabela scen i dialogów) z wklejaniem tekstów w dymki i wyborem rodzaju dymka, kadry.

**Tryb komiksu jest ręczny i pod AI jednocześnie**: postacie, miejsca, scenariusz i dymki tworzy się ręcznie, ale ich
pola są od początku takie, z jakich AI składa prompty i jakie czyta albo wypełnia (karta postaci = opis do promptu
+ obraz wzorcowy, scenariusz = sceny z opisem kadrów i dialogami). Te same karty i ta sama tabela – ręcznie albo z AI.

**Wszystko ma być oczywiste i proste**: mało pól, rozsądne domyślne, każdy krok opisany w instrukcji (pl, en, uk)
z przykładem. Każdy punkt: test, instrukcja, DECYZJE, ZGŁOSZENIA, commit i push.

Zasady z dokumentu: użytkownik nie pisze promptów; postacie i miejsca zapisane raz działają w każdej scenie; każdy
wydatek widoczny i potwierdzany; tekst dymków zawsze w Makietce, nigdy w obrazie; cały komiks da się zrobić bez AI.

## Część A – komiks bez AI (najpierw)

| # | Co | Stan |
|---|---|---|
| A1 | **Dymek**: mowa, myśl, krzyk, szept, narracja; ogonek przeciągany uchwytem; rośnie z tekstem; skrót w łączniku | ✅ #360 |
| A2 | **Obrys tekstu** do efektów dźwiękowych („BUM!”) | ✅ był (#123) |
| A3 | **Czcionki komiksowe** (OFL): Bangers (okrzyki), Comic Neue (dialogi), Pangolin (dialogi z polskimi i ukraińskimi literami); cyrylica we wszystkich czcionkach, które ją mają. Permanent Marker odpada – nie ma polskich liter | #363 |
| A4 | Style tekstu **„Dialog”** (wersaliki – lettering) i **„Efekt dźwiękowy”** (Bangers z obrysem); dymki domyślnie w stylu „Dialog” | ✅ #367 (też przycisk [Efekt]; po ukraińsku Pangolin) |
| A5 | **Tryb „Komiks”**: szablon projektu i typ sekcji z paskiem narzędzi (Dymek, Kadry, Podziel kadr, Scenariusz, Postacie) | ✅ #364 (bez „Postacie” – A9) |
| A6 | **Kadry**: gotowe układy 1–9 kadrów z rynną, podział kadru przeciągnięciem (także ukośny), kadr na spad, obraz w kadrze (przeciągnięcie pliku na ramkę), postać wychodząca poza kadr | ✅ #362, #364 (układy, podział dwoma kliknięciami, spad; obraz w kadrze jak w każdym kształcie) |
| A7 | **Scenariusz**: tabela (strona, kadr, postać, tekst, rodzaj dymka; opcjonalnie opis sceny, miejsce) – wklejasz z CSV albo wpisujesz; przycisk **„Ustaw dymki”** stawia dymki; poprawka scenariusza zmienia tylko tekst, przesunięte dymki zostają; rodzaj dymka wybierasz w tabeli albo na dymku | ✅ #361, #364 |
| A8 | **Wersje językowe**: kolumny tekst_pl / tekst_uk / tekst_en – wybór kolumny, ten sam układ | ✅ #361, #364 |
| A9 | **Postacie i miejsca**: karty (imię, wygląd, znak rozpoznawczy, charakter, obraz wzorcowy, kolor dymka; miejsce: opis, pora dnia, światło, obraz) – na razie z obrazami wgranymi ręcznie | ✅ #368 (karty = tabele Postacie i Miejsca) |
| A10 | **Import stron**: ZIP albo wiele plików (`01.png` → strona 1 na spad, `s03-k2.png` → kadr 2 na stronie 3) | ✅ #369 |
| A11 | **Mostek** między dymkami jednej postaci; **webtoon** (długi pasek, PNG 800 px); **rastry i linie ruchu** w bibliotece wzorów | ✅ #371 |
| A12 | **Kontrola komiksu**: tekst w dymku < 7 pt, dymek przecina rynnę albo wchodzi w spad, ogonek poza kadrami, pusty kadr | ✅ #370 |

Po A7 da się robić pełne komiksy z obrazami z dowolnego generatora.

## Część B – AI w każdym projekcie

| # | Co | Stan |
|---|---|---|
| B1 | **Klucz Gemini po stronie serwera** (Supabase Edge Function, zaszyfrowany; własny klucz albo klucz właściciela rozliczany poza aplikacją) + instrukcja „jak zdobyć klucz” z obrazkami | klucz z sejfu (#241) w przeglądarce ✅ #372; klucz właściciela na serwerze – później; instrukcja „jak zdobyć klucz” ✅ 7.11 |
| B2 | **Koszty**: ceny w konfiguracji, potwierdzenie przed każdym generowaniem („3 obrazy, ok. 1,50 zł – generować?”), licznik (obraz, projekt, miesiąc), miesięczny limit wydatków | ✅ #372 (obrazy; teksty – przy B4) |
| B3 | **Generuj obraz** / **Generuj do ramki**: opis po polsku, proporcje z ramki, wynik w obrazach projektu; przy obrazie prompt, model i wersje (powrót jednym kliknięciem); **popraw obraz** (edycja fragmentu zamiast losowania od nowa) | ✅ #372 (bez „popraw fragment” – później) |
| B4 | **Tekst**: skróć, wydłuż, zmień ton, przetłumacz (pl/uk/en) na zaznaczonym tekście; **wypełnij kolumnę tabeli** | ✅ #373 |
| B5 | **Czat AI** (jest, #241) z Gemini: te same narzędzia co łącznik MCP + generowanie obrazów; generowanie zawsze po potwierdzeniu kosztu | ✅ #376 (generuj_obraz, rysuj_kadry, ustaw_dymki, szacuj_koszt; zgoda z kwotą) |
| B6 | Te same narzędzia w **łączniku MCP** (Claude, ChatGPT) – generowanie wykonuje serwer kluczem z B1 | do zrobienia – generowanie w łączniku przez kolejkę otwartej aplikacji (jak eksport) albo klucz na serwerze |

## Część C – AI w trybie komiksu (na częściach A i B)

| # | Co | Stan |
|---|---|---|
| C1 | **Gotowe style** z miniaturami (kolorowa bajka, akwarela, prosty cartoon) – zapisany w projekcie | ✅ #374 (bez miniatur stylów) |
| C2 | **Wzorce postaci i miejsc** z karty (Nano Banana Pro) | ✅ #374 (szkic 1K; Pro do wyboru w oknie Obraz AI) |
| C3 | **Strona ze sceny**: prompt składa Makietka (styl, układ kadrów, kto/co/emocja/plan w każdym kadrze, miejsce i światło, obrazy wzorcowe postaci i miejsca, „no text, leave space for speech bubbles”); najpierw szkic 1K, zaakceptowana w 2K albo Pro | ✅ #374 – kadry strony osobno (nie cała strona jednym obrazem); szkic, potem Dokładny |
| C4 | **Pomysł → scenariusz** w czacie: 3–5 zdań, pomocnik dzieli na sceny i dialogi, poprawki zwykłymi słowami | ✅ #375 (osobne okno „Scenariusz z AI”, nie w czacie) |
| C5 | Funkcje czatu i łącznika: `ustaw_scenariusz`, `zapisz_postac`, `zapisz_miejsce`, `generuj_wzorzec`, `generuj_strone`, `popraw_kadr`, `ustaw_dymki`, `szacuj_koszt`; kontekst czatu: lista scen, postacie (imię + znak), styl, bieżąca strona | ✅ #376 w czacie (karty i scenariusz – narzędzia tabel); w łączniku MCP – z B6 |
| C6 | **Import scenariusza z dokumentu** (TXT, DOCX, Markdown, Google Docs jako DOCX – odczyt już jest, #216): AI rozpoznaje układ dokumentu i rozpisuje go na sceny/strony, kadry, dialogi (kto, tekst, rodzaj dymka) oraz listę postaci i miejsc; podgląd do poprawienia przed zapisem; wynik w tabeli scenariusza i w kartach postaci. Osobna droga obok „od pomysłu do komiksu” | ✅ #375 |
| C7 | **Pomiar zużycia** na prostym komiksie (np. 3 strony, 2 postacie): koszt tekstu i obrazów w zł – do instrukcji i do szacunków w aplikacji | ✅ #375: 3 strony × 3 kadry + 2 wzorce = 1,51 zł, 49 s (szkic) |

## Część D – uwagi właściciela z 22.11 (noc), po pierwszej wersji

Cytaty (skrót): „Limit… możesz nawet 20 zł zużyć, jeżeli to pomoże dobrze przetestować” · „użytkownik nie powinien widzieć
tych wszystkich technicznych danych” · „przystępne dla prostego użytkownika i ładne” · „Komiks to nie zawsze książka…
wybrać tryb: książka, broszura albo zwykłe kartki, a dodatkowo, że to będzie komiks… przy broszurze sugestia okładki,
w podglądzie ładniej… albo prezentacja / PDF – komiks elektroniczny” · „sprawdzić czat Makietki – czy rozwiązuje polecenia
i generuje obrazy w Gemini” · „ujęcia / lokalizacje – wgrywać albo generować obrazki z lokalizacją, postacie pojawiają się
na tych obrazkach” · „różne zbliżenia: widok ogólny, zbliżenie na postać… opisać w scenariuszu i potem używać” · „przy
kluczach API zaznaczyć: tylko tekstowe albo tekst i obrazy; wszystkie tekstowe zmieniają elementy przez API Makietki” ·
„3 takie same ikonki na czat – zmienić” · „w trybie komiksu za dużo narzędzi – połączyć albo schować” · „okno scenariusza,
postaci, lokalizacji łączą się w spójną całość – scenariusz wie, jaka lokalizacja, zbliżenie, postacie” · „nie podoba się
obrazek – wygeneruj ponownie i wiadomo, z jakiego promptu” · „na koniec instrukcja: wszystkie kroki dokładnie; także
teksty, tłumaczenie i obrazy w zwykłych trybach”.

| # | Co | Stan |
|---|---|---|
| D1 | Budżet płatnych testów: do ok. 20 zł, gdy to naprawdę pomaga przetestować (rejestr w docs/KOSZTY-TESTOW.md) | ✅ przyjęte – wydane ok. 2,55 zł |
| D2 | **Bez technicznych danych dla użytkownika**: w oknach nie ma nazw modeli, tokenów, „1K/2K”, angielskich promptów; jakość opisana słowami; opis obrazu pokazywany po polsku (prompt techniczny tylko wewnątrz) | ✅ #377–#381 (okna i instrukcja bez nazw modeli; jakość słowami) |
| D3 | **Komiks jako dodatek do rodzaju publikacji**: przy nowym projekcie wybór formy – książka, broszura (z sugestią okładki), zwykłe kartki, prezentacja / PDF na ekran (komiks elektroniczny) – i przełącznik „To komiks” (sekcja komiksu, pasek, scenariusz) | ✅ #379 |
| D4 | **Sprawdzić czat Makietki z Gemini na żywo**: czy wykonuje polecenia (zmiany elementów przez narzędzia) i generuje obrazy | ✅ #380 (3 błędy znalezione i poprawione) |
| D5 | **Lokalizacje jako tła/ujęcia**: obraz lokalizacji wgrany albo wygenerowany; postacie pojawiają się na tym tle w kadrach (obraz miejsca jako odniesienie) | ✅ #374, #378 (obraz miejsca z karty – wgrany albo narysowany – jest tłem kadru; miejsce wybierane w scenariuszu) |
| D6 | **Ujęcia w scenariuszu**: kolumna „ujęcie” – widok ogólny, plan średni, zbliżenie na postać, z góry, zza pleców…; lista do wyboru; używane w opisie kadru | ✅ #378 |
| D7 | Przy kluczach AI: oznaczenie modelu „tylko tekst” / „tekst i obrazy”; każdy model tekstowy zmienia projekt przez narzędzia Makietki | ✅ #380 |
| D8 | Trzy jednakowe ikony czatu – różne ikony i jasne nazwy | ✅ #377 |
| D9 | **Mniej narzędzi w pasku komiksu**: kilka głównych przycisków, reszta w menu („Więcej”), kroki w logicznej kolejności | ✅ #377 (Kadry, Dymek ▾, Komiks; AI ▾) |
| D10 | **Spójna całość**: scenariusz, postacie, miejsca i ujęcia połączone – w scenariuszu wybór postaci/miejsca/ujęcia z list (z kart), jedno okno „Komiks” z zakładkami albo kroki | ✅ #377–#378 (okno Komiks + okno Scenariusz z listami z kart) |
| D11 | **Ponowne generowanie z zapisanego opisu**: przy obrazie kadru widać, z czego powstał (po polsku), „Narysuj jeszcze raz” bez składania od nowa; edycja opisu | ✅ #378 (opis przy obrazie kadru, „Opis ze scenariusza”, miniatura) |
| D12 | **Instrukcja na koniec**: wszystkie kroki komiksu dokładnie; osobno teksty AI, tłumaczenie i obrazy AI w zwykłych projektach | ✅ #381 (10.13, 5.17, 7.11, 25.6 w pl/en/uk, nowe zrzuty) |

## Część E – uwagi właściciela z 22.11 (rano), po części D

Słowa właściciela (skrót): „chodzi mi o to, że informacje o kosztach teoretycznych umieścić w ustawieniach AI w ustawieniach konta, a narzędzia trzeba rozwinąć – żeby nie było menu (ewentualnie na telefonie), tylko były rozwinięte na pasku” · „[AI ▾] – rozwiń, żeby AI miało tam też przyciski” · „jak mieć dostęp do innych rzeczy
(komiksu)? Może biblioteka niech będzie?” · „czy warto dla sceny dodać osobno emocje i działania postaci?” · „nie powinien
pytać o zgodę [na koszt] – raczej informujemy użytkownika w sekcji dodawania kluczy, ile mniej więcej to kosztuje” ·
„możesz zrobić rzeczy dodatkowe, które pominąłeś”.

| # | Co | Stan |
|---|---|---|
| E1 | Narzędzia rozwinięte na pasku (osobne przyciski AI i dymków), menu ▾ tylko na telefonie; koszty orientacyjne w ustawieniach AI (doprecyzowanie właściciela: „chodzi o ustawienia AI, nie o menu”) | ✅ #384–#385 |
| E2 | Komiks w Bibliotece: kategoria „Komiks” – dymki, efekty, układy kadrów, raster i linie ruchu, skróty do okien komiksu | ✅ #386 |
| E3 | Emocje i działania postaci w kadrze: przy każdej postaci w kadrze – emocja (lista) i co robi; idą do opisu obrazu i do scenariusza z AI | ✅ #385 |
| E4 | Bez pytania o zgodę na koszt (czat i narzędzia): koszt orientacyjny w ustawieniach AI przy kluczach; limit miesięczny zostaje jako bezpiecznik | ✅ #384 |
| E5 | Dodatkowe: „popraw obraz” w czacie, miniatury stylów rysunków, cała strona komiksu jednym obrazem, obrazy w łączniku MCP (B6) | ✅ #387 (bez B6 – obrazy w łączniku MCP zostają na później) |

## Część F – uwagi właściciela z 22.11 (przedpołudnie), po części E

Słowa właściciela: „Pozostałe narzędzia, takie jak kształty i inne, właśnie trzeba zwinąć. A narzędzia generowania schować
gdzieś też albo zwinąć – chodzi o pojedyncze narzędzia, które generują obrazy albo tekst. Nie wiem, czy z AI nie umieścić
w innym miejscu samego przycisku, który rozmawia bezpośrednio z AI i prosi np. o układ. Jeśli dla danego klucza
niedostępne np. obrazy, to przyciski mają być wyszarzone; użytkownika trzeba poinformować, że nie ma klucza do
generowania obrazów. Typy dymków mogą być w jednym przycisku. Zorganizuj lepiej przestrzeń. Dodaj więcej stylów, jeżeli
da się. Możesz dodać rekwizyty postaci, żeby one były też dodawane.”

| # | Co | Stan |
|---|---|---|
| F1 | Kształty (prostokąt, elipsa, wielokąt, linia) w jednym przycisku [Kształt ▾]; rysowanie (ołówek, pióro) w [Rysuj ▾] | ✅ #388 |
| F2 | Generowanie (obraz, poprawka, tekst, kolumna; w komiksie scenariusz i kadry) z powrotem w [AI ▾]; „Asystent AI” (rozmowa) jako osobny, widoczny przycisk na górnym pasku | ✅ #388 |
| F3 | Bez klucza Google Gemini pozycje generowania wyszarzone, z informacją „nie masz klucza do generowania obrazów/tekstów” i drogą do ustawień | ✅ #388 |
| F4 | Typy dymków w jednym przycisku [Dymek ▾] (rodzaje, efekt, mostek) – także na komputerze | ✅ #388 |
| F5 | Więcej stylów rysunków (z miniaturami) | ✅ #389 |
| F6 | Rekwizyty: karty rekwizytów (nazwa, opis, obraz wzorcowy, czyj), wybierane w kadrze w scenariuszu, w opisie i wzorcach dla AI | ✅ #389 |

## Część G – uwagi właściciela z 22.11 (popołudnie)

Słowa właściciela: „Muszę zgadywać model, a laik nie zna raczej nazw modeli. Najlepiej mieć w Makietce obie drogi:
1. »Generuj« w Makietce jako główna, wygodna droga; 2. szybki import z zewnątrz (przeciągnięcie plików albo ZIP do
kadrów) dla kogoś, kto chce korzystać z darmowych kredytów Flow albo Gemini, albo ma własne rysunki. Czy mamy obie
opcje? Również scenariusz bez AI itd.?” Wcześniej: „Czy łącznik ma dostęp do generowania obrazów?” (nie – B6).

| # | Co | Stan |
|---|---|---|
| G1 | Model bez zgadywania: puste pole = zalecany model dostawcy (najnowszy szybki), na liście „Zalecany / Najtańszy / Najlepszy” | ✅ #390 |
| G2 | Import z zewnątrz: pliki bez numeru (np. z Gemini/Flow) po kolei do pustych kadrów; przeciągnięcie kilku plików albo ZIP na stronę komiksu | ✅ #390 |
| G3 | „Kopiuj opisy kadrów” do darmowego AI; okno rysowania dostępne bez klucza (Rysuj wyszarzony) | ✅ #390 |
| G4 | Scenariusz bez AI – jest (okno Scenariusz, tabela, wklejanie z arkusza); wszystko poza rysowaniem i pisaniem przez AI działa bez klucza | ✅ (bez zmian) |

## Część H – łącznik AI: czego jeszcze nie potrafi i jak to dodać

Słowa właściciela: „Tak, dodaj [kopiowanie projektu] i opisz, czego [łącznik] nie potrafi, żeby ewentualnie dodać.”
Kopiowanie projektu – zrobione (#391). Eksport PDF i PNG działa także przy zamkniętej Makietce (serwer, #337).

| # | Czego łącznik nie potrafi | Jak to dodać | Nakład | Ryzyko / uwagi | Polecam |
|---|---|---|---|---|---|
| H1 | **Rysować obrazów** (Gemini) | Zlecenie do otwartej Makietki, jak eksport PDF: łącznik składa zlecenie „obraz” (opis, ramka, jakość), karta konta z otwartym sejfem kluczy rysuje kluczem Gemini, wgrywa obraz i wstawia go; bez otwartej karty – link „otwórz Makietkę, żeby narysować”. Serwer sam nie narysuje, bo klucz zna tylko przeglądarka. | średni | koszt bez pytania – miesięczny limit i informacja w wyniku | **zrobione (#393)** – generuj_obraz przez otwartą Makietkę |
| H2 | **Kadry komiksu i dymki jednym poleceniem** | Ta sama kolejka co H1 (rodzaje „kadry” i „dymki”); dymki da się też ułożyć w samym łączniku, bo to obliczenia na tabeli scenariusza | średni (po H1 mały) | jak H1 | **zrobione (#393)** – rysuj_kadry, ustaw_dymki |
| H3 | **Cofać zmian** | Baza zapamiętuje stan projektu przed każdą zmianą AI (np. ostatnie 20), narzędzie „cofnij_zmiane_ai” i przycisk „Cofnij zmiany AI” w aplikacji | średni | miejsce w bazie – trzymać tylko ostatnie zmiany | **zrobione (#392)** – ostatnia seria zmian AI z kopii awaryjnych; narzędzie cofnij_zmiany_ai i ⋯ → Cofnij zmiany AI… |
| H4 | **Udostępniać projektu (link do podglądu)** | Narzędzie „utworz_link” (z hasłem albo datą ważności); strony linku rysuje już serwer | mały–średni | publikacja treści – AI zawsze pyta użytkownika, a wynik pokazuje link do odebrania | **zrobione (#393)** – udostepnij_link ze zgodą |
| H5 | **Zapraszać osób do projektu** | Wersja funkcji zaproszenia dla klucza AI (adres e-mail, rola) | mały | AI wysyła e-mail do człowieka – tylko na wyraźne polecenie, z potwierdzeniem adresu | raczej nie – zostawić człowiekowi |
| H6 | **Wgrywać czcionek** | Lista czcionek dostępnych w Makietce w opis_formatu (AI wybiera z niej); własną czcionkę użytkownik wrzuca przez link_do_wgrywania | mały | – | **zrobione** – narzędzie czcionki |
| H7 | **Wstawiać elementów z Biblioteki** | Katalog Biblioteki (kalendarze, ramki, wykresy…) przeniesiony do wspólnego kodu i narzędzie „wstaw_z_biblioteki” | mniejszy, niż się wydawało (kolejka zadań z H1/H2 już jest) | – | **zrobione (#394)** – biblioteka, wstaw_z_biblioteki |

## Koszty (szacunek z dokumentu; ceny w konfiguracji)

| Pozycja | Szacunek |
|---|---|
| Wzorce 4 postaci i 5 miejsc (Pro, z poprawkami) | ok. 20 obrazów, ok. 2,60 $ |
| 50 stron: szkic 1K + wersja 2K, średnio 3 obrazy na stronę | ok. 150 obrazów, ok. 6–8 $ |
| Kilka stron kluczowych w Pro | ok. 10 obrazów, ok. 1,30 $ |
| Czat i scenariusz | grosze |
| **Razem** | **ok. 10–12 $ (ok. 40–50 zł)** |

**Testy z prawdziwym kluczem**: najwyżej ok. 5 zł z budżetu właściciela (ok. 40 zł) – głównie teksty, obrazy oszczędnie (tańszy model, 1K), każde wywołanie zapisane z kosztem, po przekroczeniu limitu testy stają. **Odbiorca to laik**: jedno okno na raz, rozsądne domyślne, każdy krok w instrukcji z przykładem; na końcu przejście całego komiksu jak użytkownik.

Treści, które muszą być dokładne (np. wersety), zawsze ze źródła, nie z generatora.


## Część I – zgłoszenie łącznika do katalogu Claude (22.11, wieczór)

Słowa właściciela: „Żeby pozbyć się tej etykiety, musisz zgłosić konektor do katalogu w portalu dla deweloperów na
claude.ai/directory/manage (Submit new → MCP connector; wymaga płatnego planu Claude). Wymagania: serwer zdalny przez
HTTPS; logowanie OAuth 2.0 przy danych konta; każde narzędzie ma title i readOnlyHint albo destructiveHint; link do
dokumentacji, polityka prywatności, kontakt do wsparcia, ikona, konto testowe dla recenzentów; każde narzędzie
przetestowane jako konektor niestandardowy w Claude. Możemy to zrobić?”

| # | Wymaganie | Stan |
|---|---|---|
| I1 | Serwer zdalny HTTPS | jest – api.makietka.app/mcp (Funkcja Edge mcp przez przekaźnik Cloudflare) |
| I2 | OAuth 2.0 | jest – OAuth 2.1 z PKCE i rejestracją klientów (#244), działa w Claude jako konektor niestandardowy |
| I3 | title + adnotacje | zrobione (#395) – wszystkie 48 narzędzi: readOnlyHint, destructiveHint (usuwanie i zastępowanie danych), idempotentHint, openWorldHint (internet, Gemini, link publiczny); test katalog-lacznikow |
| I4 | Dokumentacja | jest – instrukcja jest też po angielsku i ukraińsku (uwaga właściciela: „masz przecież też tłumaczenie”); link wprost do rozdziału: makietka.app/#/instrukcja/25 (#396) |
| I5 | Polityka prywatności | zrobione (#396) – prywatnosc.html i privacy.html, link pod logowaniem; do uzupełnienia dane administratora |
| I6 | Kontakt do wsparcia | kontakt@makietka.app – potwierdzone przez właściciela |
| I7 | Ikona | jest – img/ikony/ikona-512.png, ikona.svg |
| I8 | Konto testowe | przykładowe projekty gotowe (#396): ai/przyklady/recenzja/*.makietka (kalendarz, komiks, broszura – po angielsku; scripts/przyklady-recenzji.cjs); konto zakłada właściciel |
| I9 | Test każdego narzędzia w Claude | do zrobienia przez właściciela albo przez sesję z podłączonym konektorem |
| I10 | Zgłoszenie w portalu | tylko właściciel (płatny plan, jego konto claude.ai) |

Ściąga do formularza: docs/ZGLOSZENIE-KATALOG-CLAUDE.md.

## Część J – pasek postępu (22.11, wieczór)

Słowa właściciela: „Wkurza mnie pasek postępu na telefonie. On zasłania inne elementy i jest taki niefajny.” oraz
„Jeżeli chodzi o pasek, to wszędzie mnie wkurza, bo zakrywa elementy. Lepiej by było nawet przesunąć lekko top bar
i dać to zawsze nad top barem. Ale żeby inne elementy, takie jak okienka i tak dalej, nie były zasłaniane przez to.”

| # | Co | Stan |
|---|---|---|
| J1 | Telefon: pasek postępu (js/postep.js) zawsze nad górnym paskiem; górny pasek i cała aplikacja przesuwają się w dół o jego wysokość, gdy jest widoczny (nic nie jest zasłaniane). Komputer: nie musi być nad górnym paskiem („W komputerze nie musi być nad górnym paskiem”) – ale też niczego nie zasłania (np. w wolnym miejscu górnego paska) | **zrobione (#399)** |
| J2 | Okna (dialogi), menu, panele boczne i powiadomienia też nie są zasłaniane – liczą się z wysokością paska | **zrobione (#399)** |
| J3 | Wygląd: cienki, spokojny pasek (opis + licznik + cienka linia postępu), bez dużego pudełka | **zrobione (#399)** |

I11 (słowa właściciela: „Na końcu napisz mi tekst i opisz, jak dodać zgłoszenie”): po testach łącznika „makietka test”
i poprawkach – gotowy tekst zgłoszenia (pola formularza po angielsku) i opis krok po kroku, jak je wysłać
w claude.ai/directory/manage; w docs/ZGLOSZENIE-KATALOG-CLAUDE.md i w podsumowaniu dla właściciela.

I12 (słowa właściciela: „Możesz też porobić materiały testowe na tym koncie, które dodam, żeby od razu mogli to
sprawdzać”): przez łącznik „makietka test” przygotować na koncie test+recenzja@makietka.app gotowe projekty dla
recenzentów (po angielsku): kalendarz, komiks ze scenariuszem i kartami, broszura (jak ai/przyklady/recenzja) –
z obrazami, tabelą danych i komentarzem do odpowiedzi, tak żeby każde narzędzie dało się od razu sprawdzić;
nazwy projektów opisać w instrukcji dla recenzentów w docs/ZGLOSZENIE-KATALOG-CLAUDE.md.


## Część K – uwagi 23.11 (noc)

| # | Słowa właściciela | Stan |
|---|---|---|
| K1 | „Zapisz też, że trzeba zmienić na łączniku ikonkę ze starej z literką M na nową.” | zrobione (#397) – api.makietka.app i makietka.app nie miały /favicon.ico (404), więc Claude pokazywał zastępczą literę; teraz favicon.ico z nowym logo i strona główna API z &lt;link rel="icon"&gt;. Claude może trzymać starą ikonę w pamięci – wtedy usunąć i dodać łącznik jeszcze raz. |
| K2 | „W tłumaczeniach nie ma ikon i trzeba to poprawić.” | zrobione (#397) – tłumaczenie napisu (textContent) kasowało ikonę w przycisku; po angielsku 0 ze 113 przycisków miało ikonę, po ukraińsku 2. Teraz zmienia się sam tekst. Test jezyki-ikony. |


### I9 – test narzędzi na łączniku „Makietka recenzja” (konto test+recenzja@makietka.app, 23.11 rano)

Przetestowane w Claude jako konektor niestandardowy:
- **działają:** projekty, nowy_projekt, przeglad_projektu, czytaj, opis_formatu, czcionki, biblioteka, dodaj_elementy (tekst, kształty, kod QR, kalendarz miesiąca, dymki), zmien_elementy, dodaj_strone, kopiuj_strone, zmien_strone, kolejnosc_stron, nazwa_projektu, wyrownaj_elementy, wgraj_obraz (SVG z wstawieniem), wgraj_czesciami (start/część/koniec), obrazy_projektu, zmien_nazwe_obrazu, link_do_wgrywania, adres_do_wysylki, skomentuj, komentarze, odpowiedz, rozwiaz_komentarz, kontrola, kopiuj_projekt, wstaw_z_biblioteki (wstęga „Ribbon” wstawiona przez otwartą Makietkę w podane miejsce), udostepnij_link (odmowa bez zgody – zgodnie z zasadą), rozmiesc_elementy (odmowa, gdy się nie mieszczą – poprawka #398), stan_eksportu;
- **zadania dla otwartej Makietki:** generuj_obraz i rysuj_kadry czekają na kartę z tym projektem (otwarta karta miała inny projekt – tak ma być); ustaw_dymki – poprawna odmowa „W projekcie nie ma scenariusza” (była podwójna kropka – poprawione #401);
- **PDF na serwerze działa (sprawdzone po #400 i #403):** „Wall Calendar 2027.pdf”, 2 strony, zrobiony przez serwer przy zamkniętej Makietce; rozmiar małych plików w kB zamiast „0,0 MB” (#404).
- **błąd znaleziony i naprawiony (#400):** pliki PDF/PNG robione na serwerze (Makietka zamknięta) kończyły się „net::ERR_FAILED at https://makietka.app/rysuj.html” – hosting przekierowuje /rysuj.html na /rysuj, a przeglądarka serwera tego nie przepuszczała; dotyczyło też rysowania linku na serwerze;
- **narzędzia niszczące – sprawdzone po zgodzie właściciela („Zawsze zezwalaj”):** usun_projekt, usun_elementy, usun_obrazy, podmien_obraz, uporzadkuj_obrazy, zmien_projekt, cofnij_zmiany_ai (sprawdz). Po podziale (#405) na serwerze: zmien_tabele dopisuje i odmawia zabrania kolumny, zmien_czesc zmienia styl. usun_z_tabeli i usun_czesc pojawią się w nowej rozmowie (ta sesja ma starą listę narzędzi); sprawdzone testami automatycznymi.
- **uwaga:** katalog Biblioteki w łączniku ma nazwy po polsku (kategorie i elementy) – AI tłumaczy je sam, ale dla recenzentów warto kiedyś dodać nazwy angielskie.

Materiały na koncie testowym (I12): „Spring Fair – Poster” (obraz, teksty, kod QR, wstęga z Biblioteki, komentarz z odpowiedzią do rozwiązania), „Wall Calendar 2027” (styczeń i luty z obrazem i kalendarzem miesiąca), „Comic – The Parcel” (kadr z obrazem, trzy kadry, cztery dymki). Do usunięcia ręcznie: „Spring Fair – Poster (copy)” (kopia z testu kopiuj_projekt – usun_projekt zablokowany w tej sesji).

## Część L – wypełnianie formularza katalogu Claude (23.11, południe)
- Właściciel: „pyta najpierw o połączenie, a nie powinno… ma być uniwersalne” – połączenie w formularzu tylko sprawdza serwer;
  zalogować się kontem test+recenzja@makietka.app. URL configuration: „Everyone uses the same URL”, OAuth + Dynamic Client Registration.
- Formularz wykrył 50 narzędzi, 14 tylko do czytania – zgodne z kodem.
- Kategorie: Creative, Productivity, Media & Entertainment, Education (bez Nonprofit).
- „Ikonę widzi stara dalej” – serwer podaje nową, starą trzyma pamięć ikon Google (odświeży się sama); w polu Icon wgrać img/ikony/ikona-512.png.
- „A czy formularz kontaktowy ma url? Może lepiej go dodać jako kontakt?” – ✅ adres makietka.app/#/kontakt (#406), link wsparcia w zgłoszeniu.
- Właściciel: okienka zgody przy łączniku i komendach w tej rozmowie – zezwolenia ustawia właściciel („Zawsze zezwalaj” albo .claude/settings.json).
- „Dlaczego adres się kończy HTML? Polityki prywatności. Chciałbym, żeby nie było takich rzeczy.” – ✅ makietka.app/privacy i /prywatnosc (#407).
- „ale potem piszesz testy i jak dodałeś tylko jedną rzecz” / „Nie, ale test ma być bardziej punktowy, a nie całości.” – ✅ zasada w docs/PRZEKAZANIE.md: test tylko zmienionej rzeczy, uruchamiane tylko testy tej zmiany, bez pełnego przebiegu.
- Compliance: „does not use AI models to generate images” – właściciel: „wtedy łącznik nie będzie mógł rysować… możemy coś takiego zrobić”; „wkurza mnie trochę mieszanie polskich i angielskich nazw” – ✅ /mcp bez rysowania (katalog), /mcp/full pełny, opisy narzędzi bez odwołań, adresy #/docs i #/contact (#408).

## Część M – tłumaczenia napisów w kodzie (23.11)
- Właściciel: „Jest bardzo dużo problemów z tłumaczeniami szczególnie te które są w js. Np. Changed godzinę temu XD”.
- M1 ✅ daty, lista projektów, konto, logowanie, współpraca, zapis (#409).
- M2 ⏳ pozostałe okna i panele – ✅ właściwości, dane i serie, sekcje, lista stron, komentarze, ostrzeżenia, dostęp dla AI; dalej: eksport, druk, AI, komiks, makieta, kontrola…
- M2/M3 ✅ większość (#409 cd.): stałe napisy w słownikach, napisy składane na kluczach, treść przykładowa Biblioteki i gotowych sekcji. Zostało: nazwy miesięcy w danych kalendarzy, szablony składanek i planerów z napisami składanymi, polecenia dla AI (czat w aplikacji odpowiada po polsku), panel administratora (tylko właściciel).
- M4 ✅ komunikaty z bazy danych (limity projektów i osób, próby logowania) w języku interfejsu (#415).
- „Wracaj do tłumaczenia żeby zamknąć temat” – ✅ nazwy miesięcy i dni (kalendarze, planery, dane serii, wybór daty), napisy składane w szablonach, polecenia dla AI po angielsku i ukraińsku, komunikaty limitów (#415). Świadomie po polsku: nazwy polskich świąt, panel administratora, opisy narzędzi asystenta w aplikacji.
- „wkurza mnie też to, że na przykład nazwy narzędzi są po polsku… w Familiadzie nie ma takich problemów” → wybór: narzędzia łącznika AI – ✅ łącznik po angielsku (#410). Zgłoszenie do katalogu trzeba wypełnić od nowa (formularz pobierze nowe nazwy).

## Część N – czat AI i menu (23.11, popołudnie)
Właściciel: „Czat z AI jest okropny, w ustawieniach wybieramy jakiego AI używamy a na czacie tylko rozmawiamy, nic więcej.
Zapisywanie czy import może być w jednym menu a nie zawracać menu… Prawe menu szczególnie na telefonie jest zbyt zagracone.
Jest problem że model się wybiera niepoprawnie dla dostawców szczególnie w tych ustawieniach w samym czacie.
I asystent jest w 3 miejscach, podejrzewam że niektóre rzeczy też. Trzeba to poprawić. W ogóle okno czatu działa źle i ucieka na telefonie na pewno.”
- N1 ✅ czat tylko do rozmowy – wybór dostawcy i modelu wyłącznie w ustawieniach.
- N2 ✅ wybór modelu poprawny dla dostawcy.
- N3 ✅ asystent w jednym miejscu; przegląd powtórzonych funkcji.
- N4 ✅ zapis/import/eksport w jednym menu; mniej pozycji w prawym menu (telefon).
- N5 ✅ okno czatu na telefonie nie ucieka. (#411)
- „Pasek narzędzi jest nad oknami a czat dalej wygląda brzydko”, „Mogę czasem potrzebować OpenRouter” – ✅ N6 czat modalny na telefonie, nowy wygląd, logowanie OpenRouter w ustawieniach (#412).
- „problemy z polskimi zasadami nie pokazują się przy problemach przed drukiem” – ✅ (#413).
- „Coś jeszcze przydałoby się, żeby kontrola przed drukiem widziała” – ✅ rozdzielczość, mały tekst, cienkie linie, czcionki, krawędź cięcia, spad, poza stroną (#414).
- „Dalej widzę jedną uwagę, a wiem, że jest więcej, np. o krótkich rzeczach w nowej linijce” – ✅ dwuliterowe spójniki i przyimki na końcu wiersza, krótki ostatni wiersz do 5 liter (#416).
- „W uwagach przy stronie takie rzeczy są, a w podsumowaniu nie, a powinno być prawie wszystko w podsumowaniu” – ✅ margines i spad w podsumowaniu, bez fałszywych podwójnych spacji przy polach, wyciszone pomijane (#417).
- „ale ma to robić po przeliczeniu na strony serii… sam nagłówek nie mieści się w polu, ale jego przeliczenie zawsze się będzie mieścić… ma być sprawdzane wszystko po przeliczeniu” – ✅ podsumowanie i ostrzeżenia przy stronie po przeliczeniu danych, nazwa pola nie poszerza ramki (#418).
- „Możesz zrobić, żeby dało się skopiować wszystkie błędy (raport podsumowujący)?” – ✅ Kopiuj raport w oknie „Sprawdź przed drukiem” (#419).
- „Możesz zrobić o poważnych uwagach i wszędzie je zaznaczyć na czerwono, a nie na pomarańczowo” – ✅ poważne uwagi na czerwono, pytanie przed eksportem PDF (#420).
- „dlaczego svg mówi coś o dpi, skoro to wektor” – ✅ SVG bez uwagi o rozdzielczości (#421).
- „Przycisk Kopiuj w Sprawdź przed drukiem był i zniknął” – ✅ widoczny od razu, także w trakcie i po błędzie sprawdzania (#422).
- „możesz go wyszarzyć, jeśli raport jeszcze się ładuje” – ✅ wyszarzony do końca sprawdzania (#423).
- „żeby nie robić twardych spacji… zasady mają być utrzymywane automatycznie, a nietrzymanie się ich ma wymagać działania, użytkownik informowany” – ✅ polskie zasady domyślnie we wszystkich tekstach, dwuliterowe i krótki ostatni wiersz same, znaki poprawiane przy pisaniu i w danych z „Zostaw jak było” (#424).
- „odstępstwo… podwójna spacja ma być specjalnie podkreślona, innym kolorem niż słowa spoza słownika, i w błędach druku i strony” – ✅ fioletowe zaznaczenie w tekście, ostrzeżenia i kontrola (#425).
- „Zróbmy, żeby jeden projekt mógł mieć kilka niezależnych linków do podglądu… jak klucze AI… znak wodny, ustawienia 3D, hasło” – ✅ lista linków z własnymi ustawieniami (#426).
- „Dlaczego dalej widzę, żeby nie zamykać Makietki przy udostępnieniu podglądu na 280 stron” – ✅ przy tworzeniu linku, gdy rysuje serwer: „możesz zamknąć” (#427).
- „Link, który dodałem potem, jest znowu niewidoczny…”, „na telefonie nie da się zaznaczyć i skopiować tekstu”, „Brak połączenia z dostawcą”, „nie da się skopiować wiadomości od czatu” – ✅ zapis linku od razu i odzyskiwanie z bazy, pisanie w zwykłym polu na dotyku, czysty klucz i lepszy komunikat, Kopiuj w czacie (#428).
- „To się łączyło, a potem przestało” (czat AI) – ✅ nieudane pytanie cofane z rozmowy, przycinanie długiej historii, ponowienie przy przerwie sieci, bez pustych odpowiedzi w historii (#429).
- „Chcę, żeby to było automatem” (krótki ostatni wyraz akapitu, „Krl 2:9”) – ✅ krótki ostatni wyraz łączony z poprzednim, skrót księgi z rozdziałem, z polskimi zasadami samo (#430).
- „Dlaczego sprawdzanie przed drukiem tego nie pokazało?” (tekst urósł pod margines) – ✅ ramka rosnąca z tekstem sprawdzana po złożeniu tekstu (#431).
- „Kolumny jako kontynuacja tekstu litego… jako opcję” (słowniczek z tabeli) – ✅ Treść z tabeli: wzór wpisu dla każdego wiersza płynie przez ramki i strony, nagłówek {pierwszy:haslo}–{ostatni:haslo} (#432).
- „Nagłówek hasła zostaje sam na dole kolumny, a opis przechodzi do kolejnej” – ✅ nagłówek hasła (pogrubiona nazwa + drobny odnośnik, jeden wiersz) uznawany za tytuł i przenoszony z opisem (#433).
- „Edycja pól tekstowych w jakimś dolnym nie wiadomo czym… ma działać jak normalne pole tekstowe” – ✅ pisanie wprost na stronie, uchwyty zaznaczania i menu Kopiuj/Wytnij/Wklej po przytrzymaniu (#434).
- „Apka tak strasznie laguje… klikam, a nic się nie dzieje” – ✅ liczenie ostrzeżeń w tle drobnymi kawałkami, przerywane dotknięciem; tylko elementy z danymi (#435).
- „Przelewanie tekstu w wątkach ma działać bez otwartego edytora… raport… reflow_thread… check_project… podgląd strony dla AI… style bez offsetów… automat polskich zasad przy zmianach z MCP… lekki odczyt” – ✅ wspólny moduł przelewania (ten sam podział co edytor), usługa składu w przeglądarce serwera, przelanie przy każdej zmianie z MCP z raportem, przelej_watek, podglad_strony, teksty_strony, pełna kontrola, style po fragmencie i przesuwanie stylów, polskie znaki w tekście z łącznika; eksport bez aplikacji już był (#436).
- „Jeżeli mamy serię… nawet gdy zmieniamy jedną stronę, może się zmienić później w podglądzie 100… trzeba to ujednolicić, żeby to było atomowe” – ✅ etap A1: odcisk strony z tego, co na niej widać po wstawieniu danych (#438); ✅ etap A2: pliki podglądu według treści – przesunięta strona serii nie rysuje się drugi raz, opis linku mówi „strona → plik” (#438). Dalej: wspólna kolejka z dzierżawą (karta → najmocniejsze urządzenie → serwer), wykonawca w karcie bez progu 40 stron, skład MCP przez kartę.
- „Czyli jeśli jest karta, to wszystko się powoli liczy kartą, a jeśli karta została zamknięta, to liczy się serwerem… Możemy też jakoś wybierać bardziej wydajne urządzenie… Jeżeli mamy otwartą na kompie, to żeby nie wybierać telefonu” – ✅ etap B (kolejka konta z dzierżawą) i C (karta rysuje w tle, czeka przy pisaniu, przerywa przy zmianie i zaczyna od brakujących stron; najmocniejsze urządzenie; telefon na danych komórkowych oddaje pracę komputerowi albo serwerowi) (#438). Dalej: serwer przejmuje po zamknięciu karty (D), skład MCP przez kartę (E).
- „E niech będzie na serwerze” – ✅ skład dla AI zostaje na serwerze (#438, etap E zamknięty decyzją).
- „Podgląd AI mają złą czcionkę” – ✅ podgląd i skład dla AI z plikami projektu (własne czcionki, obrazy). „Podgląd rysuje się na serwerze… apka strasznie laguje na telefonie” – częściowo: bez zbędnego liczenia i kopiowania przy rysowaniu linku na serwerze; główny koszt zapisu do decyzji.
- „Serwer nie ma fontów projektu i podstawia zamiennik… pusta linia-odstęp nie może zaczynać ramki” – ✅ czcionki projektu na serwerze i twarde ostrzeżenie zamiast zamiennika (bez zapisu przelania), odstęp na początku kolumny do łącznika (#439).
- „Dlaczego przycisk rozkładówki/jedna strona nie działa” – ✅ na stronie bez pary (pierwsza/ostatnia) przycisk przygaszony z wyjaśnieniem (#440).
- „Błąd startu: Brak ikony: kadry… oczko nie działa” – ✅ brak ikony nie zatrzymuje startu, samonaprawa pamięci aplikacji przy błędzie startu, oczko niezależne (#441).
- „Dlaczego przy generowaniu obrazów przez łącznik zawsze prosi o hasło” (hasło do kluczy AI) – ✅ obraz robi najpierw urządzenie z otwartymi kluczami, okno hasła mówi, skąd zlecenie (#442).
- „Stroje postaci… Wybór stroju w kadrze… Osobne obrazy twarzy i całej postaci… Arkusz postaci z AI” – ✅ (#443).
- „Sprawdzanie wyniku. Jeśli kadr po rysowaniu jest pusty, narzędzie powinno zgłosić błąd… Mocniejsze opisy ujęć… Napisy w obrazie” – ✅ pusty kadr = błąd, opisy ujęć, [Usuń napisy z obrazu] (#443).
- „Obrazy nie mogą zawierać tekstu. Tekst będzie dodawany dymkami później” – ✅ twardy zakaz tekstu i dymków w każdym opisie obrazu (#443).
- „Nowe style realistyczne… Własny styl… Obraz wzorcowy stylu… Styl na początku opisu… Domyślna jakość dla komiksu »dokładny«” – ✅ (#444). „Opcjonalnie drugi silnik: OpenAI (gpt-image)” – propozycja, czeka na decyzję.
- „Dwie opcje okienek: takie jak teraz oraz bez marginesów tylko przerwy; ciągłość na rozkładówkach; tryb slajdów bez przerw z max 2 ujęciami” – ✅ (#445). „Pomiń na razie 6” (OpenAI) – odłożone.
- „Szybszy zapis projektu… Kafelki nowych stylów… zrób” – ✅ zapis 4–5× szybszy, miniatury Filmowego półrealizmu i Fotorealizmu (#446).
- „Ustawienia stylu łącznik nie przyjmuje – dlaczego?” – ✅ baza łącznika przyjmuje styl komiksu i wygląd kadrów (#447).
- „Żeby AI mógł użyć obrazu z projektu w łączniku… albo ja wgrywam nowy lub wybieram z obrazów projektu” – ✅ obraz stylu i obrazy wzorcowe z projektu w łączniku (#448).
- „Dziewczynka null – coś takiego widzę przy postaci” – ✅ naprawione (#449).
- „Kreator komiksu działa dobrze, ale jest niewygodny, trzeba zrobić pełnoekranowy, podzielić ładnie na sekcje, a scenariusz zrobić też ładniej” + „tak, może być zapis automatyczny” – ✅ studio komiksu na cały ekran, nowy scenariusz (#450). Następny krok: przeciąganie kadrów i stron.
- „Może nie uzależniać ujęć od układów, tylko generować w pewnej proporcji, a potem dodawać na stronę, i tak samo dymki” + „prezentacja jak ekrany czy rzutniki, 16:9 lub 3:4, 1080p” + „jeden komiks będzie można przełączyć pomiędzy” + „przypisuj ujęcia do stron” – ✅ najpierw ujęcia, potem strony; slajdy 16:9/4:3; wersja druk ↔ slajdy (#451). Do zrobienia: przeciąganie ujęć między stronami myszą.
- „Tak rób” (przeciąganie ujęć między stronami) – ✅ #452.
- „A druk ma formaty? … możesz dodać popularne” – ✅ formaty komiksu w wersji druku, sekcji i zmianie formatu (#453).
- „Panel strony następny po ujęciach… ujęcia przy scenariuszu… strony jako opcja gotowych układów… 1/3, 1/6… podpowiedź, żeby skompletować stronę… dla slajdów dodatkowy obraz… proporcja albo wymiar bez układu… slajdy + książka – 1/3 i 1/6” – ✅ etap 1 (#454). Etap 2: dymki przy ujęciach z przesuwaniem, grupa obraz + dymki na stronie, panel ujęć obok strony, ochrona ręcznie ułożonych stron.
- Etap 2 – dymki przy ujęciach z przesuwaniem, obraz + dymki razem na stronie, panel Ujęcia obok strony, ochrona ręcznie ułożonych stron – ✅ (#455).
- „Gemini wygenerował miejsce pod tekst… jednokolorowe pasy – popraw” – ✅ polecenie bez miejsca na dymki, wykrywanie pustego pasa (#456).
- „Kadr 4 został pusty… Ogonki dymków nie celują w mówiącego… zadanie zawisło na «w trakcie»… Gemini i tak dorysował jej twarz” – ✅ zapis na koncie przed „gotowe”, położenie twarzy → dymek nad mówiącym, limity czasu, głos spoza kadru (#457).
- „rysowanie się zawiesza i nic nie działa” – ✅ limity czekania na konto i położenie twarzy, bez okna hasła w trakcie rysowania (#458); do potwierdzenia.
- „położenie twarzy i tak się myli lepiej zostawić to użytkownikowi” / „dodaj postęp inny też” – ✅ bez AI od położenia dymków, nowy postęp rysowania ujęć i znaczki błędów (#459).
- „zrób, żeby w podglądzie, jeśli to tryb druk + slajdy, można było przełączyć” / „tak popraw” – ✅ przełącznik Druk / Slajdy w podglądzie, połówki slajdów parami, liczba slajdów w scenariuszu, bez pustych slajdów, świeże miniatury (#460).
- „tak popraw” (pusta część strony druku) – ✅ miejsca automatyczne rosną i maleją, strona pełna (#461).
- „dymki mają być grupą z ujęciem zawsze… nie może być dwóch miejsc… edytor zwykły ma też mieć dwa tryby… to jedno źródło” – ✅ jedno ułożenie przy ujęciu, dymki przy składaniu, przesunięcie w edytorze wszędzie, Druk / Slajdy w edytorze (#462).
- „w widoku scenariusza i ujęć jest ogromny problem, bo się wszystko rozjeżdża” – ✅ układ karty według jej szerokości, bez nakładania (#463).
- „dymki w dymkach ujęcia nie pokazują prawdziwego rozmiaru i stylu” / „dymki slajdów a druku dalej się różnią wielkościowo i położeniem” – ✅ skala i miejsce względem obrazu, prawdziwe dymki w oknie (#464).
- „w trybie slajdów dodaj lekki czarny rozdzielnik, jeśli są dwa ujęcia” – ✅ (#465).
- błąd „reading 'sekcja'” przy przełączeniu na druk – ✅ (#466).
- „musimy móc eksportować i tak, i tak… ograniczyć ten tryb do 1/3 i 1/6” – ✅ dwie sekcje (druk i slajdy), 1/3 i 1/6, strona = 3 slajdy (#467).
- „wyklarujmy tryb komiksu… podzielmy na klarowne tryby ręczny, rozkładany (druk), rozkładany + slajdy, slajdy” – ✅ krok 1: nazwy trybów, tryb i format w Przeglądzie studia, „Wersja komiksu” w PDF (#468). Dalej: karta ujęcia przy kadrze w scenariuszu, Strony tylko do układania, edytor do poprawek, wygląd dymków w sekcji Dymki.
- „dymki źle się zachowują w zwykłym edytorze, szczególnie wypustka do postaci” – ✅ czubek ogonka zostaje przy postaci (#469).
- „a co z okładkami itd?”, „może zrobić komiks jako sekcję? … pozostałe zostają bez zmian” – ✅ okładka bez zmian przy slajdach, slajd tytułowy, tryb w panelu sekcji komiksu, PDF Slajdy bez okładki (#470).
- krok 2 planu trybów („tak, rób dalej”) – ✅ karta ujęcia przy kadrze w scenariuszu (obraz, dymki, obraz dla slajdów), Strony tylko do układania, „inna droga” w trybie ręcznym, slajdy bez składki (#471).
- krok 3 planu trybów – ✅ edytor do poprawek: część „Ujęcie” w panelu (karta, rysowanie, wgranie, dymki), Kadry w trybach rozkładanych tylko z wyglądem, slajdy bez Kadry (#472).
- „style dymków zmieniamy w sekcji dymków, tak?” – ✅ blok Wygląd dymków (styl tekstu, rodzaje, kolor postaci, wyjątki z edytora) – krok 4 planu trybów (#473).
- „może generować lekko szerszą perspektywę, a potem ją uciąć do potrzeby albo prawo-lewo, albo góra-dół?” – ✅ zapas przy rysowaniu, proporcja pośrednia druk/slajd, kadrowanie w karcie ujęcia z ramkami (#474).
- „usuń limit, użytkownik sam odpowiada za swoje API” – ✅ zadania łącznika (rysowanie obrazów i kadrów) bez limitu godzinowego (#475).
- „scenariusz wygląda źle i się nie przewija na telefonie” – ✅ cała sekcja się przewija, spis stron u góry, nagłówek studia z trybem (#477).
- „wgrać obraz referencyjny oraz prompt jednorazowy, co z tego obrazu wziąć” (karty postaci, stroje, rekwizyty) – ✅ (#478).
- „po co stroje na tej stronie… strój zawsze wymagany przy postaci, jeśli nie wybrano – domyślny” – ✅ (#479).
- „Gemini ma brać oryginalny obrazek tła i dorysowywać postacie, i robić przybliżenia sam” – ✅ (#480).
- „rekwizyty też tylko nazwa” – ✅ (#481).
- „ma rysować postacie na oryginalnym tle, a potem robić przybliżenie” – ✅ polecenie dwuetapowe w jednym rysunku i opcja ujęcia bazowego sceny (#482).
