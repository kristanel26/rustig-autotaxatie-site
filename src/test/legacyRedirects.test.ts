import { describe, expect, it } from "vitest";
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
});
