// nums followed by its reverse. O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var concatWithReverse = function (nums) {
  return nums.concat(nums.slice().reverse());
};
