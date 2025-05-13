// bounded knapsack over distinct values (value v, count c): dp_new[s] = sum of
/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var countSubMultisets = function (nums, l, r) {
  const MOD = 1000000007;
  const cnt = new Map();
  for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);
  const zeros = cnt.get(0) || 0;
  cnt.delete(0);
  let dp = new Array(r + 1).fill(0);
  dp[0] = 1;
  for (const [v, c] of cnt) {
    const ndp = new Array(r + 1).fill(0);
    for (let rem = 0; rem < v && rem <= r; rem++) {
      let window = 0;
      const idxs = [];
      for (let s = rem, t = 0; s <= r; s += v, t++) {
        window = (window + dp[s]) % MOD;
        idxs.push(s);
        if (t - (c + 1) >= 0) window = (window - dp[idxs[t - (c + 1)]] + MOD) % MOD;
        ndp[s] = window;
      }
    }
    dp = ndp;
  }
  let total = 0;
  for (let s = l; s <= r; s++) total = (total + dp[s]) % MOD;
  // account for l=0 handled above; multiply by zero multiplicity choices
  total = Number((BigInt(total) * BigInt(zeros + 1)) % BigInt(MOD));
  return total;
};
