import { useRef } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import LandingHero from "@/components/LandingHero";
import PageMeta from "@/components/PageMeta";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import UspBar from "@/components/UspBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import { berekenBpmVerschil, formatteerBedrag } from "@/components/PraktijkvoorbeeldBlok";
import { Button } from "@/components/ui/button";
import { bpmCases, camperCases, klassiekerCases, wevCases } from "@/data/praktijkvoorbeelden";

const itemListElement = [
  ...bpmCases.map((item) => ({
    naam: item.voertuig,
    beschrijving: `${item.bouwjaar}, ${item.km}. BPM volgens koerslijst ${formatteerBedrag(item.bpmKoerslijst)}, BPM na taxatierapport ${formatteerBedrag(item.bpmRapport)}.`,
  })),
  ...wevCases.map((item) => ({
    naam: item.voertuig,
    beschrijving: `${item.bouwjaar}, ${item.km}. Inkoopwaarde Autotelex ${formatteerBedrag(item.inkoopwaardeAutotelex)}, vastgestelde WEV ${formatteerBedrag(item.wev)}.`,
  })),
  ...klassiekerCases.map((item) => ({
    naam: item.voertuig,
    beschrijving: `${item.bouwjaar}, ${item.km}. Getaxeerde waarde ${formatteerBedrag(item.taxatiewaarde)}, kwaliteitsklasse ${item.kwaliteitsklasse}.`,
  })),
  ...camperCases.map((item) => ({
    naam: item.voertuig,
    beschrijving: `${item.bouwjaar}, ${item.km}. Getaxeerde waarde ${formatteerBedrag(item.taxatiewaarde)}.`,
  })),
].map((item, index) => ({
  "@type": "ListItem",
  position: index + 1,
  name: item.naam,
  description: item.beschrijving,
}));

const VoertuigKop = ({ voertuig, bouwjaar, km }: { voertuig: string; bouwjaar: number; km: string }) => (
  <>
    <h3 className="font-bold text-[17px] mb-1" style={{ color: "#1d3c71" }}>{voertuig}</h3>
    <p className="text-[13px] mb-5" style={{ color: "#6b7280" }}>{bouwjaar} · {km}</p>
  </>
);

