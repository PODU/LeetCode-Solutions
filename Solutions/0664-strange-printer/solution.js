/**
 * @param {string} s
 * @return {number}
 */
var strangePrinter = function(s) {
    // collapse consecutive duplicates
    let chars = [];
    for (const c of s) {
        if (chars.length === 0 || chars[chars.length - 1] !== c) {
            chars.push(c);
        }
    }

    const n = chars.length;
    if (n === 0) return 0;

    const dp = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) dp[i][i] = 1;

    for (let len = 2; len <= n; len++) {
        for (let i = 0; i + len - 1 < n; i++) {
            const j = i + len - 1;
            dp[i][j] = dp[i][j - 1] + 1;
            for (let k = i; k < j; k++) {
                if (chars[k] === chars[j]) {
                    const right = k + 1 > j - 1 ? 0 : dp[k + 1][j - 1];
                    dp[i][j] = Math.min(dp[i][j], dp[i][k] + right);
                }
            }
        }
    }

    return dp[0][n - 1];
};
