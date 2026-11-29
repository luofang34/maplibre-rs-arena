# MapLibre Rust Arena — Web WebGPU Interleaved ABBA Report

- **Generated At**: `2026-11-29T16:01:06.186Z`
- **Adapter**: `apple metal-3`
- **Rounds**: `3` × `240` frames/flight (fresh BrowserContext per cold run)

## 1. WASM Bundle Sizes

| Artifact | Raw (KiB) | Gzip-9 (KiB) |
| :--- | ---: | ---: |
| `mln-webgpu` | 4204.4 | 1576.4 |
| `mln-shaper` | 1292.9 | 544.3 |
| `mln-webgl2` | 4108.3 | 1548.0 |
| `exp-st` | 2700.8 | 991.6 |
| `exp-st-worker` | 1686.4 | 653.5 |
| `exp-webgl2` | 4026.5 | 1496.7 |
| `exp-mt` | 3566.4 | 1372.6 |

## 2. Scenario Matrix (Medians Across Interleaved Rounds)

| Scenario | Engine | Cold E2E (ms) | Warm (ms) | CPU Mean (ms) | CPU P95 (ms) | CPU P99 (ms) | >11.1ms % | Draws | WASM Peak (MiB) | GPU Peak (MiB) | Idle Submits |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| S1 | `mln-webgpu` | 2511.6 | 113.8 | 1.63 | 2.58 | 3.42 | 0.0% | 320 | 30.2 | 36.0 | 0 |
| S1 | `exp-st` | 1697.5 | 122.0 | 1.16 | 2.86 | 4.16 | 0.0% | 230 | 34.9 | 39.1 | 0 |
| S1 | `exp-mt` | 2980.4 | 201.4 | 1.00 | 2.43 | 3.16 | 0.0% | 231 | 57.8 | 39.5 | 0 |
| S2 | `mln-webgpu` | 1195.5 | 213.3 | 1.14 | 1.75 | 2.71 | 0.0% | 196 | 33.7 | 25.3 | 16 |
| S2 | `exp-st` | 2160.4 | 120.8 | 1.00 | 2.60 | 3.99 | 0.0% | 174 | 39.8 | 43.9 | 0 |
| S2 | `exp-mt` | 1370.8 | 148.7 | 0.93 | 2.46 | 3.46 | 0.0% | 192 | 67.4 | 49.9 | 0 |
| S3 | `mln-webgpu` | 1203.3 | 105.1 | 2.91 | 5.00 | 7.26 | 0.0% | 516 | 57.3 | 36.6 | 6 |
| S3 | `exp-st` | 945.1 | 115.6 | 1.35 | 3.21 | 4.26 | 0.0% | 217 | 27.7 | 47.3 | 0 |
| S3 | `exp-mt` | 982.1 | 144.0 | 1.19 | 2.45 | 3.02 | 0.0% | 216 | 49.3 | 48.6 | 0 |
| S4 | `mln-webgpu` | 4508.9 | 157.9 | 0.56 | 0.91 | 1.70 | 0.0% | 54 | 24.6 | 17.4 | 6 |
| S4 | `exp-st` | 3225.4 | 94.3 | 0.70 | 1.35 | 2.00 | 0.0% | 27 | 22.8 | 21.3 | 0 |
| S4 | `exp-mt` | 3797.8 | 79.2 | 0.65 | 1.30 | 2.17 | 0.0% | 28 | 34.3 | 21.0 | 0 |
| S5 | `mln-webgpu` | 4277.1 | 157.8 | 1.32 | 2.46 | 3.50 | 0.0% | 113 | 47.3 | 398.1 | 76 |
| S5 | `exp-st` | 3869.4 | 199.8 | 1.95 | 3.50 | 5.26 | 0.0% | 50 | 40.9 | 62.1 | 0 |
| S5 | `exp-mt` | 5608.3 | 316.8 | 1.81 | 4.33 | 5.49 | 0.0% | 51 | 67.9 | 62.6 | 0 |
| S6 | `mln-webgpu` | 685.3 | 60.2 | 0.42 | 0.65 | 0.92 | 0.0% | 46 | 5.8 | 24.0 | 0 |
| S6 | `exp-st` | 701.4 | 78.7 | 0.62 | 0.88 | 1.32 | 0.0% | 40 | 9.5 | 21.4 | 0 |
| S6 | `exp-mt` | 854.0 | 109.7 | 0.51 | 0.79 | 1.21 | 0.0% | 40 | 21.3 | 21.4 | 0 |
| S7 | `mln-webgpu` | Unsupported | — | — | — | — | — | — | — | — | — |
| S7 | `exp-st` | 4779.0 | 196.3 | 1.80 | 2.88 | 3.54 | 0.0% | 88 | 37.9 | 35.6 | 0 |
| S7 | `exp-mt` | 3808.6 | 190.6 | 1.50 | 2.52 | 3.04 | 0.0% | 88 | 49.4 | 35.6 | 0 |
| S8 | `mln-webgpu` | 2110.8 | 104.7 | 0.92 | 2.01 | 3.29 | 0.0% | 137 | 39.6 | 44.4 | 12 |
| S8 | `exp-st` | 2991.7 | 132.3 | 0.96 | 2.12 | 3.25 | 0.0% | 133 | 38.9 | 50.5 | 0 |
| S8 | `exp-mt` | 2970.4 | 209.9 | 0.93 | 2.28 | 4.71 | 0.0% | 112 | 64.8 | 50.0 | 0 |

