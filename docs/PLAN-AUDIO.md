# Plan: dźwięki, głosy i muzyka z ElevenLabs

Zasady (od właściciela projektu):
- ZAWSZE generuj tylko jeden wariant (generations_count = 1).
- Pliki pobierz do `assets/` (mp3 128 kbps, przytnij ciszę na początku), podepnij w `index.html`
  przez `AUDIO_FILES` + istniejący AudioManager. Brak pliku = gra działa jak dotąd (synth fallback).
- Po dodaniu: test Playwright (brak błędów, play() wywołane), commit i push na `main`.

## 1. SFX walki (`assets/sfx/…`)
| plik | kiedy | prompt |
|---|---|---|
| draw.mp3 | dobranie karty | quick card swipe, paper slide, crisp, 0.3s |
| shuffle.mp3 | tasowanie talii | deck of cards riffle shuffle, short, 0.8s |
| card-zero.mp3 | karta 0 kosztu | short distorted guitar pick scrape, 0.4s |
| bleed.mp3 | krwawienie | wet slash, blood drip, dark, 0.6s |
| poison.mp3 | trucizna | bubbling toxic hiss, sickly, 0.7s |
| curse.mp3 | klątwa w talii | dark whisper with low reversed cymbal, 1s |
| armor-break.mp3 | zbicie pancerza | metal shield shattering, heavy, 0.8s |
| heal.mp3 | leczenie | warm reverb guitar harmonic swell, 1s |
| buff.mp3 | wzmocnienie wroga | demonic growl with amp feedback rising, 1s |
| relic.mp3 | zdobycie relikwii | power chord stab with cymbal crash, 1s |
| card-pick.mp3 | wybór nagrody | heavy riff hit, single chord, 0.8s |
| stage-clear.mp3 | wygrana walka | short metal guitar victory lick, 2s |

## 2. Głosy bossów i tłumu (`assets/vox/…`)
- boss-1-spawn / boss-1-death … boss-5-spawn / boss-5-death (10 plików):
  Marionetka – creepy wooden creak + giggle; Cień – hissing shadow whisper; Demon – deep demonic roar;
  Kolos – steam hiss + iron groan; Bestia – werewolf howl / dying howl.
- crowd-cheer.mp3 (combo), crowd-roar.mp3 (dobicie bossa), crowd-boo.mp3 (porażka),
  crowd-chant.mp3 (tłum skanduje „more!”), crowd-whistle.mp3.

## 3. Lektor – zapowiadacz stadionowy (`assets/vox/…`, TTS, głos z creative_list_voices)
- ann-stage-1..5: „ETAP PIERWSZY… OPĘTANA MARIONETKA!” itd. (nazwy wrogów z ENEMIES)
- ann-bis: „BIS! BIS! BIS!”
- ann-backstage: „BACKSTAGE!”
- ann-record: „NOWY REKORD ŻYCIOWY!”
- ann-victory: „TRASA ZAKOŃCZONA! JESTEŚ LEGENDĄ!”
- ann-defeat: „KONCERT PRZERWANY!”
- hero-gig-1..3: okrzyki bohatera przy GIG („YEAAAH!”, „GŁOŚNIEJ!”, „ROCK AND ROLL!”)

## 4. Własna muzyka (`assets/bgm-*.mp3`, model muzyczny ElevenLabs, instrumentalnie)
- bgm-menu.mp3 – spokojna, zapętlona ballada: czyste gitary z pogłosem, deszcz, ~70 BPM, 41 s (2026-12-16; dawny ciężki intro zastąpiony). Gra próbuje zagrać ją od razu, a przy blokadzie przeglądarki – przy pierwszym dotknięciu menu.
- bgm-backstage.mp3 – spokojny bluesowy riff na przesterowanej gitarze, ~45 s, pętla
- bgm-bis.mp3 – szybki thrash, ~60 s, pętla
- jingle-victory.mp3 – krótki triumfalny riff, ~6 s
- jingle-defeat.mp3 – opadający, smutny riff z feedbackiem, ~5 s

