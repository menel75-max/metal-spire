# 🤘 Heavy Metal Deck – World Tour

**Metalowo-rockowa karciana gra roguelike w stylu Slay the Spire, zrobiona z myślą o pionowym ekranie telefonu.**

Wyrusz w trasę koncertową jako Metalowiec w skórzanej kurtce i białych wysokich butach. Statyw od mikrofonu, kabel od gitary i solówki GIG to Twoja broń przeciwko potworom z metalowych tekstów.

### ▶️ [Zagraj teraz w przeglądarce](https://menel75-max.github.io/metal-spire/)

![Heavy Metal Deck – World Tour](og-image.jpg)

---

## 📱 Zrzuty ekranu

| Menu główne | Walka i combo | Karta wroga |
|:---:|:---:|:---:|
| ![Menu](docs/menu.jpg) | ![Walka](docs/walka.jpg) | ![Karta wroga](docs/karta-wroga.jpg) |

---

## 🎸 O grze

- **Trasa w 5 etapach**, a na każdym boss z własną talią kart, umiejętnością i animacjami:
  1. Opętana Marionetka – Cmentarz w deszczu
  2. Cień z Ognistymi Oczami – Teatr Marionetek
  3. Piekielny Demon – Piekielna Arena
  4. Żelazny Kolos – Żelazny Pociąg
  5. Bestia Pełni Księżyca – Wiktoriańskie Miasteczko (finał)
- **Tryb BIS** – po finale grasz dalej bez końca z coraz silniejszymi, losowymi przeciwnikami.
- **64 karty gracza** w 12 archetypach (Shredder, Moshpit, Ściana Wzmacniaczy, Czarny Rytuał, Grzmot Perkusji, Łańcuchy, Żelazna Barierka, Księga Cieni, Kostka Przeznaczenia, Pirotechnika, Złota Płyta, Róg Wikinga). Każda ma wersję ulepszoną.
- **24 karty wrogów** – w swojej turze wróg wykłada kilka kart na środek sceny.
- **Relikty**, **Backstage** (odpoczynek albo ulepszenie karty), **karty-klątwy**, Zatrucie, Krwawienie, Podatność, Ogłuszenie i więcej.
- **Rekordy** zapisywane w przeglądarce: ukończone trasy, rekordowy etap, zagrane GIG-i i obrażenia.
- **Smaczki**: animowany bohater i potwory, tłum pod sceną, licznik combo, zbliżenie przy dobiciu bossa, ślady za lecącymi kartami i wibracje (Android).

## 🕹️ Jak grać

1. Co turę masz **3 Decybele** (energię) i dobierasz **5 kart**.
2. **Dotknij kartę**, żeby zobaczyć jej podgląd. Dotknij ponownie albo **przeciągnij w górę**, żeby ją zagrać.
3. **4 karty ataku** ładują pasek **GIG** – darmowe solo za 22 obrażeń.
4. Gdy skończą się Decybele, tura kończy się sama.
5. Po każdej walce wybierasz **1 z 3 kart** do talii, a w Backstage odpoczywasz albo ulepszasz kartę.

**Najlepiej grać na telefonie.** Na Androidzie gra przechodzi na pełny ekran po starcie trasy. Na iPhonie dodaj ją do ekranu początkowego (Udostępnij → Do ekranu początkowego), żeby ukryć pasek przeglądarki.

## 🛠️ Technologia

- Jeden plik `index.html` – czysty HTML, CSS i JavaScript, bez bibliotek i bez budowania.
- Grafiki z zielonym tłem są wycinane w przeglądarce na ukrytym `<canvas>`, a arkusze kart dzielone na pojedyncze ilustracje.
- Muzyka i efekty z plików MP3. Gdy jakiegoś pliku brakuje, gra generuje dźwięk przez Web Audio API.
- Działa na GitHub Pages. Wystarczy wgrać `index.html`, `manifest.webmanifest`, `og-image.jpg` i folder `assets/`.

## 📁 Struktura plików

```
index.html              – cała gra
manifest.webmanifest    – ikona i pełny ekran po dodaniu do ekranu głównego
og-image.jpg            – miniaturka do podglądu linku
assets/                 – grafiki (.webp), muzyka i efekty (.mp3), ikony
docs/                   – zrzuty ekranu do tego README
```

Nowe grafiki możesz wgrywać do `assets/` jako `.webp` albo `.png` (gra najpierw szuka `.webp`). GitHub Pages rozróżnia wielkość liter w nazwach plików.

## 🎵 Muzyka i dźwięki

- Etap 1: *Heavy Doom Dark Metal* – alec_koff (Pixabay)
- Etapy 2, 3 i 4: utwory thrash i power metalowe – nickpanek (Pixabay)
- Etap 5: *Boss Battle Heavy Metal* – davidgallie (Pixabay)
- Efekty uderzenia i solo GIG: wygenerowane w ElevenLabs
- Pozostałe dźwięki: generowane na żywo przez Web Audio API
