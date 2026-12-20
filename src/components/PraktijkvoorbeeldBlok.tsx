import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { BpmCase, CamperCase, KlassiekerCase, WevCase } from "@/data/praktijkvoorbeelden";

export const formatteerBedrag = (bedrag: number) => new Intl.NumberFormat("nl-NL", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
}).format(bedrag);

export const berekenBpmVerschil = (bpmKoerslijst: number, bpmRapport: number) => {
  const verschil = bpmKoerslijst - bpmRapport;
  return {
    verschil,
    percentage: Math.round((verschil / bpmKoerslijst) * 100),
  };
};

type PraktijkvoorbeeldBlokProps =
  | { type: "bpm"; voorbeeld: BpmCase }
  | { type: "wev"; voorbeeld: WevCase }
  | { type: "klassieker"; voorbeeld: KlassiekerCase }
  | { type: "camper"; voorbeeld: CamperCase };

const PraktijkvoorbeeldBlok = (props: PraktijkvoorbeeldBlokProps) => {
  const { voorbeeld } = props;
  const bpmVerschil = props.type === "bpm"
    ? berekenBpmVerschil(props.voorbeeld.bpmKoerslijst, props.voorbeeld.bpmRapport)
    : null;

  return (
    <section className="px-6 md:px-8 bg-background" style={{ paddingTop: 56, paddingBottom: 56 }} aria-label={`Praktijkvoorbeeld ${voorbeeld.voertuig}`}>
      <div className="container-wide">
        <article className="max-w-[760px] mx-auto rounded-[12px] p-6 md:p-8" style={{ background: "#EBF2FB", boxShadow: "0 4px 20px rgba(29,60,113,0.08)" }}>
          <p className="uppercase font-semibold mb-3" style={{ color: "#ff751f", fontSize: 12, letterSpacing: "0.15em" }}>UIT DE PRAKTIJK</p>
          <h2 className="font-bold text-[20px] mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#1d3c71" }}>{voorbeeld.voertuig}</h2>
          <p className="text-[13px] mb-6" style={{ color: "#4a5568" }}>{voorbeeld.bouwjaar} · {voorbeeld.km}</p>

          {props.type === "bpm" && bpmVerschil && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-[13px]" style={{ color: "#4a5568" }}>BPM volgens koerslijst</p>
                  <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(props.voorbeeld.bpmKoerslijst)}</p>
                </div>
                <div>
                  <p className="text-[13px]" style={{ color: "#4a5568" }}>BPM na taxatierapport</p>
                  <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(props.voorbeeld.bpmRapport)}</p>
                </div>
              </div>
              <p className="inline-flex mt-5 px-3 py-1.5 rounded-full text-white text-[13px] font-semibold" style={{ background: "#ff751f" }}>
                {formatteerBedrag(bpmVerschil.verschil)} lager ({bpmVerschil.percentage}%)
              </p>
            </>
          )}

          {props.type === "wev" && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-[13px]" style={{ color: "#4a5568" }}>Inkoopwaarde Autotelex</p>
                  <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(props.voorbeeld.inkoopwaardeAutotelex)}</p>
                </div>
                <div>
                  <p className="text-[13px]" style={{ color: "#4a5568" }}>Vastgestelde WEV</p>
                  <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(props.voorbeeld.wev)}</p>
                </div>
              </div>
              <p className="mt-5 text-[14px] leading-relaxed" style={{ color: "#4a5568" }}>{props.voorbeeld.toelichting}</p>
            </>
          )}

          {props.type === "klassieker" && (
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <p className="text-[13px]" style={{ color: "#4a5568" }}>Getaxeerde waarde</p>
                <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(props.voorbeeld.taxatiewaarde)}</p>
              </div>
              <span className="px-3 py-1.5 rounded-full text-[13px] font-semibold" style={{ background: "#ffffff", color: "#1d3c71" }}>
                Kwaliteitsklasse {props.voorbeeld.kwaliteitsklasse}
              </span>
            </div>
          )}

          {props.type === "camper" && (
            <div>
              <p className="text-[13px]" style={{ color: "#4a5568" }}>Getaxeerde waarde</p>
              <p className="font-semibold text-[18px]" style={{ color: "#1d3c71" }}>{formatteerBedrag(props.voorbeeld.taxatiewaarde)}</p>
            </div>
          )}

          <Link to="/praktijkvoorbeelden" className="inline-flex items-center mt-6 text-[14px] font-semibold hover:underline underline-offset-4" style={{ color: "#1d3c71" }}>
            Bekijk meer praktijkvoorbeelden
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </article>
      </div>
    </section>
  );
};

export default PraktijkvoorbeeldBlok;
