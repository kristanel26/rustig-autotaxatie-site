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
    <KennisSectie titel="Leeftijdsgrens en bijtelling per jaar" kaartjes={[
      "2026: vanaf 16 jaar, 35% van de WEV",
      "2027: vanaf 17 jaar, 35% van de WEV",
      "2028: vanaf 18 jaar, 45% van de WEV",
      "2029: vanaf 19 jaar, 45% van de WEV",
      "2030: vanaf 20 jaar, 45% van de WEV",
      "Vanaf 2031: vanaf 20 jaar, 36% van de WEV",
    ]}>
      <div className="max-w-3xl mt-7 space-y-4 text-[16px] leading-[1.75]" style={{ color: "#4a5568" }}>
        <p>De leeftijd telt vanaf de datum eerste toelating. Voor bepaalde auto's geldt overgangsrecht. Rijd je aantoonbaar niet meer dan 500 kilometer per jaar privé, dan betaal je geen bijtelling. Dit zijn fiscale grenzen, los van wat een verzekeraar een youngtimer noemt. Laat je persoonlijke situatie altijd door je accountant beoordelen.</p>
        <p>
          Bron:{" "}
          <a href="https://zoek.officielebekendmakingen.nl/stb-2026-484.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">
            Staatsblad 2026, 484
          </a>
        </p>
      </div>
    </KennisSectie>
    <KennisSectie titel="Hoe werkt de youngtimerregeling?" alineas={[
      "Voor een youngtimer van de zaak is de bijtelling in 2026 en 2027 35% van de waarde in het economisch verkeer (WEV). Vanaf 2028 gelden andere percentages, zie het overzicht per jaar hierboven. De WEV is de prijs die een particulier op dat moment voor de auto zou betalen, inclusief btw en bpm. Voor een oudere auto is dat vaak een stuk lager dan de oude catalogusprijs, en daardoor is de bijtelling lager.",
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
