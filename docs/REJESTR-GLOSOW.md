# Metal Spire — rejestr głosów
Zasada: jedna kwestia = jedno ujęcie ElevenLabs; bez dodatkowych wariantów lub ponownych generacji bez zgody. Zachowujemy istniejące głosy, używamy polskiej wymowy i lokalnych plików MP3, bez kluczy API w grze.

## Partia zatwierdzona 19.12.2026
Model: eleven_v4. Flow: IjIqsZOlv9pKHBR1PYvh.

| Postać | Głos | Voice ID | Generation ID | Plik | Tekst |
|---|---|---|---|---|---|
| Fałszujący Basista | Hubert | KhfdX4niDeMJpuDrWRaF | 0CVU7gNfua66N7XN01Ji | f-basista.mp3 | Bas jest. Tonacja w drodze. |
| Marudny Akustyk | Bartosz | k9StxIPTt5F2n6KF3HPn | exAeksyupqjPlRWnGge3 | f-akustyk.mp3 | U mnie na stole jest dobrze. |
| Fałszujący Support | Oskar | sd3idCHhLUAOp4MlT87O | 75i0wLnz3kJnvilbqkeS | f-support.mp3 | Jesteśmy przed wami. Artystycznie też. |
| Zbuntowany Roadie | Dorian | 6YA7KL6VKpKWMz5fDrs7 | m3yUYVH3bKeaE8RMtupr | f-roadie.mp3 | Przedłużacz też ma swoje granice. |

Odtwarzanie: istniejący kanał AudioManager.say, bez zmian zasad walki i zapisu. Pliki w assets/vox; aktualizowane hasze precache.

## Druga partia zatwierdzona 19.12.2026
Model: eleven_v4. Flow: IjIqsZOlv9pKHBR1PYvh.

| Postać | Głos | Voice ID | Generation ID | Plik | Tekst |
|---|---|---|---|---|---|
| Maniak Moshpitu | Martin | nlGXRqv9zk8sExaj47M0 | uSXuSjeroiJyg9zCWIl8 | f-maniak.mp3 | To próba czy wirówka?! |
| Laserowy Ochroniarz | Maciej v2 | uYdQvzQCLvm4TYMhpGQ8 | TqwcmAVSJ18kntw4mPGx | f-laser.mp3 | Identyfikator poproszę. Nawet w kosmosie. |
| Ochroniarz VIP | Paul | bpLiXadLIBTlejk7KIRg | o2JAc6fF8od29P2yvhLj | f-vip.mp3 | Strefa VIP nie zna akordów. |
| Piekielny Techniczny | Edmund | o3G3wOQ1hQ513RtGHo6Z | iFGVclOlmcGuAHgSxLxQ | f-techniczny.mp3 | Kto podpisał ten kabel? |
| Banshee Dysfunkcji | Małgorzata | TnepOWvCpmm2lVT4EIHB | ybKqJLDBF2E2iPUugOE3 | f-banshee.mp3 | Mój szept ma własny wzmacniacz. |

## Trzecia partia zatwierdzona 19.12.2026
Model: eleven_v4. Flow: IjIqsZOlv9pKHBR1PYvh.

| Postać | Głos | Voice ID | Generation ID | Plik | Tekst |
|---|---|---|---|---|---|
| Właściciel Piwnicy | Kamil | k4pwbpzo9LzBgpVEqamn | 54RKI3xzf2OPMRYD4abg | f-wlasciciel.mp3 | Scena ma cztery metry. Ambicje większe. |
| Rzeźnik z Zaplecza | Tomasz | bNwTHNehsVFANP3oAi0z | Z5PsEAuW5DTzWSAXyBVw | f-rzeznik.mp3 | Grafik napięty jak struna E. |
| Błotny Pogo-Maniak | Karol | MFzDxjx2bqXRuUCGoKgW | RLuvnZaIYOMRCUwCMgSy | f-pogo.mp3 | Białe trampki? Odważna decyzja. |
| Trójgłowy Ogar Moshpitu | Adrian | uPeXyAUvljDRLYs8zgwt | MQXxc8gub9ECsT75EQet | f-ogar.mp3 | Trzy głowy. Jedna lista utworów. |

Szczur: okrzyki na wejście zatwierdzone 19.12.2026 i wdrożone (patrz niżej).

## Kwestie sarkastyczne – partia 1 (19.12.2026)
Wybór użytkownika z `docs/PROPOZYCJE-KWESTII.md` (numery jak w tamtym pliku, część z poprawkami użytkownika). Model: eleven_v4, 1 ujęcie na kwestię, te same głosy co dotąd. Flow: IjIqsZOlv9pKHBR1PYvh. Przycięta cisza, -18 LUFS, mono 128 kbps.
Odtwarzanie: wrogowie – co druga okazja na komentarz przy karcie wroga (`voxQuip`), tekst kwestii jako napis; metalowiec – 30% po wygranej zwykłej walce (`HERO_QUIPS`); lektor – po starcie trasy.
Szczur (36, 38, 39) i Pirotechnik (56, 57, 58) – patrz uzupełnienie niżej.

