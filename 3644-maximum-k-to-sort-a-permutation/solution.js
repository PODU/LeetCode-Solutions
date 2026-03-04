// every element that is out of place must take part in at least one swap to reach home, and each such swap
// requires the two values to AND to exactly k, so k must be a submask of every misplaced value -- hence
// k <= AND of all misplaced values. That bound is achievable (fill activation levels within the misplaced
/**
 * @param {number[]} nums
 * @return {number}
 */
var sortPermutation = function (nums) {
  let and = -1; // all ones
  let any = false;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== i) { and &= nums[i]; any = true; }
  }
  return any ? and : 0;
};
