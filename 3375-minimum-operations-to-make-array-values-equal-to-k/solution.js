// each operation flattens the current top level down to a chosen valid h. To reach all-equal-k, any
// value below k is impossible (operations only decrease). Otherwise each distinct value strictly
// greater than k must be peeled off in one operation, so the answer is the count of distinct values
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  const above = new Set();
  for (const v of nums) {
    if (v < k) return -1;
    if (v > k) above.add(v);
  }
  return above.size;
};
