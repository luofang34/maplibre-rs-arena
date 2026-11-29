# MapLibre Rust Arena — Web WebGPU Interleaved ABBA Report

- **Generated At**: `2026-11-29T03:12:36.777Z`
- **Adapter**: `apple metal-3`
- **Rounds**: `3` × `240` frames/flight (fresh BrowserContext per cold run)

## 1. WASM Bundle Sizes

| Artifact | Raw (KiB) | Gzip-9 (KiB) |
| :--- | ---: | ---: |
| `mln-webgpu` | 4204.4 | 1576.4 |
| `mln-shaper` | 1292.9 | 544.3 |
| `mln-webgl2` | 4108.3 | 1548.0 |
| `exp-st` | 2681.4 | 983.6 |
| `exp-st-worker` | 1685.2 | 652.9 |
| `exp-webgl2` | 4007.0 | 1489.4 |
| `exp-mt` | 3536.3 | 1361.3 |

## 2. Scenario Matrix (Medians Across Interleaved Rounds)

| Scenario | Engine | Cold E2E (ms) | Warm (ms) | CPU Mean (ms) | CPU P95 (ms) | CPU P99 (ms) | >11.1ms % | Draws | WASM Peak (MiB) | GPU Peak (MiB) | Idle Submits |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| S1 | `mln-webgpu` | 470.8 | 112.7 | 1.58 | 2.78 | 4.21 | 0.0% | 316 | 38.9 | 43.7 | 0 |
| S1 | `exp-st` | 467.4 | 117.7 | 1.42 | 3.13 | 4.00 | 0.0% | 221 | 53.7 | 45.6 | 0 |
| S1 | `exp-mt` | 544.1 | 179.4 | 1.16 | 2.15 | 3.14 | 0.0% | 202 | 64.1 | 40.9 | 0 |
| S2 | `mln-webgpu` | 537.3 | 212.1 | 1.38 | 2.36 | 4.47 | 0.3% | 260 | 41.5 | 36.3 | 17 |
| S2 | `exp-st` | 445.1 | 113.5 | 1.40 | 3.46 | 4.53 | 0.0% | 208 | 72.9 | 49.1 | 0 |
| S2 | `exp-mt` | 488.7 | 139.5 | 1.22 | 2.40 | 2.98 | 0.0% | 210 | 88.3 | 47.1 | 0 |
| S3 | `mln-webgpu` | 363.6 | 102.2 | 3.41 | 5.97 | 8.25 | 0.3% | 635 | 57.9 | 41.1 | 2 |
| S3 | `exp-st` | 367.6 | 94.2 | 1.40 | 2.80 | 3.63 | 0.0% | 212 | 33.5 | 40.3 | 0 |
| S3 | `exp-mt` | 318.5 | 128.7 | 1.16 | 2.07 | 2.48 | 0.0% | 212 | 54.8 | 39.6 | 2 |
| S4 | `mln-webgpu` | 2697.7 | 135.3 | 0.58 | 1.28 | 1.77 | 0.0% | 51 | 25.1 | 19.1 | 13 |
| S4 | `exp-st` | 2677.7 | 74.7 | 0.82 | 1.68 | 2.09 | 0.0% | 24 | 23.4 | 17.9 | 0 |
| S4 | `exp-mt` | 2585.7 | 75.2 | 0.74 | 1.56 | 2.14 | 0.0% | 27 | 31.7 | 19.2 | 0 |
| S5 | `mln-webgpu` | 6474.9 | 170.2 | 1.31 | 2.38 | 3.43 | 0.0% | 111 | 39.1 | 293.9 | 71 |
| S5 | `exp-st` | 6887.1 | 167.1 | 1.71 | 3.23 | 4.18 | 0.0% | 43 | 26.9 | 29.9 | 10 |
| S5 | `exp-mt` | 6466.3 | 178.7 | 1.44 | 3.00 | 3.59 | 0.0% | 40 | 45.1 | 29.5 | 31 |
| S6 | `mln-webgpu` | 207.7 | 60.8 | 0.49 | 0.95 | 1.16 | 0.0% | 46 | 7.0 | 24.5 | 0 |
| S6 | `exp-st` | 295.8 | 67.8 | 0.74 | 1.26 | 2.15 | 0.0% | 40 | 12.8 | 21.4 | 0 |
| S6 | `exp-mt` | 232.0 | 66.7 | 0.64 | 1.08 | 1.99 | 0.0% | 40 | 28.6 | 21.1 | 0 |
| S7 | `mln-webgpu` | Unsupported | — | — | — | — | — | — | — | — | — |
| S7 | `exp-st` | 752.5 | 185.5 | 2.10 | 3.48 | 5.14 | 0.0% | 87 | 40.1 | 41.8 | 0 |
| S7 | `exp-mt` | 4337.4 | 196.7 | 1.66 | 2.90 | 4.66 | 0.0% | 87 | 60.8 | 40.7 | 0 |
| S8 | `mln-webgpu` | 684.5 | 99.8 | 0.81 | 1.83 | 3.27 | 0.0% | 128 | 40.2 | 44.4 | 15 |
| S8 | `exp-st` | 1125.2 | 123.9 | 0.89 | 2.22 | 3.23 | 0.0% | 101 | 37.6 | 39.3 | 0 |
| S8 | `exp-mt` | 825.7 | 219.9 | 0.81 | 1.81 | 2.87 | 0.0% | 113 | 50.3 | 38.9 | 0 |

