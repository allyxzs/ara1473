// doubles.ts — core of ARA 1473 Double Star Splitter.
// Double-star separation vs. telescope resolution: Dawes limit
// (116/D), Rayleigh criterion (138/D, D in mm, result in arcseconds),
// seeing, magnitude-difference contrast penalty, magnification and
// exit pupil. Pure, offline, zero dependencies. It reasons only over
// the numbers you give it — no catalog, no ephemeris, no network.

export class ErroDouble extends Error {}

export interface DoubleInput {
  name?: string;
  apertureMm: number;
  separationArcsec: number;
  magnitudePrimary: number;
  magnitudeSecondary: number;
  seeingArcsec: number;
  focalMm?: number;
  eyepieceMm?: number;
}

export type Verdict = "split" | "marginal" | "unresolved";

export interface ApertureRow {
  apertureMm: number;
  dawesArcsec: number;
  rayleighArcsec: number;
  verdict: Verdict;
}

export interface SplitResult {
  name: string;
  input: Required<Omit<DoubleInput, "name" | "focalMm" | "eyepieceMm">> & {
    focalMm: number | null;
    eyepieceMm: number | null;
  };
  dawesArcsec: number;
  rayleighArcsec: number;
  deltaMag: number;
  contrastPenalty: number;
  effectiveLimitArcsec: number;
  minRecommendedSeparationArcsec: number;
  ratio: number;
  score: number;
  verdict: Verdict;
  grade: "easy" | "clean" | "marginal" | "unresolved";
  limitingMagnitude: number;
  companionVisible: boolean;
  magnification: number | null;
  exitPupilMm: number | null;
  recommendedMagnification: number;
  maxUsefulMagnification: number;
  minUsefulMagnification: number;
  exitPupilAtRecommendedMm: number;
  apertureTable: ApertureRow[];
  recommendations: string[];
}

export const COMMON_APERTURES_MM = [60, 80, 100, 127, 150, 200, 254, 300];

const r2 = (v: number) => Math.round(v * 100) / 100;
const r3 = (v: number) => Math.round(v * 1000) / 1000;

export const dawes = (apertureMm: number) => 116 / apertureMm;
export const rayleigh = (apertureMm: number) => 138 / apertureMm;
// Heuristic contrast penalty: a fainter companion buried in the
// primary's diffraction rings needs a wider gap. Documented as a
// rule of thumb, not a physical law.
export const contrastPenalty = (deltaMag: number) =>
  1 + 0.45 * Math.max(0, deltaMag);

function verdictFor(separation: number, effectiveLimit: number): {
  verdict: Verdict; grade: SplitResult["grade"]; ratio: number;
} {
  const ratio = separation / effectiveLimit;
  if (ratio >= 1.8) return { verdict: "split", grade: "easy", ratio };
  if (ratio >= 1.0) return { verdict: "split", grade: "clean", ratio };
  if (ratio >= 0.65) return { verdict: "marginal", grade: "marginal", ratio };
  return { verdict: "unresolved", grade: "unresolved", ratio };
}

function num(v: unknown, field: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroDouble(`${field} must be a finite number`);
  return v;
}
function range(v: number, lo: number, hi: number, field: string): number {
  if (v < lo || v > hi) throw new ErroDouble(`${field} must be between ${lo} and ${hi}`);
  return v;
}

/** Accept camelCase and snake_case (aperture_mm, magnitudes:[m1,m2], …). */
export function normalizeInput(raw: unknown): DoubleInput {
  if (!raw || typeof raw !== "object" || Array.isArray(raw))
    throw new ErroDouble("input must be a JSON object");
  const o = raw as Record<string, unknown>;
  const pick = (...keys: string[]) => keys.map((k) => o[k]).find((v) => v !== undefined);
  const mags = pick("magnitudes", "mags");
  let m1 = pick("magnitudePrimary", "magnitude_primary", "mag1", "primaryMag");
  let m2 = pick("magnitudeSecondary", "magnitude_secondary", "mag2", "secondaryMag");
  if (Array.isArray(mags)) { m1 = mags[0]; m2 = mags[1]; }
  const focal = pick("focalMm", "focal_mm");
  const eyepiece = pick("eyepieceMm", "eyepiece_mm");
  const input: DoubleInput = {
    name: typeof o.name === "string" && o.name.trim() ? o.name.trim().slice(0, 80) : undefined,
    apertureMm: range(num(pick("apertureMm", "aperture_mm", "aperture"), "aperture_mm"), 20, 2000, "aperture_mm"),
    separationArcsec: range(num(pick("separationArcsec", "separation_arcsec", "separation"), "separation_arcsec"), 0.05, 3600, "separation_arcsec"),
    magnitudePrimary: range(num(m1, "magnitude_primary"), -2, 25, "magnitude_primary"),
    magnitudeSecondary: range(num(m2, "magnitude_secondary"), -2, 25, "magnitude_secondary"),
    seeingArcsec: range(num(pick("seeingArcsec", "seeing_arcsec", "seeing") ?? 2, "seeing_arcsec"), 0.2, 15, "seeing_arcsec"),
  };
  if (focal !== undefined) input.focalMm = range(num(focal, "focal_mm"), 50, 20000, "focal_mm");
  if (eyepiece !== undefined) input.eyepieceMm = range(num(eyepiece, "eyepiece_mm"), 1, 100, "eyepiece_mm");
  if ((input.focalMm === undefined) !== (input.eyepieceMm === undefined))
    throw new ErroDouble("focal_mm and eyepiece_mm must be given together");
  return input;
}

