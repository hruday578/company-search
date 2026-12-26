const $ = id => document.getElementById(id);
const PAGE = 20;
let companies = [], results = [], shown = PAGE;
const twins = {};

const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const key = name => name.toLowerCase();

function highlight(name) {
  const typed = words($('q').value).filter(w => w.length > 1 && !LEGAL.has(w));
  return name.split(' ').map(w =>
    typed.some(q => wordScore(q, w.toLowerCase())) ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ');
}

function row({company: c, byOld}) {
  const date = new Date(c.incorporated).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'});
  const money = '₹' + Number(c.paid_up_capital_inr).toLocaleString('en-IN');
  const same = twins[key(c.name)] - 1;
  return `<li>
    <div class="head"><h2>${highlight(c.name)}</h2><span class="status ${c.status.split(' ')[0]}">${esc(c.status)}</span></div>
    ${c.old_name ? `<p class="why">${byOld ? 'Matched its old name' : 'Formerly'}: ${highlight(c.old_name)}</p>` : ''}
    ${same ? `<p class="why twin">${same} other ${same > 1 ? 'companies have' : 'company has'} this exact name. Check the number and state.</p>` : ''}
    <dl>
      <div><dt>Company number</dt><dd>${esc(c.company_number)}</dd></div>
      <div><dt>State</dt><dd>${esc(c.state)}</dd></div>
      <div><dt>Incorporated</dt><dd>${date}</dd></div>
      <div><dt>Paid-up capital</dt><dd>${money}</dd></div>
    </dl></li>`;
}

function emptyMessage(text, state, status) {
  const anywhere = search(companies, text).length;
  if (anywhere && (state || status))
    return `No match with these filters. ${anywhere} found without them. Use “Clear filters” below.`;
  return 'No company matches. Try fewer words, only the most distinctive part of the name, an old name, or the company number.';
}

function render() {
  const text = $('q').value, state = $('state').value, status = $('status').value;
  results = search(companies, text, state, status);
  $('results').innerHTML = results.slice(0, shown).map(row).join('');
  $('more').hidden = results.length <= shown;
  $('reset').hidden = !(text || state || status);
  $('examples').hidden = Boolean(text);
  const n = results.length, label = n === 1 ? '1 company' : `${n} companies`;
  $('summary').textContent = n
    ? (text.trim() ? `${label} found, best match first` : `${label}, A to Z`)
    : emptyMessage(text, state, status);
  if (!n && (state || status) && search(companies, text).length) {
    const b = document.createElement('button');
    b.textContent = 'Clear filters';
    b.onclick = () => { $('state').value = $('status').value = ''; update(); };
    $('summary').append(document.createElement('br'), b);
  }
  const params = new URLSearchParams(Object.entries({q: text, state, status}).filter(([, v]) => v));
  history.replaceState(null, '', params.size ? '?' + params : location.pathname);
}
const update = () => { shown = PAGE; render(); };

async function start() {
  try {
    const res = await fetch('data/companies.csv');
    if (!res.ok) throw new Error(res.status);
    companies = parseCSV(await res.text());
  } catch {
    $('summary').textContent = 'The company list didn’t load. Check your connection and reload the page.';
    return;
  }
  companies.forEach(c => twins[key(c.name)] = (twins[key(c.name)] || 0) + 1);
  for (const field of ['state', 'status'])
    [...new Set(companies.map(c => c[field]))].sort().forEach(v => $(field).add(new Option(v, v)));

  const old = companies.find(c => c.old_name);
  $('examples').append('Try:');
  [['A spelling mistake', 'blupeak infra'], ['An old name', old.old_name], ['A number', old.company_number]]
    .forEach(([label, value]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = `${label}: ${value}`;
      b.onclick = () => { $('q').value = value; update(); };
      $('examples').append(b);
    });

  const params = new URLSearchParams(location.search);
  for (const id of ['q', 'state', 'status']) $(id).value = params.get(id) || '';
  $('q').oninput = $('state').onchange = $('status').onchange = update;
  $('reset').onclick = () => { $('q').value = $('state').value = $('status').value = ''; update(); $('q').focus(); };
  $('more').onclick = () => { shown += PAGE; render(); };
  render();
}
start();
