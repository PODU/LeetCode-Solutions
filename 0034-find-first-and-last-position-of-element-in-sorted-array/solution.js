/**
 * @param {number[]} nums - ascending sorted array
 * @param {number} target
 * @return {number[]} [firstIndex, lastIndex], or [-1, -1] if absent
 */
var searchRange = function (nums, target) {
  const lowerBound = (t) => {
    let lo = 0;
    let hi = nums.length; // exclusive
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (nums[mid] < t) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  const first = lowerBound(target);
  if (first === nums.length || nums[first] !== target) return [-1, -1];

  const last = lowerBound(target + 1) - 1;
  return [first, last];
};
