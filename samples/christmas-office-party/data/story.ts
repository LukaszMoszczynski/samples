// The day in acts. This is the one place to add more: drop the photo as assets/photos/NN.webp + NN-sm.webp
// (1600 and 800 px long side, no EXIF) and append it to an act, or append a new act (the afternoon ball comes next).
// Every act hangs its polaroids on a garland; the prop decides what stands beside them:
// "rosette" a winner's rosette, "palm" the office palm decorating itself, "pirate" a speech bubble and a treasure map,
// "gift" a gift to unwrap, "menu" a menu roulette that always lands on pizza.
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
export interface GiftProp { kind: 'gift'; label: string; button: string; again: string; surprises: string[] }
export interface MenuProp { kind: 'menu'; title: string; label: string; dishes: string[]; final: string; button: string; again: string; verdicts: string[] }

export type ActProp = RosetteProp | PalmProp | PirateProp | GiftProp | MenuProp;
export type StoryAct = ActBase & { prop: ActProp };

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
    prop: {
      kind: 'gift',
      label: 'Jeden prezent został dla Ciebie.',
      button: 'Rozpakuj',
      again: 'Zapakuj z\u00a0powrotem',
      surprises: [
        'W\u00a0środku: skarpety w\u00a0renifery. Klasyka gatunku.',
        'W\u00a0środku: sweter z\u00a0reniferem, który świeci.',
        'W\u00a0środku: mniejsze pudełko. A\u00a0w\u00a0nim jeszcze mniejsze.',
      ],
    },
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
];

const largePhotos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/[0-9][0-9].webp', { eager: true });
const smallPhotos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/[0-9][0-9]-sm.webp', { eager: true });

export function resolvePhoto(photo: StoryPhoto): ResolvedPhoto {
  const large = largePhotos[`../assets/photos/${photo.file}.webp`]?.default;
  const small = smallPhotos[`../assets/photos/${photo.file}-sm.webp`]?.default;
  if (!large || !small) throw new Error(`Photo ${photo.file}: add assets/photos/${photo.file}.webp and ${photo.file}-sm.webp`);
  return { ...photo, large, small };
}
