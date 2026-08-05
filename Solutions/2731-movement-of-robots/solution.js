// collisions swap identities, so treat robots as passing through: each ends at
// nums[i] +/- d. Sort; the pairwise-distance sum is sum(pos[i]*(2i-n+1))
// positions * index overflow 2^53, so accumulate in BigInt mod 1e9+7
/**
 * @param {number[]} nums
 * @param {string} s
 * @param {number} d
 * @return {number}
 */
var sumDistance = function (nums, s, d) {
  const MOD = 1000000007n;
  const n = nums.length;
  const pos = nums.map((x, i) => x + (s[i] === 'R' ? d : -d));
  pos.sort((a, b) => a - b);
  let sum = 0n;
  for (let i = 0; i < n; i++) {
    sum = (sum + BigInt(pos[i]) * BigInt(2 * i - n + 1)) % MOD;
  }
  return Number(((sum % MOD) + MOD) % MOD);
};
