/**
 * @param {number[]} nums
 * @param {number} n
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
// n <= 1000, so materialize all n(n+1)/2 subarray sums via running
var rangeSum = function(nums, n, left, right) {
    const MOD = 1000000007;
    const sums = new Array(n * (n + 1) / 2);
    let idx = 0;
    for (let i = 0; i < n; i++) {
        let run = 0;
        for (let j = i; j < n; j++) {
            run += nums[j];
            sums[idx++] = run;
        }
    }
    sums.sort((a, b) => a - b);
    let ans = 0;
    for (let i = left - 1; i < right; i++) ans = (ans + sums[i]) % MOD;
    return ans;
};
