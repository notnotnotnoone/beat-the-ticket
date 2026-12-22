# Worth It?

**Did your ski days beat the price of a ticket?**

A fast, offline-first ski pass tracker built to live right on your phone. Open the website, pick your pass (or day tickets), log a day from the chairlift, and immediately see whether you’ve beaten the window rate.

### 👉 [Open Worth It? → beat-the-ticket.vercel.app](https://beat-the-ticket.vercel.app)

No account, no download from an app store, and no backend required — your season stays on your device and works even with zero signal. On iOS or Android, tap **Add to Home Screen** to install it as a standalone app.

<p align="center">
  <a href="https://beat-the-ticket.vercel.app">
    <img src="assets/screenshot.png" alt="Worth It? app screenshot showing the Yep. Worth it. verdict, ridge illustration, beaten ticket stubs, and season stats" width="380" />
  </a>
</p>

---

## What It Does

- **Pass vs. Ticket Verdict** — Track a season pass (or up to **6 passes** in one winter) to see how many days remain until break-even, or switch to **Day tickets** mode to find out if a pass would have saved you money.
- **Interactive Ticket Stubs** — Every logged ski day punches out a window-rate ticket stub. Past break-even, extra days turn gold as **free days**.
- **Season Analytics** — Live cost **per day**, **per run**, and **per hour**, an SVG **cost-per-day decay curve** plotted against the day-ticket line, a **Nov–Apr run-intensity heatmap**, and a per-pass breakdown for multi-pass seasons.
- **2026/27 Mountain Presets** — Built-in cascading price menus for **Grouse**, **Cypress**, **Mt Seymour**, and **Whistler Blackcomb** (CAD), plus a **Custom** option for any mountain in the world.
- **Situational Quip Engine** — Hundreds of ski-culture one-liners driven by [`quips.md`](quips.md) with conditional rules (e.g. `##### when days > 3 and total_runs > 20`), shuffled without repeats, plus real-world price comparisons for your cost per run.
- **Works Offline** — Service Worker (`sw.js`) caches the app shell network-first so updates roll out automatically online while logging still works offline on the mountain.
- **Optional Friends Leaderboard** — Built-in hook for group leaderboards (**cheapest per run**, **most days**, **most runs**) via shareable invite links. Off by default since the core app needs no database.

---

## Self-Hosting (Optional)

The easiest way to use **Worth It?** is just to open **[beat-the-ticket.vercel.app](https://beat-the-ticket.vercel.app)**.

If you want to run your own copy or customize the mountains and quips, there’s no bundler, no build step, and no runtime dependencies:

```bash
git clone https://github.com/notnotnotnoone/beat-the-ticket.git
cd beat-the-ticket
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (or serve the folder with any static host).

### Running Tests

Uses Node’s built-in test runner (`node --test`):

```bash
npm test
```

### Customizing

- **Quips & jokes:** Edit [`quips.md`](quips.md). Run `npm test` afterward to verify all `##### when ...` conditions parse cleanly.
- **Mountain prices:** Edit [`presets.js`](presets.js). Run `npm test` to confirm every tier has a unique key and valid price.
- **Deploy your own copy:** Run `vercel --prod` from the project root — it deploys straight as a static site.

### Optional: Friends Leaderboard Backend

The core app doesn’t need Supabase or any database — everything is stored in `localStorage` on the user’s phone.

The **Friends** tab is the only feature that needs shared storage. Right now [`config.js`](config.js) ships empty, keeping the site 100% static and database-free on Vercel. If you want to turn it on for your own fork:

1. Create a [Supabase](https://supabase.com) project and run [`supabase.sql`](supabase.sql) in the SQL Editor (RLS-locked tables + RPC functions).
2. Enable **Allow anonymous sign-ins** under **Authentication → Sign In / Providers**.
3. Fill in `SUPABASE_URL` and `SUPABASE_ANON_KEY` in [`config.js`](config.js).

*(You can also swap [`sync.js`](sync.js) for a tiny Vercel Function backed by Upstash Redis or Neon Postgres if you’d rather keep everything inside Vercel.)*

---

## Project Layout

```text
beat-the-ticket/
├── index.html            # App shell & metadata
├── style.css             # Mobile-first styling, ticket-stub masks, animations
├── app.js                # Hash router, screens, SVG charts & heatmap
├── logic.js              # Pure season math, multi-pass totals, quip engine
├── presets.js            # 2026/27 mountain pass & day-ticket prices
├── dropdown.js           # Accessible cascading dropdown component
├── quips.md              # Conditional ski quip library
├── sw.js                 # Network-first Service Worker for offline use
├── manifest.webmanifest  # PWA manifest & standalone icons
├── icons/                # App icons (SVG, 192px, 512px)
├── sync.js / config.js   # Optional Friends leaderboard client (disabled by default)
├── supabase.sql          # Optional schema & RPCs for Friends leaderboards
└── tests/                # Node native unit tests
```
