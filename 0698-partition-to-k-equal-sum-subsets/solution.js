/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canPartitionKSubsets = function(nums, k) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % k !== 0) return false;
  const target = total / k;
  nums.sort((a, b) => b - a);
  if (nums[0] > target) return false;

  const n = nums.length;
  const buckets = new Array(k).fill(0);

  const backtrack = (idx) => {
    if (idx === n) return true;
    const v = nums[idx];
    for (let i = 0; i < k; i++) {
      if (buckets[i] + v <= target) {
        buckets[i] += v;
        if (backtrack(idx + 1)) return true;
        buckets[i] -= v;
      }
      // skip duplicate bucket sums and empty-bucket dead ends
      if (buckets[i] === 0) break;
    }
    return false;
  };

  return backtrack(0);
};
