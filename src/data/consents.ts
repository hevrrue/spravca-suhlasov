export type ConsentId = "location" | "advertising" | "analytics";

// Simulated local data: the consents the user can manage.
// Their texts are in i18n/translations.ts (Slovak and English).
export const consentIds: ConsentId[] = ["location", "advertising", "analytics"];
