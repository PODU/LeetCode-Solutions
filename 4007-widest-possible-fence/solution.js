// for target height H: width = cnt[H] (standalone) + over value pairs v < w,
// v+w = H: min(cnt[v], cnt[w]) + floor(cnt[H/2]/2) when H even — all groups
// are disjoint. Accumulate pair contributions over all O(D^2) distinct value
// pairs into a map keyed by sum, then take the max. O(D^2), D <= 1000
/**
 * @param {number[]} planks
 * @return {number}
 */
var maximumWidth = function (planks) {
  const cnt = new Map();
  for (const v of planks) cnt.set(v, (cnt.get(v) || 0) + 1);
  const vals = [...cnt.keys()];
  const D = vals.length;
  const pairSum = new Map(); // H -> sum of min counts over distinct-value pairs
  for (let x = 0; x < D; x++) {
    const v = vals[x], cv = cnt.get(v);
    for (let y = x + 1; y < D; y++) {
      const w = vals[y];
      const H = v + w;
      const add = Math.min(cv, cnt.get(w));
      pairSum.set(H, (pairSum.get(H) || 0) + add);
    }
  }
  let best = 1; // any single plank
  const width = (H) => {
    let wdt = (cnt.get(H) || 0) + (pairSum.get(H) || 0);
    if (H % 2 === 0) wdt += Math.floor((cnt.get(H / 2) || 0) / 2);
    return wdt;
  };
  for (const H of pairSum.keys()) best = Math.max(best, width(H));
  for (const v of vals) {
    best = Math.max(best, width(v), width(2 * v));
  }
  return best;
};
