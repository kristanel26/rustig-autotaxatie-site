import KennisLanding, { KennisLink, KennisSectie } from "@/components/KennisLanding";

const FiscaleWaardeYoungtimer = () => (
  <KennisLanding
    pad="/fiscale-waarde-youngtimer"
    metaTitel="Fiscale waarde youngtimer laten bepalen | WEV-taxatie"
    beschrijving="Rijd je een youngtimer van de zaak? De bijtelling gaat over de waarde in het economisch verkeer. Laat die onderbouwen met een WEV-taxatie op locatie."
    titel="Fiscale waarde van je youngtimer laten bepalen"
    intro="Rijd je een oudere auto van de zaak? Dan betaal je bijtelling niet over de oorspronkelijke catalogusprijs, maar over de huidige waarde van de auto. Die waarde moet je kunnen onderbouwen als de Belastingdienst ernaar vraagt."
    cta="Wil je de fiscale waarde van je youngtimer laten bepalen?"
  >
    <KennisSectie titel="Hoe werkt de youngtimerregeling?" alineas={[
      "Voor een youngtimer van de zaak is de bijtelling 35% van de waarde in het economisch verkeer (WEV). De WEV is de prijs die een particulier op dat moment voor de auto zou betalen, inclusief btw en bpm. Voor een oudere auto is dat vaak een stuk lager dan de oude catalogusprijs, en daardoor is de bijtelling lager.",
      "De leeftijdsgrens verandert de komende jaren. In 2026 geldt de regeling voor auto's van 16 jaar en ouder. Vanaf 2027 is de grens 17 jaar, en die loopt stapsgewijs op naar 20 jaar in 2030. Overleg met je accountant welke regels voor jouw auto gelden.",
    ]} />
    <KennisSectie titel="Waarom een taxatierapport?" alineas={[
      "De WEV is geen vast bedrag uit een tabel. Staat, kilometerstand, onderhoud en uitvoering bepalen wat de auto echt waard is. Kiest de Belastingdienst een hogere waarde dan jij, dan kan dat leiden tot een naheffing.",
      "Met een WEV-taxatierapport van een geregistreerd taxateur leg je de waarde onderbouwd vast. Je kunt de auto elk jaar opnieuw laten taxeren. Daalt de waarde, dan daalt je bijtelling mee.",
    ]} />
    <KennisSectie titel="Zo werkt het" alineas={[
      "Erik Elderson inspecteert de auto op locatie en legt de staat vast met foto's en lakdiktemetingen. Hij bepaalt de waarde aan de hand van de koerslijst en zijn eigen marktonderzoek, en corrigeert voor de werkelijke staat. Je ontvangt een rapport dat je aan je accountant of de Belastingdienst kunt laten zien.",
      <>Lees ook meer over de <KennisLink to="/wev-taxatie">WEV-taxatie</KennisLink>.</>,
    ]} />
  </KennisLanding>
);
export default FiscaleWaardeYoungtimer;
