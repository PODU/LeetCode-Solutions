// sum among windows with >= m distinct. O(n)
/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var maxSum = function (nums, m, k) {
  const freq = new Map();
  let sum = 0, best = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    freq.set(nums[i], (freq.get(nums[i]) || 0) + 1);
    if (i >= k) {
      const v = nums[i - k];
      sum -= v;
      freq.set(v, freq.get(v) - 1);
      if (freq.get(v) === 0) freq.delete(v);
    }
    if (i >= k - 1 && freq.size >= m && sum > best) best = sum;
  }
  return best;
};
