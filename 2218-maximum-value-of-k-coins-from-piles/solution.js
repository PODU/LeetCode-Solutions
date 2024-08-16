/**
 * @param {number[][]} piles
 * @param {number} k
 * @return {number}
 */
var maxValueOfCoins = function(piles, k) {
    const dp = new Array(k + 1).fill(0);
    for (const pile of piles) {
        const m = pile.length;
        const prefix = new Array(m + 1).fill(0);
        for (let t = 0; t < m; t++) prefix[t + 1] = prefix[t] + pile[t];
        for (let j = k; j >= 1; j--) {
            const lim = Math.min(m, j);
            for (let t = 1; t <= lim; t++) {
                const cand = dp[j - t] + prefix[t];
                if (cand > dp[j]) dp[j] = cand;
            }
        }
    }
    return dp[k];
};
