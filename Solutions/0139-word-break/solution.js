/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
// DP over prefixes: dp[i] is true if s[0..i) can be segmented into dict words
var wordBreak = function(s, wordDict) {
    const words = new Set(wordDict);
    const n = s.length;
    const dp = new Array(n + 1).fill(false);
    dp[0] = true;

    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {
            if (dp[j] && words.has(s.slice(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
};
