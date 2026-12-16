// The evening in acts. This is the one place to add more: drop the photo as assets/photos/NN.webp + NN-sm.webp
// (1600 and 800 px long side, no EXIF) and append it to an act, or append a new act.
// Layouts: "single" one big polaroid, "pair" polaroids side by side, "deck" a draggable pile, "booth" an auto-flipping
// photo booth (near-identical shots), "spotlight" one polaroid under a stage spotlight with a badge, "toast" one
// polaroid beside a tray of drawn glasses that fill up and clink (the toast fields), "feast" a pair under a row of
// hanging lanterns that light up and flicker, "neon" one polaroid beside a neon sign that flickers on (the neon field).
// An act may end with an outro: a line as shown on a screen, and a punchline under it.
import type { ImageMetadata } from 'astro';

export interface StoryPhoto {
  file: string;
  alt: string;
  caption: string;
  label?: string;
}

export interface StoryAct {
  id: string;
  number: string;
  title: string;
  lede: string;
  layout: 'single' | 'pair' | 'deck' | 'booth' | 'spotlight' | 'toast' | 'feast' | 'neon';
  badge?: string;
  toast?: { count: number; label: string; button: string; cheer: string };
  neon?: string[];
  photos: StoryPhoto[];
  outro?: { screen: string; punchline: string };
}

export interface ResolvedPhoto extends StoryPhoto {
  large: ImageMetadata;
  small: ImageMetadata;
}

