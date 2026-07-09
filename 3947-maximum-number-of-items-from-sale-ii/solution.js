// copy of item i is worth 2 for the first D_i copies (D_i = # of other items
// with factor divisible by factor_i), 1 afterwards. Leftover money buys
// value-1 copies at the global min price cmin. A 2-valued copy at price p is
// worth taking iff p < 2*cmin (marginal 2 - ceil-loss >= 0), cheapest first
// O(n log n) after harmonic divisor counts
/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function (items, budget) {
  const n = items.length;
  const cntF = new Int32Array(n + 1);
  let cmin = Infinity;
  for (const [f, p] of items) {
    cntF[f]++;
    if (p < cmin) cmin = p;
  }
  const tot = new Float64Array(n + 1);
  for (let f = 1; f <= n; f++) {
    if (cntF[f] === 0) continue;
    let t = 0;
    for (let m = f; m <= n; m += f) t += cntF[m];
    tot[f] = t;
  }
  const order = [];
  for (let i = 0; i < n; i++) {
    if (items[i][1] < 2 * cmin) order.push(i);
  }
  order.sort((a, b) => items[a][1] - items[b][1]);
  let rem = budget;
  let ans = 0;
  for (const i of order) {
    const p = items[i][1];
    if (p > rem) break;
    const cap = tot[items[i][0]] - 1;
    const t = Math.min(cap, Math.floor(rem / p));
    ans += 2 * t;
    rem -= t * p;
  }
  ans += Math.floor(rem / cmin);
  return ans;
};
