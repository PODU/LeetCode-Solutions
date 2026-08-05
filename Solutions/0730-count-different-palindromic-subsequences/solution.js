/**
 * @param {string} s
 * @return {number}
 */
var countPalindromicSubsequences = function(s) {
    const MOD = 1000000007n;
    const n = s.length;
    if (n === 0) return 0;

    const dp = Array.from({ length: n }, () => new Array(n).fill(0n));
    for (let i = 0; i < n; i++) dp[i][i] = 1n;

    for (let len = 2; len <= n; len++) {
        for (let i = 0; i + len - 1 < n; i++) {
            const j = i + len - 1;
            if (s[i] !== s[j]) {
                dp[i][j] = dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1];
            } else {
                const c = s[i];
                let low = i + 1;
                let high = j - 1;
                while (low <= high && s[low] !== c) low++;
                while (low <= high && s[high] !== c) high--;

                if (low > high) {
                    dp[i][j] = 2n * dp[i + 1][j - 1] + 2n;
                } else if (low === high) {
                    dp[i][j] = 2n * dp[i + 1][j - 1] + 1n;
                } else {
                    dp[i][j] = 2n * dp[i + 1][j - 1] - dp[low + 1][high - 1];
                }
            }
            dp[i][j] = ((dp[i][j] % MOD) + MOD) % MOD;
        }
    }

    return Number(dp[0][n - 1]);
};
