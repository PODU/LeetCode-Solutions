// intervals so b is constant per run. Per query [l,r]: starts i in the run
// containing r give a triangular sum; earlier starts use prefix sums of
// (b[i] - i + 1). O(n + q)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var countStableSubarrays = function (nums, queries) {
  const n = nums.length;
  const rs = new Int32Array(n); // run start of i
  rs[0] = 0;
  for (let i = 1; i < n; i++) rs[i] = nums[i - 1] <= nums[i] ? rs[i - 1] : i;
  const b = new Int32Array(n); // run end of i
  b[n - 1] = n - 1;
  for (let i = n - 2; i >= 0; i--) b[i] = nums[i] <= nums[i + 1] ? b[i + 1] : i;
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + (b[i] - i + 1);
  const T = x => x * (x + 1) / 2;
  const ans = new Array(queries.length);
  for (let qi = 0; qi < queries.length; qi++) {
    const l = queries[qi][0], r = queries[qi][1];
    const s = rs[r];
    const m = Math.max(l, s);
    let total = T(r - m + 1);
    if (l < s) total += pre[s] - pre[l];
    ans[qi] = total;
  }
  return ans;
};
