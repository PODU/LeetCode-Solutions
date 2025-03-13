/**
 * @param {number[]} nums
 * @return {number}
 */
var findNonMinOrMax = function (nums) {
  if (nums.length < 3) return -1;
  const t = [nums[0], nums[1], nums[2]].sort((a, b) => a - b);
  return t[1];
};
