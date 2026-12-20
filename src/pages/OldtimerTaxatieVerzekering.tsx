import KennisLanding, { KennisLink, KennisSectie } from "@/components/KennisLanding";
import { formatteerBedrag } from "@/components/PraktijkvoorbeeldBlok";
import { klassiekerCases } from "@/data/praktijkvoorbeelden";

const OldtimerTaxatieVerzekering = () => (
  <KennisLanding
    pad="/oldtimer-taxatie-verzekering"
    metaTitel="Oldtimer taxatie voor verzekering | FEHAC-erkend taxateur"
    beschrijving="Oldtimer laten taxeren voor je verzekering? Erik Elderson is FEHAC-erkend en TMV- en VRT-geregistreerd. Rapport volgens artikel 7:960 BW."
    titel="Oldtimer taxatie voor je verzekering"
    intro="Een oldtimer verzeker je niet op dagwaarde. Wat jouw auto waard is, hangt af van de staat, de originaliteit, de historie en de markt onder liefhebbers. Een taxatierapport legt die waarde vast, zodat je verzekering klopt met wat je auto echt waard is."
    cta="Erik komt naar je toe, door het grootste gedeelte van Nederland."
  >
    <KennisSectie titel="Wat vragen verzekeraars?" alineas={[
      "De meeste oldtimerverzekeraars accepteren alleen een rapport van een erkende taxateur. Vaak vragen ze om een FEHAC-erkende taxateur, en om een verwijzing naar artikel 7:960 BW in het rapport. Dat artikel maakt de getaxeerde waarde bindend zodra de verzekeraar het rapport in de polis opneemt.",
      "Erik Elderson is FEHAC-erkend, notarieel beëdigd en ingeschreven in het TMV-register en het VRT-register. Zijn rapporten voldoen aan wat oldtimerverzekeraars vragen. Je verzekeraar bepaalt zelf hoe lang een rapport geldig blijft, dus check dat in je polisvoorwaarden.",
    ]} />
    <KennisSectie titel="Wat bekijkt Erik bij een oldtimer?" kaartjes={[
      "De algemene staat van carrosserie, interieur en techniek",
      "Roest, lasnaden en eerdere reparaties",
      "Originaliteit: matching numbers, onderdelen en uitvoering",
      "Historie, documentatie en restauratierapporten",
      "De kwaliteitsklasse, van 1 (concoursstaat) tot 5",
    ]}>
      <p className="mt-6 text-[16px] leading-[1.75] text-muted-foreground">Alles wordt vastgelegd in een fotodossier. Zo kan iedereen later zien in welke staat de auto was op het moment van taxatie.</p>
    </KennisSectie>
    <KennisSectie titel="Uit de praktijk">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {klassiekerCases.map((item) => (
          <article key={item.voertuig} className="bg-white rounded-[12px] p-6" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
            <h3 className="font-bold text-[17px] mb-1 text-primary">{item.voertuig}</h3>
            <p className="text-[13px] mb-5 text-muted-foreground">{item.bouwjaar} · {item.km}</p>
            <p className="text-[13px] text-muted-foreground">Getaxeerde waarde</p>
            <p className="font-semibold text-[20px] mb-5 text-primary">{formatteerBedrag(item.taxatiewaarde)}</p>
            <span className="inline-flex px-3 py-1.5 rounded-full text-[13px] font-semibold" style={{ background: "#EBF2FB", color: "#1d3c71" }}>Kwaliteitsklasse {item.kwaliteitsklasse}</span>
          </article>
        ))}
      </div>
      <p className="mt-7"><KennisLink to="/praktijkvoorbeelden">Meer voorbeelden</KennisLink></p>
    </KennisSectie>
  </KennisLanding>
);
export default OldtimerTaxatieVerzekering;
