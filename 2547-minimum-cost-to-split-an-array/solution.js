/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// DP over suffixes. dp[i] = minimum cost to split nums[i..n-1]. For a fixed start i,
var minCost = function(nums, k) {
    const n = nums.length;
    const dp = new Array(n + 1).fill(Infinity);
    dp[n] = 0;
    for (let i = n - 1; i >= 0; i--) {
        const freq = new Int32Array(n);
        let trimmed = 0;
        for (let j = i; j < n; j++) {
            const c = ++freq[nums[j]];
            if (c === 2) trimmed += 2;
            else if (c > 2) trimmed += 1;
            const cost = k + trimmed + dp[j + 1];
            if (cost < dp[i]) dp[i] = cost;
        }
    }
    return dp[0];
};
