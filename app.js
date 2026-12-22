import { stats, parseQuips, pickQuip, eligible, closestThing, seasonStart, addDays, daysBetween, withPasses, totals, byPass } from './logic.js';
import * as sync from './sync.js';
import { dropdown, cascade, bindDropdowns } from './dropdown.js';
import { MOUNTAINS, tierKey, findTier, facets } from './presets.js';

const KEY = 'worth-it';
const app = document.getElementById('app');
const nav = document.getElementById('tabs');

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
};

let state = withPasses(read(KEY, null));
const used = read(`${KEY}-quips`, {});
let quips = { pools: {}, things: [] };
let shown = {};
let draft = null;
let boardTab = 'run';

const today = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = (n, dp = 0) => Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
const tag = (n, dp = 0) => (n == null ? '–' : `<sup>$</sup>${money(n, Math.abs(n) >= 100 ? 0 : dp)}`);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const shortDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

function save() {
  if (!write(KEY, state)) toast('This browser is not saving. Turn off private mode.');
  pushStats();
}

function pushStats() {
  if (sync.enabled && state && navigator.onLine) sync.push(stats(state, today())).catch(() => {});
}

/* ---------- quips ---------- */

function vars(s) {
  const last = s.days.at(-1);
  return {
    runs: last?.runs, hours: last?.hours, total_runs: s.runs, total_hours: s.hours, days: s.count, days_since: s.daysSince,
    days_left: s.daysLeft || null, streak: streak(s),
    per_run: s.perRun && `$${money(s.perRun, 2)}`, per_day: s.perDay && `$${money(s.perDay)}`,
    per_hour: s.perHour && `$${money(s.perHour, 2)}`,
    ahead: s.ahead > 0 ? `$${money(s.ahead)}` : null, behind: s.ahead < 0 ? `$${money(s.ahead)}` : null,
    pass_price: state && `$${money(state.passPrice)}`, ticket_price: state && `$${money(state.ticketPrice)}`,
    mountain: state && passFor(last?.passId).mountain, weekday: new Date().toLocaleDateString('en-US', { weekday: 'long' }),
    thing: closestThing(quips.things, s.perRun),
  };
}

/** The same stats as raw numbers, for preset conditions. */
function facts(s) {
  if (!state) return {};
  const last = s.days.at(-1);
  return {
    days: s.count, runs: last?.runs, hours: last?.hours, total_runs: s.runs, total_hours: s.hours,
    days_since: s.daysSince, days_left: s.daysLeft || null, streak: streak(s),
    per_run: s.perRun, per_day: s.perDay, per_hour: s.perHour,
    ahead: s.ahead > 0 ? s.ahead : null, behind: s.ahead < 0 ? -s.ahead : null,
    pass_price: state.passPrice, ticket_price: state.ticketPrice, passes: s.isPass ? state.passes.length : 0,
  };
}

function streak(s) {
  let n = 0;
  for (let i = s.days.length - 1; i >= 0; i--) {
    if (i === s.days.length - 1 || addDays(s.days[i].date, 1) === s.days[i + 1].date) n++;
    else break;
  }
  return n;
}

function line(name, s) {
  const key = name.toLowerCase();
  if (!(key in shown)) {
    shown[key] = pickQuip(key, eligible(quips.pools[key], facts(s)), vars(s), used);
    write(`${KEY}-quips`, used);
  }
  return shown[key];
}
const quip = (name, s) => `<div class="q">${esc(line(name, s))}</div>`;

/* ---------- shared pieces ---------- */

const PINE = 'M0-22L7-10H3L10 0H-10L-3-10H-7Z';
const chair = (i) => `<g class="chair" style="animation-delay:${-i * 6}s"><path d="M0 0V11M-6 11H6V16" fill="none" stroke="#17224d" stroke-width="2"/></g>`;
const scenery = () => `<circle cx="58" cy="-34" r="19" fill="#ffc43d"/>
    <path d="M0 62L58-4L98 34L146-22L232 62L292 12L360 66V101H0Z" fill="#fff" opacity=".38"/>
    <path d="M-10 30L370-50" stroke="#17224d" stroke-width="1.5"/>
    <g transform="translate(-10 30)">${[0, 1, 2].map(chair).join('')}</g>`;
