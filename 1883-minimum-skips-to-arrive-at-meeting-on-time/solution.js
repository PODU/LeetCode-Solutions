/**
 * @param {number[]} dist
 * @param {number} speed
 * @param {number} hoursBefore
 * @return {number}
 */
// DP over (roads traveled, skips used), scaling time by speed so all
var minSkips = function(dist, speed, hoursBefore) {
    const n = dist.length;
    const limit = hoursBefore * speed;
    const INF = Infinity;
    const ceilMul = (x, s) => Math.ceil(x / s) * s;

    let dp = new Array(n + 1).fill(INF);
    dp[0] = 0;
    for (let i = 0; i < n; i++) {
        const ndp = new Array(n + 1).fill(INF);
        const isLast = i === n - 1;
        for (let j = 0; j <= i; j++) {
            if (dp[j] === INF) continue;
            const arrive = dp[j] + dist[i];
            if (isLast) {
                if (arrive < ndp[j]) ndp[j] = arrive; // no rest after last road
            } else {
                // rest: round up
                const rested = ceilMul(arrive, speed);
                if (rested < ndp[j]) ndp[j] = rested;
                // skip rest
                if (arrive < ndp[j + 1]) ndp[j + 1] = arrive;
            }
        }
        dp = ndp;
    }
    for (let j = 0; j <= n; j++) if (dp[j] <= limit) return j;
    return -1;
};
