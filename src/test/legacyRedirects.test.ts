import { describe, expect, it } from "vitest";
import { vindEigenArtikel } from "@/data/eigenArtikelen";
import { isLegacyNewsPath, LEGACY_REDIRECTS } from "@/lib/legacyRedirects";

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
});
