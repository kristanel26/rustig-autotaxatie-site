import Breadcrumbs from "@/components/Breadcrumbs";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Link } from "react-router-dom";
import { Phone, Mail, ChevronDown } from "lucide-react";
import heroFaq from "@/assets/hero-faq.jpg";
import UspBar from "@/components/UspBar";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageMeta from "@/components/PageMeta";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";

const faqItems = [
  {
    category: "BPM en import",
    questions: [
      { q: "Wat valt er onder motorvoertuigen?", a: "Onder motorvoertuigen vallen personenauto's, bestelauto's, vrachtwagens, bussen, kampeerauto's, motorfietsen en bromfietsen." },
      { q: "Wat is het verschil tussen een btw-auto en een marge-auto?", a: "Bij een btw-auto staat de btw apart op de factuur en kan een ondernemer die onder voorwaarden aftrekken. Bij een marge-auto rekent de verkoper alleen btw over zijn winstmarge en staat er geen btw op de factuur. Welke regeling geldt, hangt af van de verkoper en de koper. Laat je bij twijfel adviseren door je accountant." },
      { q: "Welke manieren van BPM-aangifte zijn er?", a: "Als je een auto, motor, camper of bedrijfswagen importeert, moet je BPM-aangifte doen. Er zijn drie manieren om de afschrijving te bepalen: de forfaitaire tabel, een koerslijst en een taxatierapport. Een taxatierapport mag je alleen gebruiken als de auto meer dan normale gebruiksschade heeft of niet in een koerslijst voorkomt, en geen essentiële gebreken heeft." },
      { q: "Kan ik vooraf bepalen welke methode het meest gunstig is?", a: "Ja. Op basis van de staat en gegevens van het voertuig bepalen wij binnen één werkdag welke methode voor jou het meest voordelig is. Dat advies is gratis en vrijblijvend." },
      { q: "Wanneer gebruik je welke methode?", a: "De forfaitaire tabel rekent alleen met de gebruiksduur. Bij een koerslijst bepaal je de afschrijving met de handelswaarde van vergelijkbare auto's, waarbij ook kilometerstand en uitvoering meetellen. Een taxatierapport mag je gebruiken als de auto meer dan normale gebruiksschade heeft of niet in een koerslijst voorkomt, en geen essentiële gebreken heeft. Wij kijken gratis welke route voor jouw auto mogelijk en zinvol is." },
      { q: "Kan ik vooraf weten of een taxatierapport loont?", a: "Ja. Factoren als het type voertuig, de staat, de kilometerstand en de CO2-uitstoot spelen allemaal een rol. Neem contact op voor een vrijblijvende berekening." },
      { q: "Is een taxatierapport ook interessant bij lichte schade?", a: "Alleen schade die meer is dan normale gebruiksschade telt mee voor een taxatierapport. Lichte slijtage die past bij de leeftijd en kilometerstand telt niet. Wij beoordelen dat eerlijk bij de fysieke opname." },
      { q: "Is een taxatie alleen interessant bij schadeauto's?", a: "Nee. Veel importeurs doen aangifte via de forfaitaire tabel, maar die houdt geen rekening met merk, staat of kilometerstand. Daardoor betaal je soms meer dan nodig. Een koerslijstaangifte of taxatie kan voordeliger zijn, ook zonder schade." },
      { q: "Kan een voertuig zonder schade alleen via de forfaitaire tabel worden aangegeven?", a: "Nee. Ook zonder schade kan een koerslijstaangifte gunstiger zijn. Of dat zo is hangt af van merk, leeftijd, kilometerstand en CO2-uitstoot. Neem contact op om de mogelijkheden te bespreken." },
      { q: "Kan ik voor een auto met WOK-schade BPM-aangifte doen?", a: "Aangifte doen kan, maar een taxatierapport kun je niet gebruiken als de auto essentiële gebreken heeft waardoor hij niet op de weg kan of mag rijden. Neem contact op om de mogelijkheden voor jouw auto te bespreken." },
      { q: "Heeft taxatie voor de BPM alleen zin bij jonge auto's?", a: "Nee. Ook bij oudere voertuigen kan een taxatie voordelig zijn. Dit verschilt per auto, laat ons een vrijblijvende berekening maken." },
      { q: "Mijn auto heeft geen schade maar wel veel kilometers. Kan ik daar iets mee?", a: "Ja. Bij een koerslijstaangifte tellen kilometerstand en uitvoering mee, dus die kan voordeliger zijn dan de forfaitaire tabel. Een hoge kilometerstand alleen is geen reden voor een taxatierapport. Wij berekenen kosteloos wat voor jouw auto mogelijk is." },
      { q: "Heeft het importeren van een ex-huurauto voordelen voor de BPM?", a: "Een ex-huurstatus alleen is geen reden voor een taxatierapport. Heeft de auto meer dan normale gebruiksschade, dan kan een taxatierapport wel in beeld komen. Wij berekenen vooraf wat voor jouw auto mogelijk is." },
      { q: "Kan een BPM-taxatie van een hybride auto interessant zijn?", a: "Ja, dat kan. Of het loont hangt af van het type hybride, de CO2-uitstoot en de huidige marktwaarde. Neem contact op voor een vrijblijvende berekening." },
      { q: "Waar staat de CO2-uitstoot op een Duits kenteken?", a: "Op een Duits kentekenbewijs (Zulassungsbescheinigung Teil I) staat de CO2-uitstoot in veld V.7. Je vindt de waarde ook op het Certificaat van Overeenstemming (CVO)." },
      { q: "Waar staat de CO2-uitstoot op een Deens kenteken?", a: "De CO2-uitstoot op een Deens kenteken is te vinden via het Deense kentekenregister of op het CVO. Kom je er niet uit, neem dan contact op." },
      { q: "Autolex Pro geeft aan dat mijn auto als nieuw wordt aangemerkt. Klopt dat?", a: "Niet automatisch. Die melding verschijnt als de datum eerste toelating binnen 12 maanden ligt of als de auto minder dan 3.000 km heeft gereden. Een buitenlandse registratie maakt een auto niet automatisch gebruikt. Vanaf 3.000 km is een personenauto in elk geval gebruikt; daaronder hangt het af van de feiten. Bel ons als je twijfelt, we kijken het met je mee." },
      { q: "Wanneer beschouwt de Belastingdienst een geïmporteerde auto als nieuw voor de btw?", a: "Voor de btw is een auto nieuw als er maximaal 6.000 km mee is gereden of als hij binnen 6 maanden na de eerste ingebruikname wordt geleverd. Dan betaal je de btw in Nederland. Heb je in het andere EU-land toch btw betaald, vraag die dan terug via de verkoper. Let op: voor de BPM gelden andere regels dan voor de btw." },
      { q: "Moet ik btw betalen bij import vanuit een ander EU-land?", a: "Koop je als particulier een gebruikte auto in een ander EU-land, dan betaal je de btw of marge in het land van aankoop. Is de auto voor de btw nieuw (maximaal 6.000 km of binnen 6 maanden na eerste ingebruikname geleverd), dan betaal je de btw in Nederland. Voor ondernemers gelden andere regels; overleg dan met je accountant." },
      { q: "Wat betekent MwSt ausweisbar?", a: "Dit staat op een Duitse factuur en betekent dat de btw apart wordt vermeld. De auto is dan een btw-auto." },
      { q: "Wat betekent MwSt nicht ausweisbar?", a: "Dit betekent dat de btw niet apart op de factuur staat. De auto valt dan meestal onder de margeregeling." },
      { q: "Mag je voor auto's van buiten de EU ook BPM aangeven met een taxatierapport?", a: "Ja, als aan de voorwaarden voor een BPM-taxatierapport is voldaan. Een auto van buiten de EU krijgt bij de RDW een uitgebreidere keuring en individuele goedkeuring, meestal in het testcentrum in Lelystad. Dat is meer dan een APK. De fysieke taxatie moet plaatsvinden binnen één maand vóór de RDW-keuring. Neem contact op voor advies over jouw situatie." },
      { q: "Is een taxatierapport altijd bindend voor de Belastingdienst?", a: "Nee. De Belastingdienst kan de waarde betwisten en een contrataxatie uitvoeren. Daarom is het essentieel dat het rapport fysiek onderbouwd en controleerbaar is. Elk rapport dat wij opstellen is opgesteld om controleerbaar te zijn." },
      { q: "Ik heb aangifte gedaan. Hoe lang moet ik wachten met het herstellen van de auto?", a: "Laat het voertuig tot 6 werkdagen na betaling van de BPM in dezelfde staat als bij de taxatie. In die periode kan de Belastingdienst je oproepen om de auto te tonen. De termijn telt vanaf de betaling van de BPM, niet vanaf de aangifte." },
      { q: "Waarom kan het importeren van auto's interessant zijn?", a: "In het buitenland zijn vergelijkbare auto's vaak goedkoper dan in Nederland. Het prijsverschil kan groter zijn dan de BPM en transportkosten. Wij berekenen vooraf of import voor jou financieel interessant is." },
      { q: "Hoe importeer ik een auto van buiten de EU?", a: "Bij import van buiten de EU betaal je bij invoer in de regel douanerecht en btw. Het tarief hangt af van de oorsprong en het soort voertuig, en een auto die als verzamelobject kwalificeert kan onder een verlaagd tarief vallen. Laat de exportdocumenten opstellen door een douane-expediteur. Daarna volgen de RDW-keuring en de BPM-aangifte. Neem contact op voor advies over jouw situatie." },
      { q: "Waarmee moet ik rekening houden als de auto uit Zwitserland komt?", a: "Zwitserland valt buiten de EU, dus bij invoer betaal je in de regel douanerecht en btw. Het tarief hangt af van de oorsprong en het soort voertuig. Laat de exportdocumenten opmaken door een douane-expediteur en zorg dat alles bij de grens wordt afgestempeld. Neem contact op als je hier meer over wilt weten." },
      { q: "Hoe importeer ik een auto binnen de EU?", a: "Bij import vanuit een EU-land hoef je geen douanerecht te betalen en is btw doorgaans ook niet verschuldigd, tenzij de auto als nieuw wordt aangemerkt. Wel moet je BPM-aangifte doen. De auto moet worden gekeurd bij de RDW voordat je hem kunt registreren." },
      { q: "Hoe kan ik zien of een auto geïmporteerd is?", a: "Dat is te controleren via het kentekenregister van de RDW. Kijk bij de kentekenhistorie of er een buitenlandse registratie bekend is. Op een Duits kentekenbewijs staat de datum eerste toelating in veld B." },
      { q: "Ik heb de BPM betaald. Binnen hoeveel dagen heb ik het kenteken?", a: "Na betaling van de BPM duurt het doorgaans een paar werkdagen tot een week voordat je het kentekenbewijs ontvangt. Je kunt de status inzien via DigiD op de RDW-website." },
      { q: "Welke gegevens heb ik nodig voor een indicatieve BPM-berekening?", a: "Het merk, model en type voertuig, de datum eerste toelating, de CO2-uitstoot zoals vermeld op het kentekenbewijs, de kilometerstand en een omschrijving van eventuele schade of bijzonderheden. Met die gegevens kunnen wij binnen één werkdag een berekening maken." },
      { q: "Is er verschil tussen een oorspronkelijk Nederlandse auto en een geïmporteerde auto?", a: "Ja. Een geïmporteerde auto heeft een buitenlandse kentekenhistorie. Dit kan invloed hebben op de koerslijstwaarde en daarmee op de hoogte van de BPM." },
      { q: "Wat zijn schades bij een auto voor de BPM?", a: "Schades zijn alle afwijkingen die de handelsinkoopwaarde verlagen ten opzichte van een vergelijkbaar voertuig in gemiddelde staat. Denk aan lakschade, deuken, glasschade, technische gebreken en bovenmatige slijtage. Al deze factoren worden meegenomen in het taxatierapport." },
      { q: "Ik wil een auto meenemen bij mijn verhuizing terug naar Nederland. Hoe gaat dat?", a: "Bij een verhuizing naar Nederland kun je onder voorwaarden een vrijstelling krijgen voor de BPM en, bij verhuizing van buiten de EU, ook voor invoerrechten en btw. Welke voorwaarden gelden, hangt af van je situatie. Neem contact op voor advies." },
    ],
  },
  {
    category: "Het taxatierapport",
    questions: [
      { q: "Moet de taxateur de auto altijd in het echt zien?", a: "Ja, altijd. Zonder fysieke inspectie is de staat niet aantoonbaar en houdt het rapport bij een geschil niet stand." },
      { q: "Wat heb ik nodig voor een fysieke taxatie?", a: "De buitenlandse kentekenpapieren (deel I en deel II), de aankoopfactuur en het Certificaat van Overeenstemming (CVO). Een schone en droge auto met voldoende ruimte om foto's te maken. Bij technische schade ook een diagnose van een dealer of specialist. Let op: technische schade wordt alleen meegenomen als het geen essentieel gebrek betreft." },
      { q: "Moet ik met mijn auto naar jullie toe komen?", a: "Nee. Erik komt op locatie bij het voertuig, in het grootste gedeelte van Nederland. Taxeren op ons kantoor in Druten is ook mogelijk." },
      { q: "Hoe lang duurt het voor ik mijn rapport ontvang?", a: "Een BPM-taxatierapport ontvang je binnen 3 tot 4 werkdagen na de fysieke inspectie. Een verzekeringsrapport ontvang je binnen een week na de inspectie. Je ontvangt het rapport digitaal." },
      { q: "Hoe lang is een taxatierapport geldig?", a: "Voor de BPM-aangifte moet de opname binnen één maand vóór de RDW-keuring plaatsvinden. Voor verzekeringen geldt doorgaans twee tot drie jaar, vraag dit na bij jouw verzekeraar." },
      { q: "Wat moet ik doen na ontvangst van het rapport?", a: "Print het rapport in kleur, vul de datum van de RDW-keuring in, onderteken het en voeg de aankoopfactuur toe. Stuur alles op naar: Belastingdienst, Postbus 2710, 6401 DE Heerlen." },
      { q: "Ik heb mijn BPM-aangifte digitaal ontvangen. Wat nu?", a: "Het is niet meer mogelijk om de aangifte fysiek af te geven bij de Belastingdienst. Stuur de aangifte met de bijbehorende documenten op naar: Belastingdienst, Postbus 2710, 6401 DE Heerlen." },
      { q: "Hoe herken ik een goede taxateur?", a: "Een betrouwbare taxateur is geregistreerd bij het VRT Register of de Federatie TMV en werkt onafhankelijk volgens erkende richtlijnen. Voor een BPM-taxatierapport eist de Belastingdienst een onafhankelijke, erkende taxateur die het voertuig fysiek heeft opgenomen. Erik Elderson is bij beide registers ingeschreven." },
    ],
  },
  {
    category: "Campers",
    questions: [
      { q: "Kan ik voor mijn camper BPM-aangifte doen tegen de werkelijke waarde?", a: "Ja. Je kunt de afschrijving onderbouwen met de forfaitaire tabel of, als aan de voorwaarden is voldaan, met een taxatierapport. Of een koerslijst bruikbaar is, hangt af van de camper. Wij bekijken welke route voor jouw camper mogelijk is." },
      { q: "Hoe werkt de BPM-berekening voor een camper?", a: "De bruto BPM voor een kampeerauto wordt berekend over de netto-catalogusprijs van een vergelijkbare gesloten bestelauto, niet over de inbouw. Neem contact op voor een berekening voor jouw camper." },
      { q: "Wat betekent een vaste taxatiewaarde voor mijn campertaxatie?", a: "Wanneer jouw verzekeraar een geldige vaste taxatiewaarde in de polis accepteert, vormt die waarde bij een gedekte schade of diefstal het uitgangspunt voor de afhandeling. Dat geeft duidelijkheid, zeker bij een zelfbouwcamper of een camper met dure inbouw. Dekking, eigen risico, acceptatie en geldigheidsduur hangen af van de polisvoorwaarden." },
      { q: "Ik wil mijn zelfbouwcamper laten taxeren. Waar moet ik op letten?", a: "Zorg dat facturen en foto's van de inbouw beschikbaar zijn. Die helpen bij de waardebepaling, maar de taxatie gaat uit van de actuele marktwaarde, niet van wat de inbouw heeft gekost. De taxateur beoordeelt de opbouw apart van het onderstel. Erik komt op locatie, ook voor zelfbouwcampers." },
      { q: "Moet ik met mijn camper naar jullie toe komen?", a: "Nee. Erik komt op locatie, in het grootste gedeelte van Nederland." },
      { q: "Ik wil mijn expeditiecamper laten taxeren. Waar moet ik op letten?", a: "Expeditiecampers zijn vaak uniek en komen niet voor in standaard koerslijsten. Een fysieke inspectie is essentieel om de waarde correct vast te stellen. Zorg dat je documentatie hebt van aangebrachte aanpassingen en accessoires." },
      { q: "Ik wil mijn camper verhuren. Waaraan moet ik denken?", a: "Bij verhuur stellen sommige verzekeraars aanvullende eisen aan het taxatierapport. Een geldig rapport is ook bij verhuur belangrijk, zodat de waarde bij schade of diefstal goed is vastgelegd. Informeer bij je verzekeraar naar de specifieke voorwaarden." },
      { q: "Ik wil mijn bestelauto ombouwen naar een camper. Waaraan moet ik denken?", a: "Na de ombouw verandert de classificatie van het voertuig. Dat heeft gevolgen voor de verzekering, de wegenbelasting en eventueel de BPM. Laat de camper na voltooiing taxeren zodat de waarde correct is vastgelegd. Neem contact op als je vragen hebt over de BPM bij een ombouwcamper." },
      { q: "Wat is het kampeerautotarief?", a: "Het kampeerautotarief is een apart tarief voor de motorrijtuigenbelasting. In 2026 betaal je dan de helft van de mrb, als je camper voldoet aan de inrichtingseisen van de Belastingdienst en je het tarief hebt aangevraagd. Vanaf 1 januari 2027 kun je het niet meer aanvragen: heeft de RDW je voertuig de aanduiding speciale doeleinden SA gegeven, dan krijg je het tarief automatisch. Zonder SA betaal je het tarief van de voertuigcategorie.", link: { tekst: "Lees meer", pad: "/nieuws/wegenbelasting-camper" } },
      { q: "Welke verzekeringsvormen zijn er voor een camper?", a: "De meest voorkomende vormen zijn WA, WA beperkt casco en allrisk. Bij een camper met een hoge waarde is allrisk met een vaste taxatiewaarde vaak een goede keuze. Wanneer jouw verzekeraar een geldige vaste taxatiewaarde in de polis accepteert, vormt die waarde bij een gedekte schade het uitgangspunt voor de afhandeling." },
    ],
  },
  {
    category: "Motoren",
    questions: [
      { q: "Waarom mijn motor laten taxeren?", a: "De standaard dagwaarde doet bij bijzondere of goed onderhouden motoren vaak geen recht aan de werkelijke waarde. Met een taxatierapport leg jij de waarde vooraf vast." },
      { q: "Moet mijn motor WA-verzekerd worden getaxeerd?", a: "Met alleen een WA-verzekering is schade aan je eigen motor niet gedekt, ook niet met een taxatierapport. Een taxatierapport heeft vooral zin bij een casco- of allriskverzekering met een vaste taxatiewaarde. Vraag je verzekeraar naar de mogelijkheden." },
      { q: "Hoe vaak moet ik mijn motor laten taxeren?", a: "Doorgaans elke twee tot drie jaar. Vraag dit na bij jouw verzekeraar." },
      { q: "Is het nodig tijdens de restauratieperiode al een rapport te laten maken?", a: "Nee. Wacht tot de restauratie klaar is. De staat op de dag van taxatie is het uitgangspunt." },
      { q: "Accepteert mijn verzekeraar het taxatierapport?", a: "Rapporten van een VRT of TMV registertaxateur worden door veel verzekeraars geaccepteerd. Of jouw verzekeraar een vaste taxatiewaarde in de polis opneemt, en voor hoe lang, hangt af van de polisvoorwaarden. Vraag dit vooraf na bij je verzekeraar." },
    ],
  },
  {
    category: "Oldtimers en youngtimers",
    questions: [
      { q: "Waarom is een oldtimertaxatie nodig voor de verzekering?", a: "Zonder vaste taxatiewaarde keert de verzekeraar bij een gedekte schade of diefstal meestal de dagwaarde uit, en die ligt bij oldtimers vaak onder de marktwaarde. Wanneer jouw verzekeraar een geldige vaste taxatiewaarde in de polis accepteert, vormt die waarde het uitgangspunt voor de afhandeling (zie artikel 7:960 BW). Dekking en voorwaarden hangen af van de polis." },
      { q: "Wat is een patinalook bij een oldtimer?", a: "Patina is de natuurlijke veroudering van lak en materialen door gebruik en leeftijd. Authentieke patina kan bij sommige oldtimers juist waardeverhogend zijn ten opzichte van een volledig gerestaureerde auto. Dit wordt meegenomen in de waardebepaling." },
      { q: "Ik heb mijn oldtimer WA-verzekerd. Is taxeren toch zinvol?", a: "Met alleen een WA-verzekering is schade aan je eigen voertuig niet gedekt, ook niet met een taxatierapport. Een taxatierapport heeft vooral zin bij een casco- of allriskverzekering met een vaste taxatiewaarde. Vraag je verzekeraar naar de mogelijkheden." },
      { q: "Wat is een youngtimer?", a: "Voor verzekeraars is een youngtimer meestal een auto van ongeveer 15 tot 30 jaar oud. Fiscaal geldt een andere grens: in 2026 vanaf 16 jaar en in 2027 vanaf 17 jaar, met een bijtelling van 35% over de waarde in het economisch verkeer.", link: { tekst: "Bekijk het overzicht per jaar", pad: "/fiscale-waarde-youngtimer" } },
      { q: "Waarom is rijden in een youngtimer zakelijk interessant?", a: "Je betaalt 35% bijtelling (in 2026 en 2027; vanaf 2028 gelden een hogere leeftijdsgrens en een ander percentage) over de werkelijke dagwaarde in plaats van de oorspronkelijke catalogusprijs. Bij een hoge catalogusprijs maar lage dagwaarde levert dat een aanzienlijke belastingbesparing op.", link: { tekst: "Bekijk het overzicht per jaar", pad: "/fiscale-waarde-youngtimer" } },
      { q: "Hoe vaak moet ik mijn youngtimer laten taxeren?", a: "Doorgaans elke twee tot drie jaar voor de verzekering. Voor de bijtelling zodra de waarde significant veranderd is." },
      { q: "Ik ga mijn oldtimer restaureren. Moet ik nu al een taxatierapport laten maken?", a: "Nee, wacht tot de restauratie klaar is. De staat op de dag van taxatie is het uitgangspunt. Zijn er tussentijds grote investeringen gedaan? Laat de auto dan opnieuw taxeren om onderverzekering te voorkomen." },
      { q: "Hoe importeer ik een oldtimer van buiten de EU?", a: "Bij invoer van buiten de EU betaal je in de regel btw en mogelijk douanerecht; een oldtimer die als verzamelobject kwalificeert kan onder een verlaagd tarief vallen. Of en hoeveel BPM je betaalt, hangt af van de leeftijd en de gekozen aangiftemethode. Laat de exportdocumenten opmaken door een douane-expediteur en neem contact op voor specifiek advies." },
      { q: "Accepteert mijn verzekeraar het taxatierapport?", a: "Rapporten van een VRT of TMV registertaxateur worden door veel verzekeraars geaccepteerd. Of jouw verzekeraar een vaste taxatiewaarde in de polis opneemt, en voor hoe lang, hangt af van de polisvoorwaarden. Vraag dit vooraf na bij je verzekeraar." },
      { q: "Hoe kom ik aan een goede youngtimer?", a: "Youngtimers zijn te vinden via gespecialiseerde handelaren, online marktplaatsen en veilingen. Let bij de aankoop op de onderhoudshistorie, de kilometerstand en de staat van de lak. Laat de auto na aankoop taxeren zodat de waarde correct is vastgelegd voor de verzekering en bijtelling." },
      { q: "Hoe kan ik de expertise van een taxateur checken?", a: "Kijk of de taxateur is ingeschreven bij het VRT Register of de Federatie TMV. Beide registers stellen eisen aan opleiding, werkwijze en kwaliteit van rapporten. Je kunt de inschrijving opvragen of controleren via de websites van deze organisaties." },
      { q: "Accepteert mijn verzekeraar het taxatierapport?", a: "Rapporten van een VRT of TMV registertaxateur worden door veel verzekeraars geaccepteerd. Of jouw verzekeraar een vaste taxatiewaarde in de polis opneemt, en voor hoe lang, hangt af van de polisvoorwaarden. Vraag dit vooraf na bij je verzekeraar." },
      { q: "Waarom moet ik mijn youngtimer laten taxeren?", a: "Zonder taxatierapport keert de verzekeraar bij schade of diefstal de dagwaarde uit. Bij een youngtimer kan die lager zijn dan je verwacht. Met een rapport leg je de werkelijke waarde vooraf vast. Rijd je de youngtimer zakelijk, dan moet je de waarde in het economisch verkeer kunnen onderbouwen; een taxatierapport is daarvoor een sterke onderbouwing." },
    ],
  },
  {
    category: "WEV-taxatie",
    questions: [
      { q: "Wat is een WEV-taxatie?", a: "WEV staat voor waarde in het economisch verkeer. Het is de marktwaarde van een voertuig op een specifiek moment, vastgesteld door een erkend taxateur. Wordt gebruikt als grondslag voor bijtelling, overgang zakelijk/privé, erfenis of echtscheiding." },
      { q: "Wanneer heb ik een WEV-taxatierapport nodig?", a: "Bij overgang van een voertuig van zakelijk naar privé of andersom, bij inbreng in een onderneming, bij erfenis of boedelverdeling, of voor de bijtelling van een youngtimer." },
      { q: "Kan mijn boekhouder de WEV ook vaststellen?", a: "Je boekhouder verwerkt de cijfers. Voor een goede onderbouwing van de waarde is een taxatie door een onafhankelijke, erkende taxateur het meest overtuigend." },
      { q: "Wat is een erkend taxateur?", a: "Een erkend taxateur is ingeschreven bij een register zoals het VRT Register of de Federatie TMV en werkt volgens erkende richtlijnen. Erik Elderson is notarieel beëdigd TMV Register Taxateur en Register Taxateur VRT. Voor een BPM-taxatierapport eist de Belastingdienst bovendien dat de taxateur onafhankelijk is en het voertuig fysiek heeft opgenomen." },
    ],
  },
  {
    category: "Foodtrucks en caravans",
    questions: [
      { q: "Waarom mijn foodtruck laten taxeren?", a: "Een taxatierapport legt de waarde van het voertuig en de vaste inbouw vooraf vast. Wanneer jouw verzekeraar die vaste taxatiewaarde accepteert, vormt die het uitgangspunt bij een gedekte schade. Losse inventaris en bedrijfsschade vallen daar niet automatisch onder." },
      { q: "Moet ik tijdens de restauratieperiode al een rapport laten maken?", a: "Nee. Wacht tot de foodtruck of caravan klaar is. De staat op de dag van taxatie is het uitgangspunt." },
      { q: "Waarom mijn oldtimer caravan laten taxeren?", a: "Bijzondere caravans stijgen in waarde, terwijl de dagwaarde in de verzekeringsadministratie achterloopt. Met een rapport verzeker je je voor de werkelijke waarde." },
    ],
  },
  {
    category: "Vrachtwagens",
    questions: [
      { q: "Waarom mijn vrachtwagen laten taxeren?", a: "Een vrachtwagen vertegenwoordigt vaak een aanzienlijke waarde. Zonder taxatierapport keert de verzekeraar bij schade of diefstal de dagwaarde uit, die kan afwijken van de werkelijke waarde. Met een rapport leg je de waarde vooraf vast zodat duidelijk is van welke waarde de afhandeling uitgaat, als je verzekeraar die vaste waarde accepteert." },
      { q: "Kan ik mijn vrachtwagen op locatie laten taxeren?", a: "Ja. Erik komt op locatie bij het voertuig, in het grootste gedeelte van Nederland." },
      { q: "Ik heb mijn vrachtwagen WA-verzekerd. Is er dan toch een taxatierapport nodig?", a: "Een WA-verzekering dekt alleen schade aan derden, niet aan je eigen voertuig, ook niet met een taxatierapport. Een taxatierapport heeft vooral zin bij een cascoverzekering met een vaste taxatiewaarde. Vraag je verzekeraar naar de mogelijkheden." },
      { q: "Is het nodig tijdens de restauratieperiode van mijn vrachtwagen al een taxatierapport te laten maken?", a: "Nee. Wacht tot de restauratie klaar is. De staat op de dag van taxatie is het uitgangspunt voor de waardebepaling." },
    ],
  },
  {
    category: "Na de taxatie en controle",
    questions: [
      { q: "Betekent een betaalbericht dat de BPM akkoord is?", a: "Niet per definitie. De Belastingdienst is verplicht een betaalbericht te sturen voor het aangegeven bedrag. Na betaling heeft de Belastingdienst nog zes werkdagen om de auto op te roepen voor hertaxatie." },
      { q: "Ik heb een oproep gekregen van de Dienst Domeinen. Wat moet ik doen?", a: "De Belastingdienst kan BPM-aangiftes steekproefsgewijs controleren via de Dienst Domeinen. Een oproep betekent niet automatisch dat er iets mis is met het rapport. Kijk in de oproep waar en wanneer je de auto moet tonen. Neem contact op, wij leggen de procedure uit." },
      { q: "Wat is een naheffingsaanslag BPM?", a: "Als de Belastingdienst het niet eens is met de aangegeven waarde, kan hij een naheffingsaanslag opleggen. Daartegen kun je binnen zes weken bezwaar maken. Waar nodig verwijzen wij je door naar gespecialiseerde juristen." },
      { q: "Tot wanneer kan ik een naheffingsaanslag krijgen?", a: "De Belastingdienst kan tot vijf jaar na het ontstaan van de belastingschuld een naheffingsaanslag BPM opleggen." },
      { q: "Kan de Belastingdienst een naheffing opleggen zonder de auto gezien te hebben?", a: "Ja. De Belastingdienst kan een naheffing opleggen of de auto oproepen voor hertaxatie zonder hem fysiek gezien te hebben. Bezwaar is mogelijk binnen zes weken na de dagtekening op het aanslagbiljet." },
      { q: "Komt er bij een naheffing altijd een boete?", a: "Niet automatisch. Of er een boete volgt, hangt af van de situatie. De Belastingdienst kent verzuimboetes en vergrijpboetes." },
      { q: "Waarom staat er op het kenteken een ander BPM-bedrag dan ik betaald heb?", a: "Alleen bij nieuwe voertuigen staat het werkelijk betaalde bedrag in het kentekenregister. Bij gebruikte voertuigen wordt een herrekend bedrag op basis van de leeftijdskorting opgenomen." },
      { q: "Wat doe ik als de contrataxatie hoger uitvalt?", a: "Neem direct contact op. We kijken samen naar de onderbouwing en bepalen of bezwaar zinvol is. Waar nodig verwijzen wij je door naar een gespecialiseerde jurist." },
      { q: "Heb je nog een vraag die hier niet tussen staat?", a: "Bel ons op 06 50694978 of stuur een bericht via het contactformulier op automobieltaxaties.nl." },
    ],
  },
];

