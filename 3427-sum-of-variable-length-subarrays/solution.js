// for each i the subarray is nums[max(0, i - nums[i]) .. i]; use prefix sums to add each in O(1). O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var subarraySum = function (nums) {
  const n = nums.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  let ans = 0;
  for (let i = 0; i < n; i++) { const start = Math.max(0, i - nums[i]); ans += pre[i + 1] - pre[start]; }
  return ans;
};
