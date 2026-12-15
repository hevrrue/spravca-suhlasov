import { ConsentId } from "../data/consents";

export type Lang = "sk" | "en";

type ConsentTexts = {
  name: string;
  usedFor: string;
  afterRevocation: string;
  agreementExplanation: string;
};

export type Translation = {
  appName: string;
  languageLabel: string;
  status: { on: string; off: string };
  intro: {
    title: string;
    purpose: string;
    consequence: string;
    decline: string;
    agree: string;
  };
  saved: { title: string; lines: [string, string, string]; myConsents: string; continue: string };
  list: {
    title: string;
    listLabel: string;
    rowLabel: (name: string, status: string) => string;
    revokeAll: string;
    agreeAll: string;
    back: string;
  };
  detail: {
    statusLine: (status: string) => string;
    usedFor: string;
    afterRevocation: string;
    myConsents: string;
    revoke: string;
    agree: string;
  };
  confirm: {
    revokeTitles: Record<ConsentId, string>;
    agreementTitles: Record<ConsentId, string>;
    revokeAllTitle: string;
    agreeAllTitle: string;
    revokeBody: [string, string];
    agreeAllBody: [string, string];
    cancel: string;
    agree: string;
    revoke: string;
  };
  error: { title: string; message: string; cancel: string; retry: string };
  footer: { simulateError: string };
  announcements: {
    allRevoked: string;
    allOn: string;
    single: (name: string, status: string) => string;
  };
  consents: Record<ConsentId, ConsentTexts>;
};

