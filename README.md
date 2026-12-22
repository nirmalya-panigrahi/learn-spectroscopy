# Prism Atlas — Spectroscopy Guide

![React](https://img.shields.io/badge/React-19-0D7A72?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-7-2B4696?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-0F172A?style=flat-square)
![KaTeX](https://img.shields.io/badge/Math-KaTeX-475569?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-Vitest-0D7A72?style=flat-square)

**Prism Atlas** is an interactive, math-formatted learning guide split between **Chemistry (IChO molecular spectroscopy)** and **Astronomy (IAO astrophysical spectroscopy)**. Each concept lives on its own focused page with one display equation, a plain-language variable glossary, a live interactive SVG diagram, and a patient step-by-step walkthrough.

## Architecture

```mermaid
flowchart LR
  subgraph Data["Static JSON Datasets"]
    IChO["icho-spectra.json\n(10 Chemistry Concepts)"]
    IAO["iao-spectra.json\n(10 Astronomy Concepts)"]
  end

  subgraph Core["App Core"]
    Loader["useSpectraData Hook"]
    MathFmt["mathFormat + KaTeX\n(MathText / MathBlock)"]
    Physics["physics.ts\n(Pure Calculations)"]
  end

  subgraph Views["Focused Single-Concept UI"]
    Hero["SplitHero\n(50/50 Chemistry & Astronomy)"]
    Sidebar["ConceptSidebar & Index Modal"]
    Page["ConceptPage\n(1 Concept / Page)"]
    Visuals["VisualRouter\n(20 Interactive SVG Diagrams)"]
    Guide["GuidePage\n(Spectrum & Fixtures)"]
  end

  IChO --> Loader
  IAO --> Loader
  Loader --> Hero
  Loader --> Sidebar
  Loader --> Page
  Loader --> Guide
  MathFmt --> Hero
  MathFmt --> Page
  MathFmt --> Guide
  Physics --> Visuals
  Page --> Visuals
```

## Features

- **50/50 Split Hero Overview**: Compares molecular spectroscopy (NMR, IR, UV-Vis, MS) with astrophysical spectroscopy (SED continua, Boltzmann–Saha, radiative transfer, redshift locking, extinction) with live sample graphs.
- **One Concept per Page**: 20 dedicated learning pages (10 Chemistry + 10 Astronomy) loaded directly from the source JSON files.
- **Consistent Math Typesetting**: All titles, statements, invariants, boundary limits, use cases, pitfalls, and walkthroughs render through KaTeX (`katex`).
- **Interactive SVG Graphics**: Every concept includes hands-on sliders and toggles driven by pure, unit-tested physics helpers.
- **Searchable Concept Index**: Quickly filter and jump between all 20 concepts across both disciplines.
- **Responsive & Accessible**: Mobile drawer navigation, accessible range sliders with tabular numerals, reduced-motion compliance, and explicit loading, empty, and error states.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite dev server on port 3000 |
| `npm run lint` | Run TypeScript typechecking (`tsc --noEmit`) |
| `npm test` | Run Vitest unit & integration tests |
| `npm run build` | Build production bundle into `dist/` |

## GitHub Pages Deployment

`.github/workflows/deploy.yml` automatically typechecks, tests, builds, and deploys to GitHub Pages on pushes to `main`. `vite.config.ts` honors `VITE_BASE_PATH` so static assets and JSON datasets resolve correctly under repository subpaths.

## Environment Hygiene

No API keys or secrets are required—this is a fully client-side static learning app. `.env*` files are gitignored and `.env.example` serves only as a template.
