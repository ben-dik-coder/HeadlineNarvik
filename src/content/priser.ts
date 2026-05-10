/**
 * Offisiell prisliste: erstatt `items` under med ordrett tekst fra salongen.
 * `price` kan være null hvis dere kun viser tekstlinjer.
 */

export type PriceItem = {
  name: string;
  /** f.eks. "fra 1090 kr" eller null hvis pris kommer senere */
  price: string | null;
};

export type PriceCategory = {
  id: string;
  label: string;
  items: PriceItem[];
};

export const priceCategories: PriceCategory[] = [
  {
    id: "klipp",
    label: "KLIPP",
    items: [
      {
        name: "Full prisliste legges inn her når den er bekreftet fra salongen",
        price: null,
      },
    ],
  },
  {
    id: "farge",
    label: "FARGE",
    items: [
      {
        name: "Ta kontakt eller bestill time for oppdaterte priser på farge",
        price: null,
      },
    ],
  },
  {
    id: "striper",
    label: "STRIPER",
    items: [
      {
        name: "Ta kontakt eller bestill time for oppdaterte priser på striper",
        price: null,
      },
    ],
  },
  {
    id: "diverse",
    label: "DIVERSE",
    items: [
      {
        name: "Øvrige tjenester avtales i salong eller ved booking",
        price: null,
      },
    ],
  },
];
