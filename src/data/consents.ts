export type ConsentId = "location" | "advertising" | "analytics";

export type Consent = {
  id: ConsentId;
  name: string;
  usedFor: string;
  afterRevocation: string;
  agreementExplanation: string;
};

export const consents: Consent[] = [
  {
    id: "location",
    name: "Poloha",
    usedFor: "ponuky a akcie v tvojom okolí.",
    afterRevocation: "aplikácia prestane používať tvoju polohu.",
    agreementExplanation:
      "Aplikácia bude vidieť, kde sa práve nachádzaš, a ukáže ti ponuky v tvojom okolí. Súhlas môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
  },
  {
    id: "advertising",
    name: "Reklama",
    usedFor: "prispôsobenie reklám tvojim záujmom.",
    afterRevocation: "reklamy už nebudú podľa tvojej aktivity.",
    agreementExplanation:
      "Aplikácia bude prispôsobovať reklamy tvojim záujmom. Súhlas môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
  },
  {
    id: "analytics",
    name: "Analytika",
    usedFor: "zlepšovanie aplikácie",
    afterRevocation: "nebudeme ukladať, na čo klikáš.",
    agreementExplanation:
      "Aplikácia bude používať analytiku na zlepšovanie aplikácie. Súhlas môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
  },
];
