# MapLibre Rust Arena — Web WebGPU Interleaved ABBA Report

- **Generated At**: `2026-11-29T01:08:42.282Z`
- **Adapter**: `apple metal-3`
- **Rounds**: `3` × `240` frames/flight (fresh BrowserContext per cold run)

## 1. WASM Bundle Sizes

| Artifact | Raw (KiB) | Gzip-9 (KiB) |
| :--- | ---: | ---: |
| `mln-webgpu` | 4048.7 | 1496.4 |
| `mln-shaper` | 1292.9 | 544.4 |
| `mln-webgl2` | 3941.1 | 1466.5 |
| `exp-st` | 2680.4 | 983.1 |
| `exp-st-worker` | 1683.9 | 652.8 |
| `exp-webgl2` | 4005.9 | 1488.8 |
| `exp-mt` | 3534.2 | 1360.2 |

## 2. Scenario Matrix (Medians Across Interleaved Rounds)

| Scenario | Engine | Cold E2E (ms) | Warm (ms) | CPU Mean (ms) | CPU P95 (ms) | CPU P99 (ms) | >11.1ms % | Draws | WASM Peak (MiB) | GPU Peak (MiB) | Idle Submits |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| S1 | `mln-webgpu` | 816.1 | 121.9 | 1.49 | 2.94 | 4.08 | 0.0% | 313 | 44.0 | 46.3 | 0 |
| S1 | `exp-st` | 862.1 | 113.1 | 1.38 | 2.95 | 3.71 | 0.0% | 217 | 59.3 | 43.5 | 0 |
| S1 | `exp-mt` | 696.7 | 189.0 | 1.11 | 2.06 | 2.94 | 0.0% | 219 | 60.7 | 44.2 | 0 |
| S2 | `mln-webgpu` | 787.4 | 216.1 | 1.91 | 3.82 | 6.11 | 0.0% | 394 | 70.1 | 58.1 | 1 |
| S2 | `exp-st` | 688.6 | 109.8 | 1.53 | 3.21 | 4.24 | 0.0% | 220 | 67.6 | 52.5 | 0 |
| S2 | `exp-mt` | 754.2 | 133.9 | 1.15 | 2.30 | 2.69 | 0.0% | 198 | 68.5 | 45.5 | 0 |
| S3 | `mln-webgpu` | 599.9 | 99.3 | 3.21 | 5.49 | 7.97 | 0.3% | 626 | 63.6 | 41.8 | 1 |
| S3 | `exp-st` | 502.8 | 87.4 | 1.33 | 2.65 | 3.52 | 0.0% | 209 | 33.1 | 39.6 | 0 |
| S3 | `exp-mt` | 483.7 | 132.3 | 1.13 | 2.00 | 2.40 | 0.0% | 214 | 54.3 | 38.9 | 0 |
| S4 | `mln-webgpu` | 824.7 | 123.5 | 0.54 | 1.08 | 1.78 | 0.0% | 59 | 32.2 | 20.8 | 1 |
| S4 | `exp-st` | 775.9 | 72.3 | 0.77 | 1.50 | 2.06 | 0.0% | 26 | 25.6 | 17.8 | 0 |
| S4 | `exp-mt` | 779.4 | 68.1 | 0.66 | 1.22 | 1.69 | 0.0% | 26 | 43.8 | 18.2 | 0 |
| S5 | `mln-webgpu` | 2177.5 | 181.6 | 1.30 | 2.31 | 3.38 | 0.0% | 176 | 80.4 | 63.2 | 0 |
| S5 | `exp-st` | 1590.0 | 183.4 | 2.14 | 4.07 | 5.13 | 0.0% | 55 | 36.4 | 50.0 | 0 |
| S5 | `exp-mt` | 1350.9 | 191.6 | 2.11 | 4.18 | 5.17 | 0.0% | 61 | 56.6 | 51.2 | 0 |
| S6 | `mln-webgpu` | 401.9 | 61.5 | 0.49 | 0.83 | 1.17 | 0.0% | 47 | 5.8 | 23.2 | 0 |
| S6 | `exp-st` | 450.4 | 70.2 | 0.65 | 1.15 | 2.16 | 0.0% | 40 | 12.9 | 21.4 | 0 |
| S6 | `exp-mt` | 470.6 | 72.1 | 0.61 | 1.21 | 1.97 | 0.0% | 40 | 25.0 | 21.4 | 0 |
| S7 | `mln-webgpu` | Unsupported | — | — | — | — | — | — | — | — | — |
| S7 | `exp-st` | 1321.2 | 180.7 | 2.03 | 3.31 | 5.51 | 0.0% | 87 | 40.9 | 42.0 | 0 |
| S7 | `exp-mt` | 1249.5 | 179.8 | 1.77 | 2.94 | 4.75 | 0.0% | 87 | 66.2 | 42.0 | 0 |
| S8 | `mln-webgpu` | 1585.0 | 110.8 | 0.85 | 1.96 | 2.79 | 0.0% | 120 | 45.4 | 45.6 | 18 |
| S8 | `exp-st` | 655.9 | 125.8 | 1.21 | 2.68 | 3.35 | 0.0% | 96 | 48.7 | 46.8 | 0 |
| S8 | `exp-mt` | 746.8 | 199.0 | 1.06 | 2.46 | 3.69 | 0.0% | 91 | 61.6 | 43.1 | 0 |

