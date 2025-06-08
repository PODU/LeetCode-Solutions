// segments; each of the s-1 boundaries may cut or not: 2^(s-1) mod 1e9+7. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfGoodPartitions = function (nums) {
  const MOD = 1000000007n;
  const last = new Map();
  for (let i = 0; i < nums.length; i++) last.set(nums[i], i);
  let segments = 0, end = -1;
  for (let i = 0; i < nums.length; i++) {
    if (i > end) segments++;
    end = Math.max(end, last.get(nums[i]));
  }
  let res = 1n;
  for (let i = 1; i < segments; i++) res = res * 2n % MOD;
  return Number(res);
};
