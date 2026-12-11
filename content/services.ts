/**
 * Service pages: one buying search per page, in both languages.
 *
 * Each page is a folder under app/[lang] named by `id` (its English URL),
 * with its Serbian word in SLUGS (lib/i18n.ts). The search phrase goes in
 * the title, the description, the H1 and the first sentence of `lead`.
 *
 * Text in "[Tarik: …]" is a question still waiting for an answer: it is
 * dropped before rendering, and a line left empty is hidden.
 */

/** a picture for a section: a dev screenshot by project slug, or a frame of a set */
export type ServiceImage = { dev: string } | { set: string; n: number };

export interface ServiceSection {
  head: string;
  body: string[];
  bullets?: string[];
  /** named rows, e.g. plan levels: [name, what it includes] */
  rows?: [string, string][];
  image?: ServiceImage;
  /** alt text: the first section's has the phrase, the others describe the picture */
  alt?: string;
}

export interface ServiceCopy {
  title: string;
  description: string;
  h1: string;
  /** the first sentence opens with the phrase */
  lead: string;
  sub?: string;
  /** the name in the services hub and the Service JSON-LD */
  name: string;
  /** one line under the name in the hub */
  hubLine: string;
  sections: ServiceSection[];
  faq: [string, string][];
  ctaQuestion: string;
}

export type ServiceGroup = "web" | "photo";

export interface Service {
  /** the English folder and URL */
  id: string;
  group: ServiceGroup;
  /** what the inquiry form is preset to */
  inquiry: "web" | "photo" | "both";
  /** pages this one links to at the bottom (English paths) */
  related: string[];
  en: ServiceCopy;
  sr: ServiceCopy;
}

