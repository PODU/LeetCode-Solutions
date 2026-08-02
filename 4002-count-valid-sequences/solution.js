// compositions of n into k positive parts = C(n-1, k-1); subtract the all-odd
// ones: parts 2y_i+1 need n-k even, giving C((n-k)/2 + k - 1, k - 1)
// factorials hoisted to module scope (LC runs many testcases per submit). O(n)
const MOD4002 = 1000000007n;
const LIM4002 = 500005;
const fact4002 = new Array(LIM4002);
const inv4002 = new Array(LIM4002);
(() => {
  fact4002[0] = 1n;
  for (let i = 1; i < LIM4002; i++) fact4002[i] = (fact4002[i - 1] * BigInt(i)) % MOD4002;
  const pow = (b, e) => {
    let r = 1n;
    b %= MOD4002;
    while (e > 0n) {
      if (e & 1n) r = (r * b) % MOD4002;
      b = (b * b) % MOD4002;
      e >>= 1n;
    }
    return r;
  };
  inv4002[LIM4002 - 1] = pow(fact4002[LIM4002 - 1], MOD4002 - 2n);
  for (let i = LIM4002 - 1; i > 0; i--) inv4002[i - 1] = (inv4002[i] * BigInt(i)) % MOD4002;
})();
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countValidSequences = function (n, k) {
  const C = (a, b) => {
    if (b < 0 || b > a || a < 0) return 0n;
    return (((fact4002[a] * inv4002[b]) % MOD4002) * inv4002[a - b]) % MOD4002;
  };
  const total = C(n - 1, k - 1);
  let allOdd = 0n;
  if ((n - k) % 2 === 0 && n >= k) {
    const y = (n - k) / 2;
    allOdd = C(y + k - 1, k - 1);
  }
  return Number(((total - allOdd) % MOD4002 + MOD4002) % MOD4002);
};
