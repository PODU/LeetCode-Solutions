// single step. So the answer is 0 when the array is already uniform and 1 otherwise. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const first = nums[0];
  for (const v of nums) if (v !== first) return 1;
  return 0;
};
