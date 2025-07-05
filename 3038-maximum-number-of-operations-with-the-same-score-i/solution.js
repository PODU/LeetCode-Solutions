// score fixed by first pair nums[0]+nums[1]; count leading disjoint pairs whose
// sum equals it. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxOperations = function (nums) {
  const target = nums[0] + nums[1];
  let ops = 0;
  for (let i = 0; i + 1 < nums.length; i += 2) {
    if (nums[i] + nums[i + 1] === target) ops++; else break;
  }
  return ops;
};
