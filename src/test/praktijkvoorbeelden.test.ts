import { describe, expect, it } from "vitest";
import { berekenBpmVerschil } from "@/components/PraktijkvoorbeeldBlok";
import { bpmCases } from "@/data/praktijkvoorbeelden";

describe("praktijkvoorbeelden", () => {
  it("berekent het BPM-verschil in euro en afgeronde procenten", () => {
    const opel = bpmCases[0];
    expect(berekenBpmVerschil(opel.bpmKoerslijst, opel.bpmRapport)).toEqual({
      verschil: 1300,
      percentage: 73,
    });
  });
});