| Nr | Postać | Głos | Voice ID | Generation ID | Plik | Tekst |
|---|---|---|---|---|---|---|
| 1 | Metalowiec | Adam – Approachable and Raspy | o11yegU3CL24TZ1qcm6b | w9Cr0VziJpxLasGNBWAz | q-hero-1.mp3 | Gram za przejazd… i to w jedną stronę. |
| 4 | Metalowiec | Adam – Approachable and Raspy | o11yegU3CL24TZ1qcm6b | WrYVNose1wDsUvxe8u19 | q-hero-4.mp3 | ZAiKS wypłacił mi trzy czterdzieści. Kupię strunę. Jedną. |
| 10 | Lektor | Metal Spire – Lektor | ja0zt2XgYKR7tU8MAjiv | z4aAONnu0deKgqJIkuvE | q-lektor-10.mp3 | Bilety wyprzedane! Wszystkie trzy! |
| 11 | Wkurzony Sąsiad | Gabriel | HykeIPCsJGD2Ke2B6jEs | GwOcq8KwLWdVFPZwTiFE | q-sasiad-11.mp3 | Cisza nocna, ja pierdolę! |
| 12 | Wkurzony Sąsiad | Gabriel | HykeIPCsJGD2Ke2B6jEs | BGMsFXu4tbul3YbbIuOl | q-sasiad-12.mp3 | Dzwonię do straży miejskiej. I do spółdzielni. I do mamy! |
| 13 | Wkurzony Sąsiad | Gabriel | HykeIPCsJGD2Ke2B6jEs | 6Gt3pEGaCoHRbaDvhGMT | q-sasiad-13.mp3 | Też grałem w zespole. Potem dorosłem i kupiłem wiertarkę. |
| 15 | Fałszujący Basista | Hubert | KhfdX4niDeMJpuDrWRaF | wK6XwBxk9Qg4g4BXcbKd | q-basista-15.mp3 | Cztery struny, zero przelewów. |
| 18 | Fałszujący Basista | Hubert | KhfdX4niDeMJpuDrWRaF | 9iwszxEH4EUNqKcHnSKJ | q-basista-18.mp3 | Gram w pięciu zespołach. W żadnym nie zarabiam. |
| 19 | Marudny Akustyk | Bartosz | k9StxIPTt5F2n6KF3HPn | A7Ditd7Wt2YkiypXa9TB | q-akustyk-19.mp3 | Na próbie brzmiało dobrze. Na fakturze też ładnie wygląda. |
| 21 | Marudny Akustyk | Bartosz | k9StxIPTt5F2n6KF3HPn | qRQoYmssXUOeQV232yIg | q-akustyk-21.mp3 | Wszystko jest w riderze. Którego nikt nie czytał. |
| 22 | Marudny Akustyk | Bartosz | k9StxIPTt5F2n6KF3HPn | QKI6A94bq5oh0WoZjcK3 | q-akustyk-22.mp3 | Ja tylko kręcę gałkami. Głośność to kwestia interpretacji. |
| 23 | Zblazowany Krytyk | Maks | relIjtcZUm59LCnmL7vw | MPetCmEo5xCPPllqEDRp | q-krytyk-23.mp3 | Trzy gwiazdki. Jedna za frekwencję, dwie za catering. |
| 24 | Zblazowany Krytyk | Maks | relIjtcZUm59LCnmL7vw | HM22lrfJP4l8HVsQxf9q | q-krytyk-24.mp3 | Słyszałem to już w osiemdziesiątym szóstym… Wtedy brzmiało lepiej… |
| 26 | Zblazowany Krytyk | Maks | relIjtcZUm59LCnmL7vw | IY6MddO7YNzOkPrHABF5 | q-krytyk-26.mp3 | To nie jest metal. To jest content. |
| 28 | Pijany Bywalec | Ryszard | 306vd9PrCSpUbvxdTJtU | c4cS9ggNTJhOlWUpGB62 | q-bywalec-28.mp3 | Zagrajcie coś znanego… Może Skolim? |
| 29 | Pijany Bywalec | Ryszard | 306vd9PrCSpUbvxdTJtU | 9bAzlJbTiqz4PUnsqSWF | q-bywalec-29.mp3 | Wejście za darmo? To ja biorę dwa! |
| 30 | Pijany Bywalec | Ryszard | 306vd9PrCSpUbvxdTJtU | 7O2Ad2TeEqNMiWuYnyqW | q-bywalec-30.mp3 | Barman, na zeszyt! Jak zawsze! |
| 31 | Właściciel Piwnicy | Kamil | k4pwbpzo9LzBgpVEqamn | HFCeYHHkEIkRjEcWp8gf | q-wlasciciel-31.mp3 | Płacę ekspozycją. I paluszkami. |
| 34 | Właściciel Piwnicy | Kamil | k4pwbpzo9LzBgpVEqamn | y5czYNTZPS4zoUKqDYle | q-wlasciciel-34.mp3 | Gażę rozliczymy z utargu baru. Pijcie więcej. |
| 35 | Właściciel Piwnicy | Kamil | k4pwbpzo9LzBgpVEqamn | rrzgq89yQ8ngdBN6IZZ9 | q-wlasciciel-35.mp3 | Sanepid ma tu wstęp. Ale się boi. |
| 40 | Fałszujący Support | Oskar | sd3idCHhLUAOp4MlT87O | YjcZNx84yDD4SnJIAEVh | q-support-40.mp3 | Gramy za darmo. Za to dwie godziny! |
| 41 | Fałszujący Support | Oskar | sd3idCHhLUAOp4MlT87O | MOA54KDH3WWRSswcpLyW | q-support-41.mp3 | Sprzedaliśmy dwanaście biletów… mama wpadła z koleżankami… |
| 43 | Fałszujący Support | Oskar | sd3idCHhLUAOp4MlT87O | 15irZta3X85WBjjqOz5z | q-support-43.mp3 | Promujemy płytę. Wydaną za pożyczkę od babci. |
| 44 | Ochroniarz z Bramki | Warsaw Raw | 4sTkAZ73VySRfc1SEE97 | pgAXeCQvrKPtTGohR8Yh | q-bramkarz-44.mp3 | Na liście cię nie ma. Na liście nikogo nie ma. |
| 46 | Ochroniarz z Bramki | Warsaw Raw | 4sTkAZ73VySRfc1SEE97 | zulAVf858yPdervmIS70 | q-bramkarz-46.mp3 | Butelki zostają przy wejściu. |
| 47 | Ochroniarz z Bramki | Warsaw Raw | 4sTkAZ73VySRfc1SEE97 | nRek23vNpbRyNVYQeT03 | q-bramkarz-47.mp3 | Ja jestem na umowie zlecenie. Ty zaraz będziesz na umowie z podłogą. |
| 48 | Maniak Moshpitu | Martin | nlGXRqv9zk8sExaj47M0 | zsiYbCvr47nKZ4DSDFvT | q-maniak-48.mp3 | Ubezpieczenie? Moim ubezpieczeniem jest ściana śmierci! |
| 49 | Maniak Moshpitu | Martin | nlGXRqv9zk8sExaj47M0 | 7ZgG7WFE0D8LzXJz8goq | q-maniak-49.mp3 | L4 po pogo nie dostaniesz. Sprawdzałem. |
| 50 | Maniak Moshpitu | Martin | nlGXRqv9zk8sExaj47M0 | EnIyEk5q5Tae6gHgVmph | q-maniak-50.mp3 | Glany za czterysta złotych. Kolano z NFZ. |
| 53 | Zbuntowany Roadie | Dorian | 6YA7KL6VKpKWMz5fDrs7 | Owc3TctqbsgtXMbypGxQ | q-roadie-53.mp3 | Umowa o dzieło. Dzieło: przenieś szafę. |
| 54 | Zbuntowany Roadie | Dorian | 6YA7KL6VKpKWMz5fDrs7 | tZ7JGkNRhtQHcrohHn2d | q-roadie-54.mp3 | Ten kabel przeżył trzy zespoły i dwie upadłości. |
| 55 | Zbuntowany Roadie | Dorian | 6YA7KL6VKpKWMz5fDrs7 | 4WBmfydMGTArjuCvTeiG | q-roadie-55.mp3 | Nie dotykaj! To nie moje, to z leasingu. |
| 60 | Weteran Thrashu | Rafał | Pf3gemeo1TeJ5cCLFI3k | 9CYI0mu0KJ5C4pl8YUbh | q-weteran-60.mp3 | Grałem thrash, kiedy kaseta kosztowała pół wypłaty. |
| 61 | Weteran Thrashu | Rafał | Pf3gemeo1TeJ5cCLFI3k | m7RBCwFSZgjuDcdKX7LE | q-weteran-61.mp3 | Nagrywaliśmy w piwnicy na magnetofon szwagra. |
| 62 | Weteran Thrashu | Rafał | Pf3gemeo1TeJ5cCLFI3k | z076CidKooRfh6RdG5Ka | q-weteran-62.mp3 | Kiedyś teksty cięła cenzura. Teraz algorytm. |
| 63 | Weteran Thrashu | Rafał | Pf3gemeo1TeJ5cCLFI3k | MA9qPgQEkyXULHYzfKt0 | q-weteran-63.mp3 | Za komuny nie było kasy. Teraz też nie ma. |
| 65 | Królowa Moshpitu | Klara | bbmn0Y0Nfq3JSdGEZw3G | rJhSHBWgzBkr9kjCld0h | q-krolowa-65.mp3 | Glany z drugiej ręki, pięść z pierwszej! |
| 68 | Rzeźnik z Zaplecza | Tomasz | bNwTHNehsVFANP3oAi0z | BzhEUBVDj9MebI34PCrT | q-rzeznik-68.mp3 | Mielę jak ZUS: regularnie i bez pytania. |
| 69 | Rzeźnik z Zaplecza | Tomasz | bNwTHNehsVFANP3oAi0z | HVKZkBLP3KbLqgba8UEQ | q-rzeznik-69.mp3 | Pracuję na czarno. Jak twoje koszulki. |
| 70 | Rzeźnik z Zaplecza | Tomasz | bNwTHNehsVFANP3oAi0z | Oqv0CMPzHIDDUqGbjZwi | q-rzeznik-70.mp3 | Zaplecze nie ma kamer. Rozumiemy się? |
| 71 | Rzeźnik z Zaplecza | Tomasz | bNwTHNehsVFANP3oAi0z | p6wa1kKVE2dJAOI8OJ7D | q-rzeznik-71.mp3 | Tu się płaci gotówką i milczeniem. |
| 72 | Władca Rzeźni | Metal Spire – Władca Rzeźni | wm24znRO1gdIEbXdwysh | ah4kyIPAOHudvIdPK9Fh | q-wladcaRzezni-72.mp3 | Moja rzeźnia ma stawkę zero. Zero VAT-u i zero litości. |
| 73 | Władca Rzeźni | Metal Spire – Władca Rzeźni | wm24znRO1gdIEbXdwysh | ZmKl2P1J33LqAGowmKGo | q-wladcaRzezni-73.mp3 | Każdy zespół płaci haracz. Nazywamy to opłatą techniczną. |
| 74 | Władca Rzeźni | Metal Spire – Władca Rzeźni | wm24znRO1gdIEbXdwysh | tzUJM3PXwedd60Uhbm2o | q-wladcaRzezni-74.mp3 | Kontrola skarbowa była tu raz. Została na zawsze. |
| 75 | Władca Rzeźni | Metal Spire – Władca Rzeźni | wm24znRO1gdIEbXdwysh | V7ecggI3On3F6ZZ6cYrd | q-wladcaRzezni-75.mp3 | Tnę koszty. I basistów. |
| 77 | Błotny Pogo-Maniak | Karol | MFzDxjx2bqXRuUCGoKgW | QBptuVG2MOzFFlsbdCyD | q-pogo-77.mp3 | Karnet za sześć stów, a toaleta i tak w błocie! |
| 78 | Błotny Pogo-Maniak | Karol | MFzDxjx2bqXRuUCGoKgW | SSVoBIOOfNPLEmMfiF1E | q-pogo-78.mp3 | Mama myśli, że jestem na obozie językowym. |
| 79 | Błotny Pogo-Maniak | Karol | MFzDxjx2bqXRuUCGoKgW | 6R7nXaqFDYsMY6YtawxJ | q-pogo-79.mp3 | Kąpiel? Liczy się tylko błoto i deszcz! |

