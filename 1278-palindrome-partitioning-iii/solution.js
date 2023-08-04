/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var palindromePartition = function(s, k) {
    const n = s.length;
    const cost = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i + len - 1 < n; i++) {
            const j = i + len - 1;
            cost[i][j] = cost[i + 1][j - 1] + (s[i] === s[j] ? 0 : 1);
        }
    }

    const dp = Array.from({ length: n + 1 }, () => new Array(k + 1).fill(Infinity));
    dp[0][0] = 0;
    for (let j = 1; j <= n; j++) {
        for (let p = 1; p <= Math.min(j, k); p++) {
            for (let i = p - 1; i < j; i++) { // last part = s[i..j-1]
                dp[j][p] = Math.min(dp[j][p], dp[i][p - 1] + cost[i][j - 1]);
            }
        }
    }
    return dp[n][k];
};
