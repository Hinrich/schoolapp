# User stories – Nauka do sprawdzianów

Role: **uczeń** (dziecko ok. 10 lat), **rodzic** (zakłada konta, dodaje testy, śledzi postępy).
Nazwy jak w interfejsie: cały test = **dział**, jego części = **tematy**.

Szczegóły techniczne: `CLAUDE.md`, format testów: `FORMAT.md`.

---

## 1. Wybór działu i ustawienia

**1.1 Wybór działu** – Jako uczeń chcę wybrać dział z listy, żeby uczyć się do konkretnego sprawdzianu.
- Lista „Wybierz dział”, pogrupowana per przedmiot (Angielski, Przyroda, Francuski…); wybrany dział jest w adresie (`#<id>`), więc można zapisać link.
- Gdy jest tylko jeden dział, lista jest pomijana.
- „← Wszystkie działy” wraca do listy.

**1.2 Ustawienia testu** – Jako uczeń chcę wybrać tryb i tematy („Co dziś ćwiczymy?”), żeby ćwiczyć to, czego potrzebuję.
- Tryby: Trening, Sprawdzian, Nauka (fiszki i lekcje – tylko gdy dział je ma).
- Po otwarciu działu zawsze Trening i wszystkie tematy; zapamiętywany jest tylko kierunek fiszek.
- Test ma zawsze pełną długość (`n` pytań z każdego tematu); liczba pytań z poprawną odmianą (1 pytanie, 2 pytania, 5 pytań).
- Bez zaznaczonego tematu: „Zaznacz przynajmniej jeden temat.”

**1.3 Medale tematów** – Jako uczeń chcę widzieć medal przy każdym temacie, żeby wiedzieć, jak mi idzie i co jeszcze zdobyć.
- 🌱 zaczęte → 🥉 wszystko przećwiczone → 🥈 umie ≥ 80% → 🥇 umie wszystko i ≥ 80% opanowane.
- 🏆 gdy wszystkie tematy są złote.
- Po najechaniu (podpowiedź) widać, czego brakuje do następnego medalu.

**1.4 Niedokończony test** – Jako uczeń chcę dokończyć przerwany test, żeby nie zaczynać od początku.
- Nad ustawieniami pasek „Kontynuuj” / „Zacznij od nowa”.
- Zapis ważny 7 dni, tylko na tym urządzeniu; kasuje go koniec testu, „Zacznij od nowa” albo nowy test.

## 2. Trening

