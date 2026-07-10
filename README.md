# Healthcare AI Company Intelligence

A structured, filterable database of healthcare AI companies — built as a personal
market-research tool, not a marketing site or a job board.

**Live:** https://doyel-das.github.io/healthcare-ai-intelligence/

## Why this exists

This is part of an ongoing effort to build deep, operator-level knowledge of the
healthcare AI landscape — how these companies actually make money, where the AI
sits relative to the human in the workflow, what's defensible vs. commoditizing,
and where the real market opportunity is. It's a byproduct of a job search across
this space, but the goal is broader than tracking applications: it's a working
model of the market I keep coming back to and refining.

Every company gets scored against the same fixed schema — operator questions
(who's the daily user vs. the economic buyer, how much human-in-the-loop is
actually required, what's the integration lift), VC-lens questions (revenue
model, unit economics, 3-year defensibility, market size), and job-search notes
(roles explored, warm contacts, a 1–5 fit score). Fields I haven't formed a
real opinion on yet are left as **TODO** rather than filled with a guess —
the gaps are signal too.

## Stack

React + TypeScript + Vite, no backend. All data lives in
[`src/data/companies.json`](src/data/companies.json) and is read client-side —
there's no database, no API, no auth. Deployed as a static build to GitHub Pages
via GitHub Actions on every push to `main`.

## Data model

Each company is one object in `companies.json`:

```ts
{
  name, website, category, productType, fundingStage,

  // Operator analysis
  dailyUser, economicBuyer, whatAIDoes, humanInLoop,
  integrationRequirements, moat, commoditizationRisk, adjacentExpansion,

  // VC lens
  revenueModel, unitEconomicsNotes, defensibility3yr, marketSizeIntuition,

  // Job search
  openRoles, warmContacts, fitScore, // 1-5, or null if unscored

  // Synthesis
  myThesis,
}
```

`category` is one of: `ambient-documentation`, `clinical-decision-support`,
`patient-access`, `revenue-cycle`, `infrastructure`.

`productType` is one of: `point-solution`, `platform`, `agent`, `ehr-native`,
`tech-enabled-service`, `infrastructure`.

Any blank text field renders as a visible **TODO** badge in the UI, so it's
immediately obvious what still needs my own judgment vs. what's already
public record.

## What's seeded vs. what's mine

Factual fields (website, funding stage, a neutral description of what the
product does) were populated from public sources — press releases, funding
announcements, company sites. The judgment fields (moat, defensibility,
thesis, fit score) are intentionally left as TODO for most companies, to be
filled in from my own research and conversations over time.

Four companies already carry real first-hand material because I have direct
experience with them: **Ambience Healthcare** (employer, Clinician Success
Manager through early 2026), **Bunkerhill Health** (final-round interview
process, built a 20-agent CareBricks workflow), **Dandelion Health**
(late-stage interview process, built an AHA AI Assessment Lab case study),
and **Adaptive Innovations / Fira Health** (take-home assessment, rejected
post-submission). Those entries include my own notes on moat, human-in-the-loop
design, and market structure — clearly marked as personal takes, not sourced
claims.

## Running locally

```bash
npm install
npm run dev
```

## Building / deploying

```bash
npm run build   # outputs to dist/
```

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes `dist/` to GitHub Pages.

## Adding or editing a company

Edit `src/data/companies.json` directly — it's the only data source. Use the
string `"TODO"` for any text field you haven't formed an opinion on yet, and
`null` for an unscored `fitScore`. No build step or schema migration needed;
the app reads the file at build time.

## Limitations

- Funding figures and valuations are current as of when they were sourced and
  will drift — this isn't a live feed of any kind.
- Category/product-type assignment is a judgment call for companies that span
  multiple buckets (e.g., prior-auth AI sitting between clinical-decision-support
  and revenue-cycle); I picked the single best fit rather than modeling
  multi-category membership.
- This is a personal tool with 20 companies, not an exhaustive market map.
