// holding long you can hold or close by selling (+price, completes a transaction); while holding short
// you can hold or close by buying back (-price). Closing moves to flat on the NEXT day, so a new
// transaction never opens the same day one closes. Answer is the best flat state after the last day
// O(n * k)
/**
 * @param {number[]} prices
 * @param {number} k
 * @return {number}
 */
var maximumProfit = function (prices, k) {
  const n = prices.length;
  const NEG = -Infinity;
  let dp = Array.from({ length: k + 1 }, () => [NEG, NEG, NEG]);
  dp[0][0] = 0;
  for (let i = 0; i < n; i++) {
    const p = prices[i];
    const nd = Array.from({ length: k + 1 }, () => [NEG, NEG, NEG]);
    for (let t = 0; t <= k; t++) {
      const f = dp[t][0], lg = dp[t][1], sh = dp[t][2];
      if (f > NEG) {
        if (f > nd[t][0]) nd[t][0] = f; // stay flat
        if (f - p > nd[t][1]) nd[t][1] = f - p; // open long
        if (f + p > nd[t][2]) nd[t][2] = f + p; // open short
      }
      if (lg > NEG) {
        if (lg > nd[t][1]) nd[t][1] = lg; // keep holding long
        if (t < k && lg + p > nd[t + 1][0]) nd[t + 1][0] = lg + p; // close long
      }
      if (sh > NEG) {
        if (sh > nd[t][2]) nd[t][2] = sh; // keep holding short
        if (t < k && sh - p > nd[t + 1][0]) nd[t + 1][0] = sh - p; // close short
      }
    }
    dp = nd;
  }
  let ans = 0;
  for (let t = 0; t <= k; t++) if (dp[t][0] > ans) ans = dp[t][0];
  return ans;
};
