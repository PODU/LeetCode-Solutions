// sort; equalizing a window [l..r] to its median costs a prefix-sum formula
// binary search the answer length; for each length slide the window and check
// min cost <= k. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequencyScore = function (nums, k) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  const windowCost = (l, r) => {
    const m = (l + r) >> 1;
    const med = nums[m];
    const left = med * (m - l + 1) - (pre[m + 1] - pre[l]);
    const right = (pre[r + 1] - pre[m + 1]) - med * (r - m);
    return left + right;
  };
  const feasible = (len) => {
    for (let l = 0; l + len - 1 < n; l++) {
      if (windowCost(l, l + len - 1) <= k) return true;
    }
    return false;
  };
  let lo = 1, hi = n, best = 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(mid)) { best = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  return best;
};
