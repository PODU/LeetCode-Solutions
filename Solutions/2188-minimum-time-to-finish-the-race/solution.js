/**
 * @param {number[][]} tires
 * @param {number} changeTime
 * @param {number} numLaps
 * @return {number}
 */
var minimumFinishTime = function(tires, changeTime, numLaps) {
    const CAP = Math.min(numLaps, 18);
    const best = new Array(CAP + 1).fill(Infinity);
    for (const [f, r] of tires) {
        let lap = f, sum = 0;
        for (let j = 1; j <= CAP; j++) {
            sum += lap;
            if (sum < best[j]) best[j] = sum;
            if (lap >= changeTime + f) break; // one more lap costs more than a fresh start
            lap *= r;
        }
    }
    const dp = new Array(numLaps + 1).fill(Infinity);
    dp[0] = -changeTime; // first stint pays no change cost
    for (let i = 1; i <= numLaps; i++) {
        for (let j = 1; j <= Math.min(i, CAP); j++) {
            if (best[j] === Infinity) continue;
            const cand = dp[i - j] + changeTime + best[j];
            if (cand < dp[i]) dp[i] = cand;
        }
    }
    return dp[numLaps];
};
