/**
 * @param {number[]} stones
 * @return {number}
 */
// after any move the removed prefix collapses to a single stone equal
var stoneGameVIII = function(stones) {
    const n = stones.length;
    const p = new Array(n);
    p[0] = stones[0];
    for (let i = 1; i < n; i++) p[i] = p[i - 1] + stones[i];

    let dp = p[n - 1]; // must take all remaining
    for (let i = n - 2; i >= 1; i--) {
        dp = Math.max(dp, p[i] - dp);
    }
    return dp;
};
