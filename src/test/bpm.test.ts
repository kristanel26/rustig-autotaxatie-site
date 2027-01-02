import { describe, expect, it } from "vitest";
import {
  BPM_TARIEVEN_2026,
  begonnenMaanden,
  berekenBpmIndicatie,
  berekenBrutoBpm,
  forfaitairPercentage,
  MELDING_CO2_LEEG,
  MELDING_GEEN_TARIEF,
  type BpmInvoer,
} from "@/lib/bpm";

const afschrijving = (van: string, tot: string) => forfaitairPercentage(begonnenMaanden(van, tot)!);

describe("bruto BPM tarief 2026", () => {
  it("benzine 120 g/km geeft 6.347", () => {
    expect(berekenBrutoBpm(120, "benzine").bruto).toBe(6347);
  });
  it("benzine 130 g/km geeft 8.157", () => {
    expect(berekenBrutoBpm(130, "benzine").bruto).toBe(8157);
  });
  it("elektrisch 0 g/km geeft 687", () => {
    expect(berekenBrutoBpm(0, "elektrisch").bruto).toBe(687);
  });
  it("diesel 130 g/km geeft 15.161,63 inclusief dieseltoeslag", () => {
    expect(berekenBrutoBpm(130, "diesel")).toEqual({ bruto: 15161.63, dieseltoeslag: 7004.63 });
  });
  it("rekent de grenswaarden van de schijven goed", () => {
    expect(berekenBrutoBpm(77, "benzine").bruto).toBe(841);
    expect(berekenBrutoBpm(100, "benzine").bruto).toBe(2727);
    expect(berekenBrutoBpm(139, "benzine").bruto).toBe(9786);
    expect(berekenBrutoBpm(155, "benzine").bruto).toBe(14538);
    expect(berekenBrutoBpm(76, "benzine").bruto).toBe(839);
    expect(berekenBrutoBpm(156, "benzine").bruto).toBe(15132);
  });
  it("rekent geen dieseltoeslag tot en met 69 g/km", () => {
    expect(berekenBrutoBpm(69, "diesel").dieseltoeslag).toBe(0);
  });
});

describe("forfaitaire afschrijving", () => {
  it("0 dagen is 0%", () => {
    expect(afschrijving("2026-03-10", "2026-03-10")).toBe(0);
  });
  it("20 dagen is 12%", () => {
    expect(afschrijving("2026-03-10", "2026-03-30")).toBe(12);
  });
  it("precies 1 maand is 12%", () => {
    expect(afschrijving("2026-03-10", "2026-04-10")).toBe(12);
  });
  it("1 maand en 1 dag is 16%", () => {
    expect(afschrijving("2026-03-10", "2026-04-11")).toBe(16);
  });
  it("2 jaar is 42% plus 6 keer 0,75% is 46,5%", () => {
    expect(afschrijving("2024-03-10", "2026-03-10")).toBe(46.5);
  });
  it("meer dan 30 jaar is maximaal 100%", () => {
    expect(afschrijving("1990-01-01", "2026-03-10")).toBe(100);
  });
});

describe("BPM-indicatie", () => {
  const basis = { datumEersteToelating: "2024-03-10", brandstof: "benzine" as const, co2: "120", onder3000Km: false, vandaag: "2026-03-10" };

  it("geeft bruto, gebruiksduur, afschrijving en rest-BPM", () => {
    expect(berekenBpmIndicatie(basis)).toEqual({
      ok: true, bruto: 6347, dieseltoeslag: 0, alsNieuw: false, maanden: 24, afschrijvingPercentage: 46.5, restBpm: 3395.65,
      tariefjaar: 2026, tariefBron: BPM_TARIEVEN_2026.bron,
    });
  });
  it("leeg CO2 geeft geen uitkomst", () => {
    expect(berekenBpmIndicatie({ ...basis, co2: "" })).toEqual({ ok: false, melding: MELDING_CO2_LEEG });
  });
  it("0 g/km is geldig en geeft 687 bruto", () => {
    const uitkomst = berekenBpmIndicatie({ ...basis, co2: "0" });
    expect(uitkomst.ok && uitkomst.bruto).toBe(687);
  });
  it("elektrisch rekent met 0 g/km, ook bij een leeg veld", () => {
    const uitkomst = berekenBpmIndicatie({ ...basis, brandstof: "elektrisch", co2: "" });
    expect(uitkomst.ok && uitkomst.bruto).toBe(687);
  });
  it("berekendatum in 2027 gebruikt tarief 2027", () => {
    expect(berekenBpmIndicatie({ ...basis, vandaag: "2027-01-01" })).toMatchObject({ ok: true, bruto: 6885, tariefjaar: 2027 });
    expect(berekenBpmIndicatie({ ...basis, datumRdwKeuring: "2027-02-01" })).toMatchObject({ ok: true, bruto: 6885, tariefjaar: 2027 });
  });
  it("datum eerste toelating in de toekomst of na de RDW-keuring geeft geen bedrag", () => {
    expect(berekenBpmIndicatie({ ...basis, datumEersteToelating: "2026-04-01" }).ok).toBe(false);
    expect(berekenBpmIndicatie({ ...basis, datumRdwKeuring: "2026-02-01", datumEersteToelating: "2026-02-15" }).ok).toBe(false);
  });
  it("onder 3.000 km toont alleen de bruto BPM", () => {
    expect(berekenBpmIndicatie({ ...basis, onder3000Km: true })).toEqual({
      ok: true, bruto: 6347, dieseltoeslag: 0, alsNieuw: true, maanden: null, afschrijvingPercentage: null, restBpm: null,
      tariefjaar: 2026, tariefBron: BPM_TARIEVEN_2026.bron,
    });
  });
});


