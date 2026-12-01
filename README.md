<div align="center">

# Puffy Growth Command

**AI-First Campaign Strategy, Creative Briefs, Performance Learning, and Growth Partnerships Workspace**

[![React 19](https://img.shields.io/badge/React-19-0F172A?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-1D4ED8?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-1D4ED8?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)

### [▶ Open the live demo](https://vincentkovar.github.io/puffy-dash/)

No install needed. It runs in any browser.

<br />

<img src="src/assets/images/readme_banner_editorial_1796156425237.jpg" alt="Puffy Growth Command editorial workspace overlooking luxury sleep studio" width="100%" />

</div>

---

## Overview

**Puffy Growth Command** is an interactive operations workspace designed for an **AI-First Marketing Manager** at a high-velocity D2C sleep brand ($1B+ lifetime sales). It connects consumer research, AI-assisted creative development, paid-channel learning loops, and affiliate vetting into a single structured system—built around **strategy first, verified claims, and measurable outcomes**.

### The Two Core Problems Solved

| Scope | Core Question | Workspace Mechanism |
| :--- | :--- | :--- |
| **Primary Focus** | *Buying a mattress online means deciding without trying it first. What question holds shoppers back, and what must an ad show to answer it?* | **Consumer Research Ledger → Brief & Script Studio → Paid Performance Loop** |
| **Secondary Focus** | *An affiliate or publisher may have massive traffic without reaching active mattress buyers. Which opportunities justify a pilot or renewal?* | **Growth Partnerships Audit → Mattress-Intent & ROAS Modeler** |

---

## Core Workspaces

### 1. Command Overview
- **Ownership Pipeline:** Real-time visibility across active briefs, shopper questions addressed, paid channels (`Meta`, `Google Search`, `Google Demand Gen`), claim verification status, and launch readiness.
- **Puffy DNA Execution Cadence:** Interactive daily, weekly, and per-campaign accountability checklist covering multi-turn AI hook debates, manual spec audits, and Director of Marketing reviews.

### 2. Consumer Research Ledger
<p align="center">
  <img src="src/assets/images/puffy_mattress_hero_1796155830006.jpg" alt="Puffy cloud-top hybrid mattress product showcase" width="100%" />
</p>

- Filter shopper objections by **Funnel Stage** (`Awareness`, `Consideration`, `Cart Exit`) and **Channel** (`Meta`, `Google Search`, `Google Demand Gen`).
- Document competitor messaging gaps alongside concrete **0–3s visual proof mechanisms** (thermal imaging, 5-zone spine alignment cutaways, edge-to-center motion isolation).
- **One-Click Promotion:** Convert any research finding directly into a pre-populated creative brief.

### 3. Brief & Script Studio
- **AI Message Comparison Matrix:** Compare hook hypotheses side-by-side (`ChatGPT`, `Claude`, `n8n Workflow`) before committing creative production resources.
- **Beat-by-Beat Script & Copy Editor:** Live editable `0–3s Visual Hook`, `3–12s Problem`, `12–24s Product Proof`, `24–30s Risk-Reversal CTA`, and paid headlines/primary text with real-time spoken word pacing (`~2.3 words/sec`).
- **Mandatory Claim & AI Review Gate:** Proposals cannot advance to `Approved for Paid` or `Live in Market` until every product claim is manually checked against Puffy specs and an AI review thread URL is attached.

### 4. Performance Learning Loop & Growth Partnerships
<p align="center">
  <img src="src/assets/images/readme_growth_analytics_1796156426550.jpg" alt="Printed strategy briefs and performance comparison charts on stone surface" width="100%" />
</p>

- **Expected vs. Actual Paid Tracking:** Compare launch results against pre-launch expectations (`Thumbstop %`, `CTR %`, `CPA`, `ROAS`), document what to **Keep** and **Change**, and spawn an iterated `v2` brief directly from campaign learnings.
- **Partner Intent & Renewal Evaluator:** Separate high-intent sleep editorial and orthopedic partners from low-intent vanity traffic using interactive **Verified Mattress-Intent %** sliders, projected ROAS modeling, and manual SERP/refund verification checklists.
- **Owner Track & Bonus Model:** Interactive base + up to 10% monthly performance bonus simulator (up to `$143,000` USD total annual package) paired with a 1–2 year progression roadmap.

---

## Project Structure

```text
├── index.html                        # App shell, metadata, Plus Jakarta Sans & JetBrains Mono fonts
├── metadata.json                     # AI Studio applet descriptor
├── package.json                      # Scripts & dependencies (React 19, Vite, Tailwind v4, Lucide)
├── src/
│   ├── App.tsx                       # Persistent workspace state, sidebar navigation & header
│   ├── index.css                     # Tailwind CSS v4 theme tokens & tabular numeral utilities
│   ├── types/
│   │   └── dashboard.ts              # TypeScript interfaces for briefs, research, performance & partners
│   ├── data/
│   │   └── initialData.ts            # Domain-grounded Puffy mattress research, briefs & test records
│   ├── assets/images/                # Editorial product, portrait & README visual assets
│   └── components/
│       ├── OverviewView.tsx          # KPI strip, campaign pipeline table & Puffy DNA cadence
│       ├── ResearchView.tsx          # Shopper hesitation ledger & brief promotion
│       ├── BriefStudioView.tsx       # AI hook comparison, script timing & claim verification gate
│       ├── PerformanceView.tsx       # Expected vs. actual tracking & v2 brief generator
│       ├── PartnershipsView.tsx      # Affiliate mattress-intent calculator & manual evidence audit
│       └── CareerTrackView.tsx       # Compensation bonus simulator & career milestones
└── vite.config.ts                    # Vite configuration with Tailwind CSS plugin & asset copy hook
```

---

## Live Demo

**https://vincentkovar.github.io/puffy-dash/**

The site redeploys automatically on every push to `main` through GitHub Actions.

---

## Getting Started

### Prerequisites
- **Node.js** `>= 20`
- **npm** `>= 10`

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on port 3000
npm run dev
```

### Verification & Production Build

```bash
# Type-check with TypeScript
npm run lint

# Build production bundle into dist/
npm run build
```

---

## Architecture Notes

- **Zero-Backend Local Persistence:** All edits to briefs, claim checklists, consumer research findings, performance learnings, and partner audits persist automatically in `localStorage` (`puffy_growth_command_v1`), with a one-click **Reset Demo Data** control inside the **Owner Track** tab.
- **Typographic & Data Discipline:** Built with `Plus Jakarta Sans` for editorial legibility and `JetBrains Mono` (`tabular-nums`) for aligned financial, conversion, and script-pacing figures.
