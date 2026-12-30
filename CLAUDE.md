# Nauka do sprawdzianów (dawniej „Testy szkolne”) – instrukcje dla Claude

Interaktywne testy do nauki dla dziecka (ok. 10 lat, szkoła podstawowa, Polska). Jedna strona (`app/index.html`) obsługuje wszystkie testy; testy to same dane w `content/`.

## Najczęstsze zadanie: nowy test z podręcznika

Użytkownik zwykle przysyła zdjęcia stron podręcznika i mówi, które ćwiczenia/tematy obejmuje sprawdzian.

1. Ustal zakres z użytkownikiem (które strony, ćwiczenia, działy). Nie dodawaj materiału spoza zakresu.
2. Utwórz `content/<id>.mjs` (albo `.json`) według `FORMAT.md`. Wzór: `content/fr-cantine.mjs`.
   - Działy odpowiadają tematom sprawdzianu; `n` = liczba pytań z działu w pełnym teście (zwykle tyle, ile w teście do druku).
   - Języki: pytania tylko z wpisywaniem odpowiedzi. Przedmioty, gdzie wpisywanie nie ma sensu (przyroda itp.): pytania z wyborem `ch` (wzór: `content/prz-woda.mjs`), fiszki jako lista `cards: [{f, b}]` (pojęcie → wyjaśnienie, `cardDirs`) i lekcja w każdym dziale. Działom ze słówkami/zwrotami daj `cards: true` (fiszki), działom z gramatyką – krótką lekcję `lesson` (reguła, tabelka, przykłady z podręcznika, pułapki). Słówka: z polskiego na język obcy (nie odwrotnie).
   - Każde pytanie: polecenie w `hint`, przewidziane typowe błędy w `m` z wyjaśnieniem, `good` (dlaczego dobrze), `rule`, `sk`/`sl` do statystyk.
   - Wyjaśnienia po polsku, krótko, prostym językiem dla 10-latka; podawaj regułę i poprawną formę.
   - Gdzie pasują, używaj pomocników z `tools/lib.mjs` (`vocab`, `conj`, `phrases`).
3. `node build.mjs` – buduje `docs/` (strona + `docs/testy-offline.html`).
4. `node tools/check.mjs` – musi zakończyć się „OK”. Napraw każdy zgłoszony problem.
5. Zapytaj użytkownika o zgodę (powiedz, co zmieniono i co przetestowano, a czego nie), potem commit i push (GitHub Pages serwuje folder `docs/`). Bez wyraźnej zgody nie commituj.

**Nazwy w interfejsie (jak w szkole):** cały test = **dział** („Wybierz dział”, „← Wszystkie działy”); jego części (`sections`) = **tematy** (ustawienia, statystyki). W kodzie i w tym pliku części nadal nazywają się działami/sekcjami.

## Jak działa apka (`app/index.html`)

Funkcje z punktu widzenia ucznia i rodzica: `USER-STORIES.md` (aktualizuj przy zmianach w silniku).

Jeden plik HTML (CSS + JS w środku, bez bibliotek). Wczytuje `tests/index.json` i `tests/<id>.json`; w wersji offline dane są wklejone w `<script id="embedded">` przez `build.mjs`.

