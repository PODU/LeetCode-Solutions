// distance between houses u<v is min(v-u, |u-x|+1+|v-y|, |u-y|+1+|v-x|). For a
// fixed source u this is a min of three slope-+/-1 lines in v, hence piecewise
// monotonic with O(1) breakpoints (at x, y, and pairwise line crossovers). Split
// for ordered pairs. O(n) segments total
/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number[]}
 */
var countOfPairs = function (n, x, y) {
  let a = x, b = y;
  if (a > b) { const t = a; a = b; b = t; }
  const diff = new Float64Array(n + 2); // over distances
  const D = (u, v) => Math.min(v - u, Math.abs(u - a) + 1 + Math.abs(v - b), Math.abs(u - b) + 1 + Math.abs(v - a));
  for (let u = 1; u <= n; u++) {
    const A2 = Math.abs(u - a) + 1, A3 = Math.abs(u - b) + 1;
    // process regions of v: (u, a], [a, b], [b, n]
    const regions = [
      [u + 1, a - 1, false, false], // v<a: f2 slope-1, f3 slope-1
      [Math.max(u + 1, a), b - 1, false, true], // a<=v<b: f2 -1, f3 +1
      [Math.max(u + 1, b), n, true, true], // v>=b: f2 +1, f3 +1
    ];
    for (const [lo0, hi, f2pos, f3pos] of regions) {
      const lo = Math.max(lo0, u + 1);
      if (lo > hi) continue;
      // lines in this region: f1 (s=1,q=-u); f2; f3
      const L1 = { s: 1, q: -u };
      const L2 = f2pos ? { s: 1, q: A2 - b } : { s: -1, q: A2 + b };
      const L3 = f3pos ? { s: 1, q: A3 - a } : { s: -1, q: A3 + a };
      const lines = [L1, L2, L3];
      // collect crossover cut points inside (lo, hi]
      const cuts = new Set();
      for (let p = 0; p < 3; p++) for (let q = p + 1; q < 3; q++) {
        const A = lines[p], B = lines[q];
        if (A.s === B.s) continue;
        const vc = (B.q - A.q) / (A.s - B.s);
        for (const c of [Math.floor(vc), Math.ceil(vc), Math.floor(vc) + 1]) {
          if (c > lo && c <= hi) cuts.add(c);
        }
      }
      const starts = [lo, ...[...cuts].sort((p, q) => p - q)];
      for (let si = 0; si < starts.length; si++) {
        const l = starts[si];
        const r = si + 1 < starts.length ? starts[si + 1] - 1 : hi;
        if (l > r) continue;
        const dl = D(u, l), dr = D(u, r);
        let dmin, dmax;
        if (dr - dl === r - l) { dmin = dl; dmax = dr; }
        else if (dl - dr === r - l) { dmin = dr; dmax = dl; }
        else { // fallback: not monotonic (shouldn't happen) - tally directly
          for (let v = l; v <= r; v++) { const dd = D(u, v); diff[dd]++; diff[dd + 1]--; }
          continue;
        }
        diff[dmin]++; diff[dmax + 1]--;
      }
    }
  }
  const res = new Array(n).fill(0);
  let run = 0;
  for (let k = 1; k <= n; k++) { run += diff[k]; res[k - 1] = run * 2; }
  return res;
};
