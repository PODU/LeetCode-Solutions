/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
var countRangeSum = function(nums, lower, upper) {
  const n = nums.length;
  const prefix = new Array(n + 1);
  prefix[0] = 0;
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  let count = 0;

  const sortCount = function(lo, hi) {
    if (hi - lo <= 1) return;
    const mid = (lo + hi) >> 1;
    sortCount(lo, mid);
    sortCount(mid, hi);

    let low = mid;
    let high = mid;
    for (let i = lo; i < mid; i++) {
      while (low < hi && prefix[low] - prefix[i] < lower) low++;
      while (high < hi && prefix[high] - prefix[i] <= upper) high++;
      count += high - low;
    }

    // merge the two sorted halves
    const merged = [];
    let l = lo;
    let r = mid;
    while (l < mid && r < hi) {
      if (prefix[l] <= prefix[r]) merged.push(prefix[l++]);
      else merged.push(prefix[r++]);
    }
    while (l < mid) merged.push(prefix[l++]);
    while (r < hi) merged.push(prefix[r++]);
    for (let i = 0; i < merged.length; i++) prefix[lo + i] = merged[i];
  };

  sortCount(0, n + 1);
  return count;
};
