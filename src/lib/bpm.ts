/**
 * Rekenlogica voor de BPM-indicatie op de openbare site.
 * Tarieven en afschrijving staan als data met geldigheid en bron,
 * zodat een nieuw belastingjaar alleen een nieuwe dataset vraagt.
 */

export type Brandstof = "benzine" | "diesel" | "hybride" | "elektrisch";

export interface BpmSchijf {
  van: number;
  tot: number | null;
  vast: number;
  perGram: number;
}

export interface BpmTarieven {
  geldigVanaf: string;
  geldigTot: string;
  bron: string;
  schijven: BpmSchijf[];
  diesel: { grens: number; perGram: number };
}

export const BPM_TARIEVEN_2026: BpmTarieven = {
  geldigVanaf: "2026-01-01",
  geldigTot: "2026-12-31",
  bron: "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/personenauto-bpm-tarief-berekenen",
  schijven: [
    { van: 0, tot: 77, vast: 687, perGram: 2 },
    { van: 77, tot: 100, vast: 841, perGram: 82 },
    { van: 100, tot: 139, vast: 2727, perGram: 181 },
    { van: 139, tot: 155, vast: 9786, perGram: 297 },
    { van: 155, tot: null, vast: 14538, perGram: 594 },
  ],
  diesel: { grens: 69, perGram: 114.83 },
};

export const BPM_TARIEVEN_2027: BpmTarieven = {
  geldigVanaf: "2027-01-01",
  geldigTot: "2027-12-31",
  bron: "https://zoek.officielebekendmakingen.nl/stcrt-2026-41510.html#d17e451",
  schijven: [
    { van: 0, tot: 76, vast: 705, perGram: 2 },
    { van: 76, tot: 98, vast: 857, perGram: 86 },
    { van: 98, tot: 137, vast: 2749, perGram: 188 },
    { van: 137, tot: 152, vast: 10081, perGram: 309 },
    { van: 152, tot: null, vast: 14716, perGram: 618 },
  ],
  diesel: { grens: 68, perGram: 119.56 },
};

export const BPM_TARIEFJAREN: BpmTarieven[] = [BPM_TARIEVEN_2026, BPM_TARIEVEN_2027];

export function tariefVoorDatum(iso: string): BpmTarieven | null {
  if (!leesDatum(iso)) return null;
  return BPM_TARIEFJAREN.find((tarieven) => iso >= tarieven.geldigVanaf && iso <= tarieven.geldigTot) ?? null;
}

export interface AfschrijvingsBand {
  vanafMaand: number;
  basis: number;
  perMaand: number;
}

export const FORFAITAIRE_TABEL: { bron: string; banden: AfschrijvingsBand[] } = {
  bron: "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/bpm-afschrijving-koerslijst-taxatierapport-forfaitaire-tabel",
  banden: [
    { vanafMaand: 0, basis: 0, perMaand: 12 },
    { vanafMaand: 1, basis: 12, perMaand: 4 },
    { vanafMaand: 3, basis: 20, perMaand: 3.5 },
    { vanafMaand: 5, basis: 27, perMaand: 1.5 },
    { vanafMaand: 9, basis: 33, perMaand: 1 },
    { vanafMaand: 18, basis: 42, perMaand: 0.75 },
    { vanafMaand: 30, basis: 51, perMaand: 0.5 },
    { vanafMaand: 42, basis: 57, perMaand: 0.42 },
    { vanafMaand: 54, basis: 62, perMaand: 0.42 },
    { vanafMaand: 66, basis: 67, perMaand: 0.42 },
    { vanafMaand: 78, basis: 72, perMaand: 0.25 },
    { vanafMaand: 90, basis: 75, perMaand: 0.25 },
    { vanafMaand: 102, basis: 78, perMaand: 0.25 },
    { vanafMaand: 114, basis: 81, perMaand: 0.19 },
  ],
};

export const MELDING_CO2_LEEG = "Vul de CO2-uitstoot in";
export const MELDING_CO2_ONGELDIG = "Vul een geldige CO2-uitstoot in";
export const MELDING_DATUM_LEEG = "Vul de datum eerste toelating in";
export const MELDING_DATUM_TOEKOMST = "De datum eerste toelating kan niet in de toekomst liggen.";
export const MELDING_DATUM_NA_RDW = "De datum eerste toelating kan niet na de datum van de RDW-keuring liggen.";
export const MELDING_GEEN_TARIEF =
  "De BPM-tarieven voor dit jaar zijn nog niet in de calculator verwerkt. Vraag gratis advies aan.";
export const MELDING_TARIEF_VERLEDEN =
  "Deze calculator rekent alleen met de BPM-tarieven van 2026 en 2027. Vraag gratis advies aan.";

const naarCenten = (bedrag: number) => Math.round(bedrag * 100) / 100;

interface Datum { jaar: number; maand: number; dag: number }

function leesDatum(iso: string): Datum | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso?.trim() ?? "");
  if (!m) return null;
  const [jaar, maand, dag] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const controle = new Date(Date.UTC(jaar, maand - 1, dag));
  if (controle.getUTCFullYear() !== jaar || controle.getUTCMonth() !== maand - 1 || controle.getUTCDate() !== dag) return null;
  return { jaar, maand, dag };
}