## Status: zrobione (2026-12-12)
- Wszystkie pliki z sekcji 1–4 są w `assets/` (1 wariant każdy, mp3 128 kbps, cisza na początku przycięta).
- Głosy: zapowiadacz – „Marunio” (WZWY41HpsUVj15DdpPEX), okrzyki bohatera – „Rob – Tough & Calloused” (2ajXGJNYBR0iNHpS4VZb, zachrypnięty) – 6 okrzyków: YEAAAH, GŁOŚNIEJ, ROCK AND ROLL, HEAVY METAL, DAWAJ, NA MAKSA, model eleven_v4.
  SFX: eleven_text_to_sound_v3, muzyka: eleven_music_v2_5. Flow w ElevenLabs: „Metal Spire – audio”.
- Podpięcie w `index.html`: klucze w `AUDIO_FILES`, `AudioManager.say()` (jedna kwestia lektora naraz),
  `playBgm()` (menu / etap / BIS / backstage), `jingle()` (wygrana / porażka). Brak pliku → stara synteza albo cisza.

## Aktualizacja (2026-12-15)
- Okrzyki bohatera nagrane od nowa polskim głosem „Adam – Approachable and Raspy” (o11yegU3CL24TZ1qcm6b): JEEEAH, GŁOŚNIEJ, ROKENROL, HEWI METAL, DAWAJ, NA MAKSA.
- Solo GIG (`sfx/gig-solo.mp3`) nagrane od nowa – akord wybrzmiewa do ciszy (5 s).
- Nowa trasa: lektor `t-*.mp3` (zapowiedzi etapów, elity, bossów, akt II, wygrana/porażka), bossowie `b-<boss>-spawn/half/death.mp3`,
  okrzyki zwykłych wrogów `f-<id>.mp3` (sąsiad, krytyk, bywalec, bramkarz, weteran, królowa, FOS, DJ, producent, paparazzi) – jeden na walkę, zawsze przy elicie, w zwykłej walce 60%.
- Napoje `sfx/pot-*.mp3`, wydarzenia `sfx/ev-open/good/bad.mp3`.

### 2026-12-15 – muzyka etapów
- Usunięty martwy wpis `bgm.mp3` (plik nie istniał, dawał 404 w konsoli).
- Nowe utwory (ElevenLabs Music v2.5, po 1 wariancie, instrumentalne, ~2 min, -15 LUFS):
  `bgm-6.mp3` Rzeźnia Pub (groove death metal), `bgm-7.mp3` Cyber Arena (industrial/cyber metal), `bgm-8.mp3` Złote Koloseum (glam pop-metal/disco).
- `TRASA[].mus` wskazuje własny utwór etapu; `bgm` zostaje (rytm bohatera, synteza) i służy jako zapas, gdy pliku `mus` brak.
- Teraz każdy z 8 etapów nowej trasy ma osobną muzykę, oprócz Amfiteatru, który dalej gra bgm-5.

### 2026-12-15 – silnik dźwięku (pikanie, przycięcia, okrzyki)
- Pikanie: na wolniejszym łączu sprawdzanie plików poddawało się po 6 s i dźwięki zostawały na zawsze „w trakcie ładowania”, więc grała synteza zastępcza (pisk 880 Hz przy wyborze karty, tykanie przy dobieraniu). Teraz pliki pobiera `fetch` (z ponowieniem przy błędzie sieci), a synteza gra tylko przy prawdziwym braku pliku (404).
- Przycięcia: każdy efekt tworzył nowy odtwarzacz `<audio>` (`cloneNode`). Teraz efekty i głosy grają przez Web Audio (`SfxHandle`), dekodowane raz i trzymane w pamięci (limit ~32 MB, najdawniej używane wypadają); krótkie efekty są dekodowane w tle po pierwszym dotknięciu. Muzyka zostaje na `<audio>`.
- Okrzyki metalowca mają pierwszeństwo: wstrzymują bieżącą kwestię lektora/wroga; kwestie, które przyjdą w trakcie okrzyku, czekają w kolejce; potem kolejka, a gdy pusta – dokończenie wstrzymanej. Zawsze gra najwyżej jeden głos.

### 2026-12-15 – ukryty etap (Stara Trasa)
- Lektor (ElevenLabs v4, głos lektora, po 1 wariancie, lekki pogłos, -16 LUFS): `t-bonus-intro`, `t-bonus-1..5` (zapowiedzi legend), `t-bonus-win`, `t-bonus-lose`.
- Dawni bossowie odzywają się swoimi starymi plikami `boss-N-spawn/death` po zapowiedzi lektora; muzyka `bgm-1..5`.
