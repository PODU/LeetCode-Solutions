// DP from the right: dp[i] = min extra chars for s[i..]. Either mark s[i] extra,
/**
 * @param {string} s
 * @param {string[]} dictionary
 * @return {number}
 */
var minExtraChar = function (s, dictionary) {
  const set = new Set(dictionary);
  const n = s.length;
  const dp = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    dp[i] = dp[i + 1] + 1;
    for (let j = i; j < n; j++) {
      if (set.has(s.substring(i, j + 1))) dp[i] = Math.min(dp[i], dp[j + 1]);
    }
  }
  return dp[0];
};
