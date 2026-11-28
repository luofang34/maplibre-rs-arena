# MapLibre Rust Arena — Web WebGPU Interleaved ABBA Report

- **Generated At**: `2026-11-28T19:18:04.556Z`
- **Adapter**: `apple metal-3`
- **Rounds**: `3` × `240` frames/flight (fresh BrowserContext per cold run)

## 1. WASM Bundle Sizes

| Artifact | Raw (KiB) | Gzip-9 (KiB) |
| :--- | ---: | ---: |
| `mln-webgpu` | 4048.7 | 1496.4 |
| `mln-shaper` | 1292.9 | 544.4 |
| `mln-webgl2` | 3941.1 | 1466.5 |
| `exp-st` | 2680.3 | 983.1 |
| `exp-st-worker` | 1683.9 | 652.8 |
| `exp-webgl2` | 4005.8 | 1488.8 |
| `exp-mt` | 3534.2 | 1360.3 |

## 2. Scenario Matrix (Medians Across Interleaved Rounds)

| Scenario | Engine | Cold E2E (ms) | Warm (ms) | CPU Mean (ms) | CPU P95 (ms) | CPU P99 (ms) | >11.1ms % | Draws | WASM Peak (MiB) | GPU Peak (MiB) | Idle Submits |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| S1 | `mln-webgpu` | 670.0 | 118.5 | 1.68 | 2.90 | 4.01 | 0.0% | 307 | 44.3 | 46.4 | 0 |
| S1 | `exp-st` | 633.8 | 115.7 | 1.31 | 3.08 | 3.93 | 0.0% | 225 | 47.6 | 44.1 | 0 |
| S1 | `exp-mt` | 802.9 | 197.1 | 1.09 | 2.24 | 3.25 | 0.0% | 221 | 62.1 | 42.2 | 0 |
| S2 | `mln-webgpu` | 704.8 | 206.1 | 2.10 | 3.86 | 6.24 | 0.0% | 381 | 70.2 | 57.0 | 1 |
| S2 | `exp-st` | 576.4 | 109.1 | 1.59 | 3.35 | 4.74 | 0.0% | 219 | 69.5 | 50.5 | 0 |
| S2 | `exp-mt` | 564.1 | 131.4 | 1.27 | 2.48 | 3.04 | 0.0% | 220 | 80.8 | 46.5 | 0 |
| S3 | `mln-webgpu` | 493.3 | 97.5 | 3.48 | 5.86 | 8.70 | 0.0% | 623 | 62.3 | 41.1 | 1 |
| S3 | `exp-st` | 479.8 | 92.3 | 1.37 | 2.76 | 3.71 | 0.0% | 211 | 33.5 | 40.1 | 0 |
| S3 | `exp-mt` | 475.0 | 149.1 | 1.17 | 2.07 | 2.47 | 0.0% | 210 | 52.5 | 39.6 | 0 |
| S4 | `mln-webgpu` | 771.3 | 118.0 | 0.64 | 1.25 | 1.84 | 0.0% | 59 | 32.1 | 22.1 | 18 |
| S4 | `exp-st` | 718.9 | 67.3 | 0.78 | 1.43 | 1.93 | 0.0% | 26 | 24.4 | 19.9 | 0 |
| S4 | `exp-mt` | 872.3 | 71.4 | 0.68 | 1.24 | 1.81 | 0.0% | 27 | 40.5 | 19.1 | 0 |
| S5 | `mln-webgpu` | 3867.0 | 186.2 | 1.41 | 2.09 | 2.86 | 0.0% | 179 | 77.5 | 63.2 | 48 |
| S5 | `exp-st` | 1483.0 | 167.4 | 2.25 | 4.42 | 5.25 | 0.0% | 54 | 36.5 | 49.2 | 68 |
| S5 | `exp-mt` | 2324.2 | 171.8 | 1.86 | 3.88 | 4.50 | 0.0% | 54 | 60.3 | 48.9 | 17 |
| S6 | `mln-webgpu` | 369.2 | 53.2 | 0.44 | 0.83 | 1.25 | 0.0% | 46 | 5.6 | 23.1 | 0 |
| S6 | `exp-st` | 417.0 | 68.8 | 0.64 | 1.13 | 2.23 | 0.0% | 40 | 11.5 | 21.4 | 0 |
| S6 | `exp-mt` | 311.1 | 74.1 | 0.54 | 0.91 | 1.94 | 0.0% | 40 | 28.3 | 21.4 | 0 |
| S7 | `mln-webgpu` | Unsupported | — | — | — | — | — | — | — | — | — |
| S7 | `exp-st` | 1283.5 | 181.9 | 2.13 | 3.48 | 5.14 | 0.0% | 88 | 41.1 | 42.9 | 0 |
| S7 | `exp-mt` | 1231.6 | 191.0 | 1.86 | 3.04 | 4.87 | 0.0% | 87 | 63.8 | 40.9 | 0 |
| S8 | `mln-webgpu` | 593.8 | 108.0 | 0.85 | 1.97 | 3.48 | 0.0% | 117 | 49.8 | 49.3 | 18 |
| S8 | `exp-st` | 633.3 | 132.9 | 1.23 | 2.77 | 3.67 | 0.0% | 97 | 49.4 | 43.0 | 0 |
| S8 | `exp-mt` | 699.3 | 194.7 | 0.98 | 2.22 | 3.42 | 0.0% | 90 | 61.7 | 43.0 | 0 |

