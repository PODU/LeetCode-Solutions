// the chosen numbers must be distinct, so deduplicate, take the largest min(k, #distinct) values, and return them in
// strictly descending order. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxKDistinct = function (nums, k) {
  const distinct = [...new Set(nums)].sort((a, b) => b - a);
  return distinct.slice(0, Math.min(k, distinct.length));
};
