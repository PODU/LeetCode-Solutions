// dp[i][j] = the minimum achievable maximum-subarray-XOR when partitioning the first i elements into j
// minimize over the cut p. Prefix XOR gives any range XOR in O(1). n <= 250 so O(n^2 * k) is fine
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minXor = function (nums, k) {
  const n = nums.length;
  const pre = new Array(n + 1);
  pre[0] = 0;
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] ^ nums[i];
  const INF = Infinity;
  const dp = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(INF));
  dp[0][0] = 0;
  for (let i = 1; i <= n; i++) {
    const jmax = Math.min(i, k);
    for (let j = 1; j <= jmax; j++) {
      let best = INF;
      for (let p = j - 1; p < i; p++) {
        if (dp[p][j - 1] === INF) continue;
        const seg = pre[i] ^ pre[p];
        const cand = Math.max(dp[p][j - 1], seg);
        if (cand < best) best = cand;
      }
      dp[i][j] = best;
    }
  }
  return dp[n][k];
};
