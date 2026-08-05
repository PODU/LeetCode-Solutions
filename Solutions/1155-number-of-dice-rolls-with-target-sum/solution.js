/**
 * @param {number} n
 * @param {number} k
 * @param {number} target
 * @return {number}
 */
// DP over dice count; each die extends sums by 1..k
var numRollsToTarget = function(n, k, target) {
    const MOD = 1000000007;
    let dp = new Array(target + 1).fill(0);
    dp[0] = 1;

    for (let die = 1; die <= n; die++) {
        const next = new Array(target + 1).fill(0);
        for (let s = die - 1; s < target; s++) {
            if (dp[s] === 0) continue;
            for (let f = 1; f <= k && s + f <= target; f++) {
                next[s + f] = (next[s + f] + dp[s]) % MOD;
            }
        }
        dp = next;
    }
    return dp[target];
};
