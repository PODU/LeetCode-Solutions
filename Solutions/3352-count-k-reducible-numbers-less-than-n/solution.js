// (<= 800), and the remaining steps depend only on p: steps[v] = 1 + steps[popcount(v)], steps[1]=0
// class (which includes x==1 and the powers of two) already satisfies 1 + steps[1] = 1 <= k, so the
// integers < n with exactly p set bits by the standard binary-prefix combinatorics. O(L^2) with
// precomputed binomials, mod 1e9+7. (k == 0: only x == 1 qualifies.)
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKReducibleNumbers = function (s, k) {
  const MOD = 1000000007n;
  const L = s.length;
  if (k === 0) {
    return L > 1 ? 1 : 0;
  }
  const popcount = (v) => { let c = 0; while (v) { c += v & 1; v >>= 1; } return c; };
  const steps = new Int32Array(L + 1);
  for (let v = 2; v <= L; v++) steps[v] = 1 + steps[popcount(v)];
  // binomials C[i][j] mod, i,j <= L
  const C = Array.from({ length: L + 1 }, () => new BigInt64Array(L + 1));
  for (let i = 0; i <= L; i++) {
    C[i][0] = 1n;
    for (let j = 1; j <= i; j++) C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
  }
  // count of integers < n with exactly p set bits, for each p
  const cntByPop = new Array(L + 1).fill(0n);
  let onesSoFar = 0;
  for (let i = 0; i < L; i++) {
    if (s[i] === '1') {
      const remaining = L - 1 - i;
      for (let need = 0; need <= remaining; need++) {
        const p = onesSoFar + need;
        if (p <= L) cntByPop[p] = (cntByPop[p] + C[remaining][need]) % MOD;
      }
      onesSoFar++;
    }
  }
  let ans = 0n;
  for (let p = 1; p <= L; p++) {
    if (1 + steps[p] <= k) ans = (ans + cntByPop[p]) % MOD;
  }
  return Number(ans);
};
