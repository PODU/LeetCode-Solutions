// the kept elements can always be taken as a contiguous block of the sorted array (only the min and max
// matter). Sort ascending and, for each left endpoint i, extend the right endpoint j as far as
// nums[j] <= k*nums[i]; the pointer j is monotonic. The largest such window minimizes removals =
// n - windowSize. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minRemoval = function (nums, k) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  let j = 0, best = 0;
  for (let i = 0; i < n; i++) {
    if (j < i) j = i;
    while (j + 1 < n && nums[j + 1] <= k * nums[i]) j++;
    if (j - i + 1 > best) best = j - i + 1;
  }
  return n - best;
};
