// numbers by consuming available bits top-down. Squares via BigInt mod 1e9+7
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSum = function (nums, k) {
  const MOD = 1000000007n;
  const cnt = new Array(32).fill(0);
  for (const x of nums) for (let b = 0; b < 32; b++) if (x & (1 << b)) cnt[b]++;
  let ans = 0n;
  for (let t = 0; t < k; t++) {
    let val = 0;
    for (let b = 0; b < 32; b++) if (cnt[b] > 0) { cnt[b]--; val |= (1 << b) >>> 0; }
    const v = BigInt(val >>> 0);
    ans = (ans + v * v) % MOD;
  }
  return Number(ans);
};