// All texts of the app in one place. Slovak texts are taken from the prototype.
export const translations: Record<Lang, Translation> = {
  sk: {
    appName: "Správa súhlasov",
    languageLabel: "Jazyk",
    status: { on: "Zapnuté", off: "Odvolané" },
    intro: {
      title: "Súhlas s polohou",
      purpose: "Účel: Ukážeme ti ponuky a akcie v tvojom okolí.",
      consequence: "Dôsledok: Aplikácia bude vidieť, kde sa práve nachádzaš.",
      decline: "Odmietnuť",
      agree: "Súhlasím",
    },
    saved: {
      title: "Súhlas uložený",
      lines: ["Svoje rozhodnutie", "môžeš kedykoľvek zmeniť", "v časti Moje súhlasy."],
      myConsents: "Moje súhlasy",
      continue: "Pokračovať",
    },
    list: {
      title: "Moje súhlasy",
      listLabel: "Zoznam súhlasov",
      rowLabel: (name, status) => `${name}: ${status}. Otvoriť detail súhlasu`,
      revokeAll: "Odvolať všetky súhlasy",
      agreeAll: "Súhlasiť so všetkými",
      back: "Späť",
    },
    detail: {
      statusLine: (status) => `Je ${status}`,
      usedFor: "Na čo sa používa:",
      afterRevocation: "Čo sa stane po odvolaní:",
      myConsents: "Moje súhlasy",
      revoke: "Odvolať súhlas",
      agree: "Súhlasiť",
    },
    confirm: {
      revokeTitles: {
        location: "Naozaj odvolať s polohou?",
        advertising: "Odvolať súhlas s reklamou?",
        analytics: "Odvolať súhlas s analytikou?",
      },
      agreementTitles: {
        location: "Naozaj súhlasiť s polohou?",
        advertising: "Naozaj súhlasiť s reklamou?",
        analytics: "Naozaj súhlasiť s analytikou?",
      },
      revokeAllTitle: "Naozaj odvolať všetko?",
      agreeAllTitle: "Naozaj súhlasiť so všetkým?",
      revokeBody: [
        "Vymaže sa: tvoja uložená poloha.",
        "Zostane: ostatné súhlasy a tvoj účet.",
      ],
      agreeAllBody: [
        "Zapnú sa: poloha, reklama aj analytika.",
        "Súhlasy môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
      ],
      cancel: "Zrušiť",
      agree: "Súhlasiť",
      revoke: "Odvolať súhlas",
    },
    error: {
      title: "Nepodarilo sa odvolať",
      message: "Chyba pripojenia. Súhlas zatiaľ platí.",
      cancel: "Zrušiť",
      retry: "Skúsiť znova",
    },
    footer: { simulateError: "Simulovať chybu pripojenia" },
    announcements: {
      allRevoked: "Všetky súhlasy boli odvolané.",
      allOn: "Všetky súhlasy boli zapnuté.",
      single: (name, status) => `${name}: ${status}.`,
    },
    consents: {
      location: {
        name: "Poloha",
        usedFor: "ponuky a akcie v tvojom okolí.",
        afterRevocation: "aplikácia prestane používať tvoju polohu.",
        agreementExplanation:
          "Aplikácia bude vidieť, kde sa práve nachádzaš, a ukáže ti ponuky v tvojom okolí. Súhlas môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
      },
      advertising: {
        name: "Reklama",
        usedFor: "prispôsobenie reklám tvojim záujmom.",
        afterRevocation: "reklamy už nebudú podľa tvojej aktivity.",
        agreementExplanation:
          "Aplikácia bude prispôsobovať reklamy tvojim záujmom. Súhlas môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
      },
      analytics: {
        name: "Analytika",
        usedFor: "zlepšovanie aplikácie",
        afterRevocation: "nebudeme ukladať, na čo klikáš.",
        agreementExplanation:
          "Aplikácia bude používať analytiku na zlepšovanie aplikácie. Súhlas môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
      },
    },
  },
  en: {
    appName: "Consent manager",
    languageLabel: "Language",
    status: { on: "On", off: "Revoked" },
    intro: {
      title: "Location consent",
      purpose: "Purpose: We will show you offers and deals near you.",
      consequence: "Consequence: The app will see where you are right now.",
      decline: "Decline",
      agree: "I agree",
    },
    saved: {
      title: "Consent saved",
      lines: ["You can change", "your decision at any time", "in My consents."],
      myConsents: "My consents",
      continue: "Continue",
    },
    list: {
      title: "My consents",
      listLabel: "List of consents",
      rowLabel: (name, status) => `${name}: ${status}. Open consent details`,
      revokeAll: "Revoke all consents",
      agreeAll: "Agree to all",
      back: "Back",
    },
    detail: {
      statusLine: (status) => `Status: ${status}`,
      usedFor: "What it is used for:",
      afterRevocation: "What happens after revoking:",
      myConsents: "My consents",
      revoke: "Revoke consent",
      agree: "Agree",
    },
    confirm: {
      revokeTitles: {
        location: "Really revoke location consent?",
        advertising: "Revoke advertising consent?",
        analytics: "Revoke analytics consent?",
      },
      agreementTitles: {
        location: "Really agree to location?",
        advertising: "Really agree to advertising?",
        analytics: "Really agree to analytics?",
      },
      revokeAllTitle: "Really revoke everything?",
      agreeAllTitle: "Really agree to everything?",
      revokeBody: [
        "Will be deleted: your saved location.",
        "Will remain: other consents and your account.",
      ],
      agreeAllBody: [
        "Will be turned on: location, advertising and analytics.",
        "You can change your consents at any time in My consents.",
      ],
      cancel: "Cancel",
      agree: "Agree",
      revoke: "Revoke consent",
    },
    error: {
      title: "Could not revoke",
      message: "Connection error. Your consent is still valid.",
      cancel: "Cancel",
      retry: "Try again",
    },
    footer: { simulateError: "Simulate connection error" },
    announcements: {
      allRevoked: "All consents have been revoked.",
      allOn: "All consents have been turned on.",
      single: (name, status) => `${name}: ${status}.`,
    },
    consents: {
      location: {
        name: "Location",
        usedFor: "offers and deals near you.",
        afterRevocation: "the app will stop using your location.",
        agreementExplanation:
          "The app will see where you are right now and show you offers near you. You can change your consent at any time in My consents.",
      },
      advertising: {
        name: "Advertising",
        usedFor: "personalising ads to your interests.",
        afterRevocation: "ads will no longer be based on your activity.",
        agreementExplanation:
          "The app will personalise ads to your interests. You can change your consent at any time in My consents.",
      },
      analytics: {
        name: "Analytics",
        usedFor: "improving the app",
        afterRevocation: "we will not store what you click on.",
        agreementExplanation:
          "The app will use analytics to improve the app. You can change your consent at any time in My consents.",
      },
    },
  },
};
