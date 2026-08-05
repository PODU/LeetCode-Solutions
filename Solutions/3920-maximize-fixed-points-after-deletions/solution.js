// chosen fixed elements need nums strictly increasing, d = i - nums[i]
// non-decreasing and >= 0 (index order is then implied). Sort by
// (nums asc, d desc) and take the longest non-decreasing subsequence of d
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFixedPoints = function (nums) {
  const n = nums.length;
  const items = [];
  for (let i = 0; i < n; i++) {
    const d = i - nums[i];
    if (d >= 0) items.push([nums[i], d]);
  }
  items.sort((a, b) => (a[0] - b[0]) || (b[1] - a[1]));
  const tails = [];
  for (const [, d] of items) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] <= d) lo = mid + 1; else hi = mid;
    }
    tails[lo] = d;
  }
  return tails.length;
};
