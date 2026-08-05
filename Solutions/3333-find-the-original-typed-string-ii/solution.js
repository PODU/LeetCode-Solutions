// length in [1, L_i], so there are prod(L_i) originals total. We need those with total size
// >= k. If m >= k every original already has size >= m >= k, so the answer is prod(L_i)
// otherwise subtract the ones with size < k: with y_i = chosen-1 in [0, L_i-1], count the
// arrangements with sum y <= k-1-m via a DP convolved with a bounded-uniform distribution
/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var possibleStringCount = function (word, k) {
  const MOD = 1000000007n;
  const runs = [];
  let i = 0;
  const n = word.length;
  while (i < n) {
    let j = i;
    while (j < n && word[j] === word[i]) j++;
    runs.push(j - i);
    i = j;
  }
  const m = runs.length;
  let total = 1n;
  for (const L of runs) total = (total * BigInt(L)) % MOD;
  if (m >= k) return Number(total);

  const T = k - 1 - m; // >= 0 since m < k
  let dp = new Array(T + 1).fill(0n);
  dp[0] = 1n;
  for (const L of runs) {
    const cap = L - 1; // y_i in [0, cap]
    const pref = new Array(T + 2);
    pref[0] = 0n;
    for (let s = 0; s <= T; s++) pref[s + 1] = (pref[s] + dp[s]) % MOD;
    const ndp = new Array(T + 1).fill(0n);
    for (let s = 0; s <= T; s++) {
      const lo = s - cap; // y ranges so previous sum in [s-cap, s]
      const from = lo > 0 ? lo : 0;
      ndp[s] = (pref[s + 1] - pref[from] + MOD) % MOD;
    }
    dp = ndp;
  }
  let bad = 0n;
  for (let s = 0; s <= T; s++) bad = (bad + dp[s]) % MOD;
  return Number((total - bad + MOD) % MOD);
};
