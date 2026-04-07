// mobius inversion: ans = sum_{d} mu(d) * prod_rows (#entries divisible by d)
// harmonic-series sweep. O(150 * m * H) ~ 1e5
/**
 * @param {number[][]} mat
 * @return {number}
 */
var countCoprime = function (mat) {
  const MOD = 1000000007, MAXV = 150;
  const m = mat.length;
  const mu = new Int32Array(MAXV + 1);
  mu[1] = 1;
  const primes = [];
  const comp = new Uint8Array(MAXV + 1);
  for (let i = 2; i <= MAXV; i++) {
    if (!comp[i]) { primes.push(i); mu[i] = -1; }
    for (const p of primes) {
      if (i * p > MAXV) break;
      comp[i * p] = 1;
      if (i % p === 0) { mu[i * p] = 0; break; }
      mu[i * p] = -mu[i];
    }
  }
  const freq = [];
  for (let r = 0; r < m; r++) {
    const f = new Int32Array(MAXV + 1);
    for (const v of mat[r]) f[v]++;
    freq.push(f);
  }
  let ans = 0;
  for (let d = 1; d <= MAXV; d++) {
    if (mu[d] === 0) continue;
    let prod = 1;
    for (let r = 0; r < m; r++) {
      const f = freq[r];
      let c = 0;
      for (let v = d; v <= MAXV; v += d) c += f[v];
      if (c === 0) { prod = 0; break; }
      prod = (prod * c) % MOD;
    }
    if (prod === 0) continue;
    ans = (ans + mu[d] * prod) % MOD;
  }
  return ((ans % MOD) + MOD) % MOD;
};
