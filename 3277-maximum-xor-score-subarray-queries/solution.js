// scores f[l][r], then g[l][r] = max score over every subarray inside [l, r] via
// g[l][r] = max(f[l][r], g[l+1][r], g[l][r-1])
// each query [L, R] answers g[L][R] in O(1). O(n^2) time and memory (n <= 2000)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximumSubarrayXor = function (nums, queries) {
  const n = nums.length;
  const f = new Int32Array(n * n);
  const g = new Int32Array(n * n);
  for (let i = 0; i < n; i++) { f[i * n + i] = nums[i]; g[i * n + i] = nums[i]; }
  for (let len = 2; len <= n; len++) {
    for (let l = 0; l + len - 1 < n; l++) {
      const r = l + len - 1;
      const val = f[l * n + (r - 1)] ^ f[(l + 1) * n + r];
      f[l * n + r] = val;
      let best = val;
      const a = g[(l + 1) * n + r];
      const b = g[l * n + (r - 1)];
      if (a > best) best = a;
      if (b > best) best = b;
      g[l * n + r] = best;
    }
  }
  return queries.map(([l, r]) => g[l * n + r]);
};
