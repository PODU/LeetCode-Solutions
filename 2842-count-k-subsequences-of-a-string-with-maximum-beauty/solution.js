// and go from highest: take whole groups (v^count ways each), and at the boundary
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKSubsequencesWithMaxBeauty = function (s, k) {
  const MOD = 1000000007n;
  const freq = new Map();
  for (const c of s) freq.set(c, (freq.get(c) || 0) + 1);
  if (freq.size < k) return 0;
  const byVal = new Map();
  for (const v of freq.values()) byVal.set(v, (byVal.get(v) || 0) + 1);
  const vals = [...byVal.keys()].sort((a, b) => b - a);
  const modpow = (b, e) => { b %= MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; };
  const comb = (nn, rr) => {
    if (rr < 0 || rr > nn) return 0n;
    let num = 1n, den = 1n;
    for (let i = 0; i < rr; i++) { num = num * BigInt(nn - i) % MOD; den = den * BigInt(i + 1) % MOD; }
    return num * modpow(den, MOD - 2n) % MOD;
  };
  let ways = 1n, rem = k;
  for (const v of vals) {
    const c = byVal.get(v);
    if (c <= rem) {
      ways = ways * modpow(BigInt(v), BigInt(c)) % MOD;
      rem -= c;
    } else {
      ways = ways * comb(c, rem) % MOD * modpow(BigInt(v), BigInt(rem)) % MOD;
      rem = 0;
      break;
    }
    if (rem === 0) break;
  }
  return Number(ways);
};
