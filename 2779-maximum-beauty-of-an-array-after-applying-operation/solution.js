// longest such window is the answer. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumBeauty = function (nums, k) {
  nums.sort((a, b) => a - b);
  let l = 0, best = 0;
  for (let r = 0; r < nums.length; r++) {
    while (nums[r] - nums[l] > 2 * k) l++;
    if (r - l + 1 > best) best = r - l + 1;
  }
  return best;
};
