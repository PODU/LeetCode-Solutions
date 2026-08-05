/**
 * @param {number[]} nums
 * @return {number}
 */
var countCompleteSubarrays = function (nums) {
  const n = nums.length;
  const D = new Set(nums).size;
  const freq = new Map();
  let count = 0, distinct = 0, l = 0;
  for (let r = 0; r < n; r++) {
    freq.set(nums[r], (freq.get(nums[r]) || 0) + 1);
    if (freq.get(nums[r]) === 1) distinct++;
    while (distinct === D) {
      count += n - r;
      const v = nums[l];
      freq.set(v, freq.get(v) - 1);
      if (freq.get(v) === 0) distinct--;
      l++;
    }
  }
  return count;
};
