import KennisLanding, { KennisLink, KennisSectie } from "@/components/KennisLanding";

const WaardeverminderingNaSchade = () => (
  <KennisLanding
    pad="/waardevermindering-auto-na-schade"
    metaTitel="Waardevermindering auto na schade laten vaststellen"
    beschrijving="Is je auto minder waard door een schade, ook na herstel? Laat de waardevermindering onafhankelijk vaststellen door een registertaxateur."
    titel="Waardevermindering van je auto na schade"
    intro="Je auto is netjes hersteld na een aanrijding. Toch merk je bij inruil of verkoop dat hij minder oplevert dan een vergelijkbare auto zonder schadeverleden. Dat verschil heet waardevermindering."
    cta="Laat je waardevermindering vaststellen."
  >
    <KennisSectie titel="Wanneer is er waardevermindering?" alineas={[
      "Na een goed uitgevoerde reparatie is er lang niet altijd waardevermindering. Bij sommige auto's blijft een schadeverleden wel een rol spelen in de prijs.",
    ]} kaartjes={[
      "Jonge auto's met weinig kilometers",
      "Exclusieve en dure auto's, en klassiekers",
      "Auto's met zware schade aan de constructie",
      "Auto's die een WOK-status hebben gehad, waarbij het kenteken tijdelijk is ingenomen",
    ]} />
    <KennisSectie titel="Wie betaalt de waardevermindering?" alineas={[
      "Was de ander aansprakelijk voor de schade? Dan kun je de waardevermindering claimen bij de tegenpartij of diens verzekeraar. Je moet dan wel kunnen aantonen dat je auto minder waard is geworden en hoeveel. Je eigen cascoverzekering vergoedt waardevermindering meestal niet.",
      "Voor juridisch advies over je claim kun je terecht bij je rechtsbijstandverzekering of een verkeersjurist. Wij leveren de onderbouwing van de waarde.",
    ]} />
    <KennisSectie titel="Hoe stellen wij de waardevermindering vast?" alineas={[
      "Erik Elderson bekijkt de auto op locatie, samen met het schaderapport en de herstelfactuur. Hij bepaalt de waarde van de auto zonder schadeverleden en de waarde met schadeverleden. Het verschil, met een onderbouwing per post, staat in een onafhankelijk rapport.",
      "Automobiel Taxaties is niet verbonden aan een verzekeraar of schadeherstelbedrijf. Daardoor is het rapport objectief, en dat weegt mee als er discussie ontstaat.",
      <>Lees ook meer over <KennisLink to="/schadevaststelling">schadevaststelling</KennisLink>.</>,
    ]} />
  </KennisLanding>
);
export default WaardeverminderingNaSchade;
