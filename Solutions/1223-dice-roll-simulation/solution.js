/**
 * @param {number} n
 * @param {number[]} rollMax
 * @return {number}
 */
// DP dp[face][run] = sequences ending with `run` copies of `face`
var dieSimulator = function(n, rollMax) {
    const MOD = 1000000007;
    // dp[f][k] = count of sequences ending in exactly k+1 consecutive f's
    let dp = rollMax.map(m => new Array(m).fill(0));
    for (let f = 0; f < 6; f++) dp[f][0] = 1;

    for (let len = 2; len <= n; len++) {
        const faceTotals = dp.map(runs => runs.reduce((a, b) => (a + b) % MOD, 0));
        const total = faceTotals.reduce((a, b) => (a + b) % MOD, 0);

        const next = rollMax.map(m => new Array(m).fill(0));
        for (let f = 0; f < 6; f++) {
            // start a fresh run of f after any sequence not ending in f
            next[f][0] = (total - faceTotals[f] + MOD) % MOD;
            // extend existing runs of f
            for (let k = 1; k < rollMax[f]; k++) {
                next[f][k] = dp[f][k - 1];
            }
        }
        dp = next;
    }

    let answer = 0;
    for (const runs of dp) {
        for (const v of runs) answer = (answer + v) % MOD;
    }
    return answer;
};
