<!-- Plik wygenerowany przez scripts/instrukcja-buduj.cjs ze źródła docs/instrukcja/*.md – nie zmieniaj go ręcznie. -->
# Makietka – instrukcja

Podręcznik aplikacji Makietka (https://makietka.app/) – edytora publikacji do druku: książek, kalendarzy, planerów, zaproszeń i innych dokumentów. Ta sama treść jest w aplikacji pod przyciskiem z ikoną książki.

## Spis treści

- **Część I. Podstawy** — Czym jest Makietka i jak pracować z projektami.
  - 1. Makietka w skrócie
  - 2. Projekty
- **Część II. Edytor** — Ekran edytora, elementy na stronie, tekst, obrazy, tabele, strony i wzorce.
  - 3. Ekran edytora
  - 4. Elementy na stronie
  - 5. Tekst
  - 6. Kształty, linie i kolory
  - 7. Obrazy
  - 8. Tabela
  - 9. Warstwy
  - 10. Strony, sekcje i rozkładówki
  - 11. Wzorce stron
  - 12. Linie pomocnicze, siatka i powiększenie
  - 13. Książka: spis treści, pagina, przypisy, odsyłacze, skorowidz
- **Część III. Dane i serie** — Tabele danych, pola w tekście i strony powielane z tabeli.
  - 14. Tabele danych
  - 15. Pola w tekście
  - 16. Serie
  - 17. Wygląd z danych
  - 18. Przykłady
- **Część IV. Gotowa publikacja** — Podgląd, sprawdzenie przed drukiem, plik PDF i link do podglądu.
  - 19. Podgląd
  - 20. Sprawdź przed drukiem
  - 21. Eksport do PDF i PNG
  - 22. Kolory projektu, farby i wykończenia
  - 23. Udostępnianie linkiem
- **Część V. Razem z innymi** — Wspólna praca nad projektem i asystent AI.
  - 24. Współpraca
  - 25. Praca z AI
  - 26. Przykład: komiks z AI
- **Część VI. Konto, urządzenia i pomoc** — Konto i jego ustawienia, telefon i tablet, skróty klawiszowe i słowniczek.
  - 27. Konto
  - 28. Telefon i tablet
  - 29. Skróty klawiszowe
  - 30. Słowniczek

## 1. Makietka w skrócie

### 1.1 Co zrobisz w Makietce

Makietka to edytor publikacji do druku: książek, kalendarzy, planerów, notesów, zaproszeń, etykiet — strona po stronie, jak na makiecie. Na koniec dostajesz plik PDF gotowy dla drukarni. Ma to, czego potrzebuje publikacja wielostronicowa:

- **sekcje** o różnych formatach — np. okładka z grzbietem liczonym samym z liczby stron i papieru (rozdział „10.6 Okładka z grzbietem”) i środek (rozdział „10.4 Ustawienia sekcji”),
- **rozkładówki** z lustrzanymi marginesami, jak w książce (rozdział „10.5 Rozkładówki”),
- **wzorce** — tła, stopki i numery stron rysowane raz dla wielu stron (rozdział „11 Wzorce stron”),
- **style tekstu** — jeden wygląd dla wszystkich tytułów czy podpisów (rozdział „5.4 Style”),
- **plik dla drukarni** ze spadem, znakami cięcia i osadzonymi czcionkami, także PDF/X-4 w CMYK (rozdział „21 Eksport do PDF i PNG”).

Mocną stroną Makietki są **dane**. Stronę możesz powielić dla każdego wiersza tabeli i wstawić do niej wartości z tego wiersza: tak powstaje kalendarz na 365 dni, planer na cały rok albo sto imiennych zaproszeń z jednego wzoru (rozdział „14 Tabele danych” – „17 Wygląd z danych”).

![Twoje projekty](https://makietka.app/img/instrukcja/projekty.png)

### 1.2 Jak zbudowany jest projekt

Jeden **projekt** to jedna publikacja. Projekt składa się z:

| Część | Co to jest |
|---|---|
| **Sekcje** | Części publikacji z własnym formatem, marginesami i numeracją, np. „Okładka” i „Środek”. |
| **Strony** | Strony każdej sekcji, w kolejności druku. Na stronach stoją elementy. |
| **Elementy** | Teksty, kształty, linie, obrazy, tabele i grupy. |
| **Wzorce** | Elementy wspólne dla wielu stron — leżą pod treścią strony albo nad nią. |
| **Style** | Zapisane wyglądy tekstu. |
| **Tabele danych** | Arkusze z danymi do pól w tekście i do powielania stron. |
| **Obrazy** | Wszystkie zdjęcia i grafiki projektu, w jednym oknie. |

Projekt zapisuje się sam, na Twoim koncie (rozdział „2.4 Zapis”).

## 2. Projekty

Projekt to jedna publikacja: tu zakładasz, otwierasz, kopiujesz i zapisujesz projekty.

### 2.1 Lista projektów

Kliknięcie karty otwiera projekt w edytorze — na stronie, którą ostatnio edytowałeś na tym urządzeniu. Gdy nie masz jeszcze projektów, lista proponuje **Utwórz projekt**, **Z gotowego szablonu** (rozdział „10.10 Gotowe sekcje (szablony dokumentów)”) i **Importuj z pliku**.

- **Chmurka** przy nazwie mówi, czy zmiany są na koncie: z ptaszkiem — zapisano, z zegarem — czekają na wysłanie, przekreślona — brak internetu (zmiany są na urządzeniu i wyślą się same).
- Plakietka **Udostępniony** — projekt ma link do podglądu (rozdział „23 Udostępnianie linkiem”). Kliknięcie plakietki otwiera okno linku.
- Projekty udostępnione Ci przez innych mają plakietkę z nazwą właściciela i dopisek „Możesz edytować” albo „Możesz oglądać”. Filtry **Wszystkie**, **Moje** i **Udostępnione mi** pojawiają się, gdy masz takie projekty.
- **Zaproszenia** z liczbą — zaproszenia do cudzych projektów czekające na odpowiedź (rozdział „24.3 Przyjmowanie zaproszenia”).

![Lista projektów](https://makietka.app/img/instrukcja/projekty.png)

### 2.2 Nowy projekt

**Nowy projekt** pyta o nazwę, format strony (A4, A5, A6, B5, kwadrat albo **Własny** w mm), orientację i:

| Pole | Co ustawia |
|---|---|
| **Spad** | Pas za krawędzią strony, który drukarnia odcina — zwykle 3 mm (rozdział „12.1 Linie na stronie”). |
| **Marginesy** | Bezpieczny obszar na teksty, w mm. |
| **Układ stron** | **Pojedyncze strony** albo **Rozkładówki (lewa + prawa)**, jak w książce. |

Wszystko zmienisz później w ustawieniach sekcji (rozdział „10.4 Ustawienia sekcji”).

**Zacznij od**: **Pustej strony** albo **Gotowego szablonu**. **Gotowego szablonu** pokazuje od razu w tym oknie szablony **całych projektów** — zestawy sekcji z ustawieniami, gotowe do druku i do makiety 3D:

| Szablon | Sekcje |
|---|---|
| **Książka w twardej oprawie** | okładka twarda, wyklejka przednia, blok, wyklejka tylna |
| **Książka w twardej oprawie z obwolutą** | jak wyżej i obwoluta ze skrzydełkami |
| **Książka w miękkiej oprawie** | okładka miękka klejona, blok |
| **Broszura zeszytowa** | okładka zeszytowa, środek (krotność 4) |
| **Planer tygodniowy w twardej oprawie**, **Planer dzienny w miękkiej oprawie** | okładka, (wyklejki), kalendarz w bloku |
| **Album ze zdjęciami w twardej oprawie** | okładka twarda, wyklejki, rozkładówki na zdjęcia |
| **Kalendarz ścienny z plecami** | 12 miesięcy z okładką, plecy (karton) |

Kliknij szablon: zobaczysz pierwsze strony każdej sekcji i wybierzesz **Format**, **Stron bloku** i **Krotność stron (składka)** — domyślnie po 16 stron; liczba stron bloku jest zawsze jej wielokrotnością. **Kolory** — marka albo paleta. **Utwórz projekt z tym szablonem** tworzy cały projekt. Pola formatu i układu są wtedy ukryte — daje je szablon.

Szablony **sekcji** (kalendarz, planer, zaproszenie, rozdział…) to co innego: wstawiasz je do istniejącego projektu w edytorze (rozdział „10.10 Gotowe sekcje (szablony dokumentów)”).

![Nowy projekt](https://makietka.app/img/instrukcja/nowy-projekt.png)

### 2.3 Menu projektu

**⋯** na karcie projektu: **Podgląd** (od razu, bez edytora, rozdział „19 Podgląd”), **Zmień nazwę**, **Duplikuj** (np. kalendarz na kolejny rok), **Eksportuj do pliku (.makietka)** (rozdział „2.6 Plik projektu”), **Współpraca…** (rozdział „24 Współpraca”) i **Usuń projekt**. W projekcie innej osoby zamiast duplikowania i usuwania są **Zrób własną kopię** i **Opuść projekt** (rozdział „24.6 Opuszczanie projektu i kopia”).

![Menu projektu](https://makietka.app/img/instrukcja/menu.png)

### 2.4 Zapis

Nie ma przycisku „Zapisz” — każda zmiana zapisuje się sama, najpierw na urządzeniu, a po chwili na koncie. Bez internetu zmiany czekają na urządzeniu i wyślą się same po powrocie sieci. Stan zapisu pokazuje chmurka obok nazwy projektu (rozdział „2.1 Lista projektów”). Zmiana zrobiona tuż przed zamknięciem karty też zostaje: zapisuje się na urządzeniu i trafia na konto przy następnym otwarciu projektu. Na koncie zapisują się tylko strony, które się zmieniły, a Makietka nie przelicza przy każdym zapisie elementów, których nikt nie zmieniał – dlatego zapis dużego projektu nie spowalnia pracy, także na telefonie.

### 2.5 Kilka urządzeń i cofanie

Ten sam projekt możesz mieć otwarty na kilku urządzeniach albo w kilku kartach. Zmiana zrobiona na jednym pojawia się na drugim po chwili, bez odświeżania.

Nowa wersja Makietki włącza się sama i od razu, gdy jest internet (w otwartej karcie najpóźniej po ok. 2 minutach) – także w otwartym projekcie: zmiany zapisują się najpierw, a projekt otwiera się potem w tym samym miejscu (z historią cofania). W trakcie pisania tekstu czeka, aż skończysz (najwyżej 20 sekund). Bez internetu działa wersja zapisana na urządzeniu. Numer wersji widać w **Ustawieniach**, pod listą działów.

Gdy projekt zmieniono w dwóch miejscach naraz, aplikacja **łączy zmiany element po elemencie**: gdy na jednym urządzeniu przesuniesz zdjęcie, a na drugim poprawisz tytuł, zostaną obie zmiany. Pyta tylko wtedy, gdy ten sam element zmieniono w obu miejscach: okno „To samo zmieniono na dwóch urządzeniach” pokazuje każdy taki element z wyborem **Z tego urządzenia** albo **Z konta** (zaznaczona jest wersja z konta). **Wszędzie wersja z konta** wybiera ją dla wszystkich, **Zastosuj** zatwierdza.

**Cofnij** (`Ctrl`+`Z`) i **Ponów** (`Ctrl`+`Shift`+`Z`) obejmują cały projekt: elementy, strony, sekcje, wzorce, style, dane i serie. Historia sięga 80 kroków i zostaje po zamknięciu projektu — na tym samym urządzeniu. Cofanie zdejmuje tylko zmiany zrobione na tym urządzeniu; zmiany innych osób i AI zostają.

### 2.6 Plik projektu

- **Eksportuj do pliku (.makietka)** (menu **⋯** na karcie) zapisuje cały projekt, z obrazami i czcionkami, do pliku `.makietka` — to kopia zapasowa albo sposób na przekazanie projektu.
- **Importuj z pliku** obok **Nowy projekt** wczytuje projekt z pliku `.makietka` (na wąskim ekranie to sama ikona strzałki). Tak samo otworzysz projekt z **InDesigna** (`.idml` – w InDesignie: Plik → Zapisz jako → InDesign Markup) i ze **Scribusa** (`.sla`): powstaje nowy projekt ze stronami (sekcja na każdy format strony, spad i marginesy z pliku), ramkami tekstu z formatowaniem (połączone ramki dalej przelewają tekst), kształtami w kolorach (CMYK przeliczony na RGB) i obrazami zapisanymi w pliku. Obrazy, które w InDesignie czy Scribusie są tylko podlinkowane, wczytasz razem z projektem w pliku ZIP (w InDesignie: Plik → Pakiet; w Scribusie: Plik → Zbierz do wydruku) – bez nich w ich miejscu stoją szare pola z nazwą pliku. Pola korespondencji seryjnej InDesigna i Affinity (`<<imie>>`) oraz Worda i Publishera (`«imie»`) stają się polami Makietki (`{imie}`) – zostaje tylko wczytać dane (rozdział „14 Tabele danych”). Działa to też z plikami **Microsoft Publishera** (`.pub`, wersje 2002–2019 – Microsoft wycofał Publishera w październiku 2026): strony w formacie z pliku, ramki tekstu na swoich miejscach z czcionką, wielkością, pogrubieniem, kursywą, podkreśleniem i wyrównaniem, ramki połączone jako przelewany tekst, elementy stron wzorcowych pod treścią, zdjęcia (JPEG, PNG, GIF), kolorowe tła ramek i proste kształty. Obrazy w starym formacie Windows (WMF, EMF) przeglądarka nie wyświetla – w ich miejscu są szare pola. Starsze pliki (Publisher 98/2000) trzeba najpierw zapisać w nowszej wersji. Po wczytaniu okno **„Co przeszło z programu…”** mówi, co uproszczono: gradient zamieniony na jeden kolor, cień i inne efekty pominięte, obrócony obraz wstawiony bez obrotu, tabela z IDML jako tekst z tabulatorami, tekst na ścieżce i tabela Scribusa jako szare pole, brakujące obrazy, style akapitu jako zwykłe formatowanie. **Pokaż** otwiera stronę z pierwszym takim elementem. Uproszczone elementy mają oznaczenie i pojawiają się w **Sprawdź przed drukiem** jako „Z importu: …” – przycisk **Sprawdzone** zdejmuje oznaczenie, gdy element jest już poprawiony. Formatowanie fragmentów (np. pogrubione pole `<<imie>>`) zostaje także przy polach scalania.
- Zainstalowana aplikacja na komputerze otwiera pliki `.makietka` dwuklikiem (rozdział „28.4 Instalacja aplikacji”).

**Tekst z innych programów i do nich.** W edytorze, menu **⋯** → **Inne formaty i import…**:

- **Wstaw tekst z pliku (Word, ODT, Markdown)…** — plik `.docx` (Word), `.odt` (LibreOffice, OpenOffice), `.md` (Markdown) albo `.txt` trafia do jednej ramki na bieżącej stronie, w marginesach, z włączonym **Dokładaj strony**: tekst sam rozkłada się na tyle stron, ile trzeba. Nagłówki zostają nagłówkami (większe, pogrubione), rozdziały (nagłówek 1) zaczynają się od nowej strony, a pogrubienia, kursywy i podkreślenia fragmentów zostają. Tabele wchodzą jako wiersze z tabulatorami; obrazy i przypisy z pliku trzeba wstawić osobno — aplikacja powie, ile ich było.
- **Zapisz tekst jako Word (.docx)** i **Zapisz jako e-book (EPUB)** — sama treść stron w kolejności czytania (bez okładki), z nagłówkami i formatowaniem fragmentów; e-book ma spis treści i rozdział w osobnym pliku. Układ stron i obrazy zostają w Makietce.
- **Zapisz dla Scribusa (.sla)** — cały projekt z układem stron do darmowego programu do składu Scribus (1.5 i 1.6): strony w kolejności druku, ze spadem i marginesami, serie rozwinięte i dane podstawione. Teksty są zwykłymi ramkami tekstowymi Scribusa (czcionka, wielkość, kolor, pogrubienie, kursywa, podkreślenie, wyrównanie, akapity) — można je dalej poprawiać; prostokąty, elipsy, wielokąty, linie i ścieżki są kształtami z kolorami; zdjęcia, tabele, kalendarze, grupy i elementy z cieniem lub przezroczystością wchodzą jako obrazy (300 dpi) zapisane w samym pliku. Czcionki trzeba mieć zainstalowane w systemie — aplikacja podaje, których plik używa. Linie wykrojnika nie przechodzą (są w pliku dla plotera).
- **Zapisz dla InDesigna (.idml)** — to samo w formacie IDML, który otwiera Adobe InDesign (CS4 i nowsze), a także Affinity Publisher i QuarkXPress: ramki tekstowe z formatowaniem, kształty z kolorami, reszta jako obrazy osadzone w pliku. Każda strona jest osobną stroną dokumentu (bez łączenia w rozkładówki); marginesy i spad zostają.
- **Zapisz dla Worda z układem stron (.docx)** — strony projektu jako strony dokumentu Worda: ramki tekstu (pola tekstowe) z czcionką, kolorem, wyrównaniem i interlinią, kształty i obrazy na swoich miejscach, tło strony; tabele, kalendarze i elementy z efektami jako obrazy. Taki plik otwiera też LibreOffice (Writer).
- **Zapisz strony jako SVG (Inkscape, Illustrator)** — każda strona jako plik SVG w milimetrach (ZIP) – do Inkscape'a, Illustratora, Corela, Affinity albo LibreOffice Draw.
- **Co przejdzie, a co nie.** Przed pobraniem pliku dla Scribusa, InDesigna i Worda okno **„Co przejdzie do programu…”** wylicza, co wejdzie bez zmian, co **zamieni się w obraz** (wygląda tak samo, ale nie da się go edytować: tabele, kalendarze, wykresy, kody, grupy, elementy z cieniem, przezroczystością, gradientem, linią przerywaną, tekst po łuku), co zostanie **uproszczone** (serie rozwinięte w gotowe strony, wzorce wtopione w strony, style jako zwykłe formatowanie, połączone ramki rozdzielone, Pantone jako RGB), czego **nie przeniesiemy** (linki, przypisy, inicjały, linie wykrojnika) i co trzeba **zrobić w programie** (zainstalować czcionki, włączyć dzielenie wyrazów). Przy każdej pozycji są numery stron, a **Pokaż** zamyka okno bez pobierania i zaznacza pierwszy taki element – można go poprawić i zapisać jeszcze raz. **Pobierz** zapisuje plik.
- **Seria dla innego programu (szablon + dane)…** — korespondencja seryjna poza Makietką. Strony projektu są raz (bez powielania), z polami w miejscu danych, a obok dane z tabeli serii. Do wyboru: - **InDesign / Affinity Publisher** – szablon IDML ze znacznikami `<<imie>>`, `dane.csv` i folder `obrazy/` (kolumna obrazów ma nazwę z `@`, np. `@zdjecie`, i ścieżki do plików – tak czyta je „Scalanie danych”); - **Scribus** – szablon SLA ze zmiennymi `%VAR_imie%` dla wtyczki ScribusGenerator i `dane.csv`; - **Word / Publisher** – tekst w DOCX z prawdziwymi polami scalania i `dane.xlsx` (Korespondencja → Wybierz adresatów → Użyj istniejącej listy). Pola dokumentu (`{nr}`, `{sekcja}`…) są już policzone. Plik `CZYTAJ-MNIE.txt` w paczce mówi krok po kroku, co dalej, a na końcu ma ten sam opis „co i jak się przeniosło”. W drugą stronę: tekst z Worda z polami scalania (Wstaw tekst z pliku) przychodzi z polami `{imie}`.

## 3. Ekran edytora

Gdzie co jest w edytorze — paski, panele i menu.

### 3.1 Układ ekranu

Projekt otwiera się w edytorze. Ekran ma pięć części:

- **górny pasek** — nawigacja, cofanie, okna projektu i menu **⋯** (rozdział „3.2 Górny pasek”, „3.3 Menu ⋯”),
- **panel stron** z lewej — miniatury stron pogrupowane w sekcje (rozdział „10.1 Panel stron”),
- **strona** pośrodku, a nad nią pasek wstawiania (rozdział „3.4 Pasek wstawiania”),
- **prawa kolumna** — zakładki Właściwości i Warstwy (rozdział „3.5 Właściwości i warstwy”, „9 Warstwy”),
- **prawy dolny róg** — linie pomocnicze, ostrzeżenia, menu widoku i powiększenie (rozdział „3.6 Prawy dolny róg i menu widoku”).

Najechanie myszą na przycisk pokazuje jego nazwę i skrót klawiszowy.

![Edytor](https://makietka.app/img/instrukcja/edytor.png)

### 3.2 Górny pasek

![Górny pasek](https://makietka.app/img/instrukcja/k-pasek-gorny.png)

Od lewej: **Projekty**, **nazwa projektu** (kliknij, żeby ją zmienić) ze stanem zapisu (rozdział „2.4 Zapis”), **Cofnij** i **Ponów** (rozdział „2.5 Kilka urządzeń i cofanie”), **Wzorce** (rozdział „11 Wzorce stron”), **Dane** (rozdział „14 Tabele danych”), **Podgląd** (rozdział „19 Podgląd”), **format** sekcji, np. „A5” — otwiera ustawienia sekcji (rozdział „10.4 Ustawienia sekcji”), **Komentarze** (rozdział „24.7 Komentarze”), lupa **Znajdź i zamień** (rozdział „5.15 Znajdź i zamień”) i **⋯** (rozdział „3.3 Menu ⋯”).

Napisy obok ikon pojawiają się, gdy jest na nie miejsce — zmienisz to w menu widoku: **Napisy na górnym pasku** (rozdział „3.6 Prawy dolny róg i menu widoku”). Na wąskim telefonie **Wzorce**, **Dane**, **Komentarze** i lupa są w menu **⋯**.

### 3.3 Menu ⋯

![Menu ⋯](https://makietka.app/img/instrukcja/k-menu-wiecej.png)

Pozycje są w grupach:

| Grupa | Pozycje |
|---|---|
| Szukanie i uwagi | **Znajdź i zamień…** (rozdział „5.15 Znajdź i zamień”), **Komentarze** (rozdział „24.7 Komentarze”). |
| Zasoby projektu | **Obrazy projektu…** (rozdział „7.5 Okno Obrazy projektu”), **Czcionki projektu…** (rozdział „5.8 Czcionki”), **Kolory projektu…** — kolory projektu i sekcji, kolory dodatkowe, wykończenia (rozdział „22.1 Kolory dodatkowe”, „22.5 Kolory projektu i druk kolorów — dla całości albo dla sekcji”); na telefonie też **Wzorce stron…** i **Dane…**. |
| Format i marka | **Zmień format projektu…** (rozdział „10.9 Zmiana formatu ze skalowaniem”), **Zastosuj markę do projektu…** (rozdział „27.9 Zestaw marki”). |
| Druk i eksport | **Sprawdź przed drukiem** (rozdział „20 Sprawdź przed drukiem”), **Eksportuj do PDF…** (rozdział „21 Eksport do PDF i PNG”), **Drukuj w domu…** (rozdział „21.8 Drukuj w domu”), **Inne formaty i import…** — jedno podmenu: PNG bieżącej strony (rozdział „21.5 Strona jako PNG”), Word, EPUB, InDesign, Scribus, SVG, plik dla plotera, seria dla innego programu, specyfikacja dla drukarni i wstawianie tekstu z pliku (rozdział „1 Makietka w skrócie”). |
| Pozostałe | **Współpraca…** (rozdział „24 Współpraca”) i przełącznik motywu (rozdział „27.4 Motyw”). |

### 3.4 Pasek wstawiania

Pasek nad stroną wstawia nowe elementy (rozdział „4.1 Wstawianie”).

![Pasek wstawiania](https://makietka.app/img/instrukcja/k-wstaw.png)

| Przycisk | Klawisz | Co wstawia |
|---|---|---|
| **Tekst** | `T` | Ramkę tekstu (rozdział „5 Tekst”). |
| **Kształty ▾** | `R` `E` `P` `L` `B` `N` | Menu: **Prostokąt**, **Elipsa** (albo koło), **Wielokąt albo gwiazda** (najpierw wybór kształtu), **Linia** (rozdział „6.1 Prostokąt, elipsa i wielokąt”, „6.2 Linia”), **Rysowanie odręczne** (rozdział „6.3 Rysowanie odręczne”) i **Pióro** – kształt z punktów i łuków (rozdział „6.4 Pióro i edycja punktów”). Gdy rysowanie albo pióro działa, przycisk ma jego ikonę – kliknięcie kończy narzędzie. |
| **Obraz** | — | Zdjęcie albo grafikę (rozdział „7.1 Wstawianie obrazu”). |
| **AI ▾** | — | Menu AI: obraz z opisu, poprawa obrazu w ramce, poprawa i tłumaczenie tekstu, kolumna danych (rozdział „5.17 Tekst AI: poprawianie i tłumaczenie”, „7.11 Obraz AI”, „14.6 Wypełnij kolumnę z AI”); w komiksie też scenariusz i kadry (rozdział „10.13 Komiks”); cofnięcie zmian AI (rozdział „25.9 Cofnięcie zmian AI”). |
| **Tabela** | — | Tabelę z wierszami i kolumnami (rozdział „8 Tabela”). |
| **Biblioteka** | — | Gotowe elementy: kształty, ramki, ozdobniki, planery, kalendarze, wykresy i inne (rozdział „4.8 Biblioteka”). |
| **Komentarz** | — | Komentarz przypięty do miejsca na stronie albo do zaznaczonego elementu (rozdział „24.7 Komentarze”). |

Podpisy pod ikonami włączysz w menu widoku: **Podpisy narzędzi** (rozdział „3.6 Prawy dolny róg i menu widoku”).

Skróty klawiszowe kształtów działają bez otwierania menu. Rozmowę z AI otwiera osobny przycisk **Asystent AI** na górnym pasku, obok **Podgląd** (rozdział „25.6 Asystent AI w Makietce (własny klucz)”).

**Na telefonie** **Komentarz** i **Kopiuj wygląd** (rozdział „4.13 Kopiuj wygląd (malarz formatów)”) są pod **⋯** na końcu paska, a **Asystent AI** – w menu **AI ▾**. Gdy jedno z narzędzi spod **⋯** działa, **⋯** pokazuje jego ikonę; stuknięcie kończy narzędzie.

![Menu ⋯ paska wstawiania na telefonie](https://makietka.app/img/instrukcja/k-wstaw-telefon.png)

### 3.5 Właściwości i warstwy

Prawa kolumna ma u góry dwie zakładki: **Właściwości** i **Warstwy** (rozdział „9 Warstwy”), przełączane kliknięciem albo `F7`. Nagłówek właściwości mówi, czego dotyczą ustawienia:

| Nagłówek | Kiedy | Co ustawiasz |
|---|---|---|
| **Zaznaczony element** · rodzaj (np. „Tekst”) | Jest zaznaczony element. | Wygląd i położenie tego elementu. |
| **Ustawienia narzędzia** · nazwa (np. „Rysowanie”) | Włączone jest narzędzie, np. rysowanie odręczne. Nagłówek ma wtedy tło w kolorze akcentu. | Jak będą wyglądać następne elementy — „Tak będą wyglądać następne linie.” |
| **Nic nie jest zaznaczone** · „Strona” | Nic nie jest zaznaczone. | Ustawienia otwartej strony (rozdział „10.3 Właściwości strony”). |

Przy zaznaczonym elemencie w nagłówku są **Kopiuj do schowka**, **Duplikuj**, **Kopiuj wygląd** (rozdział „4.13 Kopiuj wygląd (malarz formatów)”), **Zapisz w bibliotece** (rozdział „4.8 Biblioteka”) i **Usuń**. **Ostrzeżenia** otwiera przycisk z trójkątem obok powiększenia (rozdział „12.2 Ostrzeżenia”).

![Ustawienia narzędzia: rysowanie](https://makietka.app/img/instrukcja/k-rysowanie.png)

Na telefonie te panele otwierają przyciski na dole ekranu (rozdział „28.2 Edytor na telefonie”).

![Właściwości zaznaczonego tekstu](https://makietka.app/img/instrukcja/wlasciwosci.png)

### 3.6 Prawy dolny róg i menu widoku

![Prawy dolny róg](https://makietka.app/img/instrukcja/k-widok.png)

- **dwie kartki** — tylko w sekcji z rozkładówkami: cała rozkładówka albo jedna strona (rozdział „10.5 Rozkładówki”),
- przycisk **linii pomocniczych** (`W`) — pokazuje albo chowa marginesy, spad, grzbiet i prowadnice (rozdział „12.1 Linie na stronie”),
- przycisk **Ostrzeżenia** (trójkąt, `F8`) — liczba uwag na stronie; otwiera okienko ostrzeżeń (rozdział „12.2 Ostrzeżenia”),
- **Widok** (ikona kratki) — menu widoku,
- **−**, procent, **+** — powiększenie (rozdział „12.6 Powiększenie”).

Menu widoku:

| Pozycja | Co robi |
|---|---|
| **Siatka**, **Przyciągaj do siatki**, **Krok siatki** | Siatka co zadany krok w mm (rozdział „12.3 Siatka”). |
| **Siatka linii bazowych** | Linie bazowe z ustawień sekcji (rozdział „5.13 Siatka linii bazowych”). |
| **Przyciągaj do elementów i pokazuj odległości** | Różowe linie i odległości w mm przy przesuwaniu (rozdział „12.5 Przyciąganie i odległości”). |
| **Linijki** | Linijki w mm nad stroną i z lewej (rozdział „12.4 Linijki i prowadnice”). |
| **Zablokuj prowadnice**, **Usuń prowadnice z tej strony** | Ochrona i sprzątanie prowadnic (rozdział „12.4 Linijki i prowadnice”). |
| **W rozkładówkach pokazuj jedną stronę** | To samo co przycisk z dwiema kartkami (rozdział „10.5 Rozkładówki”). |
| **Sprawdzaj pisownię** | Falista czerwona linia pod słowami spoza słownika i część **Pisownia** w panelu tekstu (rozdział „5.16 Sprawdzanie pisowni”). |
| **Pokaż uszlachetnienia** | Efekt lakieru, folii, tłoczenia i bieli na stronie; wyłączony — zwykły widok (rozdział „22.3 Widok uszlachetnień”). |
| **Podpisy narzędzi** | Podpisy pod ikonami paska wstawiania. |
| **Napisy na górnym pasku** | **Auto** — gdy się mieszczą, **Zawsze**, **Nigdy**. |

Ustawienia widoku dotyczą tylko tego urządzenia.

![Menu widoku](https://makietka.app/img/instrukcja/k-menu-widoku.png)

## 4. Elementy na stronie

Wszystko, co stoi na stronie, to element: tu jest to, co wspólne dla wszystkich — zaznaczanie, przesuwanie, grupy, gotowe elementy z Biblioteki.

### 4.1 Wstawianie

Kliknij narzędzie na pasku wstawiania (rozdział „3.4 Pasek wstawiania”) — element pojawi się na środku widoku i będzie zaznaczony. Obraz możesz też przeciągnąć z dysku na stronę albo wkleić ze schowka (`Ctrl`+`V`).

Elementy wzorców (rozdział „11 Wzorce stron”) widać na stronie, ale nie da się ich tu zaznaczyć — zmieniasz je we wzorcu.

![Wstawiony tekst](https://makietka.app/img/instrukcja/wstawianie.png)

### 4.2 Zaznaczanie

- **Kliknięcie** zaznacza element.
- `Shift` + kliknięcie dodaje element do zaznaczenia albo go z niego usuwa.
- **Przeciągnięcie ramki** od pustego miejsca strony zaznacza elementy, których dotknie.
- `Ctrl`+`A` zaznacza wszystkie elementy strony.
- Element leżący pod innym zaznaczysz na liście warstw (rozdział „9 Warstwy”).
- **Kliknięcie dwa razy**: w tekście — pisanie, w grupie — wejście do grupy, w komórce tabeli — pisanie w komórce, w kształcie z pióra — edycja punktów, w obrazie — kadrowanie.
- `Esc` zdejmuje zaznaczenie.

### 4.3 Przesuwanie, rozmiar i obrót

- **Przeciągnij** element, żeby go przesunąć. Strzałki przesuwają o 1 mm, z `Shift` — o 10 mm.
- **Kółka w rogach i na bokach** zmieniają rozmiar, **kółko nad elementem** obraca.
- `Shift` przy przeciąganiu — tylko w poziomie albo w pionie; przy obracaniu — co 15°.
- `Alt` przy przeciąganiu — przeciągasz kopię.

Dokładne wartości wpiszesz we właściwościach, w części **Położenie i rozmiar (mm)**:

| Pole | Znaczenie |
|---|---|
| **X**, **Y** | Lewy górny róg elementu, w mm od lewego górnego rogu strony (bez spadu). |
| **Szerokość**, **Wysokość** | Rozmiar w mm. Kłódka między nimi zachowuje proporcje. |
| **Obrót** | Kąt w stopniach. |

Przy kilku zaznaczonych elementach liczby dotyczą ich wspólnej ramki.

### 4.4 Wyrównywanie i równe odstępy

Część **Wyrównaj** we właściwościach:

- **jeden element** — wyrównanie do marginesów strony: do lewej, do środka, do prawej, do góry, do środka w pionie, do dołu,
- **kilka elementów** — wyrównanie do siebie,
- **trzy i więcej** — dodatkowo **Rozłóż równo** w poziomie i w pionie: równe odstępy między elementami.

Przy przesuwaniu element „przykleja się” do krawędzi i środków innych elementów, a strzałki podają odległości w mm (rozdział „12.5 Przyciąganie i odległości”).

![Wyrównywanie kilku elementów](https://makietka.app/img/instrukcja/wyrownanie.png)

### 4.5 Grupy

Zaznacz kilka elementów i wybierz **Zgrupuj** (`Ctrl`+`G`). Grupa przesuwa się, skaluje i obraca jak jeden element. **Rozgrupuj** (`Ctrl`+`Shift`+`G`) rozdziela ją z powrotem.

**Element grupy bez rozgrupowywania:** kliknij grupę dwa razy — grupa się otworzy (pomarańczowa przerywana ramka), a element pod kursorem będzie zaznaczony. Możesz go przesunąć, zmienić we właściwościach albo pisać w nim. Kliknięcie innego elementu grupy zaznacza tamten, `Shift` dodaje kolejne. `Esc`, kliknięcie poza grupą albo **Wróć do całej grupy** ją zamyka.

- W otwartej grupie **Duplikuj** zostawia kopię w grupie, a **Usuń** usuwa tylko zaznaczony element.
- Grupa w grupie otwiera się kolejnym podwójnym kliknięciem; `Esc` wraca o poziom wyżej.

### 4.6 Kolejność, blokada i schowek

- Część **Kolejność**: **Na wierzch**, **Wyżej**, **Niżej**, **Na spód**. To samo zrobisz przeciąganiem na liście warstw (rozdział „9 Warstwy”).
- Część **Inne**: - **Krycie** — przezroczystość elementu w %, - **Zablokuj położenie i rozmiar** — elementu nie przesuniesz przypadkiem; kolor i tekst zmienisz dalej, - **Wycisz ostrzeżenia dla tego obiektu** — np. dla tła, które celowo wychodzi na spad, - **Nazwa** — nazwa elementu na liście warstw.
- **Kopiuj do schowka** i `Ctrl`+`V` na innej stronie wklejają element w to samo miejsce. We właściwościach strony jest też **Wklej skopiowane elementy**.
- **Między projektami**: skopiowany element czeka w schowku tego urządzenia — otwórz inny projekt i wklej (`Ctrl`+`V` albo **Wklej skopiowane elementy**). Obrazy elementu trafiają do obrazów nowego projektu. Schowek przetrwa przejście do innego projektu, przeładowanie i drugą kartę.
- **Strony i sekcje** do innego projektu: menu strony (⋯ na miniaturze) → **Kopiuj do schowka (także do innego projektu)**, menu sekcji → **Kopiuj sekcję do schowka**. W drugim projekcie: menu strony → **Wklej strony ze schowka** (za tą stroną, w jej sekcji) albo menu sekcji → **Wklej sekcję ze schowka** (za tą sekcją). Razem ze stronami przechodzą ich obrazy, wzorce, serie z tabelami danych i style tekstu. Pozycja w menu mówi, co jest w schowku i z którego projektu. Okładki nie wkleisz do projektu, który już ma okładkę — wklej wtedy same strony.

### 4.7 Cień

Część **Cień** działa dla każdego elementu:

**Cień pod elementem** włącza cień. Ustawisz jego kolor, **Siłę**, przesunięcie **W prawo** i **W dół** w mm (ujemne — w lewo albo w górę) i **Rozmycie** krawędzi w mm.

### 4.8 Biblioteka

Biblioteka to gotowe elementy do wstawienia: kształty, ramki, ozdobniki, planery, kalendarze, wykresy i Twoje własne elementy. Otwiera ją **Biblioteka** na pasku wstawiania.

![Biblioteka obok strony](https://makietka.app/img/instrukcja/k-biblioteka.png)

1. Wybierz kategorię u góry albo wpisz słowo w pole **Szukaj** – szukanie przegląda wszystkie kategorie naraz.
2. Kliknij element – stanie na środku bieżącej strony. Na komputerze możesz też przeciągnąć kafelek na stronę: element stanie tam, gdzie go upuścisz.
3. Resztę ustawisz w panelu właściwości, jak przy każdym elemencie.

| Kategoria | Co w niej jest |
|---|---|
| **Moje elementy** | Elementy zapisane przez Ciebie – na koncie, w każdym projekcie (niżej). |
| **Gotowe sekcje** | Całe dokumenty: kalendarze, planery, notesy, zaproszenia, dyplomy, wizytówki, ulotki, menu, rozdziały książki… Kafelek otwiera okno gotowych sekcji na tym szablonie (rozdział „10.10 Gotowe sekcje (szablony dokumentów)”). |
| **Ikony** | 260 ikon liniowych w jednym stylu, w grupach: **Kontakt**, **Czas i kalendarz**, **Pogoda**, **Jedzenie**, **Podróże**, **Szkoła i nauka**, **Wiara** (krzyż, gołębica, ryba, świeca, dłonie złożone, Biblia, kielich, różaniec…), **Zdrowie**, **Finanse**, **Dom**, **Natura**, **Technologia**, **Strzałki**. Kolor i grubość linii zmienisz w części **Obrys**; przy powiększaniu linia rośnie razem z ikoną. |
| **Ilustracje** | Rysunki liniowe do przekolorowania: góry, las, żaglówka, latarnia, dom z drzewem, kościół na wzgórzu, kawa i książka, świeca z księgą, monstera, gałązka, kaktus, ptaki, motyl, kot, snop zboża, winorośl, gołębica z gałązką, dłonie z sercem, krzyż na wzgórzu, księżyc, miasto, rower, prezent. |
| **Kształty** | Ponad 200 kształtów w grupach: **Podstawowe** (koło, kwadrat, owale, trójkąty, łuki, pierścień, sześcian, walec…), **Wielokąty** (także zaokrąglone, plaster miodu), **Gwiazdy i odznaki** (gwiazdy, pieczęcie, medal, zębatka, odznaki promocyjne), **Serca i natura** (serca, kwiaty, liście, chmury, góry, fala, płomień, tęcza, zwierzęta…), **Symbole i ikony** (dom, telefon, korona, puchar, kłódka, osoba, laptop, klucz, puzzel, mapa…), **Okolicznościowe** (prezent, balon, choinka, bombka, tort, pisanka, bałwanek…), **Znaki** (plus, minus, procent, pytajnik, ptaszek, pola wyboru…). |
| **Strzałki i dymki** | Strzałki w każdą stronę, na skos, zakręcone, z kolanem, łukiem, faliste, wymiany, rozgałęzione; szewrony; dymki z każdej strony, okrągłe, owalne, myśli, chmurka, krzyku, dwa dymki. |
| **Ramki** | Ponad 60 ramek w grupach: **Proste**, **Zaokrąglone**, **Podwójne i przerywane** (przerywana, kropkowana, kreska – kropka – to sam obrys), **Ozdobne**, **Z miejscem na tytuł**, **W kształcie** (serce, owal, koło, chmurka, ośmiokąt, łuk, gwiazda…), **Na zdjęcie** (pola w kształcie koła, serca, łuku, chmurki… – wstaw do nich obraz, a także odbitka, slajd, klatka filmu), **Kartki i notatki**, **Obramowania stron** (wstawiają się od razu na całą stronę). |
| **Ozdobniki** | Wstęgi i banery, narożniki (pojedyncze i komplety czterech), rozety i ornamenty (mandala, róża wiatrów, lilia, medalion…). |
| **Linie i separatory** | Linia ciągła, cienka, gruba, przerywana, kropkowana, kreska – kropka, podwójna i pionowa; separatory ozdobne (fala, zygzak, z kropką, kółkiem, gwiazdką, kwiatkiem, rombami, zawijasy, pętelki, listki…). Rodzaj i grubość zmienisz potem w części **Linia** (rozdział „6.2 Linia”). |
| **Etykiety i plakietki** | Etykiety zaokrąglone, ze ściętymi rogami, owalne, z obwódką, faliste, ząbkowane, na słoik, herbowe, cenówka, metka, plakietka, pieczątka, znaczek pocztowy, tabliczka — w środek wstaw tekst. |
| **Okolicznościowe** | Zestawy w jednym stylu na **Boże Narodzenie**, **Wielkanoc**, **urodziny**, **ślub**, **chrzest**, **Pierwszą Komunię** i **szkołę**: nagłówek z życzeniami, ramka, szlaczek i gotowa kartka. |
| **Tła i wzory** | **Wzory na całą stronę** (paski, kropki, groszki, kratka, krata, jodełka, fale, zygzak, romby, gwiazdki, kwiatki, plaster miodu, łuski, trójkąty, krzyżyki, koła, raster komiksowy, linie ruchu), **Tekstury papieru** (płótno lniane, karton, papier pakowy, czerpany, w linie z marginesem, milimetrowy), **Przejścia kolorów** i **Plamy i akwarela**. Wzory, tekstury i przejścia wstawiają się na całą stronę ze spadem, pod treść; wzór to jeden wektorowy element na tle – kolory zmienisz po otwarciu grupy (dwuklik). Przy zaznaczonym kształcie wzór może go wypełnić (rozdział „6.5 Wypełnienie”). |
| **Kalendarze** | Kalendarz miesiąca: zwykły, z miejscem na notatki, z numerami tygodni (rozdział „4.9 Kalendarz miesiąca”). |
| **Planer** | Gotowe tabele do planerów i notesów: lista zadań, tracker nawyków, plan tygodnia, plan dnia (godziny), notatki w linie, siatka dni tygodnia, lista zakupów, cele, budżet, kontakty, plan lekcji; **Plany**: kalendarz roczny (12 miesięcy na stronie), plan miesiąca, tydzień w kolumnach i z priorytetami, plan posiłków; **Trackery**: nastrój, woda, czytanie, dziennik modlitwy; **Listy i budżet**: lista życzeń, budżet miesięczny; do tego siatki do notatek: kratka, kropki, linie (co 5 mm), papier milimetrowy, siatka izometryczna. Pola wyboru są w **Kształtach → Znaki**. |
| **Formularze do druku** | Data i podpis, kratki na litery, pola na dane, odcinek do odcięcia z nożyczkami, pola wyboru, skala ocen 1–5, pole na uwagi, kupon, zgoda z podpisem; tabelka zamówienia i lista obecności (zwykłe tabele). |
| **Wykresy** | Słupkowy, poziomy, liniowy, kołowy i pierścieniowy z tabeli danych (rozdział „4.10 Wykres”). |
| **Infografiki** | Oś czasu pozioma i pionowa, kroki i strzałki procesu, liczby i statystyki, porównanie, drzewo, piramida, cykl, paski postępu, ocena gwiazdkami, lejek, mapa myśli, macierz 2 × 2. |
| **Kolaże zdjęć** | Gotowe układy 2–9 pól na zdjęcia (rozdział „4.11 Kolaż zdjęć”). |
| **Teksty** | Gotowe napisy po łuku, w okręgu (pieczęć), falisty baner, flaga, wypukły tytuł (rozdział „5.14 Tekst po łuku, okręgu i ścieżce; wyginanie”). |
| **Nagłówki i tytuły** | Tytuł z podtytułem, tytuł między liniami, numer rozdziału, inicjał z akapitem, cytat z autorem, pieczątki, wstęga z napisem, tytuł na pasku, odręczny, z dwóch krojów, z etykietą, w narożnikach, nagłówek strony, tytuł z datą. |
| **Bloki treści** | Ramki **Uwaga**, **Wskazówka**, **Ciekawostka**, **Ważne**, cytat wyróżniony, werset, lista z ikonami i numerowana, kolumna boczna, stopka redakcyjna, notka o autorze (z polem na zdjęcie), kontakt, pytanie i odpowiedź, „Do zapamiętania”. |
| **Układy stron** | Całe strony na obszar treści: strona tytułowa, początek rozdziału, galeria 2 × 2, strona z cytatem, strona na notatki, dyplom, ogłoszenie, strona dnia. |
| **Style tekstu** | Style akapitu projektu: kliknięcie nadaje styl zaznaczonemu tekstowi, a bez zaznaczenia wstawia nowy tekst w tym stylu (rozdział „5.4 Style”). |
| **Marka** | Logo z zestawu marki, **Zastosuj markę do projektu…** i **Edytuj zestaw marki…** (rozdział „27.9 Zestaw marki”). |
| **Kody** | Kod QR i kod kreskowy EAN / ISBN (rozdział „4.12 Kod QR i kod kreskowy”). |

Ikony, ilustracje, nagłówki, bloki, infografiki, formularze, układy i zestawy okolicznościowe to zwykłe teksty, kształty i linie złożone w jedną grupę – przesuwasz je razem, a po dwukliku (otwarta grupa, rozdział „4.5 Grupy”) zmieniasz każdy tekst, kolor czy kształt osobno. Kolory i czcionki biorą z zestawu marki (rozdział „27.9 Zestaw marki”), jeśli go masz; cała wstawka to jeden krok cofania. Na komputerze kategorie zajmują najwyżej trzy rzędy – pozostałe zobaczysz po przewinięciu tego miejsca.

![Nagłówek, blok „Wskazówka”, oś czasu i werset z Biblioteki](https://makietka.app/img/instrukcja/k-biblioteka-dzialy.png)

Kształt z biblioteki to zwykły kształt: zmienisz mu kolor, obrys i punkty (rozdział „6.4 Pióro i edycja punktów”), a zamknięty kształt może być ramką zdjęcia (rozdział „7.7 Obraz w kształcie”). Długie kategorie mają nagłówki grup (np. Podstawowe, Wielokąty); przy szukaniu nagłówków nie ma, a wyniki są ze wszystkich kategorii. Szablon z kategorii **Planer** to zwykła tabela (rozdział „8 Tabela”): wpisujesz w komórki, dodajesz wiersze i kolumny, zmieniasz linie i kolory. Żeby planer powtarzał się na wielu stronach, wstaw go we wzorcu (rozdział „11 Wzorce stron”) albo na stronie serii (rozdział „16 Serie”).

![Kategoria Planer w Bibliotece](https://makietka.app/img/instrukcja/k-biblioteka-planer.png)

**Moje elementy.** Logo, stopkę firmy czy ulubioną ramkę zapiszesz raz i wstawisz w każdym projekcie:

1. Zaznacz element albo kilka elementów (np. logo z podpisem).
2. Kliknij **Zapisz w bibliotece** w nagłówku panelu (przy kilku zaznaczonych — w części **Zaznaczenie**) albo w **⋯** przy elemencie na liście warstw.
3. Wpisz nazwę. Element trafi do kategorii **Moje elementy**.

![Moje elementy w Bibliotece](https://makietka.app/img/instrukcja/k-moje-elementy.png)

- Elementy są na Twoim koncie, więc widać je w każdym projekcie i na każdym urządzeniu.
- Wstawiony element jest kopią — usunięcie go z Biblioteki nie zmienia stron, na których już stoi.
- Ołówek w rogu kafelka zmienia nazwę, kosz usuwa element z Biblioteki.
- Elementów wzorca i tekstu w trakcie pisania nie zapiszesz — najpierw wyjdź z pisania.

### 4.9 Kalendarz miesiąca

Siatka dni jednego miesiąca z nazwą miesiąca i dniami tygodnia. Niedziele i polskie święta – także ruchome: Wielkanoc, Poniedziałek Wielkanocny, Zielone Świątki, Boże Ciało – są wyróżnione kolorem.

![Kalendarz miesiąca i jego ustawienia](https://makietka.app/img/instrukcja/k-kalendarz.png)

| Ustawienie | Co zmienia |
|---|---|
| **Miesiąc**, **Rok** | Pokazany miesiąc. |
| **Miesiąc z kolumny danych** | Na każdej stronie serii inny miesiąc – z kolumny z wartościami typu „2027-03”, „marzec 2027” albo „3” (rok wtedy z **Rok z kolumny**). Tak powstaje kalendarz na 12 miesięcy z jednej strony-wzoru (rozdział „16 Serie”). |
| **Tydzień zaczyna się od** | Poniedziałku albo niedzieli. |
| **Nazwy dni** | Pełne, skrócone albo same litery. |
| **Język nazw** | Polski, angielski albo ukraiński – nazwy miesięcy i dni. Nowy kalendarz bierze język interfejsu; zmiana języka interfejsu nie zmienia gotowego kalendarza. |
| **Dni innych miesięcy** | Wyszarzone, jak zwykłe dni albo ukryte. |
| **Nazwa miesiąca nad dniami**, **Numery tygodni** | Dodatkowy wiersz i kolumna. |
| **Miejsce na notatki** | Data w rogu, wyższe kratki do pisania. |
| **Polskie święta**, **Nazwa święta pod datą** | Wyróżnienie świąt i ich nazwy w kratkach. |
| **Święta z tabeli danych** | Własne dni (urodziny, imieniny, terminy) z tabeli: kolumna z datą („2027-05-26”, „26.05.2027” albo „26.05” – co roku) i kolumna z nazwą. |
| **Kolory kalendarza** | Dni, nazwy, niedziele, soboty, święta, dni innych miesięcy. |

Linie, tła wierszy, czcionkę i wyrównanie zmieniasz jak w tabeli (rozdział „8.5 Linie i tła”). Daty układa aplikacja – w kratkach kalendarza się nie pisze.

### 4.10 Wykres

Wykres rysuje liczby z tabeli danych projektu (rozdział „14 Tabele danych”) i zmienia się sam, gdy zmienisz dane.

![Wykres słupkowy i jego ustawienia](https://makietka.app/img/instrukcja/k-wykres.png)

| Ustawienie | Co zmienia |
|---|---|
| **Rodzaj** | Słupkowy, poziomy, liniowy, kołowy, pierścieniowy. |
| **Tabela danych**, **Podpisy z kolumny**, **Liczby z kolumn** | Skąd wykres bierze dane; każda zaznaczona kolumna liczb to osobna seria (osobny kolor). |
| **Wiersze** | Wszystkie, wybrane (od–do) albo **wiersz strony serii** – na każdej powielonej stronie wykres z jej wiersza. |
| **Tytuł**, **Liczby przy słupkach**, **Oś**, **Linie siatki**, **Legenda** | Co widać na wykresie. |
| **Szerokość**, **Wysokość**, **Czcionka**, **Rozmiar pisma**, **Kolory** | Wygląd. Uchwyty zmieniają rozmiar wykresu, nie wielkość pisma. |

Liczby w komórkach mogą mieć przecinek, spacje i znak %.

### 4.11 Kolaż zdjęć

Kolaż to gotowy układ pól na zdjęcia. Upuść zdjęcie z komputera na pole – trafi do tego pola. Możesz też kliknąć kolaż dwa razy, wybrać pole i w części **Obraz w kształcie** wstawić obraz z projektu (rozdział „7.7 Obraz w kształcie”).

W panelu kolażu zmienisz **Układ** (pola przybywają albo ubywają, zdjęcia w pierwszych polach zostają), **Odstęp między zdjęciami**, **Zaokrąglenie rogów**, **Szerokość** i **Wysokość**.

### 4.12 Kod QR i kod kreskowy

Kod wstawisz z **Biblioteka**, kategoria **Kody**. W części **Kod** panelu ustawisz resztę:

| Ustawienie | Co znaczy |
|---|---|
| **Rodzaj** | **Kod QR** albo **Kod kreskowy EAN-13 / ISBN** (np. ISBN na okładce książki). |
| **Co zawiera** (QR) | **Adres strony**, **Tekst**, **E-mail**, **Telefon** albo **Sieć Wi-Fi**. |
| **Korekcja błędów** (QR) | Ile kodu może być zasłonięte: od **Niska (7%)** — najmniejszy kod — do **Najwyższa (30%)**, np. pod logo. |
| **Numer EAN albo ISBN** | Cyfra kontrolna dopisze się sama; ISBN możesz wpisać z myślnikami. |
| **Rozmiar** | **Rozmiar nominalny (100%)** ustawia kod EAN na 37,29 × 25,93 mm. |
| **Kolor kodu**, **Tło**, **Margines ciszy** | Kod musi być ciemny na jasnym tle, z pustym pasem wokół. |

Pole z danych w treści — np. `{adres}` albo `{isbn}` — daje inny kod na każdej stronie serii (rozdział „15 Pola w tekście”).

Gdy kod będzie za mały, za jasny albo z błędną treścią, przypomni o tym panel i **Sprawdź przed drukiem**.

![Kod QR i jego ustawienia](https://makietka.app/img/instrukcja/k-kod.png)

### 4.13 Kopiuj wygląd (malarz formatów)

Wygląd jednego elementu przeniesiesz na inny jednym kliknięciem — bez przepisywania kolorów i grubości.

**Kopiuj wygląd** (pędzel) jest w nagłówku panelu właściwości, w **⋯** przy elemencie na liście warstw, a na telefonie też pod **⋯** paska wstawiania (rozdział „3.4 Pasek wstawiania”).

![Kopiuj wygląd w nagłówku panelu](https://makietka.app/img/instrukcja/k-malarz.png)

1. Zaznacz element, który ma już dobry wygląd.
2. Kliknij **Kopiuj wygląd** (`Ctrl`+`Alt`+`C`).
3. Kliknij element, który ma dostać ten wygląd.

- **Dwa kliknięcia** w **Kopiuj wygląd** — tryb ciągły: klikasz kolejne elementy, aż naciśniesz `Esc`.
- **Fragment tekstu:** w pisanym tekście zaznacz słowa i kliknij **Kopiuj wygląd** — wygląd dostanie tylko zaznaczony fragment. Tak samo skopiujesz wygląd z fragmentu.

Przechodzi wszystko, co dotyczy wyglądu — kolory, przejścia, obrys, czcionka, odstępy, filtry zdjęcia, krycie, cień, uszlachetnienia — a treść zostaje. Tabele, kody, wykresy i kalendarze mają własne ustawienia i wyglądu nie przejmują.

### 4.14 Dymek

Dymek to jeden element: ramka tekstu z dymkiem dookoła. Wstawisz go z **Biblioteka**, kategoria **Dymki**. Piszesz w nim jak w zwykłej ramce tekstu – dymek rośnie razem z tekstem.

| Rodzaj | Wygląd |
|---|---|
| **mowa** | Owal z ogonkiem. |
| **myśl** | Chmurka z kółkami zamiast ogonka. |
| **krzyk** | Wybuch z kolcami. |
| **szept** | Owal z przerywanym obrysem. |
| **narracja** | Prostokątna ramka bez ogonka. |

- Koniec ogonka przesuwasz pomarańczowym uchwytem na stronie – ustaw go przy ustach postaci. Czubek ogonka zostaje przy postaci: przesunięcie, powiększenie, zmiana szerokości albo obrót dymka zmienia tylko dymek, a ogonek wydłuża się albo skraca do tego samego miejsca. Gdy zaznaczysz dymek razem z kadrem i przesuniesz je naraz, czubek jedzie z nimi.
- W części **Dymek** panelu zmienisz **Rodzaj**, włączysz albo wyłączysz **Ogonek**, ustawisz **Wypełnienie**, **Obrys** i **Grubość obrysu**. Krój, rozmiar i kolor tekstu – jak w zwykłym tekście (rozdział „5 Tekst”).
- Dymek wychodzi w PDF jako wektor, tak jak na stronie.

## 5. Tekst

Ramki tekstu, ich wygląd, style i skład — od jednego napisu po tekst książki płynący przez wiele stron.

### 5.1 Pisanie

Wstaw tekst przyciskiem **Tekst** (`T`) i od razu pisz. Istniejący tekst kliknij dwa razy, żeby pisać w nim; `Esc` kończy pisanie. `Enter` zaczyna nowy akapit.

**Na telefonie i tablecie** piszesz wprost na stronie, jak w zwykłym polu: dotknięcie stawia kursor w tym miejscu, kasujesz i wpisujesz na miejscu, a tekst od razu się przestawia. Przytrzymanie palca na tekście zaznacza wyraz i pokazuje menu **Kopiuj**, **Wytnij**, **Wklej** i **Wszystko**; końce zaznaczenia przeciągasz uchwytami.

Szerokość ramki zmieniasz bocznymi uchwytami — tekst układa się od nowa, litery się nie rozciągają. Wysokość ramki rośnie razem z tekstem, chyba że ustawisz stałą wysokość (rozdział „5.6 Ramka tekstu”).

![Tekst na stronie](https://makietka.app/img/instrukcja/wstawianie.png)

### 5.2 Wygląd tekstu

Właściwości zaznaczonego tekstu:

| Ustawienie | Znaczenie |
|---|---|
| **Styl** | Zapisany wygląd tekstu (rozdział „5.4 Style”). |
| **Czcionka** | Krój pisma. Na liście zacznij pisać nazwę, żeby ją znaleźć (rozdział „5.8 Czcionki”). |
| **Rozmiar** | W punktach (pt). Kółko z prawej to **kolor tekstu**. |
| **B** **I** **U** **S** | Pogrubienie, kursywa, podkreślenie, przekreślenie. Wyszarzone, gdy czcionka nie ma takiej odmiany. |
| **Wyrównanie** | Do lewej, do środka, do prawej, wyjustowanie. |
| **Interlinia** | Odstęp między wierszami; 1 to pojedynczy. |
| **Odstęp liter** | Rozstrzelenie liter; wartość ujemna ściska tekst. |
| **Wielkość liter** | **AA** — wszystkie wielkie, **aa** — wszystkie małe, **Aᴀ** — kapitaliki: to tylko wygląd, treść zostaje taka, jak ją wpisano. **Aa** — „jak w zdaniu”: zmienia samą treść. |
| **Lista** | Punkty, kreski albo numery przed każdym akapitem (rozdział „5.5 Listy”). |
| **Obrys liter** | Kolor i **Grubość obrysu liter** — kontur wokół każdej litery. |

![Właściwości tekstu](https://makietka.app/img/instrukcja/wlasciwosci.png)

### 5.3 Fragment tekstu

Kliknij tekst dwa razy, zaznacz fragment i zmień go tymi samymi ustawieniami — panel pokaże „Zmieniasz tylko zaznaczony fragment”. Tak pogrubisz jedno słowo albo zmienisz kolor jednej linijki. Wygląd fragmentu z polem (rozdział „15 Pola w tekście”) przechodzi na wstawioną wartość.

### 5.4 Style

**Styl** to zapisany wygląd tekstu, np. „Tytuł”, „Podpis”, „Dymek”. Nadaj go wszystkim tekstom, które mają wyglądać tak samo.

- Lista **Styl** we właściwościach nadaje styl zaznaczonemu tekstowi.
- **Nowy styl** zapisuje wygląd zaznaczonego tekstu pod nową nazwą.
- Gdy zmienisz tekst ze stylem, pojawią się **Aktualizuj styl** — zmienia wszystkie teksty z tym stylem w całym projekcie — i **Przywróć** — wraca do wyglądu ze stylu.
- Styl zapisuje też ustawienia **Składu akapitu** (rozdział „5.9 Skład akapitu”) — np. dzielenie wyrazów dla całego tekstu książki.

**Styl znakowy** to zapisany wygląd fragmentu tekstu, np. „Wyróżnienie” albo „Nazwa własna”.

1. Zaznacz fragment tekstu (kliknij tekst dwa razy i zaznacz słowa).
2. Ustaw jego wygląd (rozdział „5.3 Fragment tekstu”), potem w części **Styl tekstu** wybierz **Nowy styl znakowy**.
3. Inne fragmenty zaznacz i wybierz styl z listy **Styl znakowy**. Bez zaznaczenia styl dostaje cały tekst.

**Aktualizuj styl** przenosi wygląd zaznaczenia do stylu — zmienią się wszystkie fragmenty z tym stylem w projekcie. Usunięty styl znakowy nie zmienia wyglądu fragmentów.

### 5.5 Listy

Lista **Lista** we właściwościach tekstu: **Punkty**, **Kreski** albo **Numery**. Znak listy stoi przed każdym akapitem, a dalsze wiersze akapitu równo pod pierwszym. W tekście płynącym przez kilka ramek numery liczą się dalej. Skróty: `Ctrl`+`Shift`+`8` (punkty) i `Ctrl`+`Shift`+`7` (numery).

### 5.6 Ramka tekstu

Część **Ramka tekstu** przydaje się, gdy tekst ma zająć stałe miejsce — np. teksty z danych o różnej długości (rozdział „17.6 Tekst o różnej długości”):

| Ustawienie | Znaczenie |
|---|---|
| **Stała wysokość ramki** | Ramka nie rośnie z tekstem. Wysokość wpisujesz w mm albo zmieniasz górnym lub dolnym uchwytem. |
| **Tekst w pionie** | Do góry, na środku albo do dołu ramki. |
| **Zmniejszaj tekst, gdy się nie mieści** | Czcionka maleje, aż tekst się zmieści — nie poniżej **najmniejszego rozmiaru**. |

Tekst, który mimo to się nie mieści, jest ucinany na dole ramki i trafia na listę ostrzeżeń.

![Ramka o stałej wysokości](https://makietka.app/img/instrukcja/ramka-tekstu.png)

### 5.7 Kolumny i tekst przez kilka ramek

Dłuższy tekst może płynąć przez kilka ramek: to, co nie mieści się w pierwszej, przechodzi do następnej. Część **Przelewanie tekstu**:

| Przycisk | Co robi |
|---|---|
| **Podziel na kolumny** | Zamienia ramkę na 2, 3 albo 4 kolumny obok siebie. |
| **Dodaj ramkę z ciągiem dalszym** | Nowa ramka obok (albo pod spodem), do której płynie reszta tekstu. |
| **Ciąg dalszy na następnej stronie** | Ramka na następnej stronie — w razie potrzeby razem z nową stroną. |
| **Połącz ramki tekstu** | Łączy dwie zaznaczone ramki. |
| **Rozłącz ramki** | Każda ramka zostaje ze swoją częścią tekstu. |
| **Poprzednia ramka**, **Następna ramka** | Przechodzą do sąsiedniej ramki, także na innej stronie. |

Piszesz w dowolnej ramce, a tekst przelewa się na bieżąco. Wygląd tekstu (czcionka, rozmiar, lista) jest wspólny dla połączonych ramek. Fioletowa linia pokazuje, dokąd płynie tekst z zaznaczonej ramki.

**Długi tekst przez wiele stron (książka).** Włącz **Dokładaj strony, aż cały tekst się zmieści** — gdy tekst nie mieści się w ostatniej ramce, za jej stroną dochodzą nowe strony (w tej samej sekcji, z jej wzorcami) z ramką w tym samym miejscu i rozmiarze. Gdy tekstu ubędzie, puste dołożone strony na końcu znikają. Strony dochodzą po zakończeniu pisania (Esc albo kliknięcie obok), po wklejeniu i po zmianie wyglądu tekstu.

**Akapit od nowej strony** (np. rozdział): ustaw kursor w akapicie i włącz **Ten akapit od nowej strony** — akapit i wszystko po nim przechodzi do następnej ramki. Wybór jest przy każdym akapicie osobno: rozdział może zaczynać się od nowej strony albo płynąć dalej. Z włączonym dokładaniem stron następna ramka powstaje sama.

**Treść z tabeli (słowniczek, indeks, spis).** Napisz w ramce jeden wpis-wzór z polami kolumn w klamrach — np. pogrubione `{haslo}` z odnośnikiem `{odnosnik}`, a pod spodem `{opis}` — i w części **Treść z tabeli** wybierz tabelę. Wpis powtórzy się dla każdego wiersza (bez wierszy „**pomiń**”) jednym ciągiem: płynie przez połączone ramki (kolumny) i kolejne strony jak tekst książki, a strony dochodzą same. Po zmianie danych w oknie **Dane** wpisy układają się od nowa. **Edytuj wzór wpisu** wkłada wzór z powrotem do ramki (wpisy czekają), **Wypełnij z tabeli** bierze poprawiony wzór. W nagłówku strony (żywa pagina) pola `{pierwszy:haslo}` i `{ostatni:haslo}` pokazują pierwszy i ostatni wpis na tej stronie, a `{pierwsza_litera:haslo}`–`{ostatnia_litera:haslo}` — ich pierwsze litery (np. „A–D”).

![Kolumny, listy i tabela](https://makietka.app/img/instrukcja/uklad.png)

### 5.8 Czcionki

Do wyboru są 55 rodzin czcionek z polskimi znakami, które wolno używać w druku komercyjnym: bezszeryfowe do tekstu (np. Inter, Lato, Roboto), wąskie do nagłówków (Oswald, Bebas Neue), szeryfowe (Lora, Merriweather, Playfair Display, EB Garamond), odręczne i ozdobne (Caveat, Pacifico, Dancing Script), komiksowe (Bangers do okrzyków, Comic Neue i Pangolin do dialogów) oraz maszynowe. Większość ma też litery ukraińskie (cyrylicę) – m.in. Inter, Roboto, Lora i Pangolin; gdy krój ich nie ma, eksport PDF o tym powie (taki tekst idzie jako obraz).

**⋯** → **Czcionki projektu…** pokazuje próbki, daje pliki czcionek do pobrania (np. dla drukarni) i pozwala wgrać **własną czcionkę** (TTF, OTF, WOFF, WOFF2; każda odmiana osobno) — także z listy czcionek: **+ Wgraj własną czcionkę…**. Wgrana czcionka zostaje na koncie, w „Moich czcionkach”.

> **Wskazówka:** Do druku własną czcionkę najlepiej wgrać jako TTF albo OTF, osobny plik dla pogrubienia i kursywy. Inne pliki trafią do PDF jako krzywe — tekst będzie ostry, ale nie da się go zaznaczyć.

![Okno czcionek](https://makietka.app/img/instrukcja/czcionki.png)

Na górze listy **Czcionka** są **Użyte w projekcie** — czcionki z tekstów wszystkich stron, wzorców i stylów, najczęstsze najpierw, z liczbą użyć (np. „Inter · 5×”). Niżej jest pełna lista.

![Użyte w projekcie na liście czcionek](https://makietka.app/img/instrukcja/k-czcionki-uzyte.png)

Gdy masz zestaw marki (rozdział „27.9 Zestaw marki”), nad nimi jest grupa **Marka** — czcionka nagłówków i czcionka tekstu marki.

### 5.9 Skład akapitu

Zwijana część **Skład akapitu** we właściwościach tekstu decyduje o tym, jak tekst łamie się na wiersze. Te same ustawienia zapiszesz w stylu (rozdział „5.4 Style”).

| Ustawienie | Co robi |
|---|---|
| **Polskie zasady składu** | Włączone zawsze — także w starszych tekstach i tekstach od AI; żeby z nich zrezygnować, trzeba je wyłączyć tym przełącznikiem (panel pokazuje wtedy, że są wyłączone, a kontrola przed drukiem zgłasza miejsca niezgodne z zasadami). Bez twardych spacji: jedno- i dwuliterowe spójniki i przyimki (w, i, z, do, na, że…) nie zostają na końcu wiersza, a ostatni wiersz akapitu nie jest jednym krótkim wyrazem — krótki ostatni wyraz (do 5 liter, np. „dzień.”) przechodzi do ostatniego wiersza razem z poprzednim. Wiersz nie łamie się też po skrócie (np., tj., ul., dr…), po inicjale (J. Kowalski), w odwołaniu do księgi (Krl 2:9, J 3,16, 1 Kor 13,4 — skrót zostaje z rozdziałem, a numer księgi ze skrótem), między liczbą a jednostką, datą albo dalszymi cyframi (5 kg, 12 maja, 10 000), a myślnik nie zaczyna wiersza — jak w normach PN-83/P-55366 i PN-70/P-55036. Z **Dziel wyrazy**: najwyżej 3 dzielone wiersze pod rząd, co najmniej 2 litery przed łącznikiem i 3 po nim, bez dzielenia ostatniego wyrazu akapitu i wyrazów od wielkiej litery (wyraz dłuższy niż wiersz dzieli się zawsze). Przy justowaniu odstępy mogą się też lekko ścisnąć (do 20 %), więc wierszy z dziurami jest mniej. W tekście płynącym przez ramki tytuł (krótki akapit większym albo pogrubionym pismem; także jednowierszowy nagłówek hasła, który zaczyna się pogrubionym albo większym wyrazem, a dalej ma np. drobny odnośnik — „**Ewangelia** Mk 1:1” — bez kropki, dwukropka ani przecinka na końcu) nie zostaje sam na końcu ramki — przechodzi z następnym akapitem, a ramki na lewej i prawej stronie rozkładówki kończą się na tej samej wysokości (wyrównanie łamów: gdy wdowy albo tytuł skróciły jedną, druga też jest krótsza). Pod przełącznikiem są uwagi o miejscach niezgodnych z zasadami i przycisk **Popraw znaki**: cudzysłowy „…” zamiast prostych, półpauza (–) zamiast dywizu między spacjami, wielokropek (…) zamiast trzech kropek, bez podwójnych spacji i spacji przed przecinkiem — formatowanie fragmentów zostaje. Przy włączonym **Poprawiaj znaki automatycznie** dzieje się to samo po skończeniu pisania (powiadomienie mówi, ile poprawiono; **Zostaw jak było** przywraca tekst i wyłącza poprawianie w tym tekście), a wartości z tabel wstawiane w pola dostają poprawne znaki w druku — dane w tabeli zostają bez zmian. Tekst wklejony albo od AI z prostymi cudzysłowami poprawisz przyciskiem **Popraw znaki** przy uwadze w „Sprawdź przed drukiem”. |
| **Łam cały akapit naraz** | Włączone w nowych tekstach. Wiersze akapitu są dobierane razem, a nie po kolei — jak „kompozytor akapitu” w programach DTP. Program waży wszystkie możliwe miejsca złamania i wybiera układ z najrówniejszymi odstępami między wyrazami i jak najmniejszą liczbą dzielonych wyrazów; zasady polskiego składu dalej obowiązują. Najlepiej widać to przy justowaniu: zamiast jednego wiersza z wielkimi dziurami odstępy rozkładają się po kilku wierszach. Akapit, który opływa inny element, ma inicjał albo tabulatory, łamie się wiersz po wierszu. |
| **Dziel wyrazy** | Długie wyrazy dzielą się na końcu wiersza według polskich zasad — wyjustowany tekst nie ma wtedy dziur. Obok ustawisz najkrótszy dzielony wyraz i ile liter zostaje przed łącznikiem i po nim. |
| **Spójniki na końcu wiersza** | Pojedyncze **a, i, o, u, w, z** (albo też dwuliterowe: do, na, że…) przechodzą do następnego wiersza razem ze słowem, jak w polskim składzie. |
| **Wdowy i sieroty** | Tekst płynący przez kilka ramek (rozdział „5.7 Kolumny i tekst przez kilka ramek”) nie zostawia samotnego wiersza akapitu na dole ani na górze ramki. Pusta linia-odstęp (np. sama spacja mniejszą czcionką między hasłami) nie zaczyna ramki — na górze kolumny znika, a gdy podział się przesunie, wraca na swoje miejsce. |
| **Wyrównaj do siatki linii bazowych** | Wiersze stają na liniach siatki sekcji (rozdział „5.13 Siatka linii bazowych”). |
| **Nie opływaj innych elementów** | Tekst leży na elementach z oblewaniem, zamiast je opływać (rozdział „5.12 Oblewanie tekstem”) — np. podpis na zdjęciu. |

![Skład akapitu we właściwościach tekstu](https://makietka.app/img/instrukcja/k-sklad-akapitu.png)

**Ostrzeżenia o składzie.** Tekst niezgodny z polskimi zasadami (jedno- albo dwuliterowy spójnik czy przyimek na końcu wiersza – „w”, „i”, „do”, „na”, skrót na końcu wiersza, liczba oddzielona od jednostki, myślnik na początku wiersza, więcej niż 3 dzielone wiersze pod rząd, podzielony ostatni wyraz akapitu, bardzo krótki ostatni wiersz akapitu – jeden wyraz do 5 liter, np. „dzień.”, rozstrzelony wiersz, cudzysłów prosty, trzy kropki, podwójne spacje…) pojawia się w ostrzeżeniach edytora i w kontroli przed drukiem (rozdział „20.1 Lista uwag”) z przykładem miejsca, a w samym tekście te miejsca są zaznaczone **na fioletowo** (tło i kropkowana linia) — inaczej niż błędy pisowni (czerwona fala). Zaznaczenie widać tylko w edytorze, nie w druku. Dwuliterowe tekst przenosi sam, gdy w panelu tekstu ustawisz **Spójniki na końcu wiersza: także do, na, że…**. Ostrzeżenie dla celowego tekstu wyciszysz przyciskiem **Wycisz**.

### 5.10 Inicjał

Inicjał to powiększona pierwsza litera akapitu, na kilka wierszy. W części **Skład akapitu** wybierz **Inicjał**: **na 2 wiersze** … **na 5 wierszy**. Litera rośnie od górnej krawędzi pierwszego wiersza do linii bazowej ostatniego, a tekst ją opływa. **Czcionka inicjału** i **Kolor inicjału** mogą być inne niż w tekście.

Inicjał dostaje pierwszy akapit tekstu. W tekście płynącym przez kilka ramek — tylko w pierwszej ramce.

![Inicjał, dzielenie wyrazów, tabulatory z kropkami i tekst opływający koło](https://makietka.app/img/instrukcja/sklad.png)

### 5.11 Tabulatory

Klawisz `Tab` w pisanym tekście wstawia tabulator: tekst za nim przeskakuje do najbliższej pozycji. Bez ustawionych pozycji tabulatory stoją co 12,5 mm.

W części **Skład akapitu** **Dodaj tabulator** dodaje pozycję. Każda ma:

| Pole | Znaczenie |
|---|---|
| **Tabulator N** | Pozycja w mm od lewej krawędzi ramki. |
| **Wyrównanie** | **do lewej**, **do środka**, **do prawej** albo **do przecinka** (liczby z przecinkiem jedna pod drugą). |
| **Wypełnienie** | Pusto, kropki, kreski albo linia przed tekstem — np. spis treści „Rozdział 1 . . . . . 12”. |

![Tabulator do prawej z kropkami](https://makietka.app/img/instrukcja/k-tabulatory.png)

### 5.12 Oblewanie tekstem

Zdjęcie, kształt albo grupa może odpychać tekst. Zaznacz element i w części **Inne** wybierz **Oblewanie tekstem**:

| Wartość | Znaczenie |
|---|---|
| **tekst opływa ramkę elementu** | Wiersze kończą się przed prostokątem elementu (albo zaczynają za nim). |
| **tekst opływa kształt** | Dla elipsy, wielokąta i kształtu z pióra — wiersze idą wzdłuż jego brzegu. |
| **tekst przeskakuje pod element** | Obok elementu nie ma tekstu, ciąg dalszy jest pod nim. |

**Odstęp tekstu od elementu** to wolne miejsce wokół elementu (domyślnie 2 mm). Oblewanie działa na wszystkie teksty na stronie — także w trakcie przesuwania elementu. Tekst wybiera tę stronę elementu, po której ma więcej miejsca.

![Oblewanie tekstem w części Inne](https://makietka.app/img/instrukcja/k-oblewanie.png)

### 5.13 Siatka linii bazowych

Siatka linii bazowych ustawia wiersze wszystkich kolumn i stron na tej samej wysokości — jak w książkach, w których wiersze z obu stron kartki pokrywają się pod światło.

1. W ustawieniach sekcji (rozdział „10.4 Ustawienia sekcji”) włącz **Siatka linii bazowych w tej sekcji**: **Odstęp** (zwykle interlinia tekstu podstawowego) i **Pierwsza linia** (mm od górnej krawędzi strony, zwykle górny margines).
2. W menu widoku (rozdział „3.6 Prawy dolny róg i menu widoku”) **Siatka linii bazowych** pokazuje te linie na stronie.
3. Tekstom, które mają stać na siatce, włącz **Wyrównaj do siatki linii bazowych** (rozdział „5.9 Skład akapitu”) — najlepiej w stylu tekstu podstawowego.

### 5.14 Tekst po łuku, okręgu i ścieżce; wyginanie

Zaznacz tekst i w części **Kształt tekstu** panelu wybierz **Kształt**. Gotowe przykłady znajdziesz też w **Biblioteka**, w kategorii **Teksty**.

![Tekst po łuku, w okręgu i wygięty](https://makietka.app/img/instrukcja/k-ksztalt-tekstu.png)

| Kształt | Co robi i co ustawisz |
|---|---|
| **Łuk** | Napis po łuku. **Zgięcie** w %: dodatnie – łuk w górę, ujemne – w dół. |
| **Okrąg**, **Elipsa** | Napis dookoła, np. pieczęć: promień, początek, litery na zewnątrz albo do środka. |
| **Po ścieżce** | Napis po linii dowolnego kształtu ze strony (narysowanego piórem albo z Biblioteki) — wybierz go w **Linia z kształtu na stronie**. |
| **Wygięcie** | Litery wygięte jak łuk, wypukłość, fala, flaga albo zwężenie; **Siła wygięcia** w %. |

- Przy łuku i wygięciach uchwyt ◆ pod tekstem zgina tekst mocniej albo słabiej.
- Kliknij tekst dwa razy, żeby go poprawić — w trakcie pisania stoi prosto.
- Tekst po kształcie jest jednym wierszem; czcionka, kolor, style i pola `{…}` działają jak zwykle.
- **Prosto** przywraca zwykły tekst.

### 5.15 Znajdź i zamień

Lupa na górnym pasku albo **⋯** → **Znajdź i zamień…** (`Ctrl`+`F`; `Ctrl`+`H` — od razu z polem zamiany).

![Znajdź i zamień obok strony](https://makietka.app/img/instrukcja/k-znajdz.png)

1. Wpisz szukany tekst. Lista pokazuje każde trafienie: stronę albo wzorzec i kawałek tekstu wokół.
2. Kliknij trafienie (albo `Enter` w polu, `Shift`+`Enter` — wstecz) — edytor otworzy tę stronę i zaznaczy znaleziony fragment.
3. Żeby zamienić, wpisz nowy tekst w drugim polu i kliknij **Zamień** (wybrane trafienie) albo **Zamień wszystkie**.

| Opcja | Znaczenie |
|---|---|
| **Wielkość liter** | „Kalendarz” nie znajdzie „kalendarz”. |
| **Całe słowa** | „kot” nie znajdzie „kotka”. |
| **Także w danych** | Szuka też w komórkach tabel danych (rozdział „14 Tabele danych”). |
| **W nazwach stylów** | Szuka też w nazwach stylów akapitu i znakowych (rozdział „5.4 Style”). |

- Szukanie obejmuje wszystkie strony i wzorce, także teksty w grupach.
- Pola w klamrach, np. `{miesiac}`, zostają nietknięte — chyba że wpiszesz klamrę w szukanym tekście.
- Wygląd fragmentów (np. pogrubione słowo) zostaje na swoim miejscu po zamianie.
- **Zamień wszystkie** cofniesz jednym **Cofnij**.

### 5.16 Sprawdzanie pisowni

Słowa spoza słownika polskiego są podkreślone falistą czerwoną linią — tylko w edytorze, nigdy w PDF.

![Podpowiedzi przy podkreślonym słowie](https://makietka.app/img/instrukcja/k-pisownia-dymek.png)

1. Kliknij tekst dwa razy i kliknij (na telefonie stuknij) podkreślone słowo — albo kliknij je prawym przyciskiem myszy. Obok słowa pojawi się dymek z podpowiedziami i **Dodaj do słownika**.
2. Kliknij podpowiedź (np. „wcześniej”) — słowo zmieni się w tym miejscu.
3. Nazwę własną, której słownik nie zna (np. nazwę firmy), dodaj przyciskiem **Dodaj do słownika**. Twój słownik jest na koncie, więc działa w każdym projekcie.

Wszystkie podejrzane słowa zaznaczonego tekstu widać też w panelu, w części **Pisownia** — tam podpowiedź zmienia słowo we wszystkich miejscach tego tekstu.

![Część „Pisownia” w panelu tekstu](https://makietka.app/img/instrukcja/k-pisownia.png)

- Pomijane są pola `{…}`, liczby, słowa z cyframi, adresy stron i e-maile.
- Wyłączysz sprawdzanie w menu widoku: **Sprawdzaj pisownię**.

### 5.17 Tekst AI: poprawianie i tłumaczenie

AI poprawi, skróci albo przetłumaczy tekst – w każdym projekcie. Pisze Google Gemini Twoim kluczem (jak klucz zdobyć – rozdział „7.11 Obraz AI”); jedna zmiana kosztuje ułamek grosza.

1. Zaznacz ramkę tekstu – zmienisz cały tekst. Albo kliknij w tekst dwa razy i zaznacz fragment – zmienisz tylko jego.
2. Kliknij **AI ▾** na pasku wstawiania → **Popraw albo przetłumacz tekst…**.
3. Kliknij, co zrobić: **Skróć**, **Wydłuż**, **Prościej**, **Uroczyściej**, **Popraw błędy**, **Na polski**, **Na angielski** albo **Na ukraiński**.
4. Po chwili wynik jest w polu **Wynik (możesz go poprawić)**. Popraw go, jeśli chcesz, albo kliknij inny przycisk, żeby spróbować inaczej.
5. **Zastąp** wstawia wynik w miejsce tekstu. `Ctrl`+`Z` cofa.

Pola w klamrach, np. `{imie}`, zostają bez zmian.

**Tłumaczenie całego projektu.** Dla wielu tekstów naraz (np. kalendarz w trzech językach) trzymaj teksty w tabeli danych i przetłumacz kolumnę: przycisk **✦** przy nazwie kolumny w oknie **Dane** (rozdział „14.6 Wypełnij kolumnę z AI”), np. „przetłumacz kolumnę opis na angielski”. Inne zmiany w wielu miejscach naraz zrobi asystent AI (rozdział „25.6 Asystent AI w Makietce (własny klucz)”).

## 6. Kształty, linie i kolory

Kształty, linie, rysowanie i kolory: wypełnienia, przejścia i obrysy.

### 6.1 Prostokąt, elipsa i wielokąt

**Kształty ▾** → **Prostokąt**, **Elipsa** i **Wielokąt albo gwiazda** wstawiają kształty z wypełnieniem i obrysem (rozdział „6.5 Wypełnienie”, „6.6 Obrys”). **Wielokąt albo gwiazda** najpierw pokazuje wybór: trójkąt, romb, pięcio-, sześcio- i ośmiokąt albo gwiazda o 4, 5, 6, 8 lub 12 ramionach. Klawisz `P` wstawia od razu trójkąt. Część **Kształt**:

- prostokąt — **Zaokrąglenie** narożników w mm,
- wielokąt — te same gotowe kształty co przy wstawianiu (trójkąt … gwiazda 12), **Liczba boków** (3–24) i przełącznik **Gwiazda**; zmiana zachowuje miejsce i wielkość.

### 6.2 Linia

**Kształty ▾** → **Linia** wstawia odcinek. Część **Linia**: **Kolor**, **Grubość** w mm i **Rodzaj** — ciągła, przerywana, kropkowana albo kreska – kropka (kreski rosną razem z grubością). Z `Shift` linia jest pozioma, pionowa albo pod kątem 45°. Linia rysowana odręcznie i kształt z pióra mają tę samą część, a zamknięty kształt z pióra — także **Wypełnienie**. Gotowe linie (cienka, gruba, przerywana, podwójna, pionowa, ozdobne) są w Bibliotece, w kategorii **Linie i separatory** (rozdział „4.8 Biblioteka”).

### 6.3 Rysowanie odręczne

**Kształty ▾** → **Rysowanie odręczne** (`B`): przeciągaj po stronie jak ołówkiem — drżenie ręki jest wygładzane. Każde pociągnięcie to osobny element. Tryb zostaje włączony, więc narysujesz kilka kresek.

Kolor i grubość następnych linii ustawisz we właściwościach, w części **Pędzel** (rozdział „3.5 Właściwości i warstwy”). **Zakończ rysowanie** albo `Esc` kończy rysowanie.

![Rysowanie: kolor i grubość pędzla](https://makietka.app/img/instrukcja/k-rysowanie.png)

### 6.4 Pióro i edycja punktów

**Kształty ▾** → **Pióro** (`N`) tworzy kształt z punktów:

- kliknięcie stawia punkt narożny, kliknięcie z przeciągnięciem — punkt z łukiem,
- kliknięcie w pierwszy punkt zamyka kształt,
- `Enter` albo podwójne kliknięcie kończy kształt otwarty,
- `Backspace` cofa ostatni punkt, `Esc` porzuca zaczęty kształt.

**Edycja punktów:** kliknij kształt dwa razy albo wybierz **Edytuj punkty**. Przeciągaj punkty, a uchwytami zaznaczonego punktu zmieniaj łuki. Podwójne kliknięcie w linię dodaje punkt, `Delete` usuwa zaznaczony. `Enter` zatwierdza, `Esc` przywraca kształt sprzed edycji. Tak samo zmienisz linię rysowaną odręcznie.

![Edycja punktów](https://makietka.app/img/instrukcja/pioro.png)

### 6.5 Wypełnienie

Część **Wypełnienie i obrys**, lista **Wypełnienie**:

**Brak**, **Jeden kolor**, **Przejście liniowe** (w jednym kierunku, pod zadanym **Kątem**), **Przejście kołowe** (od środka na zewnątrz, zasięg — **Promień**) albo **Wzór**.

Pasek przejścia pokazuje kolory. **Dodaj kolor** dokłada kolejny; kliknięcie koloru na pasku pozwala zmienić go i jego położenie w %, **Usuń ten kolor z przejścia** go usuwa.

Każdy kolor przejścia ma pole **Krycie** — np. kolor przechodzący w przezroczystość nad zdjęciem.

![Krycie koloru w przejściu](https://makietka.app/img/instrukcja/k-krycie-przejscia.png)

**Wzór** wypełnia kształt powtarzalnym wzorem z Biblioteki — paski, kropki, kratka, jodełka, fale i inne. Wybierasz go z kafelków, a pod nimi ustawiasz **Kolor wzoru**, **Kolor tła**, **Skalę wzoru** i **Obrót wzoru**. Wzór nie rozciąga się, gdy zmieniasz rozmiar kształtu, a w pliku PDF zostaje ostry (wektorowy). Zamknięty kształt z pióra i kształty z Biblioteki mają w części **Linia** przełącznik **Wypełnij wzorem**. Kafelek wzoru w Bibliotece przy zaznaczonym kształcie pyta, czy **Wypełnij zaznaczony kształt**, czy **Wstaw na stronę**.

![Kształty wypełnione wzorem](https://makietka.app/img/instrukcja/k-wzor-ksztaltu.png)

### 6.6 Obrys

Kolor obrysu i **Grubość obrysu** w mm. Grubość nie zmienia się, gdy powiększasz kształt. Przy włączonym obrysie są też **Krycie obrysu** (półprzezroczysta ramka) i **Rodzaj linii** — ciągła, przerywana, kropkowana albo kreska – kropka; kreski rosną razem z grubością.

Kształt (także z obrazem w środku) może mieć **Miękkie krawędzie** — tak jak zdjęcie (rozdział „7.10 Obramowanie i miękkie krawędzie”).

### 6.7 Wybór koloru

Kliknięcie kółka koloru otwiera okno koloru: próbnik, **Kod koloru** (np. `#2f5bd3`), gotowe i ostatnio używane kolory oraz **Użyte w projekcie** — kolory ze wszystkich stron, wzorców i stylów, najczęstsze najpierw (przy kolorze dodatkowym widać jego nazwę, np. „PANTONE 186 C”, rozdział „22.1 Kolory dodatkowe”).

![Użyte w projekcie w oknie koloru](https://makietka.app/img/instrukcja/k-kolory-uzyte.png)

Gdy masz zestaw marki (rozdział „27.9 Zestaw marki”), nad „Użytymi w projekcie” jest część **Marka** — kolory marki z nazwami (nazwę i kod widać po najechaniu).

![Kolory marki w oknie koloru](https://makietka.app/img/instrukcja/k-marka-kolor.png)

## 7. Obrazy

Zdjęcia i grafiki: wstawianie, kadrowanie, ramki, filtry i usuwanie tła.

### 7.1 Wstawianie obrazu

**Obraz** pyta, skąd wziąć obraz:

- **Wgraj z urządzenia** — wybór pliku PNG, JPEG, WebP, GIF albo SVG,
- **Wybierz z obrazów projektu** — obraz, który już jest w projekcie, bez drugiej kopii.

W projekcie bez obrazów od razu otwiera się wybór pliku. Obraz wstawisz też, przeciągając plik na stronę albo wklejając ze schowka (`Ctrl`+`V`) — np. zrzut ekranu albo obraz skopiowany ze strony internetowej.

### 7.2 Kadrowanie

Kliknij obraz dwa razy albo wybierz **Kadruj przeciąganiem**: przesuwasz zdjęcie w ramce i zmieniasz jej brzegi. `Enter` zatwierdza, `Esc` anuluje. To samo liczbami: **Przycięcie (% oryginału)** — **Z góry**, **Z dołu**, **Z lewej**, **Z prawej**.

### 7.3 Właściwości obrazu

| Ustawienie | Znaczenie |
|---|---|
| **Podmień zdjęcie** | Inne zdjęcie w tej samej ramce (rozdział „7.4 Podmiana zdjęcia”). |
| **Obrazy projektu…** | Okno wszystkich obrazów (rozdział „7.5 Okno Obrazy projektu”). |
| Opis pod nagłówkiem | Wymiary oryginału w pikselach i rozdzielczość w tym rozmiarze (dpi). Do druku — co najmniej 300 dpi; przy mniejszej opis zmienia kolor. |
| **Obramowanie** | Ramka wokół zdjęcia: kolor, **Grubość**, **Krycie obrysu**, **Rodzaj linii** (ciągła, przerywana, kropkowana, kreska – kropka) i **Zaokrąglenie narożników** w mm — zaokrąglenie przycina też samo zdjęcie (rozdział „7.10 Obramowanie i miękkie krawędzie”). |
| **Odbij lustrzanie w poziomie** | Odwraca obraz. |
| **Obraz z danych** | Inny obraz na każdej powielonej stronie (rozdział „17.5 Obraz z danych”). |

### 7.4 Podmiana zdjęcia

**Podmień zdjęcie** wstawia inny plik w tę samą ramkę: rozmiar, miejsce, obrót, obrys i cień zostają, a zdjęcie o innych proporcjach jest przycięte do ramki.

### 7.5 Okno Obrazy projektu

**⋯** → **Obrazy projektu…** pokazuje wszystkie obrazy projektu: miniaturę, pełną nazwę pliku, wymiary, rozmiar i miejsca użycia (numery stron, wzorce, tabele danych).

| Przycisk | Co robi |
|---|---|
| **Wgraj obrazy…** | Dodaje pliki z urządzenia, kilka naraz — także archiwum ZIP z obrazami. |
| **Kopiuj nazwę** | Na karcie obrazu: kopiuje nazwę pliku, np. do tabeli danych. |
| **⋯** na karcie | Rzadsze działania dla tego obrazu: **Zmień nazwę**, **Podmień plik…**, **Kopiuj nazwę**, **Usuń obraz…**. |
| **Zmień nazwę** | Nowa nazwa (także kliknięciem nazwy); komórki tabel z tą nazwą zmieniają się razem z nią. |
| **Podmień plik…** | Nowy plik w miejsce starego — wszędzie, gdzie obraz był użyty. |
| **Usuń** | Usuwa zaznaczone obrazy. Użytych obrazów aplikacja nie usunie — powie, gdzie są. |
| **Usuń nieużywane** | Usuwa obrazy, których nic nie używa. |

![Menu ⋯ na karcie obrazu](https://makietka.app/img/instrukcja/k-menu-obrazu.png)

Kliknięcie obrazu go zaznacza; `Ctrl` dodaje kolejne, `Shift` — cały zakres. Ten sam plik wgrany drugi raz nie tworzy kopii. Inny plik o tej samej nazwie — aplikacja pokaże oba obrazy i zapyta: **Zastąp**, **Zachowaj oba** albo **Pomiń**. Gdy projekt ma powtórzone obrazy sprzed tego okna, u góry pojawia się pasek z **Uporządkuj** — scala kopie w jeden plik. Przy kilku zaznaczonych obrazach **Kopiuj nazwy** kopiuje wszystkie nazwy naraz, np. do kolumny tabeli danych.

> **Uwaga:** Usuniętego obrazu nie przywróci **Cofnij**.

![Obrazy projektu](https://makietka.app/img/instrukcja/obrazy-projektu.png)

### 7.6 Rysunki SVG

Plik SVG wstawia się jako obraz: wygląda wiernie i zostaje ostry w każdym powiększeniu, ale nie zmienisz w nim kolorów ani napisów.

**Rozłóż rysunek na elementy** (we właściwościach obrazu) zamienia go na stronie w **grupę zwykłych kształtów i napisów** w tym samym miejscu. Kształtom zmienisz kolor i punkty, napisy poprawisz jak każdy tekst. Plik SVG nie zmienia się i zostaje w oknie obrazów projektu.

Nic przy tym nie znika:

- **przycięcie** i **przejścia kolorów** zostają kształtami,
- **prosta maska** (biały kształt) staje się przycięciem, a **wzór** (np. kropki, kratka) — powtórzonymi kształtami przyciętymi do swojej figury,
- fragmenty z **efektami, których edytor nie ma** (rozmycie, cień z filtra, maska z przejściem, mieszanie kolorów, groty linii, tekst po ścieżce) zostają **obrazem** w tym samym miejscu, w rozdzielczości do druku. Po rozłożeniu aplikacja powie, ile ich jest; reszta rysunku jest edytowalna.

`Ctrl`+`Z` przywraca cały rysunek.

![Rysunek SVG przed i po rozłożeniu](https://makietka.app/img/instrukcja/rysunek-svg.png)

### 7.7 Obraz w kształcie

Każdy kształt może być ramką obrazu: prostokąt, elipsa, wielokąt, gwiazda i zamknięty kształt z pióra.

1. Zaznacz kształt i w części **Obraz w kształcie** wybierz **Wstaw obraz do kształtu** — albo upuść plik obrazu prosto na kształt.
2. Obraz wypełnia kształt i jest przycięty do jego brzegów.
3. Kliknij kształt dwa razy, żeby przesunąć obraz i powiększyć go narożnikami; `Enter` zatwierdza, `Esc` anuluje. Na telefonie użyj pól **Powiększenie** i **Przesunięcie**.

![Kształt z obrazem i część „Obraz w kształcie”](https://makietka.app/img/instrukcja/k-obraz-w-ksztalcie.png)

![Kadrowanie obrazu w kształcie: cały obraz półprzezroczyście, kształt jako obrys](https://makietka.app/img/instrukcja/obraz-w-ksztalcie-kadr.png)

Kształt zmieniasz jak zwykle — rozmiar, punkty, obrys, cień — a obraz idzie za nim. **Wyjmij obraz** zostawia zwykły obraz w miejscu kształtu. Na stronach z danymi wybierz **Obraz z kolumny**: na każdej stronie pojawi się inny obraz.

Zdjęcie zamienisz w kształt jednym kliknięciem: w części **Kadrowanie** **Zaokrąglone rogi** albo **Koło**. Zaokrąglenie zmienisz potem w części **Wypełnienie i obrys**.

### 7.8 Usuwanie tła

Zaznacz zdjęcie (albo kształt z obrazem) i wybierz **Usuń tło…**.

| Narzędzie | Co robi |
|---|---|
| **Różdżka** | Kliknij tło — znika kolor podobny do klikniętego. **Tolerancja** mówi, jak podobny. |
| **Tylko połączone z klikniętym miejscem** | Nie rusza takich samych kolorów w środku zdjęcia. |
| **Usuń** / **Przywróć** | Pędzle do poprawek brzegów, myszą albo palcem. |
| **Wygładzenie krawędzi** | Zmiękcza brzeg. |

**Zapisz jako nowy obraz** dodaje nowy plik do obrazów projektu i wstawia go w miejsce starego; oryginał zostaje.

![Okno „Usuń tło”](https://makietka.app/img/instrukcja/usun-tlo.png)

### 7.9 Filtry

W części **Filtry** zdjęcia albo obrazu w kształcie ustawisz **jasność**, **kontrast**, **nasycenie** i **rozmycie** oraz włączysz **odcień szarości** albo **sepię**. Plik się nie zmienia; **Bez filtrów** wraca do oryginału.

![Filtry obrazu](https://makietka.app/img/instrukcja/k-filtry.png)

### 7.10 Obramowanie i miękkie krawędzie

Część **Obramowanie** zdjęcia: kolor (pole **brak** wyłącza ramkę), **Grubość** w mm, **Krycie obrysu**, **Rodzaj linii** i **Zaokrąglenie narożników** w mm. Zaokrąglenie przycina samo zdjęcie, a obramowanie idzie po zaokrągleniu. Grubość i zaokrąglenie zostają takie same, gdy zmieniasz rozmiar zdjęcia.

Część **Miękkie krawędzie** (zdjęcie i kształty): **Szerokość przejścia** w mm — tyle od brzegu zdjęcie płynnie znika w przezroczystość; 0 to ostry brzeg. **Rodzaj**:

| Rodzaj | Wygląd |
|---|---|
| **równo wzdłuż brzegu** | Przejście biegnie wzdłuż brzegu — prostokąta, kształtu albo przezroczystych miejsc obrazu PNG. |
| **owalna winieta** | Widać owal w środku, który miękko znika ku brzegom i narożnikom. |

![Obramowanie z zaokrągleniem i owalna winieta](https://makietka.app/img/instrukcja/k-obramowanie.png)

Obramowanie, zaokrąglenie i miękkie krawędzie przenosi też **Kopiuj wygląd** (rozdział „4.13 Kopiuj wygląd (malarz formatów)”).

### 7.11 Obraz AI

AI narysuje obraz z opisu – w każdym projekcie, nie tylko w komiksie. Rysuje go Google Gemini Twoim kluczem; koszt rozliczasz u Google, a Makietka pokazuje go przed każdym generowaniem.

![Okno Obraz AI](https://makietka.app/img/instrukcja/k-obraz-ai.png)

1. Zaznacz ramkę, kształt albo kadr komiksu, który ma wypełnić obraz. Bez zaznaczenia obraz trafi na środek strony.
2. Kliknij **AI ▾** na pasku wstawiania → **Obraz z opisu…**.
3. W polu **Co ma być na obrazie** opisz po swojemu: kto, co robi, gdzie, jaki nastrój i styl, np. „Rudowłosa dziewczynka z żółtym plecakiem macha na brukowanej uliczce, ranek, kolorowa ilustracja dla dzieci”.
4. Wybierz **Jakość**: **Szkic – szybko i najtaniej** (do prób), **Dokładny – do druku** albo **Najlepszy – postacie i szczegóły**.
5. **Kształt obrazu** (kwadrat, pionowy, poziomy, panorama, wysoki) jest dobrany do ramki – zmień go tylko przy obrazie na stronę.
6. Sprawdź **Koszt** (i ile wydałeś w tym miesiącu) i kliknij **Generuj**. Po 10–30 sekundach obraz jest w ramce i w oknie **Obrazy projektu**.

| Jakość | Do czego | Ok. koszt jednego obrazu |
|---|---|---|
| Szkic | próby, podgląd, obrazy na ekran | 0,14 zł |
| Dokładny | druk | 0,41 zł |
| Najlepszy | druk, postacie i drobne szczegóły | 0,55 zł |

- **Napisów w obrazie nie ma** – Makietka prosi AI, żeby ich nie rysowało, i żeby obraz wypełniał całą ramkę, bez białych brzegów. Tekst dodajesz w Makietce (ramki tekstu, dymki), więc łatwo go poprawić i przetłumaczyć.
- **Jeszcze raz:** zaznacz ramkę z obrazem z AI i znów **AI ▾** → **Obraz z opisu…**. Okno ma opis, z którego powstał obecny obraz – popraw w nim, co chcesz, albo generuj bez zmian. Poprzednie wersje zostają w **Obrazach projektu** – wrócisz do nich jednym wyborem (rozdział „7.5 Okno Obrazy projektu”).
- **Usuń napisy z obrazu:** zaznacz ramkę z obrazem i wybierz **AI ▾** → **Usuń napisy z obrazu** – AI zamalowuje litery, szyldy i dymki, reszta obrazu zostaje (ok. 0,15 zł). Obrazy z AI nie powinny mieć żadnego tekstu – każdy opis to mówi; tekst dodajesz dymkami.
- **Popraw obecny obraz:** zaznacz ramkę z obrazem (z AI albo Twoim) i wybierz **AI ▾** → **Popraw obraz w ramce…** – albo w oknie **Obraz z opisu…** odpowiedz na pytanie **Co zrobić z obrazem w ramce**. Wybierz **Popraw obecny obraz – opisz tylko zmianę** i napisz samą zmianę, np. „dodaj dziewczynce czerwony kapelusz” albo „zmień porę na wieczór”. AI dostaje obecny obraz i zmienia tylko to, o co prosisz – reszta zostaje. **Narysuj od nowa** rysuje cały obraz z opisu.
- **Bez klucza Google Gemini** pozycje rysowania i pisania w **AI ▾** są wyszarzone, a na górze menu jest **Nie masz klucza do generowania obrazów i tekstów – dodaj klucz…** – otwiera ustawienia AI, gdzie dodasz klucz (niżej).
- **Ile wydałeś:** **Ustawienia konta** → **Sztuczna inteligencja** pokazuje wydatki z tego miesiąca na tym urządzeniu. Tam ustawisz też **Miesięczny limit wydatków na obrazy i teksty AI** – po jego przekroczeniu Makietka nie wygeneruje obrazu ani tekstu, dopóki limitu nie zmienisz.
- Obraz narysuje też asystent AI na Twoje polecenie, np. „wstaw na stronę 3 zdjęcie zachodu słońca nad morzem” (rozdział „25.6 Asystent AI w Makietce (własny klucz)”) – w rozmowie napisze, co rysuje i ile to mniej więcej kosztuje.

**Jak zdobyć klucz Gemini**

1. Wejdź na stronę Google AI Studio (aistudio.google.com) i zaloguj się kontem Google.
2. Kliknij **Get API key** → **Create API key**. Skopiuj klucz.
3. Żeby generować obrazy, w Google AI Studio włącz płatności (**Billing**) – bez nich działają tylko darmowe teksty.
4. W Makietce: **Ustawienia konta** → **Sztuczna inteligencja** → **Czat w Makietce** → **Dodaj klucz** → **Google Gemini**, wklej klucz. Za pierwszym razem ustalisz **hasło do kluczy AI** – klucz jest zaszyfrowany (rozdział „25.6 Asystent AI w Makietce (własny klucz)”).

## 8. Tabela

Tabela na stronie — do cenników, planów, list. To co innego niż tabela danych do powielania stron (rozdział „14 Tabele danych”).

### 8.1 Wstawianie tabeli

**Tabela** otwiera okno **Wstaw tabelę**:

| Pole | Znaczenie |
|---|---|
| **Wiersze** | Liczba wierszy (1–60). |
| **Kolumny** | Liczba kolumn (1–12). |
| **Najmniejsza wysokość wiersza (mm)** | Wiersz nie będzie niższy; rośnie, gdy tekst się nie mieści. |
| **Pierwszy wiersz to nagłówek** | Pierwszy wiersz pogrubiony, z grubszą linią pod spodem. |

Tabelę przesuwasz, powiększasz i obracasz w całości, jak każdy element. **Pojedyncze kliknięcie komórki** zaznaczonej tabeli wybiera tę komórkę (rozdział „8.3 Wiersze, kolumny i ich rozmiar”), **dwukrotne** — zaczyna w niej pisanie (rozdział „8.2 Pisanie w komórkach”).

![Tabela](https://makietka.app/img/instrukcja/tabela.png)

### 8.2 Pisanie w komórkach

Kliknij komórkę dwa razy, żeby w niej pisać. `Tab` przechodzi do następnej komórki, `Shift`+`Tab` do poprzedniej; `Tab` w ostatniej komórce dodaje wiersz. Komórka to zwykły tekst: pogrubisz w niej fragment, zmienisz czcionkę, wstawisz pole z danych (rozdział „15 Pola w tekście”). Wiersz rośnie razem z tekstem — także na stronach powielonych z danych.

### 8.3 Wiersze, kolumny i ich rozmiar

**Cała tabela**: **Wiersze** i **Kolumny** **−** **+** (ostatni wiersz i kolumna), **Pierwszy wiersz to nagłówek**, **Szerokość tabeli** w mm (kolumny zmieniają się proporcjonalnie), **Wysokość wierszy** (najmniejsza — wiersz rośnie sam z tekstem) i **Wyrównaj szerokości kolumn**.

![Cała tabela](https://makietka.app/img/instrukcja/k-tabela-cala.png)

**Kolumna i wiersz** — kliknij raz komórkę zaznaczonej tabeli (albo pisz w niej): szerokość tej kolumny i wysokość tego wiersza w mm, **Kolumna przed**, **Kolumna po**, **Wiersz nad**, **Wiersz pod** i usuwanie.

![Kolumna i wiersz wybranej komórki](https://makietka.app/img/instrukcja/k-tabela-komorka.png)

**Szerokości wszystkich kolumn** (część zwinięta) — szerokość każdej kolumny w mm, jedna pod drugą.

Granicę kolumn przesuniesz też myszą: przy zaznaczonej tabeli nad granicami kolumn są niebieskie znaczniki. Kolumna obok zwęża się o tyle samo, a ostatni znacznik zmienia szerokość całej tabeli.

### 8.4 Scalanie komórek

W trakcie pisania w komórce: **Scal z komórką po prawej** i **Scal z komórką poniżej**. Klikając kilka razy, zrobisz komórkę na kilka kolumn albo wierszy. **Rozdziel komórki** wraca do pojedynczych komórek.

### 8.5 Linie i tła

| Część | Co ustawisz |
|---|---|
| **Linie tabeli** | Kolor i grubość linii (0 — bez linii). |
| **Linie wiersza, kolumny, tabeli** | Które linie — zewnętrzne, poziome, pionowe — dla tego wiersza, tej kolumny albo całej tabeli. |
| **Linie tej komórki** | Każda krawędź komórki osobno: jak w tabeli, inna albo bez linii. |
| **Tło wierszy** | Kolor wiersza nagłówka i co drugiego wiersza (tabela w paski). |
| **Tekst w komórkach** | Czcionka, rozmiar, kolor, wyrównanie i odstęp od brzegu komórki. |

## 9. Warstwy

Lista wszystkich elementów strony — do zaznaczania, ukrywania i zmiany kolejności.

### 9.1 Panel Warstwy

Panel **Warstwy** pokazuje wszystkie elementy otwartej strony, od leżącego na wierzchu do leżącego na spodzie. Na komputerze to zakładka **Warstwy** u góry prawej kolumny (`F7`), z liczbą elementów strony; na telefonie otwiera go przycisk **Warstwy** na dole ekranu.

![Warstwy](https://makietka.app/img/instrukcja/warstwy.png)

### 9.2 Wiersz warstwy

| W wierszu | Co robi |
|---|---|
| **Nazwa** | Kliknięcie zaznacza element, podwójne kliknięcie zmienia nazwę. |
| **Uchwyt ⋮⋮** | Przeciągnij wiersz, żeby zmienić kolejność — myszą albo palcem. |
| **Oko** | Ukrywa element. Ukryty element nie jest drukowany. |
| **Kłódka** | Blokuje położenie i rozmiar. |
| **⋯** | **Na wierzch**, **Wyżej**, **Niżej**, **Na spód**, **Zmień nazwę**, **Kopiuj wygląd** (rozdział „4.13 Kopiuj wygląd (malarz formatów)”), **Zapisz w bibliotece** (rozdział „4.8 Biblioteka”). |

Zaznaczenie na liście przydaje się, gdy element leży pod innym i trudno w niego trafić na stronie.

### 9.3 Grupy, tabele i wzorce na liście

- Trójkąt przy grupie albo tabeli rozwija jej zawartość. Kliknięcie elementu grupy otwiera grupę z tym elementem zaznaczonym (rozdział „4.5 Grupy”); kliknięcie komórki tabeli zaczyna w niej pisanie.
- Na górze i na dole listy są elementy wzorców strony (nad treścią i pod treścią). Nie zmienisz ich tutaj — kliknięcie otwiera wzorzec do edycji (rozdział „11.5 Własny wzorzec i edycja”).

## 10. Strony, sekcje i rozkładówki

Kolejność stron, sekcje o różnych formatach, rozkładówki, okładka z grzbietem i numeracja.

### 10.1 Panel stron

Panel z lewej pokazuje miniatury wszystkich stron w kolejności druku, pogrupowane w sekcje (szare nagłówki). Kliknięcie miniatury otwiera stronę. Strona powielana z danych ma znaczek **×N** — tyle razy wyjdzie w wydruku (rozdział „16 Serie”). Miniatury zapamiętują się na urządzeniu: przy kolejnym otwarciu projektu pokazują się od razu, a od nowa rysują się tylko strony zmienione od tamtej pory.

Na telefonie strony stoją w poziomym pasku, który przewijasz palcem.

![Pasek stron na telefonie](https://makietka.app/img/instrukcja/k-strony-telefon.png)

![Panel stron z menu strony](https://makietka.app/img/instrukcja/strony.png)

### 10.2 Dodawanie i porządkowanie stron

- Kafelek **+** na końcu stron sekcji dodaje pustą stronę za bieżącą.
- **Sekcja** na dole panelu tworzy nową sekcję.
- **Przeciągnij miniaturę**, żeby zmienić kolejność; upuszczona w innej sekcji przechodzi do niej.
- **⋯** na miniaturze: **Zmień nazwę**, **Duplikuj**, **Przesuń wyżej**, **Przesuń niżej**, **Usuń stronę**.
- **⋯** przy nagłówku sekcji: **Ustawienia sekcji**, **Dodaj stronę do sekcji**, **Przesuń sekcję wyżej**, **Przesuń sekcję niżej**, **Usuń sekcję**.

### 10.3 Właściwości strony

Gdy nic nie jest zaznaczone, panel właściwości pokazuje ustawienia otwartej strony:

| Ustawienie | Znaczenie |
|---|---|
| **Nazwa strony** | Nazwa na liście stron. |
| **Sekcja** | Przeniesienie strony do innej sekcji. |
| **Tło** | Kolor tła tej strony. |
| **Wzorce** | Wzorce z sekcji albo własny wybór dla tej strony (rozdział „11.4 Na których stronach jest wzorzec”). |
| **Seria** | Powielanie strony z tabeli danych (rozdział „16 Serie”). |
| **Prowadnice** | Prowadnice wpisane liczbą (rozdział „12.4 Linijki i prowadnice”). |
| **Wklej skopiowane elementy** | Wkleja elementy ze schowka w to samo miejsce. |

![Ustawienia strony: seria](https://makietka.app/img/instrukcja/k-seria.png)

### 10.4 Ustawienia sekcji

Sekcja to część publikacji z własnymi ustawieniami, np. „Okładka” i „Środek”. Okno otworzysz przyciskiem formatu na górnym pasku albo **⋯** przy nagłówku sekcji → **Ustawienia sekcji**.

| Ustawienie | Znaczenie |
|---|---|
| **Nazwa sekcji** | Nazwa na liście stron. |
| **Układ stron** | **Pojedyncze** albo **Rozkładówki** (rozdział „10.5 Rozkładówki”). |
| **Typ sekcji** | Czym sekcja jest w publikacji – karta z ikoną i opisem: **Zwykła**, **Blok (środek książki)**, **Okładka** (rozdział „10.6 Okładka z grzbietem”), **Wyklejka przednia** i **tylna**, **Obwoluta**, **Wkładka**, **Podkładka / plecy**, **Ulotka składana**, **Kalendarz roczny**, **Kalendarz trójdzielny**, **Wykrojnik**, **Arkusz użytków** (rozdział „10.11 Sekcje specjalne: obwoluta, ulotka, kalendarze, wykrojniki, użytki”), **Składanka / wycinanka** (rozdział „10.12 Składanki i wycinanki”), **Komiks** (rozdział „10.13 Komiks”). Typ sam ustala format, strefy, numerację i grzbiet okładki — nazwa sekcji nie ma na to wpływu. Typ wybierasz przy **Sekcja** i zmieniasz tutaj. |
| **Format** | Rozmiar strony w mm. Zmiana tutaj nie rusza elementów — żeby przeskalować je razem z formatem, kliknij **Zmień format i dopasuj elementy…** (rozdział „10.9 Zmiana formatu ze skalowaniem”). |
| **Marginesy i spad** | Wpisujesz je na schemacie strony, w mm. |
| **Pierwsza strona sekcji** | W rozkładówkach: **Prawa (jak w książce)** albo **Lewa (od razu pełna rozkładówka)**. Szybciej: w panelu **Właściwości** strony (nic nie zaznaczone) przełącznik **Zacznij sekcję od lewej strony** – zamienia strony lewe i prawe jednym kliknięciem, np. po dodaniu pojedynczej strony. |
| **Numeracja stron** | **Dalszy ciąg poprzedniej sekcji**, **Zacznij od numeru…** albo **Bez numerów (np. okładka)** (rozdział „10.8 Numeracja stron”). |
| **Składki (pilnuj liczby stron)** | **Bez pilnowania** albo co 4, 8, 16, 32 strony (rozdział „10.7 Składki”). |
| **Wzorce na stronach tej sekcji** | Wzorce domyślne stron sekcji (rozdział „11.4 Na których stronach jest wzorzec”). |
| **Podłoże (na czym drukujesz)** | **Biały papier**, **Kolorowy papier** (z kolorem) albo **Przezroczysta folia**. Kolor papieru widać na stronach, w podglądzie i w makiecie 3D, a folię – jako szachownicę; w PDF podłoże się nie drukuje (to papier, nie farba). Biel nie jest farbą: na kolorowym papierze i folii białe elementy wyjdą w kolorze podłoża – ustaw im **Biały poddruk** (Kolory do druku → Uszlachetnienie). „Sprawdź przed drukiem” o tym przypomina. |
| **Znaki cięcia w pliku PDF** | Znaki cięcia na stronach tej sekcji w pliku dla drukarni. |
| **Siatka linii bazowych** | **Odstęp** i **Pierwsza linia** (mm od góry) — wiersze tekstów z „Wyrównaj do siatki” stoją na tych liniach (rozdział „5.13 Siatka linii bazowych”). |

![Ustawienia sekcji](https://makietka.app/img/instrukcja/sekcje.png)

### 10.5 Rozkładówki

W sekcji z rozkładówkami strony tworzą pary: lewa i prawa, jak w otwartej książce.

- Lewą i prawą stronę edytujesz **razem**. Nowe elementy trafiają na stronę bieżącą — wybierasz ją kliknięciem w jej obszar.
- Marginesy są **lustrzane**: wewnętrzny przy grzbiecie, zewnętrzny przy krawędzi.
- Element może leżeć **przez grzbiet**, np. zdjęcie na całą rozkładówkę — każda strona wydrukuje swoją część. Element należy do strony, na której leży jego środek.
- Gruba ciemna linia to grzbiet. Tekstu nie kładź tuż przy nim — po zszyciu może go nie być widać; aplikacja ostrzega o elementach, które wystają w pas przy grzbiecie.
- Przycisk z dwiema kartkami obok powiększenia przełącza całą rozkładówkę i jedną stronę (na telefonie domyślnie jedna strona). Na stronie, która nie ma pary w rozkładówce (pierwsza albo ostatnia, np. pierwsza strona bloku książki), przycisk jest przygaszony: przełącza ustawienie, ale różnicę zobaczysz na stronach z parą.
- **Strona sama przechodzi z prawej na lewą** (i odwrotnie): gdy dodasz, usuniesz albo przesuniesz stronę przed nią (albo przełączysz **Zacznij sekcję od lewej strony**), jej elementy idą na lustrzane miejsca — numer przy zewnętrznej krawędzi zostaje przy zewnętrznej (z wyrównaniem do niej), zdjęcie przy grzbiecie zostaje przy grzbiecie, a ramka tekstu wpasowana w marginesy trafia w nowe marginesy. Tekst i obrazy się nie odwracają. Element, który ma zostać tam, gdzie jest, oznacz w panelu (**Inne** → **Stała pozycja, gdy strona zmieni bok**); element przez grzbiet należy do pary stron i się nie przenosi. Strony powielane z danych też: egzemplarz, który wypada na drugim boku, ma układ odbity.

![Rozkładówka](https://makietka.app/img/instrukcja/rozkladowki.png)

### 10.6 Okładka z grzbietem

Okładka to osobna sekcja z jedną szeroką stroną: tył, grzbiet i przód. Zrobisz ją w oknie sekcji (**Typ sekcji** → **Okładka**), w menu sekcji (**Zamień na okładkę z grzbietem**) albo od razu w oknie nowego projektu (pole **Okładka**).

| Ustawienie | Co znaczy |
|---|---|
| **Oprawa** | **Miękka klejona (z grzbietem)**, **Zeszytowa – szyta zszywkami (bez grzbietu)** albo **Twarda (tektura z zawinięciem)** — przy twardej ustawisz **Zawinięcie**, **Big**, **Naddatek tektury**, **Grubość tektury** (mm) i **Grzbiet**: **Zaokrąglony** (blok szyty z wypukłym grzbietem – makieta 3D pokazuje łuk) albo **Prosty** (płaski). |
| **Papier środka** | **Gramatura** — **Gramatura (g/m²)** i **Rodzaj papieru** (offset, kredowy mat, kredowy błysk, objętościowy) — albo **Grubość kartki** w mm od drukarni. |
| **Strony środka** | **Policz same** — ze wszystkich stron środka, razem z powieleniami serii — albo **Wpisz** liczbę. **Środek to sekcje** wybiera, które sekcje się liczą, gdy jest ich kilka. |

Schemat w oknie pokazuje tył, grzbiet i przód, a pod nim wynik, np. „Grzbiet 6,6 mm · Okładka 352,6 × 246 mm”. Szerokość i wysokość okładki liczą się same.

**Wymiary** — gdy drukarnia poda grzbiet albo cały rozmiar okładki:

| Wybór | Co się dzieje |
|---|---|
| **Policz same** | Grzbiet z papieru i liczby stron, rozmiar z formatu środka. |
| **Wpisz grzbiet** | **Grzbiet (mm)** od drukarni zamiast liczonego. Reszta liczy się jak zwykle. |
| **Wpisz rozmiar** | **Szerokość okładki** i **Wysokość okładki** (mm, bez spadu) — tył i przód dzielą resztę szerokości po równo wokół grzbietu. Grzbiet możesz też wpisać; puste pole — grzbiet liczony. |

![Wymiary okładki wpisane ręcznie](https://makietka.app/img/instrukcja/k-okladka-wymiary.png)

![Okno sekcji: okładka z grzbietem, schemat i wynik](https://makietka.app/img/instrukcja/k-okladka-okno.png)

Na płótnie przerywane linie pokazują zgięcia (grzbiet, bigi, zawinięcia), a niebieskie ramki — bezpieczne pola tyłu, grzbietu i przodu.

![Okładka na płótnie: tył, grzbiet, przód](https://makietka.app/img/instrukcja/okladka.png)

Gdy w środku przybędzie stron albo zmienisz papier, okładka przelicza się sama: tył zostaje, przód przesuwa się razem z grzbietem, napisy na grzbiecie zostają na jego środku, a tło na całą okładkę się rozciąga. W panelu elementu, w części **Inne**, lista **Na okładce trzyma się** (automatycznie, tyłu, grzbietu albo przodu) mówi, czego element się trzyma; przełącznik **Dopasuj szerokość do grzbietu** rozciąga pasek na grzbiecie na całą jego szerokość. Ostrzeżenie „Szerszy niż grzbiet” mówi, że element zachodzi na tył albo przód.

![Element przypięty do części okładki](https://makietka.app/img/instrukcja/k-okladka-przypiecie.png)

> **Uwaga:** wzorce przypisane do sekcji okładki nie przesuwają się same.

**Materiał okładki i rogi.** W tym samym oknie:

| Pole | Co wybierasz |
|---|---|
| **Materiał okładki** | **Okładka drukowana** (karton z nadrukiem) albo okleina bez nadruku: **Płótno introligatorskie**, **Skóra ekologiczna**, **Papier strukturalny**, **Aksamit (welur)**. |
| **Folia** | Przy okładce drukowanej: **matowa**, **błyszcząca**, **soft-touch** albo **bez folii**. |
| **Kolor okleiny** | Typowe kolory danej okleiny (np. płótno granatowe, bordowe, butelkowa zieleń) albo **Inny kolor…**. |
| **Rogi** | **proste** albo **zaokrąglone** 3, 5, 6 lub 10 mm — na płótnie czerwone łuki w narożnikach pokazują, co zostanie odcięte. |

Na okleinie grafika okładki się nie drukuje — zostają elementy ze złoceniem albo tłoczeniem (Kolory do druku → Uszlachetnienie). Makieta 3D pokazuje okleinę w wybranym kolorze, z fakturą tkaniny, skóry albo papieru, a na niej złocenia i tłoczenia. **Sprawdź przed drukiem** przypomina o okleinie i rogach.

**Specyfikacja dla drukarni** (menu **⋯** → **Inne formaty i import…**) pobiera dwa pliki: tekst do zamówienia albo maila i JSON. Są w nich formaty i liczby stron sekcji, oprawa i grzbiet, papier środka, materiał, folia i rogi okładki, tasiemka, składki, podłoże, tryb kolorów, kolory dodatkowe i uszlachetnienia.

### 10.7 Składki

Środek szyty albo klejony ze składek musi mieć liczbę stron podzielną przez wielkość składki. W ustawieniach sekcji wybierz **Składki**: co 4, 8, 16 albo 32 strony.

Na liście stron pod nazwą sekcji zobaczysz np. „46 z 48 – brakuje 2 do pełnej składki (×16)”. **Dopełnij pustymi** dodaje brakujące puste strony na końcu sekcji — cofniesz to jak każdą zmianę. **Sprawdź przed drukiem** też przypomni o niepełnej składce, a przy oprawie zeszytowej — o liczbie stron niepodzielnej przez 4.

![Licznik składki i „Dopełnij pustymi”](https://makietka.app/img/instrukcja/k-skladki.png)

### 10.8 Numeracja stron

Numer strony wstawisz polem `{nr}` — najlepiej we wzorcu, żeby był na każdej stronie (rozdział „11.7 Pola we wzorcu”). Numeracja zależy od ustawień sekcji (rozdział „10.4 Ustawienia sekcji”) i liczy strony po powieleniu serii. Numerowane są tylko sekcje bloku (typ **Zwykła**, **Blok**, **Kalendarz roczny**): okładka, wyklejki, obwoluta, wkładka, podkładka i druki osobne nie mają numerów i nie przesuwają numeracji — pierwsza strona bloku ma numer 1 także wtedy, gdy przed nią stoją okładka i wyklejka. Inne zapisy numeru (rzymskie, z zerami) są w tabeli pól (rozdział „15.2 Pola dokumentu”).

### 10.9 Zmiana formatu ze skalowaniem

Kalendarz z A4 na A3, książka z B5 na A5 — format zmienisz razem z elementami:

- jedna sekcja: okno sekcji (rozdział „10.4 Ustawienia sekcji”) → **Zmień format i dopasuj elementy…**,
- cały projekt: **⋯** → **Zmień format projektu…**.

1. Wybierz **Nowy format** z listy albo wpisz **Szerokość (mm)** i **Wysokość (mm)**; **Zamień orientację** obraca kartkę.
2. Wybierz, **Co z elementami**:

| Sposób | Co się dzieje |
|---|---|
| **Skaluj wszystko** | Elementy, pismo, linie, marginesy, prowadnice i wzorce zmieniają się proporcjonalnie. **Skala**: **Zmieść całą stronę (wyśrodkuj)**, **Dopasuj do szerokości** albo **Dopasuj do wysokości**. |
| **Zostaw rozmiary, przesuń względem krawędzi** | Rozmiary zostają; element trzyma się najbliższej krawędzi albo środka. Tło i paski na całą szerokość lub wysokość rozciągają się na nową stronę. |
| **Tylko zmień format** | Elementy zostają tam, gdzie są. |

1. Podgląd **Teraz → Po zmianie** pokazuje pierwszą stronę przed i po. Pod nim są uwagi, np. ile elementów wyjdzie poza stronę.
2. **Zmień format**. Całą zmianę cofniesz jednym **Cofnij** (`Ctrl`+`Z`).

![Zmiana formatu z podglądem przed i po](https://makietka.app/img/instrukcja/k-format.png)

Okładka z grzbietem (rozdział „10.6 Okładka z grzbietem”) przelicza się sama po zmianie formatu środka. Elementy, które po zmianie wystają poza stronę, pokaże **Sprawdź przed drukiem** (rozdział „20 Sprawdź przed drukiem”).

### 10.10 Gotowe sekcje (szablony dokumentów)

Cały gotowy dokument wstawisz jednym kliknięciem jako nową sekcję: kalendarz ścienny, planer na 365 dni, notes, zaproszenie, dyplomy dla listy osób, wizytówki, ulotkę, menu, rozdział książki i ponad 30 innych. Gdzie: na dole panelu stron przycisk **Gotowa** (obok **Sekcja**) i w Bibliotece kategoria **Gotowe sekcje** (rozdział „4.8 Biblioteka”). Szablony całych projektów (książka z okładką i wyklejkami, broszura…) są osobno — przy nowym projekcie (rozdział „2.2 Nowy projekt”).

![Gotowe sekcje – galeria szablonów](https://makietka.app/img/instrukcja/k-gotowe-sekcje.png)

1. Wybierz rodzaj u góry (**Książka**, **Kalendarze**, **Planery i notesy**, **Zaproszenia i dyplomy**, **Firma i reklama**, **Inne**) albo wpisz słowo w **Szukaj**. Miniatura pokazuje pierwszą stronę w formacie Twojego projektu, a pod nią widać, ile stron powstanie. Plakietka **z danymi** – strony biorą treść z tabeli (np. 365 dni, osoby do dyplomów).
2. Kliknij szablon. Zobaczysz podgląd pierwszych stron i ustawienia: - pytania szablonu, np. **Rok** kalendarza albo **Liczba stron** notesu, - **Kolory**: kolory marki (gdy masz zestaw marki, rozdział „27.9 Zestaw marki”), kolory szablonu albo jedna z gotowych palet, - szablony z własnym formatem (wizytówka 85 × 55 mm, dyplom A4 poziomo, etykieta 70 × 40 mm) mają przełącznik formatu – odznacz go, żeby szablon dopasował się do formatu sekcji.
3. **Wstaw jako nową sekcję**. Sekcja staje za bieżącą, a edytor przechodzi na jej pierwszą stronę.

![Szczegóły szablonu – podgląd, rok i kolory](https://makietka.app/img/instrukcja/k-gotowe-szczegoly.png)

Szablon nie jest zamrożonym plikiem: buduje się dla Twojego formatu, marginesów i spadu, w kolorach i czcionkach marki. Po wstawieniu to zwykłe strony, wzorce (np. numer strony), style i tabela danych z serią (rozdział „14 Tabele danych”, „16 Serie”) – zmienisz w nich wszystko jak we własnych. Szare pola to miejsca na zdjęcia: wstaw do nich obraz (rozdział „7.7 Obraz w kształcie”). Całą wstawioną sekcję usuwa jedno **Cofnij** (`Ctrl`+`Z`).

### 10.11 Sekcje specjalne: obwoluta, ulotka, kalendarze, wykrojniki, użytki

Sekcja specjalna działa jak okładka z grzbietem (rozdział „10.6 Okładka z grzbietem”): wie, czym jest wydrukowana rzecz. Sama liczy swój format, podpisuje na stronie strefy (panele, skrzydełka, klapy), rysuje linie zgięć (bigi, przerywane), perforacji (kropkowane) i cięcia (ciągła różowa linia), ostrzega o tekście na zgięciu i o elementach poza linią cięcia, a w pliku PDF daje arkusz w pełnym wymiarze. Wybierasz ją jako **Typ sekcji** przy **Sekcja** albo w ustawieniach sekcji (rozdział „10.4 Ustawienia sekcji”). Schemat w oknie pokazuje strefy i zgięcia na bieżąco, pod nim wymiary arkusza.

![Ulotka składana w ustawieniach sekcji](https://makietka.app/img/instrukcja/k-sekcja-ulotka.png)

| Typ | Co liczy |
|---|---|
| **Wyklejka przednia / tylna** | Twarda oprawa: arkusz o szerokości dwóch stron bloku, ze zgięciem pośrodku. Połowa **Na okładce (przyklejona)** przykleja się do wnętrza okładki, druga to pierwsza (przednia) albo ostatnia (tylna) luźna kartka książki. **Zadruk**: czysta, zadrukowana strona widoczna albo obie strony; **Papier** (g/m²) — luźna kartka dochodzi do grubości grzbietu. Wyklejka nie ma numerów stron. |
| **Obwoluta ze skrzydełkami** | Tył, grzbiet i przód z twardej okładki projektu (płyty i grzbiet), dwa skrzydełka (**Skrzydełko**, 0 – około połowy przodu) i zapas na zgięcie przy płycie. Przybędzie stron – obwoluta przeliczy się sama, a elementy przodu przesuną się razem z nim. |
| **Ulotka składana** | Arkusz na 2, 3 albo 4 panele, **Złożenie**: **Zwijane** (łamana C – panel składany do środka jest węższy o **Skrót**, żeby się nie zaginał) albo **Harmonijka** (Z – panele równe). Sekcja ma dwie strony: zewnętrzną (z panelem **Okładka**) i wewnętrzną. |
| **Kalendarz z datami (rok)** | **Rok**, **Strona na** miesiąc, tydzień albo dzień, początek tygodnia i **Święta** (Polska: stałe i ruchome – Wielkanoc, Zielone Świątki, Boże Ciało) oraz **Język nazw miesięcy i dni** w danych (polski, angielski, ukraiński). Tworzy tabelę danych i serię: pierwsza strona sekcji powiela się dla każdego miesiąca, tygodnia albo dnia. Zmiana roku przelicza wszystko. |
| **Kalendarz trójdzielny** | Główka, trzy kalendaria jedno pod drugim, okienko na środkowym i pasek reklamowy – z bigiem pod główką i perforacjami. |
| **Wykrojnik** | **Koperta** (C6, DL, C5, kwadrat), **Teczka ofertowa** z kieszenią i nacięciami na wizytówkę albo **Pudełko** (długość, szerokość, wysokość → siatka z wieczkiem, dnem, klapkami i zakładką klejową). **Zadruk z obu stron** dodaje drugą stronę – wnętrze arkusza: strefy, zgięcia i linia cięcia są na niej odbite w poziomie, tak jak wypadną po odwróceniu arkusza, więc wnętrze pudełka czy koperty projektujesz w dobrym miejscu. Linie wykrojnika idą do PDF tylko z pierwszej strony; makieta 3D pokazuje wnętrze. |
| **Arkusz użytków** | Naklejki, wizytówki, etykiety: projektujesz jeden użytek (albo kolejne z danych – seria), a w PDF stoją obok siebie na arkuszu (SRA3, A3, A4, B2) ze znakami cięcia. **Cięcie**: prostokąt (gilotyna), **naklejka** z zaokrąglonymi rogami, **naklejka okrągła / owalna** (koło albo owal w wymiarach użytku) albo **zawieszka z otworem** – ścięte górne rogi (ścięcie w polu zaokrąglenia) i otwór Ø 5 mm na sznurek; kontrola przed drukiem ostrzega o elementach w otworze i poza wykrojem. Gotowy szablon: **Zawieszki na prezenty** (dla kogo, życzenia, od kogo – z tabeli). |

![Wykrojnik pudełka na stronie: strefy, zgięcia i linia cięcia](https://makietka.app/img/instrukcja/k-sekcja-wykrojnik.png)

**Pola kalendarza z datami** do wstawienia w tekst (rozdział „15 Pola w tekście”): `{data}`, `{dzien}`, `{miesiac}`, `{dzien_tygodnia}`, `{tydzien}`, `{swieto}`; kolumna `wolne` ma wartość „tak” w niedziele i święta – użyj jej w kolorze zależnym od danych (rozdział „17 Wygląd z danych”), żeby święta były czerwone. Własne kolumny dopisane do tej tabeli zostają po zmianie roku.

**W pliku PDF** (rozdział „21 Eksport do PDF i PNG”): linia cięcia wykrojnika jest osobnym kolorem dodatkowym **CutContour**, zgięcia – **Crease**, perforacje – **Perforation**: drukarnia ich nie drukuje, tylko wycina, biguje i perforuje. Przy obwolucie, ulotce i kalendarzu trójdzielnym (cięte prosto) zgięcia i perforacje są zaznaczone kreskami poza formatem, obok znaków cięcia. Arkusz użytków składa się sam, gdy w eksporcie jest **Układ arkuszy: Zwykły**. Uwagi o tekście na zgięciu i elementach poza linią cięcia pokazuje też **Sprawdź przed drukiem** (rozdział „20 Sprawdź przed drukiem”).

Gotowe sekcje (rozdział „10.10 Gotowe sekcje (szablony dokumentów)”) **Broszura składana**, **Wizytówki** i **Etykiety i naklejki** wstawiają się od razu jako ulotka składana i arkusz użytków, a **Okładka** w twardej oprawie — razem z dwiema czystymi wyklejkami.

**Książka w twardej oprawie** składa się z sekcji typów: **Okładka** (oprawa twarda), **Wyklejka przednia**, **Blok**, ewentualnie **Wkładka** (np. zdjęcia na kredzie — z własnym papierem, bez numerów stron) i **Wyklejka tylna**. Grzbiet okładki liczy się z bloku i dodaje luźne kartki wyklejek i kartki wkładek, każde swoim papierem. **Sprawdź przed drukiem** (rozdział „20 Sprawdź przed drukiem”) ostrzega, gdy twarda okładka nie ma wyklejek (przycisk **Dodaj wyklejki** dopisuje obie, czyste), i gdy wyklejka stoi przy miękkiej oprawie. Twarda okładka może mieć też **Zakładkę – tasiemkę w grzbiecie** w wybranym kolorze. W eksporcie PDF (rozdział „21 Eksport do PDF i PNG”) **Pliki dla drukarni: okładka, wyklejki, blok…** daje osobny plik dla każdej części: okładki, obwoluty, wyklejek, bloku, wkładek i każdego druku osobnego.

Sekcja ze starszego projektu, która w nazwie ma „wyklejka”, a typ zwykły, dostaje raz podpowiedź „Sekcja … wygląda na wyklejkę – ustawić typ…?” z przyciskiem **Ustaw typ**. To tylko propozycja — bez kliknięcia sekcja zostaje zwykła.

### 10.12 Składanki i wycinanki

Model z papieru albo kartonu z wielu części – domek, pudełko z przegródkami, bryła, zabawka – robisz w sekcji typu **Składanka / wycinanka**. Każda strona tej sekcji to jeden **arkusz** z częściami. W ustawieniach sekcji:

- **Arkusz** – A4, A3, A5, Letter (drukarka domowa) albo **Własny** (arkusz drukarni, ploter), pionowo albo poziomo;
- **Materiał** – papier albo karton z **gramaturą** (grubość liczy się sama: karton 300 g/m² ≈ 0,39 mm), tektura albo własna grubość w milimetrach; od grubości zależy szerokość szczelin;
- **Druk i cięcie** – **drukarka domowa** (linie cięcia i zgięć są wydrukowane – tniesz nożyczkami i nożykiem) albo **drukarnia z ploterem** (linie idą do PDF jako osobne kolory: cięcie, zgięcia i klej – drukarnia ich nie drukuje); **margines drukarki** – pas przy brzegu, którego drukarka nie zadrukuje;
- **Druga strona arkusza** – nieużywana, też drukowana albo **tylko miejsca klejenia** (bez druku).

Marginesy sekcji równają się marginesowi drukarki, a spadu nie ma – model wycina się po obrysie części.

W tej sekcji pasek wstawiania ma dodatkowe narzędzia:

| Narzędzie | Co robi |
|---|---|
| **Szablon** | Gotowy model z wymiarów: **Pudełko z wieczkiem nakładanym** (dwie części – wieczko jest większe o dwie grubości materiału i 0,5 mm luzu, więc nakłada się ciasno, ale bez wciskania), **Pudełko z klapą wsuwaną** (wieko na zawiasie z językiem wsuwanym za przednią ścianę – otwiera się i zamyka bez kleju), **Pudełko z zatrzaskiem** (język wieka wchodzi w szczelinę w przedniej ścianie, szerokiej na grubość materiału + 0,2 mm), **Koło obrotowe** do książek (dwa krążki na ćwieku – górny z okienkiem na jedno z 3–12 pól dolnego; okienko i krzyżyk na ćwiek to linie cięcia), **Suwak** do książek (kartka z nacięciem przy brzegu i pasek w kształcie litery T – wąska część przechodzi przez nacięcie, szeroki koniec zostaje pod kartką i nie pozwala wyciągnąć paska; parametry: szerokość paska i ruch), **Pudełko-poduszka** (dwie ściany z łukami na końcach: łuk cięcia wypukły i **zgięcie po łuku** wklęsłe – po wciśnięciu końców do środka pudełko zamyka się samo; zgięcie po łuku drukuje się jako big po krzywej, a makieta 3D pokazuje je płasko, bo karton gnie się po krzywej sprężyście), **Klapki** do książek (lift-the-flap: 1–6 okienek wyciętych z trzech stron i zgiętych na czwartej – zgięcie działa jak zawias; druga kartka pod spodem na ukryte obrazki, klej tylko poza okienkami), **Tacka**, **Prostopadłościan**, **Graniastosłup** (3–12 boków), **Ostrosłup**, **Przegródki wsuwane na krzyż** (krótsze o dwie grubości, niższe o jedną, ze szczelinami grubość + 0,2 mm), bryły o krzywych ścianach – **Walec**, **Stożek**, **Stożek ścięty** (kubek, abażur) i **Kula z klinów** (globus, 4–24 klinów – każdy przykleja się zakładkami do następnego), **Wazon** (bryła obrotowa z profilu, 6–32 segmentów – pasy ścian i płaskie dno), gotowe modele **Domek z dachem dwuspadowym**, **Samochód** i **Żółw** (skorupa z segmentów, głowa, łapy i ogon – doklejane pod skorupę) (bryły z sylwetki rozłożone automatycznie, jak w **Model 3D**): płaszcz rozwinięty dokładnie (kąt wycinka liczony z wysokości i średnic), dno i wieko z wielu krótkich boków, zakładki wzdłuż łuku z jednym numerem (szew – kontrola sprawdza, czy obie strony mają tę samą długość) – **Kartka pop-up ze zgięciem V** (trójkąt przyklejony do dwóch skośnych pól pod tym samym kątem do grzbietu co jego brzegi – na rozłożonej kartce leży płasko, przy zamykaniu wstaje i chowa się w środku; kąt 15–75°), **Kartka pop-up z platformą** (kartka i pasek przyklejony zakładkami do pól po obu stronach grzbietu: po otwarciu stoi jak pudełko, po zamknięciu leży płasko w środku; **Warstwy: 2** dokleja na nim drugą, mniejszą platformę) oraz **Kartka pop-up (wycinanka)**: jeden arkusz z nacięciami i zgięciami, z którego po otwarciu kartki pod kątem prostym wyskakują pudełka (1–4, głębokość i wysokość do wyboru; nacięcia kończą się przed brzegiem, więc po zamknięciu nic nie wystaje); **Makieta 3D** pokazuje ją otwartą pod kątem prostym z wyskoczonymi pudełkami). Części mają zgięcia, zakładki i numery par; okno podaje grubość materiału sekcji. |
| **Część** | Nowa część – prostokąt 60 × 40 mm z literą (A, B, C…). |
| **Z kształtu** | Zaznaczony prostokąt, wielokąt, elipsę albo kształt z pióra (rozdział „6 Kształty, linie i kolory”) zamienia w część – dowolny obrys. Łuki z pióra zostają łukami (gęsto, co ok. 2 mm), więc okrągłe kształty tną się gładko. |
| **Bryła z kształtu** | Zaznaczony kształt to podstawa bryły: **graniastosłup** (ściany prostopadłe o wybranej wysokości, wieko przy pierwszej ścianie) albo **ostrosłup** (ściany do wierzchołka nad środkiem podstawy), albo **ściany z dachem** – dwie bryły łączone: ściany z dnem i osobny dach (ostrosłup bez podstawy, rozłożony wachlarzem wokół szczytu, z **Wysokością dachu**); zakładki u góry ścian mają te same numery par co dolne brzegi dachu, więc dach nakleja się na ściany jak na domku. Powstaje jedna część z siatką – ściana na każdym boku, zakładki z numerami par i zgięcia. Działa z dowolnym wielokątem, także wklęsłym (gwiazda, litera L) – przy wklęsłym sprawdź, czy ściany na siatce nie nachodzą na siebie. |
| **Model 3D** | Bryła z programu 3D albo z sieci (**OBJ** albo **STL**) rozłożona na płasko – jak w programach do papierowych modeli: Makietka dzieli ściany na trójkąty, rozkłada je wzdłuż najbardziej płaskich krawędzi (płaskie ściany zostają w całości, bez linii), wstawia zgięcia góra i dolina z kątem oraz zakładki z numerami par. Gdy część nachodziłaby sama na siebie, kolejne ściany idą do następnej części. Podajesz największy wymiar modelu w mm; potem **Rozłóż** układa części na arkuszach. Najlepiej modele do kilkuset ścian (w Blenderze: Decimate). Do OBJ możesz dołączyć plik **MTL** (wybierz oba naraz) – każda część dostaje kolor materiału, który zajmuje w niej najwięcej miejsca; bez MTL materiały dostają kolory z palety. Gdy model ma **teksturę** (współrzędne UV w OBJ i obrazek `map_Kd` w MTL), wybierz razem z nimi plik obrazka (PNG, JPG albo WebP) – każda część dostaje nadruk: obrazek przeniesiony na jej ściany dokładnie tak, jak leży na modelu. Nadruk trafia do **Obrazów projektu** („… – nadruk.png”) i przesuwa się razem z częścią przy **Rozłóż**; po **Rozetnij** i **Scal** znika (obejmował całą część). Gdy obrazka brakuje, Makietka mówi, którego pliku szuka. |
| **Zgięcie** | Dwa kliknięcia na krawędziach części: linia zgięcia dzieli ją na ściany. Linia po samej krawędzi albo poza częścią się nie doda. |
| **Połącz** | Kliknij przy krawędzi, która dostanie **zakładkę klejową**, potem przy krawędzi innej części (albo tej samej), do której się przykleja – obie dostają **ten sam numer**. Drugie kliknięcie w środku ściany zamiast przy krawędzi dodaje tam **miejsce klejenia** o długości krawędzi. Gdy krawędzie mają różne długości, aplikacja o tym powie. |
| **Klej** | Kliknięcie w części dodaje miejsce klejenia (z `Shift` – na spodzie, bez druku, gdy druga strona arkusza jest na klej). |
| **Linia klejenia** | Klejenie nie zawsze jest przy krawędzi: linia pomocnicza w **dowolnym miejscu ściany** – nie musi dochodzić do krawędzi ani być zamknięta. Bez zaznaczenia: dwa kliknięcia w części (początek i koniec). Krzywą, falę albo łamaną narysuj na części linią, łukiem albo piórem, zaznacz i użyj **Linia klejenia** – zamieni się w linię klejenia (zamknięty kształt, np. okrąg, też). Potem **Połącz**: krawędź albo zakładka innej części, a potem linia – dostają ten sam numer. **Prosta** linia: doklejona część stanie pod kątem (zagnie się na linii); **krzywa**: wygnie się i zawinie wzdłuż niej. Linia drukuje się zieloną kreską z numerem, a w pliku dla drukarni idzie na płytę kleju; w panelu części (**Linie klejenia**) zobaczysz długość, zmienisz numer albo przeniesiesz ją na spód. **Sprawdź przed drukiem** porówna długość krawędzi i linii, a instrukcja montażu powie, czy przyklejana część stanie pod kątem, czy zawinie się po krzywej. |
| **Nacięcie** | Linia cięcia w środku części albo od jej krawędzi, **pod dowolnym kątem** – dwa kliknięcia (końce przyciągają się do wierzchołków, końców zgięć i innych nacięć, do 1,5 mm). Krzywe i łamane: narysuj linię, łuk albo kształt piórem na części, zaznacz i użyj **Nacięcie** – powstaje jedno nacięcie z wielu odcinków. Nacięcia razem ze zgięciami dzielą ścianę: np. dwa skośne nacięcia od końców zgięcia dają trójkątną klapkę, która w makiecie 3D odchyla się na swoim zgięciu (wycinanka pop-up). Nacięcie drukuje się na płycie cięcia razem z obrysem; w panelu części (**Nacięcia**) widać długość i można je usunąć. **Sprawdź przed drukiem** ostrzega, gdy nacięcie wychodzi poza część. Szczelina (**Szczelina**) to co innego – wąski otwór z szerokością na wypustkę. |
| **Wycięcie** | Otwór w części: narysuj na niej zamknięty kształt (prostokąt, elipsę, wielokąt, kształt z pióra), zaznacz go i użyj **Wycięcie**. Kawałek w środku wypada – w edytorze ma szare kreskowanie (to odpad), w makiecie 3D w ścianie jest dziura. **Okienko z drzwiczkami**: zamiast wycięcia zrób **Nacięcie** na trzech bokach, a czwarty bok zegnij (**Zgięcie** albo nacięcia od końców zgięcia) – drzwiczki odchylają się na zawiasie i odsłaniają otwór. |
| **Na część** | Ściana to nie tylko kolor: zaznacz tekst, obraz, kształt albo ozdobnik leżący na części i użyj **Na część** – element wchodzi na ścianę i od tej pory jest częścią części: przesuwa się i obraca razem z nią, zostaje na swoim miejscu, gdy zmieniasz zgięcia i zakładki, jedzie z nią przy **Rozłóż** (elementy leżące w całości na części **Rozłóż** umieszcza na niej sam), przy **Rozetnij** trafia do kawałka, na którym leży, a w makiecie 3D jest na swojej ścianie i zgina się z nią. Grafika ściany jest **przycięta do obrysu części** – to, co wystaje, nie drukuje się poza linią cięcia ani na zakładkach. Panel części → **Na ścianach** pokazuje, ile elementów jest na ścianach; **Wyjmij z części (do edycji)** zwraca je na stronę w tym samym miejscu – np. żeby poprawić tekst – potem znowu **Na część**. |
| **Rozłóż** | Wszystkie części sekcji układają się od nowa na arkuszach – rzędami w polu druku (bez marginesu drukarki), najwyższe najpierw; część, która nie mieści się poziomo, obraca się o 90°; brakujące arkusze dochodzą na końcu sekcji (przy druku dwustronnym części idą na pierwszą stronę arkusza). Inne elementy stron zostają. Część za duża nawet po obróceniu zostaje na miejscu – aplikacja o tym powie. |
| **Instrukcja** | Instrukcja montażu z modelu: co wydrukować (materiał, gramatura), które części wyciąć (z numerami arkuszy), ile zgięć „od siebie” i „do siebie” ma każda część, potem klejenie par po kolei – „Posmaruj klejem zakładkę 3 (część A) i przyklej pod krawędź 4 części B z numerem 3”, „Wsuń wypustkę 7 w szczelinę 7”. **Pobierz (.txt)** albo **Wstaw jako stronę** – nowa sekcja A4 za arkuszami z ponumerowanymi krokami (do poprawienia jak zwykły tekst). |
| **Szczelina** | Dwa kliknięcia w części: nacięcie na wypustkę albo przegródkę – szerokość to grubość materiału + 0,2 mm luzu. |
| Rozetnij (w panelu części) | Dwa kliknięcia na krawędziach dzielą część na dwie – np. gdy po **Model 3D** część nie mieści się na arkuszu. Krawędzie zachowują zakładki i numery, zgięcia trafiają do swojej części (przecinające linię są do niej przycinane), a na linii cięcia powstaje nowa para: zakładka w jednej części, krawędź do sklejenia w drugiej. |
| Scal (w panelu części) | Kliknięcie przy krawędzi z numerem pary łączy obie części w jedną: druga obraca się i przesuwa tak, by krawędzie pary się pokryły, a krawędź klejenia staje się zgięciem (góra, 90°). Gdy części nachodziłyby na siebie, Makietka odmawia – zostają osobno. |

`Esc` kończy narzędzie. Część przesuwasz i obracasz jak każdy element; nie da się jej rozciągnąć (wymiary są wymiarami modelu). Zaznaczona część ma w panelu **Właściwości**:

- **Część** – nazwę (literę), kolor ścian, przełącznik **Numery par i nazwa części** i przyciski narzędzi;
- **Krawędzie** – każda krawędź z długością i rodzajem: **Cięcie**, **Zakładka klejowa** (z szerokością), **Do sklejenia (bez zakładki)** albo **Wypustka do szczeliny** (z długością) – i **numerem pary**;
- **Zgięcia** – **góra** (od siebie, kreska–kropka – nadruk zostaje na zewnątrz; tak są zgięcia szablonów i nowe zgięcia) albo **dolina** (do siebie, kreski) i **kąt po złożeniu** – kąt między ścianami w gotowym modelu (pudełko 90°, ściany sześciokątnego graniastosłupa 120°), a w kartce pop-up przełącznik **Grzbiet kartki (pop-up)**;
- **Miejsca klejenia** i **Szczeliny** – numer pary, wymiary, na spodzie, usuwanie.

Na arkuszu zakładki są jasnoszare z numerem pary, a ten sam numer stoi przy krawędzi albo w miejscu, do którego się przyklejają – po wycięciu wiesz, co z czym skleić. Plik dla plotera (menu **⋯** → **Inne formaty i import…**) i PDF dla drukarni dostają obrys cięcia części z zakładkami i szczelinami, zgięcia (także u nasady każdej zakładki) i miejsca klejenia.

**Co się z czym łączy.** Gdy nic nie jest zaznaczone, panel strony w sekcji składanki ma listę **Połączenia**: każdy numer z tym, co go nosi, np. „1 – A: zakładka 2 ↔ B: krawędź 4”, a przy kilku arkuszach także numer arkusza. Najechanie na pozycję podświetla na pomarańczowo obie strony pary na arkuszu, kliknięcie zaznacza część. Numer bez pary albo użyty więcej niż dwa razy ma pasek ostrzeżenia. Najechanie myszą na część podświetla wszystkie jej pary.

**Sprawdź przed drukiem** (rozdział „20 Sprawdź przed drukiem”) pilnuje modelu: część wystająca poza arkusz albo wchodząca w margines drukarki, części nachodzące na siebie razem z zakładkami (nie da się ich wyciąć), numer bez pary (nie wiadomo, do czego to przykleić), numer użyty więcej niż dwa razy, para krawędzi o różnych długościach, miejsce klejenia mniejsze niż zakładka, szczelina węższa niż materiał albo krótsza niż wypustka, a w kartce pop-up – część, która po zamknięciu kartki wystaje poza nią (o ile milimetrów), i kartka, która nie zamyka się na płasko, bo pasek platformy albo ramię V nie pasuje do odległości miejsc klejenia. Przy każdej uwadze **Otwórz wzór** zaznacza część.

**Makieta 3D** (rozdział „19.4 Makieta 3D”) ma dla sekcji składanki model **Składanka (model z części)**: najpierw arkusze leżą płasko nadrukiem do góry, potem każda część składa się po swoich zgięciach – z nadrukiem z arkusza na ścianach i kartonem w środku (**Złożone części** – stoją obok siebie tak, jak leżą na arkuszach). Ostatnie położenie, **Sklejony model**, skleja części po parach w jedną bryłę – od największej części kolejne dochodzą tam, gdzie mają się przykleić: krawędź do krawędzi (obrót taki, żeby zgadzały się wszystkie pary tej części; bez innych par – pod **Kątem po sklejeniu** z panelu krawędzi: 180° na płasko, jak przedłużenie, 90° prostopadle), krawędź do prostej linii klejenia, miejsca klejenia albo szczeliny – część staje prostopadle po stronie nadruku, krawędź do krzywej linii klejenia – część wygina się i zawija wzdłuż krzywej, z zachowaniem swoich zgięć (np. daszek paska zostaje zagięty). Ozdobniki, teksty i obrazy na ścianach jadą razem z nimi. Części bez par z resztą zostają na arkuszu.

**Pop-up w ruchu.** Gdy zgięcie kartki ma w panelu włączony **Grzbiet kartki (pop-up)** (szablony pop-up mają go od razu), w oknie makiety pojawia się suwak **Otwarcie kartki pop-up** (0–180°). Kartka otwiera się wokół grzbietu, a doklejone platformy, zgięcia V, drugie warstwy i wycinanki ruszają się tak, jak w prawdziwej książce: ściany są sztywne, zgięcia działają jak zawiasy, a miejsca klejenia trzymają doklejone części. Przy 180° wszystko leży płasko, przy 90° elementy stoją, a przy prawie zamkniętej kartce składają się do środka. Ustawienie zapisuje się w ujęciu.

**Elementy pod kątem z dowolnej części.** Nie trzeba szablonu V: narysuj na kartce z grzbietem dwie proste **linie klejenia** po obu stronach grzbietu (skośnie do niego) i połącz z nimi krawędzie dowolnej części – w makiecie część stanie pod kątem wynikającym z geometrii. Panel kartki przy każdej prostej linii podaje **kąt do grzbietu** i odległość od niego, a panel doklejonej części ma sekcję **Pop-up**: pod jakim kątem stoi przy kartce otwartej na 90°, jak daleko sięga od kartki i czy po zamknięciu chowa się w kartce, czy wystaje (o ile milimetrów).

### 10.13 Komiks

Komiks zrobisz jako zeszyt, książkę, luźne kartki albo plik do oglądania na ekranie. Wszystko działa bez AI; AI (z gwiazdką ✦) może pomóc napisać scenariusz i narysować kadry.

**Jak zacząć**

- **Z szablonu:** **Nowy projekt** → **Zacznij od: Gotowego szablonu** → **Komiks**. Dostajesz strony z gotowymi kadrami, przykładowy scenariusz, karty dwóch postaci (Ala i Ola) i miejsca (Miasteczko).
- **Od pustej strony:** **Nowy projekt** → **Zacznij od: Pustej strony** → zaznacz **To komiks – kadry, dymki, scenariusz i postacie**.
- **Do istniejącego projektu:** **Sekcja** → typ **Komiks** (rozdział „10.4 Ustawienia sekcji”).

W szablonie wybierasz **Formę** komiksu:

| Forma | Co dostajesz |
|---|---|
| **Zeszyt (broszura) z okładką – do druku** | Okładka zeszytowa (z miejscem na tytuł i rysunek) i strony komiksu, zszywane. |
| **Książka w miękkiej oprawie – do druku** | Okładka z grzbietem i strony komiksu. |
| **Luźne kartki – bez okładki** | Same strony komiksu, np. do wydruku w domu. |
| **Na ekran – PDF albo prezentacja (poziomo)** | Strony poziome jak slajdy, bez spadu – do oglądania w podglądzie albo jako PDF na ekran. |

![Strona komiksu z kadrami i dymkami; na pasku Kadry, Dymek i Komiks](https://makietka.app/img/instrukcja/k-komiks.png)

**Pasek komiksu.** Na stronie komiksu pasek wstawiania ma dodatkowe przyciski:

| Przycisk | Co robi |
|---|---|
| **Kadry** | Gotowy układ kadrów na tej stronie, odstęp między kadrami, spad; w tym samym oknie **Podziel kadr**. |
| **Dymek ▾** | Menu: dymek **Mowa**, **Myśl**, **Krzyk**, **Szept**, **Narracja** (rozdział „4.14 Dymek”), **Efekt dźwiękowy** („BUM!” dużymi literami z obrysem) i **Mostek** (łączy dwa zaznaczone dymki jednej postaci). |
| **Komiks** | Okno **Komiks krok po kroku** – cały komiks w pięciu krokach (opis niżej). |

Narzędzia AI komiksu – **Scenariusz z AI**, **Obrazy wzorcowe postaci i miejsc**, **Rysuj kadry** – są w menu **AI ▾** (rozdział „7.11 Obraz AI”), a rozmowa z AI – pod **Asystent AI** na górnym pasku (rozdział „25.6 Asystent AI w Makietce (własny klucz)”). Gdy nie masz klucza Google Gemini, pozycje rysowania i pisania są wyszarzone, a na górze menu jest **Nie masz klucza do generowania obrazów i tekstów – dodaj klucz…** (rozdział „7.11 Obraz AI”).

**Komiks w Bibliotece.** **Biblioteka** (rozdział „4.8 Biblioteka”) ma kategorię **Komiks**: dymki każdego rodzaju i efekt dźwiękowy, gotowe układy kadrów (kliknięcie zastępuje kadry na tej stronie; obrazy i dymki zostają), raster i linie ruchu, a na stronie komiksu także **Okna komiksu**: **Komiks krok po kroku**, **Scenariusz**, **Postacie, miejsca i rekwizyty**, **Wgraj gotowe strony** i **Webtoon**. To dobra droga na telefonie, gdzie pasek jest krótszy.

#### Komiks krok po kroku

**Komiks** otwiera **studio komiksu na cały ekran**. Z lewej menu sekcji: **Przegląd**, **Scenariusz i ujęcia**, **Postacie i świat**, **Strony**, **Dymki**, **Gotowe** – przy sekcji mały znacznik, co już jest (np. liczba kwestii albo „4/9” narysowanych kadrów). Z prawej treść wybranej sekcji. **Przegląd** pokazuje pięć kroków ze stanem (np. „Jest: 5 kwestii na 2 stronach”) – rób je po kolei albo wróć do dowolnego. Scenariusz i karty postaci otwierają się w samym studiu; przyciski, które zmieniają strony (układ kadrów, rysowanie, dymki, PDF), zamykają studio, żeby było widać wynik. **Gotowe** u góry zamyka studio. Na telefonie menu sekcji jest paskiem u góry.

![Okno Komiks krok po kroku](https://makietka.app/img/instrukcja/k-komiks-okno.png)

1. **Scenariusz i ujęcia** – **Otwórz scenariusz** (okno **Scenariusz**, niżej) albo **Napisz z AI…** (Scenariusz z AI, niżej).
2. **Postacie, miejsca i rekwizyty** – **Postacie, miejsca i rekwizyty…**: karty postaci, miejsc i rekwizytów oraz **Styl rysunków**. Miniatury pokazują obrazy wzorcowe.
3. **Strony** – ujęcia na stronach (niżej), **Układ kadrów…**, **Rysuj kadry tej strony…** (AI) albo **Wgraj gotowe strony…**.
4. **Dymki** – **Ustaw dymki**: teksty ze scenariusza trafiają do dymków w kadrach.
5. **Gotowy komiks** – **Podgląd**, **PDF…** (do druku albo na ekran) i **Webtoon** (pasek do czytania na telefonie).

#### Krok 1. Scenariusz

Sekcja **Scenariusz i ujęcia** pokazuje scenariusz komiksu strona po stronie: w każdej stronie kadry, w każdym kadrze kwestie. Nie trzeba wpisywać numerów ani pamiętać nazw kolumn. Z lewej **spis stron** (np. „Strona 2 · 3 kadry · 5 kwestii”) – klik przewija do strony. Każdy kadr to karta: u góry ujęcie i miejsce, niżej **Co widać**, postacie w kadrze jako kafelki z buzią z karty postaci (postać w kadrze rozwija emocję, strój i to, co robi), rekwizyty i kwestie jak w rozmowie – buzia mówiącego, rodzaj dymka i tekst. Gdy okno jest węższe, spis stron przechodzi na górę, a ujęcie kadru – pod pola kadru; nic się nie nakłada. Na telefonie przewija się cały scenariusz, a spis stron zostaje przyklejony u góry.

**Ujęcie obok kadru.** Z prawej, przy każdym kadrze, jest jego **ujęcie** – obraz (albo ramka w jego kształcie), pod nim **Miejsce na stronie** i przyciski **Narysuj** / **Jeszcze raz** (AI) oraz **Wgraj…**. Piszesz kadr i od razu widzisz ujęcie.

- **Miejsce na stronie**: cała strona, 1/2, 1/3, 2/3 (pas na całą szerokość albo kolumna), 1/4 (ćwiartka albo pas), 1/6 (pole albo kolumna); w slajdach – cały slajd albo pół slajdu. **Auto** bierze miejsce z ujęcia: widok ogólny – 1/2, plan pełny – 1/4, zbliżenie i detal – 1/6, reszta – 1/3. Kształt obrazu wynika z miejsca i formatu strony (np. 1/3 strony A4 jako pas – szeroki obraz, mniej więcej 2:1).
- **Podpowiedź**: przy stronie widać, ile miejsca zajmują jej ujęcia (**Zajęte: 5/6 strony**, pełna strona na zielono, za dużo – na pomarańczowo). Przy kadrze Makietka podpowiada miejsce, które dopełni stronę (np. **Podpowiedź: 1/6 strony – pole – dopełni stronę**) – klik je ustawia.
- **Narysuj ujęcia tej strony** przy stronie rysuje jej ujęcia bez obrazu (po pytaniu o koszt).
- W trybie **ręcznym** zamiast miejsca jest **Kształt obrazu** i **Wymiar (mm)**, np. 120×80.
- **Dymki…** (gdy kadr ma kwestie) – okno **Dymki ujęcia**: podgląd ujęcia z dymkami z kwestii. Dymek przesuwasz myszą albo palcem (z klawiatury – strzałkami), uchwyt z prawej zmienia szerokość, kropka to czubek ogonka. Tekst zmieniasz w scenariuszu. Ułożenie zapisuje się w częściach kadru, więc pasuje do każdego układu strony i każdej wersji: dymki, które są już na stronach, przechodzą w to miejsce, a nowe z **Ustaw dymki** stają tam od razu. **Ustaw od nowa** wraca do ułożenia domyślnego. **Dymki należą do ujęcia – jedno ułożenie.** **Złóż strony** stawia dymki z kwestii samo, razem z obrazem ujęcia. Dymek możesz też przesunąć ręcznie w zwykłym edytorze – to zmienia to samo ułożenie, więc dymek stoi tak samo na stronie do druku, na slajdzie i w oknie **Dymki ujęcia**. Osobne ułożenie jest tylko wtedy, gdy slajd ma własny obraz (**Narysuj dla slajdów**) – na start takie jak w druku. W trybie **Rozkładany + slajdy** u góry edytora (i w podglądzie) jest przełącznik **Druk / Slajdy**. Położenie i wielkość pisma liczą się względem samego obrazu ujęcia: na slajdzie (obraz większy) dymek jest proporcjonalnie większy i stoi w tym samym miejscu obrazu co w druku, a gdy kadr przycina obraz, dymek zostaje w kadrze. Okno **Dymki ujęcia** pokazuje prawdziwe dymki – kształt (mowa, krzyk, myśl, szept, narracja), styl „Dialog”, kolor postaci i wielkość pisma jak na stronie. Po przełączeniu Druk / Slajdy edytor zostaje na tej samej stronie (gdy jej w drugiej wersji nie ma – na pierwszej stronie komiksu). Na slajdzie z dwoma ujęciami między nimi jest lekka czarna linia (zablokowana; w druku jej nie ma).

![Okno Dymki ujęcia: dymki z kwestii na obrazie ujęcia, uchwyt szerokości i czubek ogonka](https://makietka.app/img/instrukcja/k-komiks-dymki-ujecia.png)

![Okno Scenariusz: strona, kadry, ujęcie, miejsce, kto jest w kadrze i kwestie](https://makietka.app/img/instrukcja/k-komiks-scenariusz.png)

W każdym kadrze:

| Pole | Co wybrać albo wpisać |
|---|---|
| **Ujęcie** | Jak widać scenę: **widok ogólny** (całe miejsce), **plan pełny** (postacie od stóp do głów), **plan średni** (od pasa w górę), **zbliżenie** (twarz), **detal** (ważny przedmiot), **z góry**, **z dołu**, **zza pleców**. **Ujęcie: dowolne** – bez wymagań. |
| **Miejsce** | Miejsce z kart (krok 2) – jego opis i obraz będą tłem kadru. |
| **Postacie w kadrze** | Zaznacz postacie widoczne w kadrze, także te, które nic nie mówią. Postać, która dostaje kwestię, zaznacza się sama – odznacz ją, gdy jej nie widać (głos zza drzwi, z telefonu): wtedy to **głos spoza kadru** i AI jej nie narysuje. Kadr bez zaznaczonych postaci AI rysuje bez ludzi i twarzy. Przy każdej postaci w kadrze wybierz **emocję** (radość, smutek, złość, strach, zaskoczenie, ciekawość, spokój, zmęczenie) i wpisz, **co robi**, np. „biegnie, macha ręką”. AI rysuje wtedy postać z tą miną i w tym ruchu. |
| **Rekwizyty w kadrze** | Przedmioty z kart rekwizytów widoczne w kadrze (np. **Paczka**). Ich opis i obraz wzorcowy idą do AI. |
| **Strój** | Przy postaci, która ma stroje (krok 2): w jakim stroju jest w tym kadrze. **jak na stronie** – strój ustawiony dla całej strony. |
| **Co widać w kadrze** | Krótko, np. „Ala biegnie uliczką, w tle kamienice”. Nie trafia na stronę – to opis dla rysownika albo AI. |
| **Kwestie** | **+ Kwestia**: **Kto mówi** (postać z kart albo **Narracja**), **Rodzaj dymka** (mowa, myśl, krzyk, szept) i **Tekst dymka**. Ikona kosza usuwa kwestię. |

**Strój** wybierasz przy postaci w kadrze (gdy postać ma stroje). Postać zawsze ma strój: bez wyboru – domyślny, czyli pierwszy z karty. Dawne „Stroje na tej stronie” przy otwarciu scenariusza przechodzą do kadrów tej strony, więc obrazy się nie zmieniają.

**+ Kadr** dodaje kadr na stronie, **+ Strona** – nową stronę scenariusza; ikona kosza przy kadrze usuwa kadr. Scenariusz **zapisuje się sam** chwilę po każdej zmianie (u góry: „Zapisano.”) – nie ma przycisku Zapisz. Zmiany cofniesz po zamknięciu studia przez Ctrl+Z (Cmd+Z). Postacie i miejsca dodasz w kroku 2 – potem wybierzesz je tu z listy.

**Dla zaawansowanych.** Scenariusz to zwykła tabela danych **Scenariusz** (jeden wiersz na kwestię, kolumny **strona**, **kadr**, **ujęcie**, **miejsce**, **w kadrze**, **opis sceny**, **postać**, **tekst**, **rodzaj**). **Tabela** w oknie Scenariusz otwiera ją w oknie **Dane** (rozdział „14 Tabele danych”) – tam wkleisz scenariusz z arkusza (rozdział „14.3 Poprawianie danych w aplikacji”) albo dodasz kolumny z innymi językami. Strona 1 to pierwsza strona komiksu (okładka się nie liczy).

**Scenariusz z AI.** **Napisz z AI…** w kroku 1 (albo **AI ▾** → **Scenariusz z AI**) rozpisuje komiks za Ciebie – razem z emocjami i działaniami postaci:

1. Wybierz **Z pomysłu** i opisz historię w 3–5 zdaniach, np. „Dwie przyjaciółki, Ala i Ola, znajdują pod drzwiami paczkę. W środku jest kotek…”, i ustaw **Ile stron**. Albo wybierz **Z dokumentu** i plik ze scenariuszem lub opowiadaniem: Word (.docx), LibreOffice (.odt), Markdown (.md) albo tekst (.txt). Z Google Docs: **Plik → Pobierz → Microsoft Word**. Dialogi z dokumentu zostają dosłownie.
2. Kliknij **Rozpisz**. Po kilku sekundach widzisz podgląd: strony, kadry, kto mówi, tekst, co widać w kadrze.
3. **Zapisz scenariusz** – scenariusz trafia do okna **Scenariusz** (z ujęciami, miejscami i postaciami w kadrach), powstają karty postaci i miejsc (istniejące karty są tylko uzupełniane), a strony bez kadrów dostają kadry. **Wstecz** wraca do opisu bez zapisu.

Koszt – ok. jeden grosz; widać go przed rozpisaniem.

#### Krok 2. Postacie, miejsca i rekwizyty

**Postacie, miejsca i rekwizyty…** otwiera sekcję **Postacie i świat**: z lewej styl rysunków i karty, z prawej formularz wybranej karty (na wąskim ekranie – pod listą). Opisz postać raz – opis i obraz wzorcowy pilnują, żeby wyglądała tak samo w każdym kadrze (dla Ciebie, rysownika albo AI).

![Karty postaci i miejsc](https://makietka.app/img/instrukcja/k-komiks-postacie.png)

- **Postać:** **Imię**, **Wygląd** (np. „8 lat, rude warkocze, zielona sukienka”), **Znak rozpoznawczy** (np. „żółty plecak”), **Charakter**, **Obraz wzorcowy** i **Kolor dymka** (dymki tej postaci dostaną ten kolor tła; biały – zwykły dymek).
- **Miejsce:** **Miejsce** (nazwa), **Opis**, **Pora dnia**, **Światło** i **Obraz wzorcowy** – widok samego miejsca, bez postaci. W kadrach z tym miejscem (wybranym w scenariuszu) obraz miejsca jest tłem, a postacie stają na nim.
- **Obraz wzorcowy:** **Wybierz obraz…** – rysunek albo zdjęcie z urządzenia; albo **Narysuj z opisu (AI)** – AI rysuje go z pól karty w stylu komiksu (koszt widać przed rysowaniem, ok. 0,14 zł). Postać – cała sylwetka na białym tle; miejsce – szeroki widok bez ludzi.
- **Rekwizyt:** przedmiot, który wraca w wielu kadrach (plecak, latawiec, mapa) – **Rekwizyt** (nazwa), **Opis**, **Czyj (postać)** i **Obraz wzorcowy** (sam przedmiot na białym tle). W scenariuszu zaznaczasz go w kadrze (**Rekwizyty w kadrze**); rekwizyt wymieniony w opisie sceny AI weźmie i bez zaznaczania. Szablon **Komiks** ma przykładową **Paczkę**.
- **Twarz i cała postać:** karta postaci ma dwa obrazy. **Twarz** (zbliżenie) pilnuje, kim jest postać; **Cała postać** – strój domyślny. Do AI idą oba. **Narysuj arkusz postaci** rysuje na jednym obrazie tę samą postać z przodu, z boku i w całości – to najlepszy obraz wzorcowy.
- **Stroje:** w karcie postaci (po zapisaniu) **+ Dodaj strój** – **Strój** (nazwa, np. „piżama”), **Opis stroju** i własny obraz wzorcowy (**Narysuj arkusz postaci** w tym stroju albo **Narysuj z opisu**). Jedna postać i jej twarz, kilka ubrań; pierwszy strój jest domyślny. W scenariuszu wybierasz strój przy postaci w kadrze (bez wyboru – domyślny).
- **Opis dla AI przy rysowaniu kadru:** składa się sam z kart i scenariusza – ujęcie (ono decyduje o przybliżeniu), „Co widać w kadrze”, postacie w kadrze (strój, emocja, co robi), miejsce i obrazy wzorcowe. Gdy postać ma obraz (twarz, cała postać, strój z obrazem), jej wygląd bierze się z obrazu – opis wyglądu z karty nie idzie. Gdy miejsce ma obraz, idzie tylko jego nazwa i polecenie: obraz miejsca to prawdziwe tło, zachowaj je i wstaw w nie postacie, a kamerę ustaw według ujęcia – bez opisu otoczenia. Rekwizyt z obrazem idzie samą nazwą (wygląd z obrazu), bez obrazu – z opisem i tym, do kogo należy. Wystarczy więc krótko napisać, co się dzieje; otoczenia i wyglądu nie trzeba opisywać, jeśli karty mają obrazy.
- **Przybliżenie i tło:** gdy miejsce ma obraz, AI dostaje polecenie, żeby najpierw wyobraziło sobie postacie wstawione w ten obraz dokładnie takim, jaki jest, a potem pokazało scenę tak, jakby kamera przybliżyła się albo oddaliła według ujęcia – przy zbliżeniu tło to powiększony fragment tego samego obrazu miejsca.
- **Ujęcie bazowe sceny** (Przegląd studia → **Rysuj kadry z ujęcia bazowego sceny**): dla każdej sceny – kadry jednej strony scenariusza w jednym miejscu – AI najpierw rysuje szeroki obraz wszystkich postaci na tle z obrazu miejsca, a potem każdy kadr z tego obrazu jako pierwszego wzorca (ta sama scena, to samo tło, ustawienie postaci i światło, kamera według ujęcia). Nowe ujęcie bazowe powstaje, gdy rysujesz naraz co najmniej 2 kadry sceny; pojedynczy kadr korzysta z istniejącego. Kosztuje jeden obraz więcej na scenę (pytanie o koszt to uwzględnia). Ujęcia bazowe są w obrazach projektu – usuń jedno, a narysuje się od nowa.
- **Obraz referencyjny (jednorazowo):** pod przyciskami rysowania każdej karty (postać, strój, miejsce, rekwizyt) rozwiń **Obraz referencyjny (jednorazowo)**, **Wybierz obraz…** (zdjęcie albo rysunek z urządzenia) i wpisz **Co wziąć z tego obrazu**, np. „fryzura i kolor włosów”, „krój i wzór sukienki”, „kształt plecaka”. Przy najbliższym **Narysuj…** AI dostaje ten obraz i polecenie, żeby wziąć z niego tylko to, a resztę narysować według opisu karty i w stylu projektu. To jednorazowe: po udanym rysunku pole się czyści, a obraz referencyjny nie zapisuje się w karcie ani w obrazach projektu.
- **Styl rysunków** (u góry okna; każdy kafelek pokazuje tę samą przykładową scenę w danym stylu): **Kolorowa bajka**, **Akwarela**, **Prosty cartoon**, **Manga (czarno-biała)**, **Komiks retro**, **Szkic ołówkiem**, **Komiks europejski (czysta kreska)**, **Komiks o superbohaterach**, **Anime (kolorowe)** albo **Wycinanka z papieru** – obowiązuje we wszystkich obrazach z AI w tym komiksie.
- **Style realistyczne:** **Filmowy półrealizm** (realistyczne proporcje, faktury tkanin, filmowe światło, bez konturów) i **Fotorealizm** (prawie zdjęcia).
- **Własny styl:** kafelek **Własny styl** i pole z opisem stylu – najlepiej po angielsku, jak dla rysownika (technika, kreska, kolory, światło).
- **Obraz wzorcowy stylu:** jeden przykładowy kadr (**Wybierz obraz…** albo **Z zaznaczonego kadru**). Idzie do AI jako pierwszy przy każdym rysunku komiksu, z prośbą o tę samą technikę, światło i szczegółowość – najlepszy sposób, żeby kontynuować istniejący komiks. **Bez obrazu stylu** go usuwa.
- Styl stoi na początku każdego opisu dla AI – modele mocniej trzymają się tego, co jest na początku.

![Karta postaci](https://makietka.app/img/instrukcja/k-komiks-postac.png)

Kliknięcie karty otwiera ją do poprawki, **Zapisz** zapisuje, **Usuń** usuwa kartę (dymki i obrazy na stronach zostają). Karty to zwykłe tabele **Postacie** i **Miejsca** – zobaczysz je też w oknie **Dane**.

#### Krok 3. Kadry i obrazy

**Strony z ujęć.** Sekcja **Strony** pokazuje ujęcia na stronach komiksu: wszystkie kadry scenariusza jako jedna lista (**Ujęcie 1, 2, 3…**). Obrazy nie zależą od układu stron, więc ten sam zestaw posłuży do druku i do slajdów.

![Strony: tryb i wersja komiksu, ujęcia na stronach, gotowe układy, Złóż strony](https://makietka.app/img/instrukcja/k-komiks-ujecia.png)

**Tryb komiksu** wybierasz w jednym miejscu: **Przegląd** studia (blok **Tryb komiksu**), razem z formatem – **Format druku** (A4, B5, zeszyt amerykański…) i/lub **Format slajdów** (16:9 albo 4:3), zależnie od trybu. Nagłówek studia zawsze pokazuje tryb i format, np. „Tryb: Rozkładany + slajdy · A4 · 16:9” – klik prowadzi do Przeglądu. W sekcji **Strony** jest już tylko nazwa trybu. Tryby:

| Tryb | Miejsca ujęć | Składanie stron | Wersje |
|---|---|---|---|
| **Rozkładany (druk)** | cała, 1/2, 1/3, 2/3, 1/4, 1/6 | samo albo z gotowych układów | druk w formatach |
| **Slajdy** | cały slajd, pół slajdu | samo albo z gotowych układów | ekran 16:9, rzutnik 4:3 |
| **Rozkładany + slajdy** | tylko 1/3 i 1/6 – w slajdach 1/3 to cały slajd, 1/6 pół; strona druku = 3 slajdy | samo albo z gotowych układów | obie naraz: sekcja druku i sekcja **Komiks – slajdy** |
| **Ręczny** | kształt albo wymiar ujęcia | sam: **Wstaw na stronę** albo gotowe siatki kadrów (Kadry) | – (wersję na slajdy zrobisz w kopii projektu) |

W trybie **Rozkładany + slajdy** projekt ma dwie wersje naraz: sekcję druku i obok niej sekcję **Komiks – slajdy** (16:9 albo 4:3). **Złóż strony** składa obie z tych samych ujęć, lista stron i podgląd pokazują obie, a w eksporcie PDF pole **Wersja komiksu** wybiera jednym ruchem: **Druk** (wszystkie sekcje bez slajdów), **Slajdy** (sama sekcja slajdów, bez okładki, „Do oglądania”) albo **Obie wersje w jednym pliku**; ręczna zmiana zakresu ustawia „Własny wybór sekcji”. Przełącznik **Druk / Slajdy** w edytorze przechodzi do strony drugiej wersji z tym samym ujęciem (zaznaczonym albo pierwszym na stronie); w podglądzie przewija do drugiej wersji. Ręczne zmiany kadrów zostają w swojej wersji, a dymki są wspólne – przesunięty w jednej wersji przesuwa się i w drugiej. Wyjście z trybu usuwa sekcję slajdów (składa się ją od nowa z ujęć). Nowy obraz ujęcia (także **Narysuj dla slajdów**) od razu trafia do kadrów złożonych stron.

**Okładka i slajd tytułowy.** Tryb dotyczy tylko sekcji komiksu – okładka, wstęp i inne sekcje zostają bez zmian (panel strony w sekcji komiksu pokazuje „Komiks – tryb: …” i przycisk **Zmień tryb w studiu**). W trybach **Slajdy** i **Rozkładany + slajdy** okładka zostaje w formacie druku – przejście na slajdy nie zmienia jej rozmiaru ani układu – i nie trafia do slajdów. Zamiast niej slajdy zaczynają się od **slajdu tytułowego**: obraz i tytuł z przodu okładki (największy napis na przodzie, tym samym krojem), a bez okładki – obraz pierwszego ujęcia i nazwa projektu. Napis i ciemny pas pod nim możesz poprawić w edytorze – zostają przy kolejnym składaniu; tytuł zmieniony na okładce przechodzi na slajd, chyba że wpisano na nim własny. Wyłączysz go w Przeglądzie studia (**Slajd tytułowy na początku slajdów**). W eksporcie PDF w trybie **Slajdy** pole **Wersja komiksu** ma **Slajdy** (bez okładki) i **Cały projekt (slajdy z okładką)**.

Miejsca automatyczne (bez wyboru w scenariuszu) dobierane są razem dla całej strony: ujęcia mogą się zmniejszyć albo powiększyć, żeby strona była pełna – bez pustego pola obok mniejszego ujęcia. Miejsca wybrane ręcznie zostają, a automatyczne dopasowują się do nich.

W trybie **Slajdy** (i w slajdach trybu **Rozkładany + slajdy**) połówki idą parami: ujęcie, które samo zostałoby na pół slajdu, automatycznie dostaje cały slajd, a ręcznie wybrane „pół slajdu” dobiera sąsiednie ujęcie jako drugą połowę. Scenariusz pokazuje przy stronie, ile zajmie slajdów. Po **Złóż strony** zbędne puste strony z szablonu znikają, a miniatury stron rysują się od nowa. W trybie **Rozkładany + slajdy** w **Podglądzie** jest przełącznik **Druk / Slajdy** – te same ujęcia od razu jako strony do druku albo slajdy (slajdy wracają w ostatnim formacie, 16:9 albo 4:3).

**Gdzie co jest.** Scenariusz to „co się dzieje”, **karta ujęcia** przy każdym kadrze scenariusza to „jak to wygląda” (obraz i dymki), a sekcja **Strony** to „gdzie to stoi” (miejsca, kolejność, układ stron). Rysowanie, wgrywanie, obraz dla slajdów i **Dymki ujęcia** są tylko w karcie ujęcia; u góry scenariusza są przyciski dla wszystkich ujęć naraz: **Narysuj brakujące ujęcia** (z wyborem jakości) i **Ustaw dymki we wszystkich ujęciach**. W **Stronach** klik w obraz ujęcia otwiera jego kartę w scenariuszu (przewiniętą i wyróżnioną). Droga „najpierw kadry, potem obrazy w ramkach” (**Układ kadrów…**, **Rysuj w kadrach…**, **Wgraj gotowe obrazy…**) jest w trybie **Ręcznym**; w trybach rozkładanych krok 3 prowadzi do ujęć w scenariuszu i do Stron.

1. **Narysuj brakujące ujęcia** (u góry scenariusza) – AI rysuje ujęcia bez obrazu (po pytaniu o koszt). W karcie każdego ujęcia jest też **Narysuj** albo **Jeszcze raz** (AI) oraz **Wgraj…** (własny obraz z urządzenia). W trybie **Rozkładany + slajdy** – także **Narysuj dla slajdów**: osobny obraz w kształcie slajdu (bez niego obraz z książki trafia na slajd przycięty; takie ujęcie ma znaczek **W slajdach przycięte**). Gdy model zostawi na obrazie pusty, jednolity pas (jakby miejsce na tekst), Makietka to wykryje: ujęcie dostaje znaczek **Pusty pas – narysuj jeszcze raz**. Polecenie dla AI każe rysować scenę do samych krawędzi – dymki nakłada się później na gotowy obraz. Zlecenie, które trwa za długo (np. AI nie odpowiada), zostaje przerwane z komunikatem – nie wisi bez końca „w trakcie”. W trakcie rysowania pasek pokazuje, które ujęcie powstaje, co się z nim dzieje i ile to trwa (np. „Ujęcie 2/3 (3 z 8): AI rysuje obraz… · 0:42”); gotowe obrazy widać od razu. Błąd jednego ujęcia nie przerywa reszty – ujęcie dostaje znaczek **Błąd – narysuj jeszcze raz** (po najechaniu widać powód), a na końcu jest podsumowanie. Po 2 błędach z rzędu reszta czeka (każde ujęcie kosztuje).
2. **Złóż strony** – Makietka układa ujęcia na stronach według ich miejsc (rzędy w kolejności czytania; co się nie mieści, przechodzi na następną stronę) i wstawia obrazy w kadry. Brakujące strony dochodzą; dymki i inne elementy zostają. **Złóż tę stronę** składa jedną stronę, **Inny układ** – odbicie układu w poziomie. Obok widać miniaturę. **Gotowe układy** przy stronie (np. 1/2 + 1/4 + 1/4, 3 × 1/3, 6 × 1/6) – klik ustawia miejsca ujęć tej strony po kolei i składa ją od nowa. **Ujęcia przypisujesz do stron**: na początek strony komiksu odpowiadają stronom scenariusza. **Od tego ujęcia nowa strona** zaczyna od niego nową stronę, a **Dołącz do poprzedniej strony** przenosi je (z kolejnymi ujęciami tej strony) na poprzednią. Złożone strony składają się wtedy od nowa, a dymki idą za swoimi kadrami. Każda wersja (druk, slajdy) pamięta swój podział. **Przeciąganie:** ujęcie przeciągnięte na inne ujęcie staje przed nim (także na innej stronie), upuszczone na stronę – trafia na jej koniec, a na pole **Upuść tutaj ujęcie – nowa strona** pod ostatnią stroną – na nową stronę. Bez myszy (np. na telefonie) przesuwają je strzałki **‹ ›** przy ujęciu: o jedno miejsce wcześniej albo później, na granicy strony – na sąsiednią stronę. Kolejność ujęć jest wspólna dla druku i slajdów.
3. Tryb **ręczny**: przy ujęciu **Wstaw na stronę** – kadr z obrazem ujęcia trafia na środek bieżącej strony (w wymiarze ujęcia albo 100 mm szerokości); potem przesuwasz go i zmieniasz rozmiar.
4. Na końcu **dymki z kwestii**: **Dymki ujęcia** w karcie ujęcia albo **Ustaw dymki we wszystkich ujęciach** u góry scenariusza (też krok 4).

**W edytorze** robisz ostatnie poprawki na gotowej stronie. Zaznaczony kadr ujęcia ma w panelu część **Ujęcie** (strona i kadr scenariusza) z przyciskami **Karta ujęcia w scenariuszu** (studio na tej karcie), **Jeszcze raz** / **Narysuj** (AI), **Wgraj…** i **Dymki ujęcia** – to samo co w karcie ujęcia, nie osobna kopia. W trybach rozkładanych **Kadry** na pasku ustawia tylko **wygląd kadrów** (ramki albo przerwy) i odstęp – **Zastosuj i złóż strony** składa strony od nowa; gotowe układy kadrów i podział kadru są w trybie **Ręcznym**, a na slajdach (tryb Slajdy i slajdy trybu Rozkładany + slajdy) przycisku **Kadry** nie ma – wygląd slajdów wynika z trybu.

**Kadrowanie ujęcia.** Ten sam obraz trafia do kadrów o różnych proporcjach (druk, slajd, miejsca dobierane do strony), więc jest docinany. Dlatego:

- AI rysuje **z zapasem**: postacie i najważniejsza akcja w środkowych trzech czwartych obrazu, przy brzegach samo tło. W trybie **Rozkładany + slajdy** obraz główny ma proporcję pośrednią między kadrem druku a slajdem – oba docinają niewiele.
- Na obrazie w karcie ujęcia widać ramki **druk** i **slajd** – to, co zostanie w kadrze. **Przeciągnij** obraz (albo użyj strzałek), żeby przesunąć ramki: w lewo, w prawo, w górę, w dół. Wybór zapisuje się przy obrazie i działa w druku, na slajdach i po każdym składaniu stron; dymki idą za obrazem. **Dwuklik** – z powrotem środek.
- Kadrowanie w edytorze (podwójne kliknięcie w kadr) zapisuje się w tym samym miejscu – inne miejsca z tym obrazem dostają to samo kadrowanie.

**Obraz i dymki razem.** Na stronie kadr ujęcia z dymkami to jedna całość: przesuwasz albo skalujesz kadr – dymki idą za nim (to samo miejsce w kadrze). Dymek możesz też przesunąć sam.

**Ręczne układanie.** **Ujęcia** na pasku (w trybie komiksu) otwiera obok strony panel z miniaturami ujęć (przy każdym – na której stronie już jest). Ujęcie przeciągnięte na kadr wypełnia go swoim obrazem; upuszczone na wolne miejsce strony – tworzy nowy kadr w kształcie ujęcia (w trybie ręcznym – w wymiarze ujęcia). Klik – ujęcie na środek strony. **Strona ułożona ręcznie**: gdy zmienisz kadr ujęcia na stronie (przesuniesz, zmienisz rozmiar) albo dodasz ujęcie z panelu, strona dostaje w sekcji Strony znaczek **ułożona ręcznie**. **Złóż strony** jej nie nadpisze – zapyta, czy złożyć ją mimo to; **Złóż tę stronę** przy niej składa ją od nowa.

**Wersja komiksu** (u góry galerii): **druk** w jednym z popularnych formatów – **Zeszyt amerykański** (168 × 260 mm), **Album europejski** (216 × 285 mm), **Powieść graficzna** (170 × 240 mm), **Manga (B6)** (128 × 182 mm), A4, A5, B5 – albo slajdy: **Ekran 16:9 (1920 × 1080)** lub **Rzutnik 4:3 (1440 × 1080)**. Kształt obrazów ujęć i format strony to dwie różne rzeczy: obrazy zostają, a Makietka układa je na stronie nowego formatu (elementy stron skaluje). Te same formaty komiksu są w ustawieniach sekcji i w zmianie formatu (grupa **Komiks** na liście formatów). Jeden komiks możesz przełączać między wersjami: strony składają się od nowa z tych samych obrazów, a dymki ze scenariusza idą za swoimi kadrami (w to samo miejsce kadru). W slajdach ujęcie zajmuje cały slajd albo pół slajdu. Format druku wraca przy powrocie do **Druk**. Zmianę cofniesz przez Ctrl+Z.

Druga droga – najpierw układ kadrów, potem obrazy w ramkach – jest w trybie **Ręcznym** niżej w tej samej sekcji. Zmiana układu kadrów na stronie zostawia obrazy w kadrach o tych samych numerach.

**Układ kadrów.** **Kadry** na pasku (albo **Układ kadrów…** w kroku 3) pokazuje 9 gotowych układów (1–9 kadrów). Kliknij podgląd, ustaw **Odstęp między kadrami** (mm) i ewentualnie **Na spad** – kadry przy krawędzi wychodzą wtedy poza stronę, aż do linii cięcia. **Ułóż kadry** zastępuje kadry na tej stronie; obrazy i dymki zostają. **Podziel kadr** w tym oknie: kliknij na stronie dwa punkty – linia między nimi dzieli kadr na dwa (może być ukośna). `Esc` kończy.

![Okno Kadry – 9 gotowych układów](https://makietka.app/img/instrukcja/k-komiks-kadry.png)

**Wygląd kadrów.** U góry okna Kadry wybierasz:

| Wygląd | Jak wygląda |
|---|---|
| **Ramki** | Kadry z czarnym obrysem w marginesach strony – jak dotąd (z opcją **Na spad**). |
| **Bez marginesów – tylko przerwy** | Bez obrysów i marginesów: kadry sięgają krawędzi strony (aż do spadu), między nimi tylko przerwy o wybranej szerokości. Puste kadry są jasnoszare, żeby było je widać. |
| **Slajdy** | Każda strona to slajd: najwyżej 2 ujęcia (jedno, dwa obok siebie albo jedno nad drugim), bez przerw i marginesów, na całą stronę. **Format slajdu**: ekran 16:9 (1920 × 1080), rzutnik 4:3 (1440 × 1080) albo bez zmiany formatu stron. Scenariusz z AI pisze wtedy najwyżej 2 kadry na stronę; stronę scenariusza z większą liczbą kadrów **Złóż strony** dzieli na kilka slajdów. |

Makietka pamięta wybór w projekcie. **Na wszystkich stronach komiksu** układa ten sam układ na każdej stronie komiksu bez obrazów (np. po przejściu na slajdy).

**Rozkładówka jako całość.** W widoku rozkładówki zaznacz **Przez całą rozkładówkę** – układ obejmuje obie strony, a kadry mogą przechodzić przez grzbiet (np. jeden szeroki kadr u góry przez obie strony). Obraz w takim kadrze ciągnie się przez całą rozkładówkę. Kadr przez grzbiet należy do lewej strony – jest pierwszy w kolejności czytania; prawa strona numeruje swoje kadry od 1.

Kadr to kształt z białym tłem i czarnym obrysem, z numerem w kolejności czytania (rzędami od góry, w rzędzie od lewej – w warstwach „Kadr 1”, „Kadr 2”…). Przesuwasz go i zmieniasz jak każdy kształt; obraz wstawisz do kadru jak do każdego kształtu (rozdział „7.7 Obraz w kształcie”), np. przeciągając plik na kadr. Postać może wychodzić poza kadr – połóż wtedy obraz nad kadrem.

**Rysuj kadry (AI).** Otwórz stronę komiksu i kliknij **Rysuj kadry tej strony…** w kroku 3 (albo **AI ▾** → **Rysuj kadry**). Nie piszesz poleceń dla AI – Makietka składa je ze scenariusza i kart:

1. Okno pokazuje każdy kadr strony: miniaturę, pole z opisem i znacznik. Opis jest po polsku, np. „Kadr 2. Ujęcie: plan pełny. Scena: Ala biegnie ulicą. W kadrze: Ala – 8 lat, rude warkocze…, zawsze: żółty plecak, emocja: radość, robi: biegnie. Miejsce (tło): Miasteczko…”.
2. Popraw opis, jeśli chcesz. Kadry z obrazem są odznaczone – zaznacz je, żeby narysować jeszcze raz.
3. Wybierz **Jakość** i sprawdź koszt pod listą.
4. **Rysuj** – kadry wypełniają się po kolei („Rysuję 2 z 3…”). Obrazy wzorcowe postaci i miejsca idą do AI razem z opisem, więc postacie i tło wyglądają tak samo w każdym kadrze. Napisów w obrazach nie ma – tekst jest w dymkach.

**Cała strona jednym obrazem.** W oknie rysowania zaznacz **Cała strona jednym obrazem – taniej i spójniej; AI rysuje też ramki kadrów (kadry strony zastąpi obraz, dymki zostają)**. AI dostaje opisy wszystkich kadrów naraz, układ kadrów strony i obrazy wzorcowe postaci, i rysuje całą stronę – z ramkami kadrów, jednym światłem i jedną kreską. Kosztuje tyle co jeden obraz (np. ok. 0,14 zł w szkicu zamiast ok. 0,42 zł za trzy kadry). Obraz kładzie się na całą stronę ze spadem, a kadry strony znikają (są już na obrazie). Gdy chcesz poprawiać kadry osobno, rysuj kadr po kadrze.

![Cała strona komiksu narysowana jednym obrazem (Szkic) – przed dodaniem dymków](https://makietka.app/img/instrukcja/k-komiks-cala-strona.jpg)

**Jakość.** W komiksie domyślna jest jakość **Dokładny** – światło, faktury i szczegóły. **Szkic** rysuje płasko i prosto, ale jest ok. 3 razy tańszy (ok. 0,14 zł zamiast ok. 0,41 zł za kadr) – dobry do próby.

**Rysuj jeszcze raz.** Obraz się nie podoba? Otwórz znów **Rysuj kadry tej strony…** i zaznacz ten kadr. Pole opisu pokazuje opis, **z którego powstał obecny obraz** – popraw jedno słowo albo narysuj jeszcze raz bez zmian. **Opis ze scenariusza** wraca do opisu złożonego od nowa (np. po zmianie scenariusza albo karty). Poprzednie obrazy zostają w **Obrazach projektu** (rozdział „7.5 Okno Obrazy projektu”). Drobną zmianę w jednym kadrze (np. „Ala ma mieć zamknięte oczy”) zrobisz bez rysowania od nowa: zaznacz kadr → **AI ▾** → **Popraw obraz w ramce…** (rozdział „7.11 Obraz AI”).

Kadr, z którego AI oddało pustą (białą) kartkę, nie liczy się jako narysowany – okno i łącznik zgłaszają błąd „Kadr N wyszedł pusty”.

**Obrazy zrobione gdzie indziej.** Nie musisz rysować w Makietce. Obrazy z darmowego Gemini, z Flow, z innego generatora albo Twoje rysunki i skany wstawisz tak:

1. Otwórz stronę komiksu, od której mają zacząć się obrazy.
2. **Przeciągnij kilka plików naraz na stronę** (albo plik ZIP) – albo kliknij **Wgraj gotowe obrazy…** w kroku 3 i wybierz pliki.
3. Obrazy trafiają po kolei do pustych kadrów: od tej strony dalej, w kolejności czytania, pliki w kolejności nazw. Kadry z obrazem są pomijane. Jeśli kadrów zabraknie, Makietka powie, których plików nie wstawiła.

Jeden obraz upuszczony na kadr trafia do tego kadru (rozdział „7.7 Obraz w kształcie”). Numer w nazwie pliku stawia obraz na konkretnym miejscu:

| Nazwa pliku | Gdzie trafia |
|---|---|
| `01.png`, `strona 7.jpg`, `page_3.png` | Cała strona 1 (7, 3) na spad. Kadry tej strony znikają (są już na rysunku), dymki zostają nad obrazem. |
| `s03-k2.png`, `str3_kadr2.jpg` | Kadr 2 na stronie 3 – obraz wypełnia kadr (przesuniesz go podwójnym kliknięciem, rozdział „7 Obrazy”). |
| każda inna, np. `Gemini_Generated_Image_….png` | Następny pusty kadr. |

Strony liczą się od pierwszej strony komiksu; brakujące strony dochodzą na końcu sekcji.

**Opisy kadrów do darmowego AI.** W oknie **Rysuj kadry** kliknij **Kopiuj opisy kadrów**. Makietka kopiuje do schowka opisy wszystkich kadrów tej strony – ze stylem rysunków i prośbą „bez napisów i dymków”. Wklej je w darmowym Gemini albo Flow, pobierz obrazy i przeciągnij je na stronę (wyżej). Bez klucza Google Gemini okno jest dostępne właśnie po to: **Rysuj** jest wyszarzony, a kopiowanie opisów działa.

#### Krok 4. Dymki

**Wygląd dymków – jedno miejsce.** Sekcja **Dymki** w studiu ma blok **Wygląd dymków** z podglądem prawdziwych dymków. Ustawiasz tu:

- **Tekst w dymkach** – styl „Dialog” (krój, wielkość w pt, kolor, wersaliki) i **Efekty dźwiękowe** – styl „Efekt dźwiękowy” (krój, wielkość, kolor, obrys). To te same style co w ustawieniach stylów (rozdział „5.4 Style”), nie kopie – zmiana tu i tam to jedno.
- **Dymki według rodzaju** (mowa, myśl, krzyk, szept, narracja) – wypełnienie, obrys i grubość obrysu, oraz **Tło dymka w kolorze postaci** (kolor z karty postaci).

Zmiana od razu zmienia wszystkie dymki projektu – w druku i na slajdach. Dymek, któremu w edytorze zmienisz wypełnienie, obrys albo grubość, staje się **wyjątkiem**: wspólny wygląd go nie zmienia, a w jego panelu jest przycisk **Przywróć wygląd z Dymków**. Blok pokazuje, ile jest wyjątków, i ma **Przywróć wspólny wygląd także w wyjątkach**. Położenie dymków to nie wygląd – ustawiasz je w **Dymkach ujęcia** albo w edytorze.

**Ustaw dymki** stawia dymki z tekstami ze scenariusza w odpowiednich kadrach – na zmianę z lewej i prawej, z ogonkiem w dół. Gdzie dokładnie mają stać, decydujesz Ty (AI myliło się przy szukaniu mówiącego na obrazie). Potem:

1. Przesuń dymki i końce ogonków tam, gdzie pasują do rysunku.
2. Poprawiasz scenariusz? Kliknij znów **Ustaw dymki** – zmieni się tylko tekst; przesunięte dymki zostają na miejscu. Kwestia usunięta ze scenariusza usuwa swój dymek.

- Gdy postać mówi dwa razy z rzędu w tym samym kadrze, drugi dymek staje pod pierwszym i łączy się z nim **mostkiem**. Ręcznie: zaznacz dwa dymki (z `Shift`) → **Dymek ▾** → **Mostek**; zaznacz połączony dymek i wybierz **Mostek** jeszcze raz – rozłączysz.
- Dymek wstawisz też ręcznie: **Dymek ▾** → rodzaj dymka (rozdział „4.14 Dymek”). **Efekt dźwiękowy** to napis „BUM!” dużymi literami z obrysem – zmień tekst, powiększ, obróć.
- **Style komiksu.** Dymki mają styl **Dialog** (Comic Neue, wersaliki), efekty – styl **Efekt dźwiękowy** (Bangers, żółty z czarnym obrysem). Zmiana stylu (rozdział „5.4 Style”) zmienia naraz wszystkie dymki albo efekty. W projekcie po ukraińsku oba style mają czcionkę Pangolin (z cyrylicą).
- **Wersje językowe.** Dodaj w tabeli scenariusza (okno **Dane**) kolumny `tekst_en`, `tekst_uk`… **Ustaw dymki** zapyta wtedy, z której kolumny wziąć teksty – ten sam komiks dostaje teksty w innym języku. Kolumnę przetłumaczy też AI: przycisk **✦** przy nazwie kolumny (rozdział „14.6 Wypełnij kolumnę z AI”), np. „przetłumacz kolumnę tekst na angielski”.

#### Krok 5. Gotowy komiks

- **Podgląd** – cały komiks strona po stronie albo w rozkładówkach (rozdział „19 Podgląd”).
- **PDF…** – plik do drukarni albo na ekran (rozdział „21 Eksport do PDF i PNG”). Komiks w formie **Na ekran** zapisz jako PDF na ekran – otworzysz go na komputerze i telefonie jak prezentację.
- **Webtoon** – strony komiksu jedna pod drugą jako obrazy w pliku ZIP, gotowe do wgrania na platformę z komiksami do czytania na telefonie.

**Sprawdź przed drukiem** (rozdział „20 Sprawdź przed drukiem”) pilnuje komiksu: tekst w dymku mniejszy niż 7 pt, dymek wychodzący poza stronę albo leżący na dwóch kadrach, ogonek celujący poza kadry i puste kadry (bez obrazu). Przy uwadze o dymku **Otwórz wzór** zaznacza go na stronie.

**Raster i linie ruchu.** W **Biblioteka** (rozdział „4.8 Biblioteka”), w **Tłach i wzorach**, są wzory komiksowe: **Raster komiksowy**, **Linie ruchu (promieniste)** – do wybuchu, zaskoczenia – i **Linie ruchu (poziome)** – do pędu. Ten sam wzór nałożysz na zaznaczony kształt, np. kadr (rozdział „6.5 Wypełnienie”).

#### Przykład: komiks z AI od pomysłu do PDF

1. **Nowy projekt** → **Zacznij od: Gotowego szablonu** → **Komiks**, forma **Zeszyt (broszura) z okładką – do druku**, 8 stron.
2. **Komiks** → krok 1 **Napisz z AI…** → **Z pomysłu**: „Ala i Ola znajdują pod drzwiami paczkę z kotkiem i szukają jego właściciela”, **Ile stron**: 3 → **Rozpisz** → **Zapisz scenariusz**.
3. Krok 1 **Otwórz scenariusz** – przejrzyj kadry; np. w kadrze 1 strony 1 ustaw ujęcie **widok ogólny** i miejsce **Miasteczko**. **Zapisz**.
4. Krok 2 **Postacie, miejsca i rekwizyty…** – wybierz **Styl rysunków**, w każdej karcie **Narysuj z opisu (AI)** → **Zapisz**.
5. Przejdź na pierwszą stronę komiksu. Krok 3 **Rysuj kadry tej strony…** → **Rysuj**. Powtórz na kolejnych stronach.
6. Krok 4 **Ustaw dymki** i przesuń dymki tam, gdzie pasują.
7. Krok 5 **PDF…**.

**Ile to kosztuje.** 3 strony po 3 kadry i dwie postacie w jakości **Szkic**: 2 obrazy wzorcowe + 9 kadrów = 11 obrazów, **ok. 1,50 zł** i kilka minut. Scenariusz – ok. jeden grosz. Na 24 strony (ok. 85 obrazów) wyjdzie ok. 12 zł w szkicu; w jakości **Dokładny** – mniej więcej trzy razy tyle. Makietka pokazuje koszt przed każdym rysowaniem.

![Strona 1 przykładowego komiksu narysowana przez AI (Szkic), z dymkami ze scenariusza](https://makietka.app/img/instrukcja/k-komiks-ai-przyklad.png)

> **Wskazówka:** Obrazy do kadrów możesz zrobić w dowolnym programie – tekst zawsze jest w dymkach Makietki, nie w obrazie, więc łatwo go poprawić i przetłumaczyć.

## 11. Wzorce stron

### 11.1 Czym jest wzorzec i kiedy go użyć

Niektóre rzeczy powtarzają się na wielu stronach: **numer strony, nagłówek, stopka, tło, ramka, linie do pisania**. Zamiast wstawiać je na każdą stronę osobno, wstawiasz je raz — jako **wzorzec**.

- Wzorzec leży **pod** treścią każdej strony, która go ma. Na samej stronie go nie zaznaczysz ani nie przesuniesz — dzięki temu nie rozjedzie się przypadkiem.
- Zmieniasz go raz, a zmieniają się **wszystkie** te strony.
- Pole `{nr}` we wzorcu pokazuje na każdej stronie jej własny numer: jeden wzorzec, a na stronach 1, 2, 3…
- Strona może mieć kilka wzorców naraz, np. „Kratka” pod treścią i „Numer strony” na dole.

Kiedy wzorzec, a kiedy zwykły element? Jeśli coś ma być **na wielu stronach w tym samym miejscu** — wzorzec. Jeśli tylko na jednej stronie — zwykły element.

![Okno Wzorce stron: co to jest i gotowe wzorce](https://makietka.app/img/instrukcja/k-wzorce-galeria.png)

### 11.2 Gdzie są wzorce

- **Wzorce** pod listą stron (obok **Sekcja**) i na górnym pasku edytora — otwiera okno **Wzorce stron**.
- Menu ⋯ strony → **Wzorce tej strony…** — przechodzi na tę stronę i otwiera okno.
- Menu ⋯ sekcji → **Wzorce sekcji…**.
- Właściwości strony (nic nie jest zaznaczone) → część **Wzorce**: które wzorce są na tej stronie; dopóki projekt nie ma wzorców, jest tam przycisk **Wybierz gotowy wzorzec…**.
- Biblioteka → kategoria **Wzorce stron** — te same gotowe wzorce co w oknie.

Strona, na której leży wzorzec, ma na miniaturze mały fioletowy znak; podpowiedź na nim mówi, jakie to wzorce.

### 11.3 Gotowe wzorce

W oknie **Wzorce stron** niżej jest galeria gotowych wzorców z podglądami — na schemacie elementy wzorca są wyraźne, a blade bloki to treść strony. Grupy:

| Grupa | Przykłady |
|---|---|
| Numeracja | numer na dole, przy zewnętrznej krawędzi, „Strona 5 z 120”, w kółku, na pasku bocznym, rzymski |
| Nagłówki i stopki | nazwa sekcji, projekt i sekcja, kolorowy pas, stopka z kontaktem |
| Tła i papier | linie, kratka, kropki, papier milimetrowy, zeszyt z marginesem, kolorowe tło, znak wodny |
| Ramki | w marginesach, podwójna, zaokrąglona, obwódka strony, narożniki |
| Kalendarz i planer | zakładka na brzegu, nagłówek dnia, kolumna „Notatki”, tydzień |
| Książka | żywa pagina z tytułem rozdziału, numer i rozdział u góry |
| Katalog i oferta, Gazetka, Zaproszenie | logo i kontakt, winieta, szpalty, ozdobna ramka, pasy |

Kliknięcie karty dodaje wzorzec do projektu i **od razu na wszystkie strony sekcji** otwartej strony — okno się zamyka, a wzorzec widać na stronie. **Cofnij** w komunikacie albo `Ctrl`+`Z` odwraca to jednym krokiem. Gotowe wzorce dopasowują się do formatu i marginesów sekcji, a kolory i czcionki biorą z zestawu marki (rozdział „27.9 Zestaw marki”), jeśli go masz. Po dodaniu to zwykły wzorzec — możesz go zmienić.

### 11.4 Na których stronach jest wzorzec

W oknie, w części **W tym projekcie**, przy każdym wzorcu:

| Przycisk | Co robi |
|---|---|
| **+ Dodaj do tej strony** | Włącza wzorzec tylko na otwartej stronie. Ponowne kliknięcie (✓) go zdejmuje. |
| **+ Do całej sekcji** | Włącza wzorzec na stronach sekcji, które nie mają własnego wyboru. |
| **Edytuj** | Otwiera wzorzec do edycji (rozdział „11.5 Własny wzorzec i edycja”). |
| **⋯** | **Zmień nazwę**, **Duplikuj**, **Przesuń wyżej**, **Przesuń niżej**, **Usuń wzorzec**. |

Pojedynczej stronie wybierzesz wzorce też we właściwościach strony: **Wzorce na tej stronie** → **Jak w sekcji** albo **Własny wybór** i przełączniki przy nazwach.

![Okno Wzorce](https://makietka.app/img/instrukcja/okno-wzorcow.png)

### 11.5 Własny wzorzec i edycja

**Narysuj własny wzorzec** tworzy pusty wzorzec i od razu go otwiera. **Edytuj** otwiera istniejący. Fioletowy pasek nad stroną przypomina, że zmieniasz wzorzec — wszystko, co tu narysujesz, pojawi się na stronach z tym wzorcem; **Gotowe** wraca do stron. Na zwykłych stronach elementy wzorca widać na liście warstw, a kliknięcie tam otwiera wzorzec.

![Edycja wzorca](https://makietka.app/img/instrukcja/wzorce.png)

### 11.6 Nad treścią i odbicie lustrzane

Elementy wzorca leżą **pod** treścią strony. Zaznacz element we wzorcu i włącz:

- **Nad treścią strony** — element przykryje treść, np. ramka albo znak wodny,
- **Odbijaj lustrzanie na lewych stronach** — element przy prawej krawędzi (np. numer strony) na lewych stronach rozkładówek przejdzie na lewą krawędź. Gotowe wzorce „przy zewnętrznej krawędzi” mają to włączone.

### 11.7 Pola we wzorcu

Wpisz we wzorcu tekst z polem, np. `Strona {nr} z {liczba_stron}`, `{sekcja}` albo `{rozdzial}` (tytuł bieżącego rozdziału). Na każdej stronie pojawi się jej wartość. Najprościej zacząć od gotowego wzorca z numerem strony (rozdział „11.3 Gotowe wzorce”).

## 12. Linie pomocnicze, siatka i powiększenie

Rzeczy, które pomagają ustawiać elementy, a nie drukują się: marginesy, spad, siatka, prowadnice, powiększenie.

### 12.1 Linie na stronie

Linie pomocnicze nie są drukowane:

| Linia | Znaczenie |
|---|---|
| **Czerwona** | Krawędź strony po przycięciu. |
| **Różowy pas** | Spad. Tła i zdjęcia, które mają sięgać krawędzi, rozciągnij aż do jego końca. |
| **Niebieska przerywana** | Margines. Teksty trzymaj w środku. |
| **Gruba ciemna** | Grzbiet rozkładówki. |
| **Przerywane z podpisami** | Na okładce: zgięcia — grzbiet, bigi, zawinięcia (rozdział „10.6 Okładka z grzbietem”). |
| **Turkusowa** | Prowadnica (rozdział „12.4 Linijki i prowadnice”). |

Przycisk linii pomocniczych (`W`) przy powiększeniu chowa je wszystkie.

### 12.2 Ostrzeżenia

Element w marginesie albo poza spadem, tekst, który się nie mieści, czy pole z literówką dostają pomarańczową ramkę i trafiają na listę **Ostrzeżenia**; poważne (tekst ucięty w ramce, pole bez wartości) – czerwoną, na początku listy, a licznik robi się czerwony. Na komputerze otwiera ją przycisk z trójkątem obok powiększenia (`F8`) — liczba na nim mówi, ile jest uwag; okienko nie blokuje pracy, zamyka je krzyżyk albo `Esc`. Na telefonie — przycisk **Ostrzeżenia** na dole ekranu. Kliknięcie pozycji zaznacza element. Gdy to celowe (np. tło na spad), kliknij **Wycisz**.

**Elementy z danymi** — tekst z polami (np. „{miesiac}”) i element z położeniem, rozmiarem albo widocznością z danych — sprawdzane są po przeliczeniu: na każdej stronie wydruku, która powstaje z tej strony, z jej danymi, tak jak w **Sprawdź przed drukiem** (rozdział „20.1 Lista uwag”). Gdy sama nazwa pola w klamrach się nie mieści, a wartości z tabeli się mieszczą — ostrzeżenia nie ma. Gdy coś jest nie tak na którejś stronie, ostrzeżenie podaje jej numer. Nazwa pola dłuższa od ramki nie poszerza już ramki — na wzorze może wystawać.

![Ostrzeżenia](https://makietka.app/img/instrukcja/ostrzezenia.png)

### 12.3 Siatka

W menu widoku (rozdział „3.6 Prawy dolny róg i menu widoku”): **Siatka** pokazuje linie co **Krok siatki** (w mm, od rogu strony), a **Przyciągaj do siatki** ustawia lewy górny róg przesuwanego elementu na linii siatki.

![Siatka i prowadnice](https://makietka.app/img/instrukcja/siatka.png)

### 12.4 Linijki i prowadnice

- **Linijki** pokazują milimetry; zero leży w rogu otwartej strony.
- **Prowadnicę** wyciągniesz z linijki: z górnej w dół — poziomą, z lewej w prawo — pionową. Prowadnicę można przesunąć; wyciągnięta poza stronę znika.
- We właściwościach strony część **Prowadnice** pozwala wpisać położenie liczbą i dodać prowadnicę pionową albo poziomą.
- **Zablokuj prowadnice** w menu widoku chroni je przed przypadkowym przesunięciem.

### 12.5 Przyciąganie i odległości

Przy przesuwaniu i zmianie rozmiaru element przyciąga się do krawędzi, marginesów i środka strony, do prowadnic i do innych elementów:

- **różowa linia** — krawędź albo środek zrównały się z innym elementem,
- **strzałki z liczbą** — odległość w mm do najbliższych elementów,
- **fioletowe liczby** — odstęp jest równy innemu odstępowi w rzędzie.

Przytrzymany `Ctrl` na chwilę wyłącza przyciąganie. Przytrzymany `Alt` przy zaznaczonym elemencie pokazuje też odległości do krawędzi strony.

![Równe odstępy](https://makietka.app/img/instrukcja/odleglosci.png)

### 12.6 Powiększenie

- **−** i **+** w prawym dolnym rogu; kliknięcie procentu dopasowuje stronę do okna (`Ctrl`+`0`).
- `Ctrl` + kółko myszy powiększa w miejscu kursora.
- Spacja + przeciąganie przesuwa widok.
- Na ekranie dotykowym — dwa palce (rozdział „28.1 Gesty”).

## 13. Książka: spis treści, pagina, przypisy, odsyłacze, skorowidz

Spis treści, tytuł rozdziału w stopce, przypisy, odsyłacze i skorowidz — liczą się same.

### 13.1 W skrócie

Numery stron biorą się z numeracji sekcji (rozdział „10.8 Numeracja stron”), także ze stronami powielonymi serią (rozdział „16 Serie”).

![Spis treści, przypis i żywa pagina na stronach książki](https://makietka.app/img/instrukcja/ksiazka.png)

### 13.2 Nagłówki

Nagłówki to teksty w stylach akapitu (rozdział „5.4 Style”), które projekt uznaje za tytuły rozdziałów. Z nich powstają spis treści, żywa pagina i lista odsyłaczy.

- Bez ustawień styl **Tytuł** to nagłówek 1 (rozdział), a **Nagłówek** – nagłówek 2.
- Inne style ustawisz w panelu spisu treści: przy każdym stylu wybierz **nagłówek 1**, **nagłówek 2**, **nagłówek 3** albo **nie jest nagłówkiem**.

> **Wskazówka:** nadaj ten sam styl wszystkim tytułom rozdziałów – wtedy spis treści i pagina ułożą się same.

### 13.3 Spis treści

1. Otwórz **Biblioteka** → **Książka** → **Spis treści** (albo `Ctrl`+`K` i „spis treści”).
2. Spis staje na stronie jako tekst i od razu wypełnia się nagłówkami z numerami stron.
3. Wygląd (czcionkę, rozmiar, interlinię) zmieniasz jak w każdym tekście.

![Spis treści i jego panel](https://makietka.app/img/instrukcja/k-spis-tresci.png)

| Ustawienie | Co robi |
|---|---|
| **Poziomy** | **tylko rozdziały**, **rozdziały i podrozdziały** albo **trzy poziomy**; niższe poziomy są wcięte. |
| **Kropki do numeru strony** | Wypełnia odstęp między tytułem a numerem kropkami. |
| **Styl „…”** | Który styl jest nagłówkiem i jakiego poziomu (rozdział „13.2 Nagłówki”). |
| **Odśwież teraz** | Układa spis od razu. Zwykle nie trzeba – spis odświeża się sam po każdej zmianie. |

Długi spis przelej do kolejnej ramki, także na następnej stronie (rozdział „5.7 Kolumny i tekst przez kilka ramek”). Treści spisu nie wpisuje się ręcznie – przy następnym odświeżeniu ułożyłaby się od nowa.

### 13.4 Żywa pagina

Żywa pagina to tytuł bieżącego rozdziału w stopce albo nagłówku strony.

1. Otwórz wzorzec stopki (rozdział „11 Wzorce stron”).
2. W tekście stopki wybierz **Wstaw pole** → **{rozdzial}**. Obok możesz dać numer strony: `{rozdzial} – {nr}`.

Na każdej stronie pole pokazuje ostatni nagłówek 1 do tej strony. `{rozdzial:2}` pokazuje nagłówek 2 – nowy rozdział go zeruje.

### 13.5 Przypisy dolne

1. Zaznacz tekst (albo pisz w nim – przypis stanie w miejscu kursora).
2. W panelu, w części **Przypisy, odsyłacze, skorowidz**, wybierz **Wstaw przypis** (albo `Ctrl`+`K` i „przypis”).
3. W polu **Przypis 1** wpisz treść.

![Przypis w panelu i na dole strony](https://makietka.app/img/instrukcja/k-przypisy.png)

- W tekście staje numer w indeksie górnym, a treść – na dole tej samej strony, nad dolnym marginesem, pod krótką kreską. W edytorze widać ją od razu, ale nie da się jej zaznaczyć: zmieniasz ją w panelu.
- Numery liczą się same. **Numeracja przypisów**: **Od nowa w każdej sekcji**, **Od nowa na każdej stronie** albo **W całym projekcie**.
- Tekst płynący przez kilka ramek zabiera przypis ze sobą: przypis jest na tej stronie, na której stoi jego numer.
- Wygląd przypisów: styl akapitu o nazwie **Przypis** (jeśli go nie ma – pismo 8 pt).
- **Usuń przypis** zdejmuje i numer z tekstu, i treść.

### 13.6 Odsyłacze

Odsyłacz to numer strony innego miejsca w książce, np. „zob. s. 12”.

1. Zaznacz tekst, w którym ma stać odsyłacz.
2. W części **Przypisy, odsyłacze, skorowidz** wybierz z listy **Wstaw odsyłacz do** nagłówek.
3. W tekście pojawi się „s. 12” – numer zmienia się sam, gdy strony się przesuną.

W edytorze odsyłacz widać jako pole `{s:…}`; liczbę zobaczysz w podglądzie i w PDF. Gdy nagłówek usuniesz, zamiast numeru stanie „?”, a **Sprawdź przed drukiem** o tym przypomni (rozdział „20 Sprawdź przed drukiem”).

### 13.7 Skorowidz

1. Zaznacz słowo w pisanym tekście.
2. Wybierz **Dodaj do skorowidza** (albo `Ctrl`+`K` i „skorowidz”). Bez zaznaczenia aplikacja zapyta o hasło.
3. Wstaw skorowidz: **Biblioteka** → **Książka** → **Skorowidz**.

Skorowidz ma hasła alfabetycznie (po polsku: ą po a, ł po l) z numerami wszystkich stron, na których słowo występuje w jakimkolwiek tekście – wielkość liter nie ma znaczenia, a kolejne strony łączą się w zakres (3–5). Hasła tekstu widać w panelu jako żetony; kliknięcie żetonu usuwa hasło.

## 14. Tabele danych

Dane trzymasz w tabelach projektu; z nich biorą się wartości pól i powielane strony.

### 14.1 Okno Dane

Tabela to arkusz: kolumny mają nazwy (np. `dzien`, `imie`), a wiersze — wartości. Z tabel biorą się wartości pól w tekście (rozdział „15 Pola w tekście”) i powielone strony (rozdział „16 Serie”).

Okno otwiera **Dane** na górnym pasku edytora. Z lewej jest lista tabel projektu, z prawej wybrana tabela. **+** dodaje pustą tabelę, **Importuj CSV albo Excel** — tabelę z pliku (rozdział „14.2 Import z Excela i CSV”), **Wiersz pomijany** — wiersz `**pomiń**` (rozdział „16.4 Wiersze pomijane”), a **Pobierz tabelę jako plik CSV** daje tabelę do dokończenia w arkuszu. Zmiany z jednego otwarcia okna cofniesz jednym **Cofnij**.

![Okno Dane](https://makietka.app/img/instrukcja/dane.png)

### 14.2 Import z Excela i CSV

**Importuj CSV albo Excel** wczytuje plik `.xlsx`, `.xls`, `.ods` albo `.csv`:

- pierwszy wiersz pliku to nazwy kolumn,
- z pliku Excela powstaje po jednej tabeli na każdy arkusz,
- separator (średnik, przecinek, tabulator) i polskie znaki aplikacja rozpoznaje sama,
- liczby i daty trafiają do tabeli tak, jak je widać w arkuszu. Datę najlepiej rozbić na osobne kolumny, np. `dzien`, `miesiac`, `rok`.

Poprawiłeś dane w arkuszu? Zaimportuj plik jeszcze raz. Gdy w projekcie jest tabela o tej samej nazwie, aplikacja zapyta, czy podmienić jej dane.

#### Źródło danych przypięte do tabeli

Tabela pamięta, skąd przyszła. Pod jej nazwą widać pasek, np. „Dane z: goscie.xlsx, arkusz »Lista« · wczytano 18.11.2026, 14:20”. Oryginalny plik (do 5 MB) zostaje zapisany w projekcie – nie ma go wśród obrazów i nie znika przy porządkach.

- **Wczytaj nową wersję…** – wybierasz poprawiony plik; pola i serie zostają. Zanim dane się podmienią, zobaczysz, co się zmieni: liczbę wierszy, zmienione komórki, nowe i usunięte kolumny, a osobno ostrzeżenie, gdy znika kolumna używana w polach stron (te pola byłyby puste).
- **Odśwież z pliku** – w Chrome i Edge na komputerze przeglądarka pamięta dostęp do pliku wybranego przez „Wczytaj nową wersję…”. Po poprawce w Excelu wystarczy jedno kliknięcie (przeglądarka może raz zapytać o zgodę).
- **zmienione w Makietce** – znacznik przy tabeli, którą poprawiano w oknie Dane po wczytaniu pliku. Nowa wersja pliku zastąpi te poprawki – pytanie o podmianę też o tym przypomni.
- Ikona strzałki w dół pobiera zapisany plik źródłowy, ikona tabeli – obecne dane jako plik Excela (`.xlsx`), kosz odpina źródło (dane zostają).

**Dane z linku** (ikona łańcucha obok **Importuj**) – wklej adres arkusza Google albo pliku CSV/XLSX w sieci. Arkusz Google musi być publiczny: Plik → Udostępnij → Opublikuj w internecie → CSV (wystarczy też zwykły link do arkusza dostępnego dla każdego, kto ma link). Tabela pamięta link, a **Odśwież z linku** pobiera dane od nowa, z tym samym porównaniem zmian. Niektóre serwisy nie pozwalają na pobieranie z przeglądarki – wtedy aplikacja to powie; pobierz plik i wczytaj go zwykłym importem.

### 14.3 Poprawianie danych w aplikacji

- Kliknij komórkę i pisz. `Enter` przechodzi wiersz niżej, `Shift`+`Enter` robi nową linię w komórce.
- Dane skopiowane z Excela albo Arkuszy Google wklejasz od zaznaczonej komórki (`Ctrl`+`V`); tabela sama rośnie w dół i w prawo.
- **×** przy wierszu albo kolumnie usuwa go.
- Nazwę kolumny zmieniasz, klikając nagłówek. Aplikacja poprawi tę nazwę we wszystkich polach projektu.

### 14.4 Wygląd komórek

Pogrubienie, kursywa i kolor liter z pliku Excela przechodzą na strony: wartość wstawiona w pole dostaje wygląd swojej komórki — np. święta pogrubione na czerwono. Przechodzi też wygląd części tekstu w komórce.

W oknie Dane zaznacz komórkę (`Shift`+kliknięcie zaznacza prostokąt kilku komórek) i użyj: **B** — pogrubienie, **I** — kursywa, kolor liter, **Wyczyść wygląd** (gumka).

Przełącznik **Przenoś wygląd komórek na strony** wyłącza przenoszenie — wygląd zostaje zapisany w tabeli.

### 14.5 Pilnowanie wartości

Przy nazwie każdej kolumny są dwa znaki:

| Znak | Co robi |
|---|---|
| **≠** | Wartości w kolumnie nie powinny się powtarzać (np. hasła dnia). Powtórzone komórki są czerwone, a przed drukiem aplikacja poda strony, na których ta sama wartość wypada dwa razy. Wielkość liter i spacje nie mają znaczenia. |
| **☰** | Lista dozwolonych wartości, np. `praca; dom; wolne`. Inne wartości są podświetlone i trafiają na listę przed drukiem; w szablonie danych komórki dostają listę rozwijaną. **Usuń listę** ją usuwa. |

### 14.6 Wypełnij kolumnę z AI

Przycisk **✦** przy nazwie kolumny w oknie **Dane** wpisuje wartości w kolumnę – np. „krótka myśl na ten dzień” w kalendarzu albo „jednozdaniowy opis” przy każdym produkcie. Napisz, co wpisać; AI widzi pozostałe kolumny wiersza (np. datę albo nazwę). Domyślnie wypełnia tylko **puste komórki**; okno podaje liczbę wierszy i koszt (zwykle grosze za kilkaset wierszy). Sprawdź wynik – treści, które muszą być dokładne (cytaty, wersety), bierz ze źródła.

## 15. Pola w tekście

Pole to miejsce w tekście, w które wchodzi wartość z tabeli albo z projektu, np. numer strony.

### 15.1 Wstawianie pola

Pole to nazwa kolumny w klamrach, wpisana w zwykły tekst, np. `Imieniny: {imieniny}`. Na gotowej stronie w miejsce pola wchodzi wartość z tabeli.

Zaznacz tekst i wybierz kolumnę z listy **Wstaw pole** we właściwościach. Lista zaczyna się od kolumn tabeli tej strony, dalej są pola dokumentu (rozdział „15.2 Pola dokumentu”). Pole możesz też wpisać ręcznie.

![Wstaw pole](https://makietka.app/img/instrukcja/k-wstaw-pole.png)

W edytorze pola mają fioletowe tło, a pole, którego aplikacja nie zna (np. literówka) — czerwone. Prawdziwe wartości widać na miniaturach, w podglądzie i w PDF.

- Pola z tabeli działają na stronach serii z tą tabelą (rozdział „16 Serie”).
- Pole z tabeli dodatkowej wpisujesz z nazwą tabeli: `{Tygodnie.haslo}` (rozdział „16.5 Tabele dodatkowe”).
- Pogrubione pole da pogrubioną wartość.

![Pola w tekście](https://makietka.app/img/instrukcja/pola.png)

### 15.2 Pola dokumentu

Pola dokumentu wynikają z samego projektu i działają na każdej stronie, także we wzorcach:

| Pole | Znaczenie |
|---|---|
| `{nr}` | Numer strony (według ustawień numeracji sekcji) |
| `{nr_ogolny}` | Kolejny numer strony w całym projekcie, licząc od 1 |
| `{nr_w_sekcji}` | Numer strony w jej sekcji, licząc od 1 |
| `{liczba_stron}` | Liczba stron w całym projekcie (ostatni numer) |
| `{liczba_stron_sekcji}` | Liczba stron w sekcji |
| `{sekcja}` | Nazwa sekcji |
| `{nr_sekcji}` | Numer sekcji |
| `{strona}` | Nazwa strony |
| `{projekt}` | Nazwa projektu |
| `{format}` | Format strony tej sekcji, np. 148 × 210 mm |
| `{oprawa}` | Oprawa z okładki projektu: twarda, miękka klejona albo zeszytowa |
| `{grzbiet}` | Grubość grzbietu okładki w mm (liczona z liczby stron i papieru) |
| `{stron_bloku}` | Liczba stron środka książki (blok, z którego liczy się grzbiet) |
| `{papier}` | Papier środka z ustawień okładki, np. offset 90 g/m² |
| `{rok_kalendarza}` | Rok z sekcji kalendarza z datami |
| `{seria}` | Nazwa serii, do której należy strona |
| `{egzemplarz}` | Numer powielenia w serii (1, 2, 3…) |
| `{liczba_egzemplarzy}` | Liczba powieleń serii |
| `{data}` | Dzisiejsza data (dd.mm.rrrr) |
| `{rok}` | Bieżący rok |
| `{poczatek}` | Numer pierwszej strony sekcji o podanej nazwie, np. {poczatek:Notatki} |
| `{koniec}` | Numer ostatniej strony sekcji o podanej nazwie, np. {koniec:Notatki} |
| `{nr_strony}` | Numer strony o podanej nazwie, np. {nr_strony:Styczeń} |
| `{rozdzial}` | Żywa pagina: tytuł bieżącego rozdziału – ostatni nagłówek poziomu 1 do tej strony; {rozdzial:2} – poziomu 2 |
| `{s}` | Odsyłacz: numer strony, na której stoi wskazany nagłówek albo element – wstawia „Wstaw odsyłacz” |
| `{przypis}` | Numer przypisu dolnego – wstawia „Wstaw przypis” |
| `{pierwszy}` | Pierwszy wpis z tabeli na tej stronie (ramka z „Treść z tabeli”), np. {pierwszy:haslo} |
| `{ostatni}` | Ostatni wpis z tabeli na tej stronie, np. {ostatni:haslo} |
| `{pierwsza_litera}` | Pierwsza litera pierwszego wpisu na stronie, np. {pierwsza_litera:haslo} |
| `{ostatnia_litera}` | Pierwsza litera ostatniego wpisu na stronie, np. {ostatnia_litera:haslo} |

| Zapis liczby | Znaczenie |
|---|---|
| `{nr}` | 1, 2, 3 |
| `{nr:00}` | 01, 02, 03 (tyle cyfr, ile zer) |
| `{nr:I}` | I, II, III |
| `{nr:i}` | i, ii, iii |
| `{nr:A}` | A, B, C |
| `{nr:a}` | a, b, c |

Nazwy pól dokumentu działają w każdym języku aplikacji: `{nr}`, `{page}` i `{номер}` to to samo pole. Lista **Wstaw pole** podaje nazwy w języku, który masz wybrany; projekt otwarty w innym języku liczy się tak samo.

Pola **z ustawień projektu** — `{format}`, `{oprawa}`, `{grzbiet}`, `{stron_bloku}`, `{papier}`, `{rok_kalendarza}` (i `{projekt}`) — nie wymagają wpisywania: biorą wartość z ustawień sekcji, okładki i kalendarza i zmieniają się razem z nimi, np. stopka redakcyjna „Format {format}, oprawa {oprawa}, {stron_bloku} stron”. Na liście **Wstaw pole** są w osobnej grupie **Z ustawień projektu**. Gdy projekt nie ma okładki albo kalendarza, pole jest puste.

Gdy kolumna tabeli nazywa się tak samo jak pole dokumentu, na stronach tej tabeli wygrywa kolumna.

### 15.3 Zwykłe klamry

- Cały tekst bez pól: zaznacz tekst i włącz **Klamry { } to zwykły tekst, nie pola** (przełącznik pojawia się, gdy w tekście są klamry).
- Pole i klamry w jednym tekście: wpisz klamry podwójnie — `{{` i `}}` staną się pojedynczymi klamrami, np. `Dzień {dzien}, wzór {{x}}` da „Dzień 5, wzór {x}”.

## 16. Serie

Seria powiela stronę dla każdego wiersza tabeli — tak powstaje kalendarz na 365 dni z jednej strony.

### 16.1 Czym jest seria

Projektujesz jedną stronę dnia — dostajesz 365 stron, każdą z danymi swojego wiersza. Seria może obejmować kilka sąsiednich stron (**blok**), np. tydzień na rozkładówce: wtedy cały blok powiela się razem.

Powielone strony nie są zapisywane osobno — powstają na bieżąco, więc zmiana tabeli od razu zmienia publikację.

### 16.2 Nowa seria

1. Kliknij puste miejsce strony — właściwości pokażą ustawienia strony.
2. W polu **Seria** wybierz **+ Nowa seria…**.
3. Ustaw serię w oknie (rozdział „16.3 Ustawienia serii”) i kliknij **Zapisz**.
4. Kolejnym stronom bloku wybierz tę samą serię.

![Seria we właściwościach strony](https://makietka.app/img/instrukcja/k-seria.png)

Strony serii mają na liście stron fioletowy znaczek z liczbą powieleń, np. **×31**. **×0** znaczy, że wszystkie wiersze tej strony są pomijane.

![Strony powielone w podglądzie](https://makietka.app/img/instrukcja/serie.png)

### 16.3 Ustawienia serii

Okno serii otwiera się po wybraniu **+ Nowa seria…**, a dla istniejącej serii — przyciskiem **Ustawienia serii** we właściwościach strony. Pod polem **Seria** widać, ile stron wyjdzie w wydruku.

| Ustawienie | Znaczenie |
|---|---|
| **Nazwa serii** | Nazwa na liście serii. |
| **Dane z tabeli** | Tabela, z której biorą się wiersze. |
| **Ile razy powielić** | Przełącznik: **Tyle, ile wierszy tabeli** albo **Stałą liczbę razy** (wtedy pojawia się pole **Liczba powieleń**) — np. 12 miesięcy; dane idą wtedy w kółko. |
| **Jak czytać tabelę** | Przełącznik: **Wiersz na cały blok** (kolumny np. `s1_tytul`, `s2_tytul` dla kolejnych stron) albo **Wiersz na każdą stronę**. |
| **Dokończ ostatni blok stronami bez danych** | Seria kończy się na ostatnim wierszu; z tym ustawieniem ostatni blok jest pełny. |
| **Pilnuj lewej i prawej strony** | W rozkładówkach (rozdział „16.6 Serie w rozkładówkach”). |
| **Dodatkowe tabele** | Dane zmieniające się rzadziej niż strony (rozdział „16.5 Tabele dodatkowe”). |
| **Dane, których potrzebują strony** | Pola użyte na stronach bloku. **Dodaj brakujące kolumny do tabeli** dopisuje brakujące. |
| **Pobierz szablon danych (Excel)** | Plik z kolumnami, których potrzebują strony (rozdział „16.7 Szablon danych”). |

![Segmenty w oknie Serii](https://makietka.app/img/instrukcja/k-seria-segmenty.png)

### 16.4 Wiersze pomijane

Przykład: kalendarz z blokiem na tydzień (poniedziałek–niedziela), a rok zaczyna się w czwartek. Bez niczego 1 stycznia trafiłby na stronę poniedziałku. Dopisz więc na początku tabeli trzy **wiersze pomijane** — za poniedziałek, wtorek i środę.

Wiersz pomijany ma w pierwszej komórce znacznik `**pomiń**`. Zajmuje swoje miejsce w bloku, ale jego strona nie powstaje: nie ma jej w podglądzie, w PDF ani w numeracji. Wstawisz go przyciskiem **Wiersz pomijany** w oknie Dane — nad wierszem, w którym stoi kursor — albo wpiszesz `**pomiń**` w Excelu. Znacznik działa w każdym języku: `**pomiń**`, `**skip**` i `**пропустити**` znaczą to samo.

Koniec roku nie wymaga niczego: seria kończy się na ostatnim wierszu danych.

### 16.5 Tabele dodatkowe

Tabela dodatkowa daje dane, które zmieniają się rzadziej niż strony — np. hasło tygodnia na stronach dni albo obrazek miesiąca. W oknie serii: **Dodaj tabelę**, a potem **Nowy wiersz**:

- **co stałą liczbę stron** — np. co 7 stron dla tygodni,
- **gdy zmieni się kolumna „…”** — np. `miesiac`: nowy wiersz tam, gdzie w tabeli głównej zmienia się miesiąc. Kilka kolumn (np. miesiąc i rok) wybierzesz w kolejnych listach **albo kolumna**.

Pole z tabeli dodatkowej: `{Tygodnie.haslo}`. Gdy tabeli dodatkowej zabraknie wierszy, okno serii pokaże to na czerwono, a przed drukiem — na liście uwag.

### 16.6 Serie w rozkładówkach

**Pilnuj lewej i prawej strony – wstaw pustą stronę, gdy trzeba** sprawia, że strona zaprojektowana jako lewa zawsze wychodzi po lewej, a prawa po prawej. Gdy trzeba, aplikacja wstawia pustą białą stronę — np. za serią, gdy dane kończą się na lewej stronie. Pusta strona liczy się w numeracji, jak w drukowanych książkach. **Sprawdź przed drukiem** wypisuje, gdzie stoją puste strony.

### 16.7 Szablon danych

**Pobierz szablon danych (Excel)** daje plik z kolumnami dokładnie takimi, jakich wymagają strony, razem z danymi, które już są w tabeli. Arkusz „Instrukcja” opisuje każdą kolumnę. Kolumny z listą wartości, nazwami obrazów albo kadrem mają listy rozwijane. Wypełniony plik zaimportuj w oknie Dane.

## 17. Wygląd z danych

Kolor, położenie, obraz albo widoczność elementu mogą zmieniać się na każdej powielonej stronie.

### 17.1 Część Z danych

Element może zmieniać się razem z danymi na kolejnych powielonych stronach: kolor, miejsce, rozmiar, obrót, obraz albo widoczność. Zaznacz element i rozwiń część **Z danych** we właściwościach.

W edytorze element wygląda jak wzór (pozycja 1, kolor wzoru, zawsze widoczny). Właściwy wygląd każdej strony widać w podglądzie, na miniaturach i w PDF.

![Zakładka na brzegu: inne miejsce i kolor na każdej stronie](https://makietka.app/img/instrukcja/zakladki.png)

### 17.2 Kolor z pola

**Kolor z pola** — kolumna z kolorami, np. `#d1495b`, `2e86ab` albo nazwa po angielsku (`navy`). Pusta albo błędna wartość zostawia kolor wzoru. Linia i kształt bez wypełnienia dostają kolor obrysu. Przy wypełnieniu przejściem kolorów wybierasz, co zmienia kolor z pola: pierwszy kolor, ostatni kolor albo całe przejście w odcieniach.

### 17.3 Położenie, rozmiar i obrót z pola

| Ustawienie | Znaczenie |
|---|---|
| **Przesunięcie w poziomie z pola**, **Przesunięcie w pionie z pola** | Pole z liczbą — kolumna tabeli albo np. `{egzemplarz}` (numer powielenia). |
| **Wartość pola to** | **numer pozycji** — element przesuwa się o **Krok** (mm) za każdą pozycję; **Od nowa co** N wraca na początek. Albo **przesunięcie w mm** — liczba z tabeli wprost. |
| **Szerokość z pola**, **Wysokość z pola** | Wartość to **procent rozmiaru wzoru (100 = bez zmian)** albo **rozmiar w mm**. **Przy zmianie rozmiaru na miejscu zostaje** — który bok albo róg stoi w miejscu. |
| **Obrót z pola (stopnie)** | Kąt dodawany do obrotu wzoru, np. wskazówka na każdej stronie inaczej. |

Tak robi się zakładki na brzegu strony — na każdej stronie niżej — albo słupki o wysokości z tabeli.

### 17.4 Pokaż element

**Pokaż element**: **zawsze** albo tylko wtedy, gdy wybrane pole **nie jest puste**, **jest puste** albo **równa się** wpisanej wartości. Przykład: gwiazdka przy święcie — kolumna `swieto` i „nie jest puste”.

### 17.5 Obraz z danych

Wstaw dowolny obraz jako wzór — wyznacza miejsce i rozmiar. We właściwościach obrazu, w części **Obraz z danych**:

| Ustawienie | Znaczenie |
|---|---|
| **Kolumna z nazwą pliku** | W każdym wierszu nazwa pliku, np. `styczen.jpg`. Pliki wgrasz naraz w oknie Obrazy projektu (rozdział „7.5 Okno Obrazy projektu”). |
| **Podmieniony obraz** | **mieści się w ramce (cały widoczny)** — z wolnym miejscem po bokach albo u góry; **wypełnia ramkę (brzegi przycięte)** — bez pustych pasów. |
| **Zostaje część zdjęcia** | Przy wypełnianiu: środek, góra, dół, lewa albo prawa strona — np. „góra”, żeby nie ucinać głów na portretach. |
| **Kadr z kolumny** | **ten sam na każdej stronie** albo kolumna, w której dla każdego zdjęcia wpiszesz `góra`, `dół`, `lewa`, `prawa` albo `środek`. |

### 17.6 Tekst o różnej długości

Teksty z tabeli mają różną długość, a układ strony ma zostać ten sam. Ustaw ramce **Stałą wysokość** i włącz **Zmniejszaj tekst, gdy się nie mieści** (rozdział „5.6 Ramka tekstu”). **Sprawdź przed drukiem** poda strony, na których tekst mimo to się nie mieści.

![Ramka o stałej wysokości](https://makietka.app/img/instrukcja/ramka-tekstu.png)

## 18. Przykłady

Gotowe przepisy krok po kroku.

### 18.1 Kalendarz książkowy

Jedna strona na dzień, z dniem tygodnia, imieninami i świętami w kolorze.

1. Nowy projekt A5, układ **Rozkładówki** (rozdział „2.2 Nowy projekt”).
2. W oknie Dane zaimportuj tabelę **Dni** z kolumnami `dzien`, `miesiac`, `dzien_tygodnia`, `imieniny`, `swieto` — albo poproś o nią AI (polecenie niżej).
3. Na stronie wstaw teksty `{dzien}`, `{dzien_tygodnia}` i `Imieniny: {imieniny}` (rozdział „15.1 Wstawianie pola”).
4. Kliknij puste miejsce strony i w **Seria** utwórz serię z tabelą Dni (rozdział „16.2 Nowa seria”) — powstanie 365 stron.
5. Wstaw mały tekst `{swieto}` w kolorze czerwonym i ustaw **Pokaż element → nie jest puste** (rozdział „17.4 Pokaż element”).
6. Numer strony i stopkę dodaj jako wzorzec (rozdział „11.3 Gotowe wzorce”).
7. Sprawdź podgląd i wyeksportuj PDF (rozdział „19 Podgląd”, „21 Eksport do PDF i PNG”).

**Polecenie dla AI: tabela dni do kalendarza** — Skopiuj, podmień nazwę projektu i wklej do rozmowy z AI, które ma podłączoną Makietkę (rozdział „25 Praca z AI”).

```text
Korzystając z łącznika Makietka, w projekcie „<nazwa projektu>”:
1. Przeczytaj opis formatu (narzędzie get_format_spec) i przegląd projektu (get_project_overview).
2. Zrób tabelę danych „Dni 2027” z kolumnami: data, dzien, miesiac, dzien_tygodnia, swieto, kolor (kolor liczby: czarny w dni zwykłe, czerwony #c0392b w niedziele i święta).
3. Wypełnij ją dla całego roku 2027 (polskie święta państwowe i kościelne w kolumnie swieto).
4. Zrób stronę-wzór dnia: duża liczba {dzien} z kolorem z pola „kolor”, pod nią {dzien_tygodnia} i {miesiac}, a niżej {swieto}. Ustaw serię „Dni” z tą tabelą.
5. Pokaż mi, ile stron powstanie, i uruchom kontrolę przed drukiem.
```

### 18.2 Planer z obrazkiem miesiąca

1. Strony dni zrób jak w kalendarzu (rozdział „18.1 Kalendarz książkowy”).
2. Dodaj tabelę **Miesiące** z kolumnami `miesiac` i `obraz` (nazwy plików), a zdjęcia wgraj w oknie Obrazy projektu (rozdział „7.5 Okno Obrazy projektu”).
3. W oknie serii dodaj ją jako tabelę dodatkową: **Nowy wiersz → gdy zmieni się kolumna „miesiac”** (rozdział „16.5 Tabele dodatkowe”).
4. Wstaw obraz na stronie i w **Kolumna z nazwą pliku** wybierz kolumnę `obraz` tabeli Miesiące (rozdział „17.5 Obraz z danych”).

### 18.3 Zaproszenia imienne

1. Projekt w formacie zaproszenia, np. 148 × 105 mm.
2. Tabela **Goście** z kolumną `imie` — np. wklejona z arkusza (rozdział „14.3 Poprawianie danych w aplikacji”).
3. Zaprojektuj zaproszenie i wpisz w tekście `Kochana {imie}!` albo `Drogi {imie}!`.
4. Seria z tabelą Goście — jedno zaproszenie na każdego gościa.
5. PDF **Do drukarni** z podziałem na pliki albo jednym plikiem (rozdział „21.1 Okno eksportu”).

## 19. Podgląd

Podgląd pokazuje całą publikację tak, jak wyjdzie z druku.

### 19.1 Otwieranie podglądu

Podgląd jest z danymi i powielonymi stronami, bez linii pomocniczych i bez możliwości przypadkowej zmiany. Otworzysz go przyciskiem **Podgląd** na górnym pasku edytora (`Shift`+`W`) albo z menu **⋯** na karcie projektu — wtedy podgląd otwiera się od razu, bez edytora.

![Podgląd na górnym pasku](https://makietka.app/img/instrukcja/k-podglad.png)

Strony idą po kolei, rozkładówki stoją obok siebie. Strony serii mają podpis, np. „3 z 31”. Kliknięcie strony otwiera ją w edytorze; **Edytor** albo `Esc` wraca do edycji.

![Podgląd](https://makietka.app/img/instrukcja/podglad.png)

### 19.2 Powiększanie

- **−** i **+** na pasku; kliknięcie procentu wraca do 100%, czyli całej rozkładówki w oknie.
- `Ctrl` + kółko myszy powiększa w miejscu kursora.
- Na telefonie i tablecie: szczypanie dwoma palcami, podwójne stuknięcie powiększa albo wraca.

### 19.3 Prezentacja

**Prezentacja** pokazuje jedną stronę albo rozkładówkę naraz, na całym ekranie. Strzałki i spacja przewracają strony, `Esc` albo **×** zamyka. Na telefonie przesunięcie palcem w bok przewraca stronę, w dół — zamyka prezentację.

### 19.4 Makieta 3D

**Makieta 3D** obok **Separacje** na pasku podglądu pokazuje projekt jako wydrukowaną rzecz — jak zdjęcie produktu w studiu: prawdziwe wymiary stron, grubość z papieru i liczby stron, światło z cieniem na stole albo ścianie. Można ją obracać i kartkować, zanim pójdzie do drukarni.

Przycisk pełnego ekranu w nagłówku okna (obok zamknięcia) powiększa makietę na cały ekran — zostaje ułożenie, kartkowanie i widok. Ten sam przycisk albo Esc wraca do zwykłego okna. Działa też dla osoby, która ogląda makietę z linku.

![Makieta 3D: otwarta książka w twardej oprawie](https://makietka.app/img/instrukcja/k-makieta.png)

| Rodzaj | Jak wygląda |
|---|---|
| **Książka – miękka oprawa** | Leży na stole. Okładka z sekcji okładki (rozdział „10.6 Okładka z grzbietem”): przód, grzbiet i tył, w rozmiarze środka; sztywna jak karton — zgina się tylko przy grzbiecie. Środek kartka po kartce, otwarte strony wygięte przy grzbiecie, krawędzie kartek widać z boku. Bez sekcji okładki okładką jest pierwsza strona. |
| **Książka – twarda oprawa** | Sztywne tektury i grzbiet pod cienką okleiną; przy bidze tektura płynnie schodzi do najgłębszego miejsca rowka, bez ostrych kątów. Zamknięta przylega do bloku; otwarta tektura obraca się w rowku bigi i leży na tej samej wysokości co zamknięta. Grzbiet okładki (zaokrąglony albo prosty) ma szerokość bloku i dwóch tektur, stoi w miejscu. Szerokość biga i grubość tektury z ustawień okładki (rozdział „10.6 Okładka z grzbietem”). Wyklejka: arkusz złożony na pół, przyklejony do tektury tylko tam, gdzie na niej leży; kawałek między zgięciem a brzegiem tektury jest luźny (stałej długości). Wolna kartka wyklejki jest sklejona z pierwszą stroną bloku na 3 mm przy grzbiecie: otwarta zawraca łukiem na tekturę i lekko unosi pierwszą stronę, a przewracana pierwsza strona kładzie się na wyklejce i ją wyrównuje. Blok ma zawsze tę samą grubość. Nic nie przenika bloku ani nie wchodzi pod stół. |
| **Broszura zeszytowa** | Arkusze złożone na pół, włożone jeden w drugi i zszyte dwiema zszywkami w zgięciu. Bez grzbietu — wszystkie kartki wychodzą z jednego miejsca i dopiero przy zgięciu rozchodzą się na swoją wysokość; przednia krawędź równo przycięta. Otwiera się prawie całkiem płasko. Dobierana do okładki z oprawą zeszytową. |
| **Notes na spirali** | Oprawa Wire-O: przy każdym otworze dwa równoległe druty. Średnica pierścienia dobiera się z grubości bloku jak u producentów (od 1/4″ do 1¼″, skok 3:1 albo 2:1); blok grubszy niż ok. 28 mm dostaje największy pierścień i uwagę pod makietą. Notes leży na drucie. |
| **Kalendarz ścienny** | Wisi na ścianie; spirala Wire-O u góry ma pośrodku przerwę z półokrągłym wycięciem na wieszak. Przewrócona karta przechodzi na tył. |
| **Kalendarz biurkowy** | Stoi na biurku na stojaku z grubej tektury; karty przewracają się przez górę na drugą stronę. |
| **Pojedyncza kartka** | Ulotka, plakat, zaproszenie — leży na stole, przód i tył. |

**Rodzaj dobrany do projektu.** Lista **Rodzaj** pokazuje na górze tylko to, czym projekt naprawdę jest — zwykle jeden rodzaj, najwyżej dwa: twarda okładka — **Książka – twarda oprawa**; miękka — książka albo notes na spirali; zeszytowa — broszura zeszytowa; bez okładki 12–14 kart albo kalendarz — kalendarz ścienny i biurkowy; jedna, dwie strony — kartka; bez okładki do 64 stron w wielokrotności 4 — notes albo broszura zeszytowa; inne bez okładki — notes albo książka. Broszura zeszytowa ostrzega, gdy liczba stron nie jest wielokrotnością 4 albo gdy jest za gruba na zszywki (ponad ok. 64 strony). Pozostałe rodzaje są niżej, w grupie **Nie pasuje do projektu**: po wybraniu takiego makieta mówi, czego brakuje, i proponuje, co zrobić (np. zmienić oprawę na twardą, dodać okładkę albo zacząć od szablonu projektu; brakujące karty pokaże jako białe).

| **Ulotka składana** | Z sekcji typu ulotka (rozdział „10.11 Sekcje specjalne: obwoluta, ulotka, kalendarze, wykrojniki, użytki”): złożona okładką do góry, rozkłada się panel po panelu (zwijana albo harmonijka), potem odwraca na stronę zewnętrzną. |
|---|---|
| **Pudełko z wykrojnika** | Z wykrojnika pudełka: najpierw płaski arkusz z nadrukiem, potem ścianki, klapki i wieczko składają się w bryłę. |
| **Kalendarz trójdzielny** | Wisi na ścianie: plecy z główką, trzy bloczki kalendariów i czerwone okienko na środkowym. |

Gdy któraś sekcja środka ma inny format niż reszta (np. wyklejka A4 przy środku A5, bez ustawionego typu), makieta nie złoży jej poprawnie w książkę i powie to pod obrazem – **Ustaw typ sekcji…** otwiera ustawienia tej sekcji (rozdział „10.4 Ustawienia sekcji”).

Lista **Rodzaj** pokazuje tylko to, co pasuje do sekcji projektu: ulotka, koperta, pudełko i kalendarz trójdzielny — gdy projekt ma taką sekcję; książki, notes, kalendarze i kartka — gdy ma zwykłe strony. Gdy projekt ma sekcję **obwoluty**, książka w twardej oprawie pokazuje ją na okładce (przód, grzbiet i tył z obwoluty, skrzydełka zawinięte do środka); przełącznik **Pokaż obwolutę** chowa ją i odsłania okładkę.

Rodzaj dobiera się sam (z okładką — książka, kalendarz z nazwy albo z 12–14 kart, jedna strona — kartka); zmienisz go listą **Rodzaj**. Książkę i notes ustawisz listą **Ułożenie**: **Leży** albo **Stoi** — zamknięta stoi na dolnej krawędzi, otwarta rozkłada się w „V” jak na półce wystawowej (V otwiera się razem z okładką, płynnie). Po otwarciu stojącej książki widok sam obraca się na wprost, żeby obie strony było widać tak samo, a po zamknięciu wraca na ukos; gdy obrócisz widok palcem albo myszą, zostaje tam, gdzie go ustawisz. Wybór zostaje zapamiętany dla projektu.

Na telefonie i tablecie makieta trzyma w pamięci mniej stron naraz i rysuje je w mniejszej rozdzielczości (bez połysku folii i lakieru w świetle) – telefon z mało pamięci zamykał kartę przeglądarki. Gdy mimo to karta zamknie się z otwartą makietą, przy następnym otwarciu makieta działa w **trybie oszczędnym** i mówi o tym nad podglądem.

Format środka to format większości stron projektu. Sekcje typu wyklejka (przednia albo tylna) nie są częścią środka: w książce przednia wyklejka leży na wewnętrznej stronie przedniej okładki i jako luźna kartka przed stroną 1, tylna — odwrotnie, tak jak po oprawie (arkusz A4 poziomo przy książce A5 dzieli się na dwie połowy). Twarda oprawa bez wyklejek w projekcie dostaje czystą wyklejkę. Inna strona dwa razy szersza od środka — np. rozkładówka na jednym arkuszu — też dzieli się na dwie strony.

- **Obracanie** — przeciągnij myszą albo palcem. Światło idzie razem z widokiem, a makieta nie daje się obrócić pod stół ani za ścianę.
- **Przybliżanie** — kółko myszy, dwa palce albo **−** i **+**; **Widok** wraca do widoku z przodu. Po przybliżeniu strony wczytują się jeszcze raz w wyższej rozdzielczości — z bliska są ostre.
- **Kartkowanie** — strzałki pod makietą, klawisze `←` `→` albo stuknięcie w prawą lub lewą połowę obrazu. Pod spodem widać, co jest otwarte, np. „Strony 2–3” albo „Karta 3 z 13”.
- **Pobierz obraz makiety** zapisuje obraz PNG w tym samym kadrze co na ekranie — np. do oferty albo wpisu w sieci. Rozmiar wybierasz w części **Eksport** (niżej). W ciemnym motywie tło studia jest ciemne.

Osoba z linkiem do podglądu (rozdział „23.1 Tworzenie linku”) też widzi makietę — w jednym wariancie, bez ustawień. Link idzie za zmianami sam: po zapisaniu ujęcia pokaże nowy wariant, a link utworzony wcześniej dostanie makietę przy najbliższym otwarciu projektu.

> **Uwaga:** Makieta rysuje się kartą graficzną. Urządzenie bez grafiki 3D (stary telefon, zablokowana karta graficzna, np. Chrome na starszym Macu) pokazuje **makietę uproszczoną**: ta sama książka, notes czy kalendarz, z tymi samymi stronami, obracaniem palcem i myszą i kartkowaniem, tylko bez cieni rzucanych, połysku i odbić (nad makietą jest o tym krótka uwaga). Obraz makiety (PNG) i zapisane ujęcia działają tak samo. Zdjęcie makiety zapiszesz tylko pobraniem — **Pobierz obraz makiety** (PNG), także w makiecie z linku.

#### Gotowe ujęcia

Nad makietą jest rząd kafelków — jedno stuknięcie ustawia kamerę, ułożenie i kartki: **Przód**, **¾ (klasyczne)**, **Z góry (płasko)**, **Grzbiet**, **Stojąca**, **Rozkładówka z góry**, **Wachlarz kartek**, **Stos egzemplarzy**, **Przód i tył** (dwa egzemplarze obok siebie, drugi odwrócony) oraz **Na ścianie** dla kalendarzy ściennych (ściana z tynku, światło z okna). Widać tylko ujęcia, które pasują do rodzaju (kalendarz biurkowy nie ma stosu ani widoku z góry). Pudełko w ujęciach przodu, ¾ i stosu jest złożone, a z góry – płaskie. Po wybraniu ujęcia możesz dalej obracać i przybliżać.

![Gotowe ujęcia: wachlarz kartek na drewnianym blacie](https://makietka.app/img/instrukcja/k-makieta-ujecia.png)

![Stos egzemplarzy na drewnie](https://makietka.app/img/instrukcja/k-makieta-stos.png)

#### Ujęcie i światło

Zwinięta część **Ujęcie i światło** pod makietą zbiera wszystkie ustawienia sceny (na telefonie tak samo):

| Grupa | Co ustawisz |
|---|---|
| **Kamera** | obrót, pochylenie, odległość i **obiektyw** — mały kąt to teleobiektyw (płasko, bez zniekształceń), duży — szeroki kąt z mocną perspektywą |
| **Książka** | kąt otwarcia (180° — płasko), uchylona okładka, wachlarz kartek i wybór rozkładówki z listy |
| **Światło** | kierunek (z lewej, z prawej, z góry, okno — nisko z boku), barwa (neutralna, ciepła, zimna), miękkość i siła cienia |
| **Podłoże i tło** | studyjny gradient, jednolity kolor, drewno, papier, beton, marmur, tkanina, tynk albo przezroczyste; kolor tła (przy fakturach zmienia ich odcień) |
| **Egzemplarze** | jeden, dwa albo trzy obok siebie, stos 3 albo 5, przód i tył |
| **Materiały** | wykończenie okładki (jak w projekcie, mat, błysk, soft-touch), papier biały albo kremowy, kolor spirali i stojaka; **złocenia i lakier z projektu w świetle** — elementy z wykończeniem druku (rozdział „22.2 Wykończenie druku: lakier, złocenie, tłoczenie, biel”) błyszczą jak folia i lakier, gdy obracasz makietę |

**Przywróć domyślne** wraca do ustawień startowych. Światło i tło zostają zapamiętane dla projektu na tym urządzeniu.

![Ujęcie i światło: kamera, książka, światło, tło, egzemplarze, materiały](https://makietka.app/img/instrukcja/k-makieta-swiatlo.png)

#### Eksport i animacja

W części **Eksport** wybierasz rozmiar obrazu: **Internet** (dłuższy bok 1600 px), **Druk** (4000 px), **Instagram** (kwadrat 1080 × 1080) albo **Własny**, oraz **Przezroczyste tło** — zostaje sam przedmiot z cieniem, gotowy do wklejenia na stronę albo do prezentacji.

**Nagraj animację** robi krótki film: **Obrót dookoła** albo **Kartkowanie** (od bieżącej strony), jako **wideo** (MP4, gdy przeglądarka to umie, inaczej WebM) albo **GIF**. Pasek postępu pokazuje klatki; **Anuluj** przerywa nagrywanie.

#### Zapisane ujęcia

W części **Zapisane ujęcia** wpisz nazwę i stuknij **Zapisz ujęcie** — rodzaj, kamera, światło, tło, egzemplarze i położenie kartek zapisują się w projekcie (także na innych urządzeniach i u osób, z którymi pracujesz; zapis ma krok cofania). Stuknięcie nazwy na liście przywraca ujęcie, kosz je usuwa.

![Makiety sekcji specjalnych: ulotka w trakcie rozkładania i złożone pudełko](https://makietka.app/img/instrukcja/k-makieta-specjalne.png)

![Makieta 3D: kalendarz ścienny](https://makietka.app/img/instrukcja/k-makieta-kalendarz.png)

> **Wskazówka:** makieta pokazuje kształt i grubość publikacji z papieru i liczby stron (rozdział „10.6 Okładka z grzbietem”) — to podgląd, nie próbny wydruk. Kolory sprawdzisz w **Separacje** (rozdział „22.6 Podgląd separacji”).

### 19.5 Podgląd na żywo

Otwarty podgląd odświeża się sam, gdy projekt zmieni się gdzie indziej — na innym urządzeniu, u współpracownika albo przez AI. Zostaje w tym samym miejscu i powiększeniu; przerysowują się tylko zmienione strony.

## 20. Sprawdź przed drukiem

Lista miejsc do sprawdzenia, zanim wyślesz plik do drukarni.

### 20.1 Lista uwag

**⋯** → **Sprawdź przed drukiem** przegląda cały projekt — także każdą powieloną stronę.

![Sprawdź przed drukiem w menu ⋯](https://makietka.app/img/instrukcja/k-menu-kontrola.png)

Lista ma wszystko, co ostrzeżenia przy stronie (z całego projektu naraz), i więcej. Każda strona wydruku jest sprawdzana po przeliczeniu – z jej danymi: tekst z polami, obraz z kolumny (rozdzielczość pliku tej strony), położenie, rozmiar i widoczność z danych, wzorce na lewej i prawej stronie. Elementy wyciszone przyciskiem **Wycisz** pomija. **Poważne uwagi** – tekst nie mieści się w ramce, tabela wychodzi poza stronę, brak pliku obrazu albo czcionki, pole bez wartości, brak danych, zdjęcie poniżej 150 dpi – są na czerwono i na początku listy (pozostałe, pomarańczowe, bywają zamierzone). Przy poważnych eksport PDF pyta: **Eksportuj mimo to** albo **Wróć i popraw**. Przycisk **Kopiuj raport** (pod listą; wyszarzony, dopóki trwa sprawdzanie tekstów na wszystkich stronach) kopiuje wszystkie uwagi jako tekst – z nazwą projektu, datą i numerami – do wklejenia w wiadomości do drukarni, notatce albo rozmowie z AI.

| Uwaga | Co znaczy |
|---|---|
| **Tekst nie mieści się w ramce** | Na podanych stronach tekst wystaje z ramki o stałej wysokości — np. przy dłuższej wartości z tabeli. |
| **Pole bez wartości** | Pole z literówką albo z usuniętej kolumny. |
| **Brak pliku obrazu** | W tabeli jest nazwa obrazu, którego nie wgrano. |
| **Powtórzenia** | Ta sama wartość w kolumnie z **≠**, z numerami stron. |
| **Wartości spoza listy** | Wartości spoza listy kolumny z **☰**, z numerami wierszy. |
| **Niska rozdzielczość zdjęcia** | Zdjęcie ma w druku mniej niż 200 dpi (najlepiej 300) – może wyjść nieostre. Zmniejsz je na stronie albo wgraj większy plik. Rysunków SVG nie dotyczy – są wektorowe, ostre w każdym rozmiarze. |
| **Za mały tekst** | Tekst mniejszy niż 6 pt – w druku trudny do czytania, cienkie kreski liter mogą zniknąć. |
| **Za cienka linia** | Obrys cieńszy niż 0,1 mm może się nie wydrukować. |
| **Brak czcionki** | Tekst używa czcionki, której nie ma w projekcie ani w Makietce – w PDF zastąpi ją inna; wgraj ją w Czcionkach projektu. |
| **Tekst przy krawędzi cięcia** | Tekst bliżej niż 3 mm od krawędzi strony – przy przycinaniu może zostać ucięty. |
| **Bez spadu** | Element (tło, pasek, zdjęcie) dochodzi do krawędzi strony, ale nie do spadu – po przycięciu może zostać biały pasek; przeciągnij go za krawędź. |
| **Poza stroną** | Element leży całkiem poza stroną – nie będzie go w druku. |
| **Poza spadem** | Element wychodzi poza spad – ta część zostanie ucięta. |
| **Wchodzi w margines** | Element sięga w margines strony (na lewej albo prawej stronie rozkładówki) – może zostać przycięty albo zbyt blisko grzbietu. Element puszczony na spad (tło, zdjęcie na całą stronę) przechodzi przez margines świadomie – bez uwagi. |
| **Skład niezgodny z polskimi zasadami** | Spójnik na końcu wiersza, podwójne spacje, cudzysłów prosty, spacja przed przecinkiem itp. — w każdej ramce tekstu (także rosnącej z tekstem) i na każdej powielonej stronie, z danymi wstawionymi z tabeli. Te same uwagi co w panelu **Ostrzeżenia** edytora; **Wycisz** przy elemencie je pomija. |
| **Brak danych** | Tabeli dodatkowej zabrakło wierszy przed końcem serii. |
| **Strony serii w rozkładówkach** | Gdzie stoją puste strony albo od której strony blok wychodzi po przeciwnej stronie. |
| **Tabela wychodzi poza stronę** | Wiersze urosły razem z treścią i tabela wyszła poza kartkę. |
| **Niepełna składka** | Sekcji brakuje stron do pełnej składki (rozdział „10.7 Składki”); przy oprawie zeszytowej — liczba stron niepodzielna przez 4. |
| **Pokrycie farbą** | Kolor elementu po przeliczeniu profilem drukarni daje ponad 300% farby — po otwarciu podglądu separacji z profilem albo eksporcie PDF/X-4 (rozdział „22.6 Podgląd separacji”). |
| **Element w marginesie albo poza spadem** | Jak na liście ostrzeżeń w edytorze (rozdział „12.2 Ostrzeżenia”). Ramka rosnąca z tekstem jest sprawdzana po złożeniu tekstu z danymi tej strony — gdy tekst urośnie w margines albo poza stronę, uwaga też się pojawi. |

**Pokaż** przy uwadze otwiera podgląd na pierwszej stronie, której uwaga dotyczy, z wyróżnioną kartką. **Otwórz wzór** otwiera w edytorze stronę-wzór. Uwagi nie blokują eksportu — ta sama lista jest na dole okna eksportu PDF.

![Lista uwag](https://makietka.app/img/instrukcja/kontrola.png)

## 21. Eksport do PDF i PNG

Plik dla drukarni, do oglądania na ekranie albo do wydruku w domu. Plik może też zlecić asystent AI (rozdział „25.5 Plik PDF przez AI”).

### 21.1 Okno eksportu

Wybierz **⋯** → **Eksportuj do PDF…**.

![Eksportuj do PDF w menu ⋯](https://makietka.app/img/instrukcja/k-menu-pdf.png)

| Ustawienie | Znaczenie |
|---|---|
| **Rodzaj pliku** | **Wektorowy – ostry tekst i kształty**: tekst z osadzonymi czcionkami, ostry w każdym powiększeniu, da się go zaznaczyć. **Obrazy stron – strona jako zdjęcie**: każda strona to jeden obraz; wygląda wszędzie tak samo, ale plik jest większy. |
| **Zakres** | **Cały projekt**, **Wybrane sekcje** (zaznacz jedną albo kilka; przy każdej liczba stron) albo **Wybrane strony** – numery jak w Wordzie: `1-5, 8, 11-` (przecinek albo średnik między kawałkami, `11-` – od 11 do końca, `-3` – od początku do 3). Numery liczą się w całym wydruku, z powieleniami serii. Podsumowanie pod spodem od razu mówi, ile stron wyjdzie, i podpowiada, gdy czegoś nie da się odczytać. |
| **Przeznaczenie** | **Do drukarni – ze spadem i znakami cięcia** albo **Do oglądania – równo do formatu**. Znaki cięcia dostają sekcje, które mają je włączone (rozdział „10.4 Ustawienia sekcji”). |
| **Układ arkuszy** | **Zwykłe strony** albo strony ułożone na arkuszach do samodzielnego druku (rozdział „21.6 Broszura i kilka stron na arkuszu”). |
| **Jakość** | Rozdzielczość zdjęć: 300 dpi — standard do druku, 150 dpi — mały plik na próbę, 600 dpi — bardzo ostro. |

Na dole okna jest lista **Do sprawdzenia przed drukiem** (rozdział „20 Sprawdź przed drukiem”). **Eksportuj** zapisuje plik; długi eksport przerwiesz przyciskiem **Anuluj** na karcie postępu.

Duży plik (od 150 stron, jeden plik) robi serwer Makietki, a nie Twoje urządzenie — karta postępu pokazuje **Eksport do PDF – plik robi serwer Makietki**, a gotowy plik pobiera się sam. Wygląda tak samo, bo serwer używa tego samego kodu. Wyjątek: PDF/X z własnym profilem ICC (plik profilu jest tylko na Twoim urządzeniu) robi zawsze urządzenie. Bez internetu albo przy kłopocie z serwerem plik robi urządzenie, jak dawniej.

![Okno eksportu](https://makietka.app/img/instrukcja/pdf.png)

### 21.2 Zaawansowane

Część **Zaawansowane**:

| Ustawienie | Znaczenie |
|---|---|
| **Zamień tekst na krzywe (bez czcionek w pliku)** | Litery stają się kształtami. Tego wymagają niektóre drukarnie; tekstu nie da się potem zaznaczyć. |
| **Kolory tekstu i kształtów w CMYK (czarny jako sama czerń)** | Kolory zapisane czterema farbami drukarskimi; czarny tekst idzie samą czarną farbą, więc jest ostry. |
| **Standard dla drukarni** | **Bez standardu – zwykły PDF**, **PDF/X-4 – papier powlekany (FOGRA39)**, **PDF/X-4 – papier niepowlekany (FOGRA47)** albo **PDF/X-4 – profil od drukarni (plik .icc)** — **Wybierz plik profilu…**. |
| **Zdjęcia też w CMYK (większy plik)** | Przy PDF/X-4: zdjęcia przeliczone na farby drukarskie przez ten sam profil. |
| **Podział na pliki** | **Jeden plik**, **Osobny plik dla każdej sekcji** albo **Części po tyle stron** (**Stron w części**). Kilka plików dostajesz w archiwum ZIP. |
| **Dołącz pliki czcionek użytych w projekcie** | Do pobrania trafia ZIP z plikiem PDF i folderem `czcionki`. |
| **PDF do czytania na ekranie: zakładki i klikalne linki** | Zakładki i linki dla czytających na ekranie (rozdział „21.7 PDF do czytania na ekranie”). Domyślnie włączone; przy PDF/X-4 i układzie arkuszy niedostępne. |
| **Uszlachetnienia** | Gdy projekt je ma: **Osobne płyty w tym samym pliku PDF**, **Osobny plik PDF na każde uszlachetnienie** albo **Pomiń uszlachetnienia** (rozdział „22.4 Uszlachetnienia w pliku PDF”). |

### 21.3 Jak wybrać ustawienia dla drukarni

Zapytaj drukarnię, czego wymaga:

- mówi „PDF/X-4” — wybierz ten standard i papier, na którym będzie drukować,
- mówi „wszystko w CMYK” — zaznacz też oba pola CMYK,
- mówi „bez czcionek” albo „krzywe” — zaznacz **Zamień tekst na krzywe**,
- nic nie wymaga — **Wektorowy**, **Do drukarni**, 300 dpi.

> **Wskazówka:** Plik z projektu w kolorach ekranu wygląda w druku nieco inaczej. Najpewniej zamówić wydruk próbny.

### 21.4 Czego nie da się zapisać wektorowo

Element z cieniem, element przycięty maską i rysunek SVG z filtrem trafiają do pliku jako obraz tego jednego elementu — reszta strony zostaje wektorowa. Tekst w czcionce, której nie da się osadzić, trafia do pliku jako krzywe. Po eksporcie aplikacja mówi, jeśli coś takiego się zdarzyło.

### 21.5 Strona jako PNG

**⋯** → **Inne formaty i import…** → **Pobierz bieżącą stronę jako PNG** zapisuje obraz otwartej strony w 300 dpi, ze spadem — np. do pokazania komuś w wiadomości.

### 21.6 Broszura i kilka stron na arkuszu

**Układ arkuszy** w oknie eksportu kładzie strony na arkuszach — do druku na zwykłej drukarce albo w małej drukarni:

| Układ | Co robi |
|---|---|
| **Broszura do składania (zeszyt)** | Strony parami, tak żeby po wydrukowaniu dwustronnym i złożeniu arkuszy na pół wyszedł zeszyt. Liczba stron dopełnia się pustymi do wielokrotności 4. |
| **Broszura ze składek** | To samo, ale osobno dla każdej składki po **Składka (stron)** — 4, 8, 16 albo 32 (domyślnie jak w ustawieniach sekcji, rozdział „10.7 Składki”). Składki zszywa się albo klei razem. |
| **2 strony na arkuszu**, **4 strony na arkuszu** | Kolejne strony obok siebie — np. ulotki A6 po cztery na A4. |

**Arkusz**: **Dopasowany do stron** (dwie strony A5 → arkusz 296 × 210 mm) albo **A4** / **A3** — strony stoją pośrodku i zmniejszają się, jeśli się nie mieszczą. **Pełzanie (mm)**: w grubszej broszurze środkowe kartki po złożeniu wystają; strony na nich przesuwają się o część tej wartości w stronę grzbietu (np. 0,5–1 mm przy 40 stronach).

![Broszura: plan arkuszy w oknie eksportu](https://makietka.app/img/instrukcja/k-pdf-arkusze.png)

Przy **Do drukarni** arkusze mają znaki cięcia, a broszura — przerywane znaki złamu. Strony na arkuszach stoją równo do formatu, bez spadu.

> **Wskazówka:** Broszurę na domowej drukarce łatwiej wydrukować przez **Drukuj w domu…** (rozdział „21.8 Drukuj w domu”).

### 21.7 PDF do czytania na ekranie

Zwykły plik PDF ma od razu nawigację dla czytających na ekranie:

- **zakładki** w bocznym panelu czytnika — sekcje projektu, a pod nimi nagłówki (style nagłówków książki, rozdział „13 Książka: spis treści, pagina, przypisy, odsyłacze, skorowidz”),
- **klikalny spis treści** — wiersz spisu prowadzi do strony,
- **odsyłacze** „s. 12” prowadzą do tej strony,
- **link elementu** — w panelu elementu, w części **Inne**, pole **Link w PDF (adres strony, e-mail)**: kliknięcie elementu w PDF otwiera adres; kod QR z adresem strony jest klikalny sam.

Linki są w pliku wektorowym; zakładki — w obu rodzajach pliku. W PDF/X-4 dla drukarni nawigacji nie ma.

### 21.8 Drukuj w domu

Wydruk na zwykłej drukarce: **⋯** → **Drukuj w domu…** albo `Ctrl`+`P` w edytorze i podglądzie. Okno samo układa strony na kartkach — nie drukuj projektu z menu przeglądarki.

![Okno Drukuj w domu](https://makietka.app/img/instrukcja/k-druk.png)

| Ustawienie | Co znaczy |
|---|---|
| **Co wydrukować** | **Zwykły wydruk** (strona na kartce), **Broszura do złożenia** (kartki składane na pół i zszywane w środku – kolejność stron układa się sama), **2** albo **4 strony na kartce**. |
| **Papier** | A4, A3 albo Letter – kartka obraca się sama. |
| **Rozmiar stron** | **Rzeczywisty** (strony zmniejszone tylko, gdy się nie mieszczą) albo **Dopasuj do kartki**. |
| **Strony** | Wszystkie, **wybrane sekcje** (jedna albo kilka), **wybrane strony** (jak w Wordzie: `1-5, 8, 11-`) albo tylko bieżąca. |
| **W odcieniach szarości** | Wydruk czarno-biały. |
| **Znaki cięcia i złamu** | Przy broszurze, którą przytniesz po zszyciu. |

Pod ustawieniami widać, jak strony ułożą się na kartkach. **Drukuj** otwiera okno drukowania z gotowym plikiem (na telefonie plik otwiera się w nowej karcie — wybierz tam **Udostępnij → Drukuj**), a **Pobierz PDF do druku** zapisuje ten sam plik.

Okno drukowania przeglądarki potrafi po swojemu zmienić skalę, dodać marginesy albo nagłówek z datą i adresem. Makietka drukuje gotowy plik PDF, a nie samą stronę, więc nagłówków i stopek w nim nie ma; skala 100% i druk dwustronny są zapisane w pliku. Nie każda przeglądarka słucha tych ustawień, dlatego okno pokazuje, co sprawdzić w oknie drukarki:

| W oknie drukarki | Ustaw |
|---|---|
| **Skala** | **100% / Rzeczywisty rozmiar** — nie „Dopasuj” ani „Zmniejsz do strony”. |
| **Marginesy** | Domyślne. Plik ma już marginesy, a strony są ułożone na kartce. |
| **Nagłówki i stopki** | Wyłączone. Jeśli w podglądzie widać datę i adres, odznacz tę opcję. |

Drukarka nie zadrukuje kilku milimetrów przy brzegu kartki. Strona o rozmiarze kartki jest więc lekko zmniejszona, tak żeby zostało 5 mm marginesu; okno pisze, o ile.

> **Wskazówka:** Najpewniejszy wydruk: **Pobierz PDF do druku** i drukuj z programu do plików PDF. Za pierwszym razem wydrukuj **stronę próbną**: linijka 100 mm ma mieć dokładnie 100 mm, a ramki 3, 5 i 10 mm pokazują, ile przy brzegu zostawia Twoja drukarka.

1. Najpierw wydrukuj jedną kartkę na próbę.
2. Sprawdź w oknie drukarki skalę **Rzeczywisty rozmiar / 100%**.
3. Broszurę drukuj dwustronnie, **obracanie po krótszej krawędzi**; bez druku dwustronnego — najpierw strony nieparzyste, potem włóż stos z powrotem i wydrukuj parzyste.
4. Złóż kartki na pół (pierwsza na wierzchu) i zszyj w zgięciu.

## 22. Kolory projektu, farby i wykończenia

### 22.1 Kolory dodatkowe

Druk to nie tylko cztery farby CMYK. Makietka zna kolory dodatkowe (np. Pantone), wykończenia — lakier, złocenie, tłoczenie, biel — i druk tylko czarną farbą albo czarną z jednym kolorem. Wszystko trafia do pliku PDF tak, jak oczekuje drukarnia: każda farba na osobnej płycie.

Kolor dodatkowy to osobna, gotowa farba — dokładnie w tym odcieniu, którego potrzebujesz (np. kolor logo). Najprościej dodać go przy elemencie:

1. Zaznacz element i otwórz jego kolor (np. **Kolor wypełnienia**).
2. Na dole wyboru koloru: **Zrób z tego koloru kolor dodatkowy…**.
3. Wpisz nazwę farby dokładnie jak w drukarni albo we wzorniku, np. „PANTONE 186 C”, i **Dodaj**.

To samo zrobisz we Właściwościach → **Wykończenie druku** → **Farba specjalna** → **Nowa z obecnego koloru…**. Dodany kolor wybierasz potem w każdym polu koloru — wypełnienie, obrys, tekst, fragment tekstu — w części **Kolory dodatkowe**, razem z **Odcieniem** (np. 40%).

![Kolor dodatkowy w wyborze koloru](https://makietka.app/img/instrukcja/k-kolor-dodatkowy.png)

Listę kolorów dodatkowych masz w **⋯** → **Kolory projektu…**: tam zmienisz nazwę, wpiszesz **C**, **M**, **Y**, **K** (to tylko podgląd na ekranie — drukarnia użyje swojej farby) albo usuniesz kolor. Zmiana CMYK koloru dodatkowego zmienia wszystkie elementy w tym kolorze. Usunięcie koloru zostawia elementy w zwykłym kolorze CMYK.

### 22.2 Wykończenie druku: lakier, złocenie, tłoczenie, biel

Wykończenie ustawiasz przy elemencie — nic nie trzeba wcześniej dodawać. Zaznacz element → Właściwości → **Wykończenie druku** i stuknij efekt:

| Efekt | Co to jest | Płyta w PDF |
|---|---|---|
| **Lakier** | Błyszczący lakier tylko w tym miejscu, np. tytuł na matowej okładce. | Spot_UV |
| **Złocenie** | Metaliczna folia; **Kolor folii**: złoto, srebro albo miedź. | Foil_Gold, Foil_Silver, Foil_Copper |
| **Tłoczenie** | Wypukły wzór wyciśnięty w papierze. | Emboss |
| **Wytłoczenie** | Wklęsły wzór wciśnięty w papier. | Debossing |
| **Biel** | Biała farba pod spodem — na kolorowym, kraftowym albo przezroczystym podłożu. | White |

![Wykończenie druku w panelu elementu](https://makietka.app/img/instrukcja/k-uszlachetnienie.png)

Nad kafelkami wybierasz, **jak** dodać efekt:

- **Kolor + efekt** — element drukuje się w swoich kolorach, a efekt idzie na jego kopię dokładnie nad nim. Tak zrobisz lakier na zdjęciu albo kolorowy napis ze złoceniem. Dla zdjęć to ustawienie domyślne.
- **Sam efekt** — element nie drukuje się żadną farbą, jest tylko efektem, np. napis samym złotem. Dla kształtów i tekstu to ustawienie domyślne.

W tej samej części jest **Farba specjalna** — wypełnienie elementu kolorem dodatkowym (rozdział „22.1 Kolory dodatkowe”).

> **Wskazówka:** Wykończenie na bardzo drobnym tekście (poniżej 6 pt) i cienkich liniach (poniżej 0,3 mm) może się nie odwzorować. **Sprawdź przed drukiem** o tym przypomni (rozdział „20 Sprawdź przed drukiem”).

**Wycinanki i składanki — linie wykrojnika.** W tych samych kafelkach są też linie techniczne. Element (kształt, linia, zamknięty kształt piórem, cała grupa) przestaje być rysunkiem i staje się linią dla introligatorni albo plotera:

| Kafelek | Co to jest | W edytorze | Płyta w PDF |
|---|---|---|---|
| **Cięcie** | Kontur do wycięcia nożem albo ploterem. Grupa — każdy jej kształt. | czerwona linia | CutContour |
| **Big** | Linia zgięcia — wgniatana, żeby karton zgiął się równo. | niebieska kreskowana | Crease |
| **Perforacja** | Linia do oderwania (kupon, bilet). | pomarańczowa kropkowana | Perforation |
| **Klej** | Pole, na które idzie klej (zakładka pudełka, koperty). | zielone pole | Glue |

Linie zawsze widać na stronie, ale nie drukują się farbą — w PDF wektorowym trafiają na osobne płyty (CutContour rozpoznaje większość ploterów print & cut). Menu **⋯** → **Inne formaty i import…** → **Plik dla plotera (SVG, bieżąca strona)** pobiera same linie bieżącej strony w milimetrach — dla Cricut, Silhouette albo plotera w drukarni (kolor linii mówi, co robić). **Sprawdź przed drukiem** pilnuje, czy da się wyciąć i złożyć: cięcie z otwartej linii, big albo klej bez linii cięcia, big albo klej poza wycinanym kawałkiem. Gotowe wykroje koperty, teczki i pudełka z makietą 3D daje sekcja typu **Wykrojnik** (rozdział „10.4 Ustawienia sekcji”).

### 22.3 Widok uszlachetnień

W edytorze i podglądzie uszlachetnienie widać jako efekt: połysk lakieru, metaliczną folię, cień tłoczenia, biel na szachownicy. Menu widoku → **Pokaż uszlachetnienia** wyłącza efekt (rozdział „3.6 Prawy dolny róg i menu widoku”).

### 22.4 Uszlachetnienia w pliku PDF

W pliku wektorowym każde uszlachetnienie to osobna płyta z **nadrukiem** — nie wybija farby pod spodem. W oknie eksportu, w części **Zaawansowane**, wybierz **Uszlachetnienia**:

- **Osobne płyty w tym samym pliku PDF** — najczęstsze,
- **Osobny plik PDF na każde uszlachetnienie** — główny plik bez uszlachetnień i osobny plik każdej płyty, w jednym ZIP,
- **Pomiń uszlachetnienia**.

Plik z obrazów stron nie ma osobnych płyt — wybierz plik wektorowy.

### 22.5 Kolory projektu i druk kolorów — dla całości albo dla sekcji

**⋯** → **Kolory projektu…** zbiera w jednym oknie wszystko o kolorach. Na górze, w polu **Dotyczy**, wybierasz **Cały projekt** albo jedną sekcję — np. okładka w pełnym kolorze, a środek czarno-biały.

![Okno „Kolory projektu” dla sekcji „Środek”](https://makietka.app/img/instrukcja/k-kolory-druku.png)

**Kolory w projekcie** (albo **w sekcji**) to kolory, których używasz, z liczbą użyć. Stuknij kolor i wybierz nowy — zmieni się wszędzie w tym zakresie: dla całego projektu na stronach, we wzorcach i w stylach, dla sekcji tylko na jej stronach. Zmianę cofniesz zwykłym **Cofnij**.

**Druk kolorów** mówi, jakimi farbami pójdzie druk:

| Tryb | Kiedy |
|---|---|
| **Pełny kolor** | Zwykły druk CMYK (domyślnie). |
| **Skala szarości** | Druk jedną czarną farbą — kolory i zdjęcia idą odcieniami czerni. |
| **Cz/b + 1 kolor** | Czerń i jeden kolor dodatkowy, np. kalendarz z czerwonymi niedzielami. **Kolor dodatkowy trybu** wybierasz pod spodem. |
| **Jak w projekcie** | Tylko dla sekcji: sekcja drukuje się tak jak cały projekt (domyślnie). |

W PDF każda strona idzie w trybie swojej sekcji. W wyborze koloru na stronie takiej sekcji zostają odcienie czerni i kolor trybu, a kolory sekcji widać osobno — **W tej sekcji**. Kolory spoza trybu okno pokaże — **Zamień na najbliższe dozwolone** zamieni je na czerń albo kolor trybu. To samo zrobi przycisk w **Sprawdź przed drukiem**.

Na dole okna, w części **Wykończenia druku**, widać, jakie efekty są w projekcie i na ilu elementach.

> **Wskazówka:** Rozszerzony CMYK (CMYK z dodatkowymi farbami, np. pomarańczową, zieloną i fioletową) robi drukarnia sama z Twojego pliku — nie trzeba osobnej palety.

### 22.6 Podgląd separacji

W podglądzie projektu **Separacje** pokazuje stronę rozbitą na płyty, którymi wydrukuje ją drukarnia: **Cyjan**, **Magenta**, **Żółty**, **Czarny**, kolory dodatkowe i uszlachetnienia.

![Podgląd separacji: kolor dodatkowy i lakier UV z nadrukiem](https://makietka.app/img/instrukcja/separacje.png)

1. Strzałkami nad obrazem przechodzisz między stronami.
2. Odznacz płytę, żeby zobaczyć stronę bez niej; zostaw jedną i zaznacz **Jedna płyta w szarości** — zobaczysz samą farbę tej płyty (czarne = 100%).
3. **Pokaż nadruk uszlachetnień** — uszlachetnienia jako kreskowana nakładka nad farbą (drukują się z nadrukiem, nie wybijają farby pod spodem).
4. **Zaznacz pokrycie farbą ponad** **Limit pokrycia (%)** — miejsca, gdzie suma farb przekracza limit (zwykle 300% dla papieru powlekanego), robią się czerwone. Pod spodem jest największe pokrycie na stronie.

**Przeliczanie na CMYK**: **Proste** — tak jak plik wektorowy w CMYK bez profilu (czerń i szarości samą czernią; nie przekracza 300%); **Papier powlekany (FOGRA39)** albo **Papier niepowlekany (FOGRA47)** — tak, jak przeliczy profil drukarni. Po przeliczeniu profilem **Sprawdź przed drukiem** wskaże też kolory elementów z pokryciem farbą powyżej 300% (rozdział „20 Sprawdź przed drukiem”).

## 23. Udostępnianie linkiem

Link do podglądu dla osób bez konta — klienta, rodziny, drukarni.

### 23.1 Tworzenie linku

Osoba z linkiem widzi strony tak jak w podglądzie; nie może niczego zmienić i nie widzi innych Twoich projektów. Może też otworzyć **Makieta 3D** (rozdział „19.4 Makieta 3D”): obracać ją, kartkować i pobrać obraz — w jednym wariancie, takim jak Twój (pierwsze zapisane ujęcie, a bez ujęć — rodzaj, ułożenie i światło z Twojej makiety), bez ustawień i bez zmiany rodzaju. Makieta aktualizuje się w linku sama, także w linkach utworzonych przed jej dodaniem.

1. W podglądzie kliknij **Udostępnij** — albo na liście projektów **⋯** na karcie → **Udostępnij linkiem…** (projekt się nie otwiera, strony przygotują się w tle).
2. **Utwórz link** — link jest gotowy od razu; obrazy stron przygotowują się w tle (okno możesz zamknąć). Kto otworzy link w tym czasie, zobaczy „Podgląd jest w przygotowaniu”, a strony pojawią się u niego same. Gdy link aktualizuje się kilka razy szybko po sobie (np. przy składaniu komiksu), wygrywa najnowsza wersja; strona, której obraz zaginął, dorysuje się przy najbliższej aktualizacji linku.
3. Skopiuj link i wyślij go.

**Kilka linków.** Projekt może mieć kilka niezależnych linków — jak klucze AI: każdy z własną nazwą (widzisz ją tylko Ty), hasłem i datą ważności, znakiem wodnym i makietą 3D, np. „Klient” bez znaku wodnego i „Drukarnia” z hasłem i znakiem „DO DRUKU”. Na górze okna jest lista linków — kliknięcie wybiera link, a pola niżej pokazują i zmieniają jego ustawienia; ikona obok kopiuje jego adres. **+ Nowy link** czyści pola: wpisz nazwę, ustaw hasło, znak wodny i makietę, kliknij **Utwórz link**. Każdy link ma własny krótki adres i aktualizuje się sam po zmianach w projekcie.

Link jest krótki: **makietka.app/** i sześć znaków, np. `makietka.app/k7m2xq`. Linki utworzone wcześniej dostają krótki adres same, przy najbliższym otwarciu projektu; stary, długi adres dalej działa.

![Udostępnij w podglądzie](https://makietka.app/img/instrukcja/k-udostepnij.png)
![Okno Udostępnij podgląd](https://makietka.app/img/instrukcja/udostepnianie.png)

Projekt z linkiem ma na liście projektów plakietkę **Udostępniony** — kliknięcie otwiera to samo okno.

### 23.2 Aktualizacja

Link aktualizuje się sam: kilka sekund po Twoich zmianach aplikacja wysyła obrazy stron, które się zmieniły. Adres zostaje ten sam. **Aktualizuj teraz** robi to od razu. Osoba, która ma link otwarty, nie musi odświeżać strony — nowe strony pojawią się same.

**Które strony się zmieniły.** Aplikacja patrzy na to, co na stronie naprawdę widać — po wstawieniu danych z tabeli, numeru strony i liczby stron. Strona, która wygląda tak samo jak wcześniej, nie jest rysowana ani wysyłana drugi raz, nawet gdy przesunęła się na inne miejsce. Przykład: w kalendarzu z serii dopisujesz jeden dzień w środku tabeli — rysuje się tylko ta jedna nowa strona, a dalsze dni tylko się przesuwają. Jeśli na stronach serii jest wydrukowany numer strony, przesunięte strony mają inny numer, więc rysują się od nowa. Strony, które wyglądają identycznie (np. puste), mają w linku jeden wspólny obraz.

Obrazy stron przygotowuje aplikacja, więc link nadąża za zmianami, gdy projekt jest otwarty — w edytorze albo w podglądzie, na dowolnym urządzeniu. W trakcie na ekranie widać pasek **Aktualizuję podgląd z linku – nie zamykaj Makietki** z licznikiem stron. Okno Udostępnij możesz zamknąć — strony tworzą się dalej, a pasek zostaje na ekranie. Gdy zamkniesz kartę z Makietką w trakcie (przeglądarka zapyta, czy na pewno), po około minucie link dokończy serwer Makietki — od strony, na której karta skończyła. Gdy w tym czasie znów otworzysz projekt, karta odbierze pracę serwerowi.

**Które urządzenie rysuje.** Jeśli projekt masz otwarty na kilku urządzeniach albo w kilku kartach, link rysuje tylko jedno — najmocniejsze: komputer przed tabletem, tablet przed telefonem. Telefon rysuje tylko na Wi-Fi, a dużo stron naraz (od 40) — tylko podczas ładowania. Gdy urządzenie, na którym zmieniasz projekt, się nie nadaje (np. telefon na danych komórkowych), link narysuje inne otwarte urządzenie tego konta (wystarczy lista projektów na komputerze), a gdy takiego nie ma — serwer Makietki. Pasek pokazuje wtedy **Podgląd z linku rysuje się na serwerze – możesz zamknąć Makietkę**: link dokończy się sam, także po zamknięciu aplikacji. Serwer rysuje te same obrazy co aplikacja.

**Rysowanie nie przeszkadza w pracy.** Strony rysują się w tle, po jednej; gdy piszesz albo przesuwasz elementy, rysowanie czeka. Gdy w trakcie znów coś zmienisz, aplikacja kończy bieżącą stronę i po kilku sekundach spokoju zaczyna od nowa — strony już narysowane zostają, rysują się tylko te, które wyglądają inaczej. Najpierw rysuje się strona, którą masz przed sobą, potem zmienione, brakujące i reszta.

### 23.3 Ochrona linku

Część **Ochrona linku**:

| Ustawienie | Znaczenie |
|---|---|
| **Hasło – bez niego podglądu nie zobaczy nikt** | Osoba z linkiem najpierw wpisuje **Hasło do linku**. Po 10 błędnych próbach link na kwadrans przestaje przyjmować hasła. |
| **Ważny do wybranego dnia** | Po **Ostatnim dniu ważności** link przestaje działać. |

Ochronę możesz ustawić przy tworzeniu linku albo w każdej chwili później: zmienić hasło, przesunąć datę ważności, dodać ochronę do zwykłego linku albo ją zdjąć. Adres linku się nie zmienia. To samo okno otworzysz też z listy projektów, klikając plakietkę linku na karcie projektu.

**Zapisz ochronę** zapisuje ustawienia. Puste pole hasła przy zaznaczonym haśle zostawia dotychczasowe; odznaczenie obu pól zdejmuje ochronę. Sama zmiana daty działa od razu. Nowe hasło, włączenie albo zdjęcie ochrony przygotowuje strony linku od nowa — chwilę to potrwa, także z listy projektów (projekt się nie otwiera).

### 23.4 Znak wodny

Część **Znak wodny** w oknie Udostępnij: zaznacz **Napis ukośnie na każdej stronie linku**, wpisz **Tekst znaku wodnego** (puste pole — „PODGLĄD”), ustaw suwakiem **Krycie** (5–50 %, domyślnie 12 % — blady napis; mały podgląd pod suwakiem pokazuje go na kawałku strony od razu) i kliknij **Zapisz znak wodny**. Napis jest wtopiony w obrazy stron linku, także w makiecie 3D oglądającego, więc nie da się go wyłączyć po stronie oglądającego. Ustawienie zapisuje się od razu, a strony linku przygotowują się potem w tle (pasek na ekranie, patrz 23.2) — okno możesz zamknąć; odznaczenie i zapis usuwa znak. To samo dotyczy zmiany ochrony linku. Znak wodny działa też z listy projektów i nie zmienia wydruku ani pliku PDF.

![Znak wodny: tekst, suwak Krycie i podgląd](https://makietka.app/img/instrukcja/k-znak-wodny.png)

### 23.5 Makieta 3D w linku

Część **Makieta 3D w linku** w oknie Udostępnij decyduje, co oglądający zobaczy po stuknięciu **Makieta 3D** w podglądzie z linku:

| Ustawienie | Co robi |
|---|---|
| **Oglądający może obejrzeć makietę 3D** | Odznaczone — w linku są tylko strony, bez makiety. |
| **Rodzaj** | **Jak w makiecie projektu** (rodzaj dobrany do projektu) albo wybrany rodzaj, np. notes zamiast książki. Rodzaje spoza pasujących są niżej, w grupie **Nie pasuje do projektu**. |
| **Ujęcie** | Pierwsze zapisane ujęcie albo wybrane z listy zapisanych (rozdział „19.4 Makieta 3D”): rodzaj, kamera, światło, tło i położenie kartek z tego ujęcia. |

**Zapisz makietę w linku** zapisuje wybór w projekcie; istniejący link aktualizuje się w tle. Działa też z listy projektów.

### 23.6 Unieważnienie linku

**Unieważnij link** usuwa strony wybranego linku — jego adres od razu przestaje działać; pozostałe linki projektu działają dalej. Ponowne udostępnienie daje nowy adres.

> **Uwaga:** Link jest długi i losowy, więc nie da się go zgadnąć, ale każdy, kto go dostanie, może go przekazać dalej. Do poufnych projektów ustaw hasło.

## 24. Współpraca

Wspólna praca nad projektem: zaproszenia, role i komentarze.

### 24.1 Zapraszanie

Każda osoba pracuje na swoim koncie, a zmiany widać u wszystkich na żywo. Wybierz **⋯** → **Współpraca…** w edytorze albo na karcie projektu.

![Współpraca w menu ⋯](https://makietka.app/img/instrukcja/k-menu-wspolpraca.png)

W części **Zaproś osobę**:

1. W polu **E-mail albo nazwa użytkownika** wpisz adres albo nazwę — po dwóch literach pojawią się pasujące nazwy użytkowników.
2. Wybierz **Rolę** (rozdział „24.2 Role”).
3. Kliknij **Zaproś**.

Aplikacja wysyła e-mail z linkiem do zaproszenia. Link możesz też skopiować i wysłać sam. Przy zaproszeniu po nazwie nie widzisz adresu e-mail tej osoby. Jeśli ta osoba wyłączyła e-maile o zaproszeniach (rozdział „27.6 Powiadomienia”), aplikacja to powie — zaproszenie zobaczy w aplikacji.

![Okno Współpraca](https://makietka.app/img/instrukcja/wspolpraca.png)

### 24.2 Role

| Rola | Co może |
|---|---|
| **może edytować** | Zmienia strony, dane, wzorce i style; eksportuje PDF. |
| **może oglądać** | Otwiera projekt tylko w podglądzie. |
| **Właściciel** | Wszystko powyższe, a do tego zaprasza, zmienia role, odbiera dostęp, udostępnia link do podglądu i usuwa projekt. |

### 24.3 Przyjmowanie zaproszenia

Kliknij link z wiadomości. Jeśli masz konto, zaproszenie zobaczysz też w aplikacji: na liście projektów pojawi się przycisk **Zaproszenia** z liczbą. Przyjęty projekt jest na Twojej liście z plakietką właściciela.

Zaproszenie przyjmuje osoba, która ma link — także z innego adresu niż ten, na który poszło. W oknie Współpraca zawsze widać, kto naprawdę jest w projekcie.

Z włączonymi powiadomieniami (rozdział „27.6 Powiadomienia”) dowiesz się o zaproszeniu od razu.

### 24.4 Praca na żywo

- Zmiany łączą się element po elemencie: gdy Ty poprawiasz tytuł, a ktoś przesuwa zdjęcie, zostają obie zmiany. O ten sam element aplikacja zapyta (rozdział „2.5 Kilka urządzeń i cofanie”).
- Kółka z inicjałami na pasku edytora i podglądu pokazują, kto jeszcze ma projekt otwarty; wskaż kółko, żeby zobaczyć, na której jest stronie.
- **Cofnij** cofa tylko Twoje zmiany.

### 24.5 Zarządzanie osobami

Właściciel w oknie Współpraca przy każdej osobie:

- zmienia **rolę** na liście rozwijanej,
- **Odbierz** — odbiera dostęp od razu; zmiany, które ta osoba już zapisała, zostają,
- przy zaproszeniu, które czeka: **Kopiuj link zaproszenia**, **Wyślij e-mail z zaproszeniem ponownie** i **Cofnij zaproszenie**.

### 24.6 Opuszczanie projektu i kopia

Współpracownik może **Opuść projekt** — w menu **⋯** na karcie albo w oknie Współpraca. **Zrób własną kopię** tworzy Twój własny projekt z tą samą treścią.

### 24.7 Komentarze

Komentarz to uwaga przypięta do miejsca na stronie albo do elementu — jak karteczka na wydruku — widoczna jako pomarańczowa pinezka z numerem. Komentować mogą wszyscy w projekcie, także z rolą **może oglądać** (w podglądzie). Komentarzy nie ma w PDF.

![Narzędzie Komentarz i przycisk Komentarze z licznikiem](https://makietka.app/img/instrukcja/k-komentarz-narzedzie.png)

**Dodanie komentarza**

1. Kliknij **Komentarz** na pasku narzędzi (w podglądzie: **Komentarze** → **Nowy komentarz**).
2. Kliknij miejsce na stronie. Jeśli najpierw zaznaczysz element, komentarz od razu przypnie się do niego.
3. Wpisz treść i kliknij **Dodaj komentarz** (albo Ctrl+Enter). Esc rezygnuje.

Wpisz **@** i początek nazwy, żeby wspomnieć osobę z projektu — aplikacja podpowie nazwy.

**Lista komentarzy**

**Komentarze** na górnym pasku edytora i w podglądzie pokazuje liczbę nierozwiązanych wątków. Kliknięcie pinezki otwiera jej wątek.

![Panel Komentarze z wątkiem i odpowiedzią](https://makietka.app/img/instrukcja/komentarze.png)

- Filtry: **Nierozwiązane**, **Wszystkie**, **Moje** (moje wątki, moje odpowiedzi i wzmianki o mnie).
- W wątku są odpowiedzi, **Odpowiedz** i **Pokaż na stronie**.
- **Rozwiąż** zamyka załatwiony wątek i chowa pinezkę; **Otwórz ponownie** (filtr **Wszystkie**) go przywraca.
- Własny komentarz poprawisz ołówkiem **Popraw** (dopisek „(poprawiony)”); `Ctrl`+`Enter` zapisuje i wysyła.
- Usunąć komentarz może autor albo właściciel projektu — znika u wszystkich od razu, z odpowiedziami.
- Komentarz przy elemencie idzie za elementem; gdy element usuniesz, pinezka zostaje w tym miejscu. Wątek z usuniętej strony zostaje na liście z opisem „strona usunięta”.
- Komentarze dodaje się na stronach, nie na wzorcach.

Komentarze pojawiają się u wszystkich od razu; odpowiedź, którą piszesz, nie znika, gdy ktoś coś doda. O nowych dowiesz się też z powiadomień (rozdział „27.6 Powiadomienia”).

AI połączone kluczem też czyta komentarze, odpowiada na nie i może je rozwiązać po poprawce (rozdział „25.1 Co potrafi AI”).

## 25. Praca z AI

Asystent AI może budować i zmieniać Twoje projekty razem z Tobą.

### 25.1 Co potrafi AI

Asystent AI (Claude, ChatGPT i inne) łączy się z Makietką przez **łącznik**: adres z Twoim kluczem, który dodajesz w aplikacji AI.

| AI może | AI nie może |
|---|---|
| tworzyć, kopiować i usuwać projekty (z pełnym dostępem) | zobaczyć projektów spoza klucza |
| dodawać, zmieniać i kopiować strony; dodawać, zmieniać, wyrównywać i równo rozmieszczać elementy; zmieniać style i wzorce | zmienić Twojego konta ani hasła |
| wypełniać tabele danych i ustawiać serie |  |
| wgrywać, wstawiać i wymieniać zdjęcia |  |
| czytać komentarze, odpowiadać na nie i dodawać własne (rozdział „24.7 Komentarze”) |  |
| cofnąć swoją ostatnią serię zmian – najpierw mówi, co cofnie, i pyta (rozdział „25.9 Cofnięcie zmian AI”) |  |
| zlecić plik PDF albo PNG strony i podać Ci link do pobrania (rozdział „25.5 Plik PDF przez AI”) | zapraszać osób do projektu (rozdział „24 Współpraca”) |
| zobaczyć podgląd strony, sprawdzić projekt jak „Sprawdź przed drukiem” i przelać tekst w połączonych ramkach – bez otwartej Makietki; zmieniony tekst w połączonych ramkach przelewa się od razu, a AI dostaje raport, czy wszystko się mieści. Gdy usługa składu nie ma czcionki projektu (np. plik wgranej czcionki niedostępny), AI dostaje wyraźną informację „brak czcionki” i podział tekstu nie jest zapisywany — ułoży go edytor |  |
| rysować obrazy Twoim kluczem Gemini, rysować kadry komiksu i stawiać dymki – w otwartej Makietce (rozdział „25.10 Zadania dla otwartej Makietki”) |  |
| wstawiać gotowe elementy z Biblioteki: ramki, ikony, kalendarze, wykresy, ozdobniki i inne (rozdział „25.10 Zadania dla otwartej Makietki”) |  |
| utworzyć link do podglądu – tylko po Twojej zgodzie, także z hasłem albo datą ważności (rozdział „25.10 Zadania dla otwartej Makietki”) |  |
|  | wgrywać czcionek (listę czcionek zna i wybiera tylko z niej) |

Pisz do AI zwyczajnie, jak do grafika: co chcesz zrobić, w jakim formacie, ile stron, jaki nastrój. Jeśli masz projekt otwarty, zmiany pojawiają się w edytorze po chwili. Zmiany AI łączą się z Twoimi jak zmiany współpracownika (rozdział „24.4 Praca na żywo”).

Kopia projektu z łącznika ma wszystkie strony, dane i obrazy. Obrazy z konta dostaje na własność przy pierwszym otwarciu w Makietce; do tego czasu korzysta z plików oryginału, więc usunięcie oryginału ich nie kasuje.

### 25.2 Klucz dla AI

**Ustawienia konta** → **Sztuczna inteligencja** zaczyna się od tabeli **Ile mniej więcej kosztuje AI** (przybliżone ceny z Google Gemini: poprawa i tłumaczenie tekstu oraz rozmowa – ułamek grosza, scenariusz komiksu – ok. 1 gr, obraz – ok. 0,14 zł w szkicu, 0,41 zł do druku, 0,55 zł najlepszy; przykładowy komiks 3 × 3 kadry – ok. 1,50 zł) i pola **Miesięczny limit wydatków na obrazy i teksty AI**. Okna i asystent nie pytają o zgodę na każdy obraz – koszt widać przy przycisku i w rozmowie, a limit pilnuje, żeby nie wydać za dużo.

Niżej jest przełącznik czterech dróg pracy z AI: **Czat w Makietce**, **Łącznik w aplikacji AI**, **Kopiuj i wklej** i **Czat otwierający strony**. Każda zakładka wyjaśnia, jak ta droga działa, czego potrzebujesz i ile to kosztuje, a pod spodem pokazuje Twoje klucze z przyciskiem **Edytuj** i przycisk **Dodaj klucz**. Nowy klucz dodajesz i edytujesz zawsze w okienku.

| Sekcja | Do czego | Koszt |
|---|---|---|
| **Czat w Makietce** | Klucze API dostawców (Anthropic, OpenAI, Gemini, DeepSeek, Mistral, xAI, OpenRouter, zgodne z OpenAI) do Asystenta AI w edytorze (rozdział „25.6 Asystent AI w Makietce (własny klucz)”). W okienku wybierasz dostawcę, wklejasz klucz (**Gdzie wziąć klucz?** prowadzi do strony dostawcy) i **Zapisz klucz**. Klucze są zaszyfrowane Twoim hasłem do kluczy – nie odczyta ich nikt poza Tobą, nawet administratorzy Makietki. Tu widać też jednodniowe klucze „Czat w Makietce”, którymi asystent czyta otwarty projekt. | Płacisz dostawcy. Bez klucza: tryb „kopiuj i wklej” (rozdział „25.6 Asystent AI w Makietce (własny klucz)”). |
| **Łącznik w aplikacji AI** | Klucz dostępu i adres łącznika dla Claude, ChatGPT i innych aplikacji z MCP (rozdział „25.3 Podłączenie w aplikacji AI”). Tu trafiają też połączenia z logowaniem („Łącznik: nazwa aplikacji”). | **Najprawdopodobniej płatny plan** aplikacji AI (ChatGPT – plany płatne; Claude – w darmowym jeden własny łącznik). |
| **Kopiuj i wklej** | Dowolny czat w przeglądarce, także darmowy ChatGPT, bez klucza: wybierasz projekt i **Otwórz z Asystentem AI** – projekt otwiera się z Asystentem AI w trybie „kopiuj i wklej” (rozdział „25.6 Asystent AI w Makietce (własny klucz)”). Czat nie dostaje żadnego klucza ani adresu. | Nic. |
| **Czat otwierający strony** | Klucz dostępu i gotowe polecenie z adresami dla czatu, który sam otwiera dowolne strony (rozdział „25.7 AI, które umie otwierać strony (bez łącznika)”). ChatGPT tego nie robi – wtedy „Kopiuj i wklej”. | Makietka nic nie bierze. |

![Sztuczna inteligencja w ustawieniach konta](https://makietka.app/img/instrukcja/k-konto-ai.png)

Okienko nowego klucza dostępu (łącznik i zwykły czat):

| Ustawienie | Znaczenie |
|---|---|
| **Opis (dla Ciebie)** | Np. „Claude – kalendarz”. |
| **AI może** | **czytać i zmieniać** albo **tylko czytać**. |
| **Ważny przez** | 1 dzień, 7 dni, 30 dni, 90 dni, rok albo bez terminu. |
| **Wybrane projekty** | Projekty, do których klucz daje dostęp — Twoje i udostępnione Ci. |
| **Pełny dostęp – wszystkie projekty, także tworzenie i usuwanie** | Także projekty, które dojdą później. Usunięcie projektu AI zawsze potwierdza nazwą. |
| **Przy zmianach AI może też** | Pięć przełączników (domyślnie wszystkie włączone): dodawać, usuwać i przestawiać strony; zmieniać wzorce i style; zmieniać tabele danych i serie; wgrywać, wymieniać i usuwać obrazy; robić pliki PDF i PNG. Wyłączone – AI dostaje odmowę z wyjaśnieniem; pilnuje tego serwer Makietki, nie aplikacja AI. Widać tylko przy kluczu „czytać i zmieniać”. |

**Utwórz klucz** pokazuje **Adres łącznika** (albo gotowe polecenie dla zwykłego czatu). Gdy masz hasło do kluczy, Makietka zapamiętuje klucz zaszyfrowany tym hasłem; bez hasła – **Zapamiętaj klucz** w okienku. **Gotowe** zamyka okienko.

Przy każdym kluczu na liście jest **Edytuj** – edycja otwiera się w okienku, tak jak dodawanie:

| W okienku | Co robi |
|---|---|
| **Pokaż klucz** | Pokazuje jeszcze raz adres łącznika albo polecenie dla zwykłego czatu (i sam klucz) – do skopiowania. Działa dla kluczy zapamiętanych w sejfie. |
| **Zakres** | Wybrane projekty albo pełny dostęp — adres się nie zmienia. |
| **Uprawnienia** | Te same pięć przełączników co przy nowym kluczu. Lista kluczy pokazuje, czego klucz nie może (np. „bez: stron, obrazów”). |
| **Ważność** | Nowy czas od dziś (1 dzień … rok albo bez terminu), także dla klucza, który już wygasł; „bez zmian” zostawia obecny. |
| **Zapisz zmiany** | Zapisuje zakres i ważność. |
| **Odbierz klucz** | Wyłącza klucz od razu. |

Klucz API dostawcy w okienku edycji: **Pokaż klucz**, **Zamień klucz** (wklejasz nowy i **Zapisz**) i **Usuń klucz**. Część **Model i połączenie** (także przy dodawaniu): **Model domyślny** – puste oznacza zalecany model dostawcy (po **Sprawdź połączenie** widać, który; lista podpowiada też najtańszy i najlepszy), przy „Inny – zgodne z OpenAI” także **Adres API**, i **Sprawdź połączenie** – Makietka pyta dostawcę o listę modeli i mówi, czy klucz działa, a jeśli nie – dlaczego (zły klucz, brak środków, limit, model niedostępny, brak internetu).

Gdy klucze są zaszyfrowane na tym urządzeniu, sekcja Czat w Makietce pokazuje **Otwórz** – podajesz hasło do kluczy raz na urządzeniu.

![Ustawienia Sztuczna inteligencja](https://makietka.app/img/instrukcja/dostep-ai.png)

### 25.3 Podłączenie w aplikacji AI

**Najprościej – z logowaniem (bez kopiowania klucza).** W aplikacji AI dodaj własny łącznik pod adresem `https://api.makietka.app/mcp` (bez klucza) i wybierz logowanie (OAuth). Aplikacja otworzy stronę Makietki **Połącz z Makietką**: logujesz się swoim hasłem, widzisz, kto prosi (np. „Claude”), wybierasz projekty (albo wszystkie), czytanie albo też zmiany i ważność – **Zezwól** wraca do aplikacji AI, **Odmów** kończy łączenie. Połączenie to zwykły klucz dostępu „Łącznik: nazwa aplikacji” – widać go w ustawieniach Sztuczna inteligencja i można go odebrać. Aplikacja AI nie dostaje Twojego hasła.

**Nazwy narzędzi.** W aplikacji AI narzędzia Makietki mają nazwy angielskie (np. `get_project_overview`, `update_elements`, `export_pdf`) – tak jak inne łączniki. Asystent AI w samej Makietce działa jak dotąd.

**Ustawienia komiksu przez AI.** Asystent przez łącznik może też zmienić styl rysunków komiksu (także **Własny styl** z opisem i **obraz wzorcowy stylu**) oraz wygląd kadrów (**Ramki**, **Bez marginesów – tylko przerwy**, **Slajdy**) – np. „ustaw w komiksie filmowy półrealizm i slajdy”. To te same ustawienia co w oknie Postacie i w oknie Kadry (rozdział „10.13 Komiks”).

**Obraz wzorcowy z projektu.** Rysując przez łącznik, asystent może wskazać obraz projektu: **obraz stylu** (nowy obraz ma mieć jego technikę, kreskę, kolory i światło – bez kopiowania treści) i **obrazy wzorcowe** (np. postać, której wygląd ma zostać). Taki obraz albo wgrywasz nowy (asystent da link do wgrania), albo wybierasz z obrazów projektu – wystarczy podać jego nazwę, np. „narysuj okładkę w stylu obrazu stary-kadr.png”. Dla kadrów komiksu obraz stylu można podać na jedno rysowanie albo ustawić na stałe w ustawieniach komiksu.

**Rysowanie obrazów.** Łącznik pod adresem `https://api.makietka.app/mcp` (także ten z katalogu łączników Claude) nie rysuje obrazów ani kadrów komiksu – tak wymagają zasady katalogu. Żeby AI rysowało (Twoim kluczem Gemini), dodaj łącznik pod adresem **`https://api.makietka.app/mcp/full`** – logowanie i wszystko inne działa tak samo. Adres z kluczem z okna też ma rysowanie.

Druga droga – adres z kluczem z okna – działa jak dotąd:

| Aplikacja | Jak podłączyć |
|---|---|
| **Claude** (claude.ai, aplikacja na komputer i telefon) | **Ustawienia → Łączniki → Dodaj własny łącznik**, nazwa „Makietka”, wklej adres. W rozmowie włącz łącznik w menu narzędzi. |
| **Claude Desktop** | W oknie Sztuczna inteligencja: **Pobierz rozszerzenie dla Claude Desktop**, kliknij pobrany plik dwa razy i wklej klucz. Rozszerzenie czyta też pliki z Twojego dysku. |
| **ChatGPT** | **Ustawienia → Aplikacje → Dodaj własny serwer MCP**, wklej adres, uwierzytelnianie: brak. |
| **Claude Code** i inne programy z MCP | Polecenie z części **Dla zaawansowanych** w ustawieniach Sztuczna inteligencja. |

Sprawdzenie: napisz do AI „Pokaż moje projekty w Makietce”.

Najprościej skopiować polecenie „Podłącz Makietkę” i wkleić je do rozmowy — AI rozpozna, w jakiej aplikacji jesteś, i powie, co kliknąć:

**Polecenie „Podłącz Makietkę”** — Wklej do rozmowy z AI – poprowadzi Cię przez podłączenie w Twojej aplikacji.

```text
Pomóż mi podłączyć Makietkę do Ciebie jako łącznik (serwer MCP), krok po kroku.

Co to jest Makietka: aplikacja w przeglądarce (https://makietka.app) do składania publikacji do druku – kalendarzy, planerów, notesów, zeszytów, komiksów. Ma strony, wzorce, style tekstu, tabele danych, serie powielanych stron, obrazy i eksport PDF.

Co wiem o łączniku Makietki:
- To zdalny serwer MCP (transport Streamable HTTP) z logowaniem OAuth: adres https://api.makietka.app/mcp (bez klucza) – aplikacja AI otworzy stronę Makietki, gdzie się loguję i wybieram projekty. Druga droga: adres z kluczem https://api.makietka.app/mcp/<klucz> (łącznik „bez logowania”).
- Klucz tworzę sam w Makietce: Ustawienia konta → Sztuczna inteligencja. Wybieram: które projekty (albo pełny dostęp – wtedy AI może też tworzyć i usuwać projekty), czy AI tylko czyta, czy też zmienia, i ważność. Adres z kluczem widać tylko raz.
- Narzędzia łącznika: lista projektów, nowy projekt i usunięcie projektu (przy pełnym dostępie), przegląd projektu, czytanie i zmiana stron, elementów, wzorców, stylów, tabel danych i serii, wgrywanie obrazów (adres https, link z Dysku Google albo Dropboxa, kod SVG, małe pliki kawałkami), wstawianie obrazów na strony, link do wgrania zdjęć przez przeglądarkę, kontrola przed drukiem.
- Opis dla AI: https://makietka.app/ai/api.md, model danych projektu: https://makietka.app/ai/format-makietka.md.
- Dla Claude Desktop jest też rozszerzenie https://makietka.app/ai/mcp/makietka.mcpb – działa na komputerze i czyta pliki oraz foldery z dysku.
- Claude Code: claude mcp add --transport http makietka https://api.makietka.app/mcp/<klucz>

Twoje zadanie:
1. Ustal, w jakiej aplikacji teraz rozmawiamy (claude.ai w przeglądarce, aplikacja Claude na telefonie, Claude Desktop, Claude Code, ChatGPT, Cursor albo inna) i czy na moim planie da się w niej dodać własny łącznik MCP. Jeśli nie wiesz – zapytaj mnie.
2. Poprowadź mnie po kolei, co kliknąć, żeby dodać łącznik o nazwie „Makietka” z moim adresem. Nie proś mnie o wklejenie klucza do tej rozmowy – wkleję go sam w ustawieniach.
3. Jeśli ta aplikacja albo mój plan nie obsługuje łączników, powiedz to wprost i zaproponuj najprostszą drogę (inna aplikacja, Claude Desktop z rozszerzeniem, Claude Code).
4. Po podłączeniu sprawdź, czy widzisz narzędzie „list_projects”, i pokaż mi listę moich projektów.
Pisz prosto, po polsku, jeden krok na raz i czekaj, aż powiem, że zrobione.
```

> **Wskazówka:** Łączniki są zwykle w płatnych planach aplikacji AI. Na telefonie można zwykle tylko używać łączników dodanych wcześniej na komputerze.

### 25.4 Zdjęcia przez AI

- **ChatGPT** bierze zdjęcia wrzucone do rozmowy wprost.
- **Claude** wgrywa sam małe grafiki z rozmowy; **Claude Desktop z rozszerzeniem** — pliki i foldery z dysku.
- **Zawsze działa link do wgrania:** poproś AI o link — otworzy ten projekt z oknem Obrazy projektu, wrzucasz tam zdjęcia albo ZIP, a AI widzi je i działa dalej.
- AI pobierze też obraz z adresu w internecie albo z linku do Dysku Google czy Dropboxa udostępnionego „każdemu, kto ma link”, i narysuje własną grafikę SVG.

Zdjęcia, które stoi na stronie, AI nie usuwa — wymienia je na nowy plik w tym samym miejscu.

### 25.5 Plik PDF przez AI

Poproś AI np. „Zrób PDF do drukarni” albo „Pokaż okładkę jako obraz”. Plik rysuje Makietka tym samym kodem co **Eksportuj do PDF…** (rozdział „21 Eksport do PDF i PNG”):

- **Makietka jest otwarta** (dowolna karta, na komputerze albo telefonie) — przyjmuje zlecenie sama. Na górze pojawia się pasek „AI zleciło eksport PDF…”, a po chwili powiadomienie z przyciskiem **Pobierz**. AI dostaje link do pobrania pliku i uwagi ze sprawdzenia przed drukiem.
- **Makietka jest zamknięta** — plik zrobi serwer Makietki (po około minucie), a AI poda link do pobrania, gdy znów je zapytasz. Nic nie musisz otwierać. Jeśli serwer nie da rady (np. dzienny limit), AI poda link do aplikacji — po jego otwarciu plik zrobi się sam.

Link do pobrania działa bez logowania przez 7 dni, potem plik znika z konta. AI może zlecić cały projekt, jedną sekcję albo wybrane strony, plik do drukarni (ze spadem i znakami cięcia, także PDF/X) albo do czytania na ekranie, broszurę do złożenia albo PNG jednej strony.

### 25.6 Asystent AI w Makietce (własny klucz)

Bez osobnej aplikacji AI: w edytorze **AI ▾** → **Asystent AI** otwiera czat obok strony (na telefonie — okno na wierzchu, na prawie cały ekran; przewija się tylko rozmowa, a pole pisania stoi nad klawiaturą). Asystent jest tylko w menu **AI ▾**. Napisz, co zrobić, np. „ułóż tę stronę na dwie kolumny” albo „dodaj tytuł i ramkę na zdjęcie”.

W czacie tylko rozmawiasz. **Czym rozmawia asystent**, ustawiasz w **Ustawienia konta** → **Sztuczna inteligencja** → **Czat w Makietce** (z czatu: przycisk **Ustawienia AI** nad rozmową):

1. **Asystent AI w edytorze używa** — jeden z dostawców, do których dodałeś klucz API: Anthropic (Claude), OpenAI (ChatGPT), Google Gemini, DeepSeek, Mistral, xAI (Grok), OpenRouter (setki modeli z jednego konta) albo **Inny – API zgodne z OpenAI** (z własnym adresem) — albo **Dowolny czat bez klucza – kopiuj i wklej**. Klucz dodajesz przyciskiem **Dodaj klucz** (**Gdzie wziąć klucz?** prowadzi do strony dostawcy). Przy OpenRouter zamiast wklejać klucz wystarczy **Zaloguj przez OpenRouter** — zalogujesz się u nich, a klucz trafi do Twoich zaszyfrowanych kluczy.
2. **Model** — przy kluczu dostawcy (**Edytuj** → **Model domyślny**). Zostaw puste: Makietka sama wybierze zalecany model dostawcy (szybki i rozsądny). Lista podpowiada też **Najtańszy** i **Najlepszy – droższy**.
3. **Asystent może w otwartym projekcie** — **czytać i zmieniać** albo **tylko czytać**.

Nad rozmową widać krótko, czym rozmawiasz (dostawca · model · uprawnienia). Gdy wybrany dostawca nie ma klucza, czat mówi to i daje przycisk **Ustawienia AI**.

Napisz, co zrobić (Enter wysyła, Shift+Enter — nowa linia). AI używa tych samych narzędzi co łącznik (rozdział „25.1 Co potrafi AI”); w czacie widać, których (🔧), a zmiany od razu pojawiają się w edytorze. **Przerwij** zatrzymuje po bieżącym kroku. Każdą wiadomość skopiujesz przyciskiem **Kopiuj** przy niej. Gdy pytanie się nie uda (np. zerwie się sieć), rozmowa wraca do stanu sprzed niego – wyślij je jeszcze raz. W długiej rozmowie starsze wyniki narzędzi i obrazy są skracane, żeby zapytania nie rosły bez końca; AI w razie potrzeby odczyta projekt ponownie.

- **Klucze są zaszyfrowane i leżą na koncie.** Przy pierwszym kluczu Makietka prosi o **hasło do kluczy AI** (co najmniej 8 znaków, najlepiej inne niż hasło konta). Przeglądarka szyfruje nim klucz (AES-256) i dopiero wtedy zapisuje go na koncie – na serwerze leży tylko zaszyfrowany zapis. Bez Twojego hasła nikt go nie odczyta, **nawet administratorzy Makietki**. Na każdym nowym urządzeniu podajesz hasło raz; potem urządzenie je pamięta. Zgubione hasło: w oknie hasła **Nie pamiętam – usuń zapisane klucze** i wklej klucze od nowa. Obrazy i kadry zlecone przez łącznik robi w pierwszej kolejności urządzenie, które ma już otwarte klucze; inne czekają kilka sekund. O hasło pyta tylko wtedy, gdy nikt inny nie może narysować – okno mówi wtedy, że zlecenie przyszło od Claude.
- Rozmowa idzie z przeglądarki prosto do dostawcy, a koszt rozliczasz u niego.
- AI widzi wyłącznie otwarty projekt — przez jednodniowy klucz dostępu „Czat w Makietce”, widoczny w **Ustawienia konta** → **Sztuczna inteligencja** (rozdział „25.2 Klucz dla AI”); tam możesz go odebrać.
- Zmiana dostawcy albo modelu zaczyna nową rozmowę.

**Bez klucza i bez opłat – „kopiuj i wklej”.** Dostawca **Dowolny czat bez klucza – kopiuj i wklej** działa z każdym czatem AI w przeglądarce, także darmowym (ChatGPT, Claude, Gemini, Copilot…), bez klucza API:

1. Napisz w czacie Makietki, co zrobić. Makietka kopiuje do schowka gotowe polecenie: zasady, listę narzędzi, stan projektu i Twoje zadanie (widać je też w rozmowie z przyciskiem **Kopiuj**).
2. Wklej je w czacie AI. Odpowie krótko i doda blok kodu `makietka` z poleceniami.
3. Wklej całą jego odpowiedź do czatu Makietki i wyślij – Makietka wykona polecenia (🔧) i skopiuje wyniki.
4. Wklej wyniki czatowi AI – zobaczy, co się udało, i w razie potrzeby wyśle kolejne polecenia.

Uprawnienia są takie same jak przy własnym kluczu (jednodniowy klucz „Czat w Makietce”, czytanie albo zmiany).

Odpowiedź pojawia się w rozmowie na bieżąco, w miarę jak AI ją pisze (Anthropic, OpenAI i zgodne, Gemini).

**Zdjęcia w rozmowie.** Spinacz obok pola wiadomości dołącza zdjęcia (PNG, JPEG, WebP, GIF, do 5 MB). AI je widzi (model musi obsługiwać obrazy), a Makietka od razu wgrywa oryginał do projektu (okno „Obrazy projektu”), więc AI może je wstawić na stronę. W trybie „kopiuj i wklej” zdjęcie też trafia do projektu, ale czat w przeglądarce go nie zobaczy.

**Gdy coś nie działa,** asystent pisze po ludzku, co się stało: dostawca odrzucił klucz, brak środków na koncie dostawcy, za dużo zapytań, model niedostępny albo bez obsługi narzędzi, brak połączenia. Gdy dostawca jest przeciążony, Makietka sama ponawia zapytanie dwa razy, zanim zgłosi błąd.

**Zgoda na groźne zmiany.** Zanim asystent usunie strony, 3 i więcej elementów naraz, obrazy albo projekt, zmieni 3 i więcej stron jednym zapisem albo zastąpi w całości wzorce, style, tabele czy serie, w rozmowie pojawia się pytanie „AI chce … Pozwolić?” z przyciskami **Pozwól**, **Zawsze pozwalaj w tej rozmowie** i **Nie pozwalaj**. Po odmowie nic się nie zmienia, a AI dostaje informację, że nie pozwoliłeś, i pyta, co zrobić zamiast tego. Tak samo w trybie „kopiuj i wklej”: pytanie pojawia się, gdy wklejona odpowiedź czatu zawiera taką zmianę.

**Obrazy i komiks w czacie.** Asystent umie też rysować: obraz z opisu do ramki albo na stronę (jak **AI ▾** → **Obraz z opisu…**, rozdział „7.11 Obraz AI”), kadry strony komiksu ze scenariusza i kart (rozdział „10.13 Komiks”), dymki ze scenariusza i szacunek kosztu. Obrazy rysuje Google Gemini kluczem Gemini z sejfu, nawet gdy rozmawiasz z innym dostawcą. Asystent nie pyta o zgodę na każdy obraz – w rozmowie pisze, co rysuje i ile to mniej więcej kosztuje, np. „🎨 Rysuję obraz „Tulipany w ogrodzie” – ok. 0,14 zł”. Bezpiecznikiem jest **miesięczny limit wydatków** w ustawieniach AI: po jego przekroczeniu asystent nic nie narysuje. Asystent rysuje w jakości **Szkic**, chyba że poprosisz o lepszą.

Przykłady poleceń:

- „Dodaj na tej stronie tytuł Wiosna w ogrodzie, pod nim ramkę i narysuj w niej tulipany.”
- „Narysuj kadry strony 2 komiksu i ustaw dymki.”
- „Ile będzie kosztowało narysowanie 10 obrazów do druku?”
- „Przetłumacz wszystkie teksty na tej stronie na angielski.”
- „W obrazie na stronie 2 dodaj dziewczynce czerwony kapelusz.” – asystent poprawia obecny obraz, reszta zostaje.

Zmiany i obrazy pojawiają się w edytorze w trakcie rozmowy – czat nie musi być zamknięty.

### 25.7 AI, które umie otwierać strony (bez łącznika)

Adres łącznika (rozdział „25.2 Klucz dla AI”) **otwarty jak zwykła strona** pokazuje opis dostępu i listę narzędzi w czystym tekście. AI, które potrafi czytać strony z sieci (np. darmowy ChatGPT czy Claude z wyszukiwaniem), może więc pracować bez dodawania łącznika: w ustawieniach **Sztuczna inteligencja**, zaraz po utworzeniu klucza, **Kopiuj dla zwykłego czatu** daje gotowe polecenie z adresem – wklej je w rozmowie; AI pokaże Twoje projekty i zapyta, co zrobić. Narzędzia wywołuje, otwierając adresy `…/n/<narzędzie>?parametr=wartość` (złożone parametry jako `?json=…`); odpowiedzią jest wynik albo opis błędu. Uprawnienia daje klucz – klucz **Tylko czyta** nic nie zmieni.

> **Uwaga:** Część czatów otwiera tylko adresy, które dostała od użytkownika albo znalazła sama – nie te, które zbuduje. Wtedy działa czytanie (linki z opisu), a do zmian użyj trybu „kopiuj i wklej” albo łącznika.

> **Uwaga:** ChatGPT otwiera tylko adresy wklejone przez Ciebie (nie te, które sam zbuduje ani nie linki znalezione na stronie). Dlatego polecenie zawiera gotowe adresy do czytania: projekty, przegląd projektu i opis formatu – czytać będzie, ale zmian zwykle nie zrobi. Do zmian bez płatnego planu użyj Asystenta AI w trybie „kopiuj i wklej” (rozdział „25.6 Asystent AI w Makietce (własny klucz)”).

### 25.8 Bezpieczeństwo

AI dostaje co najwyżej Twoje uprawnienia: w projekcie, który możesz tylko oglądać, klucz tylko czyta, a gdy właściciel odbierze Ci dostęp, klucz traci go od razu.

> **Uwaga:** Adres łącznika zawiera klucz — kto go ma, ma dostęp do wybranych projektów. Nie publikuj go, dawaj najkrótszą ważność, jaka wystarczy, i odbieraj klucz po skończonej pracy.

Jakie dane przetwarza Makietka i łącznik, opisuje polityka prywatności: makietka.app/prywatnosc (link jest też pod logowaniem).

### 25.9 Cofnięcie zmian AI

Gdy zmiany AI Ci się nie podobają, cofniesz je jednym ruchem – także po zamknięciu projektu:

1. W edytorze stuknij **AI ▾** → **Cofnij zmiany AI**.
2. Okienko mówi, kiedy AI zmieniało projekt i ile razy zapisało zmiany.
3. Stuknij **Cofnij zmiany AI**. Projekt wraca do stanu sprzed tych zmian: strony usunięte przez AI wracają, dodane przez AI znikają, a edytor od razu pokazuje przywróconą wersję.

Cofa się ostatnia **seria** zmian AI – zapisy zrobione jeden po drugim, z przerwami najwyżej kwadransa. Kolejne **Cofnij zmiany AI…** sięga do wcześniejszej serii. O cofnięcie możesz też poprosić samo AI: najpierw powie, co zostanie cofnięte, i zapyta Cię o zgodę.

> **Uwaga:** Zmiany zrobione po AI (także Twoje) też się cofną – okienko ostrzega, jeśli takie są. Pojedyncze kroki cofasz zwykłym **Cofnij** (`Ctrl`+`Z`). Cofnąć da się zmiany z ostatnich 14 dni.

### 25.10 Zadania dla otwartej Makietki

Niektóre rzeczy AI połączone łącznikiem zleca Makietce otwartej w Twojej przeglądarce – tak jak plik PDF (rozdział „25.5 Plik PDF przez AI”):

| Zadanie | Co się dzieje |
|---|---|
| **Obraz z opisu** | Makietka rysuje obraz Twoim kluczem Google Gemini (rozdział „25.6 Asystent AI w Makietce (własny klucz)”) i wstawia go do ramki albo na stronę. |
| **Kadry komiksu** | Makietka rysuje obrazy do kadrów strony ze scenariusza i kart postaci (rozdział „10.13 Komiks”). |
| **Dymki** | Makietka stawia dymki z tabeli scenariusza na stronach komiksu. |
| **Element z Biblioteki** | Makietka wstawia wybrany element Biblioteki (rozdział „4.8 Biblioteka”) na stronę, w miejscu podanym przez AI – jak Twoje kliknięcie w oknie Biblioteki. AI zna cały katalog i szuka w nim samo, także gdy Makietka jest zamknięta. |
| **Link do podglądu** | Makietka tworzy link jak **Udostępnij** w podglądzie (rozdział „23 Udostępnianie linkiem”), z hasłem albo datą ważności, jeśli je podasz. |

Na górze ekranu widać pasek z tym, co AI zleciło, a po chwili zmiana jest w projekcie. Obrazy, kadry, dymki i elementy Biblioteki robi karta z otwartym tym projektem; karta z listą projektów sama go otworzy. Gdy Makietka nie jest otwarta, AI poda Ci link – po jego otwarciu zadanie wykona się samo. Klucz z wyłączonymi obrazami nie zleci obrazów ani kadrów, a klucz bez plików PDF i PNG – linku (rozdział „25.2 Klucz dla AI”). Zadań AI (obrazy, kadry, dymki, link) nie ogranicza żaden limit na godzinę – kosztami pilnuje tylko miesięczny limit wydatków; naraz w kolejce czeka najwyżej 5 zadań. Eksporty PDF i PNG: do 30 na godzinę.

> **Uwaga:** Obrazy kosztują jak w Makietce (szkic ok. 0,14 zł) i liczą się do miesięcznego limitu (rozdział „25.2 Klucz dla AI”). Link do podglądu to publikacja – AI musi Cię najpierw zapytać. Link unieważnisz w podglądzie: **Udostępnij** → **Unieważnij link**.

## 26. Przykład: komiks z AI

### 26.1 Od pomysłu do pliku

Zeszyt A5 z okładką: AI układa kadry i dymki, Ty dajesz rysunki i decydujesz.

1. Utwórz klucz z **pełnym dostępem** i **czytać i zmieniać** — AI utworzy nowy projekt (rozdział „25.2 Klucz dla AI”).
2. Skopiuj polecenie „Komiks do druku” (niżej), dopisz pomysł i wyślij. AI najpierw pokaże plan stron — popraw go, zanim zacznie.
3. Otwórz nowy projekt — zobaczysz, jak przybywa stron, kadrów i dymków.
4. Poproś AI o link do wgrania i wrzuć rysunki (rozdział „25.4 Zdjęcia przez AI”). AI wstawi je w kadry.
5. Popraw, co chcesz: tekst w dymkach (styl „Dymek” zmienia wszystkie naraz), kadrowanie, kolejność stron.
6. Okładkę zrób jako osobną sekcję z grzbietem (rozdział „10.6 Okładka z grzbietem”).
7. **Sprawdź przed drukiem**, potem PDF **Do drukarni** (rozdział „20 Sprawdź przed drukiem”, „21 Eksport do PDF i PNG”).

**Polecenie „Komiks do druku”** — Skopiuj, dopisz pomysł na końcu i wyślij AI z podłączoną Makietką.

```text
Korzystając z łącznika Makietka, przygotuj ze mną komiks do druku.

1. Najpierw zaproponuj plan: tytuł, liczbę stron (domyślnie 8 stron środka + okładka), na każdej stronie liczbę kadrów i co się w nich dzieje. Poczekaj, aż zatwierdzę.
2. Potem utwórz nowy projekt „Komiks – <tytuł>”: format A5 (148×210 mm), spad 3 mm, marginesy 8 mm. Środek w rozkładówkach, okładka jako osobna sekcja.
3. Na stronach ułóż kadry: prostokąty z czarnym obrysem 0,6 mm i odstępem 4 mm między kadrami, w obrębie marginesów. W kadrach dymki (elipsy albo prostokąty z zaokrągleniem, białe wypełnienie, czarny obrys) z tekstem 9 pt, wyśrodkowanym. Narrację umieść w prostokątnych ramkach u góry kadru.
4. Zrób styl tekstu „Dymek” i „Narracja”, żebym mógł je potem zmienić naraz.
5. Rysunków nie wymyślaj na siłę: jeśli nie możesz ich narysować, w każdym kadrze zostaw szary prostokąt z krótkim opisem sceny. Ja wgram rysunki – daj mi link do wgrania obrazów, a potem wstaw je w kadry z dopasowaniem „wypełnij”.
6. Dodaj numery stron we wzorcu (pole {nr}) na dole, po zewnętrznej stronie.
7. Na koniec uruchom kontrolę przed drukiem i powiedz, co poprawić.

Mój pomysł na komiks: <opisz tutaj bohaterów, historię i nastrój>
```

> **Wskazówka:** Zeszyt zszywany ma liczbę stron podzielną przez 4 (8, 12, 16…). Rysunki do druku przygotuj w co najmniej 300 dpi w rozmiarze kadru.

## 27. Konto

Konto przechowuje Twoje projekty, czcionki i elementy, więc masz je na każdym urządzeniu.

### 27.1 Zakładanie konta

Na ekranie logowania wybierz **Nowe konto** i wpisz:

- **Nazwę użytkownika** — 3–30 znaków: litery, cyfry, `_`, `.` i `-`. Po tej nazwie inni zaproszą Cię do projektu (rozdział „24.1 Zapraszanie”).
- **E-mail**.
- **Hasło** — co najmniej 8 znaków, mała i wielka litera, cyfra i znak specjalny.

Jeśli przyjdzie e-mail „Potwierdź swoje konto”, kliknij w nim przycisk — dopiero wtedy się zalogujesz.

![Nowe konto](https://makietka.app/img/instrukcja/rejestracja.png)
![Sprawdź skrzynkę](https://makietka.app/img/instrukcja/rejestracja-wyslano.png)

### 27.2 Logowanie i hasło

W polu **E-mail albo nazwa użytkownika** wpisz adres konta albo swoją nazwę użytkownika (wielkość liter nie ma znaczenia), potem hasło. Po 10 nieudanych próbach logowania tą samą nazwą trzeba odczekać kwadrans — adresem e-mail zalogujesz się od razu.

**Nie pamiętasz hasła?** wysyła link do ustawienia nowego hasła. Link działa jeden raz; gdy wygaśnie, poproś o nowy.

![Logowanie](https://makietka.app/img/instrukcja/logowanie.png)

### 27.3 Ustawienia konta

Kliknij kółko z inicjałem w prawym górnym rogu listy projektów i wybierz **Ustawienia konta**.

![Menu konta](https://makietka.app/img/instrukcja/k-menu-konta.png)

| Wiersz | Co zmienisz |
|---|---|
| **Nazwa użytkownika** | Nazwę, po której inni zapraszają Cię do projektów. |
| **E-mail** | Adres konta. **Zmień adres** wysyła link potwierdzający na nowy adres; do jego kliknięcia logujesz się dotychczasowym. **Wpisz inny adres** zastępuje oczekujący adres nowym. |
| **Hasło** | **Zmień hasło**. |
| **Motyw** | Wygląd aplikacji (rozdział „27.4 Motyw”). |
| **Powiadomienia** | Powiadomienia na tym urządzeniu (rozdział „27.6 Powiadomienia”). |
| **Sztuczna inteligencja** | Klucze dla asystentów AI (rozdział „25.2 Klucz dla AI”). |
| **Zestaw marki** | Kolory, czcionki, style tekstu i logo marki — dostępne w każdym projekcie (rozdział „27.9 Zestaw marki”). |
| **Miejsce** | Ile zajmują Twoje pliki i projekty (rozdział „27.5 Miejsce i limity”). |
| **Usuń konto** | Usunięcie konta (rozdział „27.7 Usuwanie konta”). |

**Wyloguj wszędzie** (w widoku **Logowanie**) wylogowuje wszystkie urządzenia naraz — np. po pracy na cudzym komputerze.

![Ustawienia konta](https://makietka.app/img/instrukcja/konto.png)

### 27.4 Motyw

Przycisk motywu jest na górze ekranu (na liście projektów, w ustawieniach konta, na ekranie logowania) i w menu **⋯** edytora. Pokazuje ikonę wybranego trybu i otwiera menu: **Jak w systemie**, **Jasny** albo **Ciemny**. To samo wybierzesz w **Ustawienia konta** → **Motyw**. Motyw zmienia tylko wygląd aplikacji — strony publikacji zawsze są na białym papierze.

![Ciemny motyw](https://makietka.app/img/instrukcja/motyw.png)

#### Język

Obok przycisku motywu jest przycisk z flagą – **język aplikacji**: polski, angielski (English) albo ukraiński (Українська). W edytorze ten sam wybór jest w menu **⋯** → **Język / Language / Мова**. Pierwszy raz Makietka bierze język przeglądarki, potem pamięta wybór na tym urządzeniu. Język zmienia tylko napisy aplikacji — treści projektów (teksty na stronach, nazwy, dane w tabelach) zostają takie, jak je wpisano. Podręcznik (przycisk z książką) i jego zrzuty też są w wybranym języku.

### 27.5 Miejsce i limity

**Ustawienia konta** → **Miejsce** pokazuje paski limitów konta:

| Limit | Ile |
|---|---|
| Pliki konta (obrazy, czcionki, podglądy linków) | 2 GB |
| Jeden plik | 50 MB |
| Projekty | 100 |
| Obrazy w jednym projekcie | 1000 |

Niżej jest lista Twoich projektów: ile zajmuje każdy, ile ma obrazów i stron, kiedy go zmieniano. **Otwórz** otwiera projekt, **Pokaż obrazy** — jego okno obrazów (rozdział „7.5 Okno Obrazy projektu”). Projekty innych osób, do których masz dostęp, są osobno i nie liczą się do Twoich limitów.

Od 80% limitu aplikacja ostrzega — tutaj i przy wgrywaniu obrazów. **Posprzątaj…** pokazuje, ile miejsca zwolni, i usuwa tylko pliki, których żaden projekt już nie używa: stare wersje podmienionych zdjęć, pliki usuniętych projektów i wyłączonych linków. Pliki z ostatnich dwóch dni zostają.

### 27.6 Powiadomienia

Powiadomienia mówią od razu o zaproszeniach i komentarzach — także przy zamkniętej aplikacji. W **Ustawienia konta** → **Powiadomienia** włącz **Na tym urządzeniu** (przeglądarka zapyta o zgodę) i wybierz, o czym chcesz wiedzieć: zaproszenia, odpowiedzi na Twoje zaproszenia, zmiany roli i dostępu, komentarze i wzmianki (rozdział „24.7 Komentarze”). Kliknięcie powiadomienia otwiera właściwy projekt albo wątek.

Powiadomienia włącza się osobno na każdym urządzeniu. Na iPhonie i iPadzie działają tylko w zainstalowanej aplikacji (rozdział „28.4 Instalacja aplikacji”).

**E-mailem** — przełącznik dla całego konta: e-mail, gdy ktoś zaprosi Cię do projektu albo Ci go udostępni. Wyłączony — e-maile o zaproszeniach nie przychodzą, a zaproszenie czeka w aplikacji (**Projekty** → **Zaproszenia**). Maili konta (potwierdzenie adresu, nowe hasło) nie da się wyłączyć.

![Powiadomienia w ustawieniach konta](https://makietka.app/img/instrukcja/k-powiadomienia.png)

### 27.7 Usuwanie konta

**Ustawienia konta** → **Usuń konto** usuwa konto i wszystkie Twoje projekty. Zanim to zrobisz, wyeksportuj projekty, które chcesz zachować (rozdział „2.6 Plik projektu”).

> **Uwaga:** Usunięcia konta nie da się cofnąć.

### 27.8 Kontakt

Pytanie, pomysł albo błąd? **Kontakt** jest w menu konta i pod formularzem logowania. **Załącz pliki** dodaje zrzut ekranu, plik projektu albo PDF (do 5 plików, razem 10 MB). Możesz też pisać na kontakt@makietka.app. Formularz otwiera też adres **makietka.app/#/kontakt** – bez logowania.

![Formularz kontaktowy z załącznikiem](https://makietka.app/img/instrukcja/k-kontakt.png)

### 27.9 Zestaw marki

Kolory, czcionki i logo firmy (albo szkoły, parafii, klubu) zapisujesz raz — na koncie — i masz je w każdym projekcie: **Ustawienia konta** → **Zestaw marki** → **Edytuj zestaw marki…** (albo Biblioteka → **Marka**).

**Kilka zestawów** — np. dla każdego klienta, szkoły albo wydawnictwa. Na górze okna marki lista **Zestaw**: **Nowy zestaw…** (pusty), **Kopia…** (z kolorami, czcionkami, stylami i logo bieżącego), **Zmień nazwę…**, **Usuń**. Zmiany w zestawie zapisują się przy przejściu na inny. Wybór w ustawieniach konta to **zestaw w użyciu** — marka projektów, które nie mają własnego. Wybór przy otwartym projekcie (okno marki z Biblioteki albo z menu ⋯) zapamiętuje projekt: jego kolory, czcionki i Biblioteka pokazują ten zestaw, a inne projekty zostają przy swoich. To samo robi **Zastosuj markę do projektu…** — w oknie wybierasz, który zestaw zastosować.

- **Kolory marki** — z nazwą, np. „Granat marki”. Przełącznik **Pantone / CMYK** robi z koloru kolor dodatkowy, drukowany osobną farbą (rozdział „22.1 Kolory dodatkowe”).
- **Czcionki marki** — jedna do nagłówków, jedna do tekstu.
- **Style tekstu** — **Dodaj gotowe style** dodaje Tytuł, Podtytuł, Nagłówek 1–4, Akapit, Akapit wyróżniony, Podpis, Cytat, Listę, Przypis, Stopkę / żywą paginę i Etykietę w czcionkach i kolorze marki; **Własny styl** — kolejne, bez limitu. Każdy styl ma czcionkę, rozmiar, wagę, kursywę, interlinię, odstęp liter, kolor i wielkość liter.
- **Logo** — PNG, JPG, WebP albo SVG; wstawisz je z Biblioteki.

![Style tekstu marki](https://makietka.app/img/instrukcja/k-marka-style.png)

![Zestaw marki](https://makietka.app/img/instrukcja/k-marka.png)

Marka jest pod ręką w oknie koloru (rozdział „6.7 Wybór koloru”), na górze listy czcionek (rozdział „5.8 Czcionki”) i w Bibliotece (rozdział „4.8 Biblioteka”).

- **wybór koloru** — część **Marka** nad „Użytymi w projekcie” (rozdział „6.7 Wybór koloru”),
- **lista czcionek** — grupa **Marka** na samej górze (rozdział „5.8 Czcionki”),
- **Biblioteka** — kategoria **Marka**: logo, **Zastosuj markę do projektu…** i **Edytuj zestaw marki…** (rozdział „4.8 Biblioteka”),
- **⋯** → **Zastosuj markę do projektu…** — zamiana kolorów i czcionek całego projektu na markowe (rozdział „3.3 Menu ⋯”).

**Zastosuj markę do projektu.** Okno pokazuje każdy kolor i każdą czcionkę projektu z propozycją: kolor dostaje najbliższy kolor marki (czerń, biel i szarości zostają), najczęstsza czcionka — czcionkę tekstu, pozostałe — czcionkę nagłówków. Na listach zmienisz propozycję albo wybierzesz „bez zmian”. Część **Style tekstu** przenosi style marki do stylów projektu (rozdział „5.4 Style”): styl projektu o tej samej nazwie (np. „Tytuł”) dostaje wygląd marki i zostaje powiązany ze swoimi tekstami — zmienią się od razu — a brakujące style dochodzą. **Zastosuj** zmienia strony, wzorce i style naraz; całość cofniesz jednym **Cofnij** (`Ctrl`+`Z`).

![Zastosuj markę do projektu](https://makietka.app/img/instrukcja/k-marka-zastosuj.png)

## 28. Telefon i tablet

Jak pracować na ekranie dotykowym i jak zainstalować aplikację.

### 28.1 Gesty

Na ekranie dotykowym:

| Gest | Co robi |
|---|---|
| **Jeden palec** | Zaznacza i przesuwa elementy. |
| **Dwa palce** | Przesuwają widok i powiększają. |
| **Szybkie przesunięcie w bok** | Po pustym miejscu strony, gdy cała strona mieści się na ekranie: w lewo – następna strona, w prawo – poprzednia (przy rozkładówce cały arkusz). Wolne przeciągnięcie zaznacza ramką jak zwykle. |
| **Dwa szybkie stuknięcia** | Jak podwójne kliknięcie: pisanie w tekście i komórce tabeli, wejście do grupy, edycja punktów. |
| **Przytrzymanie** | Pokazuje podpowiedź, np. opis chmurki zapisu. |

W podglądzie szczypanie powiększa, a w prezentacji przesunięcie w bok przewraca stronę (rozdział „19 Podgląd”).

### 28.2 Edytor na telefonie

Na telefonie edytor działa w pionie. Panele **Strony**, **Właściwości**, **Warstwy** i **Ostrzeżenia** otwierasz przyciskami na dole ekranu. Panel wysuwa się z dołu, a widok sam przesuwa się tak, żeby zaznaczony element był widoczny nad panelem.

**Uchwyt** (kreska u góry panelu): pociągnij w górę, żeby powiększyć panel, w dół — żeby go zmniejszyć albo zamknąć. Stuknięcie w uchwyt zwija powiększony panel do zwykłej wysokości, a zwykły zamyka. Panel zamyka też ponowne stuknięcie jego przycisku.

Rzadsze narzędzia — wielokąt, rysowanie, pióro, komentarz, kopiowanie wyglądu — są pod **⋯** na końcu paska wstawiania (rozdział „3.4 Pasek wstawiania”). Linijek i kadrowania ramką na telefonie nie ma: prowadnice wpiszesz liczbą (rozdział „12.4 Linijki i prowadnice”), a obraz przytniesz liczbami we właściwościach (rozdział „7.2 Kadrowanie”).

Telefon trzymany poziomo pokazuje planszę „Za mało miejsca na wysokość” — obróć go do pionu.

![Edytor na telefonie](https://makietka.app/img/instrukcja/telefon.png)

### 28.3 Okna od dołu

Na telefonie i tablecie okna (Dane, Wzorce, Eksport do PDF, Obrazy projektu i inne) wysuwają się od dołu ekranu. Zamiast krzyżyka mają **uchwyt** — pociągnij go w dół albo stuknij, żeby zamknąć; zamyka też stuknięcie w przyciemnione tło. Główny przycisk okna jest na dole, zawsze widoczny. Ten sam uchwyt mają listy wyboru, wybór koloru i daty, które na telefonie też wysuwają się od dołu — stuknięcie poza nimi albo w uchwyt je chowa. Małe menu (⋯, widok) rozwijają się pod przyciskiem i chowają się po stuknięciu obok.

![Okno na telefonie](https://makietka.app/img/instrukcja/telefon-zaslonka.png)

### 28.4 Instalacja aplikacji

Zainstalowana Makietka otwiera się z ekranu głównego jak zwykła aplikacja — na całym ekranie, bez paska przeglądarki.

| Urządzenie | Jak zainstalować |
|---|---|
| **Android** (Chrome) | **Zainstaluj aplikację** w menu konta albo w menu przeglądarki ⋮. |
| **iPhone i iPad** (Safari) | **Zainstaluj aplikację** pokaże kroki: **Udostępnij → Do ekranu początkowego**. |
| **Komputer** (Chrome, Edge) | Ikona instalacji w pasku adresu albo **Zainstaluj aplikację**. W Safari na Macu: **Plik → Dodaj do Docka**. |

Zainstalowana aplikacja na komputerze otwiera pliki `.makietka` dwuklikiem.

### 28.5 Pełny ekran

**Pełny ekran** (cztery narożniki) na liście projektów, w edytorze i w podglądzie chowa paski przeglądarki; `Esc` albo ten sam przycisk wraca. Na iPhonie przeglądarka nie pozwala na pełny ekran — tam daje go zainstalowanie aplikacji (rozdział „28.4 Instalacja aplikacji”).

### 28.6 Dłuższe czynności

Gdy coś trwa dłużej niż chwilę — np. otwieranie dużego projektu, eksport PDF, druk w domu, wgrywanie obrazów — na samej górze ekranu pojawia się cienki pasek z opisem, a gdy wiadomo, ile zostało, z licznikiem, np. „17 z 48”. Cała aplikacja przesuwa się wtedy trochę w dół, więc pasek niczego nie zasłania; przy otwartym oknie na telefonie jest jego pierwszym wierszem. Eksport PDF przerwiesz przyciskiem **Anuluj**. Miniatury stron dużego projektu rysują się w tle (cienki pasek w panelu Strony) — możesz w tym czasie normalnie pracować.

![Pasek postępu przy eksporcie PDF](https://makietka.app/img/instrukcja/k-postep.png)

## 29. Skróty klawiszowe

### 29.1 Lista skrótów

Na Macu zamiast `Ctrl` naciśnij `⌘`. W edytorze tę listę pokaże klawisz `?`. W trakcie pisania tekstu działają tylko skróty z grupy „Tekst”.

`Ctrl`+`K` otwiera paletę poleceń: wpisz kilka liter nazwy polecenia i naciśnij `Enter`.

#### Edycja

| Klawisze | Działanie |
|---|---|
| `Ctrl` + `Z` | Cofnij (zmiany na stronach, w układzie stron, sekcjach, wzorcach, stylach i danych) |
| `Ctrl` + `Shift` + `Z` | Ponów |
| `Ctrl` + `C` | Kopiuj |
| `Ctrl` + `X` | Wytnij |
| `Ctrl` + `V` | Wklej: element skopiowany w aplikacji (na innej stronie – w to samo miejsce) albo obraz ze schowka systemu – zrzut ekranu, skopiowany plik, kod SVG |
| `Ctrl` + `D` | Duplikuj |
| `Delete` | Usuń |
| `Ctrl` + `F` | Znajdź w tekstach projektu |
| `Ctrl` + `H` | Znajdź i zamień |
| `Ctrl` + `Alt` + `C` | Kopiuj wygląd zaznaczonego elementu (poza pisaniem tekstu) |
| `Ctrl` + `Alt` + `V` | Nałóż skopiowany wygląd na zaznaczenie |
| `Ctrl` + `S` | Zapisz od razu (zapis i tak jest automatyczny) |

#### Zaznaczanie

| Klawisze | Działanie |
|---|---|
| `Ctrl` + `A` | Zaznacz wszystko na stronie (w otwartej grupie: jej elementy) |
| `Esc` | Odznacz (w otwartej grupie: wróć do całej grupy) |
| `Tab` | Następny element |
| `Shift` + `Tab` | Poprzedni element |
| `Enter` | Edytuj zaznaczony tekst |

#### Przesuwanie

| Klawisze | Działanie |
|---|---|
| `Strzałki` | Przesuń o 1 mm |
| `Shift` + `Strzałki` | Przesuń o 10 mm |
| `Alt` + `Strzałki` | Przesuń o 0,1 mm |
| `Shift przy przeciąganiu` | Tylko w poziomie albo w pionie; przy obracaniu – co 15° |
| `Alt przy przeciąganiu` | Przeciągnij kopię, oryginał zostaje |
| `Ctrl przy przeciąganiu` | Bez przyciągania do linii, elementów i siatki |
| `Alt (przytrzymany)` | Pokaż odległości zaznaczonego elementu do sąsiadów i krawędzi strony |

#### Układ

| Klawisze | Działanie |
|---|---|
| `Ctrl` + `G` | Grupuj |
| `Ctrl` + `Shift` + `G` | Rozgrupuj |
| `Ctrl` + `]` | Warstwa wyżej |
| `Ctrl` + `[` | Warstwa niżej |
| `Ctrl` + `Shift` + `]` | Na wierzch |
| `Ctrl` + `Shift` + `[` | Na spód |
| `Ctrl` + `L` | Zablokuj albo odblokuj |

#### Tekst

| Klawisze | Działanie |
|---|---|
| `Ctrl` + `B` | Pogrubienie |
| `Ctrl` + `I` | Kursywa |
| `Ctrl` + `U` | Podkreślenie |
| `Ctrl` + `Shift` + `L` | Wyrównaj do lewej |
| `Ctrl` + `Shift` + `E` | Wyśrodkuj |
| `Ctrl` + `Shift` + `R` | Wyrównaj do prawej |
| `Ctrl` + `Shift` + `J` | Wyjustuj |
| `Ctrl` + `Shift` + `.` | Większa czcionka (o 1 pt) |
| `Ctrl` + `Shift` + `,` | Mniejsza czcionka (o 1 pt) |
| `Ctrl` + `Shift` + `8` | Lista z punktami (włącz / wyłącz) |
| `Ctrl` + `Shift` + `7` | Lista numerowana (włącz / wyłącz) |

#### Wstawianie

| Klawisze | Działanie |
|---|---|
| `T` | Tekst |
| `R` | Prostokąt |
| `E` | Elipsa |
| `L` | Linia |
| `B` | Rysowanie odręczne (włącz / wyłącz; Esc kończy) |
| `N` | Pióro: kształt z punktów i krzywych (włącz / wyłącz; Enter kończy kształt, Esc porzuca) |
| `P` | Wielokąt |
| `I` | Obraz z dysku |

#### Widok

| Klawisze | Działanie |
|---|---|
| `Ctrl` + `+` | Powiększ |
| `Ctrl` + `−` | Pomniejsz |
| `Ctrl` + `0` | Dopasuj do okna |
| `Ctrl` + `1` | Powiększenie 100% |
| `Ctrl` + `kółko myszy` | Powiększanie w miejscu kursora |
| `Spacja` + `przeciąganie` | Przesuwanie widoku („rączka”) |
| `W` | Pokaż albo ukryj linie pomocnicze |
| `Ctrl` + `'` | Pokaż albo ukryj siatkę |
| `Ctrl` + `Shift` + `'` | Przyciąganie do siatki |
| `Shift` + `R` | Pokaż albo ukryj linijki |
| `Shift` + `W` | Podgląd bez edycji |
| `F7` | Właściwości albo Warstwy w prawej kolumnie (komputer) |
| `F8` | Okienko ostrzeżeń |

#### Strony

| Klawisze | Działanie |
|---|---|
| `PageUp` | Poprzednia strona |
| `PageDown` | Następna strona |
| `Ctrl` + `Shift` + `P` | Nowa strona za bieżącą |
| `?` | Ta lista skrótów |

## 30. Słowniczek

### 30.1 Druk i plik dla drukarni

| Pojęcie | Znaczenie |
|---|---|
| **CMYK** | Cztery farby drukarskie: cyjan, magenta, żółty, czarny. Kolory na ekranie (RGB) drukarnia przelicza na CMYK. |
| **Dpi** | Liczba punktów obrazu na cal w rozmiarze druku. Zdjęcie do druku powinno mieć co najmniej 300 dpi. |
| **Impozycja** | Ułożenie stron na arkuszu do druku tak, aby po złożeniu i przycięciu były w dobrej kolejności (np. broszura). |
| **Kolor dodatkowy (Pantone)** | Gotowo zmieszana farba o dokładnym odcieniu, drukowana osobno obok CMYK. |
| **Nadruk (overprint)** | Farba drukowana na farbie pod spodem, bez wycinania jej — ważne przy czarnym tekście i uszlachetnieniach. |
| **PDF/X-4** | Odmiana PDF dla drukarni: osadzone czcionki, zapisany profil kolorów, przezroczystości bez spłaszczania. |
| **Pokrycie farbą** | Suma farb CMYK w jednym miejscu (w %). Zbyt duże (zwykle ponad 300%) sprawia, że farba nie schnie. |
| **Profil kolorów (ICC)** | Opis maszyny i papieru drukarni; przy przeliczaniu na CMYK daje kolory jak najbliższe zamierzonym. |
| **Rozdzielczość** | Zob. Dpi. |
| **Separacje** | Osobne płyty drukarskie dla każdej farby (C, M, Y, K, kolory dodatkowe, uszlachetnienia). |
| **Spad** | Kilka milimetrów za brzegiem strony; tła i zdjęcia wychodzą aż tam, a drukarnia je odcina. |
| **Użytek** | Jeden egzemplarz małej rzeczy (wizytówki, naklejki) na arkuszu drukarskim – na jednym arkuszu mieści się ich wiele. |
| **Wektor** | Rysunek opisany kształtami, a nie pikselami — ostry w każdym powiększeniu (teksty, kształty, PDF wektorowy). |
| **Znaki cięcia** | Kreski w pliku PDF, które pokazują drukarni, gdzie ciąć. |

### 30.2 Wykończenie druku

| Pojęcie | Znaczenie |
|---|---|
| **Biały poddruk** | Warstwa białej farby pod kolorami — potrzebna przy druku na przezroczystym, kolorowym albo metalizowanym podłożu. |
| **Big, bigowanie** | Wgniecenie w kartonie (np. okładki), po którym karton zgina się równo i nie pęka. |
| **Falc (złam)** | Linia, wzdłuż której składa się arkusz (np. ulotkę na trzy); na kartonie poprzedza go big. |
| **Lakier wybiórczy** | Błyszczący lakier tylko na wybranych miejscach strony, np. na tytule. |
| **Perforacja** | Linia drobnych nacięć, po której łatwo oderwać część arkusza, np. kartkę kalendarza. |
| **Tłoczenie** | Wypukły albo wklęsły wzór wyciśnięty w papierze. |
| **Typ sekcji** | Czym sekcja jest w publikacji (blok, okładka, wyklejka, wkładka, ulotka…) – ustala jej format, numerację i miejsce w grzbiecie. |
| **Uszlachetnienie** | Dodatkowe wykończenie druku: lakier, złocenie (folia), tłoczenie, biały poddruk. |
| **Wykrojnik** | Kształt, po którym drukarnia wycina i biguje arkusz (koperta, pudełko, naklejka); w PDF osobny kolor CutContour. |
| **Złocenie (folia)** | Błyszcząca folia (złota, srebrna, kolorowa) przenoszona na papier w wybranych miejscach. |

### 30.3 Papier i oprawa

| Pojęcie | Znaczenie |
|---|---|
| **Blok (książki)** | Wszystkie kartki środka książki razem, bez okładki. |
| **Broszura** | Kilka arkuszy złożonych na pół i zszytych w grzbiecie; strony trzeba na arkuszach odpowiednio ułożyć (impozycja). |
| **Format** | Wymiary strony po przycięciu, np. A5 = 148 × 210 mm. |
| **Gramatura** | Grubość papieru podawana jako masa metra kwadratowego (g/m²) — od niej zależy m.in. szerokość grzbietu. |
| **Grzbiet** | Część okładki między przodem a tyłem; jego szerokość zależy od liczby stron i papieru. W rozkładówce — miejsce zszycia. |
| **Kapitałka** | Pasek tkaniny na górze i dole grzbietu bloku w twardej oprawie. |
| **Obwoluta** | Papierowa okładka zakładana na twardą oprawę, z dwoma skrzydełkami zawiniętymi do środka (rozdział „10.11 Sekcje specjalne: obwoluta, ulotka, kalendarze, wykrojniki, użytki”). |
| **Oprawa** | Sposób połączenia kartek: zeszytowa (zszywki), klejona (miękka okładka), twarda, na spirali. |
| **Rozkładówka** | Lewa i prawa strona obok siebie, jak w otwartej książce. |
| **Składka** | Arkusz złożony w kilka kartek — książkę szyje się ze składek po 4, 8, 16 albo 32 strony. |
| **Skrzydełko** | Część obwoluty albo okładki zawinięta do środka za płytę okładki. |
| **Tasiemka (zakładka)** | Wąska wstążka wklejona w grzbiet twardej oprawy, do zaznaczania miejsca w książce. |
| **Wkładka** | Kartki na innym papierze wszyte w środek książki, np. zdjęcia na kredzie – bez numerów stron. |
| **Wyklejka** | Arkusz łączący blok książki z twardą okładką: połowa przyklejona do wnętrza okładki, połowa to pierwsza (albo ostatnia) luźna kartka. |

### 30.4 Tekst i typografia

| Pojęcie | Znaczenie |
|---|---|
| **Interlinia** | Odległość między kolejnymi wierszami tekstu. |
| **Justowanie** | Wyrównanie tekstu do obu krawędzi ramki — wiersze mają równą długość. |
| **Linia bazowa** | Niewidoczna linia, na której „stoją” litery. Siatka linii bazowych wyrównuje wiersze w sąsiednich kolumnach i na stronach. |
| **Margines** | Pas przy brzegu strony, w którym nie stawia się tekstu. |
| **Styl** | Zapisany wygląd tekstu, zmieniany naraz we wszystkich tekstach. |
| **Wdowa i sierota** | Pojedynczy wiersz akapitu, który został sam na końcu albo na początku kolumny lub strony. |
| **Żywa pagina** | Tekst u góry albo dołu strony powtarzany na wielu stronach, np. tytuł rozdziału. |

### 30.5 Edycja i narzędzia

| Pojęcie | Znaczenie |
|---|---|
| **Element** | Wszystko, co stoi na stronie: tekst, kształt, linia, obraz, tabela, grupa. |
| **Gradient (przejście)** | Płynne przejście między kolorami w wypełnieniu, także do przezroczystości. |
| **Kadrowanie** | Wybór części zdjęcia, która jest widoczna w ramce. |
| **Krycie** | Przezroczystość elementu albo koloru: 100% — w pełni widoczny, 0% — niewidoczny. |
| **Makieta** | Projekt publikacji strona po stronie; makieta 3D — podgląd wydrukowanej rzeczy (książki, kalendarza). |
| **Miękkie krawędzie** | Brzeg zdjęcia albo kształtu płynnie przechodzący w przezroczystość. |
| **Prowadnica** | Linia pomocnicza na stronie do wyrównywania elementów; nie drukuje się. |

### 30.6 Projekt i dane

| Pojęcie | Znaczenie |
|---|---|
| **Blok (serii)** | Strona albo kilka sąsiednich stron serii, powielane razem. |
| **Pole** | Nazwa w klamrach, np. `{dzien}`; na gotowej stronie zamienia się w wartość. |
| **Pole dokumentu** | Pole wynikające z projektu: numer strony, sekcja, data. |
| **Sekcja** | Część publikacji z własnym formatem, marginesami i numeracją, np. okładka i środek. |
| **Seria** | Powielanie strony albo bloku dla kolejnych wierszy tabeli. |
| **Tabela danych** | Arkusz w projekcie, z którego biorą się pola i serie — nie mylić z tabelą na stronie. |
| **Wiersz pomijany** | Wiersz `**pomiń**`: zajmuje miejsce w bloku, ale jego strona nie powstaje. |
| **Wzorzec** | Wspólne elementy wielu stron: tło, stopka, numer strony. |

### 30.7 AI

| Pojęcie | Znaczenie |
|---|---|
| **Asystent AI** | Program do rozmowy (np. Claude, ChatGPT), który po podłączeniu łącznika czyta i zmienia Twoje projekty (rozdział „25.1 Co potrafi AI”). |
| **Klucz dla AI** | Uprawnienie dla asystenta: do których projektów ma dostęp, czy może tylko czytać i jak długo jest ważne (rozdział „25.2 Klucz dla AI”). |
| **Łącznik** | Adres z Twoim kluczem, przez który asystent AI pracuje w Twoich projektach. Widać go tylko raz, przy tworzeniu klucza. |
| **Zakres klucza** | Wybrane projekty albo pełny dostęp do wszystkich, także tworzenie i usuwanie projektów. |
