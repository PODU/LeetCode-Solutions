// (bands), and each band is scored in [1, y] -> y^j ways. Sum over j of
// (ways to have exactly j non-empty stages) * y^j
// where Surj(n, j) = number of surjections of n elements onto j labeled stages
/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
var numberOfWays = function (n, x, y) {
  const MOD = 1000000007n;
  const mm = (a, b) => (a * b) % MOD;
  const modpow = (b, e) => { let r = 1n; b %= MOD; e = BigInt(e); while (e > 0n) { if (e & 1n) r = mm(r, b); b = mm(b, b); e >>= 1n; } return r; };
  const X = Math.min(n, x);
  const top = Math.max(n, x) + 1;
  const fact = new Array(top); fact[0] = 1n;
  for (let i = 1; i < top; i++) fact[i] = mm(fact[i - 1], BigInt(i));
  const invf = new Array(top); invf[top - 1] = modpow(fact[top - 1], MOD - 2n);
  for (let i = top - 1; i > 0; i--) invf[i - 1] = mm(invf[i], BigInt(i));
  const C = (a, b) => (b < 0 || b > a) ? 0n : mm(fact[a], mm(invf[b], invf[a - b]));
  const pw = new Array(X + 1);
  for (let b = 0; b <= X; b++) pw[b] = modpow(BigInt(b), n); // b^n
  let ans = 0n, yj = 1n;
  const yb = BigInt(y) % MOD;
  for (let j = 1; j <= X; j++) {
    yj = mm(yj, yb); // y^j
    let surj = 0n;
    for (let i = 0; i <= j; i++) {
      const term = mm(C(j, i), pw[j - i]);
      if (i & 1) surj = (surj - term + MOD) % MOD; else surj = (surj + term) % MOD;
    }
    ans = (ans + mm(C(x, j), mm(surj, yj))) % MOD;
  }
  return Number(ans);
};
