// cost[i][j] = min changes to make s[i..j] a semi-palindrome: try each divisor d
// mirror pairs. Then partition DP dp[t][i] over k parts. n <= 200
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minimumChanges = function (s, k) {
  const n = s.length;
  const cost = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const len = j - i + 1;
      let best = Infinity;
      for (let d = 1; d < len; d++) {
        if (len % d !== 0) continue;
        const m = len / d;
        let mis = 0;
        for (let g = 0; g < d; g++) {
          for (let p = 0; p * 2 < m - 1; p++) {
            const a = s.charCodeAt(i + g + p * d);
            const b = s.charCodeAt(i + g + (m - 1 - p) * d);
            if (a !== b) mis++;
          }
        }
        if (mis < best) best = mis;
      }
      cost[i][j] = best;
    }
  }
  const INF = Infinity;
  // dp[t][i]: min changes splitting s[0..i-1] into t semi-palindromes (each len>=2)
  let dp = new Array(n + 1).fill(INF);
  dp[0] = 0;
  for (let t = 1; t <= k; t++) {
    const ndp = new Array(n + 1).fill(INF);
    for (let i = 2 * t; i <= n; i++) {
      for (let j = 2 * (t - 1); j <= i - 2; j++) {
        if (dp[j] === INF) continue;
        const c = dp[j] + cost[j][i - 1];
        if (c < ndp[i]) ndp[i] = c;
      }
    }
    dp = ndp;
  }
  return dp[n];
};
