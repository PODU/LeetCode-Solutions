/**
 * @param {number[]} days
 * @param {number[]} costs
 * @return {number}
 */
var mincostTickets = function(days, costs) {
    const travel = new Set(days);
    const last = days[days.length - 1];
    const dp = new Array(last + 1).fill(0);

    for (let d = 1; d <= last; d++) {
        if (!travel.has(d)) {
            dp[d] = dp[d - 1];
        } else {
            dp[d] = Math.min(
                dp[d - 1] + costs[0],
                dp[Math.max(0, d - 7)] + costs[1],
                dp[Math.max(0, d - 30)] + costs[2]
            );
        }
    }
    return dp[last];
};
