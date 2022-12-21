/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// sort the array, then binary search the answer distance d over [0, max - min]
var smallestDistancePair = function (nums, k) {
  nums.sort(function (a, b) {
    return a - b;
  });
  var n = nums.length;
  var lo = 0;
  var hi = nums[n - 1] - nums[0];

  var countPairs = function (d) {
    var count = 0;
    var left = 0;
    for (var right = 0; right < n; right++) {
      while (nums[right] - nums[left] > d) left++;
      count += right - left;
    }
    return count;
  };

  while (lo < hi) {
    var mid = lo + ((hi - lo) >> 1);
    if (countPairs(mid) >= k) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
};
