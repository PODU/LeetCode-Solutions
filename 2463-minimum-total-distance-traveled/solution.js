/**
 * @param {number[]} robot
 * @param {number[][]} factory
 * @return {number}
 */
// sort robots and factories by position. In an optimal assignment each factory repairs a
var minimumTotalDistance = function(robot, factory) {
    robot.sort((a, b) => a - b);
    factory.sort((a, b) => a[0] - b[0]);
    const m = robot.length;
    const dp = new Array(m + 1).fill(Infinity);
    dp[0] = 0;
    for (const [pos, limit] of factory) {
        for (let i = m; i >= 1; i--) {
            let cost = 0;
            for (let k = 1; k <= limit && i - k >= 0; k++) {
                cost += Math.abs(robot[i - k] - pos);
                if (dp[i - k] + cost < dp[i]) dp[i] = dp[i - k] + cost;
            }
        }
    }
    return dp[m];
};
