const $ = id => document.getElementById(id);
const mobile = matchMedia('(max-width:850px)');
const reader = $('reader');
const menu = new Map();
const groups = [];
let selected;

function drawer(open) {
  document.body.classList.toggle('open', mobile.matches && open);
  document.body.classList.toggle('collapsed', !mobile.matches && !open);
  $('toggle').setAttribute('aria-expanded', String(open));
  document.querySelector('main').inert = mobile.matches && open;
  if (mobile.matches && open) $('close').focus();
}
function hide() { drawer(false); $('toggle').focus(); }
$('toggle').onclick = () => drawer($('toggle').getAttribute('aria-expanded') !== 'true');
$('close').onclick = $('shade').onclick = hide;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('open')) hide();
});
mobile.addEventListener('change', () => drawer(!mobile.matches));
drawer(!mobile.matches);

function element(parent, tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}
function icon(parent, name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#' + name);
  svg.append(use);
  parent.append(svg);
}
for (const volume of catalog) {
  $('volume').add(new Option(volume.name, volume.id));
  const section = element($('files'), 'section');
  const head = element(section, 'div');
  head.className = 'season';
  element(head, 'strong', volume.name);
  element(head, 'small', volume.environment);
  const heroes = new Map();
  for (const report of volume.reports) {
    if (!heroes.has(report.hero)) {
      const box = element(section, 'details');
      box.open = true;
      const title = element(box, 'summary');
      icon(title, 'arrow');
      element(title, 'span', report.hero);
      const count = element(title, 'small');
      const group = {box, count, list: element(box, 'ul'), entries: []};
      heroes.set(report.hero, group);
      groups.push(group);
    }
    const group = heroes.get(report.hero);
    const item = element(group.list, 'li');
    const a = element(item, 'a');
    a.href = report.path;
    a.target = 'reader';
    a.dataset.id = report.id;
    icon(a, 'book');
    element(a, 'span', report.title);
    element(a, 'small', 'v' + report.version);
    const label = [volume.name, report.hero, report.title, 'v' + report.version].join(' · ');
    const entry = {a, item, volume, report, label, query: normalize(label + volume.environment)};
    group.entries.push(entry);
    menu.set(report.id, entry);
    a.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      if (mobile.matches) hide();
      if (selected !== entry) location.hash = report.id;
    };
  }
}
function normalize(s) { return s.toLowerCase().replace(/[\s·-]/g, ''); }
function filter() {
  const terms = $('query').value.trim().split(/\s+/).map(normalize);
  const v = $('volume').value;
  let total = 0;
  for (const {box, count, entries} of groups) {
    let n = 0;
    for (const entry of entries) {
      entry.item.hidden = (v && v !== entry.volume.id) || !terms.every(t => entry.query.includes(t));
      if (!entry.item.hidden) n++;
    }
    box.hidden = !n;
    if (n && (v || terms[0])) box.open = true;
    count.textContent = n + ' 篇';
    total += n;
  }
  for (const section of $('files').children) {
    section.hidden = !section.querySelector('details:not([hidden])');
  }
  $('count').textContent = total + ' / ' + menu.size + ' 篇';
  $('empty').hidden = total > 0;
}
function reset() {
  $('query').value = '';
  $('volume').value = '';
  filter();
}
$('query').oninput = $('volume').onchange = filter;
$('clear').onclick = reset;
function mark(entry) {
  selected?.a.removeAttribute('aria-current');
  selected = entry;
  if (entry.item.hidden) reset();
  entry.a.setAttribute('aria-current', 'page');
  entry.a.closest('details').open = true;
  $('current').textContent = entry.label;
  document.title = entry.label + ' | 配将攻略手册';
  reader.title = entry.label;
  $('original').href = entry.a.href;
}
function navigate() {
  const entry = menu.get(location.hash.slice(1)) || menu.values().next().value;
  if (!entry || selected === entry) return;
  mark(entry);
  // Use one history entry per directory selection.
  try { reader.contentWindow.location.replace(entry.a.href); }
  catch { reader.src = entry.a.href; }
}
window.addEventListener('hashchange', navigate);
reader.addEventListener('load', () => {
  let current;
  try { current = new URL(reader.contentWindow.location.href); }
  catch { return; } // Standalone file origins can restrict access to the child document.
  current.hash = '';
  const entry = [...menu.values()].find(e => e.a.href === current.href);
  if (!entry) return;
  if (entry !== selected) {
    mark(entry);
    history.replaceState(null, '', '#' + entry.report.id);
  }
  function updateOriginal() { $('original').href = reader.contentWindow.location.href; }
  updateOriginal();
  reader.contentWindow.addEventListener('hashchange', updateOriginal);
});
reset();
navigate();