### Uzupełnienie partii 1 (19.12.2026)
Szczur – głos „Parasyte – Dweller in the Deep-Dark” (zaakceptowany przez użytkownika); Pirotechnik – nowy głos „Casper – Energetic & Natural” (zwariowany, szybki, podniecony).

| Nr | Postać | Głos | Voice ID | Generation ID | Plik | Tekst |
|---|---|---|---|---|---|---|
| 36 | Zmutowany Szczur Piwniczny | Parasyte | k1fCGnhRbXzd6bzwlD2B | sZ5FkzCF2u2jU807j1E8 | q-szczur-36.mp3 | Kable smakują lepiej niż wasze demo. |
| 38 | Zmutowany Szczur Piwniczny | Parasyte | k1fCGnhRbXzd6bzwlD2B | sYjSIexzB8YtBPT3W4wO | q-szczur-38.mp3 | Sanepid był, sanepid wyszedł. Ja zostałem. |
| 39 | Zmutowany Szczur Piwniczny | Parasyte | k1fCGnhRbXzd6bzwlD2B | HYDR1oLQPb1M1iDoZIoF | q-szczur-39.mp3 | Też żyję z resztek po barze. Jak wy. |
| 56 | Szalony Pirotechnik | Casper | D8ErlhVOf4GjkEycIO7I | g6FhcxsSfM3zQNUPV8T7 | q-pirotechnik-56.mp3 | Pozwolenia? Mam zapalniczkę i odwagę! |
| 57 | Szalony Pirotechnik | Casper | D8ErlhVOf4GjkEycIO7I | 4iJHSj9gnUXnRSB81wEA | q-pirotechnik-57.mp3 | Przyjechała straż pożarna! Myśleli, że to część występu! |
| 58 | Szalony Pirotechnik | Casper | D8ErlhVOf4GjkEycIO7I | 7xzWaEqrvrbUzdrvIZN6 | q-pirotechnik-58.mp3 | Ubezpieczyciel rozłączył się przy słowie „sufit”! |

