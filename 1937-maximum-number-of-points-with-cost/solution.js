/**
 * @param {number[][]} points
 * @return {number}
 */
// row DP. dp[c] is the best score ending at column c of the current
var maxPoints = function(points) {
    const m = points.length, n = points[0].length;
    let dp = points[0].slice();
    for (let r = 1; r < m; r++) {
        const left = new Array(n);
        const right = new Array(n);
        left[0] = dp[0];
        for (let c = 1; c < n; c++) left[c] = Math.max(left[c - 1] - 1, dp[c]);
        right[n - 1] = dp[n - 1];
        for (let c = n - 2; c >= 0; c--) right[c] = Math.max(right[c + 1] - 1, dp[c]);
        const next = new Array(n);
        const row = points[r];
        for (let c = 0; c < n; c++) next[c] = Math.max(left[c], right[c]) + row[c];
        dp = next;
    }
    let ans = 0;
    for (let c = 0; c < n; c++) ans = Math.max(ans, dp[c]);
    return ans;
};