const pines = () => [[22, 98, 1], [42, 101, 0.7], [318, 92, 0.8], [338, 97, 1.1]]
  .map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="${PINE}" fill="#17224d"/>`).join('');

function ridge(progress, label, scene) {
  const p = Math.max(0, Math.min(1, progress));
  let x = 30 + p * 210, y = 92 - (30 + p * 210) * (70 / 250), r = -15.6;
  if (progress >= 1) { x = 312; y = 45; r = 23; }
  return `<svg class="ridge" viewBox="${scene ? '0 -62 360 163' : '0 0 360 100'}" role="img" aria-label="${esc(label)}">
    ${scene ? scenery() : ''}<path class="ground" d="M0 92L250 22L360 70V101H0Z"/>
    ${scene ? pines() : ''}<path d="M250 24V2" stroke="#17224d" stroke-width="3.5"/>
    <path d="M251 3h24l-7 6.5 7 6.5h-24Z" fill="#ffc43d" stroke="#17224d" stroke-width="2"/>
    <g transform="translate(${x} ${y}) rotate(${r}) scale(1.5)"><g class="ski" data-skier>
      <g fill="none" stroke="#17224d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M-10-1H10Q13-1 13-4"/><path d="M-2-2L2-8L-3-12L1-16M0-13L8-10"/></g>
      <circle cx="3" cy="-21" r="4.5" fill="#17224d"/><rect x="-14" y="-28" width="30" height="32" fill="transparent"/>
    </g></g></svg>`;
}

const hero = (tone, title, sub, extra, art) =>
  `<header class="hero ${tone}"><div class="in"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}${extra || ''}</div>${art}</header>`;

const statRow = (items) => `<div class="stats">${items.map(([v, k]) => `<div><b class="num">${v}</b>${k}</div>`).join('')}</div>`;
const head = (a, b = '') => `<div class="head"><span>${a}</span><span>${b}</span></div>`;

const averages = (s) => statRow([
  s.isPass ? [tag(s.perDay), 'per day'] : [tag(s.cost), 'spent'],
  [tag(s.perRun, 2), 'per run'],
  [tag(s.perHour, 2), 'per hour'],
]);

/* ---------- screens ---------- */

const newKey = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const blankPass = () => ({ id: newKey(), mountainId: '', mountain: '', passTier: '', passPrice: '', ticketTier: '', ticketPrice: '' });

const setupDraft = () => ({ mode: state?.mode || 'pass', passes: state ? state.passes.map((p) => ({ ...p })) : [blankPass()] });
const passFor = (id) => state.passes.find((p) => p.id === id) || state.passes[0];

const input = (label, name, value, attrs) =>
  `<label class="field"><span>${label}</span><input name="${name}" value="${esc(value)}" ${attrs}></label>`;

function tierFields(label, kind, pass, i) {
  const tiers = MOUNTAINS[pass.mountainId]?.[kind] || [];
  const price = input(`${kind === 'pass' ? 'Pass' : 'Day ticket'} price $`, `${kind}Price:${i}`, pass[`${kind}Price`], 'type="number" inputmode="decimal" min="1" max="100000" step="any" required placeholder="0"');
  if (!tiers.length) return price;
  const saved = pass[`${kind}Tier`];
  // A tier saved before the price list changed keeps its price as a custom one.
  const selected = saved && saved !== 'custom' && !findTier(pass.mountainId, kind, saved) ? 'custom' : saved;
  const rows = tiers.map((t) => ({ key: tierKey(t), price: t.price, facets: facets(t) }));
  const prefer = kind === 'ticket' ? findTier(pass.mountainId, 'pass', pass.passTier)?.age : null;
  return cascade(label, `${kind}Tier:${i}`, selected, rows, prefer) + (selected === 'custom' ? price : '');
}

function passFields(pass, i, count, isPass) {
  const id = pass.mountainId;
  const mountains = [...Object.entries(MOUNTAINS).map(([value, m]) => ({ value, label: m.name })), { value: 'custom', label: 'Custom' }];
  return `${count > 1 ? `<div class="head"><span>Pass ${i + 1}</span><button type="button" class="link" data-remove="${i}">Remove</button></div>` : ''}
    ${dropdown('Mountain', `mountainId:${i}`, id, mountains)}
    ${id === 'custom' ? input('Name', `mountain:${i}`, pass.mountain || '', 'type="text" maxlength="40" placeholder="Name it"') : ''}
    ${id ? tierFields(isPass ? 'Pass' : 'Pass you skipped', 'pass', pass, i) + tierFields(isPass ? 'Day ticket to beat' : 'Day ticket you buy', 'ticket', pass, i)
      + `<p class="hint">${isPass ? 'What one day here costs without a pass. Every day you ski counts this much toward yours.' : 'What you pay for one day here.'}</p>` : ''}
    ${MOUNTAINS[id] ? `<p class="note">${esc(MOUNTAINS[id].note)}</p>` : ''}`;
}

function setup() {
  draft ||= setupDraft();
  const isPass = draft.mode === 'pass';
  const shownPasses = isPass ? draft.passes : draft.passes.slice(0, 1);
  const sum = shownPasses.reduce((n, p) => n + (Number(p.passPrice) || 0), 0);
  return hero('', 'What’d<br>you pay?', 'So we can tell you if it was worth it.', '', ridge(0, 'Skier at the bottom of the mountain')) +
    `<section>
    <div class="seg"><button type="button" data-mode="pass" aria-pressed="${isPass}">Season pass</button><button type="button" data-mode="tickets" aria-pressed="${!isPass}">Day tickets</button></div>
    <form data-form="setup">
      ${shownPasses.map((p, i) => passFields(p, i, shownPasses.length, isPass)).join('')}
      ${isPass && draft.passes.length < 6 ? '<button type="button" class="btn quiet" data-add-pass>+ Add another pass</button>' : ''}
      <button class="btn">${state ? 'Save changes' : 'Let’s find out'}</button>
    </form>
    ${state ? '<a class="btn quiet" href="#me">Cancel</a>' : ''}
    ${quip('Anticipation', stats({ mode: draft.mode, days: [], passPrice: sum, ticketPrice: +shownPasses[0].ticketPrice || 1 }, today()))}
    </section>`;
}

function editSetup(el) {
  const [name, i] = el.name.split(':');
  const pass = draft.passes[i];
  const { value } = el;
  pass[name] = value;
  if (name === 'mountainId') {
    const tiersFor = (kind) => (MOUNTAINS[value]?.[kind].length ? '' : 'custom');
    Object.assign(pass, { passTier: tiersFor('pass'), passPrice: '', ticketTier: tiersFor('ticket'), ticketPrice: '', mountain: MOUNTAINS[value]?.name || '' });
  } else if (name === 'passTier' || name === 'ticketTier') {
    const kind = name.replace('Tier', '');
    pass[`${kind}Price`] = findTier(pass.mountainId, kind, value)?.price ?? '';
  }
}

/** One stub per day ticket it takes to match the pass; skiing a day fills one in. */
function stubs(s) {
  const worth = s.ahead >= 0 && (s.isPass || s.ahead > 0);
  const even = s.days.findIndex((d) => (s.isPass ? d.total >= 0 : d.total > 0));
  const total = s.count + (worth ? 1 : s.daysLeft);
  const size = total <= 15 ? total : 12;
  const from = Math.max(0, Math.min(s.count - 8, total - size));
  const cells = Array.from({ length: size }, (_, n) => {
    const i = from + n;
    const day = s.days[i];
    if (day) return `<li class="${even >= 0 && i > even ? 'free' : 'used'}"><b>$${money(day.price)}</b><small>${shortDate(day.date)}</small></li>`;
    const amount = `<b>$${money(state.ticketPrice)}</b><small>Day ${i + 1}</small>`;
    return i === s.count ? `<li class="next"><a href="#log" aria-label="Log day ${i + 1}">${amount}</a></li>` : `<li>${amount}</li>`;
  }).join('');
  const bonus = even >= 0 ? s.count - even - 1 : 0;
  const title = !s.isPass ? (worth ? 'A pass would have won' : 'Days until a pass wins') : worth ? 'Tickets beaten' : 'Tickets to beat';
  const tally = worth ? plural(bonus, 'free day') : `${s.count} of ${total} days`;
  return `${head(title, tally)}<ol class="stubs">${cells}</ol>`;
}

function home(s) {
  const last = s.days.at(-1);
  if (!s.count) {
    return hero('sky', 'Fresh<br>snow.', s.isPass ? `${plural(s.daysLeft, 'ski day')} and your pass beats tickets.` : 'Log your first day and we’ll keep score.',
      quip('Fresh snow', s), ridge(0, 'No ski days yet', true)) +
      `<section>${stubs(s)}<a class="btn" href="#log">Log a day</a></section>`;
  }
  const progress = s.value / state.passPrice;
  const idle = s.daysSince >= 14;
  let title, sub, tone = s.worth ? '' : 'sky', mood;
  if (s.isPass) {
    if (s.worth) {
      title = s.ahead ? 'Yep.<br>Worth it.' : 'Dead<br>even.';
      sub = `Your season is at $${money(s.perDay)} a day. A ticket is $${money(state.ticketPrice)}.`;
      mood = s.days.length > 1 && s.days.at(-2).total >= 0 ? 'Gravity' : 'The summit';
    } else {
      title = `Not yet.<br>${s.daysLeft} to go.`;
      sub = `${plural(s.daysLeft, 'more ski day')} and your pass beats tickets.`;
      mood = s.daysLeft === 1 ? 'Almost there' : 'The uphill';
    }
  } else if (s.ahead > 0) {
    title = 'A pass<br>wins.';
    sub = `It would have saved you $${money(s.ahead)}.`;
    tone = '';
    mood = 'The summit';
  } else {
    title = 'Tickets win.<br>For now.';
    sub = `A $${money(state.passPrice)} pass would have cost $${money(s.ahead)} more.`;
    mood = 'Almost there';
  }
  return hero(tone, title, sub, quip(idle ? 'Stillness' : mood, s), ridge(progress, `$${money(s.value)} of tickets against a $${money(state.passPrice)} pass`, true)) +
    `<section>
    ${stubs(s)}
    ${head('Season so far', plural(s.count, 'day'))}
    ${averages(s)}
    ${s.isPass ? `<p class="hint">Ski once more and it’s $${money(state.passPrice / (s.count + 1))} a day.</p>` : ''}
    ${quip('Worth, in things', s)}
    ${head(last.date === today() ? 'Today' : 'Last day out')}
    <ul class="list"><li><a class="row" href="#log/${esc(last.id)}"><span><strong>${plural(last.runs, 'run')}, ${last.hours}h</strong><small>${shortDate(last.date)}</small></span><span class="edit">Edit</span></a></li></ul>
    ${quip(idle ? 'The itch' : 'Momentum', s)}
    <a class="btn" href="#log">Log a day</a>
    <button class="btn quiet" data-share>Share my season</button>
    </section>`;
}

function logDay(s, id) {
  if (!draft || draft.id !== id) {
    const d = state.days.find((x) => x.id === id);
    draft = d ? { ...d } : { id, passId: state.days.at(-1)?.passId ?? state.passes[0].id, date: today(), runs: 10, hours: 5, price: passFor(state.days.at(-1)?.passId).ticketPrice };
  }
  const editing = state.days.some((x) => x.id === id);
  const taken = state.days.some((x) => x.date === draft.date && x.id !== id);
  const step = (key, unit, by) => `<div class="step">
    <button type="button" data-step="${key}" data-by="${-by}" ${draft[key] <= 0 ? 'disabled' : ''} aria-label="Fewer ${unit}">−</button>
    <div><output>${draft[key]}</output><small>${unit}</small></div>
    <button type="button" data-step="${key}" data-by="${by}" aria-label="More ${unit}">+</button></div>`;
  return hero('', editing ? 'Fix<br>that day.' : 'Log a<br>day.', '', '', ridge(Math.min(s.value / state.passPrice, 0.95), 'Skier on the mountain')) +
    `<section>
    <div class="step"><button type="button" data-date="-1" aria-label="Day before" ${draft.date <= seasonStart(today()) ? 'disabled' : ''}>−</button>
      <div><input type="date" value="${draft.date}" min="${seasonStart(today())}" max="${today()}" aria-label="Date"><br><small>${draft.date === today() ? 'today' : shortDate(draft.date)}</small></div>
      <button type="button" data-date="1" aria-label="Day after" ${draft.date >= today() ? 'disabled' : ''}>+</button></div>
    ${s.isPass && state.passes.length > 1 ? dropdown('Mountain', 'passId', passFor(draft.passId).id, state.passes.map((p, i) => ({ value: p.id, label: p.mountain || `Pass ${i + 1}` }))) : ''}
    ${step('runs', 'runs', 1)}
    ${step('hours', 'hours', 0.5)}
    <label class="field"><span>${s.isPass ? 'Ticket that day $' : 'You paid $'}</span><input name="price" type="number" inputmode="decimal" min="0" max="100000" step="any" value="${draft.price}"></label>
    ${quip('Counting', s)}
    <button class="btn" data-save>${taken ? 'Replace that day' : 'Save day'}</button>
    ${editing ? '<button class="btn quiet down" data-delete>Delete this day</button>' : ''}
    </section>`;
}

function curve(s) {
  const max = Math.max(20, s.count + 6);
  const top = Math.max(state.passPrice / (s.count === 1 ? 1 : 2), state.ticketPrice * 1.5);
  const x = (d) => 52 + ((d - 1) / (max - 1)) * 258;
  const y = (v) => 130 - (Math.min(v, top) / top) * 118;
  const from = Math.max(1, state.passPrice / top);
  const pts = [];
  for (let d = from; d < max; d += 0.25) pts.push(`${x(d).toFixed(1)},${y(state.passPrice / d).toFixed(1)}`);
  pts.push(`${x(max)},${y(state.passPrice / max).toFixed(1)}`);
  const you = s.count
    ? `<circle cx="${x(s.count)}" cy="${y(s.perDay)}" r="7" fill="#ffc43d" stroke="#17224d" stroke-width="2.5"/><text x="${x(s.count) + 8}" y="${y(s.perDay) - 6}">you</text>` : '';
  const next = state.passPrice / (s.count + 1);
  const note = s.count ? `Day ${s.count + 1} takes $${money(s.perDay - next)} off your cost per day.` : 'Every day out makes the pass cheaper.';
  return `${head('Cost per day', 'by days skied')}<div class="card">
    <svg class="chart" viewBox="0 0 320 150" role="img" aria-label="Cost per day falls as you ski more. A ticket is $${money(state.ticketPrice)}.">
    <line x1="52" x2="310" y1="${y(state.ticketPrice)}" y2="${y(state.ticketPrice)}" stroke="#b93412" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="310" y="${y(state.ticketPrice) - 5}" text-anchor="end">$${money(state.ticketPrice)} ticket</text>
    <polyline points="${pts.join(' ')}" fill="none" stroke="#2455e6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${you}
    <text x="0" y="${y(top) + 4}">$${money(top)}</text><text x="0" y="134">$0</text>
    <text x="52" y="148">1 day</text><text x="310" y="148" text-anchor="end">${max}</text></svg>
    <p class="note">${note}</p>${quip('Fading returns', s)}</div>`;
}

function heat(s) {
  const year = Number(seasonStart(today()).slice(0, 4));
  const from = [`${year}-11-01`, s.days[0]?.date].filter(Boolean).sort()[0];
  const to = [`${year + 1}-04-30`, s.days.at(-1)?.date].filter(Boolean).sort().at(-1);
  const first = addDays(from, -((new Date(`${from}T12:00:00Z`).getUTCDay() + 6) % 7));
  const weeks = Math.floor(daysBetween(first, to) / 7) + 1;
  const byDate = Object.fromEntries(s.days.map((d) => [d.date, d]));
  let cells = '', months = '', seen = '';
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      const date = addDays(first, w * 7 + d);
      const hit = byDate[date];
      const fill = hit ? (hit.runs < 8 ? '#ffc43d' : hit.runs < 15 ? '#ff5a36' : '#17224d') : date <= today() ? '#e8d9bd' : '#f4ead6';
      cells += `<rect x="${w * 11.8}" y="${16 + d * 11.8}" width="9.6" height="9.6" rx="2" fill="${fill}"><title>${shortDate(date)}${hit ? `: ${plural(hit.runs, 'run')}` : ''}</title></rect>`;
      const month = shortDate(date).slice(0, 3);
      if ((date.endsWith('-01') || (w === 0 && d === 0 && Number(date.slice(8)) < 15)) && month !== seen && w < weeks - 2) {
        months += `<text x="${w * 11.8}" y="10">${month}</text>`;
        seen = month;
      }
    }
  }
  return `${head('Ski days', `${s.count} this season`)}<div class="card">
    <svg class="chart" viewBox="0 0 ${weeks * 11.8 - 2} 99" role="img" aria-label="${plural(s.count, 'ski day')} this season">${months}${cells}</svg>
    <div class="legend">Fewer runs<i style="background:#ffc43d"></i><i style="background:#ff5a36"></i><i style="background:#17224d"></i>More</div>
    ${quip('Filling in', s)}</div>`;
}

function eachPass(s) {
  if (!s.isPass || state.passes.length < 2) return '';
  const rows = byPass(s.days, state.passes).map((p, i) => `<li><div class="row"><span><strong>${esc(p.mountain || `Pass ${i + 1}`)}</strong><small>${plural(p.count, 'day')}, $${money(p.passPrice)} pass</small></span>
    <span class="fig ${p.ahead < 0 ? 'down' : 'up'}">${p.ahead < 0 ? '−' : '+'}${tag(p.ahead)}</span></div></li>`).join('');
  return `${head('Each pass', 'against its tickets')}<ul class="list">${rows}</ul>`;
}

function season(s) {
  const title = !s.count ? 'Your<br>season.'
    : s.isPass ? `<span class="big">${s.ahead < 0 ? '' : '+'}${tag(s.ahead)}</span>${s.ahead < 0 ? 'to go' : 'ahead'}`
      : `<span class="big">${tag(s.cost)}</span>on tickets`;
  const sub = !s.count ? 'Nothing logged yet.' : s.isPass ? `Tickets would have cost you $${money(s.value)}.` : `A pass is $${money(state.passPrice)}.`;
  const rows = [...s.days].reverse().map((d) => `<li><a class="row" href="#log/${esc(d.id)}">
    <span><strong>${shortDate(d.date)}</strong><small>${s.isPass && state.passes.length > 1 ? `${esc(passFor(d.passId).mountain || 'Other')}, ` : ''}${plural(d.runs, 'run')}, ${d.hours}h</small></span>
    ${s.isPass ? `<span class="fig ${d.total < 0 ? 'down' : 'up'}">${d.total < 0 ? '−' : '+'}${tag(d.total)}</span>` : `<span class="fig">${tag(d.price)}</span>`}</a></li>`).join('');
  return hero('blue', title, sub, quip('The long view', s), ridge(s.value / state.passPrice, 'Progress toward break even')) +
    `<section>${eachPass(s)}${curve(s)}${heat(s)}
    ${rows ? `${head('Every day', s.isPass ? 'running total' : 'paid')}<ul class="list">${rows}</ul>${quip('Leaving the bill behind', s)}` : ''}
    </section>`;
}

function me(s) {
  const names = (s.isPass ? state.passes : state.passes.slice(0, 1)).map((p) => p.mountain).filter(Boolean);
  return hero('', 'You.', `${names.length ? `${esc(names.join(' and '))}. ` : ''}${s.isPass ? (state.passes.length > 1 ? `${state.passes.length} passes, $${money(state.passPrice)}` : `Pass, $${money(state.passPrice)}`) : `Tickets, $${money(state.ticketPrice)} a day`}.`, '', ridge(s.value / state.passPrice, 'Skier on the mountain')) +
    `<section><a class="btn" href="#setup">Passes and prices</a></section>`;
}

/* ---------- friends ---------- */

async function friends(s) {
  const art = ridge(0.55, 'Skier on the mountain');
  if (!sync.enabled) return hero('blue', 'Friends.', 'The leaderboard is not switched on yet.', '', art);
  let rows;
  try {
    await sync.push(s);
    rows = await sync.board();
  } catch {
    return hero('blue', 'Friends.', 'Couldn’t reach the leaderboard. Your days are safe on this phone.', '', art) +
      `<section><button class="btn" data-retry>Try again</button></section>`;
  }
  const invite = new URLSearchParams(location.search).get('join');
  const mine = rows.find((r) => r.me);
  if (!mine || (invite && invite !== mine.code)) {
    return hero('blue', invite ? 'You’re<br>invited.' : 'Bring<br>friends.', 'Pick the name they’ll see.', quip('The rivalry', s), art) +
      `<section><form data-form="group"><label class="field"><span>Name</span><input name="name" maxlength="24" required placeholder="You" value="${esc(mine?.name || '')}"></label>
      <button class="btn">${invite ? 'Join them' : 'Start a group'}</button></form></section>`;
  }
  const metric = {
    run: { value: (r) => (r.runs ? r.cost / r.runs : null), sort: (a, b) => a - b, show: (v) => tag(v, 2), rule: 'Cheapest runs wins.' },
    days: { value: (r) => r.days, sort: (a, b) => b - a, show: String, rule: 'Most days wins.' },
    runs: { value: (r) => r.runs, sort: (a, b) => b - a, show: String, rule: 'Most runs wins.' },
  }[boardTab];
  const ranked = rows.map((r) => ({ ...r, v: metric.value(r) }))
    .sort((a, b) => (a.v == null) - (b.v == null) || metric.sort(a.v, b.v));
  const place = ranked.findIndex((r) => r.me) + 1;
  const suffix = ['th', 'st', 'nd', 'rd'][place % 100 > 10 && place % 100 < 14 ? 0 : place % 10] || 'th';
  const seg = [['run', 'Per run'], ['days', 'Days'], ['runs', 'Runs']]
    .map(([k, label]) => `<button type="button" data-board="${k}" aria-pressed="${k === boardTab}">${label}</button>`).join('');
  return hero('blue', `You’re<br>${place}${suffix}.`, metric.rule, quip('The rivalry', s), art) +
    `<section><div class="seg">${seg}</div><ul class="list">${ranked.map((r, i) => `<li><div class="row ${r.me ? 'me' : ''}">
      <span><strong>${i + 1}. ${esc(r.name)}</strong><small>${plural(r.days, 'day')}, ${plural(r.runs, 'run')}</small></span><span class="fig">${r.v == null ? '–' : metric.show(r.v)}</span></div></li>`).join('')}</ul>
    <button class="btn" data-invite="${esc(mine.code)}">Invite a friend</button>
    <button class="btn quiet" data-leave>Leave this group</button></section>`;
}

/* ---------- router and events ---------- */

const TABS = [
  ['today', 'Today', 'M3 20L10 7l4 7 2-3 5 9Z'],
  ['season', 'Season', 'M4 6h16v15H4ZM4 11h16M9 3v5M15 3v5'],
  ['friends', 'Friends', 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7ZM2 20c1-7 13-7 14 0M16 5a3 3 0 010 6M18 15c2 1 3 2 4 5'],
  ['me', 'Me', 'M12 12a4 4 0 100-8 4 4 0 000 8ZM4 21c1-8 15-8 16 0'],
];

const route = () => location.hash.slice(1).split('/');
let ticket = 0;
let onScreen = '';
const FOCUS = ['data-step', 'data-by', 'data-date', 'data-mode', 'data-board', 'data-trigger', 'data-add-pass', 'name', 'type'];

async function render() {
  const mine = ++ticket;
  let [page, id] = route();
  if (!state) page = 'setup';
  else if (!page) page = new URLSearchParams(location.search).has('join') ? 'friends' : 'today';
  const s = state && stats(state, today());
  nav.hidden = !state || page === 'setup';
  nav.innerHTML = TABS.map(([k, label, d]) => `<a href="#${k}" ${k === page ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${label}</a>`).join('');
  const screens = {
    setup, today: () => home(s), season: () => season(s), me: () => me(s), friends: () => friends(s),
    log: () => logDay(s, id || (draft?.isNew ? draft.id : newId())),
  };
  const key = `${page}/${id || ''}`;
  const fresh = key !== onScreen;
  if (page === 'friends' && fresh && sync.enabled) {
    app.innerHTML = hero('blue', 'Friends.', 'Checking the leaderboard…', '', ridge(0.55, 'Skier on the mountain'));
  }
  const html = await (screens[page] || screens.today)();
  if (mine !== ticket) return;
  const active = app.contains(document.activeElement) ? document.activeElement : null;
  const selector = active && FOCUS.filter((a) => active.hasAttribute(a)).map((a) => `[${a}="${CSS.escape(active.getAttribute(a))}"]`).join('');
  app.classList.toggle('still', !fresh);
  app.innerHTML = html;
  onScreen = key;
  if (selector) app.querySelector(selector)?.focus({ preventScroll: true });
}

function newId() {
  const id = newKey();
  draft = { ...({ id, passId: state.days.at(-1)?.passId ?? state.passes[0].id, date: today(), runs: 10, hours: 5, price: passFor(state.days.at(-1)?.passId).ticketPrice }), isNew: true };
  return id;
}

let toastTimer;
function toast(message) {
  if (!message) return;
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 3200);
}

async function share(text, url) {
  try {
    if (navigator.share) return await navigator.share({ title: 'Worth It?', text, url });
    await navigator.clipboard.writeText(`${text} ${url}`);
    toast('Copied');
  } catch (e) {
    if (e.name !== 'AbortError') toast('Couldn’t share from this browser');
  }
}

app.addEventListener('click', async (e) => {
  const t = e.target.closest('button, [data-skier]');
  if (!t) return;
  const { mode, step, by, date, board, invite } = t.dataset;
  if (t.hasAttribute('data-skier')) toast(line('Gravity', stats(state || { mode: 'pass', passPrice: 1, ticketPrice: 1, days: [] }, today())));
  else if (mode) { draft.mode = mode; render(); }
  else if (t.hasAttribute('data-add-pass')) { draft.passes.push(blankPass()); render(); }
  else if (t.dataset.remove) { draft.passes.splice(Number(t.dataset.remove), 1); render(); }
  else if (step) { draft[step] = Math.min(step === 'hours' ? 24 : 200, Math.max(0, draft[step] + Number(by))); render(); }
  else if (date) { draft.date = addDays(draft.date, Number(date)); render(); }
  else if (t.hasAttribute('data-save')) {
    const { isNew, ...day } = draft;
    state.days = [...state.days.filter((d) => d.id !== day.id && d.date !== day.date), day];
    save();
    shown = {};
    draft = null;
    location.hash = 'today';
    toast(line('Tracks in the snow', stats(state, today())) || 'Day saved');
  } else if (t.hasAttribute('data-delete') && confirm('Delete this day?')) {
    state.days = state.days.filter((d) => d.id !== draft.id);
    save();
    draft = null;
    location.hash = 'season';
  } else if (board) { boardTab = board; render(); }
  else if (invite) share('Think your pass is worth it? Prove it.', `${location.origin}${location.pathname}?join=${invite}`);
  else if (t.hasAttribute('data-share')) {
    const s = stats(state, today());
    share(`Worth It? ${plural(s.count, 'ski day')}, ${plural(s.runs, 'run')}${s.perRun ? `, $${money(s.perRun, 2)} a run` : ''}.`, `${location.origin}${location.pathname}`);
  } else if (t.hasAttribute('data-retry')) render();
  else if (t.hasAttribute('data-leave') && confirm('Leave this group?')) {
    try { await sync.leaveGroup(); } catch { toast('Couldn’t leave. Check your signal.'); }
    render();
  }
});

const inSetup = (el) => el.form?.dataset.form === 'setup';
app.addEventListener('input', (e) => {
  if (inSetup(e.target) && e.target.tagName === 'INPUT') editSetup(e.target);
});

app.addEventListener('change', (e) => {
  if (inSetup(e.target)) return;
  if (e.target.type === 'date' && e.target.value) {
    const first = seasonStart(today());
    draft.date = e.target.value > today() ? today() : e.target.value < first ? first : e.target.value;
    render();
  } else if (e.target.name === 'price' && draft) draft.price = Math.max(0, Number(e.target.value) || 0);
});

app.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  if (e.target.dataset.form === 'setup') {
    const held = draft.mode === 'pass' ? draft.passes : draft.passes.slice(0, 1);
    if (!held.every((p) => Number(p.passPrice) > 0 && Number(p.ticketPrice) > 0)) return toast('Pick a mountain and both prices for each pass.');
    const passes = draft.passes
      .filter((p) => Number(p.passPrice) > 0 && Number(p.ticketPrice) > 0)
      .map((p) => ({ ...p, mountain: (p.mountain || '').trim(), passPrice: Number(p.passPrice), ticketPrice: Number(p.ticketPrice) }));
    const old = state?.passes || [];
    // A corrected ticket price reaches the days that used the old one.
    const days = (state?.days || []).map((d) => {
      const was = old.find((p) => p.id === d.passId) || old[0];
      const now = passes.find((p) => p.id === d.passId) || passes[0];
      return { ...d, passId: now.id, price: d.price === was?.ticketPrice ? now.ticketPrice : d.price };
    });
    state = { mode: draft.mode, passes, days, ...totals(draft.mode, passes) };
    save();
    draft = null;
    shown = {};
    location.hash = new URLSearchParams(location.search).has('join') ? 'friends' : 'today';
    render();
    return;
  }
  const invite = new URLSearchParams(location.search).get('join');
  e.target.querySelector('button').disabled = true;
  try {
    if (invite) await sync.joinGroup(invite, data.name.trim());
    else await sync.createGroup(data.name.trim());
    history.replaceState(null, '', `${location.pathname}#friends`);
  } catch {
    toast(invite ? 'That invite didn’t work. Ask for a new link.' : 'Couldn’t start a group. Check your signal.');
  }
  onScreen = '';
  render();
});

bindDropdowns(app, (name, value) => {
  if (name === 'passId') Object.assign(draft, { passId: value, price: passFor(value).ticketPrice });
  else editSetup({ name, value });
  render();
});

addEventListener('hashchange', () => { shown = {}; draft = null; scrollTo(0, 0); render(); });
addEventListener('online', pushStats);

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

fetch('quips.md')
  .then((r) => (r.ok ? r.text() : ''))
  .then((text) => { quips = parseQuips(text); })
  .catch(() => {})
  .finally(render);