### Szczur – okrzyki na wejście do walki (zatwierdzone 19.12.2026)
Głos „Parasyte – Dweller in the Deep-Dark” (k1fCGnhRbXzd6bzwlD2B), eleven_v4, próbki z `odsluch/`. `FOE_BARK.szczur` losuje jeden z trzech.

| Plik | Generation ID | Tekst |
|---|---|---|
| f-szczur-1.mp3 | jGMi2qAcNv6DCbRaDGpd | Sss... Jeszcze jeden riff i przegryzę wam kable! |
| f-szczur-2.mp3 | ugQhfcpCIIV7mTcd9Pz0 | Nawet kanalizacja lepiej brzmi! |
| f-szczur-3.mp3 | HVDUIh4xEBpYZHxMVp4Q | Wy macie zespół, ja mam czterysta kuzynów! |

## Kwestie sarkastyczne – partia 2 (19.12.2026)
Wybór użytkownika z `docs/PROPOZYCJE-KWESTII.md` (nr 135 z poprawką użytkownika). Model eleven_v4, 1 ujęcie, flow IjIqsZOlv9pKHBR1PYvh, -18 LUFS. Nowe głosy: Weteran Pola Namiotowego i Neonowy Raver (wcześniej bez głosu).

| Nr | Postać | Głos | Voice ID | Generation ID | Plik | Tekst |
|---|---|---|---|---|---|---|
| 81 | Festiwalowy Ochroniarz FOS | Jarosław | ihTsqWCgsTDbANOCuZD2 | AEOxjy2tAcCuWS1L677Z | q-fos-81.mp3 | Własne jedzenie zakazane. Kanapka za trzydzieści dziewięć. |
| 82 | Festiwalowy Ochroniarz FOS | Jarosław | ihTsqWCgsTDbANOCuZD2 | aNHtMyIsg13KEDLTYFqW | q-fos-82.mp3 | Jestem wolontariuszem. Płacą mi koszulką i doświadczeniem. |
| 84 | Weteran Pola Namiotowego | Tomek – Everyday Normal Guy (nowy) | 0ay66p7SVfAYrmas5ygt | ceg6igoKIMVAWLb4G0g6 | q-namiot-84.mp3 | Mój namiot pamięta denominację. |
| 87 | Weteran Pola Namiotowego | Tomek – Everyday Normal Guy (nowy) | 0ay66p7SVfAYrmas5ygt | zLGyLNp1IOuAiXFub6IX | q-namiot-87.mp3 | Kuchenka, konserwa, wolność. Inflacja mnie nie dotyczy. |
| 99 | Laserowy Ochroniarz | Maciej v2 | uYdQvzQCLvm4TYMhpGQ8 | IOwAs8VlX7jLCuywHSN4 | q-laser-99.mp3 | RODO zabrania mi pamiętać twoją twarz. Celować nie zabrania. |
| 102 | Neonowy Raver | Rafał – Shorts (nowy) | n43FS3PKCYT1oBmytSND | E5ePpGxXYzNVclQ2D9JH | q-raver-102.mp3 | Metal? Fajny. Mój tata go słuchał! |
| 105 | Mechaniczny Perkusista | Metal Spire – Mechaniczny Perkusista | 2KFDWkHjkeheQnxV7bJk | hS91S1AJtW2lUTvGdVX5 | q-perkusista-105.mp3 | Nie męczę się, nie choruję, nie płacę składek. Idealny pracownik. |
| 108 | Chciwy Producent | Krzysztof | QIU6zMkfEjumYmNZxpZ2 | wkQUsehxNIzPevfpq9vl | q-producent-108.mp3 | Podpisz. Prawa majątkowe do śmierci plus siedemdziesiąt lat. |
| 110 | Chciwy Producent | Krzysztof | QIU6zMkfEjumYmNZxpZ2 | MwxbJsKXeYoekIXH4007 | q-producent-110.mp3 | Twój singiel jest świetny. Dlatego go nie wydamy. |
| 112 | Chciwy Producent | Krzysztof | QIU6zMkfEjumYmNZxpZ2 | 2enMfnljS8hptbyxCOkN | q-producent-112.mp3 | Streaming płaci grosze. Z tego jeszcze potrącimy. |
| 113 | Natrętny Paparazzi | Matt | 2llmX0Y95w2k29vWD9Tf | Fi8xjwJ3xf0x4ApfcgSB | q-paparazzi-113.mp3 | Uśmiech! Twój upadek będzie trendował! |
| 115 | Natrętny Paparazzi | Matt | 2llmX0Y95w2k29vWD9Tf | 34l6EXU6oA2hetLmWbyE | q-paparazzi-115.mp3 | Płacą mi od kliknięcia. Upadnij jeszcze raz! |
| 116 | Natrętny Paparazzi | Matt | 2llmX0Y95w2k29vWD9Tf | ARKILx1cOGG4jFhNwpbK | q-paparazzi-116.mp3 | Prawo do wizerunku? Słodkie. |
| 118 | Ochroniarz VIP | Paul | bpLiXadLIBTlejk7KIRg | qCNt3uQI9eBjCfrNg6LG | q-vip-118.mp3 | Lista gości dłuższa niż setlista. |
| 121 | Król Popu | Metal Spire – Król Popu | Nu3Pswr6eWimc3tVsxqv | 2wp7GJ4hNjrQWq3yX8jW | q-krolPopu-121.mp3 | Kochani! Śpiewam z playbacku, płacę z dotacji! |
| 124 | Król Popu | Metal Spire – Król Popu | Nu3Pswr6eWimc3tVsxqv | w7NVvRyxR9nW6z3eheJ5 | q-krolPopu-124.mp3 | Dni Miasta płacą mi więcej za pół godziny występu, niż wam nazbiera się z wydania trzech płyt. |
| 125 | Król Popu | Metal Spire – Król Popu | Nu3Pswr6eWimc3tVsxqv | 50xl5mgpnee2n2DIi4kM | q-krolPopu-125.mp3 | Metal? Uroczy. Tylko nie mieści się w ramówce. |
| 127 | Piekielny Techniczny | Edmund | o3G3wOQ1hQ513RtGHo6Z | tFvvnNT8EhJ0hljc8PT4 | q-techniczny-127.mp3 | Kable z piekła, przejściówki z hurtowni. |
| 128 | Piekielny Techniczny | Edmund | o3G3wOQ1hQ513RtGHo6Z | m1jAqe3r3jqbz4zhpn8x | q-techniczny-128.mp3 | Prąd jest. Tylko agregat nieopłacony. |
| 129 | Piekielny Techniczny | Edmund | o3G3wOQ1hQ513RtGHo6Z | Db8UVkzZsU7f43wOmhDf | q-techniczny-129.mp3 | Uziemienie? To koncert, nie elektrownia. |
| 130 | Banshee Dysfunkcji | Małgorzata | TnepOWvCpmm2lVT4EIHB | cSsW2EdnwvGLnx6HrIUZ | q-banshee-130.mp3 | Krzyczę za darmo. Jak zespół na premierze płyty. |
| 131 | Banshee Dysfunkcji | Małgorzata | TnepOWvCpmm2lVT4EIHB | t30SM9ZttFaC45ESAYzT | q-banshee-131.mp3 | Mój głos ma sprzężenie i zaległości w ZUS. |
| 132 | Banshee Dysfunkcji | Małgorzata | TnepOWvCpmm2lVT4EIHB | 5ETtwGErRmQYeQGnXsbn | q-banshee-132.mp3 | Jęczę jak księgowa przy zamknięciu roku. |
| 135 | Trójgłowy Ogar Moshpitu | Adrian | uPeXyAUvljDRLYs8zgwt | FvSnIurViZihqK7YkdTP | q-ogar-135.mp3 | Jedna głowa słucha blacku, druga deathu, trzecia… Zenka Martyniuka. |
| 136 | Trójgłowy Ogar Moshpitu | Adrian | uPeXyAUvljDRLYs8zgwt | 3w44BDT3zeUMQM6H7B4E | q-ogar-136.mp3 | Pilnuję bramy piekła. I listy płac. |
| 138 | Władca Ciszy | Metal Spire – Władca Ciszy | gFQakNpAwEtYaq92qtva | NJVk5AXNhiZzS5jEVOXV | q-wladcaCiszy-138.mp3 | Najlepszy koncert to ten bez hałasu. I bez kosztów. |
| 139 | Władca Ciszy | Metal Spire – Władca Ciszy | gFQakNpAwEtYaq92qtva | HLAIEEpsBsBOJezTSZ6y | q-wladcaCiszy-139.mp3 | Zamykam kluby. Decybel po decybelu. |
| 142 | Władca Ciszy | Metal Spire – Władca Ciszy | gFQakNpAwEtYaq92qtva | udfINRw2LMjboPuAMLQA | q-wladcaCiszy-142.mp3 | Skargi sąsiadów to moje paliwo. |

