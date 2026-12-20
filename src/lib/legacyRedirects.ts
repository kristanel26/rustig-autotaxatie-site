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
  "/tag/*": "/nieuws",
  "/veelgestelde_vragen/*": "/faq",
  "/veelgestelde_vragen/wat-verstaat-de-belastingdienst-onder-nieuwe-of-bijna-nieuwe-vervoersmiddelen": "/faq",
  "/veelgestelde_vragen/welke-stappen-moet-ik-nemen-na-ontvangst-taxatierapport": "/faq",
  "/wp-content/*": "/",
  "/privacybeleid": "/privacyverklaring",
  "/uitgebreide-toelichting-kaderbesluit-bpm-januari-2023": "/nieuws/toelichting-kaderbesluit-bpm-2023",
  "/verhuizen-vanuit-een-eu-land-naar-nederland-en-jouw-auto-meenemen": "/nieuws/verhuizen-met-je-auto-uit-een-eu-land",
  "/tarieven-wegenbelasting-voor-jouw-camper": "/nieuws/wegenbelasting-camper",
  "/bpm-terugvragen-bij-auto-export": "/nieuws/bpm-terugvragen-bij-export",
};

// Oude nieuwsberichten stonden op één segment, zoals /terechte-bpm-naheffing-voor-bmw-met-schade/.
export const isLegacyNewsPath = (pathname: string): boolean =>
  /^\/[a-z0-9-]+\/?$/.test(pathname);

// Bestanden van de oude site die op hun oude adres blijven staan en dus niet doorverwijzen.
export const BEHOUDEN_BESTANDEN = [
  "/wp-content/uploads/2020/05/Handleiding-VIA-Noodprocedure-M1-extern-1.pdf",
];

// Geeft het nieuwe adres bij een oud adres, of null als het geen oud adres is.
export const resolveLegacyRedirect = (pathname: string): string | null => {
  if (BEHOUDEN_BESTANDEN.includes(pathname)) return null;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  const exact = LEGACY_REDIRECTS[path];
  if (exact) return exact;

  for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
    if (!from.endsWith("/*")) continue;
    const prefix = from.slice(0, -2);
    if (path === prefix || path.startsWith(`${prefix}/`)) return to;
  }

  return isLegacyNewsPath(pathname) ? "/nieuws" : null;
};
