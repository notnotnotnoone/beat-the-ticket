// Listboxes styled like the rest of the app, with the keyboard behaviour of a native select.
// `dropdown` is a flat list. `cascade` asks one question at a time and narrows as you answer.
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const dollars = (n) => `$${n.toLocaleString('en-US')}`;
const SHOWN = 4;
const menus = new Map();

/** tiers: [{ key, price, facets: [[question, answer], ...] }] and path: answers so far. */
export function stepFor(tiers, path) {
  let pool = tiers;
  const crumbs = [];
  const last = tiers[0].facets.length - 1;
  let level = 0;
  for (; level < last; level++) {
    const answers = [...new Set(pool.map((t) => t.facets[level][1]))];
    const answer = answers.length === 1 ? answers[0] : path[level];
    if (!answers.includes(answer)) break;
    if (answers.length > 1) crumbs.push({ level, label: answer });
    pool = pool.filter((t) => t.facets[level][1] === answer);
  }
  const final = level === last;
  const choices = [...new Set(pool.map((t) => t.facets[level][1]))].map((label) => {
    const matches = pool.filter((t) => t.facets[level][1] === label);
    return { label, price: Math.min(...matches.map((t) => t.price)), key: final ? matches[0].key : null };
  });
  return { level, title: tiers[0].facets[level][0], crumbs, choices };
}

const row = (attrs, label, detail = '', selected = false) =>
  `<li role="option" tabindex="-1" aria-selected="${selected}" ${attrs}><span>${esc(label)}</span>${detail ? `<b>${esc(detail)}</b>` : ''}</li>`;
const heading = (text) => `<li class="dd-group" role="presentation">${esc(text)}</li>`;

function shell(label, name, shown, items) {
  return `<div class="dd" data-dd="${name}">
    <button type="button" class="field" data-trigger="${name}" aria-haspopup="listbox" aria-expanded="false"><span>${esc(label)}</span>${shown}</button>
    <ul role="listbox" aria-label="${esc(label)}" hidden>${items}</ul></div>`;
}
const trigger = (main, small) => (main
  ? `<strong>${esc(main)}${small ? `<small>${esc(small)}</small>` : ''}</strong>`
  : '<strong class="empty">Pick one</strong>');

/** options: [{ value, label }] */
export function dropdown(label, name, selected, options) {
  menus.delete(name);
  const current = options.find((o) => o.value === selected);
  return shell(label, name, trigger(current?.label),
    options.map((o) => row(`data-value="${esc(o.value)}"`, o.label, '', o === current)).join(''));
}

function steps(menu) {
  const { level, title, crumbs, choices } = stepFor(menu.tiers, menu.path);
  const hidden = menu.more ? 0 : Math.max(0, choices.length - SHOWN);
  const visible = hidden ? choices.slice(0, SHOWN) : choices;
  return [
    ...crumbs.map((c) => row(`data-back="${c.level}" class="dd-back"`, `‹ ${c.label}`)),
    heading(title),
    ...visible.map((c) => (c.key
      ? row(`data-value="${esc(c.key)}"`, c.label, dollars(c.price), c.key === menu.selected)
      : row(`data-answer="${esc(c.label)}" data-level="${level}"`, c.label, `from ${dollars(c.price)}`))),
    hidden ? row('data-more class="dd-more"', `See more (${hidden})`) : '',
    row('data-value="custom" class="dd-custom"', 'Custom price', '', menu.selected === 'custom'),
  ].join('');
}

/** `prefer` is an age from another menu, such as your pass, used to skip the first question. */
export function cascade(label, name, selected, tiers, prefer) {
  const current = tiers.find((t) => t.key === selected);
  const word = prefer?.split(' ')[0];
  const age = word && tiers.find((t) => t.facets[0][1].split(' ')[0] === word)?.facets[0][1];
  const path = current ? current.facets.map((f) => f[1]) : age ? [age] : [];
  const menu = { tiers, selected, path, more: false };
  menus.set(name, menu);
  const shown = current
    ? trigger(`${current.facets[0][1]} · ${dollars(current.price)}`, current.facets.slice(1).map((f) => f[1]).join(', '))
    : trigger(selected === 'custom' ? 'Custom price' : '');
  return shell(label, name, shown, steps(menu));
}

export function bindDropdowns(root, onPick) {
  const parts = (dd) => ({ button: dd.querySelector('button'), list: dd.querySelector('ul') });
  const optionsIn = (dd) => [...dd.querySelectorAll('[role=option]')];
  const close = (dd, refocus) => {
    const { button, list } = parts(dd);
    list.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (refocus) button.focus();
  };
  const closeOthers = (keep) => root.querySelectorAll('.dd').forEach((dd) => dd !== keep && close(dd));
  const focusFirst = (dd) => {
    const options = optionsIn(dd);
    const start = options.find((o) => o.getAttribute('aria-selected') === 'true')
      || options.find((o) => !o.matches('.dd-back')) || options[0];
    start?.focus({ preventScroll: true });
    parts(dd).list.scrollIntoView({ block: 'nearest' });
  };
  const open = (dd) => {
    closeOthers(dd);
    parts(dd).list.hidden = false;
    parts(dd).button.setAttribute('aria-expanded', 'true');
    parts(dd).list.scrollTop = 0;
    focusFirst(dd);
  };
  const redraw = (dd) => {
    parts(dd).list.innerHTML = steps(menus.get(dd.dataset.dd));
    parts(dd).list.scrollTop = 0;
    focusFirst(dd);
  };
  const back = (dd, level) => {
    const menu = menus.get(dd.dataset.dd);
    menu.path = menu.path.slice(0, level);
    menu.more = false;
    redraw(dd);
  };
  const choose = (dd, option) => {
    const menu = menus.get(dd.dataset.dd);
    const { answer, level, value } = option.dataset;
    if ('more' in option.dataset) { menu.more = true; redraw(dd); }
    else if ('back' in option.dataset) back(dd, Number(option.dataset.back));
    else if (answer !== undefined) {
      menu.path = [...menu.path.slice(0, Number(level)), answer];
      menu.more = false;
      redraw(dd);
    } else {
      close(dd, true);
      onPick(dd.dataset.dd, value);
    }
  };

  document.addEventListener('click', (e) => {
    const dd = e.target.closest?.('.dd');
    if (!dd) return closeOthers();
    const option = e.target.closest('[role=option]');
    if (option) choose(dd, option);
    else if (e.target.closest('button')) parts(dd).list.hidden ? open(dd) : close(dd);
  });

  root.addEventListener('keydown', (e) => {
    const dd = e.target.closest('.dd');
    if (!dd) return;
    if (parts(dd).list.hidden) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(dd); }
      return;
    }
    const options = optionsIn(dd);
    const at = options.indexOf(document.activeElement);
    const move = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: options.length - 1 }[e.key];
    if (move !== undefined) {
      e.preventDefault();
      options[Math.max(0, Math.min(options.length - 1, move))].focus();
    } else if ((e.key === 'Enter' || e.key === ' ') && at >= 0) {
      e.preventDefault();
      choose(dd, options[at]);
    } else if (e.key === 'ArrowLeft') {
      const crumbs = options.filter((o) => 'back' in o.dataset);
      if (crumbs.length) { e.preventDefault(); back(dd, Number(crumbs.at(-1).dataset.back)); }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close(dd, true);
    } else if (e.key === 'Tab') {
      close(dd);
    }
  });
}
