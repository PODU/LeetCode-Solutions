// since subarrays may be reused, choosing that single best subarray k times is optimal: answer = k * (max - min)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxTotalValue = function (nums, k) {
  let mn = nums[0], mx = nums[0];
  for (const v of nums) { if (v < mn) mn = v; if (v > mx) mx = v; }
  return k * (mx - mn);
};
