# Nauka do sprawdzianów

Interaktywne testy do nauki przed sprawdzianem: losowe pytania z wpisywaniem odpowiedzi, wyjaśnienie przy każdej odpowiedzi (dobrej i złej), błędne pytania wracają jeszcze raz w tym samym treningu, tryb sprawdzianu z oceną, fiszki z pudełkami (karty, których dziecko jeszcze nie umie, wracają częściej), wymowa. Losowanie najpierw obejmuje cały materiał, potem częściej daje to, co sprawia trudność. Statystyki pokazują gotowość do sprawdzianu (prognoza wyniku i oceny), postęp w działach i najtrudniejsze słówka/reguły. Działa na telefonie i komputerze; po zalogowaniu statystyki są te same na wszystkich urządzeniach.

## Struktura

| Ścieżka | Co to jest |
| --- | --- |
| `app/index.html` | silnik – jedna strona obsługująca wszystkie testy |
| `content/` | treść testów, jeden plik na test (`.mjs` albo `.json`) |
| `tools/lib.mjs` | pomocnicy do tworzenia treści (słówka, odmiana, zwroty) |
| `tools/check.mjs` | automatyczne sprawdzenie, czy każda poprawna odpowiedź jest uznawana, a każdy przewidziany błąd ma wyjaśnienie |
| `build.mjs` | buduje gotową stronę do `docs/` |
| `docs/` | wynik budowania (nie edytować ręcznie); serwowany przez GitHub Pages |
| `FORMAT.md` | opis formatu testu |

## Jak dodać test

```bash
# 1. utwórz content/<id>.mjs albo content/<id>.json (patrz FORMAT.md)
node build.mjs          # 2. zbuduj
node tools/check.mjs    # 3. sprawdź
git add -A && git commit -m "Nowy test: ..." && git push
```

W Claude Code wystarczy napisać np. „dodaj test z angielskiego, unit 3” i wkleić zdjęcia stron – instrukcje są w `CLAUDE.md`.

## Jak używać

- **Online:** GitHub Pages z folderu `docs/` (Settings → Pages → Branch: main, folder: /docs). Lista testów jest na stronie głównej, każdy test ma adres `…/#<id>`.
- **Offline:** `docs/testy-offline.html` – jeden plik ze wszystkimi testami, otwiera się w przeglądarce bez internetu.
- **Lokalnie z podglądem:** `cd docs && python3 -m http.server` i otwórz http://localhost:8000.

## Statystyki i konta

Każdy test ma osobne statystyki. Zawsze zapisują się w przeglądarce. Żeby były te same na kilku urządzeniach, trzeba się zalogować („Zaloguj się” u góry strony) – e-mail i hasło przez Firebase (projekt `schoolapp-68048`), dane w Firestore. Konta zakłada rodzic w konsoli Firebase: Authentication → Users → Add user; samodzielna rejestracja ze strony jest wyłączona. Na claude.ai statystyki zapisują się na koncie Claude, a w wersji offline – tylko w przeglądarce.

Wymagania: Node.js 18+.
