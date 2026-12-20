import { Link } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import TekstPagina from "@/components/TekstPagina";
import { Button } from "@/components/ui/button";

const registraties = [
  {
    naam: "Federatie TMV",
    tekst: "Register Taxateur motorvoertuigen, registratienummer 33106. Federatie TMV is de beroepsorganisatie voor gecertificeerde register-taxateurs in roerende zaken. Leden zijn gecertificeerd op hun vakgebied en opgenomen in het openbare register.",
    linkTekst: "Bekijk het register van Federatie TMV",
    href: "https://www.federatietmv.nl",
  },
  {
    naam: "Register-Taxateurs VRT",
    tekst: "Register-Taxateur VRT, registratienummer 22-523-M. Register-Taxateurs VRT zijn gebonden aan gedragsregels en vakinhoudelijke normen, en het register kent een klachtenprocedure.",
    linkTekst: "Bekijk het register van VRT",
    href: "https://www.taxateurs-vrt.nl",
  },
  {
    naam: "FEHAC",
    tekst: "Erkend taxateur voor klassieke voertuigen bij de FEHAC, de federatie van historische automobiel- en motorfietsclubs. Een door de FEHAC goedgekeurd taxatierapport wordt door verzekeraars van klassiekers geaccepteerd.",
    linkTekst: "Naar de FEHAC",
    href: "https://www.fehac.nl",
  },
  {
    naam: "Notarieel beëdigd",
    tekst: "Erik Elderson is notarieel beëdigd als taxateur.",
  },
];

const Erkenningen = () => (
  <>
    <PageMeta
      title="Erkenningen en registraties | Automobiel Taxaties"
      description="Erik Elderson is notarieel beëdigd Register Taxateur bij Federatie TMV (33106) en Register-Taxateurs VRT (22-523-M), en erkend FEHAC-taxateur. Controleer zijn inschrijving."
    />
    <TekstPagina
      breadcrumbs={[{ label: "Erkenningen" }]}
      titel="Erkenningen en registraties"
      blokken={[
        {
          alineas: [
            "Een taxatierapport is alleen zo sterk als de taxateur erachter. Daarom staat Erik Elderson ingeschreven bij de registers die eisen stellen aan vakkennis, onafhankelijkheid en werkwijze. Je kunt elke inschrijving zelf controleren.",
          ],
        },
      ]}
    >
      <section className="px-6 lg:px-8 pb-12 md:pb-16" aria-label="Registraties van Erik Elderson">
        <div className="mx-auto grid gap-6 md:grid-cols-2" style={{ maxWidth: 820 }}>
          {registraties.map((registratie) => (
            <article
              key={registratie.naam}
              className="rounded-lg p-6 md:p-7"
              style={{ background: "#f7f8fa", border: "1px solid #e2e8f0" }}
            >
              <h2
                className="mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, lineHeight: 1.25, color: "#1d3c71" }}
              >
                {registratie.naam}
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: "#4a5568" }}>
                {registratie.tekst}
              </p>
              {registratie.href && (
                <a
                  href={registratie.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-sm font-semibold underline underline-offset-4"
                  style={{ color: "#1d3c71" }}
                >
                  {registratie.linkTekst}
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 text-center" style={{ maxWidth: 820 }}>
          <Link
            to="/nieuws/erkend-taxateur-bpm-tegenbewijs"
            className="font-semibold underline underline-offset-4"
            style={{ color: "#1d3c71" }}
          >
            Lees: Wat is een erkend taxateur voor BPM-tegenbewijs?
          </Link>
          <div className="mt-8">
            <Link to="/contact">
              <Button variant="cta" size="lg">Taxatie aanvragen</Button>
            </Link>
          </div>
        </div>
      </section>
    </TekstPagina>
  </>
);

export default Erkenningen;
