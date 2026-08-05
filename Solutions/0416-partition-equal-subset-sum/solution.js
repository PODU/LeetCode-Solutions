/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function(nums) {
    let sum = 0;
    for (const n of nums) sum += n;
    if (sum % 2 !== 0) return false;

    const target = sum / 2;
    const dp = new Uint8Array(target + 1);
    dp[0] = 1;
    for (const n of nums) {
        for (let s = target; s >= n; s--) {
            if (dp[s - n]) dp[s] = 1;
        }
        if (dp[target]) return true;
    }
    return dp[target] === 1;
};
