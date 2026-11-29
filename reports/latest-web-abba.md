# MapLibre Rust Arena — Web WebGPU Interleaved ABBA Report

- **Generated At**: `2026-11-29T04:46:26.495Z`
- **Adapter**: `apple metal-3`
- **Rounds**: `3` × `240` frames/flight (fresh BrowserContext per cold run)

## 1. WASM Bundle Sizes

| Artifact | Raw (KiB) | Gzip-9 (KiB) |
| :--- | ---: | ---: |
| `mln-webgpu` | 4204.4 | 1576.4 |
| `mln-shaper` | 1292.9 | 544.3 |
| `mln-webgl2` | 4108.3 | 1548.0 |
| `exp-st` | 2698.1 | 990.4 |
| `exp-st-worker` | 1686.4 | 653.5 |
| `exp-webgl2` | 4023.7 | 1495.6 |
| `exp-mt` | 3561.5 | 1370.9 |

## 2. Scenario Matrix (Medians Across Interleaved Rounds)

| Scenario | Engine | Cold E2E (ms) | Warm (ms) | CPU Mean (ms) | CPU P95 (ms) | CPU P99 (ms) | >11.1ms % | Draws | WASM Peak (MiB) | GPU Peak (MiB) | Idle Submits |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| S1 | `mln-webgpu` | 552.3 | 111.0 | 1.64 | 3.07 | 4.03 | 0.0% | 311 | 38.8 | 45.6 | 0 |
| S1 | `exp-st` | 562.8 | 114.2 | 1.38 | 2.88 | 3.49 | 0.0% | 224 | 49.8 | 43.0 | 0 |
| S1 | `exp-mt` | 550.2 | 190.3 | 1.13 | 2.25 | 3.02 | 0.0% | 228 | 68.8 | 45.0 | 0 |
| S2 | `mln-webgpu` | 576.1 | 218.5 | 1.74 | 3.62 | 5.61 | 0.3% | 347 | 52.6 | 46.7 | 1 |
| S2 | `exp-st` | 426.4 | 109.6 | 1.60 | 3.33 | 5.04 | 0.0% | 222 | 68.6 | 45.5 | 0 |
| S2 | `exp-mt` | 474.6 | 146.4 | 1.29 | 2.52 | 2.88 | 0.0% | 228 | 85.1 | 49.2 | 0 |
| S3 | `mln-webgpu` | 412.6 | 101.4 | 3.35 | 6.21 | 8.63 | 0.3% | 634 | 58.6 | 40.6 | 1 |
| S3 | `exp-st` | 283.3 | 87.8 | 1.43 | 2.77 | 3.56 | 0.0% | 221 | 34.7 | 39.6 | 0 |
| S3 | `exp-mt` | 415.9 | 139.9 | 1.19 | 2.15 | 2.64 | 0.0% | 223 | 55.6 | 39.4 | 0 |
| S4 | `mln-webgpu` | 2547.0 | 124.0 | 0.68 | 1.34 | 2.00 | 0.0% | 55 | 24.7 | 19.4 | 1 |
| S4 | `exp-st` | 1945.7 | 77.0 | 0.80 | 1.66 | 2.33 | 0.0% | 25 | 22.8 | 18.1 | 0 |
| S4 | `exp-mt` | 2702.8 | 73.0 | 0.77 | 1.39 | 1.97 | 0.0% | 27 | 33.1 | 17.9 | 0 |
| S5 | `mln-webgpu` | 5993.1 | 165.8 | 1.36 | 2.46 | 3.42 | 0.0% | 113 | 40.4 | 309.1 | 78 |
| S5 | `exp-st` | 6928.4 | 167.6 | 1.67 | 3.26 | 4.75 | 0.0% | 42 | 27.4 | 29.6 | 18 |
| S5 | `exp-mt` | 6353.8 | 180.2 | 1.45 | 2.91 | 3.88 | 0.0% | 44 | 40.8 | 29.8 | 15 |
| S6 | `mln-webgpu` | 186.0 | 61.8 | 0.49 | 0.86 | 1.19 | 0.0% | 47 | 5.4 | 23.9 | 0 |
| S6 | `exp-st` | 309.2 | 65.8 | 0.72 | 1.21 | 2.30 | 0.0% | 40 | 12.8 | 21.4 | 0 |
| S6 | `exp-mt` | 298.2 | 70.8 | 0.59 | 1.03 | 2.03 | 0.0% | 40 | 25.0 | 21.6 | 0 |
| S7 | `mln-webgpu` | Unsupported | — | — | — | — | — | — | — | — | — |
| S7 | `exp-st` | 877.8 | 172.3 | 2.01 | 3.52 | 5.41 | 0.0% | 88 | 40.8 | 42.0 | 0 |
| S7 | `exp-mt` | 4026.0 | 186.3 | 1.60 | 2.83 | 4.71 | 0.0% | 90 | 58.3 | 41.9 | 0 |
| S8 | `mln-webgpu` | 468.7 | 109.0 | 0.93 | 2.02 | 3.42 | 0.0% | 146 | 39.8 | 44.4 | 13 |
| S8 | `exp-st` | 1084.2 | 121.6 | 0.91 | 2.12 | 3.11 | 0.0% | 131 | 34.5 | 38.5 | 0 |
| S8 | `exp-mt` | 706.9 | 223.1 | 0.77 | 1.91 | 2.98 | 0.0% | 128 | 54.5 | 39.7 | 0 |

