// buying >=1 copy of type i is worth 1 + div_i (free copies to all multiples)
// 0/1 knapsack over budget with value 1+div_i, then spend leftover on copies
// of the globally cheapest item at value 1 each. O(n*budget + F log F)
/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function (items, budget) {
  const n = items.length;
  const MAXF = 1501;
  const cntF = new Int32Array(MAXF);
  let cmin = Infinity;
  for (const [f, p] of items) {
    cntF[f]++;
    if (p < cmin) cmin = p;
  }
  const tot = new Int32Array(MAXF); // #items whose factor is a multiple of f
  for (let f = 1; f < MAXF; f++) {
    if (cntF[f] === 0) continue;
    let t = 0;
    for (let m = f; m < MAXF; m += f) t += cntF[m];
    tot[f] = t;
  }
  const dp = new Float64Array(budget + 1).fill(-1);
  dp[0] = 0;
  for (const [f, p] of items) {
    const val = 1 + (tot[f] - 1);
    for (let b = budget; b >= p; b--) {
      if (dp[b - p] >= 0 && dp[b - p] + val > dp[b]) dp[b] = dp[b - p] + val;
    }
  }
  let ans = 0;
  for (let b = 0; b <= budget; b++) {
    if (dp[b] < 0) continue;
    const cand = dp[b] + Math.floor((budget - b) / cmin);
    if (cand > ans) ans = cand;
  }
  return ans;
};
