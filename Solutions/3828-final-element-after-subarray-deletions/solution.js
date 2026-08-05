/**
 * @param {number[]} nums
 * @return {number}
 */
var finalElement = function (nums) {
  const n = nums.length;
  return n === 1 ? nums[0] : Math.max(nums[0], nums[n - 1]);
};
