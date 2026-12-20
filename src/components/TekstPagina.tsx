import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/Breadcrumbs";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";

export interface TekstBlok {
  kop?: string;
  alineas: string[];
  opsomming?: string[];
  naOpsomming?: string[];
  links?: { tekst: string; pad: string }[];
}

const alineaMetLinks = (tekst: string, links: TekstBlok["links"]): ReactNode => {
  if (!links?.length) return tekst;
  const match = links.map((link) => ({ ...link, index: tekst.indexOf(link.tekst) }))
    .filter((link) => link.index >= 0).sort((a, b) => a.index - b.index)[0];
  if (!match) return tekst;
  return <>{tekst.slice(0, match.index)}<Link to={match.pad} className="font-semibold text-primary underline underline-offset-4">{match.tekst}</Link>{alineaMetLinks(tekst.slice(match.index + match.tekst.length), links)}</>;
};

interface TekstPaginaProps {
  breadcrumbs: BreadcrumbItem[];
  titel: string;
  bovenTitel?: ReactNode;
  onderTitel?: ReactNode;
  notitie?: string;
  blokken: TekstBlok[];
  children?: ReactNode;
}

const TekstPagina = ({ breadcrumbs, titel, bovenTitel, onderTitel, notitie, blokken, children }: TekstPaginaProps) => (
  <div className="min-h-screen bg-white">
    <SiteHeader />
    <Breadcrumbs items={breadcrumbs} />

    <header className="px-6 lg:px-8 pt-10 pb-8 md:pt-14 md:pb-10" style={{ background: '#f7f8fa', borderBottom: '1px solid #e2e8f0' }}>
      <div className="mx-auto" style={{ maxWidth: 820 }}>
        <div style={{ width: 32, height: 2, background: '#ff751f', marginBottom: 14 }} />
        {bovenTitel && (
          <p className="mb-3" style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#698db3' }}>
            {bovenTitel}
          </p>
        )}
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 700, lineHeight: 1.15, color: '#1d3c71' }}>
          {titel}
        </h1>
        {onderTitel && (
          <p className="mt-3" style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#6b7280' }}>
            {onderTitel}
          </p>
        )}
      </div>
    </header>

    <main className="px-6 lg:px-8 py-12 md:py-16">
      <div className="mx-auto" style={{ maxWidth: 820 }}>
        {notitie && (
          <div
            className="mb-10 rounded-lg"
            style={{ background: '#f1f3f5', border: '1px solid #e2e8f0', padding: '16px 20px', fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.65, color: '#4a5568' }}
          >
            {notitie}
          </div>
        )}
        {blokken.map((blok, i) => (
          <section key={i} className={i === 0 ? "" : "mt-10"}>
            {blok.kop && (
              <h2 className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(21px, 2.4vw, 26px)', fontWeight: 700, lineHeight: 1.25, color: '#1d3c71' }}>
                {blok.kop}
              </h2>
            )}
            {blok.alineas.map((alinea, j) => (
              <p key={j} className={j === 0 ? "" : "mt-4"} style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, lineHeight: 1.75, color: '#4a5568' }}>
                {alineaMetLinks(alinea, blok.links)}
              </p>
            ))}
            {blok.opsomming && (
              <ol className="mt-4 list-decimal pl-6 space-y-3 text-[16px] leading-[1.75] text-muted-foreground">
                {blok.opsomming.map((tekst) => <li key={tekst}>{tekst}</li>)}
              </ol>
            )}
            {blok.naOpsomming?.map((alinea, j) => (
              <p key={j} className="mt-4 text-[16px] leading-[1.75] text-muted-foreground">{alineaMetLinks(alinea, blok.links)}</p>
            ))}
          </section>
        ))}
      </div>
    </main>

    {children}

    <SiteFooter />
    <WhatsAppButton />
  </div>
);

export default TekstPagina;
