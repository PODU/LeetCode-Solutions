/**
 * @param {number[]} scores
 * @param {number[]} ages
 * @return {number}
 */
var bestTeamScore = function(scores, ages) {
    const n = scores.length;
    const players = Array.from({ length: n }, (_, i) => [ages[i], scores[i]]);
    players.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const dp = new Array(n);
    let best = 0;
    for (let i = 0; i < n; i++) {
        dp[i] = players[i][1];
        for (let j = 0; j < i; j++) {
            if (players[j][1] <= players[i][1]) dp[i] = Math.max(dp[i], dp[j] + players[i][1]);
        }
        best = Math.max(best, dp[i]);
    }
    return best;
};
