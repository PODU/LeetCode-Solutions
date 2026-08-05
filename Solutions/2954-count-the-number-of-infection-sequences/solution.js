// forced. Precompute factorials + modpow. O(n)
/**
 * @param {number} n
 * @param {number[]} sick
 * @return {number}
 */
var numberOfSequence = function (n, sick) {
  const MOD = 1000000007n;
  const fact = new Array(n + 1).fill(1n);
  for (let i = 1; i <= n; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
  const modpow = (b, e) => { b %= MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; };
  const inv = (x) => modpow(x, MOD - 2n);
  const m = sick.length;
  const total = n - m;
  let res = fact[total];
  res = res * inv(fact[sick[0]]) % MOD;
  // trailing gap
  res = res * inv(fact[n - 1 - sick[m - 1]]) % MOD;
  for (let i = 1; i < m; i++) {
    const g = sick[i] - sick[i - 1] - 1;
    if (g > 0) {
      res = res * inv(fact[g]) % MOD;
      res = res * modpow(2n, BigInt(g - 1)) % MOD;
    }
  }
  return Number(res);
};
