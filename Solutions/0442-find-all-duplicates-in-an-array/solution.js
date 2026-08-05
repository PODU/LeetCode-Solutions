/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    const v = Math.abs(nums[i]);
    const index = v - 1;
    if (nums[index] < 0) {
      result.push(v);
    } else {
      nums[index] = -nums[index];
    }
  }
  return result;
};
