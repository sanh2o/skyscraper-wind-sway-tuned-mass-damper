import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { naturalPeriodSec, dampingReduction, tmdPendulumLengthM } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.towers.map(t => { const T = naturalPeriodSec(t.h_m); const effT = t.measured_s ?? T; return { ...t, T, effT, f: 1 / effT, pend: tmdPendulumLengthM(effT) }; });
fs.writeFileSync(path.join(root, 'results/results.csv'), ['tower,height_m,period_rule_s,measured_s,freq_hz,pendulum_m', ...rows.map(r => `"${r.name}",${r.h_m},${r.T.toFixed(2)},${r.measured_s ?? ''},${r.f.toFixed(4)},${r.pend.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Supertall Sway & Giant Pendulum Math', '',
  `For a 508 m tower (Taipei 101), the naive **H/46 rule** predicts **${rows[3].T.toFixed(1)} s** (${tmdPendulumLengthM(rows[3].T).toFixed(1)} m cable), whereas the actual structural design / measured period is **6.8 s / ~6.7 s** (Academia Sinica, 2016) — matching an **${rows[3].pend.toFixed(1)} m** pendulum spanning Floors 87–92. Adding +2% TMD damping cuts resonant acceleration by **${((1 - dampingReduction(1, 2)) * 100).toFixed(0)}%**.`, '',
  '## What This Calculation Cannot Say',
  '- Empirical T ≈ H/46 varies widely with structural core stiffness, outrigger mega-columns, steel vs. concrete, and aerodynamic tapering.', ''
].join('\n'));
console.log('Wrote skyscraper sway results');