/** Vandaag als ISO-datum in de lokale tijdzone van de bezoeker. */
export function vandaagIso(nu: Date = new Date()): string {
  const mm = String(nu.getMonth() + 1).padStart(2, "0");
  const dd = String(nu.getDate()).padStart(2, "0");
  return `${nu.getFullYear()}-${mm}-${dd}`;
}

/** Bruto BPM: vast bedrag van de schijf plus het bedrag per gram boven de ondergrens, plus dieseltoeslag. */
export function berekenBrutoBpm(co2: number, brandstof: Brandstof, tarieven: BpmTarieven = BPM_TARIEVEN_2026) {
  const uitstoot = brandstof === "elektrisch" ? 0 : co2;
  const schijf = [...tarieven.schijven].reverse().find((s) => uitstoot >= s.van) ?? tarieven.schijven[0];
  const basis = schijf.vast + (uitstoot - schijf.van) * schijf.perGram;
  const dieseltoeslag =
    brandstof === "diesel" && uitstoot > tarieven.diesel.grens
      ? naarCenten((uitstoot - tarieven.diesel.grens) * tarieven.diesel.perGram)
      : 0;
  return { bruto: naarCenten(basis + dieseltoeslag), dieseltoeslag };
}

/** Aantal begonnen maanden tussen twee ISO-datums; elke gedeeltelijke maand telt als hele maand. */
export function begonnenMaanden(vanIso: string, totIso: string): number | null {
  const van = leesDatum(vanIso);
  const tot = leesDatum(totIso);
  if (!van || !tot) return null;
  const maanden = (tot.jaar - van.jaar) * 12 + (tot.maand - van.maand) + (tot.dag > van.dag ? 1 : 0);
  return Math.max(maanden, 0);
}

/** Afschrijvingspercentage volgens de forfaitaire tabel, maximaal 100. */
export function forfaitairPercentage(maanden: number): number {
  if (maanden <= 0) return 0;
  const band = [...FORFAITAIRE_TABEL.banden].reverse().find((b) => maanden >= b.vanafMaand)!;
  const percentage = band.basis + (maanden - band.vanafMaand) * band.perMaand;
  return Math.min(100, Math.round(percentage * 100) / 100);
}

export interface BpmInvoer {
  datumEersteToelating: string;
  brandstof: Brandstof;
  /** Ruwe invoer; een leeg veld is iets anders dan 0. */
  co2: string;
  onder3000Km: boolean;
  /** Leeg betekent vandaag. */
  datumRdwKeuring?: string;
  /** Alleen voor tests: de datum van vandaag als ISO-datum. */
  vandaag?: string;
}

export type BpmUitkomst =
  | { ok: false; melding: string }
  | {
      ok: true;
      bruto: number;
      dieseltoeslag: number;
      alsNieuw: boolean;
      maanden: number | null;
      afschrijvingPercentage: number | null;
      restBpm: number | null;
      tariefjaar: number;
      tariefBron: string;
    };

export function berekenBpmIndicatie(invoer: BpmInvoer): BpmUitkomst {
  const vandaag = invoer.vandaag ?? vandaagIso();
  const berekendatum = invoer.datumRdwKeuring?.trim() || vandaag;

  let co2 = 0;
  if (invoer.brandstof !== "elektrisch") {
    const ruw = (invoer.co2 ?? "").trim().replace(",", ".");
    if (ruw === "") return { ok: false, melding: MELDING_CO2_LEEG };
    co2 = Number(ruw);
    if (!Number.isFinite(co2) || co2 < 0) return { ok: false, melding: MELDING_CO2_ONGELDIG };
  }

  const toelating = invoer.datumEersteToelating?.trim() ?? "";
  if (!toelating && !invoer.onder3000Km) return { ok: false, melding: MELDING_DATUM_LEEG };
  if (toelating) {
    if (!leesDatum(toelating)) return { ok: false, melding: MELDING_DATUM_LEEG };
    if (toelating > vandaag) return { ok: false, melding: MELDING_DATUM_TOEKOMST };
    if (toelating > berekendatum) return { ok: false, melding: MELDING_DATUM_NA_RDW };
  }

  const tarieven = tariefVoorDatum(berekendatum);
  if (!tarieven) {
    if (leesDatum(berekendatum) && berekendatum < BPM_TARIEFJAREN[0].geldigVanaf) {
      return { ok: false, melding: MELDING_TARIEF_VERLEDEN };
    }
    return { ok: false, melding: MELDING_GEEN_TARIEF };
  }

  const { bruto, dieseltoeslag } = berekenBrutoBpm(co2, invoer.brandstof, tarieven);
  const tariefgegevens = { tariefjaar: Number(tarieven.geldigVanaf.slice(0, 4)), tariefBron: tarieven.bron };
  if (invoer.onder3000Km) {
    return { ok: true, bruto, dieseltoeslag, alsNieuw: true, maanden: null, afschrijvingPercentage: null, restBpm: null, ...tariefgegevens };
  }

  const maanden = begonnenMaanden(toelating, berekendatum)!;
  const afschrijvingPercentage = forfaitairPercentage(maanden);
  return {
    ok: true,
    bruto,
    dieseltoeslag,
    alsNieuw: false,
    maanden,
    afschrijvingPercentage,
    // Gehele getallen (centen en honderdsten van procenten) voorkomen afrondingsfouten.
    restBpm: Math.round((Math.round(bruto * 100) * (10000 - Math.round(afschrijvingPercentage * 100))) / 10000) / 100,
    ...tariefgegevens,
  };
}
