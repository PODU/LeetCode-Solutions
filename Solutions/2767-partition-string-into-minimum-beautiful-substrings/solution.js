// DP: dp[i] = min pieces for s[0..i). A piece is a leading-1 binary string equal
// to a power of 5. O(n^2)
/**
 * @param {string} s
 * @return {number}
 */
var minimumBeautifulSubstrings = function (s) {
  const n = s.length;
  const powers = new Set();
  for (let p = 1; p <= (1 << 15); p *= 5) powers.add(p.toString(2));
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] === Infinity || s[j] === '0') continue;
      if (powers.has(s.substring(j, i))) dp[i] = Math.min(dp[i], dp[j] + 1);
    }
  }
  return dp[n] === Infinity ? -1 : dp[n];
};
