/**
 * @param {number} n
 * @param {number} goal
 * @param {number} k
 * @return {number}
 */
// DP. dp[i][j] = playlists of length i using exactly j distinct
var numMusicPlaylists = function(n, goal, k) {
    const MOD = 1000000007n;
    // bigInt keeps products exact; sizes are small (goal, n <= 100)
    let dp = new Array(n + 1).fill(0n);
    dp[0] = 1n;

    for (let i = 1; i <= goal; i++) {
        const ndp = new Array(n + 1).fill(0n);
        for (let j = 1; j <= Math.min(i, n); j++) {
            // new song
            ndp[j] = dp[j - 1] * BigInt(n - j + 1) % MOD;
            // replayed song
            if (j > k) {
                ndp[j] = (ndp[j] + dp[j] * BigInt(j - k)) % MOD;
            }
        }
        dp = ndp;
    }
    return Number(dp[n]);
};
