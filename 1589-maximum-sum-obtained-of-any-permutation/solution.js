/**
 * @param {number[]} nums
 * @param {number[][]} requests
 * @return {number}
 */
var maxSumRangeQuery = function(nums, requests) {
    const MOD = 1000000007n;
    const n = nums.length;
    const diff = new Int32Array(n + 1);
    for (const [s, e] of requests) { diff[s]++; diff[e + 1]--; }
    const freq = new Array(n);
    let run = 0;
    for (let i = 0; i < n; i++) { run += diff[i]; freq[i] = run; }
    freq.sort((a, b) => a - b);
    const sorted = [...nums].sort((a, b) => a - b);
    let total = 0n;
    for (let i = 0; i < n; i++) total = (total + BigInt(freq[i]) * BigInt(sorted[i])) % MOD;
    return Number(total);
};
