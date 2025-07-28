// sort; the median sits at index m = floor(n/2). If nums[m] < k, raise every
// element from m rightward that is below k up to k; if nums[m] > k, lower every
// element from m leftward that is above k down to k. Sum the changes. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperationsToMakeMedianK = function (nums, k) {
  nums.sort((a, b) => a - b);
  const n = nums.length, m = Math.floor(n / 2);
  let ops = 0;
  if (nums[m] < k) { for (let i = m; i < n && nums[i] < k; i++) ops += k - nums[i]; }
  else { for (let i = m; i >= 0 && nums[i] > k; i--) ops += nums[i] - k; }
  return ops;
};
