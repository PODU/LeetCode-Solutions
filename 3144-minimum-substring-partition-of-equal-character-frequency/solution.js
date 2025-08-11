// dp[i] = min balanced substrings covering the first i chars. Extend j downward
// letter has the same frequency, i.e. distinct * maxFreq == length. O(n^2)
/**
 * @param {string} s
 * @return {number}
 */
var minimumSubstringsInPartition = function (s) {
  const n = s.length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++) {
    const cnt = new Array(26).fill(0);
    let distinct = 0, maxF = 0;
    for (let j = i; j >= 1; j--) {
      const c = s.charCodeAt(j - 1) - 97;
      if (cnt[c] === 0) distinct++;
      cnt[c]++;
      if (cnt[c] > maxF) maxF = cnt[c];
      if (distinct * maxF === (i - j + 1) && dp[j - 1] + 1 < dp[i]) dp[i] = dp[j - 1] + 1;
    }
  }
  return dp[n];
};
