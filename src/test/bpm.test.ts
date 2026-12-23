import { describe, expect, it } from "vitest";
import {
  begonnenMaanden,
  berekenBpmIndicatie,
  berekenBrutoBpm,
  forfaitairPercentage,
  MELDING_CO2_LEEG,
  MELDING_GEEN_TARIEF,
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
  it("berekendatum in 2027 geeft geen bedrag", () => {
    expect(berekenBpmIndicatie({ ...basis, vandaag: "2027-01-01" })).toEqual({ ok: false, melding: MELDING_GEEN_TARIEF });
    expect(berekenBpmIndicatie({ ...basis, datumRdwKeuring: "2027-02-01" })).toEqual({ ok: false, melding: MELDING_GEEN_TARIEF });
  });
  it("datum eerste toelating in de toekomst of na de RDW-keuring geeft geen bedrag", () => {
    expect(berekenBpmIndicatie({ ...basis, datumEersteToelating: "2026-04-01" }).ok).toBe(false);
    expect(berekenBpmIndicatie({ ...basis, datumRdwKeuring: "2026-02-01", datumEersteToelating: "2026-02-15" }).ok).toBe(false);
  });
  it("onder 3.000 km toont alleen de bruto BPM", () => {
    expect(berekenBpmIndicatie({ ...basis, onder3000Km: true })).toEqual({
      ok: true, bruto: 6347, dieseltoeslag: 0, alsNieuw: true, maanden: null, afschrijvingPercentage: null, restBpm: null,
    });
  });
});
