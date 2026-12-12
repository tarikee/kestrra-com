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

/** a picture for a section: a dev screenshot by project slug, a frame of a set, or a client video's still */
export type ServiceImage = { dev: string } | { set: string; n: number } | { video: string; still?: string };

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

/** "private" is the small group at the bottom of the hub (celebrations, weddings) */
export type ServiceGroup = "web" | "photo" | "private";

export interface Service {
  /** the English folder and URL */
  id: string;
  group: ServiceGroup;
  /** what the inquiry form is preset to */
  inquiry: "web" | "photo" | "both";
  /** pages this one links to at the bottom (English paths) */
  related: string[];
  /** the client videos (content/client-videos.ts) shown under the hero */
  videos?: { en: string; sr: string };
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
            ["Care + izmene", "Sve iz Care, plus nekoliko sati izmena mesečno: tekstovi, slike, nova strana. Tačan broj sati ide u pisanu ponudu."],
            ["Care + sadržaj", "Sve gore navedeno, uz više sati izmena, nov sadržaj i fotografije. Obim se dogovara u pisanoj ponudi."],
          ],
        },
        {
          head: "Na čemu radimo",
          body: [
            "Nismo vezani za jednu tehnologiju ni za jedan hosting. Radimo na onome na čemu je vaš sajt, ili biramo ono što mu najviše odgovara.",
            "Radimo i sa WordPress-om, uključujući teme koje pišemo sami.",
            "Preuzimamo i sajtove koje je radio neko drugi. Prvo ih pregledamo i kažemo šta treba popraviti.",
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
        ["Da li održavate sajtove koje niste vi radili?", "Da. Prvo pregledamo sajt i kažemo šta treba popraviti, pa tek onda počinje mesečni plan."],
        ["Koliko brzo reagujete kad sajt ne radi?", "U roku od 24 sata."],
        ["Mogu li da otkažem plan?", "Da, u bilo kom trenutku, uz otkazni rok od mesec dana."],
        [
          "Da li dobijam pristup svom sajtu?",
          "Da. Domen, kod i svi pristupi su uvek vaši, i tokom plana i posle njega.",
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
            ["Care + edits", "Everything in Care, plus a few hours of edits a month: text, images, a new page. The exact hours go in the written offer."],
            ["Care + content", "Everything above, with more edit hours, new content and photos. The scope is agreed in the written offer."],
          ],
        },
        {
          head: "What we work with",
          body: [
            "We're not tied to one stack or one host. We work with whatever your site runs on, or pick what fits it best.",
            "We work with WordPress too, including themes we write ourselves.",
            "We also take over sites built by others. We look through them first and tell you what needs fixing.",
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
        ["Do you maintain sites you didn't build?", "Yes. We look through the site first and tell you what needs fixing, and only then does the monthly plan start."],
        ["How fast do you react when the site is down?", "Within 24 hours."],
        ["Can I cancel the plan?", "Yes, any time, with one month's notice."],
        ["Do I keep access to my site?", "Yes. The domain, the code and every login are always yours, during the plan and after it."],
      ],
      ctaQuestion: "Need someone to look after your site?",
    },
  },
  {
    id: "video-production",
    group: "photo",
    inquiry: "photo",
    related: ["/film", "/sets/urban-sport-fest", "/sets/dragons-mark", "/services"],
    videos: { sr: "Video za klijente", en: "Client video" },
    sr: {
      title: "Video produkcija u Beogradu · promo video za brendove · Kestrra",
      description:
        "Video produkcija u Beogradu za brendove i firme: promo video za događaje, koncerte, sport i kolekcije, sa montažom i bojom. Kestrra Studio, cena na upit.",
      h1: "Video produkcija u Beogradu",
      lead: "Video produkcija u Beogradu za brendove i firme: snimamo i montiramo promo video za događaje, koncerte, sport i nove kolekcije.",
      sub: "Kestrra Studio, Beograd. Snimamo i širom Srbije i Evrope. Cena na upit, uz pismenu ponudu pre dogovora.",
      name: "Video produkcija",
      hubLine: "Promo video za brendove i firme: događaji, koncerti, sport i kolekcije.",
      sections: [
        {
          head: "Šta snimamo",
          body: [
            "Snimamo promo video za brendove, firme i organizatore događaja: od otvaranja moto sezone za BMW Motorrad do šoua kojim je otvoren prvi Red Bull Dance Your Style u Srbiji.",
          ],
          bullets: [
            "događaje i festivale, sa sportom i takmičenjima",
            "koncerte i najave koncerata",
            "plesne nastupe i šou programe",
            "kolekcije i kampanje brendova odeće",
          ],
          image: { video: "bmw-motorrad-moto-sezona", still: "bmw-motorrad-aerial" },
          alt: "Video produkcija u Beogradu: snimak iz drona, otvaranje moto sezone ispred salona, iz videa za BMW Motorrad.",
        },
        {
          head: "Od snimanja do boje",
          body: [
            "Snimamo, montiramo i radimo boju sami, pa video ima jedan izgled od prvog do poslednjeg kadra. Kako radimo boju, vidi se na strani Color grading.",
            "Od jednog snimanja mogu da nastanu različite verzije: vertikalna za Instagram, horizontalna za YouTube, ili dva reza iste kolekcije, kao za brend 24.",
          ],
        },
        {
          head: "Foto i video zajedno",
          body: [
            "Pošto snimamo i fotografije, sa istog događaja možete dobiti i video i fotografije.",
            "Za Urban Sport Fest i za 2Hot4Stage radili smo oba. Setovi fotografija su povezani na dnu strane.",
          ],
        },
        {
          head: "Gde snimamo",
          body: [
            "Snimamo u Beogradu, širom Srbije i u Evropi. Radimo i za klijente van Srbije, kao što je Elite Restaurant & Club iz Ciriha.",
            "Pošaljite šta snimate, datum, mesto i gde će video biti objavljen. Odgovor stiže što pre, sa pismenom ponudom pre nego što se bilo šta dogovori.",
          ],
        },
      ],
      faq: [
        [
          "Koliko košta video produkcija?",
          "Zavisi od toga šta se snima, koliko snimanje traje i koliko verzija videa vam treba. Pošaljite šta vam treba i dobijate pismenu ponudu pre nego što se bilo šta dogovori.",
        ],
        ["Da li radite i montažu i boju?", "Da. Snimamo, montiramo i radimo boju sami, pa video stiže spreman za objavu."],
        ["Da li snimate van Beograda?", "Da, snimamo širom Srbije i Evrope."],
        ["Za koliko dana je video gotov?", "Gotov video stiže u roku od nedelju dana."],
        ["Dolazite li sa više snimatelja?", "Da. Za veće događaje, na upit, dolazimo sa još jednim snimateljem."],
        [
          "Gde mogu da vidim još radova?",
          "Svaki video iznad vodi do originalne objave na Instagramu ili YouTube-u. Muzički spotovi na kojima smo radili boju su na strani Color grading.",
        ],
      ],
      ctaQuestion: "Spremate događaj, kolekciju ili kampanju?",
    },
    en: {
      title: "Video production in Belgrade · brand promo video · Kestrra",
      description:
        "Video production in Belgrade for brands and companies: promo videos for events, concerts, sport and collections, edited and color graded. Kestrra Studio.",
      h1: "Video production in Belgrade",
      lead: "Video production in Belgrade for brands and companies: we shoot and edit promo videos for events, concerts, sport and new collections.",
      sub: "Kestrra Studio, Belgrade. We also shoot across Serbia and Europe. Price on request, with a written quote before anything is booked.",
      name: "Video production",
      hubLine: "Promo video for brands and companies: events, concerts, sport and collections.",
      sections: [
        {
          head: "What we shoot",
          body: [
            "We shoot promo videos for brands, companies and event organizers: from the opening of the riding season for BMW Motorrad to the showcase that opened the first Red Bull Dance Your Style in Serbia.",
          ],
          bullets: [
            "events and festivals, with sport and competitions",
            "concerts and concert promos",
            "dance performances and shows",
            "clothing collections and brand campaigns",
          ],
          image: { video: "bmw-motorrad-moto-sezona", still: "bmw-motorrad-aerial" },
          alt: "Video production in Belgrade: a drone shot of the riding season opening outside the showroom, from the BMW Motorrad video.",
        },
        {
          head: "From shoot to color",
          body: [
            "We shoot, edit and color grade in-house, so the video has one look from the first frame to the last. The Color grading page shows how we work on color.",
            "One shoot can give you several versions: vertical for Instagram, horizontal for YouTube, or two cuts of the same collection, as we did for the 24 clothing brand.",
          ],
        },
        {
          head: "Photo and video together",
          body: [
            "We shoot photos too, so the same event can give you both the video and the photos.",
            "For Urban Sport Fest and for 2Hot4Stage we did both. The photo sets are linked at the bottom of this page.",
          ],
        },
        {
          head: "Where we shoot",
          body: [
            "We shoot in Belgrade, across Serbia and in Europe. We also work for clients outside Serbia, such as Elite Restaurant & Club in Zürich.",
            "Send us what you're shooting, the date, the place and where the video will be posted. We answer as soon as we can, with a written quote before anything is agreed.",
          ],
        },
      ],
      faq: [
        [
          "How much does video production cost?",
          "It depends on what we shoot, how long the shoot runs and how many versions of the video you need. Send us what you need and you get a written quote before anything is agreed.",
        ],
        ["Do you edit and color grade too?", "Yes. We shoot, edit and color grade in-house, so the video arrives ready to post."],
        ["Do you shoot outside Belgrade?", "Yes, we shoot across Serbia and Europe."],
        ["How soon is the video ready?", "The finished video arrives within a week."],
        ["Do you bring more than one camera operator?", "Yes. For bigger events, on request, we bring a second camera operator."],
        [
          "Where can I see more work?",
          "Each video above opens the original post on Instagram or YouTube. The music videos we color graded are on the Color grading page.",
        ],
      ],
      ctaQuestion: "Planning an event, a collection or a campaign?",
    },
  },
  {
    id: "celebration-photographer",
    group: "private",
    inquiry: "photo",
    related: ["/sets/graduation", "/sets/cocktail-night", "/wedding-photographer", "/services"],
    sr: {
      title: "Fotograf za proslave i rođendane u Beogradu · Kestrra Studio",
      description:
        "Fotograf za proslave i rođendane u Beogradu: dokumentarne fotografije rođendana, matura i porodičnih proslava. Kestrra Studio, cena na upit.",
      h1: "Fotograf za proslave i rođendane",
      lead: "Fotograf za proslave i rođendane u Beogradu: snimamo dokumentarno, ono što se na proslavi zaista dešava i ljude koji su došli zbog vas.",
      sub: "Kestrra Studio, Beograd. Snimamo i širom Srbije i Evrope. Cena na upit, uz pismenu ponudu pre dogovora.",
      name: "Fotograf za proslave i rođendane",
      hubLine: "Rođendani, mature i porodične proslave, snimljeni dokumentarno.",
      sections: [
        {
          head: "Kako snimamo",
          body: [
            "Od fotografisanja ne pravimo program. Pratimo veče onako kako teče: dolazak gostiju, zdravice, tortu, igru i razgovore za stolom.",
            "Često su najbolji kadrovi oni između: smeh usred zdravice, razgovor u hodniku, igra kad se svetla spuste.",
            "Ne tražimo od gostiju da poziraju za svaku fotografiju. Većina ljudi se brzo navikne na kameru i zaboravi da je tu, i tada nastaju najprirodniji kadrovi.",
            "Kad želite, izdvojimo nekoliko minuta za portrete slavljenika, porodice i društva, na mestu gde je svetlo dobro.",
          ],
          image: { set: "graduation", n: 2 },
          alt: "Fotograf za proslave i rođendane u Beogradu: četiri žene poziraju zajedno sa buketom na proslavi diplomiranja.",
        },
        {
          head: "Iz naših setova",
          body: [
            "Diplomiranje: portreti sa mature u porodičnoj bašti, sa porodicom i drugaricama, od popodneva do noći.",
            "Koktel veče: letnja noć u baru, gosti za stolovima, barmen za šankom i muzika do kasno.",
            "Oba seta su snimljena za klijente. Ceo izbor je na sajtu, linkovi su na dnu strane.",
          ],
          image: { set: "cocktail-night", n: 6 },
          alt: "Društvo od šestoro za stolom uz zid od cigle, iz seta Koktel veče.",
        },
        {
          head: "Portreti",
          body: [
            "Na diplomiranju smo, pored same proslave, snimili i portrete u bašti: sa buketom ispod pergole, na stazi između gredica, ispod drveta, a kasnije i pri crvenom svetlu, kad je pao mrak.",
            "Isto može i na rođendanu: nekoliko kadrova samo sa slavljenikom, pa sa porodicom i društvom, bez velikog nameštanja.",
          ],
        },
        {
          head: "Šta snimamo",
          body: ["Proslave svih veličina, kod kuće ili napolju, u Beogradu i van njega:"],
          bullets: [
            "rođendane i okrugle godišnjice",
            "mature i diplomiranja",
            "porodične proslave, kod kuće, u bašti ili u restoranu",
            "proslave u barovima i klubovima",
          ],
        },
        {
          head: "Posle proslave",
          body: [
            "Fotografije biramo i bojimo sami, da set izgleda kao celina, kao setovi na ovom sajtu. Gotove fotografije stižu u roku od nedelju dana.",
            "Snimamo u Beogradu, a dolazimo i u druge gradove u Srbiji i Evropi.",
            "Pošaljite datum, mesto, okvirni broj gostiju i kakva je proslava. Odgovor stiže što pre, sa pismenom ponudom pre nego što se bilo šta dogovori.",
          ],
        },
      ],
      faq: [
        [
          "Koliko košta fotograf za rođendan?",
          "Zavisi od trajanja proslave i mesta. Pošaljite datum, mesto i šta vam treba, i dobijate pismenu ponudu pre nego što se bilo šta dogovori.",
        ],
        ["Koliko fotografija dobijam i kada?", "Gotove fotografije dobijate u roku od nedelju dana. Broj ne ograničavamo unapred: zavisi od toga koliko proslava traje i šta se desi."],
        ["Kako dobijam fotografije?", "U online galeriji, odakle ih preuzimate u punoj veličini i delite sa gostima."],
        ["Da li snimate i video?", "Da, na upit: kratak film sa proslave, pored fotografija."],
        ["Da li dolazite i van Beograda?", "Da, snimamo širom Srbije i Evrope. Putni troškovi van Beograda se plaćaju posebno."],
        ["Koliko ranije treba da se javim?", "Što ranije, to bolje. Termin je rezervisan kada se uplati avans."],
        [
          "Gde mogu da vidim još fotografija?",
          "Diplomiranje i Koktel veče su povezani na dnu ove strane, a ostali setovi su na strani Fotografija.",
        ],
      ],
      ctaQuestion: "Spremate proslavu?",
    },
    en: {
      title: "Celebration and birthday photographer in Belgrade · Kestrra Studio",
      description:
        "Celebration and birthday photographer in Belgrade: documentary photos of birthdays, graduations and family parties. Kestrra Studio, price on request.",
      h1: "Celebration and birthday photographer",
      lead: "A celebration and birthday photographer in Belgrade: we shoot in a documentary way, what actually happens at the party and the people who came for you.",
      sub: "Kestrra Studio, Belgrade. We also shoot across Serbia and Europe. Price on request, with a written quote before anything is booked.",
      name: "Celebration and birthday photographer",
      hubLine: "Birthdays, graduations and family parties, shot in a documentary way.",
      sections: [
        {
          head: "How we shoot",
          body: [
            "We don't turn the photos into a program. We follow the evening as it goes: guests arriving, toasts, the cake, dancing and talk at the table.",
            "The best frames are often the ones in between: a laugh in the middle of a toast, a talk in the hallway, dancing once the lights go down.",
            "We don't ask guests to pose for every photo. Most people get used to the camera quickly and forget it's there, and that's when the most natural frames happen.",
            "If you want, we take a few minutes for portraits of you, your family and friends, wherever the light is good.",
          ],
          image: { set: "graduation", n: 2 },
          alt: "Celebration and birthday photographer in Belgrade: four women posed together with a bouquet at a graduation party.",
        },
        {
          head: "From our sets",
          body: [
            "Graduation: graduation portraits in the family garden, with family and friends, from the afternoon into the night.",
            "Cocktail Night: a summer night at a bar, guests at the tables, the bartender at work and music until late.",
            "Both sets were shot for clients. The full selection is on the site, with links at the bottom of this page.",
          ],
          image: { set: "cocktail-night", n: 6 },
          alt: "A table of six against a brick wall, from the Cocktail Night set.",
        },
        {
          head: "Portraits",
          body: [
            "At the graduation, besides the party itself, we shot portraits in the garden: with the bouquet under the pergola, on the path between the beds, under the tree, and later in red light after dark.",
            "The same works at a birthday: a few frames of just you, then with family and friends, without much staging.",
          ],
        },
        {
          head: "What we shoot",
          body: ["Parties of any size, at home or out:"],
          bullets: [
            "birthdays and milestone anniversaries",
            "graduations",
            "family celebrations at home, in a garden or at a restaurant",
            "parties at bars and clubs",
          ],
        },
        {
          head: "After the party",
          body: [
            "We pick the photos and color them ourselves, so the set reads as a whole, like the sets on this site. The finished photos arrive within a week.",
            "We shoot in Belgrade, and travel to other cities in Serbia and Europe.",
            "Send us the date, the place and what kind of party it is. We answer as soon as we can, with a written quote before anything is agreed.",
          ],
        },
      ],
      faq: [
        [
          "How much does a birthday photographer cost?",
          "It depends on how long the party runs and where. Send us the date, the place and what you need, and you get a written quote before anything is agreed.",
        ],
        ["How many photos do I get, and when?", "You get the finished photos within a week. We don't cap the number in advance: it depends on how long the party runs and what happens."],
        ["How do I get the photos?", "In an online gallery, where you download them at full size and share them with your guests."],
        ["Do you shoot video too?", "Yes, on request: a short film of the party, next to the photos."],
        ["Do you travel outside Belgrade?", "Yes, we shoot across Serbia and Europe. Travel outside Belgrade is charged separately."],
        ["How far ahead should I book?", "The sooner the better. The date is reserved once the deposit is paid."],
        [
          "Where can I see more photos?",
          "Graduation and Cocktail Night are linked at the bottom of this page, and the other sets are on the Photography page.",
        ],
      ],
      ctaQuestion: "Planning a party?",
    },
  },
  {
    id: "wedding-photographer",
    group: "private",
    inquiry: "photo",
    related: ["/sets/wedding-day", "/sets/wedding-night", "/sets/engagement", "/celebration-photographer", "/services"],
    sr: {
      title: "Fotograf za svadbe i venčanja u Beogradu · Kestrra Studio",
      description:
        "Fotograf za svadbe i venčanja u Beogradu: dokumentarne fotografije, od spremanja i svatova do igranke. Kestrra Studio, cena na upit.",
      h1: "Fotograf za svadbe i venčanja",
      lead: "Fotograf za svadbe i venčanja u Beogradu: snimamo dokumentarno, dan onakav kakav jeste, od spremanja i svatova do igranke kasno u noć.",
      sub: "Kestrra Studio, Beograd. Snimamo i širom Srbije i Evrope. Cena na upit, uz pismenu ponudu pre dogovora.",
      name: "Fotograf za svadbe i venčanja",
      hubLine: "Svadbe i venčanja, dokumentarno, od spremanja do igranke.",
      sections: [
        {
          head: "Kako snimamo",
          body: [
            "Ne vodimo svadbu i ne zaustavljamo je zbog fotografija. Pratimo dan kako teče i snimamo ljude, običaje i trenutke između.",
            "Svaka svadba ima svoj red: spremanje, dolazak svatova, venčanje, veselje. Mi ga ne menjamo, samo smo tu kad se nešto desi.",
            "Za portrete mladenaca i porodice nađemo nekoliko mirnih minuta, kad vama odgovara.",
            "Boju na fotografijama radimo sami, pa dan i noć izgledaju kao jedna priča.",
          ],
          image: { set: "wedding-day", n: 3 },
          alt: "Fotograf za svadbe i venčanja u Beogradu: svatovi idu seoskim putem ispod crvenog kišobrana sa resama.",
        },
        {
          head: "Iz naših setova",
          body: [
            "Svadba · dan: spremanje, svatovi i muzika, od nošnje i dukata do igre na putu ispod planine.",
            "Svadba · noć: gosti pre večeri, pa baklje i igranka na ulici.",
            "Venčanje: seosko venčanje od početka do kraja, od doboša i zurli do buketa nošenog niz sokak.",
            "Sva tri seta su snimljena za klijente. Linkovi su na dnu strane.",
          ],
          image: { set: "wedding-night", n: 7 },
          alt: "Gosti u silueti naspram crvenog dima baklji, iz seta Svadba · noć.",
        },
        {
          head: "Detalji",
          body: [
            "Pored ljudi snimamo i detalje koji pričaju priču tog dana: nošnju i dukate, veo sa perlama, buket od broševa, zeleni šal sa resama, vazu sa datumom na stolu.",
            "Takvi kadrovi se kasnije najviše gledaju, jer se po njima pamti kako je dan zaista izgledao i ko je sve bio tu.",
          ],
        },
        {
          head: "Šta snimamo",
          body: ["Pratimo dan onako kako ste ga vi zamislili:"],
          bullets: [
            "spremanje mladenaca i porodice",
            "svatove, običaje i muziku",
            "venčanje i portrete mladenaca",
            "veče, zdravice i igranku",
          ],
        },
        {
          head: "Gde i kako",
          body: [
            "Snimamo u Beogradu, širom Srbije i u Evropi. Naši setovi su sa svadbi na selu, sa običajima, svatovima i muzikom, gde se mnogo toga dešava odjednom.",
            "Pošaljite datum, mesto, okvirni broj gostiju i plan dana. Odgovor stiže što pre, sa pismenom ponudom pre nego što se bilo šta dogovori.",
          ],
        },
      ],
      faq: [
        [
          "Koliko košta fotograf za svadbu?",
          "Zavisi od toga koliko dugo snimamo i gde. Pošaljite datum, mesto i plan dana, i dobijate pismenu ponudu pre nego što se bilo šta dogovori.",
        ],
        ["Koliko fotografija dobijamo i kada?", "Gotove fotografije stižu u roku od nedelju dana, u online galeriji. Broj ne ograničavamo unapred: zavisi od toga koliko dan traje."],
        ["Da li snimate i video svadbe?", "Da, na upit: kratak film sa svadbe, pored fotografija."],
        ["Da li dolazite i van Beograda?", "Da, snimamo širom Srbije i Evrope. Putni troškovi van Beograda se plaćaju posebno."],
        ["Koliko ranije treba da rezervišemo?", "Što ranije, posebno za vikende u sezoni venčanja. Datum je rezervisan kada se uplati avans."],
        ["Snimate li sami ili sa još jednim fotografom?", "Obično snima jedan fotograf. Za veće svadbe, na upit, dolazimo i sa drugim fotografom."],
        [
          "Gde mogu da vidim još fotografija sa svadbi?",
          "Svadba · dan, Svadba · noć i Venčanje su povezani na dnu ove strane, a ostali setovi su na strani Fotografija.",
        ],
      ],
      ctaQuestion: "Spremate svadbu?",
    },
    en: {
      title: "Wedding photographer in Belgrade · Kestrra Studio",
      description:
        "Wedding photographer in Belgrade: documentary wedding photos, from getting ready and the procession to the dancing at night. Kestrra Studio, price on request.",
      h1: "Wedding photographer",
      lead: "A wedding photographer in Belgrade who shoots in a documentary way: the day as it is, from getting ready and the procession to the dancing late at night.",
      sub: "Kestrra Studio, Belgrade. We also shoot across Serbia and Europe. Price on request, with a written quote before anything is booked.",
      name: "Wedding photographer",
      hubLine: "Weddings, in a documentary way, from getting ready to the dancing.",
      sections: [
        {
          head: "How we shoot",
          body: [
            "We don't run the wedding or stop it for photos. We follow the day as it goes and shoot the people, the customs and the moments in between.",
            "Every wedding has its own order: getting ready, the procession, the ceremony, the party. We don't change it; we're just there when something happens.",
            "For portraits of the couple and the family, we find a few quiet minutes whenever it suits you.",
            "We color the photos ourselves, so the day and the night read as one story.",
          ],
          image: { set: "wedding-day", n: 3 },
          alt: "Wedding photographer in Belgrade: the procession walking down a village road under a red fringed parasol.",
        },
        {
          head: "From our sets",
          body: [
            "Wedding · Day: getting ready, the procession and the music, from costumes and gold coins to dancing on the road below the mountain.",
            "Wedding · Night: guests before the evening, then the flares and the dancing in the street.",
            "Engagement: a village engagement, start to finish, from the drums and zurnas to the bouquet carried down the lane.",
            "All three sets were shot for clients. The links are at the bottom of this page.",
          ],
          image: { set: "wedding-night", n: 7 },
          alt: "Guests in silhouette against red flare smoke, from the Wedding · Night set.",
        },
        {
          head: "Details",
          body: [
            "Besides the people, we shoot the details that tell the story of the day: the costumes and gold coins, a beaded veil, a bouquet made of brooches, a green fringed shawl, a vase with the date on the table.",
            "Those are often the frames people look at most later, because they show what the day looked like.",
          ],
        },
        {
          head: "What we shoot",
          body: ["We follow the day the way you planned it:"],
          bullets: [
            "getting ready, for the couple and the family",
            "the procession, the customs and the music",
            "the ceremony and portraits of the couple",
            "the evening, the toasts and the dancing",
          ],
        },
        {
          head: "Where and how",
          body: [
            "We shoot in Belgrade, across Serbia and in Europe. Our sets come from village weddings, with customs, a procession and music, where a lot happens at once.",
            "Send us the date, the place and a rough plan of the day. We answer as soon as we can, with a written quote before anything is agreed.",
          ],
        },
      ],
      faq: [
        [
          "How much does a wedding photographer cost?",
          "It depends on how long we shoot and where. Send us the date, the place and the plan of the day, and you get a written quote before anything is agreed.",
        ],
        ["How many photos do we get, and when?", "The finished photos arrive within a week, in an online gallery. We don't cap the number in advance: it depends on how long the day runs."],
        ["Do you shoot wedding video too?", "Yes, on request: a short film of the wedding, next to the photos."],
        ["Do you travel outside Belgrade?", "Yes, we shoot across Serbia and Europe. Travel outside Belgrade is charged separately."],
        ["How far ahead should we book?", "The sooner the better, especially for weekends in wedding season. The date is reserved once the deposit is paid."],
        ["Do you shoot alone or with a second photographer?", "Usually one photographer. For bigger weddings, on request, we bring a second photographer."],
        [
          "Where can I see more wedding photos?",
          "Wedding · Day, Wedding · Night and Engagement are linked at the bottom of this page, and the other sets are on the Photography page.",
        ],
      ],
      ctaQuestion: "Planning a wedding?",
    },
  },
];

export const serviceById = (id: string) => SERVICES.find((s) => s.id === id);
