/**
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @param {number[]} profit
 * @return {number}
 */
var jobScheduling = function(startTime, endTime, profit) {
    const n = startTime.length;
    const order = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => endTime[a] - endTime[b]);

    const ends = order.map(i => endTime[i]);
    const dp = new Array(n + 1).fill(0);

    for (let k = 0; k < n; k++) {
        const i = order[k];
        let lo = 0, hi = k;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (ends[mid] <= startTime[i]) lo = mid + 1; else hi = mid;
        }
        dp[k + 1] = Math.max(dp[k], dp[lo] + profit[i]);
    }
    return dp[n];
};
