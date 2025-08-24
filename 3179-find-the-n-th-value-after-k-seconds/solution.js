// each second the array becomes its prefix sums. Simulate k rounds. O(n*k), mod 1e9+7
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var valueAfterKSeconds = function (n, k) {
  const MOD = 1000000007;
  const a = new Array(n).fill(1);
  for (let s = 0; s < k; s++) for (let i = 1; i < n; i++) a[i] = (a[i] + a[i - 1]) % MOD;
  return a[n - 1];
};
