/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minSpaceWastedKResizing = function(nums, k) {
    const n = nums.length;
    const INF = Infinity;
    const cost = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let a = 0; a < n; a++) {
        let mx = 0, sum = 0;
        for (let b = a; b < n; b++) {
            if (nums[b] > mx) mx = nums[b];
            sum += nums[b];
            cost[a][b] = mx * (b - a + 1) - sum;
        }
    }
    const segs = k + 1;
    const dp = Array.from({ length: n + 1 }, () => new Array(segs + 1).fill(INF));
    dp[0][0] = 0;
    for (let i = 1; i <= n; i++) {
        for (let s = 1; s <= segs; s++) {
            for (let j = 0; j < i; j++) {
                if (dp[j][s - 1] < INF) {
                    const v = dp[j][s - 1] + cost[j][i - 1];
                    if (v < dp[i][s]) dp[i][s] = v;
                }
            }
        }
    }
    let ans = INF;
    for (let s = 1; s <= segs; s++) ans = Math.min(ans, dp[n][s]);
    return ans;
};
