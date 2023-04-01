/**
 * @param {number} n
 * @return {number}
 */
var knightDialer = function(n) {
    const MOD = 1000000007;
    const moves = [
        [4, 6], // 0
        [6, 8], // 1
        [7, 9], // 2
        [4, 8], // 3
        [0, 3, 9], // 4
        [], // 5
        [0, 1, 7], // 6
        [2, 6], // 7
        [1, 3], // 8
        [2, 4], // 9
    ];

    let dp = new Array(10).fill(1);
    for (let step = 1; step < n; step++) {
        const ndp = new Array(10).fill(0);
        for (let d = 0; d < 10; d++) {
            for (const t of moves[d]) {
                ndp[t] = (ndp[t] + dp[d]) % MOD;
            }
        }
        dp = ndp;
    }
    return dp.reduce((s, v) => (s + v) % MOD, 0);
};
