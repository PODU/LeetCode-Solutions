// vandermonde: sum over a+b=k of C(left,a)C(right,b) = C(n-1,k); pos's own
/**
 * @param {number} n
 * @param {number} pos
 * @param {number} k
 * @return {number}
 */
var countVisiblePeople = function (n, pos, k) {
  const MOD = 1000000007n;
  const N = n;
  const fact = new Array(N + 1);
  fact[0] = 1n;
  for (let i = 1; i <= N; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
  const mpow = (b, e) => {
    let r = 1n;
    b %= MOD;
    while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; }
    return r;
  };
  const inv = x => mpow(x, MOD - 2n);
  if (k > n - 1) return 0;
  const C = fact[n - 1] * inv(fact[k]) % MOD * inv(fact[n - 1 - k]) % MOD;
  return Number(C * 2n % MOD);
};
