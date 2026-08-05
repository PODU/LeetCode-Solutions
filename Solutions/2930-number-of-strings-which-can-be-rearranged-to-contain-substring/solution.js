// rearrangeable to contain "leet" iff counts: l>=1, e>=2, t>=1. Count the
// complement (A: no l, B: e<=1, C: no t) via inclusion-exclusion with modpow:
// |A|=|C|=25^n, |B|=25^n+n*25^(n-1), pairwise/triple analogous with 24/23. O(log n)
/**
 * @param {number} n
 * @return {number}
 */
var stringCount = function (n) {
  const MOD = 1000000007n;
  const modpow = (b, e) => { b %= MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; };
  const N = BigInt(n);
  const p = (base, exp) => (exp < 0n ? 0n : modpow(BigInt(base), exp));
  const A = p(25, N);
  const B = (p(25, N) + N % MOD * p(25, N - 1n)) % MOD;
  const C = p(25, N);
  const AB = (p(24, N) + N % MOD * p(24, N - 1n)) % MOD;
  const AC = p(24, N);
  const BC = (p(24, N) + N % MOD * p(24, N - 1n)) % MOD;
  const ABC = (p(23, N) + N % MOD * p(23, N - 1n)) % MOD;
  const bad = (((A + B + C - AB - AC - BC + ABC) % MOD) + MOD) % MOD;
  const total = p(26, N);
  return Number((((total - bad) % MOD) + MOD) % MOD);
};
