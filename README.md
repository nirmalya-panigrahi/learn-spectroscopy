# Prism Atlas — Spectroscopy Guide

![React](https://img.shields.io/badge/React-19-0D7A72?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-7-2B4696?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-0F172A?style=flat-square)
![KaTeX](https://img.shields.io/badge/Math-KaTeX-475569?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-Vitest-0D7A72?style=flat-square)

**Prism Atlas** is an interactive, math-formatted learning guide spanning **Chemistry (IChO molecular spectroscopy)** and **Astronomy (IAO astrophysical spectroscopy)**. It combines 20 source JSON concepts, 4 bridge concepts that fill progression gaps, first-principles physics derivations, worked Olympiad problems with hints and solutions, and a 118-element **Periodic Table of Spectroscopy**.

## Architecture

```mermaid
flowchart LR
  subgraph Data["Static Datasets"]
    IChO["icho-spectra.json\n(10 Chemistry)"]
    IAO["iao-spectra.json\n(10 Astronomy)"]
    Bridge["bridgeConcepts.ts\n(+4 Bridge Topics)"]
    Deriv["Physics Derivations &\nOlympiad Problems"]
    Elements["periodicSpectroscopy.ts\n(118 Elements)"]
  end

  subgraph Core["App Core"]
    Loader["useSpectraData Hook"]
    MathFmt["mathFormat + KaTeX\n(MathText / MathBlock)"]
    Physics["physics.ts\n(Pure Calculations)"]
  end

  subgraph Views["Focused Single-Concept UI"]
    Hero["SplitHero\n(Basics, EM Explorer & 4-Stage Progression)"]
    Sidebar["Persistent ConceptSidebar\n& Index Modal"]
    Page["ConceptPage\n(Explanation · Physics · Problems · Limits)"]
    Visuals["VisualRouter\n(24 Interactive SVG Diagrams)"]
    PT["PeriodicTablePage\n(Grid & 118-Row Table)"]
    Guide["GuidePage\n(Notation & Benchmarks)"]
  end

  IChO --> Loader
  IAO --> Loader
  Loader --> Bridge
  Bridge --> Hero
  Bridge --> Sidebar
  Bridge --> Page
  Deriv --> Page
  Elements --> PT
  MathFmt --> Hero
  MathFmt --> Page
  MathFmt --> Guide
  MathFmt --> PT
  Physics --> Visuals
  Page --> Visuals
```

## Features

- **Spectroscopy Basics & 4-Stage Progression**: Interactive quantum transition explorer (Absorption, Emission, Scattering/Raman), live electromagnetic spectrum slider, and a sequenced curriculum linking all 24 concepts.
- **24 Single-Concept Pages**: 12 Chemistry (10 IChO + Beer–Lambert & 2D NMR/NOE bridges) and 12 Astronomy (10 IAO + Radiative Transfer Equation & Binary RV/Zeeman bridges).
- **Physics Derivations & Worked Olympiad Problems**: Every concept includes a numbered first-principles derivation and practice problems with independent Hint and Step-by-Step Solution toggles.
- **Periodic Table of Spectroscopy (118 Elements)**: Switch between an 18-column periodic grid and a searchable 118-row table featuring ionization energies, optical/UV line barcodes, NMR isotopes, and Chemistry/Astronomy notes. Superheavy elements without archived optical line lists are explicitly flagged rather than fabricated.
- **Consistent Math Typesetting**: Equations, explanations, derivations, and problems render through KaTeX (`katex`).
- **Persistent Sidebar Navigation**: Full-height left sidebar on desktop and accessible slide-out drawer on mobile, with fast access to the Concept Index modal, Periodic Table, and Notation Guide.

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

`.github/workflows/deploy.yml` builds and deploys `dist/` to GitHub Pages on pushes to `main`. `vite.config.ts` sets `base: '/learn-spectroscopy/'` so static assets and JSON datasets resolve correctly under the repository subpath.

## Environment Hygiene

No API keys or secrets are required—this is a fully client-side static learning app. `.env*` files are gitignored and `.env.example` serves only as a template.