> **Methodology Notes:** In **S6**, `mln-webgpu` has no `setGeoJsonData` mutation binding (`stepDynamicStress` is a no-op, rendering 0 animated sensors vs 900 animated sensors updated per frame in `exp-st`/`exp-mt`). In **S7**, XR dual-eye stereo rendering is not implemented in `mln-webgpu`.

## 3. Deterministic Output-Parity Gate (PASS)

| Scenario | Kind | Engine | Baseline | Draws | Delta% | SSIM | Diff% | Status |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| S1 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 375 / 375 | 0.00% | 1.0000 | 0.00% | PASS |
| S1 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 375 / 375 | 0.00% | 0.9211 | 2.40% | PASS |
| S1 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 375 / 484 | -22.52% | 0.8425 | 6.35% | PASS |
| S1 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 375 / 484 | -22.52% | 0.8425 | 6.35% | PASS |
| S1 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 375 / 484 | -22.52% | 0.9161 | 4.06% | PASS |
| S2 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 271 / 271 | 0.00% | 1.0000 | 0.00% | PASS |
| S2 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 263 / 271 | -2.95% | 0.9946 | 0.00% | PASS |
| S2 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7699 | 8.76% | PASS |
| S2 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7699 | 8.76% | PASS |
| S2 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 263 / 337 | -21.96% | 0.7626 | 8.88% | PASS |
| S3 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 239 / 239 | 0.00% | 1.0000 | 0.00% | PASS |
| S3 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 239 / 239 | 0.00% | 0.9829 | 0.43% | PASS |
| S3 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 239 / 475 | -49.68% | 0.8525 | 6.51% | PASS |
| S3 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 239 / 475 | -49.68% | 0.8525 | 6.51% | PASS |
| S3 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 239 / 475 | -49.68% | 0.8563 | 6.32% | PASS |
| S4 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 46 / 46 | 0.00% | 1.0000 | 0.00% | PASS |
| S4 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 46 / 46 | 0.00% | 0.9986 | 0.02% | PASS |
| S4 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 46 / 84 | -45.24% | 0.9717 | 1.62% | PASS |
| S4 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 46 / 84 | -45.24% | 0.9717 | 1.62% | PASS |
| S4 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 46 / 84 | -45.24% | 0.9706 | 1.68% | PASS |
| S5 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 63 / 63 | 0.00% | 0.9996 | 0.00% | PASS |
| S5 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 62 / 63 | -1.59% | 0.9428 | 3.56% | PASS |
| S5 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 63 / 367 | -82.83% | — | — | PASS |
| S5 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 63 / 367 | -82.83% | — | — | PASS |
| S5 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 62 / 367 | -83.11% | — | — | PASS |
| S6 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 51 / 51 | 0.00% | 1.0000 | 0.00% | PASS |
| S6 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 51 / 51 | 0.00% | 0.9799 | 0.00% | PASS |
| S6 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 51 / 61 | -16.39% | — | — | PASS |
| S6 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 51 / 61 | -16.39% | — | — | PASS |
| S6 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 51 / 61 | -16.39% | — | — | PASS |
| S7 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 66 / 66 | 0.00% | 1.0000 | 0.00% | PASS |
| S7 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 65 / 66 | -1.51% | 0.9865 | 0.66% | PASS |
| S8 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 422 / 422 | 0.00% | 0.9923 | 0.43% | PASS |
| S8 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 422 / 422 | 0.00% | 0.9464 | 2.58% | PASS |
| S8 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 422 / 465 | -9.25% | 0.8384 | 7.77% | PASS |
| S8 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 422 / 465 | -9.25% | 0.8364 | 7.88% | PASS |
| S8 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 422 / 465 | -9.25% | 0.8670 | 6.47% | PASS |
