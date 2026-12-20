import PageMeta from "@/components/PageMeta";
import TekstPagina, { type TekstBlok } from "@/components/TekstPagina";

const blokken: TekstBlok[] = [
  {
    kop: "1. Wie wij zijn",
    alineas: [
      "Automobiel Taxaties taxeert voertuigen voor BPM-aangifte, verzekeringsdoeleinden en waardebepaling in het economisch verkeer. Wij zijn verantwoordelijk voor de verwerking van je persoonsgegevens zoals beschreven in deze verklaring.",
      "Automobiel Taxaties, Leigraaf 160, 6651 GJ Druten. Telefoon en WhatsApp 06 50694978, e-mail algemeen@automobieltaxaties.nl. KvK 95549269, btw-nummer NL003366178B93.",
      "Deze verklaring geldt voor al onze websites, waaronder automobieltaxaties.nl, koerslijsttaxaties.nl en de overige domeinen waarop wij onze diensten aanbieden.",
    ],
  },
  {
    kop: "2. Welke gegevens wij verwerken",
    alineas: [
      "Wij verwerken je naam, adres, telefoonnummer en e-mailadres, en de gegevens van het voertuig waar de opdracht over gaat, zoals kenteken, chassisnummer, merk, model, uitvoering, kilometerstand, staat en foto's.",
      "Voor een BPM-aangifte verwerken wij ook je burgerservicenummer, en verder de documenten die je aanlevert, zoals het buitenlandse kentekenbewijs, de aankoopfactuur en het certificaat van overeenstemming. Voor de financiële afhandeling verwerken wij factuur- en betaalgegevens.",
      "Ook leggen wij vast wat er in het dossier gebeurt: de correspondentie die wij met je voeren, aantekeningen bij de opdracht en de status van de behandeling.",
    ],
  },
  {
    kop: "3. Waarom wij die gegevens verwerken",
    alineas: [
      "Wij verwerken je gegevens om de opdracht uit te voeren waarvoor je ons hebt ingeschakeld, om het taxatierapport op te stellen en te verzenden, om de BPM-aangifte voor te bereiden, om te factureren en om contact met je te houden over de voortgang. De grondslag daarvoor is de uitvoering van de overeenkomst.",
      "Daarnaast verwerken wij gegevens om te voldoen aan wettelijke verplichtingen, waaronder de fiscale bewaarplicht en de eisen die aan een erkend taxateur worden gesteld. Waar wij gegevens gebruiken voor het verbeteren van onze dienstverlening of voor marketing, doen wij dat alleen op basis van een gerechtvaardigd belang of met je toestemming, en je kunt daar altijd bezwaar tegen maken.",
    ],
  },
  {
    kop: "4. Burgerservicenummer",
    alineas: [
      "Een burgerservicenummer mag alleen worden verwerkt als de wet dat voorschrijft. Bij een BPM-aangifte is dat het geval: de Belastingdienst vereist het nummer op het aangifteformulier. Wij vragen je BSN daarom uitsluitend wanneer wij een BPM-aangifte voor je voorbereiden, wij gebruiken het alleen daarvoor, en wij delen het alleen met de Belastingdienst.",
    ],
  },
  {
    kop: "5. Met wie wij gegevens delen",
    alineas: [
      "Wij delen gegevens met instanties wanneer dat nodig is voor de opdracht: de Belastingdienst bij een BPM-aangifte, de RDW en de Douane bij registratie en invoer, en de verzekeraar wanneer de taxatie in opdracht van of ten behoeve van een verzekering plaatsvindt.",
      "Daarnaast schakelen wij dienstverleners in die namens ons gegevens verwerken. Dat zijn op dit moment: Microsoft voor e-mail en kantoorsoftware, Stemar Webhosting voor het beheer van de e-mailomgeving van automobieltaxaties.nl, Lovable en Supabase voor onze websites, ons aanvraagformulier en onze interne taxatiesoftware, Resend voor het versturen van berichten uit die software, Mollie voor de betaalafhandeling, Autotelex en XRAY voor het opvragen van koerslijstgegevens, en Dropbox voor de opslag van dossiers en foto's.",
      "Met deze partijen hebben wij verwerkersovereenkomsten gesloten waarin is vastgelegd dat zij je gegevens alleen in onze opdracht gebruiken en passend beveiligen. Wij verkopen je gegevens niet en geven ze niet door voor commerciële doeleinden van derden.",
    ],
  },
  {
    kop: "6. Doorgifte buiten de Europese Economische Ruimte",
    alineas: [
      "Enkele van onze dienstverleners zijn gevestigd buiten de Europese Economische Ruimte of slaan gegevens daar op. In die gevallen gebeurt de doorgifte op basis van de standaardcontractbepalingen van de Europese Commissie of een geldig adequaatheidsbesluit.",
    ],
  },
  {
    kop: "7. Hoe lang wij gegevens bewaren",
    alineas: [
      "Facturen en administratieve gegevens bewaren wij zeven jaar na afloop van het boekjaar, omdat de fiscale bewaarplicht ons daartoe verplicht. Het taxatiedossier zelf, met de foto's, de meetgegevens en de onderbouwing van de waarde, bewaren wij vijf jaar na afronding van de werkzaamheden, omdat de Belastingdienst tot vijf jaar na dato kan navorderen en wij het dossier in die periode moeten kunnen reproduceren.",
      "Aanvragen die niet tot een opdracht leiden bewaren wij maximaal zes maanden, zodat wij een eventuele latere vraag over hetzelfde voertuig nog kunnen plaatsen. Daarna verwijderen wij ze.",
    ],
  },
  {
    kop: "8. Beveiliging",
    alineas: [
      "Wij nemen passende technische en organisatorische maatregelen om je gegevens te beschermen. Toegang tot dossiers is beperkt tot medewerkers die daarbij moeten kunnen, verbindingen met onze systemen zijn versleuteld en onze software wordt periodiek op kwetsbaarheden gecontroleerd.",
    ],
  },
  {
    kop: "9. Cookies",
    alineas: [
      "Op onze websites gebruiken wij functionele cookies die nodig zijn om de site te laten werken. Analytische en tracking cookies plaatsen wij alleen nadat je daarvoor toestemming hebt gegeven via de cookiemelding, en je kunt die toestemming op elk moment intrekken.",
      "Wij bewaren de vragen die via de chat op onze website binnenkomen, samen met het gegeven antwoord, om onze uitleg en onze informatiepagina's te verbeteren. Wij vragen in de chat niet bewust om persoonsgegevens en je hoeft ze daar ook niet achter te laten. Deze gesprekken verwijderen wij na twaalf maanden.",
    ],
  },
  {
    kop: "10. Je rechten",
    alineas: [
      "Je hebt het recht om je gegevens in te zien, te laten corrigeren of te laten verwijderen, om de verwerking te laten beperken, om bezwaar te maken tegen de verwerking en om je gegevens in een gangbaar formaat te ontvangen. Waar wij gegevens verwerken op basis van je toestemming, kun je die toestemming altijd intrekken.",
      "Een verzoek stuur je naar algemeen@automobieltaxaties.nl. Wij reageren binnen een maand. Om te voorkomen dat wij gegevens aan de verkeerde persoon verstrekken, kunnen wij je vragen je identiteit aan te tonen.",
      "Ben je niet tevreden over hoe wij met je gegevens omgaan, dan horen wij dat graag eerst zelf. Je hebt daarnaast altijd het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens.",
    ],
  },
  {
    kop: "11. Wijzigingen",
    alineas: [
      "Wij passen deze verklaring aan wanneer onze werkwijze of onze dienstverleners veranderen. Bovenaan staat de versie en de datum van de laatste wijziging.",
    ],
  },
];

const Privacyverklaring = () => (
  <>
    <PageMeta
      title="Privacyverklaring | Automobiel Taxaties"
      description="Hoe Automobiel Taxaties omgaat met jouw gegevens: welke gegevens wij verwerken, waarvoor, met wie wij ze delen, hoelang wij ze bewaren en welke rechten je hebt."
    />
    <TekstPagina
      breadcrumbs={[{ label: "Privacyverklaring" }]}
      titel="Privacyverklaring"
      onderTitel="Automobiel Taxaties · versie 1.3 · 1 januari 2027"
      blokken={blokken}
    />
  </>
);

export default Privacyverklaring;