export const SERVICES: Service[] = [
  {
    id: "website-maintenance",
    group: "web",
    inquiry: "web",
    related: ["/dev", "/services"],
    sr: {
      title: "Održavanje sajta, mesečni plan · Kestrra Studio",
      description:
        "Održavanje sajta na mesečnom planu: ažuriranja, bezbednost, rezervne kopije, praćenje dostupnosti i izmene. Kestrra Studio, Beograd. Ponuda na upit.",
      h1: "Održavanje sajta",
      lead: "Održavanje sajta na mesečnom planu: pratimo da sajt radi, ažuriramo ga i čuvamo rezervne kopije, a vi se bavite svojim poslom.",
      sub: "Kestrra Studio, Beograd. Cena na upit, uz pismenu ponudu pre početka.",
      name: "Održavanje sajta",
      hubLine: "Mesečni plan: ažuriranja, bezbednost, rezervne kopije i izmene.",
      sections: [
        {
          head: "Šta je uključeno",
          body: ["Svaki plan počinje od istih osnova:"],
          bullets: [
            "ažuriranje softvera i bezbednosne zakrpe",
            "redovne rezervne kopije, da se sajt uvek može vratiti",
            "praćenje dostupnosti: za kvar saznajemo odmah, ne tek kad neko javi",
            "mesečni izveštaj o tome šta je urađeno",
          ],
          image: { dev: "kestrra-com" },
          alt: "Održavanje sajta: početna strana kestrra.com, sajta koji sami pravimo i održavamo.",
        },
        {
          head: "Tri nivoa plana",
          body: ["Pošto snimamo i fotografije, nove slike za sajt ne morate da tražite na drugom mestu."],
          rows: [
            ["Care", "Osnove iznad: ažuriranja, bezbednost, rezervne kopije, praćenje dostupnosti i mesečni izveštaj."],
            ["Care + izmene", "Sve iz Care, plus nekoliko sati izmena mesečno: tekstovi, slike, nova strana. [Tarik: koliko sati]"],
            ["Care + sadržaj", "Sve gore navedeno, uz više sati izmena, nov sadržaj i fotografije. [Tarik: koliko sati i fotografija]"],
          ],
        },
        {
          head: "Na čemu radimo",
          body: [
            "Nismo vezani za jednu tehnologiju ni za jedan hosting. Radimo na onome na čemu je vaš sajt, ili biramo ono što mu najviše odgovara.",
            "Radimo i sa WordPress-om, uključujući teme koje pišemo sami.",
            "[Tarik: preuzimate li sajtove koje je radio neko drugi? Ako da, ovde ide: Preuzimamo i sajtove koje je radio neko drugi. Prvo ih pregledamo i kažemo šta treba popraviti.]",
          ],
          image: { dev: "apartment-renovation-nyc" },
          alt: "Sajt na WordPress-u, sa temom koju smo sami napisali.",
        },
        {
          head: "Zašto mesečno",
          body: [
            "Sajt koji niko ne ažurira vremenom postaje spor i ranjiv, a kvar se često primeti tek kad klijent javi da stranica ne radi.",
            "Mesečni plan znači da neko redovno gleda vaš sajt i da uvek znate kome da pišete.",
          ],
        },
      ],
      faq: [
        [
          "Koliko košta održavanje sajta?",
          "Zavisi od sajta i nivoa plana. Pošaljite adresu sajta i šta vam treba, i dobijate pismenu ponudu pre nego što se bilo šta dogovori.",
        ],
        ["Da li održavate sajtove koje niste vi radili?", "[Tarik: da ili ne, i pod kojim uslovima]"],
        ["Koliko brzo reagujete kad sajt ne radi?", "[Tarik: vreme odgovora koje možete da obećate]"],
        ["Mogu li da otkažem plan?", "[Tarik: minimalan broj meseci i otkazni rok]"],
        [
          "Da li dobijam pristup svom sajtu?",
          "[Tarik: da li klijent zadržava domen, kod i pristupe]",
        ],
      ],
      ctaQuestion: "Treba vam neko ko brine o sajtu?",
    },
    en: {
      title: "Website maintenance, monthly plans · Kestrra Studio",
      description:
        "Website maintenance on a monthly plan: updates, security, backups, uptime monitoring and edits. Kestrra Studio, Belgrade. Price on request.",
      h1: "Website maintenance",
      lead: "Website maintenance on a monthly plan: we keep your site running, updated and backed up, so you can get on with your work.",
      sub: "Kestrra Studio, Belgrade. Price on request, with a written quote before anything starts.",
      name: "Website maintenance",
      hubLine: "A monthly plan: updates, security, backups and edits.",
      sections: [
        {
          head: "What's included",
          body: ["Every plan starts from the same base:"],
          bullets: [
            "software updates and security patches",
            "regular backups, so the site can always be restored",
            "uptime monitoring: we hear about an outage right away, not when someone writes in",
            "a monthly report of what was done",
          ],
          image: { dev: "kestrra-com" },
          alt: "Website maintenance: the kestrra.com home page, a site we build and maintain ourselves.",
        },
        {
          head: "Three levels",
          body: ["We shoot photos too, so new pictures for the site come from the same place."],
          rows: [
            ["Care", "The base above: updates, security, backups, uptime monitoring and a monthly report."],
            ["Care + edits", "Everything in Care, plus a few hours of edits a month: text, images, a new page. [Tarik: how many hours]"],
            ["Care + content", "Everything above, with more edit hours, new content and photos. [Tarik: how many hours and photos]"],
          ],
        },
        {
          head: "What we work with",
          body: [
            "We're not tied to one stack or one host. We work with whatever your site runs on, or pick what fits it best.",
            "We work with WordPress too, including themes we write ourselves.",
            "[Tarik: do you take over sites someone else built? If yes: We also take over sites built by others. We look through them first and tell you what needs fixing.]",
          ],
          image: { dev: "apartment-renovation-nyc" },
          alt: "A WordPress site running on a theme we wrote ourselves.",
        },
        {
          head: "Why monthly",
          body: [
            "A site nobody updates slowly gets slower and easier to break into, and an outage is often noticed only when a client says the page is down.",
            "A monthly plan means someone looks at your site regularly, and you always know who to write to.",
          ],
        },
      ],
      faq: [
        [
          "How much does website maintenance cost?",
          "It depends on the site and the plan. Send us the address and what you need, and you get a written quote before anything is agreed.",
        ],
        ["Do you maintain sites you didn't build?", "[Tarik: yes or no, and on what terms]"],
        ["How fast do you react when the site is down?", "[Tarik: a response time you can promise]"],
        ["Can I cancel the plan?", "[Tarik: minimum months and notice period]"],
        ["Do I keep access to my site?", "[Tarik: does the client keep the domain, code and logins]"],
      ],
      ctaQuestion: "Need someone to look after your site?",
    },
  },
];

export const serviceById = (id: string) => SERVICES.find((s) => s.id === id);
