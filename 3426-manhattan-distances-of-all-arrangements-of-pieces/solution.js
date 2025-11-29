// manhattan distance splits into x and y parts. By linearity, over all arrangements the total is
// sum over unordered cell pairs {a,b} of |x_a-x_b|+|y_a-y_b|, each weighted by the number of
// arrangements where both cells are occupied = C(m*n - 2, k - 2). For the rows: cells in different
// rows r1<r2 form n*n pairs each contributing (r2-r1), so Dx = n^2 * sum_{d=1}^{m-1} d*(m-d); Dy is
/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var distanceSum = function (m, n, k) {
  const MOD = 1000000007n;
  const cells = m * n;
  // factorials up to cells
  const fact = new Array(cells + 1);
  fact[0] = 1n;
  for (let i = 1; i <= cells; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
  const pw = (a, e) => { a %= MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * a % MOD; a = a * a % MOD; e >>= 1n; } return r; };
  const inv = (a) => pw(a, MOD - 2n);
  const C = (nn, kk) => { if (kk < 0 || kk > nn) return 0n; return fact[nn] * inv(fact[kk]) % MOD * inv(fact[nn - kk]) % MOD; };

  const sumDiag = (len) => { // sum_{d=1}^{len-1} d*(len-d)
    let s = 0n;
    const Lb = BigInt(len);
    for (let d = 1; d < len; d++) s = (s + BigInt(d) * (Lb - BigInt(d))) % MOD;
    return s;
  };
  const Dx = (BigInt(n) * BigInt(n) % MOD) * sumDiag(m) % MOD;
  const Dy = (BigInt(m) * BigInt(m) % MOD) * sumDiag(n) % MOD;
  const ways = C(cells - 2, k - 2);
  const ans = ways * ((Dx + Dy) % MOD) % MOD;
  return Number(ans);
};
