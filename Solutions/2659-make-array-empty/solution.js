// remove in increasing value order. Each time next position wraps behind the
// previous, a full lap over the remaining (n-i) elements is needed. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countOperationsToEmptyArray = function (nums) {
  const n = nums.length;
  const idx = [...Array(n).keys()].sort((a, b) => nums[a] - nums[b]);
  let ans = n;
  for (let i = 1; i < n; i++) if (idx[i] < idx[i - 1]) ans += n - i;
  return ans;
};
