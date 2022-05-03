/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var numDistinct = function(s, t) {
  const n = t.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;

  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    for (let j = n; j >= 1; j--) {
      if (c === t[j - 1]) {
        dp[j] += dp[j - 1];
      }
    }
  }

  return dp[n];
};