> **Methodology Notes:** In **S6**, `mln-webgpu` has no `setGeoJsonData` mutation binding (`stepDynamicStress` is a no-op, rendering 0 animated sensors vs 900 animated sensors updated per frame in `exp-st`/`exp-mt`). In **S7**, XR dual-eye stereo rendering is not implemented in `mln-webgpu`.

## 3. Deterministic Output-Parity Gate (PASS)

| Scenario | Kind | Engine | Baseline | Draws | Delta% | SSIM | Diff% | Status |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| S1 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 375 / 375 | 0.00% | 1.0000 | 0.00% | PASS |
| S1 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 375 / 375 | 0.00% | 0.9211 | 2.40% | PASS |
| S1 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 375 / 484 | -22.52% | 0.8560 | 5.28% | PASS |
| S1 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 375 / 484 | -22.52% | 0.8560 | 5.28% | PASS |
| S1 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 375 / 484 | -22.52% | 0.9292 | 3.00% | PASS |
| S2 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 271 / 271 | 0.00% | 1.0000 | 0.00% | PASS |
| S2 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 263 / 271 | -2.95% | 0.9946 | 0.00% | PASS |
| S2 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7839 | 8.58% | PASS |
| S2 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 271 / 337 | -19.59% | 0.7839 | 8.58% | PASS |
| S2 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 263 / 337 | -21.96% | 0.7767 | 8.70% | PASS |
| S3 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 239 / 239 | 0.00% | 1.0000 | 0.00% | PASS |
| S3 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 239 / 239 | 0.00% | 0.9806 | 0.53% | PASS |
| S3 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 239 / 461 | -48.16% | 0.8525 | 6.58% | PASS |
| S3 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 239 / 461 | -48.16% | 0.8525 | 6.58% | PASS |
| S3 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 239 / 461 | -48.16% | 0.8558 | 6.45% | PASS |
| S4 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 46 / 46 | 0.00% | 1.0000 | 0.00% | PASS |
| S4 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 46 / 46 | 0.00% | 0.9986 | 0.02% | PASS |
| S4 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 46 / 87 | -47.13% | 0.9715 | 1.69% | PASS |
| S4 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 46 / 87 | -47.13% | 0.9715 | 1.69% | PASS |
| S4 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 46 / 87 | -47.13% | 0.9704 | 1.74% | PASS |
| S5 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 63 / 63 | 0.00% | 1.0000 | 0.00% | PASS |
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
| S8 | `exp-variant-vs-st` | `exp-mt` | `exp-st` | 422 / 422 | 0.00% | 0.9932 | 0.32% | PASS |
| S8 | `exp-variant-vs-st` | `exp-webgl2` | `exp-st` | 422 / 422 | 0.00% | 0.9639 | 1.60% | PASS |
| S8 | `exp-vs-mln` | `exp-st` | `mln-webgpu` | 422 / 465 | -9.25% | 0.8405 | 7.02% | PASS |
| S8 | `exp-vs-mln` | `exp-mt` | `mln-webgpu` | 422 / 465 | -9.25% | 0.8429 | 6.92% | PASS |
| S8 | `exp-vs-mln` | `exp-webgl2` | `mln-webgpu` | 422 / 465 | -9.25% | 0.8708 | 5.55% | PASS |
