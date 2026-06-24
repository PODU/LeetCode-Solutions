// search over the sorted nums). O(q log^2)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var kthRemainingInteger = function (nums, queries) {
  const n = nums.length;
  const prefEven = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefEven[i + 1] = prefEven[i] + (nums[i] % 2 === 0 ? 1 : 0);
  const upperBound = v => { // first index with nums[idx] > v
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (nums[mid] <= v) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  const ans = new Array(queries.length);
  for (let qi = 0; qi < queries.length; qi++) {
    const [l, r, k] = queries[qi];
    const removedUpTo = v => {
      const u = upperBound(v); // indices [0, u) have value <= v
      const hi = Math.min(r + 1, u);
      return hi <= l ? 0 : prefEven[hi] - prefEven[l];
    };
    let lo = 1, hi = k + (r - l + 1);
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (mid - removedUpTo(2 * mid) >= k) hi = mid; else lo = mid + 1;
    }
    ans[qi] = 2 * lo;
  }
  return ans;
};