const categoryIds = faqItems.map((c) => c.category.toLowerCase().replace(/[^a-z]/g, "-"));

const FAQ = () => {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scrollToCategory = (index: number) => {
    setActiveCategory(index);
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Veelgestelde vragen over BPM en taxatie | Automobiel Taxaties"
        description="Antwoorden op de meest gestelde vragen over BPM-aangifte, taxatierapporten, oldtimers, campers en de werkwijze van Automobiel Taxaties."
      />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqItems.flatMap((category) =>
          category.questions.map((item) => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.a,
            },
          }))
        ),
      }} />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "FAQ" }]} />

      {/* Hero */}
      <section className="relative overflow-hidden flex items-center" style={{ height: 420, minHeight: 420, maxHeight: 420 }}>
        <div className="absolute inset-0">
          <img src={heroFaq} alt="Veelgestelde vragen over BPM en taxatie" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'rgba(29,60,113,0.60)' }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
          <div style={{ width: 32, height: 2, background: '#ff751f', marginBottom: 12 }} />
          <span
            className="inline-block mb-3"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#ff751f' }}
          >
            FAQ
          </span>
          <h1
            style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, lineHeight: 1.15, color: '#ffffff', maxWidth: 700 }}
          >
            Veelgestelde vragen
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, maxWidth: 600, marginTop: 16 }}>
            Alles wat je wilt weten over BPM, verzekeringstaxatie, WEV en schadevaststelling.
          </p>
        </div>
      </section>

      <UspBar />
      <div style={{ height: 4, background: '#ff751f', width: '100%' }} />

      {/* FAQ two-column layout */}
      <section style={{ background: '#f7f8fa', padding: '80px 40px' }}>
        <div className="flex flex-col lg:flex-row" style={{ maxWidth: 1100, margin: '0 auto', gap: 32 }}>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-8 self-start shrink-0" style={{ flex: '0 0 28%' }}>
            <div style={{ background: '#ffffff', borderRadius: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.07)', padding: 24 }}>
              <span
                className="block mb-4 font-bold uppercase"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#8a9bb5' }}
              >
                Categorieën
              </span>
              <div className="space-y-1">
                {faqItems.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToCategory(i)}
                    className="block w-full text-left px-3 py-2.5 rounded-md text-sm transition-all"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      fontWeight: activeCategory === i ? 600 : 400,
                      color: activeCategory === i ? '#ff751f' : '#4a5568',
                      borderLeft: activeCategory === i ? '3px solid #ff751f' : '3px solid transparent',
                      background: activeCategory === i ? 'rgba(255,117,31,0.06)' : 'transparent',
                    }}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              <div style={{ height: 1, background: '#eef0f3', margin: '20px 0' }} />

              <div style={{ background: '#1d3c71', borderRadius: 8, padding: 20 }}>
                <p className="text-white font-semibold text-sm mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Staat je vraag er niet bij?
                </p>
                <a href="tel:+31650694978" className="block">
                  <button
                    className="w-full inline-flex items-center justify-center gap-2 font-semibold text-sm rounded-md transition-colors"
                    style={{ height: 40, background: '#ff751f', color: '#ffffff', border: 'none', cursor: 'pointer' }}
                  >
                    <Phone className="w-4 h-4" />
                    Bel 06 50694978
                  </button>
                </a>
              </div>
            </div>
          </aside>

          {/* Accordion content */}
          <div className="flex-1 min-w-0">
            {faqItems.map((category, catIndex) => (
              <div
                key={catIndex}
                ref={(el) => { sectionRefs.current[catIndex] = el; }}
                style={{ marginTop: catIndex === 0 ? 0 : 56 }}
              >
                {/* Category pill */}
                <div className="flex justify-center mb-6">
                  <span
                    className="inline-block font-bold text-white"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 18,
                      background: '#1d3c71',
                      borderRadius: 30,
                      padding: '10px 32px',
                    }}
                  >
                    {category.category}
                  </span>
                </div>

                {/* Question cards */}
                <div className="space-y-2">
                  {category.questions.map((item, qIndex) => {
                    const key = `${catIndex}-${qIndex}`;
                    const isOpen = openItems[key] || false;
                    return (
                      <div
                        key={qIndex}
                        style={{
                          background: '#ffffff',
                          borderRadius: 8,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                          borderLeft: isOpen ? '3px solid #ff751f' : '3px solid transparent',
                          transition: 'border-color 200ms ease',
                          overflow: 'hidden',
                        }}
                      >
                        <button
                          onClick={() => toggleItem(key)}
                          className="w-full flex items-center justify-between text-left gap-4"
                          style={{ padding: '20px 24px', cursor: 'pointer', background: 'none', border: 'none' }}
                        >
                          <span
                            className="font-semibold"
                            style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#1d3c71', lineHeight: 1.5 }}
                          >
                            {item.q}
                          </span>
                          <ChevronDown
                            className="shrink-0 transition-transform duration-300"
                            style={{
                              width: 18,
                              height: 18,
                              color: '#698db3',
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            }}
                          />
                        </button>
                        <div
                          style={{
                            maxHeight: isOpen ? 500 : 0,
                            opacity: isOpen ? 1 : 0,
                            overflow: 'hidden',
                            transition: 'max-height 300ms ease, opacity 200ms ease',
                          }}
                        >
                          <div style={{ padding: '0 24px 20px 24px' }}>
                            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#4a5568', lineHeight: 1.7 }}>
                              {item.a}
                              {item.link && (
                                <>
                                  {" "}
                                  <Link to={item.link.pad} className="font-semibold underline underline-offset-4" style={{ color: '#1d3c71' }}>
                                    {item.link.tekst}
                                  </Link>
                                </>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA block */}
      <section className="py-16 md:py-20 px-6 md:px-8" style={{ background: '#1d3c71' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px, 3vw, 36px)' }}
          >
            Staat je vraag er niet bij?
          </h2>
          <p className="mb-8" style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, color: 'rgba(255,255,255,0.75)', lineHeight: 1.65 }}>
            Bel ons of stuur een bericht. Wij reageren binnen één werkdag.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="cta" size="lg">
                Contact opnemen
              </Button>
            </Link>
            <a href="tel:+31650694978">
              <button className="btn-outline-white">
                <Phone className="w-4 h-4" />
                06 50694978
              </button>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
};

export default FAQ;