## Kwestie sarkastyczne – partia 3 (19.12.2026)
Runda 2 propozycji (bez US/ZUS/RODO), wybór użytkownika (165 i 193 z poprawkami). eleven_v4, 1 ujęcie, flow IjIqsZOlv9pKHBR1PYvh, -18 LUFS.
Dawni bossowie Starej Trasy dostali nowe głosy z polskiej biblioteki; ich kwestie są w `VOX_QUIPS` pod pełną nazwą postaci.
Lektor: `LEKTOR_QUIPS` – jedna losowa po starcie trasy i 15% szans po wygranej zwykłej walce (metalowiec 30%).

| Nr | Postać | Głos | Voice ID | Generation ID | Plik | Tekst |
|---|---|---|---|---|---|---|
| 158 | Metalowiec | Adam – Approachable and Raspy | o11yegU3CL24TZ1qcm6b | MNlSoQi46JqlJOHKEEEu | q-hero-158.mp3 | Gram w trzech zespołach. Próby mamy w jednym garażu. |
| 159 | Metalowiec | Adam – Approachable and Raspy | o11yegU3CL24TZ1qcm6b | 8p5A9hiQv0wAyt6ZAi3m | q-hero-159.mp3 | Kostkę zgubiłem w drugim utworze. Ambicje w pierwszym. |
| 160 | Metalowiec | Adam – Approachable and Raspy | o11yegU3CL24TZ1qcm6b | qGabrWu0FgEGk9SU1cQj | q-hero-160.mp3 | Mama pyta, kiedy prawdziwa praca. Jutro, mamo. Po bisie! |
| 163 | Lektor | Metal Spire – Lektor | ja0zt2XgYKR7tU8MAjiv | rDDPSI5KMPJEulWBUnec | q-lektor-163.mp3 | Merch dostępny przy wyjściu! Rozmiar jeden: za duży! |
| 164 | Lektor | Metal Spire – Lektor | ja0zt2XgYKR7tU8MAjiv | 250Ynh8P6HUSG3VbQhyN | q-lektor-164.mp3 | Na scenę wchodzi gwiazda wieczoru… zaraz po próbie dźwięku! |
| 165 | Lektor | Metal Spire – Lektor | ja0zt2XgYKR7tU8MAjiv | WwhR6OppxloIglDLTheC | q-lektor-165.mp3 | Prosimy nie rzucać na scenę butelek – szkoda kaucji pięćdziesiąt groszy! |
| 166 | Fałszujący Basista | Hubert | KhfdX4niDeMJpuDrWRaF | WAGtrGFnh5Po6o67JqvT | q-basista-166.mp3 | Stroję się od dziewięćdziesiątego ósmego. |
| 167 | Fałszujący Basista | Hubert | KhfdX4niDeMJpuDrWRaF | ua2Cd57bLyen6SGJnVXz | q-basista-167.mp3 | Basista to gitarzysta, który się poddał. Ale z godnością. |
| 168 | Fałszujący Basista | Hubert | KhfdX4niDeMJpuDrWRaF | GYCYXsbNbX5ya04V2KVA | q-basista-168.mp3 | Na plakacie mnie nie ma. Na scenie też mnie nie słychać. |
| 169 | Fałszujący Basista | Hubert | KhfdX4niDeMJpuDrWRaF | shw5eWLI1pU6tBed5PG7 | q-basista-169.mp3 | Cztery struny i jedna nadzieja: że perkusista pomyli się pierwszy. |
| 170 | Królowa Moshpitu | Klara | bbmn0Y0Nfq3JSdGEZw3G | oLHl8zTjfq4a3om4h8UY | q-krolowa-170.mp3 | Krąg się sam nie zrobi. Rozsuwać się! |
| 171 | Królowa Moshpitu | Klara | bbmn0Y0Nfq3JSdGEZw3G | loJ4TtRQHoi9WthgW6EN | q-krolowa-171.mp3 | Pozer? Pokaż naszywki. Szyte ręcznie, nie z sieciówki. |
| 173 | Królowa Moshpitu | Klara | bbmn0Y0Nfq3JSdGEZw3G | frM25CmCkC9bqMZqosrp | q-krolowa-173.mp3 | Ściana śmierci? Dla mnie to rozgrzewka. |
| 175 | Festiwalowy Ochroniarz FOS | Jarosław | ihTsqWCgsTDbANOCuZD2 | rrKQaEG0xQlRKRTHo3w4 | q-fos-175.mp3 | Opaska nie ta. Koncert nie ten. Bramka po lewej. |
| 176 | Festiwalowy Ochroniarz FOS | Jarosław | ihTsqWCgsTDbANOCuZD2 | LkEgK6egY1EizsDZacFN | q-fos-176.mp3 | Barierka nie jest instrumentem. Proszę z niej zejść. |
| 179 | Weteran Pola Namiotowego | Tomek | 0ay66p7SVfAYrmas5ygt | fywrQXDA7fVkzwZ4OORj | q-namiot-179.mp3 | Mój śpiwór pamięta trzy headlinery i jedną powódź. |
| 180 | Weteran Pola Namiotowego | Tomek | 0ay66p7SVfAYrmas5ygt | V4DeNdZSsV3FqwnMBhOr | q-namiot-180.mp3 | Śledź od namiotu to mój jedyny majątek. |
| 181 | Weteran Pola Namiotowego | Tomek | 0ay66p7SVfAYrmas5ygt | QBYrszVUU2pehcMe696L | q-namiot-181.mp3 | Prysznic? Raz w roku. Na festiwalu jazzowym. |
| 183 | Władca Błota i Deszczu | Metal Spire – Władca Błota | jgl2uYarchbLY0MobceZ | ZhrCx5mfJWwVH2PzVjyZ | q-wladcaBlota-183.mp3 | Deszcz pada tylko wtedy, gdy gracie solówkę. |
| 184 | Władca Błota i Deszczu | Metal Spire – Władca Błota | jgl2uYarchbLY0MobceZ | QJqaM6GGKayCqfTG9x35 | q-wladcaBlota-184.mp3 | Białe buty? Za chwilę brązowe. |
| 185 | Władca Błota i Deszczu | Metal Spire – Władca Błota | jgl2uYarchbLY0MobceZ | JKLpmJXUTlW1heNL4U6r | q-wladcaBlota-185.mp3 | Błoto pamięta każdy festiwal. Ja też. |
| 188 | Cyber-DJ | Milan | Pi85ZJmCbQNBRhQJ2nsi | WkzwDN5AS07FdZk3FF3j | q-dj-188.mp3 | Gitarę zastąpiłem przyciskiem. Gitarzystę też. |
| 189 | Cyber-DJ | Milan | Pi85ZJmCbQNBRhQJ2nsi | 4zd6ilzSwwuIMF0fJDPG | q-dj-189.mp3 | Zagrałem dziś trzy sety. Wszystkie z jednego pendrive’a. |
| 192 | Laserowy Ochroniarz | Maciej v2 | uYdQvzQCLvm4TYMhpGQ8 | dPv70x3df8NGv9JPY4zH | q-laser-192.mp3 | Świecę ludziom w oczy. Zawodowo. |
| 193 | Laserowy Ochroniarz | Maciej v2 | uYdQvzQCLvm4TYMhpGQ8 | zFlGEzAmTCUOjhWHBbcE | q-laser-193.mp3 | Identyfikator poproszę. |
| 196 | Neonowy Raver | Rafał – Shorts | n43FS3PKCYT1oBmytSND | Hpj0rWUOZeFEl187bmUV | q-raver-196.mp3 | Sto czterdzieści BPM to dla mnie spacer! |
| 197 | Neonowy Raver | Rafał – Shorts | n43FS3PKCYT1oBmytSND | vaDowdYDXz3h4rjFw15e | q-raver-197.mp3 | Czarne koszulki? Słaba widoczność w nocy. |
| 200 | Mechaniczny Perkusista | Metal Spire – Mechaniczny Perkusista | 2KFDWkHjkeheQnxV7bJk | gyyxnuxiBMktWDG531W1 | q-perkusista-200.mp3 | Nie potrzebuję przerwy. Ani piwa. Ani oklasków. |
| 201 | Mechaniczny Perkusista | Metal Spire – Mechaniczny Perkusista | 2KFDWkHjkeheQnxV7bJk | Jsm408OD87LkAALyRBbA | q-perkusista-201.mp3 | Wykryto błąd w rytmie. Źródło: ty. |
| 202 | Ochroniarz VIP | Paul | bpLiXadLIBTlejk7KIRg | BIuYOlWeH92OsUMtGo0I | q-vip-202.mp3 | Strefa VIP: drink gratis, godność za dopłatą. |
| 203 | Ochroniarz VIP | Paul | bpLiXadLIBTlejk7KIRg | Uo07lc69CqKewzCrVEin | q-vip-203.mp3 | Sponsor w pierwszym rzędzie, fani za barierką. |
| 205 | Ochroniarz VIP | Paul | bpLiXadLIBTlejk7KIRg | ZNMZZOA6GHJ4HLB3Zta1 | q-vip-205.mp3 | Bez zaproszenia nie wchodzisz. Z zaproszeniem też się zastanowię. |
| 206 | Trójgłowy Ogar Moshpitu | Adrian | uPeXyAUvljDRLYs8zgwt | JNYSTwt9H3GsmB7jrI1R | q-ogar-206.mp3 | Trzy głowy, trzy etaty, jedna miska. |
| 207 | Trójgłowy Ogar Moshpitu | Adrian | uPeXyAUvljDRLYs8zgwt | z7k8Vu4VSsxrcmfl4tb1 | q-ogar-207.mp3 | Szczekam na pozerów. Pracy mam pełne łapy. |
| 209 | Trójgłowy Ogar Moshpitu | Adrian | uPeXyAUvljDRLYs8zgwt | l2YAJyGPhfrKonUcHs0N | q-ogar-209.mp3 | Aport? Tylko kostką do gitary. |
| 211 | Opętana Marionetka | Pola – Głęboki naturalny (nowy) | lqJpYZ185uAhVny7fXot | EdH30FFwbKvGfxyBpWO3 | q-marionetka-211.mp3 | Sznurki trzyma wytwórnia. Ja tylko macham. |
| 212 | Opętana Marionetka | Pola – Głęboki naturalny (nowy) | lqJpYZ185uAhVny7fXot | qXi9BSXhmg3RbTywjUk8 | q-marionetka-212.mp3 | Wolność artystyczna? Wpisz w aneks. |
| 213 | Opętana Marionetka | Pola – Głęboki naturalny (nowy) | lqJpYZ185uAhVny7fXot | 3k27AN2kclRikQWtnMKV | q-marionetka-213.mp3 | Tańczę, jak mi menedżer zagra. |
| 214 | Cień z Ognistymi Oczami | Bruno Siak – suspense & thrill (nowy) | JxVKcxm9wtnCYEs8V00p | vXDOWzMStsrdFpfDwZqW | q-cien-214.mp3 | Gram tylko w zaciemnionych klubach. |
| 215 | Cień z Ognistymi Oczami | Bruno Siak – suspense & thrill (nowy) | JxVKcxm9wtnCYEs8V00p | O1nKxHxOUFJgdlZ84lMP | q-cien-215.mp3 | Oczy mi płoną. Jak budżet na promocję. |
| 216 | Cień z Ognistymi Oczami | Bruno Siak – suspense & thrill (nowy) | JxVKcxm9wtnCYEs8V00p | wFNxicdCDAeeF8DGQ13N | q-cien-216.mp3 | Jestem cieniem dawnej gwiazdy. Dosłownie. |
| 217 | Piekielny Demon | Patryk – Deep and Mysterious (nowy) | 6NJSmKqvyC5gS4qslstw | QJW6J2ZsaWvdEPWFiZFn | q-demon-217.mp3 | Sprzedałeś duszę za kontrakt? Czytałeś drobny druk? |
| 218 | Piekielny Demon | Patryk – Deep and Mysterious (nowy) | 6NJSmKqvyC5gS4qslstw | kWLNDoDz483JYpgyahwt | q-demon-218.mp3 | Ogień w gratisie. Siarka płatna osobno. |
| 219 | Piekielny Demon | Patryk – Deep and Mysterious (nowy) | 6NJSmKqvyC5gS4qslstw | 0V0mJ1MABTfGUpqUHTXp | q-demon-219.mp3 | W piekle też jest lista gości. Ciebie na niej nie ma. |
| 220 | Żelazny Kolos | Matthew – Deep, Strong (nowy) | 28so2yP9L8SycxQrLqK5 | IznalWF5Jbzux5NktyXy | q-kolos-220.mp3 | Ciężki jak przegląd techniczny busa zespołu. |
| 221 | Żelazny Kolos | Matthew – Deep, Strong (nowy) | 28so2yP9L8SycxQrLqK5 | K2lJyaGoTf5TgsufdFzj | q-kolos-221.mp3 | Para i hałas. Jak na każdej próbie. |
| 222 | Żelazny Kolos | Matthew – Deep, Strong (nowy) | 28so2yP9L8SycxQrLqK5 | wylNFUL3QZoU5tAq3FY6 | q-kolos-222.mp3 | Jestem z żelaza. Jak tour manager w dniu wypłaty. |
| 223 | Bestia Pełni Księżyca | Marcin Polish Narrator (nowy) | GvFYRPRytx7jphnfTmpN | b0qtI78TbdZQ2A7ehthS | q-bestia-223.mp3 | Wyję przy pełni. Wy przy strojeniu. |
| 224 | Bestia Pełni Księżyca | Marcin Polish Narrator (nowy) | GvFYRPRytx7jphnfTmpN | nxe2PDiTXKL0wnRfPuzD | q-bestia-224.mp3 | Gryzę jak recenzja w poniedziałek. |
| 225 | Bestia Pełni Księżyca | Marcin Polish Narrator (nowy) | GvFYRPRytx7jphnfTmpN | SKgC2Vbd8zG7dsKG8PJz | q-bestia-225.mp3 | Pełnia raz w miesiącu. Próby też. |

