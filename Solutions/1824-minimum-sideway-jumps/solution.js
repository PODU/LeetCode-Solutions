/**
 * @param {number[]} obstacles
 * @return {number}
 */
var minSideJumps = function(obstacles) {
    const INF = Infinity;
    let dp = [1, 0, 1]; // lanes 1,2,3 (index 0,1,2); start lane 2
    for (let i = 1; i < obstacles.length; i++) {
        const obs = obstacles[i];
        if (obs > 0) dp[obs - 1] = INF; // block the obstacle lane
        const best = Math.min(dp[0], dp[1], dp[2]);
        for (let lane = 0; lane < 3; lane++) {
            if (lane === obs - 1) continue; // still blocked
            dp[lane] = Math.min(dp[lane], best + 1);
        }
    }
    return Math.min(dp[0], dp[1], dp[2]);
};