**2.1 Odpowiadanie** – Jako uczeń chcę wpisać odpowiedź i od razu dostać wyjaśnienie, żeby uczyć się na błędach.
- Przy dobrej odpowiedzi: dlaczego dobrze. Przy złej: powód błędu + „Poprawnie: …”, a gdy pasuje kilka form – „Też dobrze: …” (np. isn't sitting / is not sitting; także na liście błędów w wyniku).
- Brak polskich/obcych znaków diakrytycznych = „Prawie!” (liczy się jako błąd).
- W pytaniach z wielkimi literami podpowiedź, które słowa poprawić.
- „Dalej →” przechodzi do następnego pytania.

**2.2 Pytania z wyborem** – Jako uczeń chcę w przedmiotach takich jak przyroda wybierać odpowiedź z przycisków, żeby nie musieć jej pisać.
- Kolejność odpowiedzi losowa (chyba że ustalona), klawisze 1–N, Enter dalej.
- Zła odpowiedź dostaje wyjaśnienie.

**2.3 Powtórka błędów** – Jako uczeń chcę, żeby błędne pytanie wróciło w tym samym teście, żeby utrwalić poprawną odpowiedź.
- Wraca raz, 5 pytań później („Jeszcze raz”); nie liczy się do wyniku ani statystyk.
- Pytania z wyborem nie wracają.

**2.4 Mądre losowanie** – Jako uczeń chcę najpierw przećwiczyć cały materiał, a potem częściej to, co mi nie wychodzi.
- Najpierw pytania z reguł jeszcze nieprzećwiczonych, potem częściej reguły z błędami; opanowane rzadziej.
- Jedna reguła nie dominuje tematu.

**2.5 Lekcja po błędzie** – Jako uczeń chcę po złej odpowiedzi zajrzeć do lekcji, żeby przypomnieć sobie regułę.
- Przycisk „📖 Zobacz lekcję” (gdy temat ma lekcję); powrót do tego samego pytania.

**2.6 Wymowa** – Jako uczeń chcę posłuchać poprawnej wymowy, żeby wiedzieć, jak to się mówi.
- Przycisk „Posłuchaj” (nie przy pytaniach z wyborem), głos w języku działu.

**2.7 Znaki specjalne** – Jako uczeń chcę klikać przyciski z akcentami (é, à, ç…), żeby łatwo je wpisać.
- Znak wstawia się w miejscu kursora.

**2.8 Wyjście z testu** – Jako uczeń chcę przerwać test i zobaczyć wynik z dotychczasowych pytań.
- „Wyjdź” pokazuje wynik (bez wpisu do historii); „Wróć do testu” pozwala dokończyć.

## 3. Sprawdzian

**3.1 Próbny sprawdzian** – Jako uczeń chcę napisać test jak w szkole, żeby sprawdzić, czy jestem gotowy.
- Bez podpowiedzi w trakcie („Zatwierdź”), losowanie bez wag.
- Na końcu ocena według progów działu (6 od 95%, 5 od 85%, 4 od 75%, 3 od 50%) i omówienie błędów.

## 4. Wynik

**4.1 Podsumowanie** – Jako uczeń chcę po teście zobaczyć wynik i błędy, żeby wiedzieć, co poprawić.
- Punkty, gwiazdki (≥ 95% / ≥ 75% / ≥ 50%), lista błędów.
- „Powtórz błędne pytania” (zawsze w trybie Trening), „Nowy test”, „Zmień ustawienia”.

## 5. Nauka – fiszki i lekcje

**5.1 Fiszki** – Jako uczeń chcę uczyć się słówek z fiszek, żeby je zapamiętać przed pisaniem.
- Kierunek polski → obcy albo odwrotnie (osobne postępy).
- Wskazówka „Pomyśl, jak to będzie. Potem dotknij karty.”; odwracanie dotknięciem albo spacją.
- Samoocena „Umiem” / „Jeszcze nie” (też strzałki → / ←).

**5.2 Powtórki fiszek** – Jako uczeń chcę, żeby karty, których nie umiem, wracały częściej, a znane rzadziej.
- Pudełka: powtórka za 0 / 1 / 3 / 7 / 14 dni; „Jeszcze nie” → karta wraca 3 karty później (najwyżej 3 razy).
- Seria do 20 kart: najpierw zaległe, potem nowe; gdy nic nie zostało na dziś – dodatkowa powtórka bez zmiany pudełek.
- Na końcu serii „Kolejne fiszki”, „Zmień ustawienia”, „Wyjdź”.
- Fiszki nie wpływają na statystyki pytań ani gotowość.

**5.3 Lekcje** – Jako uczeń chcę przeczytać krótką lekcję z gramatyki (reguła, tabelka, przykłady, pułapki), zanim zacznę ćwiczyć.
- Przyciski 📖 przy tematach w ustawieniach.
- Slajdy: „← Wstecz” / „Dalej →” albo strzałki ← →.
- Ostatni slajd „Spróbuj” uruchamia trening z tego tematu.

## 6. Statystyki

**6.1 Gotowość do sprawdzianu** – Jako uczeń/rodzic chcę zobaczyć prognozowany wynik i ocenę, żeby wiedzieć, czy dziecko jest gotowe.
- Prognoza wyniku pełnego sprawdzianu z oceną; przećwiczone / umie / opanowane / do poprawy.
- Wyniki próbnych sprawdzianów (z prognozą z chwili startu).

**6.2 Postęp w tematach** – Jako rodzic chcę tabelę tematów (gotowość, przećwiczone, umie, opanowane), żeby widzieć mocne i słabe strony.

**6.3 Najtrudniejsze** – Jako uczeń chcę listę 15 najtrudniejszych słówek/reguł i przycisk „Ćwicz najtrudniejsze”, żeby celować w słabe miejsca.
- Pomija reguły, których nie ma już w dziale.

**6.4 Historia** – Jako rodzic chcę widzieć ostatnie testy (30), żeby śledzić regularność nauki.

**6.5 Czyszczenie** – Jako rodzic chcę wyczyścić statystyki działu (podwójne kliknięcie, żeby nie skasować przypadkiem).

## 7. Konta i urządzenia

**7.1 Logowanie** – Jako uczeń chcę zalogować się e-mailem i hasłem, żeby mieć te same wyniki na telefonie i komputerze.
- Gdy na urządzeniu są wyniki z ćwiczeń bez logowania, strona pyta „Dołączyć je do konta?”: „Tak, dołącz” scala je z kontem, „Nie, usuń je” usuwa je z urządzenia (np. gdy ćwiczył ktoś inny). Bez wyników gościa – bez pytania.
- „Zalogowano: …” i „Wyloguj” (przed wylogowaniem zapisuje zaległe zmiany, potem usuwa z przeglądarki wyniki i niedokończone testy, więc gość zaczyna od zera).
- „Nie pamiętam hasła” wysyła e-mail do zmiany hasła (najpierw trzeba wpisać e-mail).

**7.2 Konta zakłada rodzic** – Jako rodzic chcę sam zakładać konta (konsola Firebase), żeby nikt obcy nie mógł się zarejestrować.

**7.3 Bez logowania** – Jako uczeń chcę korzystać bez konta; wyniki zapisują się wtedy tylko w tej przeglądarce.

**7.4 claude.ai** – Jako rodzic chcę otwierać apkę na claude.ai; wyniki zapisują się wtedy na koncie Claude.

**7.5 Offline** – Jako uczeń chcę mieć jeden plik `testy-offline.html` działający bez internetu (wyniki tylko w przeglądarce).

**7.6 Telefon** – Jako uczeń chcę wygodnie pisać na telefonie: strona przewija się tak, żeby klawiatura nie zasłaniała pola odpowiedzi.

**7.7 Tryb ciemny** – Jako uczeń chcę, żeby kolory dopasowały się do jasnego/ciemnego motywu urządzenia.

**7.8 Nowa wersja** – Jako uczeń chcę wiedzieć, że jest nowsza wersja strony: pasek „Jest nowa wersja strony” z przyciskiem „Odśwież”; w stopce data wersji.

**7.9 Błędy wczytywania** – Jako uczeń chcę zrozumiałego komunikatu, gdy coś się nie wczyta („Nie udało się wczytać listy działów / działu”).

## 8. Dodawanie testów (rodzic + Claude)

**8.1 Test ze zdjęć podręcznika** – Jako rodzic chcę przysłać zdjęcia stron i zakres sprawdzianu, żeby szybko dostać nowy dział.
- Tylko materiał z zakresu; tematy = tematy sprawdzianu.
- Języki: wpisywanie odpowiedzi, słówka z polskiego na obcy, fiszki i lekcje gramatyki.
- Przyroda itp.: pytania z wyborem, fiszki pojęć, lekcja w każdym temacie.
- Każde pytanie ma polecenie, wyjaśnienia typowych błędów i regułę – prostym językiem dla 10-latka.

**8.2 Kontrola jakości** – Jako rodzic chcę, żeby każdy test był automatycznie sprawdzony (`node tools/check.mjs`), żeby poprawne odpowiedzi były uznawane, a błędy miały wyjaśnienia.

**8.3 Publikacja za zgodą** – Jako rodzic chcę zatwierdzać zmiany przed publikacją (commit i push tylko po mojej zgodzie).
