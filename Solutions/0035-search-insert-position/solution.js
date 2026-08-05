/**
 * @param {number[]} nums - ascending sorted array of distinct integers
 * @param {number} target
 * @return {number} index of target, or the index where it would be inserted
 */
var searchInsert = function (nums, target) {
  let lo = 0;
  let hi = nums.length; // exclusive upper bound

  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;
  }

  return lo;
};
