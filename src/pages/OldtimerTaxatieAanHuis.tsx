import KennisLanding, { KennisLink, KennisSectie } from "@/components/KennisLanding";

const OldtimerTaxatieAanHuis = () => (
  <KennisLanding
    pad="/oldtimer-taxatie-aan-huis"
    metaTitel="Oldtimer taxatie aan huis | Erik komt bij jou langs"
    beschrijving="Je oldtimer laten taxeren zonder dat hij de weg op hoeft. Erik Elderson taxeert aan huis, in de garage of op de stalling. FEHAC-erkend."
    titel="Oldtimer taxatie aan huis"
    intro="Je oldtimer staat het liefst veilig binnen. Dus waarom zou je hem voor een taxatie de weg op sturen? Erik Elderson komt naar je toe, thuis, in je garage of op de stalling."
    cta="Plan een taxatie aan huis. Erik plant een moment dat jou uitkomt."
  >
    <KennisSectie titel="Waarom taxatie op locatie?" alineas={[
      "Een goede taxatie kan niet op basis van foto's. Erik moet de auto zien, voelen en meten: de lakdikte, de roest, de staat van het interieur en de techniek. Daarom vindt elke taxatie plaats bij de auto zelf.",
      "Voor jou betekent dat geen ritje met een auto die je liever niet in de regen zet. Ook een auto zonder geldige APK, in restauratie of op een trailer kan gewoon getaxeerd worden. Erik rijdt door het grootste gedeelte van Nederland.",
    ]} />
    <KennisSectie titel="Wat heb je nodig?" kaartjes={[
      "Een plek waar Erik rondom de auto kan lopen, met voldoende licht",
      "Het kentekenbewijs of de registratiepapieren",
      "Documentatie die je hebt: facturen, restauratierapport, onderhoudsboekje, eerdere taxaties",
      "Een half uur tot een uur tijd, afhankelijk van de auto",
    ]} />
    <KennisSectie titel="Wat krijg je?" alineas={[
      "Je ontvangt een taxatierapport met een volledig fotodossier, de kwaliteitsklasse en de getaxeerde waarde. Het rapport verwijst naar artikel 7:960 BW en is geschikt voor je oldtimerverzekering. Erik is FEHAC-erkend en ingeschreven in het TMV-register en het VRT-register.",
      <>Lees meer over de <KennisLink to="/oldtimer-taxatie">oldtimer taxatie</KennisLink> of bekijk de <KennisLink to="/praktijkvoorbeelden">praktijkvoorbeelden</KennisLink>.</>,
    ]} />
  </KennisLanding>
);
export default OldtimerTaxatieAanHuis;
