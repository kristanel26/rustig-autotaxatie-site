import PageMeta from "@/components/PageMeta";
import TekstPagina, { type TekstBlok } from "@/components/TekstPagina";

const blokken: TekstBlok[] = [
  {
    alineas: [
      "We doen ons best om elke taxatie zorgvuldig en volgens afspraak uit te voeren. Ben je toch niet tevreden over het rapport of over de manier waarop we je hebben geholpen, dan horen we dat graag. Een klacht helpt ons om ons werk beter te maken.",
    ],
  },
  {
    kop: "Hoe dien je een klacht in?",
    alineas: [
      "Stuur je klacht binnen veertien dagen na ontvangst van het rapport per e-mail naar algemeen@automobieltaxaties.nl. Vermeld je naam, het rapportnummer of kenteken, en beschrijf zo concreet mogelijk wat er volgens jou niet klopt. Stuur gerust stukken mee die je klacht onderbouwen.",
    ],
  },
  {
    kop: "Wat gebeurt er daarna?",
    alineas: [
      "Binnen veertien dagen na ontvangst krijg je een inhoudelijke reactie. Hebben we meer tijd nodig, bijvoorbeeld omdat we het voertuig opnieuw moeten bekijken, dan laten we je dat binnen die termijn weten en noemen we een nieuwe datum. Waar nodig nemen we telefonisch contact met je op om de klacht samen door te nemen.",
    ],
  },
  {
    kop: "Komen we er samen niet uit?",
    alineas: [
      "Een klacht over de beroepsuitoefening van de taxateur kun je ook voorleggen aan het register waarbij Erik Elderson is ingeschreven: Federatie TMV of Register-Taxateurs VRT. Dat gaat volgens de regels van dat register. Voor andere geschillen geldt artikel 13 van onze algemene voorwaarden.",
      "Een klacht schort de betalingsverplichting niet op.",
    ],
  },
];

const Klachtenregeling = () => (
  <>
    <PageMeta
      title="Klachtenregeling | Automobiel Taxaties"
      description="Zo dien je een klacht in over een taxatierapport of de uitvoering van een taxatie bij Automobiel Taxaties. Je krijgt binnen veertien dagen een inhoudelijke reactie."
    />
    <TekstPagina
      breadcrumbs={[{ label: "Klachtenregeling" }]}
      titel="Klachtenregeling"
      blokken={blokken}
    />
  </>
);

export default Klachtenregeling;
