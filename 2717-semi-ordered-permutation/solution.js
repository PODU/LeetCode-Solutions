// swaps to bring 1 to front = its index; to bring n to end = (n-1 - its index)
// if 1 starts to the right of n their paths cross, saving one swap. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var semiOrderedPermutation = function (nums) {
  const n = nums.length;
  const i = nums.indexOf(1), j = nums.indexOf(n);
  let ops = i + (n - 1 - j);
  if (i > j) ops -= 1;
  return ops;
};
