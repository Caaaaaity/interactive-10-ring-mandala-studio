# Modern Boho / Indian Mandala Studio

A production-ready, self-contained ten-ring mandala editor built with plain HTML, CSS, JavaScript, and SVG.

Live site: https://caaaaaity.github.io/interactive-10-ring-mandala-studio/

## Features

- One mandala with exactly ten independently editable concentric rings.
- Twenty mathematically generated SVG pattern styles.
- Synchronized graphite and full-color previews.
- Per-ring colors, visibility, gold filigree, width, density, and rotation.
- Six full-design presets plus pattern and color randomizers.
- High-resolution 2400 × 2400 PNG export, paired SVG export, and JSON save/load.
- Automatic browser persistence through `localStorage`.
- Touch-friendly responsive layout for iPad Safari in portrait and landscape.
- No APIs, external assets, CDNs, frameworks, authentication, or runtime server.

## Deployment

GitHub Pages deploys the repository root through `.github/workflows/deploy-pages.yml` whenever `main` changes. The repository Pages source must be set to **GitHub Actions**.

The top-level `index.html` is the deployed entry point. `interactive_10_ring_mandala_studio.html` is an identical standalone backup that can also be opened locally in browsers that permit local-file scripts and downloads.

## Local use

Open `index.html` directly. The application is fully self-contained and remains functional offline after the file has been saved locally.

