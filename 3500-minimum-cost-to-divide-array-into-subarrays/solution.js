// A subarray [a,b) (0-indexed positions) that is the i-th costs (numsPrefix[b] + k*i) * costWeight
// since sum_i i*Cw_i = sum_i (cost of elements from that subarray's start to the end), the order term
// numsPrefix[b]*(costPrefix[b]-costPrefix[a]) + k*(totalCost - costPrefix[a]) independent of its index
// dp[b] = min over a<b of dp[a] + that. O(n^2), n<=1000
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, cost, k) {
  const n = nums.length;
  const nP = new Float64Array(n + 1), cP = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) { nP[i + 1] = nP[i] + nums[i]; cP[i + 1] = cP[i] + cost[i]; }
  const total = cP[n];
  const dp = new Float64Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let b = 1; b <= n; b++) {
    for (let a = 0; a < b; a++) {
      if (dp[a] === Infinity) continue;
      const c = dp[a] + nP[b] * (cP[b] - cP[a]) + k * (total - cP[a]);
      if (c < dp[b]) dp[b] = c;
    }
  }
  return dp[n];
};
