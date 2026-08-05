/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// every size-k window has XOR 0 iff the array is periodic with period k
var minChanges = function(nums, k) {
    const MAXV = 1024;
    const INF = Infinity;
    const n = nums.length;

    let dp = new Array(MAXV).fill(INF);
    dp[0] = 0;

    for (let j = 0; j < k; j++) {
        const freq = new Map();
        let cnt = 0;
        for (let i = j; i < n; i += k) { freq.set(nums[i], (freq.get(nums[i]) || 0) + 1); cnt++; }

        let globalMin = INF;
        for (let x = 0; x < MAXV; x++) if (dp[x] < globalMin) globalMin = dp[x];

        const ndp = new Array(MAXV).fill(globalMin + cnt); // replace whole column baseline
        for (let x = 0; x < MAXV; x++) {
            if (dp[x] === INF) continue;
            for (const [v, f] of freq) {
                const nx = x ^ v;
                const cost = dp[x] + (cnt - f);
                if (cost < ndp[nx]) ndp[nx] = cost;
            }
        }
        dp = ndp;
    }
    return dp[0];
};
