// removing S is effective iff OR(complement) < T (the total OR). Complements
// biject with subsets, so answer = 2^n - #{subsets R : OR(R) == T}
// every element is a submask of T; compress T's bits (b <= 20) and use
/**
 * @param {number[]} nums
 * @return {number}
 */
var countEffective = function (nums) {
  const MOD = 1000000007;
  const n = nums.length;
  let T = 0;
  for (const v of nums) T |= v;
  const pow2 = new Float64Array(n + 1);
  pow2[0] = 1;
  for (let i = 1; i <= n; i++) pow2[i] = (pow2[i - 1] * 2) % MOD;
  if (T === 0) return 0; // all zeros: OR can never strictly decrease
  const bits = [];
  for (let b = 0; b < 21; b++) if (T & (1 << b)) bits.push(b);
  const B = bits.length;
  const size = 1 << B;
  const cnt = new Int32Array(size);
  for (const v of nums) {
    let mask = 0;
    for (let j = 0; j < B; j++) if (v & (1 << bits[j])) mask |= 1 << j;
    cnt[mask]++;
  }
  // SOS: c[U] = sum over submasks
  for (let j = 0; j < B; j++) {
    for (let mask = 0; mask < size; mask++) {
      if (mask & (1 << j)) cnt[mask] += cnt[mask ^ (1 << j)];
    }
  }
  let G = 0;
  for (let U = 0; U < size; U++) {
    let pc = 0, t = U;
    while (t) { pc += t & 1; t >>= 1; }
    const term = pow2[cnt[U]];
    G = ((B - pc) & 1) ? (G - term) % MOD : (G + term) % MOD;
  }
  let ans = (pow2[n] - G) % MOD;
  return ((ans % MOD) + MOD) % MOD;
};
