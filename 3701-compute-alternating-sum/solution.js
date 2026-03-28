// add elements at even indices, subtract at odd. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var alternatingSum = function (nums) {
  let s = 0;
  for (let i = 0; i < nums.length; i++) s += (i & 1) ? -nums[i] : nums[i];
  return s;
};
