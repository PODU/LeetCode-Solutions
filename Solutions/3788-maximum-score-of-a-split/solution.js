// suffix minima right-to-left, prefix sums left-to-right. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumScore = function (nums) {
  const n = nums.length;
  const sufMin = new Float64Array(n);
  sufMin[n - 1] = nums[n - 1];
  for (let i = n - 2; i >= 0; i--) sufMin[i] = Math.min(nums[i], sufMin[i + 1]);
  let pre = 0, best = -Infinity;
  for (let i = 0; i + 1 < n; i++) {
    pre += nums[i];
    const sc = pre - sufMin[i + 1];
    if (sc > best) best = sc;
  }
  return best;
};
