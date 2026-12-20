export interface BpmCase {
  voertuig: string;
  bouwjaar: number;
  km: string;
  bpmKoerslijst: number;
  bpmRapport: number;
}

export interface WevCase {
  voertuig: string;
  bouwjaar: number;
  km: string;
  inkoopwaardeAutotelex: number;
  wev: number;
  toelichting: string;
}

export interface KlassiekerCase {
  voertuig: string;
  bouwjaar: number;
  km: string;
  taxatiewaarde: number;
  kwaliteitsklasse: number;
}

export interface CamperCase {
  voertuig: string;
  bouwjaar: number;
  km: string;
  taxatiewaarde: number;
}

export const bpmCases: BpmCase[] = [
  { voertuig: "Opel Grandland X 1.2 Turbo", bouwjaar: 2020, km: "128.281 km", bpmKoerslijst: 1787, bpmRapport: 487 },
  { voertuig: "Peugeot 2008 1.2 PureTech", bouwjaar: 2022, km: "117.894 km", bpmKoerslijst: 2018, bpmRapport: 740 },
  { voertuig: "Toyota Prius+ 1.8 Hybrid", bouwjaar: 2020, km: "65.566 km", bpmKoerslijst: 1717, bpmRapport: 526 },
  { voertuig: "Volkswagen T-Cross 1.0 TSI", bouwjaar: 2022, km: "75.166 km", bpmKoerslijst: 3260, bpmRapport: 1734 },
  { voertuig: "SEAT Arona 1.0 TSI", bouwjaar: 2022, km: "34.006 km", bpmKoerslijst: 2582, bpmRapport: 1461 },
  { voertuig: "Ford Focus Wagon 1.0 Hybrid", bouwjaar: 2024, km: "7.725 km", bpmKoerslijst: 3769, bpmRapport: 2638 },
];

export const wevCases: WevCase[] = [
  {
    voertuig: "Mercedes-Benz G 350 d",
    bouwjaar: 2018,
    km: "155.882 km",
    inkoopwaardeAutotelex: 55700,
    wev: 58548,
    toelichting: "De staat van de auto lag boven het gemiddelde waar de koerslijst van uitgaat.",
  },
  {
    voertuig: "Tesla Model 3 Long Range",
    bouwjaar: 2019,
    km: "35.064 km",
    inkoopwaardeAutotelex: 12286,
    wev: 8400,
    toelichting: "Bij de inspectie bleek de werkelijke waarde lager dan de koerslijst.",
  },
];

export const klassiekerCases: KlassiekerCase[] = [
  { voertuig: "Mercedes-Benz 190 SL", bouwjaar: 1961, km: "91.713 km", taxatiewaarde: 145000, kwaliteitsklasse: 2 },
  { voertuig: "Jaguar 3.8", bouwjaar: 1965, km: "9.901 km", taxatiewaarde: 55000, kwaliteitsklasse: 2 },
  { voertuig: "Studebaker Big Six", bouwjaar: 1926, km: "1.002 km", taxatiewaarde: 49500, kwaliteitsklasse: 2 },
  { voertuig: "Triumph TR3A", bouwjaar: 1961, km: "20.680 km", taxatiewaarde: 44500, kwaliteitsklasse: 2 },
];

export const camperCases: CamperCase[] = [
  { voertuig: "Volkswagen California", bouwjaar: 2022, km: "47.347 km", taxatiewaarde: 75000 },
  { voertuig: "Peugeot J9 klassieke camper", bouwjaar: 1980, km: "77.856 km", taxatiewaarde: 60000 },
  { voertuig: "Hymer T 594", bouwjaar: 2012, km: "128.765 km", taxatiewaarde: 43500 },
];
