/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestSumOfAverages = function(nums, k) {
    const n = nums.length;
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

    const avg = (i, j) => (prefix[j] - prefix[i]) / (j - i); // nums[i..j)

    // dp with 1 group: average of the whole remaining slice nums[i..]
    let dp = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) dp[i] = avg(i, n);

    for (let g = 2; g <= k; g++) {
        const next = new Array(n + 1).fill(0);
        for (let i = 0; i <= n - g; i++) {
            let best = 0;
            for (let j = i + 1; j <= n - (g - 1); j++) {
                best = Math.max(best, avg(i, j) + dp[j]);
            }
            next[i] = best;
        }
        dp = next;
    }
    return dp[0];
};
