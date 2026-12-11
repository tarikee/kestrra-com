import { dict } from "@/dictionaries";
import type { Lang } from "@/lib/i18n";

/**
 * Development work — one entry per project. `/dev` renders every entry with
 * `show: true`, in this order, the `lab` ones small at the end; the home page
 * takes the first three that are also `flagship`. To add a project, add an
 * entry.
 *
 * Screenshots live in `public/dev/` as WebP: the first screen of the live
 * product at 1440 × 900, under about 150 KB. A terminal tool gets a real
 * capture of it running, at its own shape. A hover image is taken in the same
 * session as the still: a second state at the same size, or the whole page at
 * 1440 wide (capped near 6000 px, saved 1200 wide, under about 350 KB).
 */

export interface DevImage {
  /** path under public/, e.g. "/dev/kestrra-frames.webp" */
  src: string;
  w: number;
  h: number;
  alt: string;
}

/**
 * What the picture does when the frame is reached for (on a mouse; nothing on
 * touch). Swap and scroll images line up with `image` at the top: the same
 * page at the same width, so the change reads as the same page.
 */
export type DevHover =
  /** the same first screen in a second state, crossfaded in */
  | { kind: "swap"; src: string; w: number; h: number }
  /** the whole page from the same first screen down, glided through */
  | { kind: "scroll"; src: string; w: number; h: number }
  /** a slow push in toward `at`, a CSS position such as "30% 78%" */
  | { kind: "zoom"; at: string };

export interface DevProject {
  slug: string;
  name: string;
  /** one line on what it is */
  line: string;
  role: string;
  stack: string[];
  /** the live product */
  live?: string;
  /** the button's words; every project with a link gets the button, as
      "visit site" (live) or "view code" (repository only) unless named here */
  cta?: string;
  /** a public repository */
  code?: string;
  image?: DevImage;
  /** the picture's own hover */
  hover?: DevHover;
  /** the year it was made, shown in the row's info panel when set */
  year?: string;
  /** the room's color while this project is on screen (corpus tone if unset) */
  spill?: string;
  /** a concept piece, not client work: the row and the card carry a "concept" label */
  concept?: boolean;
  /** a side project: /dev lists it small, in the lab strip under the main work */
  lab?: boolean;
  show: boolean;
  flagship: boolean;
}

/** quiet links for employers on /dev — the line hides while this is empty */
export const EMPLOYER_LINKS: { label: string; href: string }[] = [
  { label: "github ↗", href: "https://github.com/tarikee" },
  { label: "hello@kestrra.com", href: "mailto:hello@kestrra.com" },
];

/** the name shown at the head of the employer line */
export const EMPLOYER_NAME = "Tarik Ramadani";

