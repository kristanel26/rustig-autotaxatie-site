import PageMeta from "@/components/PageMeta";
import TekstPagina, { type TekstBlok } from "@/components/TekstPagina";

const blokken: TekstBlok[] = [
  {
    kop: "Artikel 1. Definities en toepasselijkheid",
    alineas: [
      "In deze voorwaarden wordt verstaan onder de taxateur: Automobiel Taxaties, gevestigd aan de Leigraaf 160 te Druten, ingeschreven bij de Kamer van Koophandel onder nummer 95549269. Onder opdrachtgever wordt verstaan de partij die aan de taxateur een opdracht verstrekt. Onder consument wordt verstaan een opdrachtgever die niet handelt in de uitoefening van een beroep of bedrijf.",
      "Deze voorwaarden zijn van toepassing op alle aanbiedingen, opdrachten en overeenkomsten van de taxateur, ongeacht via welke website of welk kanaal de opdracht tot stand komt. Afwijkingen gelden alleen wanneer de taxateur die schriftelijk heeft bevestigd. Inkoopvoorwaarden of andere voorwaarden van de opdrachtgever worden uitdrukkelijk van de hand gewezen.",
    ],
  },
  {
    kop: "Artikel 2. Aanbiedingen en totstandkoming van de overeenkomst",
    alineas: [
      "Aanbiedingen van de taxateur zijn vrijblijvend, tenzij daarin uitdrukkelijk een termijn van aanvaarding is genoemd. De overeenkomst komt tot stand op het moment dat de opdrachtgever de opdracht bevestigt, hetzij schriftelijk, hetzij door het aanvraagformulier op een van de websites van de taxateur volledig in te vullen en te verzenden.",
      "De opdrachtgever staat ervoor in dat hij bevoegd is de opdracht te geven, en dat hij degene is op wiens naam het voertuig staat of wordt gesteld, dan wel daartoe gemachtigd is.",
    ],
  },
  {
    kop: "Artikel 3. Uitvoering en medewerking van de opdrachtgever",
    alineas: [
      "De taxateur voert de opdracht uit naar beste inzicht en vermogen en overeenkomstig de eisen die gelden voor een erkend en geregistreerd taxateur. De opdracht betreft een inspanningsverplichting en niet een resultaatsverplichting.",
      "De opdrachtgever zorgt ervoor dat het voertuig op het afgesproken moment beschikbaar is voor inspectie en dat de gevraagde documenten tijdig en volledig worden aangeleverd. Blijkt informatie onjuist of onvolledig, dan kan de taxateur de uitvoering opschorten en de daaruit voortvloeiende kosten in rekening brengen.",
    ],
  },
  {
    kop: "Artikel 4. Het taxatierapport",
    alineas: [
      "Het taxatierapport bevat een omschrijving van het voertuig, de vastgestelde waarde en het gehanteerde waardebegrip. Het rapport wordt uitsluitend opgesteld voor de opdrachtgever en voor het daarin genoemde doel. Derden kunnen aan het rapport geen rechten ontlenen.",
      "De taxateur bepaalt de waarde naar beste kennis op de datum van de taxatie. De taxateur geeft geen garantie dat een derde partij, waaronder de Belastingdienst of een verzekeraar, de vastgestelde waarde overneemt.",
      "Voor een BPM-aangifte moet de fysieke opname door de taxateur plaatsvinden binnen één maand voordat de RDW het voertuig keurt.",
    ],
  },
  {
    kop: "Artikel 5. BPM-aangifte",
    alineas: [
      "Wanneer de opdracht een BPM-aangifte betreft, bereidt de taxateur het aangifteformulier voor en stuurt dit naar de opdrachtgever toe. De opdrachtgever ondertekent het formulier zelf en verstuurt het zelf naar de Belastingdienst. De taxateur doet de aangifte dus niet namens de opdrachtgever en is niet verantwoordelijk voor de tijdigheid of de afhandeling daarvan.",
      "De taxateur bepaalt op basis van de beschikbare gegevens welke aangiftemethode voor het voertuig het voordeligst is. Dat de Belastingdienst een aangifte volgt of corrigeert, valt buiten de invloed van de taxateur.",
    ],
  },
  {
    kop: "Artikel 6. Prijzen en betaling",
    alineas: [
      "De tarieven worden voorafgaand aan de opdracht kenbaar gemaakt. Tegenover consumenten worden prijzen inclusief btw vermeld, tegenover ondernemers exclusief btw.",
      "Betaling vindt vooraf plaats, via de betaallink die de taxateur na de opdrachtbevestiging verstuurt. De werkzaamheden starten zodra de betaling is ontvangen. Met vaste zakelijke opdrachtgevers, zoals dealers, importeurs en handelaren, kan de taxateur schriftelijk overeenkomen dat achteraf op factuur wordt gewerkt. In dat geval geldt een betaaltermijn van veertien dagen na factuurdatum op rekeningnummer NL80 RABO 0387915680. Bij niet-tijdige betaling is de opdrachtgever de wettelijke rente verschuldigd, en bij een zakelijke opdrachtgever daarnaast de buitengerechtelijke incassokosten.",
      "Kosten die ontstaan doordat het voertuig op het afgesproken moment niet beschikbaar is, of doordat aangeleverde gegevens onjuist blijken, komen voor rekening van de opdrachtgever.",
    ],
  },
  {
    kop: "Artikel 7. Herroepingsrecht bij overeenkomsten op afstand",
    alineas: [
      "Een consument die de opdracht via de website of anderszins op afstand verstrekt, heeft in beginsel veertien dagen bedenktijd waarin hij de overeenkomst zonder opgaaf van reden kan ontbinden.",
      "Omdat de taxateur doorgaans direct met de werkzaamheden begint, wordt de consument bij het plaatsen van de opdracht gevraagd uitdrukkelijk in te stemmen met aanvang van de uitvoering binnen de bedenktijd, en te verklaren dat hij zijn herroepingsrecht verliest zodra de opdracht volledig is uitgevoerd. Ontbindt de consument binnen de bedenktijd terwijl de uitvoering al is begonnen, dan is hij een bedrag verschuldigd dat evenredig is aan het reeds uitgevoerde deel van de opdracht.",
    ],
  },
  {
    kop: "Artikel 8. Annulering en verplaatsing",
    alineas: [
      "Bij een koerslijstaangifte of een tabelaangifte komt de taxateur niet ter plaatse. De opdrachtgever kan zo een opdracht kosteloos annuleren zolang de taxateur nog niet met de berekening is begonnen. Is de berekening eenmaal gemaakt, dan is het werk verricht en vindt geen restitutie plaats.",
      "Bij een taxatie waarvoor de taxateur naar het voertuig toe komt, kan de afspraak tot vierentwintig uur van tevoren kosteloos worden geannuleerd of verplaatst. Annuleert de opdrachtgever daarna, of blijkt het voertuig bij aankomst niet beschikbaar of niet toegankelijk, dan brengt de taxateur vijftig procent van het overeengekomen bedrag in rekening.",
    ],
  },
  {
    kop: "Artikel 9. Aansprakelijkheid",
    alineas: [
      "Voor zover een beroepsaansprakelijkheidsverzekering van toepassing is en in het betreffende geval uitkeert, is de aansprakelijkheid van de taxateur beperkt tot het uitgekeerde bedrag, vermeerderd met het eigen risico. Wordt om welke reden dan ook niet uitgekeerd, dan is de aansprakelijkheid beperkt tot het voor de opdracht in rekening gebrachte bedrag.",
      "De taxateur is niet aansprakelijk voor gevolgschade, waaronder gemiste besparingen, boetes, naheffingen of rente die door de Belastingdienst worden opgelegd, tenzij sprake is van opzet of bewuste roekeloosheid.",
      "Iedere aanspraak vervalt wanneer deze niet binnen één jaar na ontdekking schriftelijk bij de taxateur is gemeld.",
    ],
  },
  {
    kop: "Artikel 10. Klachten",
    alineas: [
      "Klachten over het rapport of de uitvoering meldt de opdrachtgever binnen veertien dagen na ontvangst van het rapport, schriftelijk en met een omschrijving van het bezwaar. De taxateur reageert binnen veertien dagen inhoudelijk. Een klacht schort de betalingsverplichting niet op.",
    ],
  },
  {
    kop: "Artikel 11. Overmacht",
    alineas: [
      "Kan de taxateur de opdracht door overmacht niet of niet tijdig uitvoeren, dan wordt de uitvoering opgeschort zolang die situatie voortduurt, zonder dat de opdrachtgever recht heeft op schadevergoeding. Duurt de overmacht langer dan dertig dagen, dan kan elk van beide partijen de overeenkomst ontbinden.",
    ],
  },
  {
    kop: "Artikel 12. Intellectueel eigendom en persoonsgegevens",
    alineas: [
      "Het auteursrecht op rapporten, berekeningen en andere stukken van de taxateur blijft bij de taxateur. De opdrachtgever mag het rapport gebruiken voor het doel waarvoor het is opgesteld, en niet zonder toestemming openbaar maken.",
      "De taxateur verwerkt persoonsgegevens zoals beschreven in de privacyverklaring, die te vinden is op de website.",
    ],
  },
  {
    kop: "Artikel 13. Toepasselijk recht en geschillen",
    alineas: [
      "Op alle overeenkomsten is Nederlands recht van toepassing. Geschillen worden voorgelegd aan de bevoegde rechter van de rechtbank Gelderland, met dien verstande dat een consument het geschil binnen een maand nadat de taxateur zich op dit beding beroept, kan laten beslechten door de volgens de wet bevoegde rechter.",
    ],
  },
  {
    kop: "Artikel 14. Versie",
    alineas: [
      "Deze voorwaarden gelden vanaf de datum van publicatie op de websites van de taxateur en zijn daar altijd te raadplegen en te downloaden. De taxateur kan de voorwaarden wijzigen. Op een lopende opdracht blijft de versie van toepassing die gold op het moment van de opdrachtbevestiging.",
    ],
  },
];

const AlgemeneVoorwaarden = () => (
  <>
    <PageMeta
      title="Algemene voorwaarden | Automobiel Taxaties"
      description="De algemene voorwaarden van Automobiel Taxaties voor taxaties en BPM-aangiftes: opdracht, uitvoering, tarieven, betaling, herroeping, aansprakelijkheid en klachten."
    />
    <TekstPagina
      breadcrumbs={[{ label: "Algemene voorwaarden" }]}
      titel="Algemene voorwaarden"
      onderTitel="Automobiel Taxaties · versie 1.3 · 1 januari 2027"
      blokken={blokken}
    />
  </>
);

export default AlgemeneVoorwaarden;
