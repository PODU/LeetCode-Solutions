// minimum average is over those (nums[i]+nums[n-1-i])/2 pairs. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverage = function (nums) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  let best = Infinity;
  for (let i = 0; i < n / 2; i++) best = Math.min(best, (nums[i] + nums[n - 1 - i]) / 2);
  return best;
};