> **Methodology Notes:** In **S6**, `mln-webgpu` has no `setGeoJsonData` mutation binding (`stepDynamicStress` is a no-op, rendering 0 animated sensors vs 900 animated sensors updated per frame in `exp-st`/`exp-mt`). In **S7**, XR dual-eye stereo rendering is not implemented in `mln-webgpu`.

## 3. Deterministic Output-Parity Gate (PASS)

| Scenario | Kind | Engine | Baseline | Draws | Delta% | SSIM | Diff% | Status |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| S1 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 373 / 373 | 0.00% | 1.0000 | 0.00% | PASS |
| S1 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 373 / 373 | 0.00% | 0.9211 | 2.40% | PASS |
| S1 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 373 / 484 | -22.93% | 0.8492 | 5.67% | PASS |
| S1 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 373 / 484 | -22.93% | 0.8492 | 5.67% | PASS |
| S1 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 373 / 484 | -22.93% | 0.9226 | 3.39% | PASS |
| S2 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 271 / 271 | 0.00% | 1.0000 | 0.00% | PASS |
| S2 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 263 / 271 | -2.95% | 0.9946 | 0.00% | PASS |
| S2 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7821 | 8.63% | PASS |
| S2 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7821 | 8.63% | PASS |
| S2 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 263 / 337 | -21.96% | 0.7748 | 8.74% | PASS |
| S3 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 239 / 239 | 0.00% | 1.0000 | 0.00% | PASS |
| S3 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 239 / 239 | 0.00% | 0.9829 | 0.43% | PASS |
| S3 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 239 / 463 | -48.38% | 0.8531 | 6.64% | PASS |
| S3 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 239 / 463 | -48.38% | 0.8531 | 6.64% | PASS |
| S3 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 239 / 463 | -48.38% | 0.8576 | 6.44% | PASS |
| S4 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 46 / 46 | 0.00% | 1.0000 | 0.00% | PASS |
| S4 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 46 / 46 | 0.00% | 0.9986 | 0.02% | PASS |
| S4 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 46 / 87 | -47.13% | 0.9560 | 2.93% | PASS |
| S4 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 46 / 87 | -47.13% | 0.9560 | 2.93% | PASS |
| S4 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 46 / 87 | -47.13% | 0.9549 | 2.98% | PASS |
| S5 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 63 / 63 | 0.00% | 0.9717 | 0.17% | PASS |
| S5 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 62 / 63 | -1.59% | 0.9435 | 3.55% | PASS |
| S5 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 63 / 101 | -37.62% | — | — | PASS |
| S5 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 63 / 101 | -37.62% | — | — | PASS |
| S5 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 62 / 101 | -38.61% | — | — | PASS |
| S6 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 51 / 51 | 0.00% | 1.0000 | 0.00% | PASS |
| S6 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 51 / 51 | 0.00% | 0.9799 | 0.00% | PASS |
| S6 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 51 / 61 | -16.39% | — | — | PASS |
| S6 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 51 / 61 | -16.39% | — | — | PASS |
| S6 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 51 / 61 | -16.39% | — | — | PASS |
| S7 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 66 / 66 | 0.00% | 1.0000 | 0.00% | PASS |
| S7 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 65 / 66 | -1.51% | 0.9865 | 0.66% | PASS |
| S8 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 420 / 420 | 0.00% | 1.0000 | 0.00% | PASS |
| S8 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 420 / 420 | 0.00% | 0.9563 | 2.02% | PASS |
| S8 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 420 / 465 | -9.68% | 0.8407 | 7.04% | PASS |
| S8 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 420 / 465 | -9.68% | 0.8407 | 7.04% | PASS |
| S8 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 420 / 465 | -9.68% | 0.8740 | 5.41% | PASS |
