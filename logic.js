const DAY = 86400000;
const utc = (iso) => Date.parse(`${iso}T00:00:00Z`);

export const daysBetween = (a, b) => Math.round((utc(b) - utc(a)) / DAY);
export const addDays = (iso, n) => new Date(utc(iso) + n * DAY).toISOString().slice(0, 10);

/** Seasons run July to June so one winter never splits across two years. */
export function seasonStart(today) {
  const [y, m] = today.split('-').map(Number);
  return `${m >= 7 ? y : y - 1}-07-01`;
}

export function stats(state, today) {
  const start = seasonStart(today);
  const end = `${Number(start.slice(0, 4)) + 1}-07-01`;
  const isPass = state.mode === 'pass';
  const list = state.days
    .filter((d) => d.date >= start && d.date < end)
    .sort((a, b) => a.date.localeCompare(b.date));
  let value = 0;
  const days = list.map((d) => {
    value += d.price;
    return { ...d, total: value - state.passPrice };
  });
  const count = days.length;
  const runs = days.reduce((n, d) => n + d.runs, 0);
  const hours = days.reduce((n, d) => n + d.hours, 0);
  const cost = isPass ? state.passPrice : value;
  const ahead = value - state.passPrice;
  const worth = isPass && ahead >= 0;
  const short = -ahead / state.ticketPrice;
  let daysLeft = 0;
  if (isPass && ahead < 0) daysLeft = Math.ceil(short);
  if (!isPass && ahead <= 0) daysLeft = Math.floor(short) + 1;
  return {
    isPass, days, count, runs, hours, cost, value, ahead, worth, daysLeft,
    perDay: count ? cost / count : null,
    perRun: runs ? cost / runs : null,
    perHour: hours ? cost / hours : null,
    daysSince: count ? daysBetween(days[count - 1].date, today) : null,
  };
}

/** "days > 3 and runs >= 20" as [name, op, number] rules, or null if any part is unreadable. */
function parseWhen(text) {
  const rules = text.split(/\s+and\s+/i).map((part) => part.replace(/[$,]/g, '').match(/^(\w+)\s*(>=|<=|>|<|=)\s*(\d+(?:\.\d+)?)$/));
  return rules.every(Boolean) ? rules.map(([, name, op, n]) => [name.toLowerCase(), op, Number(n)]) : null;
}

const OPS = { '>': (a, b) => a > b, '<': (a, b) => a < b, '>=': (a, b) => a >= b, '<=': (a, b) => a <= b, '=': (a, b) => a === b };

/** The lines that can show right now: all the free ones, plus presets whose condition is true. */
export function eligible(pool, facts) {
  return (pool || [])
    .filter((q) => typeof q === 'string' || q.when.every(([name, op, n]) => facts[name] != null && OPS[op](facts[name], n)))
    .map((q) => (typeof q === 'string' ? q : q.text));
}

export function parseQuips(markdown) {
  const pools = {};
  const things = [];
  const unreadable = [];
  let pool = null;
  let when; // undefined: no preset. null: a preset we could not read, so its lines stay hidden.
  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith('##### ')) {
      when = parseWhen(line.slice(6).replace(/^\s*when\s+/i, '').trim());
      if (!when) unreadable.push(line);
    } else if (line.startsWith('#### ')) {
      when = undefined;
    } else if (line.startsWith('### ')) {
      when = undefined;
      pool = pools[line.slice(4).trim().toLowerCase()] = [];
    } else if (line.startsWith('## ')) {
      pool = null;
      when = undefined;
    } else if (line.startsWith('|')) {
      const [name, price] = line.split('|').slice(1).map((c) => c.trim());
      const n = Number(String(price).replace(/[$,]/g, ''));
      if (name && n > 0) things.push({ name, price: n });
    } else if (pool && line.startsWith('- ') && line.slice(2).trim()) {
      const text = line.slice(2).trim();
      if (when === undefined) pool.push(text);
      else if (when) pool.push({ text, when });
    }
  }
  return { pools, things, unreadable };
}

export function closestThing(things, price) {
  if (price == null || !things.length) return null;
  return things.reduce((a, b) => (Math.abs(b.price - price) < Math.abs(a.price - price) ? b : a)).name;
}

/** `used` is mutated and should be persisted by the caller. */
export function pickQuip(key, pool, vars, used, random = Math.random) {
  const has = (name) => vars[name] != null && vars[name] !== '';
  const usable = (pool || []).filter((q) => [...q.matchAll(/\{(\w+)\}/g)].every((m) => has(m[1])));
  if (!usable.length) return '';
  let seen = used[key] || [];
  let fresh = usable.filter((q) => !seen.includes(q));
  if (!fresh.length) {
    seen = [];
    fresh = usable;
  }
  const quip = fresh[Math.floor(random() * fresh.length)];
  used[key] = [...seen, quip];
  return quip.replace(/\{(\w+)\}/g, (_, name) => vars[name]);
}

/** Saves from before multiple passes had the one pass's fields at the top level. */
export function withPasses(state) {
  if (!state || state.passes) return state;
  const { mountainId, mountain, passTier, passPrice, ticketTier, ticketPrice } = state;
  return {
    ...state,
    passes: [{ id: 'p1', mountainId: mountainId || 'custom', mountain, passTier: passTier || 'custom', passPrice, ticketTier: ticketTier || 'custom', ticketPrice }],
    days: state.days.map((d) => ({ ...d, passId: 'p1' })),
  };
}

export function totals(mode, passes) {
  const held = mode === 'pass' ? passes : passes.slice(0, 1);
  const sum = (key) => held.reduce((n, p) => n + Number(p[key]), 0);
  return { passPrice: sum('passPrice'), ticketPrice: Math.round((sum('ticketPrice') / held.length) * 100) / 100 };
}

/** Days from a removed pass count toward the first one. */
export function byPass(days, passes) {
  const known = new Set(passes.map((p) => p.id));
  return passes.map((p, i) => {
    const mine = days.filter((d) => d.passId === p.id || (i === 0 && !known.has(d.passId)));
    return { ...p, count: mine.length, ahead: mine.reduce((n, d) => n + d.price, 0) - p.passPrice };
  });
}
