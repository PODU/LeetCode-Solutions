// each op removes the current minimum; we must remove every element < k. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  let c = 0;
  for (const x of nums) if (x < k) c++;
  return c;
};
