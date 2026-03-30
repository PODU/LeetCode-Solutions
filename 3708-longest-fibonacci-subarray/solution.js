// and their sums stay under 2^53. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
  const n = nums.length;
  let best = Math.min(n, 2), cur = 2;
  for (let i = 2; i < n; i++) {
    cur = (nums[i] === nums[i - 1] + nums[i - 2]) ? cur + 1 : 2;
    if (cur > best) best = cur;
  }
  return best;
};