> **Methodology Notes:** In **S6**, `mln-webgpu` has no `setGeoJsonData` mutation binding (`stepDynamicStress` is a no-op, rendering 0 animated sensors vs 900 animated sensors updated per frame in `exp-st`/`exp-mt`). In **S7**, XR dual-eye stereo rendering is not implemented in `mln-webgpu`.

## 3. Deterministic Output-Parity Gate (PASS)

| Scenario | Kind | Engine | Baseline | Draws | Delta% | SSIM | Diff% | Status |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| S1 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 373 / 373 | 0.00% | 1.0000 | 0.00% | PASS |
| S1 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 373 / 373 | 0.00% | 0.9211 | 2.40% | PASS |
| S1 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 373 / 484 | -22.93% | 0.8315 | 7.08% | PASS |
| S1 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 373 / 484 | -22.93% | 0.8315 | 7.08% | PASS |
| S1 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 373 / 484 | -22.93% | 0.9052 | 4.79% | PASS |
| S2 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 271 / 271 | 0.00% | 1.0000 | 0.00% | PASS |
| S2 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 263 / 271 | -2.95% | 0.9946 | 0.00% | PASS |
| S2 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7841 | 8.58% | PASS |
| S2 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7841 | 8.58% | PASS |
| S2 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 263 / 337 | -21.96% | 0.7769 | 8.70% | PASS |
| S3 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 239 / 239 | 0.00% | 1.0000 | 0.00% | PASS |
| S3 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 239 / 239 | 0.00% | 0.9806 | 0.53% | PASS |
| S3 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 239 / 463 | -48.38% | 0.8520 | 6.60% | PASS |
| S3 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 239 / 463 | -48.38% | 0.8520 | 6.60% | PASS |
| S3 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 239 / 463 | -48.38% | 0.8554 | 6.47% | PASS |
| S4 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 46 / 46 | 0.00% | 1.0000 | 0.00% | PASS |
| S4 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 46 / 46 | 0.00% | 0.9986 | 0.02% | PASS |
| S4 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 46 / 85 | -45.88% | 0.9717 | 1.63% | PASS |
| S4 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 46 / 85 | -45.88% | 0.9717 | 1.63% | PASS |
| S4 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 46 / 85 | -45.88% | 0.9706 | 1.68% | PASS |
| S5 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 63 / 63 | 0.00% | 0.9996 | 0.00% | PASS |
| S5 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 62 / 63 | -1.59% | 0.9432 | 3.55% | PASS |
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
| S8 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 420 / 420 | 0.00% | 0.9845 | 0.83% | PASS |
| S8 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 420 / 420 | 0.00% | 0.9383 | 2.92% | PASS |
| S8 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 420 / 465 | -9.68% | 0.8308 | 7.98% | PASS |
| S8 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 420 / 465 | -9.68% | 0.8313 | 7.92% | PASS |
| S8 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 420 / 465 | -9.68% | 0.8662 | 6.38% | PASS |
