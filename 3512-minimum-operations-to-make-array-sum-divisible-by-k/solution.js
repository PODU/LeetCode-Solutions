// nearest lower multiple of k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  let s = 0;
  for (const x of nums) s += x;
  return s % k;
};
