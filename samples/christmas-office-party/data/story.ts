// The day in acts. This is the one place to add more: drop the photo as assets/photos/NN.webp + NN-sm.webp
// (1600 and 800 px long side, no EXIF) and append it to an act, or append a new act.
// An act hangs its polaroids on a garland; its optional prop decides what stands beside them:
// "rosette" a winner's rosette, "palm" the office palm decorating itself, "pirate" a speech bubble and a treasure map,
// "menu" a menu roulette that always lands on pizza, "carpet" a red carpet with camera flashes, "ornament" an ornament
// being made, "challenge" a 20-second challenge timer, "talk" overheard speech bubbles, "retake" a clapperboard that
// switches between the act's two takes, "taxi" a ride home to order. "booth" is different: the act's photo (a photo-booth strip)
// prints out of a booth instead of hanging on the garland. Without a prop the garland stands alone, centred.
import type { ImageMetadata } from 'astro';

export interface StoryPhoto {
  file: string;
  alt: string;
  caption: string;
  label?: string;
}

interface ActBase {
  id: string;
  number: string;
  title: string;
  lede: string;
  photos: StoryPhoto[];
}

export interface RosetteProp { kind: 'rosette'; title: string; score: string; detail: string; note: string }
export interface PalmProp { kind: 'palm'; caption: string }
export interface PirateProp { kind: 'pirate'; bubble: string; mapLabel: string; mark: string }
export interface MenuProp { kind: 'menu'; title: string; label: string; dishes: string[]; final: string; button: string; again: string; verdicts: string[] }

export interface CarpetProp { kind: 'carpet'; caption: string }
export interface OrnamentProp { kind: 'ornament'; caption: string }
export interface BoothProp { kind: 'booth'; label: string; printing: string }
export interface TalkProp { kind: 'talk'; title: string; bubbles: string[] }
export interface RetakeProp { kind: 'retake'; title: string; takes: string[] }
export interface TaxiProp { kind: 'taxi'; label: string; button: string; again: string; statuses: string[] }
export interface ChallengeProp { kind: 'challenge'; title: string; intro: string; start: string; stop: string; started: string; done: string; stopped: string; tasks: string[] }

export type ActProp = RosetteProp | PalmProp | PirateProp | MenuProp | CarpetProp | OrnamentProp | BoothProp | ChallengeProp | TalkProp | RetakeProp | TaxiProp;
export type StoryAct = ActBase & { prop?: ActProp };

export interface ResolvedPhoto extends StoryPhoto {
  large: ImageMetadata;
  small: ImageMetadata;
}

