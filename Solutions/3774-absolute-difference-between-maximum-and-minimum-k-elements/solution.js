// sort; |sum(top k) - sum(bottom k)|. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var absDifference = function (nums, k) {
  const a = nums.slice().sort((x, y) => x - y);
  let lo = 0, hi = 0;
  for (let i = 0; i < k; i++) { lo += a[i]; hi += a[a.length - 1 - i]; }
  return Math.abs(hi - lo);
};
