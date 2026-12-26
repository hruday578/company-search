// Search logic only (no page code), so it can also be tested with Node.
const LEGAL = new Set(['private','pvt','limited','ltd','llp']);

function words(text) {
  return text.toLowerCase().replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter(Boolean);
}
function nameWords(text) {
  return words(text).filter(w => !LEGAL.has(w));
}

// Number of typos between two words (a swapped pair counts as one).
function distance(a, b) {
  const d = Array.from({length: a.length + 1}, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1])
        d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
    }
  return d[a.length][b.length];
}

// How well one typed word matches one name word: 0 (no) to 1 (exact).
function wordScore(q, w) {
  if (q === w) return 1;
  if (w.startsWith(q)) return 0.9;
  const allowed = q.length >= 7 ? 2 : q.length >= 4 ? 1 : 0;
  if (!allowed) return 0;
  const typos = Math.min(distance(q, w), distance(q, w.slice(0, q.length)) + 0.5);
  return typos <= allowed ? 0.8 - typos * 0.15 : 0;
}

function nameScore(query, name) {
  const target = nameWords(name);
  if (!target.length) return 0;
  // Spaces in the wrong place: "blue peak" or "bluepeakinfra"
  const joined = query.join(''), whole = target.join('');
  if (whole.startsWith(joined)) return joined === whole ? 1 : 0.9;
  let total = 0;
  for (const q of query) {
    const best = Math.max(...target.map(w => wordScore(q, w)));
    if (!best) return 0;               // every typed word must match something
    total += best;
  }
  // Prefer the shorter name when two match equally well
  return total / query.length - Math.max(0, target.length - query.length) * 0.01;
}

function search(companies, text, state = '', status = '') {
  const list = companies.filter(c => (!state || c.state === state) && (!status || c.status === status));
  const byName = (a, b) => a.name.localeCompare(b.name);
  const raw = text.trim();
  if (!raw) return [...list].sort(byName).map(company => ({company}));

  const compact = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (compact.length >= 5 && /\d{3}/.test(compact)) {       // looks like a company number
    let found = list.filter(c => c.company_number.includes(compact));
    if (!found.length && compact.length >= 18)
      found = list.filter(c => distance(compact, c.company_number) <= 2);
    return found.map(company => ({company, byNumber: true}));
  }

  let query = nameWords(raw);
  if (!query.length) query = words(raw);
  if (!query.length) return [];
  return list.map(company => {
    const now = nameScore(query, company.name);
    const old = company.old_name ? nameScore(query, company.old_name) * 0.97 : 0;
    return {company, score: Math.max(now, old), byOld: old > now};
  }).filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score || byName(a.company, b.company));
}

function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') + '\n';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch !== '"') cell += ch;
      else if (text[i+1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  const head = rows.shift();
  return rows.filter(r => r.length === head.length)
             .map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

if (typeof module !== 'undefined') module.exports = {search, parseCSV};