export const acts: StoryAct[] = [
  {
    id: 'akt-0',
    number: 'Akt 0 · Zaproszenie',
    title: 'Program napisany na lustrze',
    lede: 'Zanim ktokolwiek wziął do ręki kulę, ktoś wziął flamaster. Lustro dostało nowy napis i\u00a0od tej chwili było jasne: to nie będzie zwykły wieczór.',
    layout: 'single',
    photos: [
      {
        file: '01',
        alt: 'Lustro z\u00a0napisem zrobionym flamastrem „Witamy w\u00a0CYRKU”: litery z\u00a0kropek jak żarówki, obok chmurka z\u00a0iskierkami; w\u00a0odbiciu osoba robi zdjęcie telefonem.',
        caption: 'Plakat wieczoru. Chmurka już wie, co się święci.',
      },
    ],
  },
  {
    id: 'akt-1',
    number: 'Akt I · Zbiórka',
    title: 'Najpierw strefa gastronomiczna',
    lede: 'Każdy porządny cyrk zaczyna się od przekąsek. Zbiórka przy food courcie, selfie dla potomnych i\u00a0pierwsze śledztwo wieczoru.',
    layout: 'pair',
    photos: [
      {
        file: '02',
        alt: 'Selfie trzech osób z zespołu w strefie gastronomicznej centrum handlowego; jedna z nich pokazuje znak pokoju.',
        caption: 'Skład wyjściowy. Znak pokoju na wypadek, gdyby kręgle chciały negocjować.',
      },
      {
        file: '03',
        alt: 'Kubek frytek i miseczka ketchupu na żółtej tacy, nad nimi rozmazana dłoń z frytką.',
        caption: 'Ręka rozmazana, bo tempo było olimpijskie.',
        label: 'Dowód rzeczowy nr\u00a01',
      },
    ],
  },
  {
    id: 'akt-2',
    number: 'Akt II · Tor',
    title: 'Dziesięć kręgli, zero litości',
    lede: 'Tu zaczyna się właściwy występ. Kule ważą swoje, kręgle stoją uparcie, a\u00a0tablica nad torem pamięta wszystko.',
    layout: 'deck',
    photos: [
      {
        file: '04',
        alt: 'Osoba w czarnym stroju wraca po rzucie wzdłuż toru; w tle tory, kręgle i ekrany z wynikami.',
        caption: 'Powrót z\u00a0linii rzutu z\u00a0miną „wszystko zgodnie z planem”. Kręgle mają inne zdanie.',
      },
      {
        file: '05',
        alt: 'Dwie osoby rzucają kulami na sąsiednich torach, za nimi stoi i kibicuje reszta zespołu.',
        caption: 'Dwa rzuty naraz. Publiczność kibicuje z\u00a0bezpiecznej odległości.',
      },
      {
        file: '06',
        alt: 'Ekrany z wynikami zawieszone nad torami, pod sufitem świecą różowe i zielone diody.',
        caption: 'Liczby nie kłamią, ale też niczego nie tłumaczą.',
        label: 'Dowód rzeczowy nr\u00a02',
      },
    ],
    outro: {
      screen: '0:00 · Aby kontynuować, skontaktuj się z\u00a0recepcją',
      punchline: 'Tak tor ogłosił koniec gry. Kręgle odetchnęły z\u00a0ulgą.',
    },
  },
  {
    id: 'akt-3',
    number: 'Akt III · Konferencja prasowa',
    title: 'Konferencja prasowa przy pizzy',
    lede: 'Po meczu zawodnicy stawili się przed mediami. Pytania o\u00a0wynik: bez komentarza. Pizza: bez reszty.',
    layout: 'booth',
    photos: [
      {
        file: '07',
        alt: 'Zespół przy długim stole z pizzą i piwem macha do aparatu, ujęcie 1 z 3.',
        caption: 'Ujęcie pierwsze: „bez pytań o\u00a0wynik”.',
      },
      {
        file: '08',
        alt: 'Ten sam stół z pizzą i piwem, zespół macha do aparatu, ujęcie 2 z 3.',
        caption: 'Ujęcie drugie: „naprawdę, bez pytań”.',
      },
      {
        file: '09',
        alt: 'Ten sam stół, zespół macha do aparatu, ujęcie 3 z 3.',
        caption: 'Ujęcie trzecie: „dobra, jedno pytanie”.',
      },
    ],
  },
  {
    id: 'akt-4',
    number: 'Akt IV · Posiłki',
    title: 'Dołączył Orzech',
    lede: 'Gdy stół był już nakryty, drużyna dostała wzmocnienie. Reflektor na wejście, fanfary w\u00a0tle: dołączył Orzech.',
    layout: 'spotlight',
    badge: '+1 do drużyny',
    photos: [
      {
        file: '10',
        alt: 'Zespół przy stole obok torów kręglarskich, na środku stołu wieża piwa z kranikiem; w tle tory i ekrany.',
        caption: 'Wieża stanęła na środku stołu. Logistyka bez zarzutu.',
      },
    ],
  },
  {
    id: 'akt-5',
    number: 'Akt V · Laboratorium',
    title: 'Wchodzą szoty',
    lede: 'Na stół wjechała taca z\u00a0ośmioma kieliszkami w\u00a0kolorze flamastra z\u00a0lustra. Laboratorium Onestore testuje nowy odcień niebieskiego.',
    layout: 'toast',
    toast: { count: 8, label: 'Odcień: niebieski flamastrowy', button: 'Wznieś toast', cheer: 'Brzdęk! Toast za cały zespół.' },
    photos: [
      {
        file: '11',
        alt: 'Osiem kieliszków z jasnoniebieskim, spienionym napojem na czarnej tacy na drewnianym stole.',
        caption: 'Próbki nr\u00a01–8. Wynik badań: bardzo niebieskie.',
      },
    ],
  },
  {
    id: 'akt-6',
    number: 'Akt VI · Średniowiecze',
    title: 'Uczta rycerzy Onestore',
    lede: 'Wieczór przeniósł się do miasta. Pierwszy przystanek: piwnica z\u00a0ceglanymi łukami, latarniami i\u00a0tarczą herbową na ścianie. Rycerze Onestore zasiedli przy długim stole, a\u00a0przekąski zniknęły szybciej niż smok z\u00a0legendy.',
    layout: 'feast',
    photos: [
      {
        file: '12',
        alt: 'Zespół przy długim drewnianym stole w\u00a0piwnicy z\u00a0ceglanymi łukami; na ścianach latarnie, obok beczka, wyżej tarcza herbowa.',
        caption: 'Narada rycerska. Tarcza na ścianie, telefony na stole.',
      },
      {
        file: '13',
        alt: 'Zespół przy stole z\u00a0miskami przekąsek pod ceglanym sklepieniem; dwie osoby robią dłonią rockowe rogi. W\u00a0tle rozmyte sylwetki innych gości.',
        caption: 'Pozdrowienie rycerskie w\u00a0wersji rockowej. Przekąski zdobyte bez oblężenia.',
      },
    ],
  },
  {
    id: 'akt-7',
    number: 'Akt VII · Galeria',
    title: 'Kolejny przystanek',
    lede: 'Następny adres: zielone ściany i\u00a0plakaty w\u00a0ramach. Krytycy z\u00a0Onestore obejrzeli całą ekspozycję bez wstawania od stołu.',
    layout: 'single',
    photos: [
      {
        file: '14',
        alt: 'Dwie osoby z\u00a0zespołu przy drewnianym stole w\u00a0barze o\u00a0zielonych ścianach; jedna pije z\u00a0kufla, druga coś opowiada z\u00a0dłonią przy twarzy. Na stole kufel i\u00a0telefon, w\u00a0tle plakaty w\u00a0ramach i\u00a0rozmyte sylwetki innych gości.',
        caption: 'Na ścianach wystawa stała, przy stole wystawa czasowa. Wstęp wolny.',
        label: 'Eksponat nr\u00a01',
      },
    ],
  },
  {
    id: 'akt-8',
    number: 'Akt VIII · Nocna zmiana',
    title: 'Ostatni przystanek: bar czynny na okrągło',
    lede: 'Mokry chodnik, latarnie w\u00a0deszczu i\u00a0szyld, który obiecuje więcej niż zegarek. Drzwi otwarte, kierunek wskazany palcem: tędy.',
    layout: 'neon',
    neon: ['Czynne', 'na okrągło'],
    photos: [
      {
        file: '15',
        alt: 'Nocą, na mokrym chodniku, osoba z\u00a0zespołu przytrzymuje otwarte drzwi baru z\u00a0różowym szyldem „BAR RAB” i\u00a0palcem wskazuje do środka; na szybie napis „na okrągło”.',
        caption: 'Odźwierny wieczoru wskazuje drogę. Godziny otwarcia: tak.',
      },
    ],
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
