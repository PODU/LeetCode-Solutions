// casting a spell of value v forbids values v-2..v+2 (but all copies of v can be
// vals[i] adds its total plus the best dp among values <= vals[i]-3, found with a
// monotonic pointer. O(n log n)
/**
 * @param {number[]} power
 * @return {number}
 */
var maximumTotalDamage = function (power) {
  const cnt = new Map();
  for (const p of power) cnt.set(p, (cnt.get(p) || 0) + 1);
  const vals = [...cnt.keys()].sort((a, b) => a - b);
  const n = vals.length;
  const dp = new Array(n).fill(0);
  let j = 0;
  for (let i = 0; i < n; i++) {
    while (j < n && vals[j] <= vals[i] - 3) j++;
    const prev = j > 0 ? dp[j - 1] : 0;
    const take = vals[i] * cnt.get(vals[i]) + prev;
    dp[i] = Math.max(i > 0 ? dp[i - 1] : 0, take);
  }
  return dp[n - 1];
};
