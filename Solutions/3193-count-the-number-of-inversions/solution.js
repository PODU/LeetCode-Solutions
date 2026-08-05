// build permutations of [0..n-1] element by element. Inserting the i-th value into
// of a length-len prefix with j inversions) = sum_{k=0}^{len-1} dp[len-1][j-k],
// computed via a prefix sum. Whenever a requirement fixes the inversion count at a
// prefix end, keep only that column. Inversions never exceed the final requirement,
/**
 * @param {number} n
 * @param {number[][]} requirements
 * @return {number}
 */
var numberOfPermutations = function (n, requirements) {
  const MOD = 1000000007;
  const req = new Array(n).fill(-1);
  for (const [e, c] of requirements) req[e] = c;
  const MAXJ = req[n - 1]; // guaranteed present
  let dp = new Array(MAXJ + 1).fill(0);
  dp[0] = 1;
  if (req[0] !== -1 && req[0] !== 0) return 0; // length-1 prefix has 0 inversions
  for (let len = 2; len <= n; len++) {
    const pref = new Array(MAXJ + 2).fill(0);
    for (let j = 0; j <= MAXJ; j++) pref[j + 1] = (pref[j] + dp[j]) % MOD;
    const ndp = new Array(MAXJ + 1).fill(0);
    for (let j = 0; j <= MAXJ; j++) {
      const lo = Math.max(0, j - (len - 1));
      ndp[j] = (pref[j + 1] - pref[lo] + MOD) % MOD; // sum dp[lo..j]
    }
    const r = req[len - 1];
    if (r !== -1) {
      for (let j = 0; j <= MAXJ; j++) if (j !== r) ndp[j] = 0;
    }
    dp = ndp;
  }
  return dp[MAXJ];
};
