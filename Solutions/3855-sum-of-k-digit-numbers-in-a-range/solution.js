// each position contributes digitSum * m^(k-1) * 10^pos, so the total is
/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
var sumOfNumbers = function (l, r, k) {
  const MOD = 1000000007n;
  const mpow = (b, e) => {
    b %= MOD;
    let res = 1n;
    while (e > 0n) {
      if (e & 1n) res = res * b % MOD;
      b = b * b % MOD;
      e >>= 1n;
    }
    return res;
  };
  const m = BigInt(r - l + 1);
  let S = 0n;
  for (let d = l; d <= r; d++) S += BigInt(d);
  const K = BigInt(k);
  const rep = (mpow(10n, K) - 1n + MOD) % MOD * mpow(9n, MOD - 2n) % MOD;
  const ans = S % MOD * mpow(m, K - 1n) % MOD * rep % MOD;
  return Number(ans);
};