export const DEV_PROJECTS: DevProject[] = [
  {
    slug: "apartment-renovation-nyc",
    name: "Apartment Renovation NYC",
    line: "The website for the renovation side of Lenka Ilic Architecture, a New York architecture and interior design firm. Apartments in Manhattan and Brooklyn.",
    role: "site design and build, SEO, hosting, scripts and dashboards",
    stack: ["wordpress", "elementor", "php"],
    live: "https://apartmentrenovation.nyc",
    cta: "visit site",
    spill: "#5a5853",
    image: {
      src: "/dev/apartment-renovation-nyc.webp",
      w: 1440,
      h: 900,
      alt: "The Apartment Renovation NYC home page: the firm's name over a photograph of a renovated bathroom.",
    },
    hover: { kind: "scroll", src: "/dev/apartment-renovation-nyc-page.webp", w: 1200, h: 5000 },
    show: true,
    flagship: true,
  },
  {
    slug: "kestrra-frames",
    name: "Frames",
    line: "Lays photos across a strip of slides and exports a seamless Instagram carousel. Runs entirely in the browser, offline too.",
    role: "design and build",
    stack: ["react", "typescript", "konva", "vite", "cloudflare workers"],
    live: "https://frames.kestrra.com",
    cta: "visit site",
    year: "2026",
    spill: "#614847",
    image: {
      src: "/dev/kestrra-frames.webp",
      w: 1440,
      h: 900,
      alt: "Frames: three photographs laid across six carousel slides, with the layers panel open.",
    },
    hover: { kind: "swap", src: "/dev/kestrra-frames-light.webp", w: 1440, h: 900 },
    show: true,
    flagship: true,
  },
  {
    slug: "kestrra-com",
    name: "kestrra.com",
    line: "This site. A photography and film portfolio with its own image pipeline, a rotating hero and an inquiry form. My photos, my build, in two languages.",
    role: "design, build and photography",
    stack: ["next.js", "react", "typescript", "tailwind", "cloudflare workers"],
    live: "https://kestrra.com",
    year: "2026",
    spill: "#5b544d",
    image: {
      src: "/dev/kestrra-com.webp",
      w: 1440,
      h: 900,
      alt: "The kestrra.com home page: the wordmark beside a photograph from one of the sets.",
    },
    hover: { kind: "scroll", src: "/dev/kestrra-com-page.webp", w: 1200, h: 5000 },
    // the one case of a site with its own photos, so it is shown
    show: true,
    flagship: true,
  },
  {
    slug: "aether",
    name: "aether",
    line: "A Rust library and terminal dashboard that shows the whole machine as numbers: CPU, GPU, memory, sensors, disks, network and every process. Lighter than top, htop and btop: 0.8% of one core and 3.9 MB of memory in its benchmark.",
    role: "author",
    stack: ["rust", "linux", "windows", "macos"],
    code: "https://github.com/tarikee/aether",
    cta: "view code",
    year: "2026",
    spill: "#435465",
    image: {
      src: "/dev/aether.webp",
      w: 1800,
      h: 1125,
      alt: "aether running full screen in a terminal: CPU, memory, GPU, disks, network, sensors and the process list.",
    },
    hover: { kind: "zoom", at: "28% 71%" },
    lab: true,
    show: true,
    flagship: false,
  },
  {
    slug: "aether-studio",
    name: "Aether studio",
    line: "A concept landing page for a fictional design studio, built around 3D scroll scenes and smooth scrolling.",
    role: "design and build",
    stack: ["react", "three.js", "gsap", "lenis", "vite"],
    live: "https://studio-aether.kestrra.com",
    spill: "#484a6e",
    concept: true,
    lab: true,
    image: {
      src: "/dev/aether-studio.webp",
      w: 1440,
      h: 900,
      alt: "The Aether studio landing page: a large headline, “Digital worlds that feel inevitable”, on a dark violet ground.",
    },
    hover: { kind: "swap", src: "/dev/aether-studio-menu.webp", w: 1440, h: 900 },
    show: true,
    flagship: false,
  },
  {
    slug: "lunasol",
    name: "LunaSol",
    line: "A procedural roguelite arcade game: generated mazes, a shop and relics between runs.",
    role: "one of three developers",
    stack: ["lua", "löve"],
    spill: "#5a4866",
    code: "https://github.com/matf-pp/2026_procedural-rougelite-arcade",
    year: "2026",
    image: {
      src: "/dev/lunasol-shop.webp",
      w: 1440,
      h: 900,
      alt: "LunaSol's shop: a pixel-art cave with candlelit shelves under a hanging “The Shop” sign.",
    },
    hover: { kind: "swap", src: "/dev/lunasol.webp", w: 1440, h: 900 },
    lab: true,
    show: true,
    flagship: false,
  },
];

/** what /dev lists — entries without a name are skipped, whatever their flag */
export const shownProjects = (lang: Lang = "en") => {
  const d = dict(lang).dev;
  return DEV_PROJECTS.filter((p) => p.show && p.name.trim() !== "").map((p) => {
    const t = lang === "sr" ? d.projects[p.slug] : undefined;
    return {
      ...p,
      line: t?.line ?? p.line,
      role: t?.role ?? p.role,
      image: p.image ? { ...p.image, alt: t?.alt ?? p.image.alt } : p.image,
      cta: (lang === "sr" ? undefined : p.cta) ?? (p.live ? d.visitSite : p.code ? d.viewCode : undefined),
    };
  });
};

export const flagshipProjects = (lang: Lang = "en") => shownProjects(lang).filter((p) => p.flagship).slice(0, 3);

/** "frames.kestrra.com", "github.com/tarikee/aether" */
export const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
