// (m ways); each "equal" gap forces the same value (x1), each of the remaining n-1-k gaps must
/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var countGoodArrays = function (n, m, k) {
  const MOD = 1000000007n;
  const N = n; // need factorials up to n-1
  const fact = new Array(N).fill(1n);
  for (let i = 1; i < N; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
  const pw = (a, e) => { a %= MOD; if (a < 0n) a += MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * a % MOD; a = a * a % MOD; e >>= 1n; } return r; };
  const inv = (a) => pw(a, MOD - 2n);
  const C = (nn, kk) => { if (kk < 0 || kk > nn) return 0n; return fact[nn] * inv(fact[kk]) % MOD * inv(fact[nn - kk]) % MOD; };

  const comb = C(n - 1, k);
  const ans = comb * BigInt(m) % MOD * pw(BigInt(m - 1), BigInt(n - 1 - k)) % MOD;
  return Number(ans);
};