## Trójgłowy Ogar – zmiana głosu na Malyx (19.12.2026)
Głos: „Malyx – Echoey, Menacing and Deep Demon” (vfaqCOvlrKi4Zp7C2IAm), eleven_v4, 1 ujęcie, -15 LUFS. Wszystkie kwestie Ogara w grze mówi teraz Malyx.
- Nagrane od nowa: f-ogar (ZS4ZaAefRlHBpBFlDvvn), q-ogar-135 (fneTqZ0ZfbgFy9ReqPr4), q-ogar-136 (PVVKfCRyChtxKrf3Tpwx), q-ogar-206 (6gZXzwUuaaM3qvRplINw), q-ogar-207 (ijxwE3l9hG7ZesLGPM1C), q-ogar-209 (PirzpTgToduyLWEUUq3K).
- Dodane z panelu odsłuchu: q-ogar-m3 (XhpG1kR3tOWsBUZfVfy9), q-ogar-m4 (VlttUlboHvdsrpByMvsv), q-ogar-m5 (ZLAESHBzl2rPmROQnsgT), q-ogar-m7 (qonP5rFEbSEanqhmEdVF).

## Szczur – poprawiona kwestia (19.12.2026)
f-szczur-3: „Wy macie zespół, ja mam czterystu kuzynów!” (MeVJ7dQSWEraX0Hg0ON0), zastępuje wersję „czterysta”.

