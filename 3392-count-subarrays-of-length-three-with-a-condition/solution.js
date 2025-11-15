// 2*(nums[i] + nums[i+2]) == nums[i+1] to avoid fractions. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countSubarrays = function (nums) {
  let cnt = 0;
  for (let i = 0; i + 2 < nums.length; i++) {
    if (2 * (nums[i] + nums[i + 2]) === nums[i + 1]) cnt++;
  }
  return cnt;
};
