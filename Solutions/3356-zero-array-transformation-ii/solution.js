// index i has available capacity = sum of val over the first k queries covering i, and a zero
// search the minimum k; each feasibility test applies the prefix of queries via a difference
// array. O((n + q) log q)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var minZeroArray = function (nums, queries) {
  const n = nums.length, m = queries.length;
  const feasible = (k) => {
    const diff = new Float64Array(n + 1);
    for (let i = 0; i < k; i++) { const q = queries[i]; diff[q[0]] += q[2]; diff[q[1] + 1] -= q[2]; }
    let cap = 0;
    for (let i = 0; i < n; i++) { cap += diff[i]; if (nums[i] > cap) return false; }
    return true;
  };
  if (feasible(0)) return 0;
  if (!feasible(m)) return -1;
  let lo = 1, hi = m;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
};
