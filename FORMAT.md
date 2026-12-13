# Format testu

Test to plik w `content/`:

- **`content/<id>.json`** – gotowa lista pytań (najprostsze; dobre dla słówek i zwrotów),
- **`content/<id>.mjs`** – skrypt, który pytania *generuje* (dobre, gdy pytań jest dużo z kombinacji, np. 13 rzeczowników × 9 osób). Eksportuje `default` obiekt testu. Może korzystać z pomocników z `tools/lib.mjs`.

Silnika (`app/index.html`) nie trzeba zmieniać, żeby dodać test.

## Test

```json
{
  "id": "en-unit3",                 // małe litery, cyfry, myślniki; unikalne
  "title": "Angielski – Unit 3",     // „Przedmiot – temat”: na liście grupa Angielski, w niej „Unit 3”
  "subject": "Angielski",           // opcjonalnie: przedmiot, gdy tytuł nie zaczyna się od „Przedmiot – ”
  "subtitle": "Food, can/can't, some/any",
  "lang": "en-GB",                  // język wymowy (przycisk „Posłuchaj”); BCP-47
  "order": 2,                       // opcjonalnie: kolejność na liście
  "accents": ["'"],                 // przyciski ze znakami pod polem odpowiedzi
  "cardDirs": ["pojęcie → wyjaśnienie", "wyjaśnienie → pojęcie"], // opcjonalnie: nazwy kierunków fiszek (domyślnie „polski → język”)
  "grading": [[95,"celujący (6)"],[85,"bardzo dobry (5)"],[75,"dobry (4)"],[50,"dostateczny (3)"],[30,"dopuszczający (2)"],[0,"niedostateczny (1)"]],
  "sections": [ ... ]
}
```

## Dział (section)

```json
{ "id": "food", "name": "Jedzenie", "n": 8, "items": [ ... ] }
```

- `n` – ile pytań z tego działu losuje pełny test (tyle, ile na kartce do druku).
- `lesson` – krótka lekcja do działu z gramatyką (tryb „Nauka” i przycisk przy złej odpowiedzi w treningu): lista slajdów `{"t": "tytuł", "p": ["akapit"], "table": [["nagłówek", …], ["komórka", …]], "ex": [["zdanie w języku obcym", "tłumaczenie"]], "tip": "wskazówka"}`. Wszystkie pola poza `t` są opcjonalne; `**tekst**` = pogrubienie. Przykłady `ex` mają przycisk wymowy.
- `cards: true` – z tego działu powstają fiszki (tryb „Fiszki”). Dawaj to działom ze słówkami i zwrotami, nie gramatyce. Przód karty = `q` bez cudzysłowów „”, tył = `a[0]`; inaczej pole `card` w pytaniu. Zamiast `true` może być lista kart `[{"f": "przód", "b": "tył"}]` – dla przedmiotów innych niż języki (np. pojęcie → wyjaśnienie).
- Pytania losowane są z `items`; w treningu częściej te, z którymi były błędy (statystyki per `sk`).

## Pytanie (item)

| Pole | Wymagane | Opis |
| --- | --- | --- |
| `id` | tak | unikalne w teście |
| `q` | tak | treść pytania. `___` oznacza lukę – przy wymowie wstawia się tam odpowiedź |
| `hint` | | polecenie pod pytaniem (np. „Wpisz du, de la, de l' albo des.”) |
| `a` | tak | lista poprawnych odpowiedzi; **pierwsza** jest pokazywana jako „Poprawnie: …” |
| `m` | | przewidziane błędy: `[["błędna odpowiedź", "dlaczego jest źle"], ...]` |
| `c` | | reguły dla nieprzewidzianych odpowiedzi: `[{"re": "regex", "not": true, "why": "..."}]`. Regex działa na znormalizowanej odpowiedzi otoczonej spacjami (`" je mange "`). `not: true` = błąd, gdy regex **nie** pasuje |
| `strip` | | regex usuwany z początku odpowiedzi przed sprawdzeniem (np. `^(nous \|j')`, gdy dziecko wpisze zaimek) |
| `good` | | wyjaśnienie pokazywane przy **dobrej** odpowiedzi (dlaczego jest dobrze) |
| `rule` | | ogólne wyjaśnienie przy błędzie, którego nie przewidziano w `m`/`c` |
| `sk` | | klucz do statystyk – „czego dotyczy” pytanie (słowo, forma, reguła). Kilka pytań może mieć ten sam `sk` |
| `sl` | | etykieta w statystykach, np. `boire: nous → buvons` |
| `wt` | | waga losowania (domyślnie 1), gdy w dziale są pytania różnych rodzajów w różnych ilościach |
| `say` | | tekst do wymowy, jeśli ma być inny niż domyślny |
| `cs` | | `true` = liczą się wielkie litery (np. imiona, nazwy miejsc); odpowiedź poprawna poza wielkością liter jest błędem z podpowiedzią, które słowa poprawić |
| `ch` | | pytanie z wyborem: lista przycisków zamiast pola do wpisania (musi zawierać `a[0]`). Każda zła odpowiedź z `ch` musi mieć własne wyjaśnienie w `m` (sprawdza to `tools/check.mjs`). Klawisze 1–N wybierają. Do przedmiotów, gdzie wpisywanie nie ma sensu (przyroda, historia); w językach – wpisywanie |
| `fixed` | | `true` = przyciski `ch` w podanej kolejności (np. 0 °C, 50 °C, 100 °C; Prawda/Fałsz); bez tego kolejność jest losowa |
| `card` | | fiszka inna niż domyślna: `{"f": "przód (po polsku)", "b": "tył (w języku obcym)"}` |

## Jak strona sprawdza odpowiedź

1. Normalizacja: małe litery, bez kropek, wykrzykników, pytajników i cudzysłowów, `oe` = `œ`, apostrofy ujednolicone.
2. Zgodna z którąkolwiek z `a` → dobrze.
3. Zgodna z którymś z `m` → źle, z tym wyjaśnieniem.
4. Zgodna z `a` po pominięciu akcentów i apostrofów → „Prawie! Sprawdź akcenty” (liczy się jako błąd).
5. Pierwsza pasująca reguła z `c` → jej wyjaśnienie.
6. W pozostałych przypadkach → `rule`.

## Pomocnicy (`tools/lib.mjs`)

- `vocab(words, {prefix, articles, hint})` – słówka polski → obcy; sam dodaje błędy: brak rodzajnika, zły rodzajnik, inne słowo z listy.
- `conj(verbs, persons, labels, {subject})` – odmiana czasowników (osoby × czasowniki) z błędami „to forma dla …” i pułapkami (`traps`).
- `phrases(list, {prefix, hint})` – zdania do przetłumaczenia z listą typowych błędów.
- `product({a:[...], b:[...]})`, `cap`, `glue`, `isVowel`, `cleanMistakes`, `validate`.

Przykład pełnego testu: `content/fr-cantine.mjs` (język, wpisywanie), `content/prz-woda.mjs` (przyroda, pytania z wyborem).
