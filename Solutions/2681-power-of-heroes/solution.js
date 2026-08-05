// is (x + s) where s doubles each step: s -> 2s + x. Contribution x^2*(x+s)
// x^2 overflows 2^53, so accumulate in BigInt mod 1e9+7. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfPower = function (nums) {
  const MOD = 1000000007n;
  nums.sort((a, b) => a - b);
  let ans = 0n, s = 0n;
  for (const xn of nums) {
    const x = BigInt(xn);
    ans = (ans + ((x * x) % MOD) * ((x + s) % MOD)) % MOD;
    s = (2n * s + x) % MOD;
  }
  return Number(ans % MOD);
};
