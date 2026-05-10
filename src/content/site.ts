/** Innhold med kilde der det er mulig — ikke oppfinn tall utover det som er dokumentert. */

export const BOOKING_URL = "https://www.ledigtime.no/headlineas/";

export const contact = {
  name: "Headline Frisør Narvik",
  legalName: "Headline AS",
  orgNo: "996 433 625",
  addressLine: "Kongens gate 22 B",
  postal: "8514 Narvik",
  phoneDisplay: "76 94 17 50",
  phoneTel: "+4776941750",
  /** E-post ikke bekreftet i kilder vi bruker — legg inn her når salongen bekrefter. */
  email: null as string | null,
  /** Instagram-URL ikke bekreftet — legg inn når klar. */
  instagramUrl: null as string | null,
  mapEmbedQuery: "Headline+Frisør+Kongens+gate+22b+Narvik",
};

/** Kilde: https://www.ledigtime.no/headlineas/ (hentet 2026) */
export const openingHours = [
  { day: "Mandag", hours: "09.00 – 16.00" },
  { day: "Tirsdag", hours: "09.00 – 16.00" },
  { day: "Onsdag", hours: "09.00 – 16.00" },
  { day: "Torsdag", hours: "09.00 – 18.00" },
  { day: "Fredag", hours: "09.00 – 16.00" },
  { day: "Lørdag", hours: "Ikke oppgitt på booking-siden vår — spør oss gjerne." },
  { day: "Søndag", hours: "Stengt" },
];

/** Sitat og formulering i tråd med https://www.ledigtime.no/headlineas/ */
export const aboutIntro =
  "Vi er en salong som satser på kreativ, individuell behandling og velvær. Kunden skal ha opplevelse av hverdagsferie med god servering og rolig atmosfære. Kunden er alltid i fokus og du er vår viktigste gjest.";

export const heroEyebrow = "DIN STIL. VÅR PASSION.";

export const heroLead =
  "Velkommen til Headline Frisør Narvik – din lokale frisørsalong midt i hjertet av Narvik. Vi skaper looks som fremhever deg.";

/** Hero-foto i `public/` (bilde-mappa). */
export const heroImageSrc = "/heroPNG.PNG";

export const heroImageAlt = "Headline Frisør Narvik";

/** Om oss-bilde i `public/` */
export const aboutTeamImageSrc = "/om%20oss.PNG";

export const aboutTeamImageAlt = "Team Headline Frisør Narvik";

export const bookingIntro =
  "Du kan enkelt og greit bestille time på våre nettsider døgnet rundt. Selvfølgelig kan du også nå oss på telefon innenfor åpningstid for timebestilling, om du har spørsmål eller spesielle ønsker.";

/** Kilde for tall: norgebeauty.com/headline-frisor (aggregator, 2026) — bytt til salongens egne tall om ønskelig. */
export const stats = [
  { label: "GOOGLE-RATING", value: "4,7 ★", sub: "32+ omtaler (nett)" },
  { label: "ORG.NR.", value: contact.orgNo, sub: contact.legalName },
  { label: "ETABLERT", value: "Siden 2011", sub: "Offisielt selskapsregister" },
  { label: "BOOKING", value: "Døgnet rundt", sub: "På Ledigtime" },
];

export const navLinks = [
  { href: "#hjem", label: "HJEM" },
  { href: "#tjenester", label: "TJENESTER" },
  { href: "#priser", label: "PRISER" },
  { href: "#om-oss", label: "OM OSS" },
  { href: "#galleri", label: "GALLERI" },
  { href: "#kontakt", label: "KONTAKT" },
];

export const features = [
  {
    title: "ERFARNE FRISØRER",
    body: "Vi har lang erfaring og elsker faget.",
  },
  {
    title: "KVALITETSPRODUKTER",
    body: "Vi bruker kun det beste for ditt hår.",
  },
  {
    title: "PERSONLIG OPPFØLGING",
    body: "Din tilfredshet er vår prioritet.",
  },
  {
    title: "MODERNE SALONG",
    body: "Avslappende miljø og god stemning.",
  },
];

export const services = [
  {
    key: "klipp",
    title: "KLIPP",
    description: "Dameklipp, herreklipp og barneklipp.",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",
  },
  {
    key: "farge",
    title: "FARGE",
    description: "Farge, striper, balayage og foliostriper.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
  },
  {
    key: "striper",
    title: "STRIPER",
    description: "Naturlige striper som gir liv til håret.",
    image:
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80",
  },
  {
    key: "styling",
    title: "STYLING",
    description: "Føn, styling, oppsetting og mer.",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80",
  },
];

export type GalleryTag = "alle" | "klipp" | "farge" | "striper" | "styling";

export const galleryItems: { src: string; alt: string; tag: Exclude<GalleryTag, "alle"> }[] =
  [
    {
      src: "/1.png",
      alt: "Arbeid fra Headline Frisør Narvik",
      tag: "klipp",
    },
    {
      src: "/2.jpg",
      alt: "Arbeid fra Headline Frisør Narvik",
      tag: "farge",
    },
    {
      src: "/3.jpg",
      alt: "Arbeid fra Headline Frisør Narvik",
      tag: "styling",
    },
  ];
