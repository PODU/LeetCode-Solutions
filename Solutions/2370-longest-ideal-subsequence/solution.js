/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
// DP over the 26 letters. dp[c] is the length of the longest ideal subsequence
var longestIdealString = function(s, k) {
    const dp = new Array(26).fill(0);
    let ans = 0;
    for (const ch of s) {
        const c = ch.charCodeAt(0) - 97;
        let best = 0;
        for (let d = Math.max(0, c - k); d <= Math.min(25, c + k); d++) best = Math.max(best, dp[d]);
        dp[c] = best + 1;
        ans = Math.max(ans, dp[c]);
    }
    return ans;
};
