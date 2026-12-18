import { test } from "node:test";
import assert from "node:assert/strict";
import { split, splitMany, dawes, rayleigh, contrastPenalty, ErroDouble } from "../src/doubles.ts";
import { executarDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = { aperture_mm: 127, separation_arcsec: 4.6, magnitudes: [4.2, 4.8], seeing_arcsec: 2.0, focal_mm: 1000, eyepiece_mm: 10 };

test("Dawes 116/D and Rayleigh 138/D", () => {
  assert.ok(Math.abs(dawes(116) - 1) < 1e-9);
  assert.ok(Math.abs(rayleigh(138) - 1) < 1e-9);
  assert.ok(Math.abs(dawes(127) - 0.913) < 0.001);
  assert.ok(rayleigh(127) > dawes(127));
});

test("wide equal pair splits easily; tight pair unresolved", () => {
  assert.equal(split({ ...base, separation_arcsec: 14 }).verdict, "split");
  assert.equal(split({ ...base, separation_arcsec: 14 }).grade, "easy");
  assert.equal(split({ ...base, separation_arcsec: 0.9, seeing_arcsec: 1.4 }).verdict, "unresolved");
  assert.equal(split({ ...base, separation_arcsec: 1.6, seeing_arcsec: 2.0 }).verdict, "marginal");
});

test("seeing dominates when worse than diffraction", () => {
  const r = split({ ...base, separation_arcsec: 2, seeing_arcsec: 4 });
  assert.equal(r.effectiveLimitArcsec, 4);
  assert.ok(r.recommendations.includes("wait-for-better-seeing"));
});

test("unequal magnitudes raise the effective limit (contrast penalty)", () => {
  const equal = split({ ...base, magnitudes: [4, 4], seeing_arcsec: 0.5 });
  const unequal = split({ ...base, magnitudes: [2, 7], seeing_arcsec: 0.5 });
  assert.ok(unequal.effectiveLimitArcsec > equal.effectiveLimitArcsec * 2);
  assert.equal(contrastPenalty(0), 1);
  assert.ok(unequal.recommendations.includes("unequal-pair-glare"));
});

test("magnification, exit pupil and recommended magnification", () => {
  const r = split(base);
  assert.equal(r.magnification, 100);
  assert.equal(r.exitPupilMm, 1.27);
  assert.ok(r.recommendedMagnification >= r.minUsefulMagnification);
  assert.ok(r.recommendedMagnification <= r.maxUsefulMagnification);
  assert.equal(r.maxUsefulMagnification, 254);
  const noEye = split({ apertureMm: 100, separationArcsec: 5, magnitudePrimary: 4, magnitudeSecondary: 5, seeingArcsec: 2 });
  assert.equal(noEye.magnification, null);
  assert.equal(noEye.exitPupilMm, null);
});

test("aperture table covers common apertures, verdict improves with size", () => {
  const r = split({ ...base, separation_arcsec: 1.2, seeing_arcsec: 0.8, magnitudes: [5, 5.2] });
  assert.deepEqual(r.apertureTable.map((x) => x.apertureMm), [60, 80, 100, 127, 150, 200, 254, 300]);
  assert.equal(r.apertureTable[0].verdict, "unresolved");
  assert.equal(r.apertureTable[7].verdict, "split");
  assert.ok(r.minRecommendedSeparationArcsec > r.effectiveLimitArcsec);
});

test("limiting magnitude and companion visibility", () => {
  const r = split({ ...base, magnitudes: [3, 14] });
  assert.ok(Math.abs(r.limitingMagnitude - 13.22) < 0.05);
  assert.equal(r.companionVisible, false);
  assert.ok(r.recommendations.includes("companion-below-limiting-mag"));
});

test("snake_case, camelCase and magnitudes array all accepted", () => {
  const a = split(base);
  const b = split({ apertureMm: 127, separationArcsec: 4.6, magnitudePrimary: 4.2, magnitudeSecondary: 4.8, seeingArcsec: 2, focalMm: 1000, eyepieceMm: 10 });
  assert.deepEqual(a, b);
});

test("validation rejects bad input", () => {
  assert.throws(() => split({ ...base, aperture_mm: 0 }), ErroDouble);
  assert.throws(() => split({ ...base, separation_arcsec: -1 }), ErroDouble);
  assert.throws(() => split({ aperture_mm: 127 }), ErroDouble);
  assert.throws(() => split("nope"), ErroDouble);
  assert.throws(() => split({ ...base, eyepiece_mm: undefined }), ErroDouble);
  assert.throws(() => splitMany({ pairs: [] }), ErroDouble);
});

test("splitMany handles arrays and {pairs}", () => {
  assert.equal(splitMany([base, base]).length, 2);
  assert.equal(splitMany({ pairs: [base] }).length, 1);
});

test("demo is deterministic with all three verdicts present", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.pairs.length, 6);
  assert.equal(a.referenceDate, "2026-12-18");
  assert.ok(a.summary.split >= 2 && a.summary.unresolved >= 1);
  assert.equal(a.summary.split + a.summary.marginal + a.summary.unresolved, 6);
});

test("grafico is deterministic SVG with both limit curves", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("Dawes 116/D") && svg.includes("Rayleigh 138/D"));
  assert.ok(svg.includes("#fca5a5"));
});