- **Lista działów:** pogrupowana per przedmiot – pole `subject` testu albo początek tytułu przed „ – ” (np. „Przyroda – Skały” → grupa Przyroda, w grupie tytuł „Skały”). Tytuły nowych testów zaczynaj od nazwy przedmiotu.
- **Widoki:** lista testów → ustawienia → pytanie → wynik → statystyki. Wybrany test jest w adresie jako `#<id>`; przy jednym teście lista jest pomijana.
- **Ustawienia:** tryb i działy do wyboru; zawsze pełna długość (`n` z każdego działu). Po otwarciu testu zawsze Trening i wszystkie działy; w localStorage `cfg:<id>` zostaje tylko kierunek fiszek.
- **Medale tematów (`medal()`, `renderMedals()`):** przy każdym temacie w ustawieniach, z tych samych kluczy `sk` co statystyki: 🌱 zaczęte; 🥉 każdy klucz przećwiczony; 🥈 umie (ostatnio dobrze) ≥ 80%; 🥇 umie wszystko i ≥ 80% opanowane (`MASTER`). 🏆 pod tematami, gdy wszystkie są złote. Podpowiedź (title) mówi, czego brakuje do następnego medalu.
- **Tryb Trening:** po każdej odpowiedzi wyjaśnienie – przy dobrej `good`, przy złej powód + „Poprawnie: a[0]” + „Też dobrze: …” (`altA()`: inne formy z `a`, bez wariantów różniących się tylko apostrofem/spacją, zawierających się w sobie albo zaczynających się od apostrofu; najwyżej 3); przycisk „Posłuchaj”; „Dalej”. Błędne pytanie wraca w tym samym teście 5 pytań później („Jeszcze raz”, najwyżej raz, `REP`/`REP_GAP`; pytania z wyborem `ch` nie wracają); powtórki nie liczą się do wyniku ani statystyk.
- **Tryb Sprawdzian:** bez informacji w trakcie (przycisk „Zatwierdź”), losowanie bez wag; na końcu ocena wg `grading` (pierwszy próg, który wynik osiąga) i omówienie błędów.
- **Tryb Nauka – fiszki i lekcje** (wartość `mode: "cards"`; gdy test ma działy z `cards: true` albo `lesson`). Lekcje: działy z `lesson` (slajdy `{t, p, table, ex, tip}`, `**pogrubienie**`) mają przyciski 📖 w ustawieniach; ostatni slajd „Spróbuj” uruchamia trening z tego działu. W treningu przy złej odpowiedzi z działu z lekcją jest przycisk „📖 Zobacz lekcję” (powrót do tego samego pytania). Fiszki (tylko działy z `cards: true`): przód karty = `q` bez „”, tył = `a[0]` (albo pole `card`), kierunek polski → obcy albo odwrotnie (osobne karty, id + `~r`). Samoocena „Umiem” / „Jeszcze nie”, pudełka Leitnera w `ST.cards[id] = {b, due, t}`: „Umiem” → następne pudełko (po „Jeszcze nie” w tej serii – pudełko 2), powtórka za 0/1/3/7/14 dni (`BOX_DAYS`); „Jeszcze nie” → pudełko 1 i karta wraca 3 karty później (najwyżej 3 razy). Seria do 20 kart: najpierw zaległe, potem nowe; gdy nic nie zostało na dziś – dodatkowa powtórka bez zmiany pudełek. Fiszki nie wpływają na statystyki pytań ani gotowość. Spacja odwraca, strzałki ←/→ oceniają.
- **Sprawdzanie odpowiedzi:** funkcja `grade()` – kolejność opisana w `FORMAT.md`. Brak akcentów = „Prawie!”, liczone jako błąd. Pytanie z `cs: true` sprawdza też wielkie litery (podpowiada, które słowa poprawić). `tools/check.mjs` wycina `norm`, `loose` i `grade` z `app/index.html` – przy zmianie tych funkcji zachowaj ich sygnatury i ostatnią linię `grade` (`return{ok:false,why:q.rule||""};}`), bo check szuka jej wyrażeniem regularnym.
- **Losowanie w treningu:** z każdego działu `n` pytań bez powtórzeń `id`. Najpierw pokrycie: dopóki w dziale jest klucz `sk` bez żadnej odpowiedzi (`COVER` = 1, licząc też pytania już wylosowane do tego testu), losowane są tylko najmniej przećwiczone klucze, każdy z równą szansą, bez wag. Potem waga pytania = `wt` × waga nauki klucza `sk`: nowe 1; z błędami `1 + 4 × (błędy / odpowiedzi)`; ostatnio źle +2; 3+ dobrze z rzędu → połowa (min. 0,4). Ten sam `sk` w jednym teście jest dodatkowo karany (÷(1 + 1,5 × liczba wystąpień)), żeby jedna reguła nie zdominowała działu.
- **Wyjdź:** przerywa test i pokazuje wynik z pytań, na które już odpowiedziano (bez wpisu do historii testów); przycisk „Wróć do testu” pozwala go dokończyć.
- **Niedokończony test:** po każdym pytaniu przebieg (trening albo sprawdzian) zapisuje się w localStorage `run:<id>` (`saveRun`, ważny 7 dni, tylko na tym urządzeniu). Po ponownym otwarciu tematu nad ustawieniami jest pasek „Kontynuuj” / „Zacznij od nowa”. Zapis kasują: koniec testu, „Zacznij od nowa” i nowy test (nadpisuje go); „Wyjdź” go zostawia.
- **Wynik:** punkty, gwiazdki (≥95% / ≥75% / ≥50%), lista błędów; „Powtórz błędne pytania” (zawsze w trybie trening), „Nowy test”.
- **Statystyki (per test, razem ze stanem fiszek `cards`, scalanym po czasie `t`):** dla każdego `sk`: dobre `r`, złe `w`, seria dobrych `s`, ostatnia zła odpowiedź `lw`, czas ostatniej odpowiedzi `d` (ms), etykieta `sl`, dział; oraz historia 30 ostatnich testów (próbny sprawdzian ma też prognozę `p` z chwili startu). Widok: „Gotowość do sprawdzianu” – prognoza wyniku pełnego sprawdzianu (`predict()`: z każdego działu `n` × średnia szansa `pOk` po kluczach; seria 3+ → 0,93, 2 → 0,87, 1 → 0,72, ostatnio źle → 0,3–0,55, nowe 0,25, lekki spadek po >2 dniach bez ćwiczenia) z oceną wg `grading`, przećwiczone/umie (ostatnio dobrze)/opanowane (`MASTER` = 3 razy dobrze z rzędu, jak w `learnW`)/do poprawy, próbne sprawdziany; tabela działów (gotowość, przećwiczone, umie, opanowane), 15 najtrudniejszych (najwyższy odsetek błędów), ostatnie testy, „Ćwicz najtrudniejsze”, „Wyczyść statystyki” (podwójne kliknięcie).
- **Zapis statystyk:** zawsze localStorage `stats:<id>`. Na claude.ai dodatkowo konto Claude: capability `db`, dokument prywatny `data/users/<userId>/stats-<id>` (scalany z lokalnym przy wczytaniu, zapis z opóźnieniem ~1 s). Poza claude.ai (`window.claude` brak), na http(s): po zalogowaniu e-mailem i hasłem (Firebase Auth, projekt `schoolapp-68048`, config w stałej `FIREBASE` w `app/index.html`) dokument Firestore `users/<uid>/stats/<id>`, scalany tak samo. Właściciel wyników w przeglądarce jest w localStorage `statsOwner` (uid; brak = gość). Po zalogowaniu (`claim()`/`claimLocal()`, czekają na nie `getDb()`): wyniki gościa → widok `claim` z pytaniem „Dołączyć je do konta?” (Tak = scalenie, Nie = `clearLocal()`); wyniki innego konta → czyszczone bez pytania; strona otwarta już po zalogowaniu bez `statsOwner` (stare dane) → przypisane bez pytania. Wylogowanie: `flush()`, potem `clearLocal()` (usuwa `stats:*`, `run:*` i `statsOwner`, zostawia `cfg:*`). Konta zakłada rodzic w konsoli Firebase (Authentication → Users → Add user); rejestracja ze strony jest wyłączona. Bez logowania i w `testy-offline.html` (file://) – tylko localStorage.
- **Wymowa („Posłuchaj”):** czyta `say`, albo pytanie z luką `___` uzupełnioną o `a[0]`, albo `a[0]`. Na claude.ai capability `tts` z `language: lang` testu; inaczej `speechSynthesis` przeglądarki z głosem w języku testu.
- **Pytania z wyborem (`ch`):** przyciski zamiast pola (kolejność losowa, chyba że `fixed`), klawisze 1–N, Enter dalej; zła odpowiedź dostaje wyjaśnienie z `m`; bez „Posłuchaj”.
- **Przyciski znaków:** z `accents` testu, wstawiają znak w miejscu kursora.

## Publikacja

- **GitHub Pages:** Settings → Pages → branch `main`, folder `/docs`.
- **Wersja:** `build.mjs` wpisuje czas zbudowania w stałą `VER` (stopka „Wersja z …”) i zapisuje `docs/version.json`. Strona porównuje je przy otwarciu i po powrocie do karty; gdy na serwerze jest nowsza – pasek „Jest nowa wersja strony” z przyciskiem „Odśwież”.
- **Offline:** `docs/testy-offline.html` (jeden plik ze wszystkimi testami).
- **claude.ai (artifact):** opublikuj pliki `docs/index.html` (jako `index.html`), `docs/tests/index.json` i każdy `docs/tests/<id>.json` (jako `tests/...`), a potem zadeklaruj capabilities `{"db": {}, "user": {}, "tts": {}}`. Istniejąca strona „Testy szkolne”: https://claude.ai/artifact/XyFGgCuDC3JdqaYkBwyZLF

## Zasady

- **Nie zmieniaj `app/index.html` przy dodawaniu testu.** Zmiany w silniku tylko na wyraźną prośbę; wtedy po zmianie zbuduj i sprawdź wszystkie testy.
- Nie edytuj ręcznie plików w `docs/` – są generowane.
- Statystyki dziecka nie są w repo (zapisują się w przeglądarce albo na koncie Claude), więc zmiana `id` testu albo `sk` pytań zeruje ich historię – nie zmieniaj ich bez potrzeby.
- Komunikacja z użytkownikiem po polsku, zwięźle.
