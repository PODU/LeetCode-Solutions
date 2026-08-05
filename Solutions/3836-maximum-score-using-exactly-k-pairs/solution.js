// dp[i][j][t] = best with prefixes i, j and t pairs; skip i, skip j, or pair
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
var maxScore = function (nums1, nums2, k) {
  const n = nums1.length, m = nums2.length;
  const NEG = -Infinity;
  let dp = [];
  for (let j = 0; j <= m; j++) {
    dp.push(new Float64Array(k + 1).fill(NEG));
    dp[j][0] = 0;
  }
  for (let i = 1; i <= n; i++) {
    const nx = [];
    for (let j = 0; j <= m; j++) {
      nx.push(new Float64Array(k + 1).fill(NEG));
      nx[j][0] = 0;
    }
    for (let j = 1; j <= m; j++) {
      for (let t = 1; t <= k; t++) {
        let best = dp[j][t]; // skip i
        if (nx[j - 1][t] > best) best = nx[j - 1][t]; // skip j
        const withPair = dp[j - 1][t - 1];
        if (withPair > NEG) {
          const v = withPair + nums1[i - 1] * nums2[j - 1];
          if (v > best) best = v;
        }
        nx[j][t] = best;
      }
    }
    dp = nx;
  }
  return dp[m][k];
};
