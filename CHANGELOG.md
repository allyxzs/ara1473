# Changelog

## 1.0.0 — 2026-12-18

- First release: ARA 1473 Double Star Splitter, family
  14xx Space, Sky & Frontiers.
- Dawes limit (116/D) and Rayleigh criterion (138/D), effective limit
  weighing seeing and a contrast penalty for unequal magnitudes,
  split / marginal / unresolved verdict with score, magnification,
  exit pupil, limiting magnitude, minimum recommended separation and
  a table for common apertures (60–300 mm).
- CLI: `demo`, `split <double.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:14730 (`/api/health`, `/api/demo`,
  `POST /api/split`) and a trilingual twin-star-reticle page
  (EN default, PT, ES) with a saved language preference and an
  interactive aperture slider.
- Deterministic demo (6 fictional pairs, 127 mm, 2026-12-18) and chart.
