export function naturalPeriodSec(heightM) {
  return Math.max(0.5, Number(heightM) || 100) / 46;
}
export function dampingReduction(bareZetaPct = 1.0, tmdAddedPct = 2.0) {
  return Math.sqrt(Math.max(0.2, bareZetaPct) / (Math.max(0.2, bareZetaPct) + Math.max(0, tmdAddedPct)));
}
export function tmdPendulumLengthM(periodSec) {
  const t = Math.max(0.5, periodSec);
  return 9.81 * Math.pow(t / (2 * Math.PI), 2);
}
