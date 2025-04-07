// off a good core iff some adjacent pair sums to >= m. O(n)
/**
 * @param {number[]} nums
 * @param {number} m
 * @return {boolean}
 */
var canSplitArray = function (nums, m) {
  const n = nums.length;
  if (n <= 2) return true;
  for (let i = 0; i + 1 < n; i++) if (nums[i] + nums[i + 1] >= m) return true;
  return false;
};
