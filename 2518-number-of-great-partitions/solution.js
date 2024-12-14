/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// count ordered partitions where both groups sum to >= k. There are 2^n ordered
var countPartitions = function(nums, k) {
    const MOD = 1000000007n;
    let total = 0;
    for (const x of nums) total += x;
    if (total < 2 * k) return 0;

    const n = nums.length;
    const dp = new Array(k).fill(0n); // dp[s] = number of subsets summing to exactly s (< k)
    dp[0] = 1n;
    for (const num of nums) {
        if (num >= k) continue; // can't contribute to a sub-k sum
        for (let s = k - 1; s >= num; s--) {
            dp[s] = (dp[s] + dp[s - num]) % MOD;
        }
    }
    let cntLow = 0n;
    for (const v of dp) cntLow = (cntLow + v) % MOD;

    const power = (b, e) => { let r = 1n; b %= MOD; while (e > 0n) { if (e & 1n) r = (r * b) % MOD; b = (b * b) % MOD; e >>= 1n; } return r; };
    const totalWays = power(2n, BigInt(n));
    let ans = (totalWays - 2n * cntLow) % MOD;
    ans = ((ans % MOD) + MOD) % MOD;
    return Number(ans);
};
