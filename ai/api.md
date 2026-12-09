# Makietka – dostęp dla AI

Asystent AI (Claude, ChatGPT i inne) może czytać i poprawiać **wybrane projekty** Makietki albo **wszystkie projekty konta** (wtedy także tworzyć i usuwać projekty) – równolegle z Tobą. Jego zmiany pojawiają się w otwartym edytorze po chwili, tak jak zmiany z drugiego urządzenia: zmiany różnych elementów łączą się bez pytania, a o ten sam element aplikacja zapyta.

Dokumenty obok: [instrukcja obsługi](https://makietka.app/ai/instrukcja.md), [format projektu](https://makietka.app/ai/format-makietka.md) (model danych, który AI zmienia).

> **Dla asystenta AI:** nie łącz się z bazą z własnej piaskownicy – używaj narzędzi łącznika Makietka. Zacznij od narzędzia `projekty` (projekty w zasięgu klucza), a w narzędziach projektu podawaj `projekt` (id albo nazwa). Projekty czytasz i zmieniasz wyłącznie narzędziami łącznika (`przeglad_projektu`, `czytaj`, `zmien_elementy`…); one działają po stronie Makietki. Jeśli tych narzędzi nie masz, poproś użytkownika o dodanie łącznika (punkt 2) – nie proś o odblokowanie domen ani o zmianę ustawień sieci. Pliki z własnego środowiska wgrywasz narzędziem `wgraj_czesciami`.

## Drogi w skrócie

| Droga | Dla kogo | Jak | Koszt |
|---|---|---|---|
| **Łącznik z logowaniem (OAuth 2.1)** | Claude, ChatGPT i inne klienty MCP | adres `https://api.makietka.app/mcp` bez klucza; klient rejestruje się (DCR), użytkownik loguje się w Makietce i wybiera zakres na stronie zgody (punkt 2) | plan aplikacji AI z własnymi łącznikami |
| **Pełny łącznik z logowaniem** | jw., z rysowaniem obrazów (generuj_obraz, rysuj_kadry) | `https://api.makietka.app/mcp/full` – adres `/mcp` (katalog łączników Claude) nie ma tych dwóch narzędzi (zasady katalogu) | jw. |
| **Łącznik z kluczem w adresie** | klienty MCP bez OAuth, Claude Code, serwer u siebie | `https://api.makietka.app/mcp/sdk_…` (punkt 1–2) | jw. |
| **Zwykłe adresy (GET)** | czaty, które same otwierają dowolne strony | ten sam adres jak strona, narzędzia: `…/n/<narzędzie>?…` (punkt 2) | Makietka nic nie bierze |
| **Kopiuj i wklej** | dowolny czat, także darmowy | Asystent AI w Makietce przygotowuje polecenie, czat odpowiada blokiem `makietka`, Makietka wykonuje (instrukcja 25.6) | nic |
| **Czat w Makietce** | własny klucz API dostawcy | Asystent AI w edytorze rozmawia z dostawcą z przeglądarki; klucze zaszyfrowane hasłem do kluczy (instrukcja 25.6) | płatne u dostawcy |

Wszystkie drogi używają tych samych narzędzi (jeden rdzeń) i tych samych uprawnień klucza: projekty (wybrane albo pełny dostęp), czytanie albo zmiany, a przy zmianach osobno strony, wzorce i style, tabele i serie, obrazy, eksport – pilnowane w bazie (punkt 1, Bezpieczeństwo). W czacie Makietki usunięcia i duże zmiany czekają na zgodę użytkownika.

## 1. Klucz i adres łącznika

Klucz należy do **konta**, nie do jednego projektu.

1. **Ustawienia konta → Sztuczna inteligencja**.
2. Wpisz, dla kogo jest klucz (np. „Claude – kalendarze”), wybierz **Czyta i zmienia** albo **Tylko czyta**, ważność (1, 7, 30, 90 dni, rok albo bez terminu) i zakres:
   - **Wybrane projekty** – zaznaczasz projekty (własne i udostępnione Ci przez innych); listę zmienisz potem bez zmiany adresu,
   - **Pełny dostęp** – wszystkie projekty konta, także te, które dojdą później; klucz, który czyta i zmienia, może wtedy **tworzyć i usuwać** projekty.
3. **Utwórz klucz**. Okno pokazuje **adres łącznika** z kluczem w środku:
   `https://api.makietka.app/mcp/sdk_…` – skopiuj go od razu, widać go **tylko raz**.
4. Lista **Klucze konta** pokazuje zakres, ważność i ostatnie użycie. **Zmień zakres** dodaje i usuwa projekty (albo przełącza na pełny dostęp) – adres łącznika się nie zmienia. **Odbierz** wyłącza klucz (i adres) od razu.

AI dostaje co najwyżej Twoje uprawnienia: w projekcie, który ktoś Ci udostępnił do oglądania, klucz tylko czyta; gdy właściciel odbierze Ci dostęp, klucz traci go od razu.

Łącznik to serwer MCP działający po stronie Makietki. Claude i ChatGPT łączą się z nim **ze swoich serwerów**, więc niczego nie instalujesz i niczego nie odblokowujesz – ani na komputerze, ani w ustawieniach AI.

### Bezpieczeństwo

- Adres z kluczem trafia do firmy, która prowadzi AI (Anthropic, OpenAI…). Dlatego daj kluczowi **najwęższy zakres**, jaki wystarczy: wybrane projekty zamiast pełnego dostępu. Klucz nigdy nie otwiera ustawień konta, hasła, czcionek konta, udostępniania linkiem ani współpracy. Tworzyć i usuwać projekty może tylko klucz z pełnym dostępem, który czyta i zmienia; usunięcie wymaga podania dokładnej nazwy projektu, a usunąć można tylko własny projekt (nie udostępniony). Obrazy klucz do zmian wgrywa z limitami (obraz do 25 MB, pobierany plik do 50 MB, do 150 MB obrazów na projekt czekających na przeniesienie na konto).
- Klucz do zmian może mieć **węższe uprawnienia** (Edytuj przy kluczu): bez dodawania, usuwania i przestawiania stron, bez zmian wzorców i stylów, bez tabel i serii, bez obrazów, bez plików PDF/PNG. Pilnuje baza – narzędzie zwraca wtedy błąd „Ten klucz nie pozwala …” z informacją, gdzie właściciel konta może to zmienić.
- Daj **najkrótszą ważność**, jaka wystarczy, i **odbierz** klucz, gdy praca się skończy. Do samego przeglądania wybierz **Tylko czyta**. Nie wklejaj adresu łącznika w miejsca, które widzą inni.
- W bazie leży tylko skrót klucza (z solą) – klucza nie da się z niej odczytać ani pokazać ponownie, także administratorom Makietki. Zgubiony klucz odbierz i utwórz nowy.
- Klucze API dostawców wklejane w czacie Makietki są szyfrowane w przeglądarce hasłem do kluczy, które zna tylko użytkownik (PBKDF2-SHA256, AES-GCM 256); na koncie leży wyłącznie szyfrogram.
- Po 10 złych próbach klucz blokuje się na kwadrans; jeden klucz może wykonać do 120 zapytań na minutę; konto może mieć do 20 aktywnych kluczy.
- Każdy zapis przechodzi kontrolę spójności (sekcje, wzorce, serie, tabele, obrazy). Niespójna zmiana jest odrzucana z opisem, co poprawić – nie psuje projektu.
- Zmiany AI to zwykłe zmiany projektu: **Cofnij** w edytorze ich nie zdejmuje (jak zmian z innego urządzenia), ale możesz je poprawić ręcznie; przed dużymi zmianami zrób **Eksport** (kopia zapasowa).

## 2. Dodanie łącznika

### Claude (claude.ai, aplikacja na komputer i telefon)

1. **Dostosuj → Łączniki** (Customize → Connectors) → **+** → **Dodaj własny łącznik** (Add custom connector).
2. Nazwa: `Makietka`, adres: wklej adres łącznika. Logowanie: **bez logowania** (No sign-in). **Dodaj**.
3. W rozmowie włącz łącznik Makietka (menu **+** → Łączniki) i napisz np. „Przejrzyj mój projekt w Makietce i popraw literówki w tytułach”.

Własne łączniki są dostępne w planie darmowym (jeden) i płatnych. W planach Team i Enterprise łącznik może najpierw dodać właściciel organizacji. Usunięcie: Dostosuj → Łączniki → Makietka → Usuń (i odebranie klucza w aplikacji).

### ChatGPT

1. Wejdź na **chatgpt.com/plugins** → **+** → **Add custom MCP server**.
2. Wklej adres łącznika, uwierzytelnianie: **No Authentication**, potwierdź („I understand and want to continue”) i utwórz.
3. W rozmowie wybierz Makietkę i napisz, co zmienić.

Jeśli tej opcji nie widać, włącz tryb dewelopera: **Ustawienia → Aplikacje → Zaawansowane** (Settings → Apps → Advanced settings → Developer mode). Dostępność zależy od planu ChatGPT.

### Claude Code

```sh
claude mcp add --transport http makietka https://api.makietka.app/mcp/sdk_…
```

Sprawdzenie: `claude mcp list`. Usunięcie: `claude mcp remove makietka`.

### Inne programy z MCP

Każdy klient MCP obsługujący transport **Streamable HTTP** podłącza się tym samym adresem. Klucz można też podać nagłówkiem `Authorization: Bearer sdk_…` (wtedy adres bez klucza: `https://api.makietka.app/mcp`). Łącznik jest bezstanowy, odpowiada JSON-em; obsługuje protokół 2026-07-28 oraz starsze wersje z `initialize` (2025-03-26 … 2025-11-25).

### Logowanie OAuth 2.1 (bez klucza w adresie)

Łącznik obsługuje logowanie: adres `https://api.makietka.app/mcp` bez klucza odpowiada 401 z `WWW-Authenticate: Bearer resource_metadata=…`. Opisy: `/.well-known/oauth-protected-resource/mcp` (RFC 9728) i `/.well-known/oauth-authorization-server` (RFC 8414). Rejestracja klienta (RFC 7591): `POST /mcp/oauth/register` z `client_name` i `redirect_uris` (https albo http://localhost) → `client_id`. Autoryzacja: `GET /mcp/oauth/authorize?response_type=code&client_id=…&redirect_uri=…&code_challenge=…&code_challenge_method=S256&state=…` – użytkownik loguje się w Makietce i na stronie zgody wybiera projekty, rolę i ważność. Token: `POST /mcp/oauth/token` (`grant_type=authorization_code`, `code`, `code_verifier`, `client_id`, `redirect_uri`) → `{ access_token, token_type: "Bearer", expires_in }`. Kod działa raz i 5 minut; token to klucz dostępu AI (widoczny i do odebrania w ustawieniach konta). Klient publiczny – bez sekretu, tylko PKCE S256.

### AI bez łącznika: zwykłe adresy (GET)

Ten sam adres łącznika otwarty zwykłym GET (bez `Accept: text/event-stream`) zwraca **czysty tekst**: zasady, szybkie linki i wszystkie narzędzia z parametrami. Narzędzie wywołuje się adresem `https://api.makietka.app/mcp/sdk_…/n/<narzędzie>?parametr=wartość` – liczby, `true`/`false` i JSON (obiekty, listy) są rozpoznawane, cały obiekt parametrów można podać jako `?json=<JSON zakodowany w adresie>`. Odpowiedź zaczyna się od `WYNIK narzędzia …` albo `BŁĄD narzędzia …`. Uprawnienia jak w łączniku (klucz tylko do odczytu nic nie zmieni). Dla czatów, które umieją otwierać strony, a nie mają łączników MCP; gdy czat nie otwiera adresów, które sam zbuduje – w Makietce jest tryb „kopiuj i wklej” (instrukcja 25.6).

### Dla zaawansowanych: serwer u siebie (stdio)

Gdy wolisz uruchamiać serwer na własnym komputerze (np. Claude Desktop przez plik konfiguracji): pobierz [makietka-mcp.mjs](https://makietka.app/ai/mcp/makietka-mcp.mjs) (jeden plik, Node.js 18+, nic do instalowania) i dopisz w **Ustawienia → Programista → Edytuj konfigurację**:

```json
{
  "mcpServers": {
    "makietka": {
      "command": "node",
      "args": ["/Users/ty/Documents/makietka-mcp.mjs"],
      "env": { "MAKIETKA_KLUCZ": "sdk_…" }
    }
  }
}
```

Ma te same narzędzia co łącznik (wspólny kod). Działa tylko tam, gdzie program ma dostęp do internetu.

### Funkcje bazy wprost (dla programistów)

Własne programy mogą wołać funkcje bazy `ai_*` (punkt 4) z kluczem `sdk_…` jako `p_klucz` – opis [openapi.json](https://makietka.app/ai/openapi.json). Własne GPT w ChatGPT nie są już wspierane (OpenAI je wycofuje) – zamiast nich łącznik albo „kopiuj i wklej”.

## 3. Narzędzia łącznika

Każde narzędzie projektu ma parametr `projekt` (id albo nazwa z listy `projekty`); gdy klucz obejmuje jeden projekt, można go pominąć.

| Narzędzie | Co robi |
|---|---|
| `projekty` | lista projektów w zasięgu klucza: id, nazwa, Twój czy udostępniony (przez kogo), czy AI może go zmieniać, ostatnia zmiana; zakres klucza |
| `nowy_projekt` | nowy, pusty projekt jak „Nowy projekt” w aplikacji: nazwa, format (A4, A5, A6, B5, Kwadrat albo własny w mm), orientacja, pojedyncze strony albo rozkładówki, spad, marginesy – tylko klucz z pełnym dostępem |
| `kopiuj_projekt` | kopia całego projektu (strony, dane, obrazy) jak „Duplikuj” w aplikacji; nazwa opcjonalna – tylko klucz z pełnym dostępem i własny projekt |
| `usun_projekt` | usuwa własny projekt konta; `potwierdz` – dokładna nazwa projektu – tylko klucz z pełnym dostępem |
| `przeglad_projektu` | krótki opis: sekcje, strony z elementami (id, rodzaj, początek tekstu), wzorce, style, tabele, serie, obrazy |
| `czytaj` | pełny JSON strony, wzorca, sekcji, stylu, tabeli, serii, widoku albo całego projektu |
| `zmien_elementy` | zmienia pola elementów (po id) na stronie albo we wzorcu; `null` usuwa pole |
| `dodaj_elementy`, `usun_elementy`, `kolejnosc_elementow` | elementy dowolnego rodzaju: tekst (z formatowaniem fragmentów), kształty, linie, ścieżki, obrazy z wgranych plików i z danych, tabela, `z_danych`, łańcuchy ramek |
| `wyrownaj_elementy`, `rozmiesc_elementy` | wyrównanie elementów (lewo, środek, prawo, góra, środek w pionie, dół – do skrajnego z elementów albo do strony) i równe odstępy poziomo albo pionowo (albo stały odstęp w mm) |
| `dodaj_strone`, `zmien_strone`, `usun_strony`, `kolejnosc_stron` | strony: sekcja, wzorce, seria, tło, kolejność |
| `kopiuj_strone` | kopia strony z elementami (nowe id), do 50 kopii, za oryginałem albo za wskazaną stroną |
| `udostepnij_link` | link do podglądu projektu (jak Udostępnij w aplikacji; projekt z kilkoma linkami – pierwszy z nich, bez linków – nowy), opcjonalnie `haslo` (od 4 znaków) i `wazny_do` (RRRR-MM-DD); wymaga `zgoda_uzytkownika: true` – AI musi najpierw zapytać; robi otwarta aplikacja |
| `generuj_obraz` | obraz z opisu kluczem Gemini użytkownika, do ramki (`element`) albo na stronę (`gdzie`); `jakosc`, `proporcja`, `popraw`; robi otwarta aplikacja, kosztuje (miesięczny limit) |
| `rysuj_kadry` | obrazy do kadrów strony komiksu (`strona`, opcjonalnie `kadry`, `jakosc`); robi otwarta aplikacja w edytorze |
| `ustaw_dymki` | dymki z tabeli scenariusza na stronach komiksu (`kolumna` – inna wersja językowa); robi otwarta aplikacja |
| `biblioteka` | katalog Biblioteki (bez projektu): bez parametrów – kategorie; `szukaj` – elementy pasujące do słów; `kategoria` – elementy kategorii |
| `wstaw_z_biblioteki` | element Biblioteki (`kategoria`, `element`) na stronę `gdzie`, opcjonalnie `x`, `y` – środek w mm strony; robi otwarta aplikacja, wynik: id nowego elementu, położenie i rozmiar |
| `cofnij_zmiany_ai` | cofa ostatnią serię zmian AI (zapisy w odstępach do 15 minut): strony usunięte wracają, dodane znikają; `sprawdz: true` – tylko informacja, co zostanie cofnięte (od–do, liczba zapisów, liczba późniejszych zmian); cofać tylko na prośbę użytkownika |
| `czcionki` | czcionki do użycia w projekcie (pole fontFamily): wbudowane, pogrupowane, z informacją o pogrubieniu i kursywie, oraz wgrane do projektu |
| `zmien_tabele` | tabela danych bez usuwania: komórki, nowe kolumny i kolejność, dopisane wiersze (także `[pomiń]`), listy dozwolonych wartości; nowa tabela |
| `usun_z_tabeli` | usuwa wiersze (`usun_wiersze`), kolumny z wartościami (`usun_kolumny`) albo zastępuje wszystkie wiersze (`wiersze`) – narzędzie niszczące |
| `zmien_czesc` | ogólna zmiana jednej sekcji, wzorca, stylu, tabeli albo serii (nowa albo zmiana). Zmiana stylu przepisuje go do tekstów, które go używają – jak w aplikacji |
| `usun_czesc` | usuwa jedną sekcję, wzorzec, styl, tabelę albo serię; usunięty styl odpina się od tekstów – narzędzie niszczące |
| `zmien_projekt` | ogólny zapis kilku części naraz (dla zmian, których inne narzędzia nie obejmują) |
| `nazwa_projektu` | nowa nazwa |
| `komentarze` | komentarze osób na stronach: wątki z numerem pinezki, stroną, elementem albo miejscem (mm), autorem, stanem i odpowiedziami; domyślnie nierozwiązane (`wszystkie: true` – wszystkie) |
| `skomentuj`, `odpowiedz`, `rozwiaz_komentarz` | nowy wątek przy elemencie albo w miejscu strony (`@nazwa` wspomina osobę z projektu), odpowiedź w wątku (`rozwiaz: true` zamyka go), rozwiązanie albo ponowne otwarcie. Komentarze nie zmieniają projektu – działają też z kluczem tylko do czytania; podpisem jest opis klucza |
| `obrazy_projektu` | lista obrazów projektu (id, nazwa z rozszerzeniem, wymiary, gdzie użyty: strony, wzorce, dane albo „nieużywany”) i powtórzenia (kopie tego samego pliku, powtórzone nazwy) – to samo co okno „Obrazy projektu” |
| `wgraj_obraz` | wgrywa obraz albo archiwum ZIP z obrazami: z adresu https (także link udostępniania z Dysku Google albo Dropboxa), z kodu SVG, z małego pliku w base64, z załączników rozmowy w ChatGPT (`pliki_z_czatu`), a w serwerze u siebie – z pliku albo folderu na dysku. Ten sam plik drugi raz nie wchodzi, zajęta nazwa dostaje „(2)”; `zastap` – podmiana; `wstaw` – od razu na stronę |
| `wstaw_obraz` | pojedynczy obraz z projektu na stronę albo do wzorca (mm; bez rozmiaru 60% strony; ramka „zmieść” albo „wypełnij” z przycięciem) – jak „Obraz → Wybierz z obrazów projektu” |
| `zmien_nazwe_obrazu` | nowa nazwa (wolna, z rozszerzeniem); elementy dalej pokazują obraz, komórki tabel z tą nazwą dostają nową |
| `podmien_obraz` | nowy plik w miejsce obrazu (także użytego) – wszystkie elementy i dane pokazują od razu nowy, stary plik znika |
| `usun_obrazy` | usuwa tylko nieużywane obrazy (albo wszystkie nieużywane); o użytych mówi, gdzie są – te wymienia się przez `podmien_obraz` |
| `uporzadkuj_obrazy` | jak „Uporządkuj” w oknie obrazów: kopie tego samego pliku w jeden obraz, powtórzone nazwy z dopiskiem „(2)” |
| `link_do_wgrywania` | link do aplikacji, który otwiera projekt od razu z oknem „Obrazy projektu” (`…/#/p/<projekt>/obrazy`) – dla zdjęć, które masz u siebie |
| `wgraj_czesciami` | wgrywa plik ze środowiska AI kawałkami base64 (start → czesc → koniec), składany po stronie łącznika – bez dostępu sieci; `zastap` podmienia użyty obraz |
| `adres_do_wysylki` | adres `POST …/obraz` z kluczem – dla własnych skryptów i środowisk, które łączą się z bazą |
| `eksport_pdf` | plik PDF: `zakres` (wszystko / sekcja / strony `od`–`do`), `przeznaczenie` (drukarnia – spad i znaki cięcia; ekran – zakładki i linki), `rodzaj` (wektor / obraz), `dpi`, `cmyk`, `pdfx` (fogra39 / fogra47), `uklad` (zwykly, broszura, skladki, dwie, cztery), `format_arkusza`, `skladka`. Plik rysuje aplikacja w przeglądarce użytkownika: narzędzie składa zlecenie, otwarta aplikacja konta klucza robi plik, a narzędzie czeka do ok. 45 s i zwraca link do pobrania (bez logowania, 7 dni) z uwagami z kontroli. Bez otwartej aplikacji – link do aplikacji (`…/#/p/<projekt>/eksport/<zlecenie>`), po którego otwarciu plik robi się sam. Także z kluczem tylko do czytania |
| `eksport_png` | obraz PNG jednej strony (`strona`, `egzemplarz` z serii, `dpi` 72–600) – tak samo jak `eksport_pdf` |
| `stan_eksportu` | stan zlecenia (`zlecenie`): czeka, w toku, gotowe z linkiem do pobrania albo błąd |
| `kontrola` | szybka kontrola: nieznane pola `{…}`, brakujące albo niejednoznaczne pliki obrazów z danych (rozszerzenie się liczy: `a.jpg` ≠ `a.png`; nazwa bez rozszerzenia działa tylko przy jednym pasującym pliku), elementy poza stroną – i pełne „Sprawdź przed drukiem” tym samym kodem co aplikacja (przeglądarka serwera): teksty po podstawieniu danych na każdej stronie serii, marginesy, spad, dpi, polskie zasady, wątki tekstu (przepełnienie, podzielone akapity). `szybka: true` – tylko szybkie uwagi |
| `przelej_watek` | przelewa tekst połączonych ramek (`watek`, bez – wszystkie) jak edytor i zapisuje podział (brak czcionki projektu w usłudze składu – błąd „BRAK CZCIONKI”, nic nie zapisane; podgląd i teksty strony – ostrzeżenie); raport: pierwsze i ostatnie słowa ramek, czy tekst się mieści, podzielone akapity. `sucho: true` – tylko raport. Zmiany tekstu, stylów i wymiarów ramek wątku przelewają się same przy każdym narzędziu zmiany (raport w odpowiedzi) |
| `podglad_strony` | obraz PNG strony wprost w odpowiedzi (`strona`, `egzemplarz` z serii, `szerokosc` 200–1600 px) – bez otwartej aplikacji |
| `teksty_strony` | lekki odczyt ramek tekstu strony (albo `element`) po złożeniu: tekst, liczba wierszy, czy się mieści, wysokość treści, wątek |
| `opis_formatu` | ten sam opis modelu co [format-makietka.md](https://makietka.app/ai/format-makietka.md) |

Każda zmiana działa tak: pobierz projekt → zmień → zapisz z numerem wersji. Jeśli w międzyczasie zmieniłeś coś w edytorze, baza odmawia, a łącznik pobiera projekt na nowo i nanosi zmianę jeszcze raz.

### Jak przekazać AI zdjęcia

Łącznik przyjmuje od AI tylko tekst. Zdjęcie, które masz u siebie, musi więc dojść do Makietki inną drogą – którą, zależy od aplikacji AI:

| Gdzie pracujesz | Zdjęcia z rozmowy | Zdjęcia z folderu na komputerze | Co trzeba ustawić |
|---|---|---|---|
| **ChatGPT** | wchodzą wprost – ChatGPT sam podaje je łącznikowi | wrzuć je do rozmowy albo przez link do wgrania | nic poza łącznikiem |
| **Claude** (claude.ai, aplikacja, Cowork) | AI wgrywa je samo przez łącznik, kawałkami (`wgraj_czesciami`) – grafiki do kilkuset KB | z miejsca roboczego – tak samo | nic poza łącznikiem |
| **Claude Desktop z rozszerzeniem Makietka** albo **Claude Code** | – | AI czyta pliki, foldery i ZIP-y z dysku samo, dowolnej wielkości (wystarczy ścieżka z miejsca roboczego, np. `grafiki/zdjecia.zip`) | instalacja rozszerzenia |
| **Każda aplikacja, bez ustawień** | przez **link do wgrania** | przez **link do wgrania** | nic |

Wielkość nie gra roli: jeden obraz do 25 MB, plik albo ZIP do 50 MB, ZIP do 100 obrazów. Łącznik sam dzieli duże pliki na kawałki.

#### 1. Link do wgrania – działa zawsze

AI wywołuje `link_do_wgrywania` i daje Ci link. Otwiera on ten projekt od razu z oknem **Obrazy projektu** – wrzucasz tam zdjęcia albo ZIP, a AI widzi je w `obrazy_projektu` i działa dalej. AI ma to proponować samo, zamiast mówić, że do Twoich plików nie sięga.

#### 2. ChatGPT – zdjęcia z rozmowy wprost

Narzędzie `wgraj_obraz` ma pole `pliki_z_czatu`, zgłoszone ChatGPT przez `_meta["openai/fileParams"]`. ChatGPT wpisuje tam zdjęcia i ZIP-y wrzucone do rozmowy (`{ download_url, file_id, mime_type, file_name }`), a łącznik pobiera je sam z tymczasowego adresu.

#### 3. Claude – wgrywanie kawałkami przez łącznik

Claude nie przekazuje łącznikom plików, a jego środowisko nie łączy się z bazą. Pliki z rozmowy i z miejsca roboczego wgrywa więc narzędziem `wgraj_czesciami`: dzieli plik u siebie na kawałki (zwykle po 48 KB), wysyła je jako base64 w kolejnych wywołaniach, a łącznik składa je po swojej stronie i sprawdza skrót SHA-256. Działa bez żadnych ustawień. Każdy bajt przechodzi przez rozmowę, więc to droga dla grafik do kilkuset KB – duże zdjęcia szybciej przejdą przez link do wgrania albo rozszerzenie.

#### 4. Claude Desktop z rozszerzeniem – pliki i foldery z dysku

W Claude Desktop z rozszerzeniem Makietka ([pobierz makietka.mcpb](https://makietka.app/ai/mcp/makietka.mcpb) i otwórz w Claude Desktop) albo w Claude Code z serwerem u siebie AI czyta pliki z dysku, dowolnej wielkości: „wgraj obrazy z folderu ~/Pulpit/Kalendarz”. Wystarczy też ścieżka z miejsca roboczego AI (`grafiki/zdjecia.zip`) – rozszerzenie samo znajdzie taki plik w Twoim folderze domowym.

#### 5. Link z Dysku Google albo Dropboxa

Udostępnij plik (albo ZIP) „każdemu, kto ma link” i podaj link AI. Dropbox oddaje też cały folder jako ZIP. Folderu z Dysku Google łącznik nie pobierze – spakuj go do ZIP-a.

#### 6. Rysunki i małe pliki

Rysunki SVG (ozdobniki, ikony, ramki) AI pisze samo (`svg`). Małe obrazy, do ok. 200 kB, może przekazać jako `dane_base64`. Większych nie przepisuje na base64: zdjęcie 5 MB to miliony tokenów – rozmowa skończyłaby się przed jednym zdjęciem.

#### Wymiana zdjęć, które są już na stronach

Obraz, który jest użyty na stronie, we wzorcu albo w danych, nie daje się usunąć – zostałyby puste ramki. Wymienia się go jednym krokiem: `podmien_obraz` (albo `zastap` w `wgraj_obraz` i w wysyłce wprost) wgrywa nowy plik w jego miejsce – wszystkie strony, wzorce i dane pokazują od razu nowy, a stary plik znika. Nie trzeba przepinać stron ani osobno usuwać. To samo robi `zastap` w `wgraj_czesciami`, a w oknie „Obrazy projektu” – „Zastąp” z zaznaczonym „Tak samo dla pozostałych plików o powtórzonych nazwach”.

#### Wysyłka wprost – dla programistów

Własny skrypt (albo AI w środowisku, które łączy się z bazą) wysyła plik jako treść żądania `POST` na adres łącznika z dopiskiem `/obraz` (pełny adres z kluczem podaje narzędzie `adres_do_wysylki`):

```
curl -X POST --data-binary @zdjecia.zip \
  "https://api.makietka.app/mcp/sdk_…/obraz?projekt=<id projektu>&nazwa=zdjecia.zip"
```

```python
import requests
with open("styczen.jpg", "rb") as f:
    r = requests.post("https://api.makietka.app/mcp/sdk_…/obraz",
                      params={"projekt": "<id projektu>", "nazwa": "styczen.jpg"}, data=f.read())
print(r.json())  # {"wgrane": [{"nazwa": "styczen.jpg", "id": "z_ai…", "szer": 4000, "wys": 3000, "byl": false}], "opis": "…"}
```

Parametry: `nazwa` (z rozszerzeniem), opcjonalnie `zastap` (id albo nazwa obrazu do podmiany). Odpowiedź JSON: `wgrane` albo `blad`. Zasady i limity jak w `wgraj_obraz`. Obraz ponad 512 KB łącznik wysyła do bazy w kawałkach (`ai_wgraj_poczatek` niżej).

## 4. Funkcje bazy (dla programistów)

Adres: `https://api.makietka.app/rest/v1/rpc/<funkcja>`, `POST`, nagłówek `apikey` z publicznym kluczem bazy, treść JSON. Błędy klucza i spójności wracają jako `{"blad": "…", "szczegoly": [...]}` z kodem 200.

**Projekt w kluczu.** Funkcje projektu (`ai_projekt`, `ai_zapisz`, `ai_wgraj_*`, `ai_zmien_obrazy`) dostają projekt w samym parametrze `p_klucz`: klucz, ukośnik i id projektu – `"sdk_…/<uuid projektu>"`. Sam klucz (bez ukośnika) działa, gdy obejmuje dokładnie jeden projekt.

### `ai_projekty`, `ai_nowy_projekt`, `ai_usun_projekt` – projekty konta

`ai_projekty(p_klucz)` → `{"dostep": {"rola", "zakres", "opis", "wazny_do", "tworzenie"}, "projekty": [{"id", "nazwa", "zmieniono", "wersja", "wlasciciel", "moja_rola", "rola"}]}` (`wazny_do` null – bez terminu; `rola` – co może AI w tym projekcie). `ai_nowy_projekt(p_klucz, p_id, p_nazwa, p_dane, p_strony)` – nowy projekt (uuid `p_id`, `p_dane` bez stron, `p_strony` – pełne strony) → `{"id", "nazwa", "wersja"}`. `ai_usun_projekt(p_klucz, p_projekt, p_potwierdz)` – `p_potwierdz` to dokładna nazwa projektu → `{"usunieto", "nazwa"}`. `ai_kopiuj_projekt(p_klucz, p_projekt, p_nowy, p_nazwa)` – kopia własnego projektu pod uuid `p_nowy` → `{"id", "nazwa", "stron", "obrazy", "obrazy_ai"}`. Wszystkie trzy tylko dla klucza z pełnym dostępem, który czyta i zmienia.

`ai_cofnij_zmiany(p_klucz, p_tylko_sprawdz)` – seria zmian AI projektu z klucza: przy `p_tylko_sprawdz` → `{"od", "do", "zapisow", "pozniej"}` albo `{"brak": true}`; bez – cofnięcie → `{"ok", "od", "do", "zapisow", "pozniej", "strony", "wersja"}`. Klucz, który czyta i zmienia.

`ai_zlec_zadanie(p_klucz, p_rodzaj, p_ustawienia)` – zadanie dla otwartej aplikacji: `link`, `obraz`, `kadry`, `dymki`, `biblioteka` (klucz czyta i zmienia) → zlecenie jak z `ai_zlec_eksport`; stan: `ai_stan_eksportu`, wynik w polu `wynik` (`link`: `{"adres", "haslo", "wazny_do"}`; pozostałe: `{"opis"}`).

### `ai_projekt` – odczyt

Treść: `{"p_klucz": "sdk_…/<id projektu>"}`. Wynik: `{"dostep": {"rola", "opis", "wazny_do"}, "wersja": 12, "projekt": {…}}`. Projekt ma strony w środku (`strony` – lista obiektów stron w kolejności), a `zasoby` tylko z opisem (bez treści plików): `{"z_ab12": {"nazwa": "las.jpg", "typ": "image/jpeg", "szer": 4000, "wys": 3000, "rozmiar": 2345678, "skrot": "…"}}` (wymiary w pikselach, rozmiar w bajtach, `skrot` – SHA-256 treści; starsze obrazy mogą nie mieć wymiarów ani skrótu).

### `ai_zapisz` – zapis

Treść: `{"p_klucz": "sdk_…", "p_znana_wersja": 12, "p_zmiany": {…}}`. Części w `p_zmiany` (każda opcjonalna):

| Część | Znaczenie |
|---|---|
| `nazwa` | nazwa projektu |
| `sekcje`, `wzorce`, `style`, `tabele`, `serie` | **pełne** listy – zastępują dotychczasowe |
| `widok` | ustawienia widoku |
| `strony` | pełne obiekty stron **nowych albo zmienionych** (pozostałe zostają); nowe trafiają na koniec |
| `usun_strony` | lista id stron do usunięcia |
| `kolejnosc_stron` | nowa kolejność: każda strona dokładnie raz |

Wynik: `{"wersja": 13, "strony_zapisane": 1}`; przy nieaktualnej wersji `{"konflikt": true, "wersja": 13, "blad": "…"}` – pobierz projekt na nowo. Zmiana stylu w `style` nie przepisuje się sama do tekstów (robi to łącznik); przy zapisie bezpośrednio zmień też pola tekstów, które mają ten `styl`.

### `ai_wgraj_obraz` – mały obraz do projektu (do 1 MB)

Jedno zapytanie z całym plikiem: tylko do **1 MB**. Większy plik nie zdążyłby się zapisać w limicie czasu jednego zapytania do bazy (sprawdzone na żywo: 2–10 MB przerywane po kilku sekundach) – dla niego są kawałki (niżej) albo wysyłka wprost `POST …/obraz` (łącznik dzieli plik sam). Treść: `{"p_klucz": "sdk_…", "p_nazwa": "las.jpg", "p_typ": "image/jpeg", "p_dane": "<base64>", "p_szer": 4000, "p_wys": 3000, "p_zastap": null}`. Baza sprawdza rodzaj pliku po pierwszych bajtach, liczy skrót SHA-256 i rozmiar. Ten sam plik → `{"id", "nazwa", "byl": true}` (nic nie dodaje). Zajęta nazwa → nazwa z „(2)”. `p_zastap` (id obrazu) → nowy obraz pod tą samą nazwą, elementy przepięte, stary w `zasoby_usuniete`. Plik czeka w tabeli `obrazy_ai`, a w projekcie ma ścieżkę `ai:<id>` – aplikacja właściciela przenosi go przy najbliższym zapisie do folderu plików konta. Wynik: `{"id", "nazwa", "typ", "szer", "wys", "rozmiar", "byl", "nazwa_zmieniona", "zastapiony"?, "wersja"}`.

### `ai_wgraj_poczatek`, `ai_wgraj_czesc`, `ai_wgraj_koniec` – większy obraz w kawałkach (do 25 MB)

1. `ai_wgraj_poczatek`: `{"p_klucz", "p_nazwa", "p_typ", "p_rozmiar": <bajty>, "p_skrot": "<SHA-256 treści, 64 znaki hex>", "p_szer", "p_wys", "p_zastap"}` → `{"wiersz": "<uuid>", "kawalek": 524288, "czesci": n}`. Ten sam plik (po skrócie) → od razu `{"id", "nazwa", "byl": true}` – kawałków nie trzeba wysyłać.
2. `ai_wgraj_czesc`: `{"p_klucz", "p_wiersz", "p_nr": 0…n-1, "p_dane": "<base64 kawałka, najwyżej 512 KB>"}` → `{"ok": true}`. Kawałki w dowolnej kolejności, można je wysyłać równolegle (łącznik: po 3) i powtarzać (powtórzony zastępuje poprzedni).
3. `ai_wgraj_koniec`: `{"p_klucz", "p_wiersz"}` → wynik jak z `ai_wgraj_obraz`. Bez kompletu: `{"blad", "brakujace": [nr…]}` – doślij brakujące i wywołaj koniec jeszcze raz.

Kawałki i koniec nie liczą się do limitu 120 zapytań na minutę (liczy się początek). Baza nie skleja pliku – kawałki czekają osobno, a aplikacja właściciela pobiera je, skleja, sprawdza rozmiar i skrót, i przenosi plik do folderu konta. Niedokończone wgranie znika po dobie.

### `ai_zmien_obrazy` – nowe nazwy i usuwanie

Treść: `{"p_klucz": "sdk_…", "p_kopie": {"z_nowe": {"z": "z_ab12", "nazwa": "styczen.jpg"}}, "p_usun": ["z_ab12"]}`. `p_kopie` dodaje wpis pod nowym id z tym samym plikiem i nową (wolną) nazwą; `p_usun` usuwa wpisy, których nie pokazuje żaden element (najpierw przepnij elementy zwykłym `ai_zapisz`). Tak łącznik zmienia nazwę (kopia → przepięcie elementów i komórek → usunięcie starego) i porządkuje obrazy. Usunięte id trafiają do `zasoby_usuniete`; plik obrazu z folderu konta usuwa potem aplikacja właściciela (funkcja bazy nie może usunąć pliku z magazynu plików).

### `ai_zlec_eksport`, `ai_stan_eksportu` – plik PDF albo PNG zrobiony przez aplikację

`ai_zlec_eksport(p_klucz, p_rodzaj, p_ustawienia)` (`p_rodzaj`: `pdf` albo `png`; `p_ustawienia` – te same pola co w narzędziach `eksport_pdf` / `eksport_png`, `format_arkusza` jako `formatArkusza`) zapisuje zlecenie dla aplikacji konta klucza i zwraca `{id, stan: "czeka", …}`. Najwyżej 5 czekających zleceń i 30 eksportów na godzinę (liczą się tylko pliki PDF i PNG; zadania `ai_zlec_zadanie` nie mają limitu godzinowego – #475). `ai_stan_eksportu(p_klucz, p_id)` → `{stan: czeka | w_toku | gotowe | blad, nazwa, rozmiar, strony, uwagi, blad, wygasa}`, a dla gotowego pliku także `sekret` – link do pobrania: `https://api.makietka.app/eksport/<id>/<sekret>/<nazwa>` (bez logowania, do `wygasa`, 7 dni). Plik robi otwarta aplikacja (przyjmuje zlecenie na żywo); bez niej – `https://makietka.app/#/p/<projekt>/eksport/<id>` otwiera projekt i robi plik.

### Funkcje właściciela (zalogowany użytkownik aplikacji)

`utworz_dostep_ai(p_opis, p_rola, p_dni, p_zakres, p_projekty)` → `{id, klucz, wazny_do}` (`p_dni` null – bez terminu; `p_zakres` `wybrane` z listą `p_projekty` albo `pelny`), `dostepy_ai()` → klucze konta bez ich treści (z zakresem i nazwami projektów), `zmien_dostep_ai(p_id, p_zakres, p_projekty)` – nowy zakres bez zmiany klucza, `zmien_waznosc_ai(p_id, p_dni)` – nowy czas ważności od teraz, `ustaw_uprawnienia_ai(p_id, p_uprawnienia)` – podzbiór `strony`, `wzorce`, `tabele`, `obrazy`, `eksport` (null – wszystko), `oznacz_dostep_ai(p_id, p_sposob)` – sekcja w ustawieniach (`lacznik`, `zwykly`, `czat`), `odwolaj_dostep_ai(p_id)`. Obrazy od AI: `pobierz_obraz_ai(p_id)` → `{typ, nazwa, dane}` (base64) albo – dla pliku w kawałkach – `{typ, nazwa, rozmiar, skrot, czesci}` i wtedy `pobierz_czesc_obrazu_ai(p_id, p_nr)` → base64 kawałka; `usun_obraz_ai(p_id)`; pliki do usunięcia z folderu konta: `pliki_do_usuniecia(p_projekt)` → lista ścieżek, `pliki_usuniete(p_projekt, p_sciezki)`.

## Nazwy narzędzi w łączniku (po angielsku, #410)

Łącznik MCP (Claude, ChatGPT, katalog łączników, serwer stdio) pokazuje narzędzia, parametry i opisy po angielsku. Stare polskie nazwy narzędzi i parametrów dalej działają. Asystent AI w aplikacji Makietki używa nazw polskich. Dane projektu (pola elementów, JSON stron i tabel) mają nazwy polskie – opisuje je `opis_formatu` / `get_format_spec`.

| Po polsku | W łączniku |
|---|---|
| `projekty` | `list_projects` |
| `nowy_projekt` | `create_project` |
| `kopiuj_projekt` | `copy_project` |
| `usun_projekt` | `delete_project` |
| `przeglad_projektu` | `get_project_overview` |
| `czytaj` | `read_part` |
| `zmien_elementy` | `update_elements` |
| `dodaj_elementy` | `add_elements` |
| `obrazy_projektu` | `list_images` |
| `wgraj_obraz` | `upload_image` |
| `link_do_wgrywania` | `get_upload_link` |
| `wstaw_obraz` | `place_image` |
| `zmien_nazwe_obrazu` | `rename_image` |
| `podmien_obraz` | `replace_image` |
| `wgraj_czesciami` | `upload_image_chunks` |
| `adres_do_wysylki` | `get_upload_url` |
| `usun_obrazy` | `delete_images` |
| `uporzadkuj_obrazy` | `tidy_images` |
| `usun_elementy` | `delete_elements` |
| `wyrownaj_elementy` | `align_elements` |
| `rozmiesc_elementy` | `distribute_elements` |
| `kolejnosc_elementow` | `reorder_elements` |
| `dodaj_strone` | `add_page` |
| `kopiuj_strone` | `duplicate_page` |
| `zmien_strone` | `update_page` |
| `usun_strony` | `delete_pages` |
| `kolejnosc_stron` | `reorder_pages` |
| `zmien_tabele` | `update_table` |
| `usun_z_tabeli` | `delete_table_data` |
| `zmien_czesc` | `update_part` |
| `usun_czesc` | `delete_part` |
| `zmien_projekt` | `update_project` |
| `nazwa_projektu` | `rename_project` |
| `kontrola` | `check_project` |
| `przelej_watek` | `reflow_thread` |
| `podglad_strony` | `preview_page` |
| `teksty_strony` | `page_texts` |
| `komentarze` | `list_comments` |
| `skomentuj` | `add_comment` |
| `odpowiedz` | `reply_to_comment` |
| `rozwiaz_komentarz` | `resolve_comment` |
| `eksport_pdf` | `export_pdf` |
| `eksport_png` | `export_png` |
| `stan_eksportu` | `get_job_status` |
| `udostepnij_link` | `share_preview_link` |
| `generuj_obraz` | `generate_image` |
| `rysuj_kadry` | `draw_comic_panels` |
| `ustaw_dymki` | `place_speech_bubbles` |
| `biblioteka` | `search_library` |
| `wstaw_z_biblioteki` | `insert_library_element` |
| `cofnij_zmiany_ai` | `undo_ai_changes` |
| `czcionki` | `list_fonts` |
| `opis_formatu` | `get_format_spec` |