## Właściciel Piwnicy – nowy głos (19.12.2026)
Zaprojektowany głos „Metal Spire – Właściciel Piwnicy” (e7otYNfyWDmuNaNXSOGO): chytry, 45–50 lat, zachrypnięty, z cygarem, odchrząkuje i spluwa (wybór użytkownika: propozycja 2). eleven_v4, 1 ujęcie, -15 LUFS.
Nagrane od nowa: f-wlasciciel (qxgCtligoxJaV3KFOHSv), q-wlasciciel-31 (kGtqfdLG2lCNpv609cYa), q-wlasciciel-34 (87sbkIvw8doRMeLCL4l4), q-wlasciciel-35 (8G3SLnzh0rcpfpU25tHB).

## Neonowy Raver – nowy głos (19.12.2026)
Zaprojektowany głos „Metal Spire – Neonowa Raverka” (82h5kcBDZr6xmVvqtz1X): ok. 20-letnia dziewczyna w masce przeciwpyłowej, żywiołowa (wybór użytkownika: propozycja 2). eleven_v4, 1 ujęcie. Po generacji efekt maski w ffmpeg (pasmo 220–2400 Hz, podbicie 1,1 kHz, krótkie odbicie), potem -15 LUFS.
Nagrane od nowa: q-raver-102 (mK44RswhMypiFZlYCrjJ), q-raver-196 (P9YiIWeqkciu3cNBihwa), q-raver-197 (uRmrKEkhgnNAa5Q1ZE8u).
Nowy odgłos przyjęcia ciosu hurt-raver.mp3 (SFX 2fYbjNda89dvLzx8Gfq1): kobiece stęknięcie zza maski, ten sam filtr, -19,4 LUFS jak inne hurt-*.

