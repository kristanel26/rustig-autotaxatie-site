import { Link, Navigate, useParams } from "react-router-dom";
import { Phone } from "lucide-react";
import PageMeta from "@/components/PageMeta";
import JsonLd from "@/components/JsonLd";
import TekstPagina from "@/components/TekstPagina";
import { Button } from "@/components/ui/button";
import { vindEigenArtikel } from "@/data/eigenArtikelen";

const EigenArtikel = () => {
  const { slug } = useParams();
  const artikel = vindEigenArtikel(slug);

  if (!artikel) {
    return <Navigate to="/nieuws" replace />;
  }

  return (
    <>
      <PageMeta title={`${artikel.title} | Automobiel Taxaties`} description={artikel.excerpt} />
      {artikel.slug === "wat-is-bpm" && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: "https://www.automobieltaxaties.nl/nieuws/wat-is-bpm",
          name: artikel.title,
          description: artikel.excerpt,
          inLanguage: "nl-NL",
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.automobieltaxaties.nl/" },
              { "@type": "ListItem", position: 2, name: "Nieuws", item: "https://www.automobieltaxaties.nl/nieuws" },
              { "@type": "ListItem", position: 3, name: artikel.title, item: "https://www.automobieltaxaties.nl/nieuws/wat-is-bpm" },
            ],
          },
        }} />
      )}
      <TekstPagina
        breadcrumbs={[{ label: "Nieuws", href: "/nieuws" }, { label: artikel.title }]}
        titel={artikel.title}
        bovenTitel={
          <>
            <time dateTime={artikel.date}>{artikel.dateDisplay}</time> · {artikel.category}
          </>
        }
        notitie={artikel.notitie}
        blokken={artikel.blokken}
      >
        <section className="py-16 md:py-20 px-6 md:px-8" style={{ background: '#1d3c71' }}>
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className="font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(24px, 3vw, 36px)' }}
            >
              Taxatie nodig?
            </h2>
            <p className="mb-8" style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, color: 'rgba(255,255,255,0.75)', lineHeight: 1.65 }}>
              Neem contact op voor een vrijblijvend gesprek of vraag direct een taxatie aan.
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
      </TekstPagina>
    </>
  );
};

export default EigenArtikel;
