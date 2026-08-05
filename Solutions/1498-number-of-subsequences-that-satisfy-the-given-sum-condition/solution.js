/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var numSubseq = function(nums, target) {
    const MOD = 1000000007n;
    const a = [...nums].sort((x, y) => x - y);
    const n = a.length;
    const pow2 = new Array(n);
    pow2[0] = 1n;
    for (let i = 1; i < n; i++) pow2[i] = (pow2[i - 1] * 2n) % MOD;
    let l = 0, r = n - 1, ans = 0n;
    while (l <= r) {
        if (a[l] + a[r] <= target) {
            ans = (ans + pow2[r - l]) % MOD;
            l++;
        } else {
            r--;
        }
    }
    return Number(ans);
};
