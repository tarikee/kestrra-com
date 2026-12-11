/**
 * Videos made for clients. The files stay on the clients' own posts: each
 * card shows a still from public/video/ and opens the original in a new tab.
 *
 * VIDEO_ROWS is the order on the video production page, HOME_VIDEOS the
 * strip on the home page.
 */

export interface ClientVideo {
  slug: string;
  client: string;
  /** the client's name in English, when it differs */
  clientEn?: string;
  year: number;
  url: string;
  /** the still in public/video/, at its own size */
  w: number;
  h: number;
  en: { what: string; alt: string };
  sr: { what: string; alt: string };
}

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const ig = (id: string) => `https://www.instagram.com/reel/${id}/`;
const LANDSCAPE = { w: 1280, h: 720 };
const VERTICAL = { w: 720, h: 1280 };
const VERTICAL_SMALL = { w: 360, h: 640 };

export const CLIENT_VIDEOS: ClientVideo[] = [
  {
    slug: "bmw-motorrad-moto-sezona",
    client: "BMW Motorrad",
    year: 2024,
    url: yt("H7z0p1ZxEQI"),
    ...LANDSCAPE,
    sr: {
      what: "Otvaranje moto sezone 2024",
      alt: "Motocikli parkirani u dugim redovima na otvaranju moto sezone, kadar iz videa za BMW Motorrad.",
    },
    en: {
      what: "Opening of the 2024 riding season",
      alt: "Motorcycles parked in long rows at the opening of the riding season, a frame from the BMW Motorrad video.",
    },
  },
  {
    slug: "oks-urban-sport-fest",
    client: "Olimpijski komitet Srbije",
    clientEn: "Olympic Committee of Serbia",
    year: 2026,
    url: ig("DfCMi-noMsM"),
    w: 1276,
    h: 718,
    sr: {
      what: "Urban Sport Fest, breaking",
      alt: "Breaking na Urban Sport Festu: plesači na podu sa crno-belim pločicama, publika uz zid.",
    },
    en: {
      what: "Urban Sport Fest, breaking",
      alt: "Breaking at Urban Sport Fest: dancers on a black-and-white checkered floor, the crowd along the wall.",
    },
  },
  {
    slug: "2hot4stage-red-bull-dys",
    client: "2Hot4Stage",
    year: 2026,
    url: ig("Dd8pnw8O3_1"),
    ...VERTICAL,
    sr: {
      what: "Šou na otvaranju Red Bull Dance Your Style",
      alt: "Plesači 2Hot4Stage u ljubičastim jaknama usred nastupa na Red Bull Dance Your Style.",
    },
    en: {
      what: "Opening showcase, Red Bull Dance Your Style",
      alt: "2Hot4Stage dancers in purple jackets mid-routine at Red Bull Dance Your Style.",
    },
  },
  {
    slug: "elite-ceca-1",
    client: "Elite Zürich",
    year: 2026,
    url: ig("DX4kvBBME7X"),
    ...VERTICAL,
    sr: {
      what: "Ceca u Kongresshausu, najava koncerta",
      alt: "Ceca na sceni pod reflektorima, ispod natpis koncerta 9. maja u Kongresshaus Zürich, iz videa za Elite Restaurant & Club.",
    },
    en: {
      what: "Ceca at Kongresshaus, concert promo",
      alt: "Ceca on stage under the spotlights, the concert date and Kongresshaus Zürich written below, from the Elite Restaurant & Club video.",
    },
  },
  {
    slug: "2hot4stage-show-up",
    client: "2Hot4Stage",
    year: 2026,
    url: ig("DcssH7cuicG"),
    ...VERTICAL,
    sr: {
      what: "„It's time. Show up.“, najava upisa",
      alt: "Plesač u senci na ulici, noću, iz videa za upis u 2Hot4Stage.",
    },
    en: {
      what: "“It's time. Show up.”, enrollment promo",
      alt: "A dancer in shadow on a street at night, from the 2Hot4Stage enrollment video.",
    },
  },
  {
    slug: "elite-ceca-2",
    client: "Elite Zürich",
    year: 2026,
    url: ig("DYFgFTds14r"),
    ...VERTICAL,
    sr: {
      what: "Ceca u Kongresshausu, dan pre koncerta",
      alt: "Ceca peva pod crvenim svetlima, ispod natpis koncerta u Kongresshaus Zürich.",
    },
    en: {
      what: "Ceca at Kongresshaus, the day before",
      alt: "Ceca singing under red lights, the Kongresshaus Zürich concert written below.",
    },
  },
  {
    slug: "outspring",
    client: "Outspring Clothing",
    year: 2024,
    url: ig("DAQW6aANj4M"),
    ...VERTICAL,
    sr: {
      what: "Promo street-wear brenda",
      alt: "Devojka riđe kose u sunčanim naočarima i crnoj majici, ispred metalne roletne.",
    },
    en: {
      what: "Street-wear brand promo",
      alt: "A red-haired woman in sunglasses and a black tee in front of a metal shutter.",
    },
  },
  {
    slug: "24-cypher-cat",
    client: "24",
    year: 2024,
    url: ig("DDLIoXbtHDp"),
    ...VERTICAL_SMALL,
    sr: {
      what: "Brend odeće, kolekcija Cypher Cat",
      alt: "Devojka u zelenoj majici iz kolekcije Cypher Cat, na plavoj pozadini.",
    },
    en: {
      what: "Clothing brand, Cypher Cat collection",
      alt: "A woman in a green tee from the Cypher Cat collection, against a blue background.",
    },
  },
  {
    slug: "24-nova-kolekcija",
    client: "24",
    year: 2026,
    url: ig("DWZ702GDXHd"),
    ...VERTICAL_SMALL,
    sr: {
      what: "Brend odeće, nova kolekcija u dve verzije",
      alt: "Crni top sa crvenim vezom zmaja i kineskim znakovima, iz nove kolekcije brenda 24.",
    },
    en: {
      what: "Clothing brand, new collection in two cuts",
      alt: "A black top with a red embroidered dragon and Chinese characters, from the new 24 collection.",
    },
  },
];

const bySlug = (slug: string) => {
  const v = CLIENT_VIDEOS.find((x) => x.slug === slug);
  if (!v) throw new Error(`unknown client video ${slug}`);
  return v;
};

export const clientVideo = (slug: string) => CLIENT_VIDEOS.find((x) => x.slug === slug);

/** the page: the two wide ones, then the vertical ones in fours */
export const VIDEO_ROWS: ClientVideo[][] = [
  ["bmw-motorrad-moto-sezona", "oks-urban-sport-fest"].map(bySlug),
  ["2hot4stage-red-bull-dys", "elite-ceca-1", "2hot4stage-show-up", "elite-ceca-2", "outspring", "24-cypher-cat", "24-nova-kolekcija"].map(bySlug),
];

/** the home strip: one row of four */
export const HOME_VIDEOS: ClientVideo[] = ["bmw-motorrad-moto-sezona", "oks-urban-sport-fest", "2hot4stage-red-bull-dys", "elite-ceca-1"].map(bySlug);

export const stillSrc = (v: ClientVideo) => `/video/${v.slug}.webp`;
