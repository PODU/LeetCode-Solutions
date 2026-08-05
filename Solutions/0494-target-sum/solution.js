/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
// target Sum Split nums into a positive set P and negative set N
var findTargetSumWays = function(nums, target) {
    let total = 0;
    for (const x of nums) total += x;

    if (Math.abs(target) > total || (target + total) % 2 !== 0) return 0;

    const s = (target + total) / 2;
    const dp = new Array(s + 1).fill(0);
    dp[0] = 1;

    for (const x of nums) {
        for (let j = s; j >= x; j--) {
            dp[j] += dp[j - x];
        }
    }

    return dp[s];
};
