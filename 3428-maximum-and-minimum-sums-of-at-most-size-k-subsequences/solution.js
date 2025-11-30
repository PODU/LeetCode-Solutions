// sort. For sorted a[i], it is the maximum of a subsequence exactly when the other chosen elements
// come from the i elements before it, at most k-1 of them: S(i) = sum_{j=0}^{k-1} C(i, j) such
// subsequences. Symmetrically it is the minimum for S(n-1-i) subsequences. Contribution =
// mulmod (a,b < MOD < 2^30) so the hot loop avoids BigInt
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMaxSums = function (nums, k) {
  const MOD = 1000000007;
  const a = nums.slice().sort((x, y) => x - y);
  const n = a.length;
  const mul = (x, y) => { const hi = Math.floor(x / 65536), lo = x % 65536; return ((hi * y % MOD) * 65536 + lo * y) % MOD; };
  // modular inverses of 1..k
  const invs = new Array(k + 1);
  if (k >= 1) invs[1] = 1;
  for (let i = 2; i <= k; i++) invs[i] = mul(MOD - Math.floor(MOD / i), invs[MOD % i]);
  const S = (m) => {
    if (m < 0) return 0;
    let term = 1, sum = 1; // j = 0
    const lim = Math.min(k - 1, m);
    for (let j = 1; j <= lim; j++) {
      term = mul(mul(term, (m - j + 1) % MOD), invs[j]);
      sum += term; if (sum >= MOD) sum -= MOD;
    }
    return sum;
  };
  let ans = 0;
  for (let i = 0; i < n; i++) {
    let s = S(i) + S(n - 1 - i); if (s >= MOD) s -= MOD;
    ans = (ans + mul(a[i] % MOD, s)) % MOD;
  }
  return ans;
};