## Ochrona VIP – nowy głos (19.12.2026)
Zaprojektowany głos „Metal Spire – Ochrona VIP” (goFPmJktqR4m0pq8pg7g): postawny Afroamerykanin ok. 45 lat, głęboki ciepły bas, polski z amerykańskim akcentem (druga tura projektu, propozycja 3). Zastępuje „Paul”. eleven_v4, 1 ujęcie, -15 LUFS.
Nagrane od nowa: f-vip (nvb0sdRARXN5va3RnLDk), q-vip-118 (jdqHKEf8lFxcBGFOHTLz), q-vip-202 (VWfPtq8Te8Svto5ygq9F), q-vip-203 (D1ZnTdW1gRR4rfrfb4L6), q-vip-205 (eHhUhMAUkpl5S8gYjD6C).

## Chciwy Producent – nowy głos (19.12.2026)
Zaprojektowany głos „Metal Spire – Chciwy Producent” (hDduaAM38XnW7MmUz644): ok. 55–60 lat, z cygarem, zachrypnięty od alkoholu i dymu (propozycja 3). Zastępuje „Krzysztof”. eleven_v4, 1 ujęcie, z naturalnymi przerywnikami (wdech, chrząknięcie, „hmm”, „eee”, „no…”), -15 LUFS.
Nagrane od nowa: f-producent (ex07xTFO6WFt5S65kShk), q-producent-108 (ZlaXk2Jzex2255YaDFGg), q-producent-110 (OJvaEvQygCzHfTyudDoE), q-producent-112 (3j7XsSJMSPdoBVCMF5Px).

## Król Popu – zmiana kwestii 124 (19.12.2026)
Nowy tekst: „Dni Miasta płacą mi więcej za pół godziny występu, niż wam nazbiera się z wydania trzech płyt.” Głos bez zmian (Metal Spire – Król Popu, Nu3Pswr6eWimc3tVsxqv), generacja ZVP5m0wJCdHySW9unrbW, -15 LUFS.
