/**
 * Videos made for clients. The files stay on the clients' own posts: each
 * card shows a still and a short loop from public/video/ and opens the
 * original in a new tab.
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
  /** the video's length, as its post shows it */
  len: string;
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
    len: "0:55",
    url: yt("H7z0p1ZxEQI"),
    ...LANDSCAPE,
    sr: {
      what: "Otvaranje moto sezone 2024",
      alt: "Gošća u kožnoj jakni na otvaranju moto sezone, kadar iz videa za BMW Motorrad.",
    },
    en: {
      what: "Opening of the 2024 riding season",
      alt: "A guest in a leather jacket at the riding season opening, a frame from the BMW Motorrad video.",
    },
  },
  {
    slug: "oks-urban-sport-fest",
    client: "Olimpijski komitet Srbije",
    clientEn: "Olympic Committee of Serbia",
    year: 2026,
    len: "2:09",
    url: ig("DfCMi-noMsM"),
    w: 1276,
    h: 718,
    sr: {
      what: "Urban Sport Fest, breaking",
      alt: "Naslovna karta Urban Sport Festa 2026 sa natpisom #BEACTIVE, na plavoj pozadini.",
    },
    en: {
      what: "Urban Sport Fest, breaking",
      alt: "The Urban Sport Fest 2026 title card with #BEACTIVE, on a blue background.",
    },
  },
  {
    slug: "2hot4stage-red-bull-dys",
    client: "2Hot4Stage",
    year: 2026,
    len: "1:14",
    url: ig("Dd8pnw8O3_1"),
    ...VERTICAL,
    sr: {
      what: "Šou na otvaranju Red Bull Dance Your Style",
      alt: "Plesač 2Hot4Stage na Red Bull Dance Your Style, isti pokret tri puta jedan iznad drugog.",
    },
    en: {
      what: "Opening showcase, Red Bull Dance Your Style",
      alt: "A 2Hot4Stage dancer at Red Bull Dance Your Style, the same move stacked three times.",
    },
  },
  {
    slug: "elite-ceca-1",
    client: "Elite Zürich",
    year: 2026,
    len: "1:11",
    url: ig("DX4kvBBME7X"),
    ...VERTICAL,
    sr: {
      what: "Ceca u Kongresshausu, najava koncerta",
      alt: "Ruke basiste na žicama, ispod natpis koncerta 9. maja u Kongresshaus Zürich, iz videa za Elite Restaurant & Club.",
    },
    en: {
      what: "Ceca at Kongresshaus, concert promo",
      alt: "A bass player's hands on the strings, the 9 May Kongresshaus Zürich concert written below, from the Elite Restaurant & Club video.",
    },
  },
  {
    slug: "2hot4stage-show-up",
    client: "2Hot4Stage",
    year: 2026,
    len: "0:43",
    url: ig("DcssH7cuicG"),
    ...VERTICAL,
    sr: {
      what: "„It's time. Show up.“, najava upisa",
      alt: "Plesač u skoku ispred staklenih vrata, noću, iz videa za upis u 2Hot4Stage.",
    },
    en: {
      what: "“It's time. Show up.”, enrollment promo",
      alt: "A dancer mid-jump by a glass door at night, from the 2Hot4Stage enrollment video.",
    },
  },
  {
    slug: "elite-ceca-2",
    client: "Elite Zürich",
    year: 2026,
    len: "0:33",
    url: ig("DYFgFTds14r"),
    ...VERTICAL,
    sr: {
      what: "Ceca u Kongresshausu, dan pre koncerta",
      alt: "Ceca peva pod ružičastim svetlom, ispod natpis koncerta u Kongresshaus Zürich.",
    },
    en: {
      what: "Ceca at Kongresshaus, the day before",
      alt: "Ceca singing under pink light, the Kongresshaus Zürich concert written below.",
    },
  },
  {
    slug: "outspring",
    client: "Outspring Clothing",
    year: 2024,
    len: "0:16",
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
    len: "0:12",
    url: ig("DDLIoXbtHDp"),
    ...VERTICAL_SMALL,
    sr: {
      what: "Brend odeće, kolekcija Cypher Cat",
      alt: "Devojka tamne kose gleda preko ramena, u polumraku, iz videa za Cypher Cat.",
    },
    en: {
      what: "Clothing brand, Cypher Cat collection",
      alt: "A dark-haired woman looking over her shoulder in low light, from the Cypher Cat video.",
    },
  },
  {
    slug: "24-nova-kolekcija",
    client: "24",
    year: 2026,
    len: "0:20",
    url: ig("DWZ702GDXHd"),
    ...VERTICAL_SMALL,
    sr: {
      what: "Brend odeće, nova kolekcija u dve verzije",
      alt: "Dvoje u odeći nove kolekcije brenda 24 hodaju kroz garažu, iza njih svetleći zmaj.",
    },
    en: {
      what: "Clothing brand, new collection in two cuts",
      alt: "Two people in the new 24 collection walking through a garage, a lit dragon behind them.",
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
/** four muted seconds from the video, looped on the card; the file is in
 * public/video/, served at /v/ by cf-worker.js so Safari gets byte ranges */
export const loopSrc = (v: ClientVideo) => `/v/${v.slug}-loop.mp4`;
