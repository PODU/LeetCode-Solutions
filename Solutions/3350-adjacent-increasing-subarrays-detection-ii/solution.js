// partition the array into maximal strictly increasing runs. For a run of length cur two adjacent
// previous run (prev) and the current run (cur) two adjacent subarrays of length min(prev, cur)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxIncreasingSubarrays = function (nums) {
  const n = nums.length;
  let ans = 0, prev = 0, cur = 1;
  for (let i = 1; i <= n; i++) {
    if (i < n && nums[i] > nums[i - 1]) {
      cur++;
    } else {
      const half = (cur / 2) | 0;
      const across = prev < cur ? prev : cur;
      if (half > ans) ans = half;
      if (across > ans) ans = across;
      prev = cur;
      cur = 1;
    }
  }
  return ans;
};
