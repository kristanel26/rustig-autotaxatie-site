import { useId, useState } from "react";
import { Link } from "react-router-dom";
import erikInspectie from "@/assets/erik-inspectie-overons.jpg";
import {
  berekenBpmIndicatie,
  BPM_TARIEVEN_2026,
  FORFAITAIRE_TABEL,
  vandaagIso,
  type Brandstof,
  type BpmUitkomst,
} from "@/lib/bpm";

const fuelOptions = [
  { value: "benzine", label: "Benzine" },
  { value: "diesel", label: "Diesel" },
  { value: "hybride", label: "Hybride PHEV" },
  { value: "elektrisch", label: "Volledig elektrisch" },
];

const euro = (bedrag: number) =>
  `€ ${bedrag.toLocaleString("nl-NL", {
    minimumFractionDigits: Number.isInteger(bedrag) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;

const veldKlasse =
  "w-full px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:border-transparent";

const Regel = ({ label, waarde }: { label: string; waarde: string }) => (
  <div className="flex items-baseline justify-between gap-4 text-sm">
    <span style={{ color: "#4a5568" }}>{label}</span>
    <span className="font-semibold whitespace-nowrap" style={{ color: "#1d3c71" }}>{waarde}</span>
  </div>
);

interface BpmCalculatorProps {
  /** Show the advice card on the right (default true) */
  showAdviceCard?: boolean;
  /** Custom advice card content */
  adviceTitle?: string;
  adviceText?: string;
  adviceButtonText?: string;
  adviceImage?: string;
  /** Hoogte van de foto boven de advieskaart in pixels (standaard 220) */
  adviceImageHeight?: number;
}

const BpmCalculator = ({
  showAdviceCard = true,
  adviceTitle = "Twijfel je na de berekening?",
  adviceText = "Wij kijken gratis welke route voor jouw auto het beste onderbouwd is: forfaitaire tabel, koerslijst of taxatierapport.",
  adviceButtonText = "Gratis advies aanvragen",
  adviceImage = erikInspectie,
  adviceImageHeight = 220,
}: BpmCalculatorProps) => {
  const id = useId();
  const [toelating, setToelating] = useState("");
  const [brandstof, setBrandstof] = useState<Brandstof>("benzine");
  const [co2, setCo2] = useState("");
  const [onder3000Km, setOnder3000Km] = useState(false);
  const [rdwDatum, setRdwDatum] = useState("");
  // De uitkomst hoort bij de invoer van het moment van berekenen: elke wijziging wist haar.
  const [uitkomst, setUitkomst] = useState<BpmUitkomst | null>(null);

  const wijzig = <T,>(zet: (waarde: T) => void) => (waarde: T) => {
    zet(waarde);
    setUitkomst(null);
  };
  const elektrisch = brandstof === "elektrisch";

  const bereken = () =>
    setUitkomst(
      berekenBpmIndicatie({
        datumEersteToelating: toelating,
        brandstof,
        co2,
        onder3000Km,
        datumRdwKeuring: rdwDatum,
        vandaag: vandaagIso(),
      }),
    );

  return (
    <div className={`grid ${showAdviceCard ? 'md:grid-cols-2' : ''} gap-8 items-stretch`}>
      <div
        className="rounded-[14px] p-7 bg-white flex-1"
        style={{
          boxShadow: '0 4px 24px rgba(29,60,113,0.10), 0 1px 6px rgba(0,0,0,0.05)',
          border: '1px solid rgba(29,60,113,0.08)',
        }}
      >
        <form
          className="space-y-4"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            bereken();
          }}
        >
          <div>
            <label htmlFor={`${id}-toelating`} className="block text-sm font-medium mb-1.5" style={{ color: '#1a1a1a' }}>Datum eerste toelating</label>
            <input
              id={`${id}-toelating`}
              type="date"
              value={toelating}
              onChange={(e) => wijzig(setToelating)(e.target.value)}
              className={veldKlasse}
            />
          </div>
          <div>
            <label htmlFor={`${id}-brandstof`} className="block text-sm font-medium mb-1.5" style={{ color: '#1a1a1a' }}>Brandstof</label>
            <select
              id={`${id}-brandstof`}
              value={brandstof}
              onChange={(e) => wijzig(setBrandstof)(e.target.value as Brandstof)}
              className={`${veldKlasse} bg-white`}
            >
              {fuelOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-co2`} className="block text-sm font-medium mb-1.5" style={{ color: '#1a1a1a' }}>CO2-uitstoot (g/km) zoals vermeld op het kentekenbewijs, veld V.7</label>
            <input
              id={`${id}-co2`}
              type="number"
              min={0}
              inputMode="numeric"
              value={elektrisch ? "0" : co2}
              disabled={elektrisch}
              onChange={(e) => wijzig(setCo2)(e.target.value)}
              className={`${veldKlasse} disabled:bg-[#f7f8fa] disabled:text-[#698db3]`}
            />
          </div>
          <label className="flex items-start gap-3 text-sm cursor-pointer" style={{ color: '#1a1a1a' }}>
            <input
              type="checkbox"
              checked={onder3000Km}
              onChange={(e) => wijzig(setOnder3000Km)(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ accentColor: '#1d3c71' }}
            />
            Kilometerstand lager dan 3.000 km
          </label>
          <div>
            <label htmlFor={`${id}-rdw`} className="block text-sm font-medium mb-1.5" style={{ color: '#1a1a1a' }}>
              Datum RDW-keuring <span className="font-normal" style={{ color: '#698db3' }}>(optioneel, leeg is vandaag)</span>
            </label>
            <input
              id={`${id}-rdw`}
              type="date"
              value={rdwDatum}
              onChange={(e) => wijzig(setRdwDatum)(e.target.value)}
              className={veldKlasse}
            />
          </div>
          <button type="submit" className="btn-cta w-full text-center">
            Bereken BPM
          </button>
          <div aria-live="polite">
            {uitkomst && uitkomst.ok === false && (
              <p role="alert" className="p-4 rounded-xl text-sm" style={{ background: '#EBF2FB', color: '#1d3c71', border: '1px solid rgba(29,60,113,0.15)' }}>
                {uitkomst.melding}
              </p>
            )}
            {uitkomst && uitkomst.ok === true && (
              <>
              <div data-testid="bpm-uitkomst" className="p-5 rounded-xl" style={{ background: 'rgba(29,60,113,0.04)', border: '1px solid rgba(29,60,113,0.10)' }}>
                {uitkomst.alsNieuw ? (
                  <>
                    <p className="text-sm mb-1" style={{ color: '#698db3' }}>Bruto BPM (tarief {uitkomst.tariefjaar})</p>
                    <p className="heading-display text-[32px] font-bold" style={{ color: '#1a1a1a' }}>{euro(uitkomst.bruto)}</p>
                    {uitkomst.dieseltoeslag > 0 && (
                      <div className="mt-3"><Regel label="Waarvan dieseltoeslag" waarde={euro(uitkomst.dieseltoeslag)} /></div>
                    )}
                    <p className="text-sm mt-3" style={{ color: '#1d3c71', lineHeight: 1.6 }}>
                      Onder 3.000 km kan de Belastingdienst de auto als nieuw beschouwen. Dan geldt geen afschrijving. Vraag ons advies voor jouw situatie.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm mb-1" style={{ color: '#698db3' }}>Indicatie rest-BPM</p>
                    <p className="heading-display text-[32px] font-bold" style={{ color: '#1a1a1a' }}>{euro(uitkomst.restBpm!)}</p>
                    <div className="mt-4 pt-4 space-y-2" style={{ borderTop: '1px solid rgba(29,60,113,0.10)' }}>
                      <Regel label={`Bruto BPM (tarief ${uitkomst.tariefjaar})`} waarde={euro(uitkomst.bruto)} />
                      <Regel label="Waarvan dieseltoeslag" waarde={euro(uitkomst.dieseltoeslag)} />
                      <Regel label="Gebruiksduur" waarde={`${uitkomst.maanden} ${uitkomst.maanden === 1 ? "maand" : "maanden"}`} />
                      <Regel
                        label="Afschrijving volgens de forfaitaire tabel"
                        waarde={`${uitkomst.afschrijvingPercentage!.toLocaleString("nl-NL", { maximumFractionDigits: 2 })}%`}
                      />
                    </div>
                  </>
                )}
              </div>
              <p className="text-xs mt-2" style={{ color: '#698db3', lineHeight: 1.6 }}>
                Gerekend met het BPM-tarief {uitkomst.tariefjaar}. Bron:{" "}
                <a href={uitkomst.tariefBron} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: '#1d3c71' }}>
                  {uitkomst.tariefjaar === 2026 ? "Belastingdienst" : "Staatscourant 2026, 41510"}
                </a>
              </p>
              </>
            )}
          </div>
          <p className="text-xs" style={{ color: '#698db3', lineHeight: 1.6 }}>
            Indicatie op basis van het BPM-tarief 2026 of 2027, afhankelijk van de berekendatum en de forfaitaire tabel van de Belastingdienst. Bij een koerslijst of taxatierapport kan de uitkomst anders zijn, en in sommige gevallen mag met een historisch tarief worden gerekend. Deze calculator is niet geschikt voor bestelauto's, motoren en campers. Aan deze indicatie kunnen geen rechten worden ontleend.{" "}
            Bronnen:{" "}
            <a href={BPM_TARIEVEN_2026.bron} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: '#1d3c71' }}>BPM-tarief personenauto</a>{" "}
            en{" "}
            <a href={FORFAITAIRE_TABEL.bron} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: '#1d3c71' }}>forfaitaire tabel</a>{" "}
            (Belastingdienst).
          </p>
        </form>
      </div>

      {showAdviceCard && (
        <div
          className="rounded-[14px] overflow-hidden flex flex-col self-stretch"
          style={{ boxShadow: '0 4px 24px rgba(29,60,113,0.12)' }}
        >
          <div className="w-full overflow-hidden flex-shrink-0" style={{ height: adviceImageHeight }}>
            <img
              src={adviceImage}
              alt="Erik Elderson fotografeert een auto tijdens taxatie"
              className="w-full h-full object-cover"
              style={{ objectPosition: '70% 20%' }}
            />
          </div>
          <div className="flex-1 flex flex-col justify-center" style={{ background: '#1d3c71', padding: '28px 28px 32px' }}>
            <h3 className="heading-display text-xl font-bold mb-3" style={{ color: '#ffffff', lineHeight: 1.3 }}>
              {adviceTitle}
            </h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.82)', lineHeight: 1.70 }} className="mb-5">
              {adviceText}
            </p>
            <Link to="/contact" className="self-start">
              <button
                className="inline-flex items-center justify-center font-semibold text-white text-sm rounded-md transition-colors"
                style={{
                  height: 46,
                  padding: '0 24px',
                  background: '#ff751f',
                  boxShadow: '0 3px 12px rgba(255,117,31,0.35)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#e8651a')}
                onMouseLeave={(e) => (e.currentTarget.style.background = '#ff751f')}
              >
                {adviceButtonText}
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default BpmCalculator;
