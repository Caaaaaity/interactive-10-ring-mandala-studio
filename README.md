# Mandala Atelier

Mandala Atelier is a local-first procedural SVG design studio for creating original floral, lotus, paisley, henna-inspired, lace, and geometric mandalas. It supports full, hollow, half, quarter, border, framed-page, cropped, and free-position compositions while validating motif spacing before export.

## Features

- 65 original editable SVG motif definitions and 15 internal detail systems
- 30 complete editable presets
- Deterministic seeded generation from 3 to 20 rings
- Polar annular-band layout with sector-aware scaling and stroke clearance
- Per-ring and per-instance editing, layers, visibility, locking, duplication, and reordering
- Construction pencil, clean pencil, fine ink, bold ink, coloring-book, colored pencil, marker, flat vector, organic ink, and gold filigree styles
- Global palettes plus per-ring stroke, fill, and detail color controls
- Undo and redo command history
- IndexedDB project gallery with autosave, thumbnails, duplication, deletion, JSON import, and JSON export
- SVG, PNG, JPEG, PDF, and complete project JSON exports
- Reference-image cards that are never included in artwork exports
- Desktop three-panel studio, tablet drawers, and mobile artboard-first controls
- Keyboard navigation, focus styling, labeled controls, live validation announcements, and reduced-motion support

## Technology

Next.js App Router, React, strict TypeScript, Tailwind CSS, Zustand, Zod, IndexedDB through `idb`, native SVG, jsPDF, Vitest, fast-check-compatible generated tests, Playwright, ESLint, and Prettier.

## Install and Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production static build:

```bash
npm run build
```

The exported site is written to `out/`.

## Quality Commands

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
```

`npm run verify` runs type checking, lint, unit/generated tests, and the production build. Install Playwright browsers once with `npx playwright install` before the e2e suite.

## Architecture

- `app/` contains the App Router entry points.
- `components/` contains the responsive studio, artboard, controls, dialogs, panels, and toolbar.
- `engine/` owns geometry, composition anchoring, collision validation, rendering, seeded generation, motifs, texture decisions, and exports.
- `schemas/` contains the versioned Zod project document and migrations.
- `state/` contains the Zustand document store and bounded command history.
- `data/` contains authored motifs, palettes, and editable preset documents.
- `lib/` contains IndexedDB and SVG utilities.
- `tests/` contains unit, geometry, generated, component/workflow, and browser tests.

The renderer receives a validated `MandalaDocument`; the UI never owns geometry rules. A ring is laid out into an annular band, its normalized motif is scaled to both radial height and tangential sector width, and every instance receives a deterministic matrix and stroke-safe polygon. See [Geometry Engine](docs/GEOMETRY_ENGINE.md) and [Collision Validation](docs/COLLISION_VALIDATION.md).

## Document Schema

`MandalaDocument` is versioned by `schemaVersion` and contains canvas, composition, center, symmetry, ordered rings, background, palette, texture, guides, drawing style, seed, export settings, references, and metadata. Every ring includes geometry, repetition, motif, fills, details, connectors, collision policy, layer order, and optional instance overrides. JSON import is migrated and validated before it reaches the store.

## Motifs and Presets

Motifs use normalized geometry, visual and stroke-safe bounds, an anchor, baseline, minimum gap, aspect rules, and a procedural renderer family. Internal details are clipped inside closed parent silhouettes. Presets are complete documents rather than preview images. Authoring guidance is in [Motif Format](docs/MOTIF_FORMAT.md).

## Export Behavior

All exports run schema and geometry preflight. SVG preserves named ring and instance groups and excludes guides, validation overlays, and references. PNG and JPEG rasterize the clean SVG at explicit dimensions. PDF centers the artwork with requested margins. Project JSON preserves the full editable document. See [Exports](docs/EXPORTS.md).

## Browser Support

Current Safari on iPadOS, current Chrome/Edge, and current Firefox are supported. IndexedDB, Blob downloads, SVG, and canvas are required. The optional system eyedropper is only available where the browser exposes it.

## Known Limitations

- PDF uses a high-resolution rasterized artwork image because jsPDF does not preserve arbitrary SVG filters as vector operations.
- Imported reference images are local project aids; automatic tracing is intentionally not implemented.
- Collision checking uses annular/sector constraints and transformed stroke-safe polygons. It does not currently perform Boolean intersection on every individual Bézier segment.
- Very large 4× raster exports depend on the device’s available memory; the UI reports encoding failures instead of silently producing a partial file.

Further implementation details are in `docs/ARCHITECTURE.md`, `docs/GEOMETRY_ENGINE.md`, `docs/MOTIF_FORMAT.md`, `docs/COLLISION_VALIDATION.md`, `docs/EXPORTS.md`, and `docs/TESTING.md`.