const Praktijkvoorbeelden = () => {
  const bpmRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Praktijkvoorbeelden | Automobiel Taxaties"
        description="Echte voorbeelden van BPM-, WEV-, oldtimer- en campertaxaties door registertaxateur Erik Elderson, met bedragen uit de rapporten."
      />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Praktijkvoorbeelden van Automobiel Taxaties",
        url: "https://www.automobieltaxaties.nl/praktijkvoorbeelden",
        numberOfItems: itemListElement.length,
        itemListElement,
      }} />
      <SiteHeader />
      <Breadcrumbs items={[{ label: "Praktijkvoorbeelden" }]} />
      <LandingHero
        subtitle="UIT DE PRAKTIJK"
        title="Praktijkvoorbeelden"
        description="Wat een taxatie in de praktijk oplevert. Echte rapporten van Erik Elderson, zonder klantgegevens."
        ctaText="Bekijk de praktijkvoorbeelden"
        onCtaClick={() => bpmRef.current?.scrollIntoView({ behavior: "smooth" })}
        compact
      />
      <UspBar />

      <section ref={bpmRef} className="py-14 md:py-16 px-6 md:px-8" style={{ background: "#f7f8fa" }}>
        <div className="container-wide">
          <div className="mb-10">
            <p className="uppercase text-[12px] font-semibold tracking-[0.15em] mb-2" style={{ color: "#ff751f" }}>BPM TEGENBEWIJS</p>
            <h2 className="heading-display text-2xl md:text-3xl font-bold" style={{ color: "#1d3c71" }}>BPM tegenbewijs: koerslijst tegenover taxatierapport</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bpmCases.map((item) => {
              const verschil = berekenBpmVerschil(item.bpmKoerslijst, item.bpmRapport);
              return (
                <article key={item.voertuig} className="bg-white rounded-[12px] p-6" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                  <VoertuigKop {...item} />
                  <div className="space-y-3 text-[14px]">
                    <div>
                      <p style={{ color: "#4a5568" }}>BPM volgens koerslijst</p>
                      <p className="font-semibold text-[17px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(item.bpmKoerslijst)}</p>
                    </div>
                    <div>
                      <p style={{ color: "#4a5568" }}>BPM na taxatierapport</p>
                      <p className="font-semibold text-[17px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(item.bpmRapport)}</p>
                    </div>
                  </div>
                  <p className="inline-flex mt-5 px-3 py-1.5 rounded-full text-white text-[13px] font-semibold" style={{ background: "#ff751f" }}>
                    {formatteerBedrag(verschil.verschil)} lager ({verschil.percentage}%)
                  </p>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-[12px] leading-relaxed max-w-4xl" style={{ color: "#6b7280" }}>
            Het verschil is berekend ten opzichte van de koerslijstmethode. Elke auto is anders. De uitkomst hangt af van de staat, schade en kilometerstand die bij de inspectie worden vastgesteld.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-16 px-6 md:px-8 bg-background">
        <div className="container-wide">
          <div className="mb-10 max-w-3xl">
            <p className="uppercase text-[12px] font-semibold tracking-[0.15em] mb-2" style={{ color: "#ff751f" }}>WAARDE IN HET ECONOMISCH VERKEER</p>
            <h2 className="heading-display text-2xl md:text-3xl font-bold mb-4" style={{ color: "#1d3c71" }}>WEV taxatie: verder dan de koerslijst</h2>
            <p className="text-[15px] leading-relaxed" style={{ color: "#4a5568" }}>De waarde in het economisch verkeer volgt uit de inspectie. Die kan boven of onder de koerslijst uitkomen.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {wevCases.map((item) => (
              <article key={item.voertuig} className="rounded-[12px] p-6 md:p-7" style={{ background: "#f7f8fa", border: "1px solid #e2e8f0" }}>
                <VoertuigKop {...item} />
                <div className="grid sm:grid-cols-2 gap-4 mb-5">
                  <div>
                    <p className="text-[13px]" style={{ color: "#4a5568" }}>Inkoopwaarde Autotelex</p>
                    <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(item.inkoopwaardeAutotelex)}</p>
                  </div>
                  <div>
                    <p className="text-[13px]" style={{ color: "#4a5568" }}>Vastgestelde WEV</p>
                    <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(item.wev)}</p>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed" style={{ color: "#4a5568" }}>{item.toelichting}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16 px-6 md:px-8" style={{ background: "#f7f8fa" }}>
        <div className="container-wide">
          <div className="mb-10">
            <p className="uppercase text-[12px] font-semibold tracking-[0.15em] mb-2" style={{ color: "#ff751f" }}>VERZEKERINGSTAXATIE</p>
            <h2 className="heading-display text-2xl md:text-3xl font-bold" style={{ color: "#1d3c71" }}>Oldtimers en klassiekers</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {klassiekerCases.map((item) => (
              <article key={item.voertuig} className="bg-white rounded-[12px] p-6" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                <VoertuigKop {...item} />
                <p className="text-[13px]" style={{ color: "#4a5568" }}>Getaxeerde waarde</p>
                <p className="font-semibold text-[20px] mb-5" style={{ color: "#1d3c71" }}>{formatteerBedrag(item.taxatiewaarde)}</p>
                <span className="inline-flex px-3 py-1.5 rounded-full text-[13px] font-semibold" style={{ background: "#EBF2FB", color: "#1d3c71" }}>
                  Kwaliteitsklasse {item.kwaliteitsklasse}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16 px-6 md:px-8 bg-background">
        <div className="container-wide">
          <div className="mb-10">
            <p className="uppercase text-[12px] font-semibold tracking-[0.15em] mb-2" style={{ color: "#ff751f" }}>VERZEKERINGSTAXATIE</p>
            <h2 className="heading-display text-2xl md:text-3xl font-bold" style={{ color: "#1d3c71" }}>Campers</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {camperCases.map((item) => (
              <article key={item.voertuig} className="rounded-[12px] p-6" style={{ background: "#f7f8fa", border: "1px solid #e2e8f0" }}>
                <VoertuigKop {...item} />
                <p className="text-[13px]" style={{ color: "#4a5568" }}>Getaxeerde waarde</p>
                <p className="font-semibold text-[20px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(item.taxatiewaarde)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-14 px-6 md:px-8" style={{ background: "linear-gradient(135deg, #1d3c71 0%, #2a4f8a 100%)" }}>
        <div className="container-wide text-center">
          <h2 className="heading-display text-2xl md:text-3xl font-bold text-white mb-6">Benieuwd wat een taxatie voor jouw voertuig betekent?</h2>
          <Link to="/contact">
            <Button variant="cta" size="lg">Taxatie aanvragen</Button>
          </Link>
        </div>
      </section>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
};

export default Praktijkvoorbeelden;