export const acts: StoryAct[] = [
  {
    id: 'akt-1',
    number: 'Akt I · Poranek',
    title: 'Mistrz Pizzy i\u00a0kręgli',
    lede: 'Wczoraj Pan Paweł wygrał tor\u00a02 na kręglach. Dziś rano dostał fartuch z\u00a0własnym portretem i\u00a0tytułem, którego nikt nie odważy się podważyć. Kariera rozwija się w\u00a0dwóch dyscyplinach naraz.',
    photos: [
      {
        file: '01',
        alt: 'Pan Paweł w\u00a0biurze, w\u00a0czapce i\u00a0czarnym fartuchu z\u00a0nadrukiem „Pan Paweł, Mistrz Pizzy” i\u00a0rysunkiem kucharza z\u00a0pizzą. W\u00a0tle biurka i\u00a0okna z\u00a0widokiem na kamienice.',
        caption: 'Fartuch na miarę mistrza. Pizza jeszcze w\u00a0drodze.',
        label: 'Prezent!',
      },
    ],
    prop: {
      kind: 'rosette',
      title: 'Mistrz toru\u00a02',
      score: '208\u00a0punktów',
      detail: 'najlepsza gra wieczoru: 121',
      note: 'Wynik z\u00a0części\u00a01, potwierdzony przez VAR.',
    },
  },
  {
    id: 'akt-2',
    number: 'Akt II · Choinka',
    title: 'Choinka w\u00a0wersji tropikalnej',
    lede: 'Choinki w\u00a0biurze nie było, więc obowiązki przejęła palma. Przyjęła je z\u00a0godnością: prezenty pod spodem, rzeka i\u00a0Stare Miasto za oknem. Brakowało tylko lampek, więc obok dorysowały się same.',
    photos: [
      {
        file: '02',
        alt: 'Stos prezentów i\u00a0świątecznych toreb pod biurową palmą przy oknie; za szybą rzeka i\u00a0zabudowa Starego Miasta.',
        caption: 'Palma w\u00a0roli choinki. Zero igieł na dywanie.',
      },
      {
        file: '03',
        alt: 'Łukasz „Złoty”, kierownik zespołu, w\u00a0polarze i\u00a0czapce stoi obok prezentów pod palmą; za oknem rzeka i\u00a0kolorowe kamienice.',
        caption: 'Złoty kierownik osobiście kontroluje jakość prezentów. Wczoraj prowadził na torze\u00a02 po pierwszej grze (104:87), dziś prowadzi inwentaryzację.',
        label: 'Kontrola: OK',
      },
    ],
    prop: { kind: 'palm', caption: 'Palma po dekoracji. Wersja poglądowa.' },
  },
  {
    id: 'akt-3',
    number: 'Akt III · Abordaż',
    title: 'Pirat na pokładzie',
    lede: 'Między jednym prezentem a\u00a0drugim biuro przejął Szymon: kapelusz z\u00a0czaszką, przepaska na oku, kolczyk i\u00a0mina prawdziwego kapitana. Wczoraj na kręglach zaliczył największy skok między grami (z\u00a039 na 72\u00a0punkty), więc dziś abordaż to formalność.',
    photos: [
      {
        file: '04',
        alt: 'Szymon w\u00a0pirackim kapeluszu z\u00a0czaszką, z\u00a0przepaską na oku i\u00a0kolczykiem robi piracką minę. Na koszulce kot w\u00a0czapce Mikołaja i\u00a0napis „Not again…”; na ścianie balon „Happy 40th Birthday”, obok palma.',
        label: '+33 na kręglach',
        caption: 'Balon z\u00a040. urodzin wisi tu od półtora roku. Najdłużej zatrudniony członek zespołu.',
      },
    ],
    prop: {
      kind: 'pirate',
      bubble: 'Arrr! Kto zakopał prezenty pod palmą?',
      mapLabel: 'Mapa skarbów: od biurka do palmy',
      mark: 'Prezenty',
    },
  },
  {
    id: 'akt-4',
    number: 'Akt IV · Rozpakowywanie',
    title: 'Wielkie rozpakowywanie',
    lede: 'Papier szeleści, wstążki lecą na podłogę, a\u00a0każdy prezent jest oglądany z\u00a0każdej strony. Biuro na kwadrans zamienia się w\u00a0sortownię paczek.',
    photos: [
      {
        file: '05',
        alt: 'Biuro: przy biurkach zespół rozpakowuje prezenty. Jedna osoba siedzi z\u00a0czerwoną torbą z\u00a0choinką, dwie inne pochylają się nad paczką w\u00a0niebieskim papierze; pod oknem palma, na ścianie balon.',
        caption: 'Tryb skupienia: rozpakowywanie.',
      },
    ],
  },
  {
    id: 'akt-5',
    number: 'Akt V · Obiad',
    title: 'Najtrudniejsza decyzja dnia: menu',
    lede: 'Restauracja, długi stół i\u00a0karty dań. Zapadła cisza jak przed wdrożeniem na produkcję. Ktoś trzyma się za głowę, ktoś trzeci raz czyta tę samą stronę.',
    photos: [
      {
        file: '06',
        alt: 'Zespół przy stole w\u00a0restauracji pochyla się nad kartami dań; na pierwszym planie Łukasz „Złoty” w\u00a0polarze, w\u00a0głębi ktoś trzyma dłoń na czole. Na stole lampka, młynek do pieprzu i\u00a0butelka wody, za oknem świąteczne lampki.',
        caption: 'Poziom skupienia: wyższy niż na jakimkolwiek spotkaniu. Złoty kierownik czyta kartę jak specyfikację.',
      },
    ],
    prop: {
      kind: 'menu',
      title: 'Karta dań',
      label: 'Dziś wybieram:',
      dishes: ['Pierogi z\u00a0kapustą', 'Barszcz z\u00a0uszkami', 'Karp', 'Burger', 'Sałatka', 'Makaron', 'Zupa dnia'],
      final: 'Pizza',
      button: 'Wybierz danie',
      again: 'Losuj jeszcze raz',
      verdicts: [
        'Decyzja zapadła: pizza. Pan Paweł kiwa głową z\u00a0uznaniem.',
        'Drugie losowanie: znowu pizza. Mistrz Pizzy nie zostawia złudzeń.',
        'Los nie kłamie: pizza. Zawsze pizza.',
      ],
    },
  },
  {
    id: 'akt-6',
    number: 'Akt VI · Wieczór',
    title: 'Czerwony dywan',
    lede: 'Wieczorem marynarki zamiast swetrów. Czerwony dywan, kurtyna ze światełek i\u00a0choinka, tym razem prawdziwa. Zespół wchodzi na bal jak na premierę.',
    photos: [
      {
        file: '08',
        alt: 'Czterech mężczyzn z\u00a0zespołu przy wejściu na bal, z\u00a0przodu po prawej Szymon w\u00a0szarej marynarce. Czerwony dywan, oświetlona choinka, czerwona kurtyna i\u00a0kurtyna ze światełek.',
        caption: 'Wejście gwiazd. Szymon dziś bez pirackiego kapelusza, choinka bez zastępstwa.',
      },
    ],
    prop: { kind: 'carpet', caption: 'Flesze w\u00a0gotowości.' },
  },
  {
    id: 'akt-7',
    number: 'Akt VII · Kolacja',
    title: 'Kolacja przy kryształach',
    lede: 'Okrągły stół, czarny obrus i\u00a0stroik z\u00a0kryształów tak wysoki, że rozmowy toczyły się wokół niego jak wokół choinki. Ważne sprawy omówione, talerze też.',
    photos: [
      {
        file: '07',
        alt: 'Zespół przy okrągłym stole na balu: czarny obrus, talerze z\u00a0kolacją i\u00a0wysoki stroik z\u00a0kryształów, srebrnych bombek i\u00a0białych kwiatów. Tło sali rozmyte.',
        caption: 'Stroik zajął honorowe miejsce na środku. Zespół: wszystkie pozostałe.',
      },
    ],
  },
  {
    id: 'akt-8',
    number: 'Akt VIII · Warsztaty',
    title: 'Warsztaty ozdób',
    lede: 'Gałązki jodły, miseczki koralików, wstążki i\u00a0nożyczki. Przy stole warsztatowym zapada skupienie godne code review: każdy koralik na swoim miejscu.',
    photos: [
      {
        file: '10',
        alt: 'Warsztaty ozdób świątecznych: na długim stole gałązki jodły, nożyczki i\u00a0miseczki z\u00a0koralikami; przy stole siedzą i\u00a0stoją osoby z\u00a0zespołu. Napis na teczce i\u00a0tło sali rozmyte.',
        caption: 'Ozdoby w\u00a0produkcji. Termin wdrożenia: jeszcze przed północą.',
      },
    ],
    prop: { kind: 'ornament', caption: 'Ozdoba krok po kroku: gałązka, koraliki, kokarda.' },
  },
  {
    id: 'akt-9',
    number: 'Akt IX · Fotobudka',
    title: 'Fotobudka',
    lede: 'Okulary z\u00a0reniferami, czapki Mikołaja, czapki kapitańskie i\u00a0jeden szturmowiec. Fotobudka wydrukowała dowód, że zespół umie się bawić w\u00a0trzech ujęciach.',
    photos: [
      {
        file: '09',
        alt: 'Pasek z\u00a0fotobudki „Winter Party” z\u00a0trzema zdjęciami zespołu w\u00a0przebraniach: okulary z\u00a0reniferami, czapki Mikołaja, czapki kapitańskie i\u00a0hełm szturmowca. Twarze na brzegach kadrów rozmyte.',
        caption: 'Trzy ujęcia, zero powtórek. Pasek prosto z\u00a0drukarki.',
      },
    ],
    prop: { kind: 'booth', label: 'Fotobudka', printing: 'Drukuję…' },
  },
  {
    id: 'akt-10',
    number: 'Akt X · Łupy',
    title: 'Łupy wieczoru',
    lede: 'Z\u00a0balu nikt nie wrócił z\u00a0pustymi rękami: gra „20 Sekund Challenge”, Monopoly, torba i\u00a0przypinka. Teraz tylko znaleźć wieczór na pierwszą partię.',
    photos: [
      {
        file: '11',
        alt: 'Na stole po balu: pudełko gry „20 Sekund Challenge”, Monopoly, czarna torba i\u00a0przypinka; obok dwie osoby z\u00a0zespołu: Szymon z\u00a0założonymi rękami i\u00a0Seba z\u00a0Kleczy Dolnej pokazujący znak pokoju. Napisy na torbie i\u00a0przypince oraz tło sali rozmyte.',
        caption: 'Szymon pilnuje łupów jak skarbu z\u00a0mapy. Gra na 20\u00a0sekund i\u00a0Monopoly na 4\u00a0godziny.',
      },
    ],
    prop: {
      kind: 'challenge',
      title: '20\u00a0sekund',
      intro: 'Twoja kolej. Wylosuj zadanie i\u00a0zmieść się w\u00a0czasie.',
      start: 'Start: 20\u00a0sekund',
      stop: 'Stop',
      started: 'Start! Masz 20\u00a0sekund.',
      done: 'Czas minął! Zadanie zaliczone na słowo honoru.',
      stopped: 'Zatrzymane. Spróbuj jeszcze raz.',
      tasks: [
        'Powiedz „Wesołych Świąt” w\u00a0trzech językach.',
        'Wymień pięć rzeczy w\u00a0kolorze swetra.',
        'Zanuć kolędę bez słów.',
        'Narysuj palcem w\u00a0powietrzu renifera.',
      ],
    },
  },
  {
    id: 'akt-11',
    number: 'Akt XI · Rozmowy',
    title: 'Rozmowy przy stole',
    lede: 'Po kolacji krzesła idą w\u00a0ruch: jedni siedzą, inni stoją, a\u00a0przy każdym stole toczy się osobna narada. Kilka zdań udało się podsłuchać.',
    photos: [
      {
        file: '12',
        alt: 'Sala balowa: przy okrągłym stole siedzą i\u00a0stoją osoby z\u00a0zespołu, rozmawiają i\u00a0się uśmiechają. Stoliki innych gości w\u00a0tle rozmyte.',
        caption: 'Narada na stojąco. Porządek obrad: brak.',
      },
      {
        file: '13',
        alt: 'Trzech mężczyzn z\u00a0zespołu przy stole: Szymon patrzy w\u00a0obiektyw, drugi się uśmiecha, Seba z\u00a0Kleczy Dolnej zerka na telefon.',
        caption: 'Szymon słucha, drugi się śmieje, Seba sprawdza produkcję.',
      },
      {
        file: '15',
        alt: 'Dwóch mężczyzn z\u00a0zespołu przy stole: jeden coś tłumaczy i\u00a0gestykuluje, Szymon słucha z\u00a0założonymi rękami i\u00a0się śmieje.',
        caption: 'Retrospektywa roku w\u00a0wersji skróconej. Szymon zgłasza +33 na kręglach jako wynik kwartału.',
      },
    ],
    prop: {
      kind: 'talk',
      title: 'Podsłuchane przy stołach:',
      bubbles: [
        '…i\u00a0wtedy wdrożyliśmy w\u00a0piątek.',
        'Kto jeszcze idzie do fotobudki?',
        'Ten ticket zamkniemy w\u00a0styczniu. Chyba.',
        'Do Nowego Roku zero spotkań!',
      ],
    },
  },
  {
    id: 'akt-12',
    number: 'Akt XII · Dubel',
    title: 'Jeszcze jedno zdjęcie?',
    lede: 'Łukasz przy stole, obok Sylwia, autorka najlepszej gry na torze\u00a01 (106\u00a0punktów). Fotograf poprosił o\u00a0jeszcze jedno ujęcie i\u00a0je dostał. Przełącz ujęcia i\u00a0porównaj.',
    photos: [
      {
        file: '14',
        alt: 'Łukasz przy stole na balu patrzy w\u00a0bok, siedząca obok Sylwia uśmiecha się do niego. W\u00a0tle różowe światła sali.',
        caption: 'Ujęcie 1: Łukasz kończy anegdotę, Sylwia słucha z\u00a0uśmiechem.',
      },
      {
        file: '16',
        alt: 'To samo miejsce chwilę później: Łukasz patrzy w\u00a0obiektyw, Sylwia obok spogląda na aparat z\u00a0powątpiewaniem.',
        caption: 'Ujęcie 2: Sylwia ocenia pomysł na »jeszcze jedno zdjęcie«.',
      },
    ],
    prop: { kind: 'retake', title: 'Ujęcie', takes: ['Ujęcie 1', 'Ujęcie 2'] },
  },
  {
    id: 'akt-13',
    number: 'Akt XIII · Wyjście',
    title: 'Wyjście w\u00a0wielkim stylu',
    lede: 'Bal się kończy, ale z\u00a0balu nie wychodzi się po cichu. Sylwia i\u00a0Pan Paweł, wczorajszy mistrz toru\u00a02 (208\u00a0punktów), opuszczają salę krokiem prosto z\u00a0czerwonego dywanu. Przełącz kroki.',
    photos: [
      {
        file: '17',
        alt: 'Sylwia w\u00a0granatowej sukience i\u00a0Pan Paweł w\u00a0koszuli w\u00a0kratę wychodzą z\u00a0sali balowej, Pan Paweł niesie torbę. Torba i\u00a0goście w\u00a0tle rozmyci.',
        caption: 'Krok 1: Mistrz Pizzy i\u00a0kręgli opuszcza salę z\u00a0tytułem.',
      },
      {
        file: '18',
        alt: 'Ten sam korytarz chwilę później: Sylwia pokazuje znak pokoju, Pan Paweł uśmiecha się do aparatu. Torba i\u00a0goście w\u00a0tle rozmyci.',
        caption: 'Krok 2: Sylwia i\u00a0Pan Paweł zauważają aparat. Pozowanie wznowione.',
      },
    ],
    prop: { kind: 'retake', title: 'Krok', takes: ['Krok 1', 'Krok 2'] },
  },
  {
    id: 'akt-14',
    number: 'Akt XIV · Powrót',
    title: 'Koniec balu',
    lede: 'Ostatnie selfie przy kurtynie, ostatni kciuk w\u00a0górę przed wejściem i\u00a0brukowana ulica. Śnieg pada coraz gęściej, a\u00a0wszyscy szukają kursu: do domu albo do hotelu.',
    photos: [
      {
        file: '19',
        alt: 'Pożegnalne selfie przy czerwonej kurtynie i\u00a0prezentach: Łukasz po lewej, w\u00a0środku Pan Paweł, po prawej Sylwia. Goście w\u00a0tle rozmyci.',
        caption: 'Selfie na pożegnanie. Łukasz trzyma telefon, więc wszyscy są w\u00a0kadrze.',
      },
      {
        file: '20',
        alt: 'Nocą przed wejściem do budynku Seba z\u00a0Kleczy Dolnej pokazuje kciuk w\u00a0górę, za nim wychodzą Sylwia i\u00a0Pan Paweł. Flagi i\u00a0tabliczka przy drzwiach rozmyte.',
        caption: 'Seba z\u00a0Kleczy Dolnej zatwierdza zakończenie balu kciukiem w\u00a0górę. Sylwia i\u00a0Pan Paweł zamykają pochód.',
      },
      {
        file: '21',
        alt: 'Przed hotelem, w\u00a0którym nocowali Sylwia i\u00a0Seba: Sylwia w\u00a0zimowym płaszczu na brukowanej ulicy obok samochodu z\u00a0zapalonymi światłami, za nią idzie Seba z\u00a0Kleczy Dolnej, obok stoi kolega w\u00a0czapce. Tablica rejestracyjna rozmyta.',
        caption: 'Meta: hotel. Sylwia i\u00a0Seba z\u00a0Kleczy Dolnej dotarli pod hotel, reszta jedzie dalej.',
      },
    ],
    prop: {
      kind: 'taxi',
      label: 'Postój: bal → hotel / dom',
      button: 'Zamów kurs',
      again: 'Zamów jeszcze raz',
      statuses: [
        'Kurs przyjęty. Kierowca: renifer. Dojazd: 3\u00a0minuty.',
        'Drugi kurs w\u00a0drodze. Tym razem sanie.',
        'Trzeci kurs? Sylwia i\u00a0Seba już w\u00a0hotelu, reszta w\u00a0domach. Do zobaczenia za rok!',
      ],
    },
  },
];

const largePhotos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/[0-9][0-9].webp', { eager: true });
const smallPhotos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/[0-9][0-9]-sm.webp', { eager: true });

export function resolvePhoto(photo: StoryPhoto): ResolvedPhoto {
  const large = largePhotos[`../assets/photos/${photo.file}.webp`]?.default;
  const small = smallPhotos[`../assets/photos/${photo.file}-sm.webp`]?.default;
  if (!large || !small) throw new Error(`Photo ${photo.file}: add assets/photos/${photo.file}.webp and ${photo.file}-sm.webp`);
  return { ...photo, large, small };
}