> **Methodology Notes:** In **S6**, `mln-webgpu` has no `setGeoJsonData` mutation binding (`stepDynamicStress` is a no-op, rendering 0 animated sensors vs 900 animated sensors updated per frame in `exp-st`/`exp-mt`). In **S7**, XR dual-eye stereo rendering is not implemented in `mln-webgpu`.

## 3. Deterministic Output-Parity Gate (PASS)

| Scenario | Kind | Engine | Baseline | Draws | Delta% | SSIM | Diff% | Status |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| S1 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 375 / 375 | 0.00% | 1.0000 | 0.00% | PASS |
| S1 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 375 / 375 | 0.00% | 0.9211 | 2.40% | PASS |
| S1 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 375 / 484 | -22.52% | 0.8393 | 6.44% | PASS |
| S1 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 375 / 484 | -22.52% | 0.8393 | 6.44% | PASS |
| S1 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 375 / 484 | -22.52% | 0.9129 | 4.15% | PASS |
| S2 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 271 / 271 | 0.00% | 1.0000 | 0.00% | PASS |
| S2 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 263 / 271 | -2.95% | 0.9946 | 0.00% | PASS |
| S2 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7643 | 8.80% | PASS |
| S2 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7643 | 8.80% | PASS |
| S2 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 263 / 337 | -21.96% | 0.7571 | 8.92% | PASS |
| S3 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 239 / 239 | 0.00% | 1.0000 | 0.00% | PASS |
| S3 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 239 / 239 | 0.00% | 0.9829 | 0.43% | PASS |
| S3 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 239 / 461 | -48.16% | 0.8521 | 6.55% | PASS |
| S3 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 239 / 461 | -48.16% | 0.8521 | 6.55% | PASS |
| S3 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 239 / 461 | -48.16% | 0.8559 | 6.35% | PASS |
| S4 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 46 / 46 | 0.00% | 1.0000 | 0.00% | PASS |
| S4 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 46 / 46 | 0.00% | 0.9986 | 0.02% | PASS |
| S4 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 46 / 86 | -46.51% | 0.9559 | 2.95% | PASS |
| S4 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 46 / 86 | -46.51% | 0.9559 | 2.95% | PASS |
| S4 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 46 / 86 | -46.51% | 0.9548 | 3.00% | PASS |
| S5 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 63 / 63 | 0.00% | 1.0000 | 0.00% | PASS |
| S5 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 62 / 63 | -1.59% | 0.9432 | 3.55% | PASS |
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
| S8 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 422 / 422 | 0.00% | 0.9894 | 0.57% | PASS |
| S8 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 422 / 422 | 0.00% | 0.9477 | 2.45% | PASS |
| S8 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 422 / 463 | -8.86% | 0.8333 | 7.86% | PASS |
| S8 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 422 / 463 | -8.86% | 0.8348 | 7.80% | PASS |
| S8 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 422 / 463 | -8.86% | 0.8707 | 6.10% | PASS |
