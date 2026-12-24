import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { naturalPeriodSec, dampingReduction, tmdPendulumLengthM } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));

test('460 m tower has 10.0 s period', () => assert.equal(naturalPeriodSec(460), 10));
test('Taipei 101 (508 m) ~11.0 s period', () => assert.ok(Math.abs(naturalPeriodSec(508) - 11.04) < 0.1));
test('Burj Khalifa (828 m) ~18 s period', () => assert.ok(Math.abs(naturalPeriodSec(828) - 18.0) < 0.1));
test('no TMD gives reduction factor 1.0', () => assert.equal(dampingReduction(1.0, 0), 1));
test('+2% TMD on 1% bare cuts accel to 57.7%', () => assert.ok(Math.abs(dampingReduction(1.0, 2.0) - Math.sqrt(1 / 3)) < 1e-6));
test('stronger TMD lowers factor further', () => assert.ok(dampingReduction(1.0, 4.0) < dampingReduction(1.0, 2.0)));
test('10 s pendulum length ~24.8 m', () => assert.ok(Math.abs(tmdPendulumLengthM(10) - 24.85) < 0.2));
test('longer period requires much longer cable', () => assert.ok(tmdPendulumLengthM(10) === 4 * tmdPendulumLengthM(5)));
test('period scales linearly with height', () => assert.equal(naturalPeriodSec(400), 2 * naturalPeriodSec(200)));
test('dampingReduction bounded (0,1]', () => assert.ok(dampingReduction(1, 3) > 0 && dampingReduction(1, 3) <= 1));
test('towers sorted ascending by height', () => { for (let i = 0; i < 4; i++) assert.ok(data.towers[i].h_m < data.towers[i + 1].h_m); });
test('Taipei 101 measured_s is 6.8 s and pendulum cable ~11.49 m', () => {
  const t101 = data.towers.find(t => t.name === 'Taipei 101');
  assert.equal(t101.measured_s, 6.8);
  assert.ok(Math.abs(tmdPendulumLengthM(6.8) - 11.49) < 0.05);
});
test('dataset has 5 towers', () => assert.equal(data.towers.length, 5));
