/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var numOfArrays = function(n, m, k) {
    const MOD = 1000000007;
    // dp[j][c], 1-indexed j, c in [0..k]
    let dp = Array.from({ length: m + 1 }, () => new Array(k + 1).fill(0));
    for (let j = 1; j <= m; j++) dp[j][1] = 1; // length-1 arrays

    for (let len = 2; len <= n; len++) {
        const next = Array.from({ length: m + 1 }, () => new Array(k + 1).fill(0));
        for (let c = 1; c <= k; c++) {
            let prefix = 0; // sum of dp[x][c-1] for x < j
            for (let j = 1; j <= m; j++) {
                next[j][c] = (j * dp[j][c] + prefix) % MOD;
                prefix = (prefix + dp[j][c - 1]) % MOD;
            }
        }
        dp = next;
    }

    let total = 0;
    for (let j = 1; j <= m; j++) total = (total + dp[j][k]) % MOD;
    return total;
};
