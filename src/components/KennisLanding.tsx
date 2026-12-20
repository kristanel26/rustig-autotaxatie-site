import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import LandingHero from "@/components/LandingHero";
import PageMeta from "@/components/PageMeta";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";

export const KennisSectie = ({ titel, alineas = [], kaartjes = [], children }: {
  titel: string; alineas?: ReactNode[]; kaartjes?: string[]; children?: ReactNode;
}) => (
  <section className="py-12 md:py-16 px-6 md:px-8 bg-white">
    <div className="container-wide">
      <div className="mb-5 h-[3px] w-10" style={{ background: "#ff751f" }} />
      <h2 className="heading-display text-2xl md:text-[32px] font-bold text-primary mb-6">{titel}</h2>
      <div className="max-w-3xl space-y-4 text-[16px] leading-[1.75]" style={{ color: "#4a5568" }}>
        {alineas.map((alinea, i) => <p key={i}>{alinea}</p>)}
      </div>
      {kaartjes.length > 0 && (
        <ul className="grid sm:grid-cols-2 gap-5 mt-7">
          {kaartjes.map((tekst) => (
            <li key={tekst} className="flex gap-3 rounded-xl border border-border bg-white p-6 shadow-sm text-[16px] leading-relaxed text-primary">
              <CheckCircle className="w-5 h-5 shrink-0 mt-1" style={{ color: "#ff751f" }} strokeWidth={2.5} />{tekst}
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  </section>
);

export const KennisLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="font-semibold text-primary underline underline-offset-4">{children}</Link>
);

const KennisLanding = ({ pad, titel, metaTitel, beschrijving, intro, cta, children }: {
  pad: string; titel: string; metaTitel: string; beschrijving: string; intro: string; cta: string; children: ReactNode;
}) => {
  const url = `https://www.automobieltaxaties.nl${pad}`;
  return (
    <div className="min-h-screen bg-background">
      <PageMeta title={metaTitel} description={beschrijving} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`,
        url, name: titel, description: beschrijving, inLanguage: "nl-NL",
        breadcrumb: {
          "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.automobieltaxaties.nl/" },
            { "@type": "ListItem", position: 2, name: titel, item: url },
          ],
        },
      }} />
      <SiteHeader />
      <Breadcrumbs items={[{ label: titel }]} />
      <main>
        <LandingHero compact title={titel} subtitle="" description="" ctaText="Taxatie aanvragen" ctaHref="/contact" onCtaClick={() => {}} showPhoneButton={false} />
        <section className="py-12 md:py-16 px-6 md:px-8 bg-white">
          <div className="container-wide"><p className="max-w-3xl text-[17px] leading-[1.75]" style={{ color: "#4a5568" }}>{intro}</p></div>
        </section>
        {children}
        <section className="py-12 md:py-16 px-6 md:px-8 bg-primary">
          <div className="container-wide text-center">
            <h2 className="heading-display text-2xl md:text-3xl font-bold text-white mb-7">{cta}</h2>
            <Button variant="cta" size="lg" asChild><Link to="/contact">Taxatie aanvragen</Link></Button>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
};

export default KennisLanding;