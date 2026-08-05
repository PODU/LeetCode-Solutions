// prefix min and suffix min around each peak j. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumSum = function (nums) {
  const n = nums.length;
  const suf = new Array(n).fill(Infinity);
  for (let i = n - 1; i >= 0; i--) suf[i] = Math.min(i + 1 < n ? suf[i + 1] : Infinity, nums[i]);
  let pre = nums[0], best = Infinity;
  for (let j = 1; j < n - 1; j++) {
    if (pre < nums[j] && suf[j + 1] < nums[j]) best = Math.min(best, pre + nums[j] + suf[j + 1]);
    pre = Math.min(pre, nums[j]);
  }
  return best === Infinity ? -1 : best;
};
