/**
 * @param {string} floor
 * @param {number} numCarpets
 * @param {number} carpetLen
 * @return {number}
 */
var minimumWhiteTiles = function(floor, numCarpets, carpetLen) {
    const n = floor.length;
    // dp[j] rolled over i; use 2D for clarity (n,carpets <= 1000)
    const dp = Array.from({ length: n + 1 }, () => new Array(numCarpets + 1).fill(0));
    for (let i = 1; i <= n; i++) {
        const white = floor[i - 1] === '1' ? 1 : 0;
        for (let j = 0; j <= numCarpets; j++) {
            let best = dp[i - 1][j] + white; // leave tile visible
            if (j > 0) best = Math.min(best, dp[Math.max(0, i - carpetLen)][j - 1]);
            dp[i][j] = best;
        }
    }
    return dp[n][numCarpets];
};
