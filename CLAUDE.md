# Metal Spire – zasady pracy

Karcianka w stylu Slay the Spire z motywem heavy metalu, po polsku, na telefon. Cała gra w `index.html`, zasoby w `assets/`.

## Git i publikacja
- Commity po polsku.
- **Do odwołania przez użytkownika: wszystkie zmiany, także większe fazy, od razu na `main`** (po sprawdzeniu zrzutami), bez czekania na akceptację.
- Gdy użytkownik odwoła powyższe: każda większa faza na osobnej gałęzi (np. `faza6-grafiki`), a po zrzutach i akceptacji fast-forward na `main`. Drobne poprawki zawsze prosto na `main`.
- Nigdy nie nadpisuj historii (bez `push --force`).

## Gra
- Tryb gry: „Trasa Koncertowa” (2 akty, walka z grupami 2–3 wrogów).
- Każdy etap ma własnych wrogów (`TRASA[].pool`); nie mieszaj postaci między etapami. Trudność rośnie z etapem: HP ×(1+0,08·etap), siła ataków round(0,6·etap); Garaż bez zmian. Hype, Riff, Solo, Podpalenie, bilety i sklep działają w trasie (`isTrasa()`).
- Po wygranej trasie ekran zwycięstwa daje wybór: **ukryty etap** (`S.bonus`, „Stara Trasa”: 5 dawnych bossów z `ENEMIES` po kolei, HP ×1,4–1,6, pierwsi czterej z jednym pomocnikiem z II aktu; nie ma go na mapie; porażka nie odbiera wygranej trasy) albo BIS. Dawny tryb „STARA TRASA” nie jest już w menu (kod `startTour('classic')` został).
- Wydajność: nie animuj w pętli filtrów ani cieni na dużych elementach. Tryb „Oszczędzanie baterii” (`body.eco`, przycisk 🔋 w menu, `metalSpireEco`; bez wyboru = „Ogranicz ruch”) wyłącza zapętlone animacje, deszcz, iskry i smugi.
- Testuj zmiany zrzutami z Playwright na rozmiarach telefonu (390×844 i 360×640) i sprawdzaj błędy konsoli i brakujące pliki. Skrypty testowe nie są w repo.

## Tryb offline
- `sw.js` (service worker): strona i zasoby najpierw z sieci, bez sieci z pamięci telefonu. W tle pobiera wszystkie pliki z `precache.json`, po aktualizacji tylko zmienione.
- **Po każdej zmianie `index.html` lub plików w `assets/` uruchom `python3 tools/precache.py` i dodaj `precache.json` do commita.** Bez tego zmienione pliki nie odświeżą się w kopii offline.

## Grafiki
- Wszyscy wrogowie patrzą w lewo, w stronę metalowca. Odbijając postać z napisem, przywróć sam napis do czytelnej postaci.
- Grafiki od użytkownika przychodzą na zielonym tle: wycinaj je z miękką krawędzią i bez zielonej poświaty.
  - Wrogowie: `assets/foes/<id>.webp`, przycięci, wysokość 620 px.
  - Ikony: `assets/gfx/`.
  - Ilustracje ruchów bossów: `assets/ruchy/`.
- Karty: okienko ilustracji 1,6:1. Arkusze 3×2, kratka 432×270 (`cards-<grupa>.webp`).
- Bez prawdziwych marek i logo (np. Marshall, AC/DC) i bez wizerunków prawdziwych osób (Król Popu to oryginalna postać).

## Dźwięk
- Efekty w `assets/sfx/`, rejestrowane w `AUDIO_FILES` z głośnością w `AUDIO_VOL`. Brak pliku = synteza zastępcza.
- Panel odsłuchu `odsluch/` pokazuje wszystkie głosy z gry. **Po każdej zmianie głosów uruchom `python3 tools/build_odsluch.py`** (teksty spoza kodu gry: `tools/voice_texts.json`). Głosy wyrównane do -15 LUFS.
- Kwestie mówione (lektor, okrzyki) robimy później. Na nowej trasie przy wejściu reaguje tylko tłum.

## Generowanie w ElevenLabs
- Generuj zawsze tylko **jeden wariant** na zasób (`generations_count: 1`), nie domyślne cztery.
