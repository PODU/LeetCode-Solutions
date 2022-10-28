/**
 * @param {number[]} nums
 * @return {number}
 */
// the sorted array must be non-decreasing
var findUnsortedSubarray = function (nums) {
  const n = nums.length;

  let right = -1;
  let runningMax = -Infinity;
  for (let i = 0; i < n; i++) {
    if (nums[i] < runningMax) right = i;
    else runningMax = nums[i];
  }

  let left = 0;
  let runningMin = Infinity;
  for (let i = n - 1; i >= 0; i--) {
    if (nums[i] > runningMin) left = i;
    else runningMin = nums[i];
  }

  return right === -1 ? 0 : right - left + 1;
};
