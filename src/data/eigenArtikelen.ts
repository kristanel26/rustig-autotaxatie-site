export interface EigenArtikelBlok {
  kop?: string;
  alineas: string[];
  opsomming?: string[];
  naOpsomming?: string[];
  links?: { tekst: string; pad: string }[];
}

export interface EigenArtikel {
  slug: string;
  title: string;
  date: string; // ISO-datum voor sortering
  dateDisplay: string;
  category: string;
  excerpt: string;
  notitie?: string;
  blokken: EigenArtikelBlok[];
}

const contactZin = "Bel of WhatsApp 06 50694978 of mail naar algemeen@automobieltaxaties.nl.";

const eigenArtikelen: EigenArtikel[] = [
  {
    slug: "essentiele-gebreken-geen-taxatiemethode-bpm",
    title: "Essentiële gebreken: rechtbank sluit taxatiemethode uit voor Mercedes",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Rechtbank Zeeland-West-Brabant oordeelt dat een Mercedes met essentiële gebreken niet met de taxatiemethode mocht worden aangegeven. Ook een goedkeuring door de RDW veranderde daar niets aan.",
    blokken: [
      {
        alineas: [
          "Heeft je importauto schade waardoor hij eigenlijk niet de weg op mag, dan kun je de BPM niet met een taxatierapport verlagen. Dat bevestigt Rechtbank Zeeland-West-Brabant in een uitspraak van 10 december 2026 over een Mercedes. Opvallend is dat de RDW de auto wel had goedgekeurd.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "De eigenaar deed BPM-aangifte met een taxatierapport en betaalde € 5.259. Na een hertaxatie door Domeinen Roerende Zaken, de dienst die namens de Belastingdienst voertuigen controleert, volgde een naheffingsaanslag van € 10.935. Een naheffingsaanslag is extra belasting die de Belastingdienst achteraf oplegt.",
        ],
      },
      {
        kop: "Wat zijn essentiële gebreken?",
        alineas: [
          "Essentiële gebreken zijn gebreken waardoor een auto niet aan het verkeer mag deelnemen, bijvoorbeeld scherpe of uitstekende delen na schade. Bij zo'n auto mag de waardevermindering pas worden vastgesteld als die gebreken zijn hersteld. De rechtbank oordeelde dat de Mercedes zulke gebreken had en dat de goedkeuring door de RDW daar niet aan afdeed.",
          "Ook een beroep op de herleidingsmethode, waarbij de BPM wordt afgeleid van eerder ingevoerde vergelijkbare auto's, slaagde niet. De rechtbank verwees daarvoor naar een arrest van de Hoge Raad van 11 juli 2025. Partijen waren het er wel over eens dat de naheffing omlaag moest naar € 5.390.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Laat schade die de verkeersveiligheid raakt eerst herstellen voordat je de auto laat taxeren en aangifte doet. Een goedkeuring door de RDW is geen garantie dat de Belastingdienst je taxatierapport accepteert. Dit is een uitspraak van een rechtbank, hoger beroep is nog mogelijk.",
          "Twijfel je of jouw auto in aanmerking komt voor de taxatiemethode? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Rechtbank Zeeland-West-Brabant, 10 december 2026, ECLI:NL:RBZWB:2026:12160.",
        ],
      },
    ],
  },
  {
    slug: "taxatierapport-te-vroeg-koerslijst-toch-toepasbaar",
    title: "Taxatierapport te vroeg opgemaakt, koerslijst redt de BPM-aangifte",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Een taxatierapport dat meer dan een maand voor het afschrijvingsmoment is opgesteld, telt niet. Rechtbank Zeeland-West-Brabant stond wel de koerslijstmethode toe, ook zonder inkoopfactuur.",
    blokken: [
      {
        alineas: [
          "Bij een BPM-taxatie luistert de timing nauw. Rechtbank Zeeland-West-Brabant oordeelde op 15 december 2026 dat een taxatierapport niet bruikbaar was, omdat de auto meer dan een maand voor het afschrijvingsmoment was opgenomen. Toch kreeg de importeur deels gelijk, dankzij de koerslijst.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "Een bedrijf deed BPM-aangifte voor een Mercedes en voegde een taxatierapport bij. De inspecteur legde een naheffingsaanslag op, omdat de taxateur de auto niet binnen een maand voor het afschrijvingsmoment fysiek had opgenomen. Het afschrijvingsmoment is meestal het moment waarop het RDW-onderzoek voor de inschrijving is afgerond.",
        ],
      },
      {
        kop: "Wat oordeelde de rechtbank?",
        alineas: [
          "De rechtbank gaf de inspecteur gelijk over het taxatierapport. Maar het bedrijf legde op de zitting een koerslijst over, met de VIN-gegevens van de auto en de juiste calculatiedatum. Een koerslijst is een erkende handelswaardelijst, zoals Autotelex, EurotaxGlass's of Xray.",
          "Volgens de rechtbank was de koerslijstmethode daarom toepasbaar. Dat de inkoopfactuur ontbrak, maakte voor die methode niet uit. De naheffingsaanslag werd verminderd.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Plan de fysieke opname door de taxateur dicht op het afschrijvingsmoment, zodat het rapport binnen de termijn valt. Bewaar daarnaast een koerslijstuitdraai met de juiste VIN-gegevens en datum als terugvaloptie. Dit is een uitspraak van een rechtbank, hoger beroep is nog mogelijk.",
          "Wil je weten welke methode voor jouw auto het beste werkt? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Rechtbank Zeeland-West-Brabant, 15 december 2026, ECLI:NL:RBZWB:2026:12475.",
        ],
      },
    ],
  },
  {
    slug: "hof-taxatierapport-geen-bewijs-hogere-schade-range-rover",
    title: "Hof: taxatierapport met tegenstrijdige data geen bewijs voor schade",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Hof 's-Hertogenbosch wijst een taxatierapport voor een Range Rover Evoque af, omdat het tegenstrijdige data bevat en niet duidelijk maakt welke schade al was hersteld.",
    blokken: [
      {
        alineas: [
          "Een taxatierapport is zo sterk als de onderbouwing. Hof 's-Hertogenbosch oordeelde op 2 december 2026 dat een rapport voor een geïmporteerde Range Rover Evoque de opgegeven schade niet kon onderbouwen. De naheffing bleef grotendeels staan.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "Het ging om een gebruikte Range Rover Evoque met schade, gebouwd voor de Amerikaanse markt. Volgens het taxatierapport was € 4.063 BPM verschuldigd. Na controle door Domeinen Roerende Zaken vond de inspecteur de schade veel lager en legde hij op basis van de forfaitaire tabel, de standaard afschrijvingstabel van de Belastingdienst, een naheffingsaanslag van € 9.644 op.",
        ],
      },
      {
        kop: "Wat oordeelde het hof?",
        alineas: [
          "Het hof vond het rapport niet overtuigend. Het bevatte tegenstrijdige data en maakte onvoldoende duidelijk welk deel van de schade al was hersteld. Een beroep op de koerslijstmethode, pas op de zitting gedaan, liet het hof buiten behandeling omdat het te laat kwam.",
          "Wel stelde het hof een hogere historische nieuwprijs vast, van € 112.662. De historische nieuwprijs is de prijs die de auto nieuw in Nederland zou hebben gekost. Daardoor werd de naheffing verlaagd tot € 8.870.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Een rapport moet tot in de details kloppen, van data en foto's tot een herleidbare schadecalculatie. Leg ook vast welke schade al is hersteld en welke niet. Wil je een terugvaloptie zoals de koerslijst gebruiken, breng die dan op tijd in en niet pas op de zitting.",
          "Dit is een uitspraak van een hof. Als er cassatie is ingesteld, heeft de Hoge Raad het laatste woord.",
          "Wil je zeker weten dat jouw rapport standhoudt? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Hof 's-Hertogenbosch, 2 december 2026, ECLI:NL:GHSHE:2026:3443.",
        ],
      },
    ],
  },
  {
    slug: "taxatierapport-enkele-dagen-te-laat-niet-zomaar-afgewezen",
    title: "Taxatierapport enkele dagen te laat mag niet zomaar worden afgewezen",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Hof Den Haag oordeelt dat de Belastingdienst een taxatierapport niet alleen mag afwijzen omdat het enkele dagen na de inschrijving is opgemaakt. De importeur moest de schade nog wel aannemelijk maken.",
    blokken: [
      {
        alineas: [
          "Mag de Belastingdienst een taxatierapport weigeren omdat het een paar dagen te laat is opgemaakt? Volgens Hof Den Haag gaat dat te ver. In een uitspraak van 14 oktober 2026 oordeelde het hof dat dit, gelet op de waarborgen van het EU-recht, geen reden is om een rapport zonder meer opzij te schuiven.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "Een importeur deed begin 2022 BPM-aangifte voor een Audi A6 Avant RS 6 en een Mini Clubman JCW, beide met schade. De taxatierapporten waren 3 en 5 dagen na de inschrijving in het kentekenregister opgemaakt. De inspecteur vond daarom dat ze niet aan de wettelijke eisen voldeden.",
        ],
      },
      {
        kop: "Wat oordeelde het hof?",
        alineas: [
          "Het hof vond die afwijzing te streng. Toch kreeg de importeur maar deels gelijk, omdat hij niet aannemelijk maakte dat de schade tot een hogere waardevermindering leidde.",
          "Voor de Audi was de koerslijst wel bruikbaar, waardoor de naheffing daalde. Voor de Mini niet, omdat de referentieauto in de koerslijst een andere CO2-uitstoot had. Per saldo werd de naheffing verlaagd tot € 9.097.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Deze uitspraak biedt ruimte als een rapport net te laat is opgemaakt, maar reken er niet op. In het nieuwe Beleidsbesluit Wet BPM 1992 gaat de Belastingdienst er juist van uit dat een rapport dat pas na het belastbare feit is opgesteld niet volstaat.",
          "Dit is een uitspraak van een hof. Als er cassatie is ingesteld, heeft de Hoge Raad het laatste woord. Zorg dus dat je taxatierapport op tijd klaar is en vraag bij twijfel advies aan via onze contactpagina.",
        ],
        links: [
          { tekst: "Beleidsbesluit Wet BPM 1992", pad: "/nieuws/beleidsbesluit-bpm-2027-taxatierapport-bij-aangifte" },
          { tekst: "contactpagina", pad: "/contact" },
        ],
      },
      {
        alineas: [
          "Bron: Hof Den Haag, 14 oktober 2026, ECLI:NL:GHDHA:2026:3071.",
        ],
      },
    ],
  },
  {
    slug: "hoge-raad-72-procent-schade-niet-in-strijd-met-unierecht",
    title: "Hoge Raad: forfait van 72% bij schadeauto's niet in strijd met EU-recht",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "De Hoge Raad oordeelt dat de regeling waarbij 72% van de herstelkosten als waardevermindering telt, niet in strijd is met het Unierecht. Wie meer wil, moet dat zelf aantonen.",
    blokken: [
      {
        alineas: [
          "Voor geïmporteerde schadeauto's gold eerder een vast percentage: 72% van de berekende herstelkosten telde mee als waardevermindering voor de BPM. De Hoge Raad, de hoogste rechter in Nederland, oordeelde in november 2026 dat die regeling niet in strijd is met het Unierecht. Tegenwoordig rekent de Belastingdienst met 31%.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "Een importeur betaalde BPM voor een gebruikte BMW met meer dan normale gebruiksschade. Domeinen Roerende Zaken schatte de herstelkosten op € 4.953, waarvan 72% (€ 3.566) als waardevermindering werd meegenomen. De importeur vond dat de volledige herstelkosten moesten meetellen.",
        ],
      },
      {
        kop: "Wat oordeelde de Hoge Raad?",
        alineas: [
          "Volgens de Hoge Raad is de regeling een praktische regel die de werkelijke waarde zoveel mogelijk benadert en kostbaar onderzoek voorkomt. Je mag het percentage zonder verder bewijs toepassen. Wil je een hoger percentage, dan moet je dat aantonen met een deugdelijke schadecalculatie en beeldmateriaal.",
          "Het Unierecht laat de bewijsregels aan de lidstaten over, zolang het Unierecht zelf niet wordt ondergraven. Omdat tegenbewijs mogelijk blijft, zij het op eigen kosten, is daar volgens de Hoge Raad aan voldaan. Vragen aan het Europese Hof van Justitie waren niet nodig.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Het vaste percentage blijft staan, maar tegenbewijs blijft altijd mogelijk. Dat geldt ook voor het huidige percentage van 31%, waarover Rechtbank Noord-Nederland onlangs oordeelde dat de beperkingen op het tegenbewijs onverbindend zijn.",
          "Met een goed onderbouwd taxatierapport, met foto's, metingen en een herleidbare schadecalculatie, maak je de werkelijke waardevermindering aannemelijk. Wil je weten wat dat voor jouw auto betekent? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [
          { tekst: "Rechtbank Noord-Nederland", pad: "/nieuws/rechtbank-50-procent-schade-bpm" },
          { tekst: "contactpagina", pad: "/contact" },
        ],
      },
      {
        alineas: [
          "Bron: Hoge Raad, november 2026, ECLI:NL:HR:2026:1761.",
        ],
      },
    ],
  },
  {
    slug: "hoge-raad-auto-nieuw-ondanks-registratie-andere-lidstaat",
    title: "Hoge Raad: auto kan nieuw zijn ondanks registratie in ander EU-land",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Een auto die al in een ander EU-land op kenteken stond, is voor de BPM niet automatisch gebruikt. De Hoge Raad bevestigt dat een vrijwel ongebruikte auto als nieuw mag worden behandeld.",
    blokken: [
      {
        alineas: [
          "Een buitenlands kenteken maakt een auto voor de BPM niet vanzelf tweedehands. Dat bevestigde de Hoge Raad in oktober 2026. Voor wie een bijna nieuwe auto importeert is dat belangrijk, want voor een nieuwe auto geldt geen afschrijving op de BPM.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "Een bedrijf deed BPM-aangifte voor een auto die eerder in een andere EU-lidstaat op kenteken was gezet, en rekende met de vermindering voor een gebruikte auto. De inspecteur legde een naheffingsaanslag op. Hof 's-Hertogenbosch gaf de inspecteur gelijk.",
        ],
      },
      {
        kop: "Wat oordeelde de Hoge Raad?",
        alineas: [
          "De Hoge Raad verklaarde het cassatieberoep ongegrond. Cassatie is beroep bij de Hoge Raad tegen een eerdere uitspraak. Volgens de Hoge Raad maakt een eerste registratie in een andere lidstaat een auto niet per definitie tot gebruikte auto, en was een vraag aan het Europese Hof van Justitie daarover niet nodig.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Importeer je een auto met weinig kilometers die kort in het buitenland op kenteken stond, reken dan niet zonder meer op een lagere BPM. De Belastingdienst kijkt of de auto daadwerkelijk als gebruikte auto in gebruik is geweest.",
          "Wil je vooraf weten welk tarief voor jouw auto geldt? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Hoge Raad, oktober 2026, ECLI:NL:HR:2026:1728.",
        ],
      },
    ],
  },
  {
    slug: "datum-rdw-onderzoek-bepalend-bpm-afschrijving",
    title: "Datum van RDW-onderzoek bepaalt BPM-afschrijving, ook bij herkeuring",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Hof 's-Hertogenbosch oordeelt dat voor de afschrijving op de BPM het moment telt waarop het RDW-onderzoek is afgerond. Een latere herkeuring schuift dat moment niet op.",
    blokken: [
      {
        alineas: [
          "Hoe ouder een auto, hoe meer afschrijving op de BPM. Maar welke datum telt als de auto later opnieuw wordt gekeurd? Hof 's-Hertogenbosch oordeelde op 22 juli 2026 dat het moment van het RDW-onderzoek bepalend is en niet een latere herkeuring.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "Het ging om een Dodge Challenger uit 2017. De RDW nam de auto op 19 januari 2022 fysiek op en gaf hem een WOK-status. WOK staat voor Wacht Op Keuring, een aanduiding voor voertuigen met ernstige schade.",
          "De importeur deed op 1 februari 2022 aangifte. Op 7 oktober 2022 volgde een herkeuring. De importeur wilde de afschrijving laten doorlopen tot die latere datum.",
        ],
      },
      {
        kop: "Wat oordeelde het hof?",
        alineas: [
          "Het hof hield vast aan het tijdstip waarop het RDW-onderzoek dat tot de inschrijving leidt is afgerond. Volgens het hof lag dat bij de opname op 19 januari 2022, omdat de auto toen al was geïdentificeerd. Een latere herkeuring verandert de identiteit van de auto niet en schuift het moment dus niet op.",
          "Het hof bevestigde daarmee de uitspraak van de rechtbank. De naheffingsaanslag op basis van de forfaitaire tabel bleef staan.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Wachten met herstel of herkeuring levert geen extra afschrijving op, want voor de BPM telt het moment van het RDW-onderzoek. Dit is een uitspraak van een hof. Als er cassatie is ingesteld, heeft de Hoge Raad het laatste woord.",
          "Wil je weten hoe dit uitpakt voor jouw auto? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Hof 's-Hertogenbosch, 22 juli 2026, ECLI:NL:GHSHE:2026:1938.",
        ],
      },
    ],
  },
  {
    slug: "bpm-aangifte-voor-afronding-rdw-onderzoek",
    title: "Kennisgroep: BPM-aangifte al mogelijk voor afronding RDW-onderzoek",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "BPM nieuws",
    excerpt: "Je mag BPM-aangifte doen voordat de RDW het onderzoek voor inschrijving heeft afgerond. De Belastingdienst handelt de aangifte pas af als dat onderzoek klaar is.",
    blokken: [
      {
        alineas: [
          "Moet je met je BPM-aangifte wachten tot de RDW klaar is met het onderzoek van je importauto? Nee, zegt de Kennisgroep Auto van de Belastingdienst in een geactualiseerd standpunt van 13 november 2026. De Kennisgroep publiceert standpunten over lastige vragen rond autobelastingen.",
        ],
      },
      {
        kop: "Wat zegt de Kennisgroep?",
        alineas: [
          "Je mag de aangifte indienen voordat het RDW-onderzoek tot inschrijving is afgerond. Of dat onderzoek al klaar is, bepaalt niet of je aangifte kunt doen. De Belastingdienst handelt de aangifte wel pas af en stuurt pas een betaalbericht als de RDW het onderzoek heeft afgerond.",
          "Voor de vermindering voor een gebruikte auto moet het RDW-onderzoek wel zijn afgerond, want pas dan is het afschrijvingsmoment gepasseerd. Het nieuwe standpunt vervangt een eerder standpunt uit 2018.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Je kunt je aangifte dus eerder klaarzetten, maar de afhandeling volgt het tempo van de RDW. Zorg dat je taxatierapport aansluit op het afschrijvingsmoment, want een rapport dat te vroeg of te laat is opgemaakt kan problemen geven.",
          "Een standpunt van de Kennisgroep is een uitleg van de Belastingdienst en geen uitspraak van een rechter. Twijfel je over de juiste volgorde? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
    ],
  },
  {
    slug: "naheffing-bpm-jaren-na-controle-mercedes-gle",
    title: "Hof: Belastingdienst mag bijna tweeënhalf jaar na controle naheffen",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Een naheffingsaanslag BPM die bijna tweeënhalf jaar na een controle door Domeinen komt, is volgens Hof 's-Hertogenbosch geen schending van het vertrouwensbeginsel.",
    blokken: [
      {
        alineas: [
          "Na een controle van je importauto hoor je niets meer van de Belastingdienst. Betekent dat dat alles in orde is? Niet per se, blijkt uit een uitspraak van Hof 's-Hertogenbosch van 18 november 2026 over een Mercedes-Benz GLE.",
        ],
      },
      {
        kop: "Wat speelde er?",
        alineas: [
          "De eigenaar deed op 25 november 2019 aangifte en betaalde € 13.799 BPM. Domeinen Roerende Zaken controleerde de auto op 29 november 2019. Pas op 29 juli 2022 volgde een naheffingsaanslag van € 4.734, inclusief € 33 belastingrente.",
          "De rechtbank vernietigde die aanslag eerst. Volgens de rechtbank mocht de eigenaar erop vertrouwen dat er na zo lange tijd geen aanslag meer zou komen.",
        ],
      },
      {
        kop: "Wat oordeelde het hof?",
        alineas: [
          "Het hof dacht daar anders over, want alleen het verstrijken van tijd wekt geen gerechtvaardigd vertrouwen. De Belastingdienst mag naheffen tot vijf jaar na het einde van het kalenderjaar waarin de belastingschuld is ontstaan. Er is geen beleid dat een kortere termijn na een controle voorschrijft.",
          "Dat de eigenaar de BPM door het late moment niet meer volledig kon terugvragen, veranderde daar niets aan. Ook een beroep op de herleidingsmethode slaagde niet. De naheffing van € 4.734 bleef staan.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Een controle zonder directe reactie is geen vrijbrief. Bewaar je taxatierapport, foto's en aangifte daarom tot minstens vijf jaar na het einde van het jaar van registratie. Dit is een uitspraak van een hof, als er cassatie is ingesteld heeft de Hoge Raad het laatste woord.",
          "Heb je een naheffing ontvangen en wil je weten of die klopt? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Hof 's-Hertogenbosch, 18 november 2026, ECLI:NL:GHSHE:2026:3288.",
        ],
      },
    ],
  },
  {
    slug: "vijf-uitspraken-bpm-naheffing-nieuwprijs-koerslijst",
    title: "Vijf uitspraken over BPM-naheffingen: nieuwprijs, koerslijst en rente",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "Jurisprudentie",
    excerpt: "Een overzicht van vijf recente uitspraken over BPM-naheffingen. Ze gaan over de historische nieuwprijs, de markt- en dealercorrectie in de koerslijst, waardebepaling door de rechter en belastingrente.",
    blokken: [
      {
        alineas: [
          "Veel BPM-zaken draaien om twee getallen: de historische nieuwprijs en de handelsinkoopwaarde. De historische nieuwprijs is wat de auto nieuw in Nederland zou hebben gekost, de handelsinkoopwaarde is de prijs die een handelaar nu voor de auto zou betalen. Hieronder vind je vijf recente uitspraken waarin die getallen, en de rente bij een naheffing, het verschil maakten.",
        ],
      },
      {
        kop: "Hof Amsterdam: markt- en dealercorrectie moet worden toegepast",
        alineas: [
          "In een zaak over een Mercedes-Benz GLA 250 had Domeinen Roerende Zaken de markt- en dealerbijstellingen uit de EurotaxGlass's-koerslijst op nul gezet. Hof Amsterdam oordeelde op 9 juli 2026 dat die bijstellingen, samen 15%, wel moeten worden toegepast. De naheffing daalde van € 3.110 naar € 2.651 (ECLI:NL:GHAMS:2026:2589).",
          "Op dezelfde dag deed het hof een vergelijkbare uitspraak over een VW Tiguan. Ook daar gold de koerslijstwaarde met 15% correctie voor markt en dealer. De naheffing werd verlaagd van € 2.765 naar € 2.290 (ECLI:NL:GHAMS:2026:2521).",
        ],
      },
      {
        kop: "Rechtbank Gelderland: rechter stelt zelf de waarde vast",
        alineas: [
          "Bij een BMW X5 en X7 lagen de taxatierapporten van de importeur en die van de inspecteur ver uit elkaar. Rechtbank Gelderland vond de rapporten van de importeur niet zo onbetrouwbaar dat ze helemaal buiten beschouwing moesten blijven. Op 4 september 2026 stelde de rechtbank de handelsinkoopwaarden zelf vast in goede justitie, wat betekent dat de rechter zelf een redelijke waarde bepaalt.",
          "De naheffing daalde van € 13.743 naar € 10.742. De taxatiemethode bleef bruikbaar, omdat de BMW's niet in een koerslijst voorkwamen (ECLI:NL:RBGEL:2026:6900).",
        ],
      },
      {
        kop: "Porsche uit de Emiraten: nieuwprijs van de auto zelf telt",
        alineas: [
          "Bij een Porsche met schade uit de Verenigde Arabische Emiraten wilde de importeur de CO2-uitstoot verlagen op basis van 27 vergelijkbare auto's. Hof Amsterdam oordeelde dat de historische nieuwprijs moet worden bepaald op basis van de bruto BPM van de auto zelf en niet van vergelijkbare auto's. De naheffing daalde van € 5.486 naar € 4.774, en de Hoge Raad liet dat op 6 november 2026 in stand (ECLI:NL:HR:2026:1817).",
        ],
      },
      {
        kop: "Hoge Raad: belastingrente bij naheffing mag",
        alineas: [
          "Een importeur vond het in strijd met het EU-recht dat bij een naheffing op een geïmporteerde auto belastingrente wordt berekend, terwijl de koper van een al in Nederland geregistreerde auto die rente niet betaalt. De Hoge Raad oordeelde op 18 september 2026 dat de rente wel mag. De rente komt voort uit een naheffing die door toedoen van de belastingplichtige te lang is uitgebleven (ECLI:NL:HR:2026:1491).",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Een naheffing is niet altijd het eindpunt. In meerdere zaken bleek de berekening van de Belastingdienst te hoog, vaak door een verkeerde nieuwprijs of een gemiste correctie in de koerslijst.",
          "Uitspraken van rechtbanken en hoven kunnen nog worden aangevochten. Wil je dat wij jouw naheffing of aangifte bekijken? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
    ],
  },
  {
    slug: "bestelauto-pick-up-camper-inrichtingseisen-2027",
    title: "Pick-up, bestelauto en camper: wat verandert er in 2027?",
    date: "2027-01-02",
    dateDisplay: "2 januari 2027",
    category: "BPM nieuws",
    excerpt: "Per 1 januari 2027 vervallen de fiscale inrichtingseisen voor bestelauto's en de onderdelen over kampeerauto's. Intussen laten drie uitspraken zien hoe streng de eisen tot nu toe werden toegepast.",
    blokken: [
      {
        alineas: [
          "Voor bestelauto's en campers gelden aparte tarieven in de BPM en de motorrijtuigenbelasting (MRB, de wegenbelasting). Om daarvoor in aanmerking te komen, moest een voertuig tot nu toe aan fiscale inrichtingseisen voldoen. Per 1 januari 2027 verandert dat.",
        ],
      },
      {
        kop: "Nieuw besluit inrichtingseisen per 2027",
        alineas: [
          "De staatssecretaris van Financiën heeft het besluit inrichtingseisen voor de BPM en MRB geactualiseerd. Het nieuwe besluit gaat in op 1 januari 2027. De fiscale definities sluiten dan vrijwel geheel aan bij de Europese voertuigclassificatie uit Verordening (EU) 2018/858.",
          "Daardoor vervallen de inrichtingseisen voor de bestelauto, het herstelbeleid voor die eisen en de onderdelen over kampeerauto's. De Kennisgroep Auto van de Belastingdienst trekt per dezelfde datum drie standpunten over inrichtingseisen van bestelauto's in. Ook is aangekondigd dat een goedkeuring voor multifunctioneel ingerichte motorrijtuigen per 1 januari 2028 vervalt.",
        ],
      },
      {
        kop: "Twee pick-ups voldeden niet aan de eisen",
        alineas: [
          "Hof Amsterdam oordeelde op 27 oktober 2026 dat een Ford Ranger met dubbele cabine niet aan de eisen voor een bestelauto voldeed. Het fiscale blok van 150 bij 20 bij 130 centimeter moet feitelijk in de laadbak passen, en aanpassingen na de controle tellen niet mee. De naheffing MRB en een boete bleven staan (ECLI:NL:GHAMS:2026:3270).",
          "Rechtbank Gelderland kwam op 25 november 2026 tot een vergelijkbaar oordeel voor een Ford F-150 met dubbele cabine. De pick-up voldeed niet aan de zogenoemde 40%-eis voor de ligging van de laadruimte ten opzichte van de achteras, en een uitstekend klepscharnier mocht niet worden weggedacht (ECLI:NL:RBGEL:2026:9146).",
        ],
      },
      {
        kop: "Camper: kampeerautotarief niet met terugwerkende kracht",
        alineas: [
          "Voor een camper kun je in de MRB een lager kampeerautotarief krijgen, maar alleen op verzoek. Rechtbank Gelderland oordeelde op 28 oktober 2026 dat het tarief pas ingaat aan het begin van het tijdvak waarin het verzoek binnenkomt. Een camperhouder die het tarief ruim drie jaar na registratie aanvroeg, kreeg het niet met terugwerkende kracht (ECLI:NL:RBGEL:2026:8312).",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Heb je een camper, vraag het kampeerautotarief dan direct na registratie aan. Heb je een pick-up of bestelauto, controleer dan hoe het voertuig vanaf 2027 volgens de Europese classificatie wordt ingedeeld, want dat kan gevolgen hebben voor het tarief of de vrijstelling.",
          "Uitspraken van rechtbanken en hoven kunnen nog worden aangevochten. Twijfel je wat dit voor jouw voertuig betekent? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
    ],
  },
  {
    slug: "beleidsbesluit-bpm-2027-taxatierapport-bij-aangifte",
    title: "Beleidsbesluit BPM 2027: taxatierapport moet klaar zijn bij aangifte",
    date: "2026-12-28",
    dateDisplay: "28 december 2026",
    category: "BPM nieuws",
    excerpt: "Op 1 januari 2027 gaat een nieuw Beleidsbesluit Wet BPM 1992 in. Wil je de BPM baseren op een taxatierapport, dan moet je die keuze al bij de aangifte maken.",
    blokken: [
      {
        alineas: [
          "Het ministerie van Financiën heeft het Beleidsbesluit Wet BPM 1992 geactualiseerd. In dit besluit staat hoe de Belastingdienst de BPM-regels in de praktijk toepast. Het nieuwe besluit gaat in op 1 januari 2027 en vervangt het besluit van 5 december 2024.",
        ],
      },
      {
        kop: "Geen taxatierapport achteraf",
        alineas: [
          "Voor een gebruikte importauto mag je de BPM verlagen voor de waardevermindering. Dat kan met de forfaitaire tabel (de standaard afschrijvingstabel van de Belastingdienst), met een koerslijst of met een taxatierapport. Het nieuwe besluit sluit aan op een uitspraak van de Hoge Raad, de hoogste rechter in Nederland, van 3 oktober 2025.",
          "Kies je voor de taxatiemethode, dan moet je dat al bij de aangifte doen. Een taxatierapport dat pas wordt opgesteld na het belastbare feit, meestal de inschrijving in het kentekenregister, volstaat niet. Achteraf overstappen naar de taxatiemethode is dus niet mogelijk.",
          "Let op: Hof Den Haag oordeelde in oktober 2026 dat een taxatierapport dat enkele dagen na de inschrijving is opgemaakt niet zonder meer mag worden afgewezen. Het beleidsbesluit volgt die lijn niet, dus reken er niet op. Lees meer in ons artikel over het taxatierapport dat enkele dagen te laat was.",
        ],
        links: [{ tekst: "het taxatierapport dat enkele dagen te laat was", pad: "/nieuws/taxatierapport-enkele-dagen-te-laat-niet-zomaar-afgewezen" }],
      },
      {
        kop: "Zes standpunten van de Kennisgroep Auto ingetrokken",
        alineas: [
          "De Kennisgroep Auto van de Belastingdienst publiceert standpunten over lastige vragen rond autobelastingen. In december heeft zij zes standpunten ingetrokken. Drie daarvan staan nu in het nieuwe beleidsbesluit, waaronder de teruggaaf van BPM bij export van een bestelauto ouder dan vijf jaar en de afschrijving voor schadeverleden.",
          "Bij de andere drie bieden de wet of uitspraken van de Hoge Raad inmiddels genoeg duidelijkheid, bijvoorbeeld over het gebruik van de koerslijst EurotaxGlass's. Ook goed om te weten: vraag je bij export te laat om teruggaaf van BPM, dan kan dat onder voorwaarden toch nog.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Regel je taxatierapport voordat je de BPM-aangifte doet, niet erna. Een rapport dat je pas laat maken als er een naheffingsaanslag komt (extra belasting die de Belastingdienst achteraf oplegt), is geen basis meer om alsnog over te stappen naar de taxatiemethode. Twijfel je welke methode voor jouw auto de laagste BPM oplevert? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
    ],
  },
  {
    slug: "verhuisboedelvrijstelling-vervalt-bpm-berekening",
    title: "Verhuisboedelvrijstelling vervalt: zo wordt de BPM berekend",
    date: "2026-12-28",
    dateDisplay: "28 december 2026",
    category: "BPM nieuws",
    excerpt: "Verhuis je met je auto naar Nederland en verkoop je hem binnen twaalf maanden? Dan is alsnog BPM verschuldigd. De Kennisgroep Auto legt uit naar welke datum die BPM wordt berekend.",
    blokken: [
      {
        alineas: [
          "Verhuis je vanuit het buitenland naar Nederland, dan kun je je auto onder voorwaarden zonder BPM op Nederlands kenteken zetten. Dat heet de verhuisboedelvrijstelling. Op 21 december 2026 heeft de Kennisgroep Auto van de Belastingdienst een standpunt gepubliceerd over wat er gebeurt als je niet langer aan de voorwaarden voldoet.",
        ],
      },
      {
        kop: "Om welke situatie gaat het?",
        alineas: [
          "In de voorgelegde situatie is een auto na een verhuizing met de vrijstelling in Nederland ingeschreven. Binnen twaalf maanden wordt de auto overgedragen aan een ander. Door die overdracht wordt niet meer aan de voorwaarden voldaan en is alsnog BPM verschuldigd.",
        ],
      },
      {
        kop: "Welke datum telt?",
        alineas: [
          "Volgens de Kennisgroep Auto wordt de BPM berekend naar de datum waarop niet langer aan de voorwaarden wordt voldaan, in dit geval de datum van overdracht. De vermindering voor een gebruikte auto loopt vanaf de eerste ingebruikneming tot die overdracht. Daarbij gaat de Belastingdienst uit van de staat van de auto op het moment van overdracht.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Ben je van plan je auto kort na je verhuizing te verkopen, houd dan rekening met BPM. Omdat de staat van de auto op de overdrachtsdatum telt, kan een taxatierapport dat de werkelijke waarde op dat moment vastlegt het verschil maken.",
          "Een standpunt van de Kennisgroep is een uitleg van de Belastingdienst en geen uitspraak van een rechter. Wil je weten wat dit voor jouw auto betekent? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
    ],
  },
  {
    slug: "rechtbank-50-procent-schade-bpm",
    title: "Rechtbank houdt in drie BPM-zaken 50% van de schade aan in plaats van 31%",
    date: "2026-12-22",
    dateDisplay: "22 december 2026",
    category: "Jurisprudentie",
    excerpt: "Rechtbank Noord-Nederland houdt bij drie gebruikte auto's rekening met 50% van de schadebedragen in plaats van het vaste percentage van 31%. Wat betekent dat voor jouw BPM-aangifte?",
    blokken: [
      {
        alineas: [
          "Wie een gebruikte auto met schade importeert, mag die schade meenemen in de BPM. Sinds 2023 rekent de Belastingdienst daarbij met een vast percentage: 31% van de herstelkosten telt mee als waardevermindering. Rechtbank Noord-Nederland heeft in een nieuwe uitspraak voor drie auto's 50% aangehouden.",
        ],
      },
      {
        kop: "Wat oordeelde de rechtbank?",
        alineas: [
          "De inspecteur had naheffingsaanslagen opgelegd, omdat hij uitging van hogere handelsinkoopwaarden en lagere schadebedragen. De rechtbank volgde de schadebedragen die Domeinen Roerende Zaken had vastgesteld en stelde het waardeverlies door die schade in deze zaken in goede justitie vast op 50% in plaats van 31%. Daarbij verwees de rechtbank naar haar eerdere uitspraak van 29 oktober 2026 (ECLI:NL:RBNNE:2026:4639), waarin zij oordeelde dat de beperkingen van de tegenbewijsregeling bij het percentage van 31% onverbindend zijn.",
        ],
      },
      {
        kop: "Is 50% nu de norm?",
        alineas: [
          "Nee. Het forfaitaire percentage van 31% blijft gelden. De 50% is in deze specifieke zaken door de rechtbank vastgesteld en is geen algemene regel. Wie vindt dat de waardevermindering door schade hoger is, moet dat met goed tegenbewijs aannemelijk maken.",
        ],
      },
      {
        kop: "Wat betekent dit voor jou?",
        alineas: [
          "Een goed onderbouwd taxatierapport wordt belangrijker. Schade moet zichtbaar zijn vastgelegd, met foto's, metingen en een herleidbare schadecalculatie. Let wel: dit is een uitspraak van een rechtbank, de Belastingdienst kan nog in hoger beroep gaan. Twijfel je of een taxatierapport voor jouw auto loont? Vraag dan advies aan via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Rechtbank Noord-Nederland, 29 oktober 2026, ECLI:NL:RBNNE:2026:4639.",
        ],
      },
    ],
  },
  {
    slug: "belastingdienst-strenger-taxatierapporten-bpm",
    title: "Belastingdienst controleert BPM-aangiften met taxatierapport strenger",
    date: "2026-12-22",
    dateDisplay: "22 december 2026",
    category: "BPM nieuws",
    excerpt: "De Belastingdienst kijkt sinds juli 2026 extra kritisch naar BPM-aangiften met een taxatierapport. Zo zorg je dat jouw rapport overeind blijft.",
    blokken: [
      {
        alineas: [
          "Doe je BPM-aangifte voor een gebruikte auto op basis van een taxatierapport? Dan krijg je sinds juli 2026 vaker te maken met een extra controle. De Belastingdienst kan je verplichten om de auto te laten zien, zodat de opgegeven schade kan worden gecontroleerd. Ook in de autobranche is dit nu een veelbesproken onderwerp.",
        ],
      },
      {
        kop: "Waarom deze extra controles?",
        alineas: [
          "Taxatierapporten zijn de laatste jaren regelmatig misbruikt om de BPM kunstmatig te verlagen. De Belastingdienst wil daarom zekerheid dat de schade in het rapport echt aanwezig is en dat het rapport aan alle eisen voldoet. Een rapport dat niet aan de eisen voldoet, wordt niet in behandeling genomen. Dan krijg je ook geen kenteken.",
        ],
      },
      {
        kop: "Wat kan er misgaan?",
        alineas: [
          "Blijkt bij een controle dat de schade lager is dan opgegeven, of klopt het rapport op andere punten niet, dan volgt een naheffing. In ernstige gevallen komt daar een boete bij. Dat risico ligt bij jou als aangever, niet bij de taxateur.",
        ],
      },
      {
        kop: "Zo voorkom je problemen",
        alineas: [
          "Laat je auto taxeren door een onafhankelijke, erkende taxateur die het voertuig fysiek inspecteert. Zorg dat schades met foto's, metingen en een schadecalculatie zijn vastgelegd. Houd de auto tot zes werkdagen na de betaling van de BPM ongewijzigd beschikbaar, in de staat die bij de RDW-keuring is gemeld, zodat de Belastingdienst hem kan bekijken. Bij Automobiel Taxaties werken we volgens deze eisen en kijken we vooraf eerlijk of een taxatierapport voor jouw auto zinvol is.",
        ],
      },
    ],
  },
  {
    slug: "wat-is-bpm",
    title: "Wat is BPM en waar staat het voor?",
    date: "2026-12-20",
    dateDisplay: "20 december 2026",
    category: "Kennisbank",
    excerpt: "BPM staat voor Belasting van personenauto's en motorrijwielen. Lees wanneer je BPM betaalt, hoe het bedrag wordt berekend en hoe het werkt bij import.",
    blokken: [
      {
        alineas: ["BPM staat voor Belasting van personenauto's en motorrijwielen. Het is een eenmalige belasting die je betaalt als een auto, bestelauto of motor voor het eerst een Nederlands kenteken krijgt. Koop je een nieuwe auto bij een Nederlandse dealer, dan zit de BPM al in de prijs."],
      },
      {
        kop: "Waar hangt de hoogte van de BPM van af?",
        alineas: [
          "Voor personenauto's is de BPM vooral gebaseerd op de CO2-uitstoot in gram per kilometer. Hoe hoger de uitstoot, hoe hoger de belasting. Voor dieselauto's komt daar een dieseltoeslag bij, en sinds 2025 betalen ook elektrische auto's BPM.",
          "Het bedrag dat je voor een nieuwe auto zou betalen heet de bruto BPM. De tarieven veranderen elk jaar, dus reken altijd met de tabel van het jaar waarin de auto op kenteken komt.",
        ],
      },
      {
        kop: "BPM bij een gebruikte importauto",
        alineas: [
          "Importeer je een gebruikte auto uit het buitenland? Dan betaal je niet de volledige bruto BPM. De auto is al in waarde gedaald, en die waardedaling mag je aftrekken. Dit heet de afschrijving, en wat overblijft noemen we de rest-BPM.",
          "De afschrijving kun je op drie manieren bepalen:",
        ],
        opsomming: [
          "Forfaitaire tabel: een vast percentage op basis van de leeftijd van de auto. Eenvoudig, maar vaak niet het voordeligst.",
          "Koerslijst: de handelsinkoopwaarde uit een erkende koerslijst, zoals Autotelex of XRAY, afgezet tegen de nieuwprijs.",
          "Taxatierapport: een rapport van een erkend taxateur die de auto fysiek heeft geïnspecteerd. Bijvoorbeeld als de auto schade of afwijkingen heeft die een koerslijst niet meeneemt.",
        ],
        naOpsomming: ["Je mag kiezen welke methode het voordeligst is, maar je keuze is definitief. Sinds juli 2026 controleert de Belastingdienst aangiften met een taxatierapport strenger. Je kunt gevraagd worden de auto te laten zien, dus het rapport moet kloppen met de werkelijke staat."],
      },
      {
        kop: "Wat doet Automobiel Taxaties?",
        alineas: [
          "Wij rekenen voor jouw auto uit welke methode de laagste BPM oplevert. Is dat een koerslijst of een taxatierapport, dan regelen we dat en bereiden we je aangifte voor. Jij ondertekent de aangifte en dient hem zelf in bij de Belastingdienst.",
          "Bekijk wat dat in de praktijk scheelt op de pagina Praktijkvoorbeelden of lees meer over de BPM-taxatie.",
        ],
        links: [{ tekst: "Praktijkvoorbeelden", pad: "/praktijkvoorbeelden" }, { tekst: "BPM-taxatie", pad: "/bpm-taxatie" }],
      },
      {
        kop: "Wil je weten wat jouw auto aan BPM kost?",
        alineas: ["Vraag advies aan via de contactpagina of bel of app 06 50694978."],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
    ],
  },
  {
    slug: "erkend-taxateur-bpm-tegenbewijs",
    title: "Wat is een erkend taxateur voor BPM-tegenbewijs?",
    date: "2026-12-20",
    dateDisplay: "20 december 2026",
    category: "Kennisbank",
    excerpt: "Een taxatierapport voor de BPM moet komen van een onafhankelijke, erkende taxateur. Wat dat betekent en waar het rapport aan moet voldoen.",
    blokken: [
      {
        alineas: [
          "Wie een gebruikte auto importeert en de BPM wil baseren op een taxatierapport, moet dat rapport laten opmaken door een onafhankelijke, erkende taxateur. Dat klinkt vanzelfsprekend, maar in de praktijk is het een van de punten waarop de Belastingdienst een rapport afwijst. Sinds juli 2026 controleert de Belastingdienst aangiften met een taxatierapport extra streng. Het loont dus om vooraf te weten waar je taxateur aan moet voldoen.",
        ],
      },
      {
        kop: "Wat bedoelt de Belastingdienst met onafhankelijk?",
        alineas: [
          "De taxateur mag geen deel uitmaken van een bedrijf dat handelt in gebruikte auto's, en mag daar ook niet direct of indirect aan verbonden zijn. Zo blijft de waardebepaling los van het belang bij een zo laag mogelijke BPM.",
        ],
      },
      {
        kop: "Wat bedoelt de Belastingdienst met erkend?",
        alineas: [
          "In het taxatierapport moet staan bij welke taxatiebrancheorganisatie de taxateur is aangesloten. Een erkende taxateur staat dus ingeschreven bij een organisatie die eisen stelt aan vakkennis en werkwijze. Een serieus register toetst de kennis van een taxateur voordat hij wordt toegelaten, verplicht hem om zijn kennis bij te houden en houdt toezicht op de kwaliteit van zijn rapporten. Je kunt een inschrijving zelf controleren in het openbare register van die organisatie.",
        ],
      },
      {
        kop: "Wat moet er verder in het rapport staan?",
        alineas: [
          "De taxateur verklaart dat hij de waarde naar waarheid heeft vastgesteld na een grondige fysieke opname van de auto. Het rapport vermeldt de datum, de begintijd en de eindtijd van die opname, en de naam en het adres van de taxateur. De opname mag niet langer dan één maand vóór de goedkeuring door de RDW hebben plaatsgevonden. De auto moet tot zes werkdagen na de betaling van de BPM ongewijzigd beschikbaar blijven, in de staat die bij de RDW-keuring is gemeld, voor een eventuele controle.",
        ],
      },
      {
        kop: "Hoe zit dat bij Automobiel Taxaties?",
        alineas: [
          "Erik Elderson is notarieel beëdigd en staat ingeschreven als Register Taxateur bij Federatie TMV onder nummer 33106 en bij Register-Taxateurs VRT onder nummer 22-523-M. Beide inschrijvingen zijn openbaar te controleren. Erik voert elke opname zelf uit, op locatie, en zet in elk rapport de gegevens die de Belastingdienst vraagt. Meer over onze registraties lees je op de pagina Erkenningen.",
        ],
      },
      {
        kop: "Twijfel je of een taxatierapport zinvol is?",
        alineas: [
          `Vraag gratis advies aan. We rekenen eerst vrijblijvend uit of een rapport voor jouw auto loont. ${contactZin}`,
        ],
      },
    ],
  },
  {
    slug: "bpm-terugvragen-bij-export",
    title: "BPM terugvragen bij export van je auto",
    date: "2026-12-20",
    dateDisplay: "20 december 2026",
    category: "Kennisbank",
    excerpt: "Exporteer je een auto naar een ander EU- of EER-land, dan kun je een deel van de BPM terugvragen. Dit zijn de voorwaarden en zo vraag je het aan.",
    blokken: [
      {
        alineas: [
          "Om rest-BPM terug te kunnen vragen, is het van belang dat de datum eerste inschrijving in Nederland op of na 16 oktober 2006 ligt. Wanneer je de auto exporteert naar een EU- of EER-land, dan kun je een deel van de BPM terugvragen bij de Belastingdienst.",
        ],
      },
      {
        kop: "Voorwaarden voor teruggaaf",
        alineas: [
          "Aan de teruggaaf zitten enkele voorwaarden. De auto moet een eerste tenaamstelling hebben van 16 oktober 2006 of later. Het maakt daarbij niet uit of de datum eerste toelating in Nederland was of in een ander land, dus ook importvoertuigen kunnen in aanmerking komen. Je moet er wel zeker van zijn dat er BPM voor het voertuig is betaald.",
          "De auto moet worden geëxporteerd naar een EU-land of naar Noorwegen, Liechtenstein of IJsland, en moet in het buitenland een registratie krijgen die je bij de Douane kunt overleggen. De auto moet in rijdbare staat worden geëxporteerd: in het kentekenregister mag geen melding staan dat hij bestemd is voor sloop, en geen WOK-melding. Het voertuig heeft geen grijs kenteken en doet geen dienst als taxi. De auto mag ook niet binnen twaalf maanden weer worden ingevoerd.",
        ],
      },
      {
        kop: "Wat moet je doen",
        alineas: [
          "Eerst meld je de auto bij de RDW aan als geëxporteerd. Daarna vul je het formulier Teruggaaf BPM bij export in. Dat moet binnen dertien weken na export gebeuren. Je hebt daarvoor een kopie van het registratiebewijs uit het nieuwe land nodig en het oude Nederlandse kenteken.",
        ],
      },
      {
        kop: "Hoeveel BPM krijg je terug",
        alineas: [
          "De rest-BPM wordt lager naarmate het voertuig ouder wordt. Iedere maand wordt het restbedrag verminderd met een afschrijvingspercentage, dus een berekend bedrag is maar kort geldig. Soms heeft een voertuig in het verleden vrijstelling voor BPM gehad, en dat is niet altijd zomaar te achterhalen.",
        ],
      },
      {
        kop: "Het juiste bedrag terugkrijgen",
        alineas: [
          `Mis je de kennis om BPM terug te vragen, dan krijg je mogelijk te weinig of helemaal niets terug. Wij weten precies hoe je het teruggaafformulier invult en zorgen ervoor dat je de juiste rest-BPM ontvangt. ${contactZin}`,
        ],
      },
    ],
  },
  {
    slug: "wegenbelasting-camper",
    title: "Wegenbelasting voor je camper in 2026 en 2027",
    date: "2026-12-20",
    dateDisplay: "20 december 2026",
    category: "Kennisbank",
    excerpt: "Voor een camper betaal je in 2026 het halftarief van de motorrijtuigenbelasting, als hij aan de voorwaarden voldoet. Vanaf 2027 bepaalt de RDW-registratie of je het kampeerautotarief krijgt.",
    blokken: [
      {
        alineas: [
          "Voor een kampeerauto geldt een apart tarief voor de motorrijtuigenbelasting (mrb): het kampeerautotarief. In 2026 betaal je dan de helft van de mrb. Vanaf 1 januari 2027 verandert de manier waarop je dat tarief krijgt.",
        ],
      },
      {
        kop: "Hoe werkt het in 2026?",
        alineas: [
          "In 2026 moet je kampeerauto voldoen aan de inrichtingseisen van de Belastingdienst en vraag je het tarief zelf aan bij de Belastingdienst, met foto's als bewijs. Het woord kampeerauto op je kentekenbewijs is niet genoeg. Het tarief geldt niet met terugwerkende kracht: vraag je het aan binnen 30 dagen na registratie bij de RDW, dan geldt het vanaf die datum.",
        ],
      },
      {
        kop: "Wat verandert vanaf 2027?",
        alineas: [
          "Vanaf 1 januari 2027 kun je het kampeerautotarief niet meer aanvragen bij de Belastingdienst. Heeft de RDW je voertuig de aanduiding speciale doeleinden SA gegeven, dan krijg je het tarief automatisch. Staat die aanduiding er niet bij, dan betaal je het tarief van de voertuigcategorie. Wil je dan toch het kampeerautotarief, dan moet je het voertuig bij de RDW laten keuren.",
        ],
      },
      {
        kop: "Wat moet je nu doen?",
        alineas: [
          "Controleer via de kentekencheck van de RDW of je camper de aanduiding SA heeft. Let op: dit gaat over de motorrijtuigenbelasting. Voor de BPM gelden eigen regels voor kampeerauto's. Twijfel je of je camper aan de eisen voldoet, of wil je je camper laten taxeren? Neem dan contact op via onze contactpagina.",
        ],
        links: [{ tekst: "contactpagina", pad: "/contact" }],
      },
      {
        alineas: [
          "Bron: Belastingdienst, kampeerauto en motorrijtuigenbelasting, en veranderingen in vrijstellingen en bijzondere tarieven mrb vanaf januari 2027.",
        ],
      },
    ],
  },
  {
    slug: "verhuizen-met-je-auto-uit-een-eu-land",
    title: "Verhuizen vanuit een EU-land naar Nederland met je auto",
    date: "2026-12-20",
    dateDisplay: "20 december 2026",
    category: "Kennisbank",
    excerpt: "Verhuis je vanuit een ander EU-land naar Nederland en neem je je auto mee, dan kun je verhuisboedelvrijstelling aanvragen. Dit zijn de voorwaarden en de stappen.",
    blokken: [
      {
        alineas: [
          "Verhuis je vanuit een EU-land naar Nederland, dan kun je bij de Belastingdienst vrijstelling aanvragen. Met deze vrijstelling betaal je geen BPM over de auto die je meeneemt.",
        ],
      },
      {
        kop: "Voorwaarden",
        alineas: [
          "Je komt in aanmerking voor verhuisboedelvrijstelling als je vanuit een ander EU-land naar Nederland verhuist en je voertuig meeneemt, het voertuig bij je inboedel hoort, je het voor hetzelfde doel gebruikt als in het buitenland, je het minimaal zes maanden in bezit en in gebruik had in het land waar je vandaan komt, en je minimaal twaalf maanden in het buitenland hebt gewoond.",
          "Vraag de vrijstelling aan binnen twaalf maanden na je verhuizing. Krijg je vrijstelling, dan mogen ook je inwonende gezinsleden in Nederland in het voertuig rijden.",
          "Let op: verkoop, verhuur of leen je het voertuig binnen twaalf maanden na registratie in Nederland uit, dan moet je alsnog BPM betalen.",
        ],
      },
      {
        kop: "Stappen na de vrijstelling",
        alineas: [
          "Maak een afspraak bij de RDW. Meestal is één bezoek aan een keuringsstation genoeg, en vaak zijn er geen technische aanpassingen nodig omdat de auto aan de Europese eisen voldoet. De RDW neemt de buitenlandse APK over als geldige Nederlandse keuring.",
          "Daarna doe je de BPM-aangifte. De vrijstelling krijg je in de vorm van een BPM-vergunning, en dat nummer vul je in op de aangifte. Wij bereiden die aangifte graag voor je voor.",
        ],
      },
      {
        kop: "Mag je in Nederland rijden tijdens de procedure",
        alineas: [
          "Loopt je aanvraag nog, dan mag je in de tussentijd met je buitenlandse kenteken in Nederland rijden. Je betaalt dan wel Nederlandse wegenbelasting, je buitenlandse kenteken is geldig, je hebt het originele buitenlandse kentekenbewijs in de auto liggen en het voertuig is minimaal WA-verzekerd. Zonder lopende aanvraag mag je niet met een buitenlands kenteken in Nederland rondrijden.",
          `Vragen? ${contactZin}`,
        ],
      },
    ],
  },
  {
    slug: "toelichting-kaderbesluit-bpm-2023",
    title: "Toelichting op het Kaderbesluit BPM van januari 2023",
    date: "2023-01-02",
    dateDisplay: "januari 2023",
    category: "Archief",
    excerpt: "Wat veranderde er in januari 2023 in het Kaderbesluit BPM, en hoe kijkt onze jurist ertegenaan? Een toelichting per onderwerp.",
    notitie: "Dit artikel is geschreven in januari 2023. Regels en rechtspraak kunnen sindsdien veranderd zijn. Neem bij twijfel contact met ons op.",
    blokken: [
      {
        alineas: [
          "Hierbij de uitgebreide adviezen en uitwerking per hoofdstuk in het Kaderbesluit BPM. Wij vinden het belangrijk hier eerlijk en transparant over te communiceren, zodat je zelf een afgewogen besluit kunt nemen bij het indienen van je aangifte.",
          "Ons advies is je BPM-aangifte te laten verzorgen door een erkend en geregistreerd taxatiebureau dat is aangesloten bij een erkend register zoals VRT of TMV, en dat samenwerkt met een jurist die gespecialiseerd is in BPM. Is je taxateur aangesloten bij een ander register, kijk dan goed na of dat register echt bestaat. Er zijn veel taxateurs die aangesloten zijn bij een niet-bestaand of zelf opgezet register.",
          "De toelichting en adviezen zijn gebaseerd op de juridische interpretatie van de wet- en regelgeving door onze jurist. Hij heeft daarbij een grote mate van zorgvuldigheid betracht, maar het is niet uitgesloten dat de rechter een andere mening heeft. Wij aanvaarden in dat geval geen aansprakelijkheid. Uiteindelijk is de belastingplichtige die een auto invoert verantwoordelijk voor de betaling van de BPM.",
        ],
      },
      {
        kop: "Inkoopfactuur moet in het taxatierapport",
        alineas: [
          "Overheid: wordt aangifte gedaan met een taxatierapport, dan moet daarin een kopie van de inkoopfactuur of inkoopverklaring zitten. Ontbreekt die, dan is de taxatiemethode niet van toepassing en wordt het fiscaal akkoord niet afgegeven.",
          "Advies jurist: voeg de inkoopfactuur of inkoopverklaring altijd toe aan het taxatierapport.",
          "Toelichting jurist: ontbreekt de inkoopfactuur, dan wordt het fiscaal akkoord achtergehouden. Om vertraging bij de afgifte van het kenteken te voorkomen, voeg je dus een kopie van de inkoopfactuur toe. Ontbreekt die, dan kan een nieuw taxatierapport worden opgesteld, maar dan bestaat het risico dat de houdbaarheid van één maand wordt overschreden of dat het rapport niet meer vóór de goedkeuringsdatum RDW is opgesteld.",
          "BPM is geen factuurbelasting; de taxateur hoeft geen rekening te houden met de betaalde inkoopprijs. Is er geen inkoopfactuur, dan stel je een inkoopverklaring op. In bijzondere situaties, zoals een erfenis, een boedelscheiding of een gewonnen auto, is er geen factuur en geen inkoopverklaring mogelijk. Lever dan bewijs daarvan aan en neem het op in het taxatierapport, zodat de Belastingdienst het fiscaal akkoord redelijkerwijs niet kan weigeren.",
        ],
      },
      {
        kop: "Een auto is pas gebruikt bij 3.000 km",
        alineas: [
          "Overheid: een auto is in ieder geval gebruikt als hij 3.000 km of meer heeft afgelegd.",
          "Advies jurist: stel voor auto's met minder dan 3.000 km altijd een taxatierapport op.",
          "Toelichting jurist: volgens de Hoge Raad is een auto nieuw als hij sinds de vervaardiging niet of nauwelijks is gebruikt. In de rechtspraak geldt een auto in beginsel als gebruikt bij meer dan 1.000 km. Onder omstandigheden kan ook een auto met minder kilometers gebruikt zijn, bijvoorbeeld bij zoveel gebruiksschade dat hij niet als nieuw aan een gemiddelde consument kan worden verkocht.",
          "De grens van 3.000 km komt uit een onderzoek van VMS Insight in opdracht van de Belastingdienst, gebaseerd op particuliere vraagprijzen op internet. Naar de mening van onze jurist is dat onderzoek niet bruikbaar, omdat voor de BPM de prijs geldt die een handelaar betaalt bij inkoop van een particulier, niet de vraagprijs bij verkoop aan een particulier. De belastingplichtige kan feiten aanvoeren die afwijking van de 3.000 km rechtvaardigen. De taxateur moet dan motiveren waarom sprake is van een gebruikte auto, vooral door meer dan normale gebruiksschade in beeld te brengen.",
        ],
      },
      {
        kop: "Aanscherping toonplicht",
        alineas: [
          "Overheid: een auto die bij Domeinen wordt getoond voor hertaxatie moet met de wielen op de grond staan en schoon zijn, en de sleutels moeten worden overhandigd.",
          "Advies jurist: bied de auto bij Domeinen ter hertaxatie aan.",
        ],
      },
      {
        kop: "Nieuwe forfaitaire afschrijvingstabel",
        alineas: [
          "Overheid: met ingang van 1 juli 2023 wordt de forfaitaire afschrijvingstabel aangepast en de afschrijving verhoogd.",
        ],
      },
      {
        kop: "Geen vermindering op de koerslijstwaarde anders dan schade",
        alineas: [
          "Overheid: bij de taxatiemethode mag de inkoopwaarde worden vastgesteld met een koerslijst. Schade anders dan normale gebruiksschade mag in mindering worden gebracht; andere waardeverminderende factoren die niet in de koerslijst staan niet.",
          "Advies jurist: je mag wel rekening houden met andere waardeverminderende factoren dan schade, als die de handelswaarde beïnvloeden en de koerslijst er niet al rekening mee houdt.",
          "Toelichting jurist: in de praktijk worden naast schade ook andere factoren in mindering gebracht, zoals het ontbreken van Nederlandstalige boekjes, een verleden als huurauto, achterstallig onderhoud of een ex-schadecorrectie. Onze jurist vindt dat de nieuwe regel onverbindend moet worden verklaard, omdat die de belastingplichtige belemmert de werkelijke waardevermindering aannemelijk te maken. Dat is in strijd met de rechtspraak van de Hoge Raad (ECLI:NL:HR:2022:640) en met artikel 110 VWEU.",
          "De regel is gebaseerd op het arrest ECLI:NL:HR:2020:331, maar in die zaak was de taxatiemethode niet van toepassing. Een taxatierapport waarin de waarde met een koerslijst zoals AutotelexPro wordt bepaald, met daarnaast een afzonderlijke correctie voor een verleden als huurauto, blijft naar zijn mening mogelijk, omdat AutotelexPro geen correctie voor ex-rentals kent.",
          "Een ex-schadeverleden leidt tot een lagere inkoopwaarde, en de koerslijst houdt daar geen rekening mee. Onderbouw in het rapport nauwkeurig waarom en hoeveel, bijvoorbeeld aan de hand van de NIVRE-richtlijn. Een NAP-correctie raadt onze jurist af, omdat de koerslijst al rekening houdt met auto's zonder geregistreerde kilometerstand en er dan sprake is van dubbeltelling.",
          "Wordt de waarde niet met een koerslijst maar met drie tot vijf referentievoertuigen bepaald, dan mogen andere factoren wel worden meegenomen. Toch adviseert onze jurist de koerslijst als uitgangspunt, omdat marktonderzoeken in de rechtspraak zelden worden aanvaard.",
        ],
      },
      {
        kop: "Van 72 naar 31 procent waardevermindering bij schade",
        alineas: [
          "Overheid: schade mag, behoudens tegenbewijs, voor 31 procent in mindering worden gebracht op de inkoopwaarde in onbeschadigde staat. Bij 1.000 euro schade is de waardevermindering dus in beginsel 310 euro. Tegenbewijs is mogelijk, maar leeftijd, kilometerstand en segment mogen daarbij niet als argument worden gebruikt.",
          "Advies jurist: pas de 31 procentregel niet toe, tenzij sprake is van een total-loss auto. Voer onder meer aan dat aard en omvang van de schade een hoger percentage rechtvaardigen.",
          "Toelichting jurist: de belastingplichtige moet bewijzen dat er schade is anders dan normale gebruiksschade, en wat de invloed daarvan op de koerslijstwaarde is. Sinds 2015 gold dat 72 procent van de schade als waardevermindering mocht worden meegenomen. Volgens de Hoge Raad (ECLI:NL:HR:2022:1273) is dat gerechtvaardigd omdat bij reparatie ook gebruikssporen verdwijnen. Bij een jonge auto zonder gebruikssporen kan echter 100 procent van de herstelkosten gerechtvaardigd zijn, mits gemotiveerd met foto's en een schadecalculatie.",
          "De nieuwe 31 procent komt uit een onderzoek van VMS Insight. De onderliggende gegevens zijn niet openbaar, en het onderzoek lijkt gebaseerd op total-loss auto's die door schadeherstelbedrijven op veilingen worden gekocht. Onze jurist vindt dat geen representatieve groep voor de BPM, waarin de prijs geldt die een handelaar betaalt bij inkoop van een particulier.",
          "Voor auto's met een datum eerste toelating vóór 1 januari 2023 kan volgens hem een beroep worden gedaan op artikel 10b Wet BPM, zodat de 72 procentregel van toepassing blijft.",
        ],
      },
      {
        kop: "Vragen",
        alineas: [
          `Heb je vragen over dit artikel of over je eigen aangifte? ${contactZin}`,
        ],
      },
    ],
  },
];

export const vindEigenArtikel = (slug: string | undefined): EigenArtikel | undefined =>
  eigenArtikelen.find((a) => a.slug === slug);

export default eigenArtikelen;
