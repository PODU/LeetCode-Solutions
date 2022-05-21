/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
  let curMax = nums[0];
  let curMin = nums[0];
  let best = nums[0];

  for (let i = 1; i < nums.length; i++) {
    const n = nums[i];
    if (n < 0) {
      [curMax, curMin] = [curMin, curMax];
    }
    curMax = Math.max(n, curMax * n);
    curMin = Math.min(n, curMin * n);
    best = Math.max(best, curMax);
  }

  return best;
};
