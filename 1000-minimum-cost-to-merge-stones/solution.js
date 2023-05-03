/**
 * @param {number[]} stones
 * @param {number} k
 * @return {number}
 */
// feasible iff (n - 1) % (k - 1) == 0. Interval DP: dp[i][j] = min
var mergeStones = function(stones, k) {
    const n = stones.length;
    if ((n - 1) % (k - 1) !== 0) return -1;

    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stones[i];

    const dp = Array.from({ length: n }, () => new Array(n).fill(0));

    for (let len = k; len <= n; len++) {
        for (let i = 0; i + len - 1 < n; i++) {
            const j = i + len - 1;
            let best = Infinity;
            for (let m = i; m < j; m += k - 1) {
                const cand = dp[i][m] + dp[m + 1][j];
                if (cand < best) best = cand;
            }
            dp[i][j] = best;
            if ((j - i) % (k - 1) === 0) {
                dp[i][j] += prefix[j + 1] - prefix[i];
            }
        }
    }
    return dp[0][n - 1];
};
