import { describe, expect, it } from "vitest";
import { vindEigenArtikel } from "@/data/eigenArtikelen";
import { isLegacyNewsPath, LEGACY_REDIRECTS, resolveLegacyRedirect } from "@/lib/legacyRedirects";

describe("oude WordPress-adressen", () => {
  it("herkent een oud nieuwsbericht van één segment", () => {
    expect(isLegacyNewsPath("/terechte-bpm-naheffing-voor-bmw-met-schade/")).toBe(true);
    expect(isLegacyNewsPath("/terechte-bpm-naheffing-voor-bmw-met-schade")).toBe(true);
  });

  it("laat andere paden op de 404-pagina", () => {
    expect(isLegacyNewsPath("/iets/anders")).toBe(false);
    expect(isLegacyNewsPath("/Hoofdletters")).toBe(false);
    expect(isLegacyNewsPath("/bestand.php")).toBe(false);
    expect(isLegacyNewsPath("/")).toBe(false);
  });

  it("stuurt oude adressen naar de juiste nieuwe pagina", () => {
    expect(LEGACY_REDIRECTS["/taxaties"]).toBe("/verzekeringstaxatie");
    expect(LEGACY_REDIRECTS["/stappenplan-wevtaxatie"]).toBe("/wev-stappenplan");
    expect(LEGACY_REDIRECTS["/taxatieformulier"]).toBe("/contact");
    expect(LEGACY_REDIRECTS["/category/*"]).toBe("/nieuws");
  });

  it("stuurt oude artikelen en het privacybeleid naar de nieuwe pagina's", () => {
    expect(LEGACY_REDIRECTS["/privacybeleid"]).toBe("/privacyverklaring");
    expect(LEGACY_REDIRECTS["/uitgebreide-toelichting-kaderbesluit-bpm-januari-2023"]).toBe("/nieuws/toelichting-kaderbesluit-bpm-2023");
    expect(LEGACY_REDIRECTS["/verhuizen-vanuit-een-eu-land-naar-nederland-en-jouw-auto-meenemen"]).toBe("/nieuws/verhuizen-met-je-auto-uit-een-eu-land");
    expect(LEGACY_REDIRECTS["/tarieven-wegenbelasting-voor-jouw-camper"]).toBe("/nieuws/wegenbelasting-camper");
    expect(LEGACY_REDIRECTS["/bpm-terugvragen-bij-auto-export"]).toBe("/nieuws/bpm-terugvragen-bij-export");
  });

  it("stuurt elk oud artikel naar een artikel dat bestaat", () => {
    Object.values(LEGACY_REDIRECTS)
      .filter((to) => to.startsWith("/nieuws/"))
      .forEach((to) => expect(vindEigenArtikel(to.replace("/nieuws/", ""))).toBeDefined());
    expect(LEGACY_REDIRECTS["/algemene-voorwaarden"]).toBeUndefined();
  });

  it("stuurt oude veelgestelde vragen naar de faq", () => {
    expect(resolveLegacyRedirect("/veelgestelde_vragen/wat-verstaat-de-belastingdienst-onder-nieuwe-of-bijna-nieuwe-vervoersmiddelen/")).toBe("/faq");
    expect(resolveLegacyRedirect("/veelgestelde_vragen/welke-stappen-moet-ik-nemen-na-ontvangst-taxatierapport/")).toBe("/faq");
    expect(resolveLegacyRedirect("/veelgestelde_vragen/een-andere-vraag")).toBe("/faq");
    expect(resolveLegacyRedirect("/veelgestelde_vragen/")).toBe("/faq");
  });

  it("stuurt oude categorie- en tagpagina's naar het nieuws", () => {
    expect(resolveLegacyRedirect("/category/bpm/")).toBe("/nieuws");
    expect(resolveLegacyRedirect("/category/bpm/page/2/")).toBe("/nieuws");
    expect(resolveLegacyRedirect("/tag/naheffing/")).toBe("/nieuws");
    expect(resolveLegacyRedirect("/tag/naheffing")).toBe("/nieuws");
  });

  it("stuurt oude uploads naar de homepage, behalve de handleiding", () => {
    expect(resolveLegacyRedirect("/wp-content/uploads/2021/03/foto.jpg")).toBe("/");
    expect(resolveLegacyRedirect("/wp-content/themes/iets/")).toBe("/");
    expect(resolveLegacyRedirect("/wp-content/uploads/2020/05/Handleiding-VIA-Noodprocedure-M1-extern-1.pdf")).toBeNull();
  });

  it("houdt de bestaande regels voor één deel en onbekende adressen", () => {
    expect(resolveLegacyRedirect("/terechte-bpm-naheffing-voor-bmw-met-schade/")).toBe("/nieuws");
    expect(resolveLegacyRedirect("/taxaties/camper-taxatie/")).toBe("/camper-taxatie");
    expect(resolveLegacyRedirect("/iets/anders")).toBeNull();
  });
});
