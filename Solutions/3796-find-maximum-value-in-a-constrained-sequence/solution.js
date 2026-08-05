// pointwise-maximal sequence: ub[0] = 0, ub[idx] <= maxVal; relax forward
// then backward with |ub[i+1] - ub[i]| <= diff[i]; answer = max ub. O(n)
/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[]} diff
 * @return {number}
 */
var findMaxVal = function (n, restrictions, diff) {
  const INF = Infinity;
  const ub = new Float64Array(n).fill(INF);
  ub[0] = 0;
  for (const [idx, mx] of restrictions) ub[idx] = Math.min(ub[idx], mx);
  for (let i = 1; i < n; i++) ub[i] = Math.min(ub[i], ub[i - 1] + diff[i - 1]);
  for (let i = n - 2; i >= 0; i--) ub[i] = Math.min(ub[i], ub[i + 1] + diff[i]);
  let ans = 0;
  for (let i = 0; i < n; i++) if (ub[i] > ans) ans = ub[i];
  return ans;
};
