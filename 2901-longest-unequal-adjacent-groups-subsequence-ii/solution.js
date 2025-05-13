// LIS-style DP: dp[i] = longest valid chain ending at i; predecessor j needs
// different group, equal length, hamming distance 1. Reconstruct via parents
// O(n^2 * wordLen)
/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
var getWordsInLongestSubsequence = function (words, groups) {
  const n = words.length;
  const ham1 = (a, b) => {
    if (a.length !== b.length) return false;
    let d = 0;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && ++d > 1) return false;
    return d === 1;
  };
  const dp = new Array(n).fill(1);
  const par = new Array(n).fill(-1);
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (groups[i] !== groups[j] && dp[j] + 1 > dp[i] && ham1(words[i], words[j])) {
        dp[i] = dp[j] + 1;
        par[i] = j;
      }
    }
    if (dp[i] > dp[best]) best = i;
  }
  const res = [];
  for (let i = best; i !== -1; i = par[i]) res.push(words[i]);
  return res.reverse();
};
