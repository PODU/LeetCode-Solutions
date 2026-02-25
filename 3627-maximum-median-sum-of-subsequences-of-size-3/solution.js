// sort ascending. The smallest n/3 elements are unavoidably the minimums of their triples, so pair the top
// makes the medians a[n-2], a[n-4], ... (n/3 of them). Summing them is optimal. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumMedianSum = function (nums) {
  nums.sort((a, b) => a - b);
  const n = nums.length, m = n / 3;
  let sum = 0;
  for (let t = 0; t < m; t++) sum += nums[n - 2 - 2 * t];
  return sum;
};
