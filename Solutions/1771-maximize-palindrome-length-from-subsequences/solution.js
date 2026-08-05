/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var longestPalindrome = function(word1, word2) {
    const n1 = word1.length;
    const s = word1 + word2;
    const N = s.length;
    const dp = Array.from({ length: N }, () => new Int32Array(N));
    let ans = 0;
    for (let i = N - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (let j = i + 1; j < N; j++) {
            if (s[i] === s[j]) {
                dp[i][j] = (i + 1 <= j - 1 ? dp[i + 1][j - 1] : 0) + 2;
                if (i < n1 && j >= n1) ans = Math.max(ans, dp[i][j]);
            } else {
                dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
            }
        }
    }
    return ans;
};
