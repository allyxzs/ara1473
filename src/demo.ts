// demo.ts — deterministic offline demo: 6 fictional double stars
// observed with the same fictional 127 mm telescope, fixed date.
import { split } from "./doubles.ts";
import type { DoubleInput, SplitResult } from "./doubles.ts";

export const DATA_REFERENCIA = "2026-12-18";

export const PARES_DEMO: DoubleInput[] = [
  { name: "Alma Twins", apertureMm: 127, separationArcsec: 14.0, magnitudePrimary: 3.1, magnitudeSecondary: 5.4, seeingArcsec: 2.0, focalMm: 1000, eyepieceMm: 10 },
  { name: "Rosa Pair", apertureMm: 127, separationArcsec: 4.6, magnitudePrimary: 4.2, magnitudeSecondary: 4.8, seeingArcsec: 2.0, focalMm: 1000, eyepieceMm: 10 },
  { name: "Ember Duo", apertureMm: 127, separationArcsec: 2.3, magnitudePrimary: 5.0, magnitudeSecondary: 5.6, seeingArcsec: 1.6, focalMm: 1000, eyepieceMm: 6 },
  { name: "Glare Test", apertureMm: 127, separationArcsec: 3.1, magnitudePrimary: 2.4, magnitudeSecondary: 7.9, seeingArcsec: 1.8, focalMm: 1000, eyepieceMm: 6 },
  { name: "Needle Pair", apertureMm: 127, separationArcsec: 0.9, magnitudePrimary: 6.1, magnitudeSecondary: 6.4, seeingArcsec: 1.4, focalMm: 1000, eyepieceMm: 4 },
  { name: "Wide Meadow", apertureMm: 127, separationArcsec: 34.0, magnitudePrimary: 5.8, magnitudeSecondary: 6.9, seeingArcsec: 2.6, focalMm: 1000, eyepieceMm: 25 },
];

export interface Demo {
  referenceDate: string;
  fictional: true;
  telescope: { apertureMm: number; dawesArcsec: number; rayleighArcsec: number };
  pairs: SplitResult[];
  summary: { split: number; marginal: number; unresolved: number };
}

export function executarDemo(): Demo {
  const pairs = PARES_DEMO.map((p) => split(p));
  return {
    referenceDate: DATA_REFERENCIA, fictional: true,
    telescope: {
      apertureMm: 127,
      dawesArcsec: pairs[0].dawesArcsec,
      rayleighArcsec: pairs[0].rayleighArcsec,
    },
    pairs,
    summary: {
      split: pairs.filter((p) => p.verdict === "split").length,
      marginal: pairs.filter((p) => p.verdict === "marginal").length,
      unresolved: pairs.filter((p) => p.verdict === "unresolved").length,
    },
  };
}

export function relatorioDemo(d: Demo = executarDemo(), titulo = "demo (fictional pairs)"): string {
  const lines = [
    `ARA 1473 Double Star Splitter — ${titulo} (${d.referenceDate})`,
    `Telescope: ${d.telescope.apertureMm} mm · Dawes ${d.telescope.dawesArcsec}" · Rayleigh ${d.telescope.rayleighArcsec}"`,
    `Verdicts: split ${d.summary.split} · marginal ${d.summary.marginal} · unresolved ${d.summary.unresolved}`,
    "",
    "Pairs (separation / effective limit / verdict):",
    ...d.pairs.map((p) =>
      `  ${p.name.padEnd(13)} sep ${String(p.input.separationArcsec).padStart(5)}"  ` +
      `limit ${String(p.effectiveLimitArcsec).padStart(6)}"  ratio ${String(p.ratio).padStart(5)}  ` +
      `score ${String(p.score).padStart(3)}  ${p.verdict.padEnd(10)} ${p.grade}`),
    "",
    "Aperture table for Rosa Pair (4.6\", seeing 2.0\") — Dawes / Rayleigh / verdict:",
    ...d.pairs[1].apertureTable.map((r) =>
      `  ${String(r.apertureMm).padStart(4)} mm  Dawes ${String(r.dawesArcsec).padStart(6)}"  ` +
      `Rayleigh ${String(r.rayleighArcsec).padStart(6)}"  ${r.verdict}`),
    "",
    "Note: fictional pairs and rule-of-thumb limits (Dawes 116/D,",
    "Rayleigh 138/D, contrast penalty for unequal magnitudes).",
    "Real splits also depend on optics, collimation and the observer.",
  ];
  return lines.join("\n") + "\n";
}

export function relatorioSplit(p: SplitResult): string {
  const lines = [
    `ARA 1473 Double Star Splitter — ${p.name}`,
    `Aperture ${p.input.apertureMm} mm · separation ${p.input.separationArcsec}" · ` +
      `magnitudes ${p.input.magnitudePrimary}/${p.input.magnitudeSecondary} (Δ ${p.deltaMag}) · seeing ${p.input.seeingArcsec}"`,
    `Dawes limit ${p.dawesArcsec}" · Rayleigh ${p.rayleighArcsec}" · contrast penalty x${p.contrastPenalty}`,
    `Effective limit ${p.effectiveLimitArcsec}" · min recommended separation ${p.minRecommendedSeparationArcsec}"`,
    `Verdict: ${p.verdict} (${p.grade}) · ratio ${p.ratio} · score ${p.score}/100`,
    `Limiting magnitude ~${p.limitingMagnitude} · companion visible: ${p.companionVisible ? "yes" : "no"}`,
  ];
  if (p.magnification !== null)
    lines.push(`Magnification ${p.magnification}x · exit pupil ${p.exitPupilMm} mm`);
  lines.push(
    `Recommended magnification ~${p.recommendedMagnification}x ` +
    `(useful ${p.minUsefulMagnification}x–${p.maxUsefulMagnification}x, ` +
    `exit pupil ${p.exitPupilAtRecommendedMm} mm at recommended)`,
    `Recommendations: ${p.recommendations.join(", ")}`,
    "",
    "Common apertures (Dawes / Rayleigh / verdict for this pair):",
    ...p.apertureTable.map((r) =>
      `  ${String(r.apertureMm).padStart(4)} mm  ${String(r.dawesArcsec).padStart(6)}"  ` +
      `${String(r.rayleighArcsec).padStart(6)}"  ${r.verdict}`),
  );
  return lines.join("\n") + "\n";
}
