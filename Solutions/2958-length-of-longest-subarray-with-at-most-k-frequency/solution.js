// sliding window; shrink while the newest element's frequency exceeds k. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSubarrayLength = function (nums, k) {
  const freq = new Map();
  let l = 0, best = 0;
  for (let r = 0; r < nums.length; r++) {
    freq.set(nums[r], (freq.get(nums[r]) || 0) + 1);
    while (freq.get(nums[r]) > k) {
      freq.set(nums[l], freq.get(nums[l]) - 1);
      l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
  }
  return best;
};
