import KennisLanding, { KennisSectie } from "@/components/KennisLanding";
import PraktijkvoorbeeldBlok from "@/components/PraktijkvoorbeeldBlok";
import { camperCases } from "@/data/praktijkvoorbeelden";

const AutoTaxerenVerzekering = () => (
  <KennisLanding
    pad="/auto-taxeren-voor-verzekering"
    metaTitel="Auto laten taxeren voor verzekering | Automobiel Taxaties"
    beschrijving="Laat je auto taxeren voor je verzekering door een TMV- en VRT-registertaxateur. Inspectie op locatie, rapport volgens artikel 7:960 BW."
    titel="Auto laten taxeren voor je verzekering"
    intro="Is je auto meer waard dan een gewone dagwaarde laat zien? Dan wil je bij schade of diefstal niet afhankelijk zijn van een schatting achteraf. Met een taxatierapport leg je de waarde vooraf vast, zodat je precies weet waar je aan toe bent."
    cta="Wil je je auto laten taxeren voor je verzekering?"
  >
    <KennisSectie titel="Waarom een taxatie voor je verzekering?" alineas={[
      "Zonder taxatie keert een verzekeraar bij total loss of diefstal meestal de dagwaarde uit. Die wordt na de schade bepaald en valt vaak lager uit dan je verwacht. Bij een auto die bijzonder, goed onderhouden of zeldzaam is, kan dat verschil groot zijn.",
      "Met een taxatierapport volgens artikel 7:960 van het Burgerlijk Wetboek ligt de waarde vooraf vast. Neemt je verzekeraar het rapport op in de polis, dan is die getaxeerde waarde het uitgangspunt bij schade. Dekking, eigen risico, acceptatie en geldigheidsduur hangen af van de polisvoorwaarden.",
    ]} />
    <KennisSectie titel="Wanneer heb je een verzekeringstaxatie nodig?" kaartjes={[
      "Je verzekert een oldtimer, youngtimer of klassieker op taxatiewaarde",
      "Je hebt een sportwagen, camper of bijzonder model dat niet goed in een koerslijst past",
      "Je auto is aangepast, gerestaureerd of uitgebreid uitgerust",
      "Je verzekeraar vraagt om een nieuw rapport omdat het oude verlopen is",
    ]} />
    <KennisSectie titel="Zo werkt het" alineas={[
      "Erik Elderson komt naar je toe, door het grootste gedeelte van Nederland. Hij inspecteert de auto op locatie, meet de lakdikte, controleert de opties en de staat, en maakt een volledig fotodossier. Daarna stelt hij de waarde vast en ontvang je het rapport digitaal, binnen een week na de inspectie.",
      "Erik is notarieel beëdigd en ingeschreven in het TMV-register en het VRT-register. Veel verzekeraars vragen juist om een taxateur met die registraties. Voor klassiekers is hij ook FEHAC-erkend.",
    ]} />
    <PraktijkvoorbeeldBlok type="camper" voorbeeld={camperCases[0]} />
  </KennisLanding>
);
export default AutoTaxerenVerzekering;
