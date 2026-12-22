# Worth It?

**Did your ski days beat the price of a ticket?**

A zero-dependency, offline-first PWA that tracks your ski season against the cost of a season pass — turning every lap, day, and lift ticket into a clear verdict on whether your pass paid for itself.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-beat--the--ticket.vercel.app-ff5a36?style=for-the-badge)](https://beat-the-ticket.vercel.app)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-17224d?style=for-the-badge)](#architecture)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline%20First-2455e6?style=for-the-badge)](#offline-first-pwa)

<p align="center">
  <a href="https://beat-the-ticket.vercel.app">
    <img src="assets/screenshot.png" alt="Worth It? app screenshot showing the Yep. Worth it. verdict, ridge illustration, beaten ticket stubs, and season stats" width="380" />
  </a>
</p>

---

## Features

- **Pass vs. Ticket Verdict** — Track a season pass (or up to **6 passes** in one winter) to see how many days remain until break-even, or switch to **Day tickets** mode to see if a pass would have saved you money.
- **Interactive Ticket Stubs** — Every logged ski day punches out a window-rate ticket stub. Cross break-even and extra days turn gold as **free days**.
- **Season Analytics** — Live cost **per day**, **per run**, and **per hour**, an SVG **cost-per-day decay curve** plotted against the day-ticket line, a **Nov–Apr run-intensity heatmap**, and a per-pass breakdown when holding multiple passes.
- **Built-in 2026/27 Mountain Presets** — Cascading price menus for **Grouse**, **Cypress**, **Mt Seymour**, and **Whistler Blackcomb** (CAD), plus a **Custom** option for any mountain in the world.
- **Situational Quip Engine (`quips.md`)** — Hundreds of ski-culture one-liners organized by screen and conditional rules (e.g. `##### when days > 3 and total_runs > 20`), shuffled without repeats until a pool is exhausted, plus a real-world price comparison for your cost per run.
- **Offline-First PWA** — Installable on iOS/Android home screens with a network-first Service Worker (`sw.js`) and `localStorage` persistence so logging works even on a chairlift with zero signal.
- **Optional Friends Leaderboard** — Invite friends with a share link and compete on **cheapest cost per run**, **most days**, or **most runs** using anonymous Supabase auth and row-level-secured RPCs.

---

## Quick Start

No bundler, no `npm install`, no build step.

```bash
git clone https://github.com/notnotnotnoone/beat-the-ticket.git
cd beat-the-ticket
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

> `npm run dev` runs `python -m http.server 5173`. Any static file server works (`npx serve .`, VS Code Live Server, etc.).

### Running Tests

Tests use Node's built-in test runner (`node --test`) with zero external test dependencies:

```bash
npm test
```

Covers break-even math, season boundaries (July–June so winters never split across calendar years), multi-pass aggregation, backward-compatible save migration, `quips.md` rule parsing/selection, and mountain preset integrity.

---

## Enabling the Friends Leaderboard (Optional)

The app works completely standalone out of the box. To turn on the **Friends** tab:

1. Create a free [Supabase](https://supabase.com) project.
2. Run [`supabase.sql`](supabase.sql) once in the Supabase SQL Editor.
   - Creates `public.groups` and `public.members` with RLS enabled and no direct table policies — all reads/writes go through `SECURITY DEFINER` RPCs (`create_group`, `join_group`, `sync_stats`, `leave_group`, `board`).
3. In **Authentication → Sign In / Providers**, enable **Allow anonymous sign-ins**.
4. Copy your Project URL and Anon Key from **Project Settings → API** into [`config.js`](config.js):

```js
export const SUPABASE_URL = 'https://your-project.supabase.co';
export const SUPABASE_ANON_KEY = 'your-anon-key';
```

---

## Customizing Quips & Mountain Presets

### Editing Quips (`quips.md`)

All in-app commentary lives in plain Markdown in [`quips.md`](quips.md):

- `### Section` maps to a screen or slot in the app (e.g. `Anticipation`, `The summit`, `Gravity`, `Fading returns`).
- `#### Topic` groups jokes that are always eligible.
- `##### when <condition>` gates jokes behind numeric expressions (e.g. `##### when pass_price >= 900` or `##### when days > 3 and total_runs > 20`).
- `{placeholders}` such as `{days}`, `{per_run}`, `{ahead}`, `{mountain}`, and `{thing}` are filled dynamically from the user's current season stats.

Run `npm test` after editing `quips.md` to verify every condition parses cleanly.

### Updating Mountain Prices (`presets.js`)

Mountain pass and day-ticket tiers live in [`presets.js`](presets.js). Add new mountains or update seasonal pricing there, then run `npm test` to validate that every tier has a unique key and valid price.

---

## Architecture

```text
beat-the-ticket/
├── index.html            # App shell, metadata, and Outfit font import
├── style.css             # Mobile-first design system, ticket-stub masks, animations
├── app.js                # Hash router, screens (Setup, Today, Log, Season, Friends, Me), SVG charts
├── logic.js              # Pure domain logic: season math, multi-pass totals, quip engine
├── presets.js            # 2026/27 mountain pass & day-ticket price tables
├── dropdown.js           # Accessible cascading dropdown component
├── quips.md              # Conditional ski quip library & price-comparison table
├── sync.js               # Optional Supabase client & RPC wrappers (loaded dynamically from CDN)
├── config.js             # Supabase URL & anon key configuration
├── supabase.sql          # Schema, RLS lockdown, and RPC functions for Friends leaderboards
├── sw.js                 # Network-first Service Worker for offline chairlift support
├── manifest.webmanifest  # PWA manifest and standalone icons
├── icons/                # SVG & PNG app icons (192x192, 512x512)
└── tests/                # Node native unit tests (logic.test.js, presets.test.js)
```

---

## Deployment

Deployed live on Vercel at **[beat-the-ticket.vercel.app](https://beat-the-ticket.vercel.app)**.

Because there is no build step, deploying your own copy takes one command with the [Vercel CLI](https://vercel.com/docs/cli):

```bash
vercel --prod
```

---

## Offline-First PWA

- **Zero runtime dependencies** — Vanilla ES modules, HTML, CSS, and inline SVG.
- **Chairlift-resilient caching** — `sw.js` uses a network-first strategy so fresh deploys and new quips appear immediately when online, while falling back cleanly to the cache when you lose signal on the mountain.
- **Local-first storage** — Your season stays on your device in `localStorage` and syncs only summary stats (`days`, `runs`, `cost`) if you opt into a Friends group.
