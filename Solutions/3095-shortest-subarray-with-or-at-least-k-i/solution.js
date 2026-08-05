/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumSubarrayLength = function (nums, k) {
  const n = nums.length;
  let best = Infinity;
  for (let i = 0; i < n; i++) {
    let or = 0;
    for (let j = i; j < n; j++) {
      or |= nums[j];
      if (or >= k) { best = Math.min(best, j - i + 1); break; }
    }
  }
  return best === Infinity ? -1 : best;
};