export function split(raw: unknown): SplitResult {
  const inp = normalizeInput(raw);
  const D = inp.apertureMm;
  const deltaMag = Math.abs(inp.magnitudeSecondary - inp.magnitudePrimary);
  const penalty = contrastPenalty(deltaMag);
  const daw = dawes(D), ray = rayleigh(D);
  // Seeing blurs both stars; the harder of diffraction (with the
  // contrast penalty) and seeing sets the effective limit.
  const effective = Math.max(daw * penalty, inp.seeingArcsec);
  const { verdict, grade, ratio } = verdictFor(inp.separationArcsec, effective);
  const minRecommended = effective * 1.15;
  const limitingMagnitude = 2.7 + 5 * Math.log10(D);
  const fainter = Math.max(inp.magnitudePrimary, inp.magnitudeSecondary);
  const magnification = inp.focalMm && inp.eyepieceMm ? inp.focalMm / inp.eyepieceMm : null;
  const maxUseful = 2 * D;            // ~50x per inch rule
  const minUseful = D / 7;            // 7 mm exit pupil
  // Magnification that makes the pair span ~180 arcsec apparent,
  // clamped to the useful range of the aperture.
  const recommended = Math.min(maxUseful, Math.max(minUseful, 180 / inp.separationArcsec));
  const score = Math.round(100 / (1 + Math.exp(-2.2 * (ratio - 1))));
  const recommendations: string[] = [];
  if (verdict === "unresolved" && inp.seeingArcsec > daw * penalty)
    recommendations.push("wait-for-better-seeing");
  if (verdict === "unresolved" && daw * penalty >= inp.seeingArcsec)
    recommendations.push("larger-aperture-needed");
  if (verdict === "marginal") recommendations.push("try-higher-magnification");
  if (deltaMag >= 2.5) recommendations.push("unequal-pair-glare");
  if (fainter > limitingMagnitude) recommendations.push("companion-below-limiting-mag");
  if (magnification !== null && magnification > maxUseful)
    recommendations.push("magnification-above-useful-max");
  if (magnification !== null && magnification < recommended * 0.6)
    recommendations.push("increase-magnification");
  if (verdict === "split" && grade === "easy") recommendations.push("easy-target-low-power");
  if (recommendations.length === 0) recommendations.push("good-conditions-go-observe");

  return {
    name: inp.name ?? "Unnamed pair",
    input: {
      apertureMm: D, separationArcsec: inp.separationArcsec,
      magnitudePrimary: inp.magnitudePrimary, magnitudeSecondary: inp.magnitudeSecondary,
      seeingArcsec: inp.seeingArcsec,
      focalMm: inp.focalMm ?? null, eyepieceMm: inp.eyepieceMm ?? null,
    },
    dawesArcsec: r3(daw), rayleighArcsec: r3(ray),
    deltaMag: r2(deltaMag), contrastPenalty: r2(penalty),
    effectiveLimitArcsec: r3(effective),
    minRecommendedSeparationArcsec: r3(minRecommended),
    ratio: r2(ratio), score, verdict, grade,
    limitingMagnitude: r2(limitingMagnitude),
    companionVisible: fainter <= limitingMagnitude,
    magnification: magnification === null ? null : r2(magnification),
    exitPupilMm: magnification === null ? null : r2(D / magnification),
    recommendedMagnification: Math.round(recommended),
    maxUsefulMagnification: Math.round(maxUseful),
    minUsefulMagnification: r2(minUseful),
    exitPupilAtRecommendedMm: r2(D / recommended),
    apertureTable: COMMON_APERTURES_MM.map((a) => ({
      apertureMm: a,
      dawesArcsec: r3(dawes(a)),
      rayleighArcsec: r3(rayleigh(a)),
      verdict: verdictFor(inp.separationArcsec,
        Math.max(dawes(a) * penalty, inp.seeingArcsec)).verdict,
    })),
    recommendations,
  };
}

export function splitMany(raw: unknown): SplitResult[] {
  const list = Array.isArray(raw) ? raw
    : raw && typeof raw === "object" && Array.isArray((raw as any).pairs)
      ? (raw as any).pairs : null;
  if (!list) throw new ErroDouble('expected a pair object, an array, or {"pairs":[...]}');
  if (list.length === 0 || list.length > 100)
    throw new ErroDouble("pairs must contain 1..100 items");
  return list.map((p) => split(p));
}
