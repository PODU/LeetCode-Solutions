/**
 * @param {number[][]} matrix
 * @return {number}
 */
var minFallingPathSum = function(matrix) {
    const n = matrix.length;
    let dp = matrix[0].slice();

    for (let i = 1; i < n; i++) {
        const ndp = new Array(n);
        for (let j = 0; j < n; j++) {
            let best = dp[j];
            if (j > 0 && dp[j - 1] < best) best = dp[j - 1];
            if (j + 1 < n && dp[j + 1] < best) best = dp[j + 1];
            ndp[j] = matrix[i][j] + best;
        }
        dp = ndp;
    }
    return Math.min(...dp);
};
