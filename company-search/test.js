const fs = require('fs');
const assert = require('assert');
const {search, parseCSV} = require('./search.js');
const all = parseCSV(fs.readFileSync('data/companies.csv', 'utf8'));
const names = q => search(all, q).map(r => r.company.name);

assert.strictEqual(all.length, 600);
assert(names('blupeak infra').includes('Bluepeak Infra India Limited'), 'typo');
assert(names('chandika textile pvt ltd').includes('Chandika Textiles Private Limited'), 'short suffix');
assert(names('everline foods').includes('Quillon Agro India Private Limited'), 'old name');
assert.strictEqual(search(all, 'U63241UP2023PTC100000')[0].company.name, 'Chandika Textiles Private Limited');
assert.strictEqual(search(all, 'U63241UP2023PTC100001')[0].company.company_number, 'U63241UP2023PTC100000');
assert.strictEqual(names('qqqqzzzz').length, 0, 'nonsense');
assert.strictEqual(names('x'.repeat(100)).length, 0, 'very long');
console.log('All tests passed');
