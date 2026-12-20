// Oude WordPress-adressen en de pagina waar ze nu naartoe gaan.
export const LEGACY_REDIRECTS: Record<string, string> = {
  "/taxaties": "/verzekeringstaxatie",
  "/taxaties/bpm-tegenbewijs-taxatie": "/bpm-taxatie",
  "/taxaties/camper-taxatie": "/camper-taxatie",
  "/camper-taxatie-aanvragen": "/camper-taxatie",
  "/taxaties/motor-taxatie": "/motor-taxatie",
  "/motor-taxatie-aanvragen": "/motor-taxatie",
  "/taxaties/foodtruck-taxatie": "/foodtruck-taxatie",
  "/foodtruck-taxatie-aanvragen": "/foodtruck-taxatie",
  "/taxaties/oldtimer-taxatie": "/oldtimer-taxatie",
  "/taxaties/youngtimer-taxatie": "/youngtimer-taxatie",
  "/taxaties/wev-taxatie": "/wev-taxatie",
  "/wev-taxatie-aanvragen": "/wev-taxatie",
  "/motor-taxatie-voor-bpm": "/bpm-motor-taxatie",
  "/stappenplan-motor-importeren-uit-het-buitenland": "/bpm-motor-taxatie",
  "/stappenplan-bpm-taxatie-camper": "/bpm-camper-taxatie",
  "/stappenplan-wevtaxatie": "/wev-stappenplan",
  "/stappenplan-campertaxatie-voor-de-verzekering": "/camper-taxatie-stappenplan",
  "/stappenplan-motortaxatie-voor-de-verzekering": "/motor-taxatie-stappenplan",
  "/stappenplan-foodtrucktaxatie-voor-de-verzekering": "/foodtruck-taxatie-stappenplan",
  "/stappenplan-autotaxatie-voor-de-verzekering": "/verzekering-stappenplan",
  "/taxatie-autoverzekering-aanvragen": "/verzekering-stappenplan",
  "/stappenplan-naheffingsprocedure-bpm": "/stappenplan-bpm-aangifte",
  "/camper-taxatie-formulier": "/camper-informatieformulier",
  "/berekeningen-en-vragen": "/bpm-voorbereiding",
  "/vraag-een-taxatie-aan": "/contact",
  "/taxatieformulier": "/contact",
  "/bedankt-we-nemen-zo-snel-mogelijk-contact-op": "/",
  "/wij-komen-zo-snel-mogelijk-terug-op-je-vraag": "/",
  "/voorbeeld-pagina": "/",
  "/category/*": "/nieuws",
};

// Oude nieuwsberichten stonden op één segment, zoals /terechte-bpm-naheffing-voor-bmw-met-schade/.
export const isLegacyNewsPath = (pathname: string): boolean =>
  /^\/[a-z0-9-]+\/?$/.test(pathname);
