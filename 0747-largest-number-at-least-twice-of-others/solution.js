/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function (nums) {
  let largest = -Infinity;
  let second = -Infinity;
  let index = -1;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > largest) {
      second = largest;
      largest = nums[i];
      index = i;
    } else if (nums[i] > second) {
      second = nums[i];
    }
  }
  return largest >= 2 * second ? index : -1;
};