describe("BPM-tarieven 2026 en 2027", () => {
  const nieuweAuto = (overrides: Partial<BpmInvoer> = {}): BpmInvoer => ({
    datumEersteToelating: "",
    brandstof: "benzine",
    co2: "120",
    onder3000Km: true,
    vandaag: "2027-02-15",
    ...overrides,
  });

  it("120 g benzine op 31 december 2026 geeft bruto 6.347 en tariefjaar 2026", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ datumRdwKeuring: "2026-12-31", vandaag: "2026-12-31" }))).toMatchObject({
      ok: true, bruto: 6347, tariefjaar: 2026,
    });
  });

  it("120 g benzine op 1 januari 2027 geeft bruto 6.885 en tariefjaar 2027", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ datumRdwKeuring: "2027-01-01", vandaag: "2027-01-01" }))).toMatchObject({
      ok: true, bruto: 6885, tariefjaar: 2027,
    });
  });

  it("elektrisch op 1 maart 2027 geeft bruto 705", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ brandstof: "elektrisch", co2: "", datumRdwKeuring: "2027-03-01", vandaag: "2027-03-01" }))).toMatchObject({
      ok: true, bruto: 705, tariefjaar: 2027,
    });
  });

  it("130 g diesel op 1 maart 2027 geeft bruto 16.177,72 en dieseltoeslag 7.412,72", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ brandstof: "diesel", co2: "130", datumRdwKeuring: "2027-03-01", vandaag: "2027-03-01" }))).toMatchObject({
      ok: true, bruto: 16177.72, dieseltoeslag: 7412.72, tariefjaar: 2027,
    });
  });

  it.each([
    [75, 855],
    [76, 857],
    [77, 943],
    [97, 2663],
    [98, 2749],
    [136, 9893],
    [137, 10081],
    [151, 14407],
    [152, 14716],
    [153, 15334],
  ])("schijfgrens 2027: %i g benzine geeft bruto %i", (co2, bruto) => {
    expect(berekenBpmIndicatie(nieuweAuto({ co2: String(co2), datumRdwKeuring: "2027-03-01", vandaag: "2027-03-01" }))).toMatchObject({
      ok: true, bruto, tariefjaar: 2027,
    });
  });

  it("68 g diesel in 2027 heeft geen toeslag en geeft bruto 841", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ brandstof: "diesel", co2: "68", datumRdwKeuring: "2027-03-01", vandaag: "2027-03-01" }))).toMatchObject({
      ok: true, bruto: 841, dieseltoeslag: 0, tariefjaar: 2027,
    });
  });

  it("69 g diesel in 2027 heeft 119,56 toeslag en geeft bruto 962,56", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ brandstof: "diesel", co2: "69", datumRdwKeuring: "2027-03-01", vandaag: "2027-03-01" }))).toMatchObject({
      ok: true, bruto: 962.56, dieseltoeslag: 119.56, tariefjaar: 2027,
    });
  });

  it("een lege RDW-datum gebruikt vandaag 15 februari 2027", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ datumRdwKeuring: "", vandaag: "2027-02-15" }))).toMatchObject({
      ok: true, tariefjaar: 2027,
    });
  });

  it("een expliciete RDW-datum in 2026 gebruikt ondanks vandaag in 2027 het tarief 2026", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ datumRdwKeuring: "2026-06-01", vandaag: "2027-02-15" }))).toMatchObject({
      ok: true, bruto: 6347, tariefjaar: 2026, tariefBron: BPM_TARIEVEN_2026.bron,
    });
  });

  it("5 januari 2028 geeft de melding dat er geen tarief is", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ datumRdwKeuring: "2028-01-05", vandaag: "2028-01-05" }))).toEqual({
      ok: false, melding: MELDING_GEEN_TARIEF,
    });
  });

  it("31 december 2025 geeft de nieuwe melding voor een tarief in het verleden", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ datumRdwKeuring: "2025-12-31" }))).toEqual({
      ok: false,
      melding: "Deze calculator rekent alleen met de BPM-tarieven van 2026 en 2027. Vraag gratis advies aan.",
    });
  });

  it("officieel rekenvoorbeeld Belastingdienst 2027: 130 g benzine geeft bruto 8.765", () => {
    expect(berekenBpmIndicatie(nieuweAuto({ co2: "130", datumRdwKeuring: "2027-03-01", vandaag: "2027-03-01" }))).toMatchObject({
      ok: true, bruto: 8765, dieseltoeslag: 0, tariefjaar: 2027,
    });
  });
});
