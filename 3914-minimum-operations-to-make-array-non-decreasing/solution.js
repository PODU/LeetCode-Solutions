// the answer is the sum of drops. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  let ans = 0;
  for (let i = 0; i + 1 < nums.length; i++) {
    if (nums[i] > nums[i + 1]) ans += nums[i] - nums[i + 1];
  }
  return ans;
};
