/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// k sits at a fixed index p. Map each value to +1 (>k) or -1 (<k), k itself contributes
var countSubarrays = function(nums, k) {
    const n = nums.length;
    let p = 0;
    while (nums[p] !== k) p++;

    const freq = new Map(); // left balances for i in [0..p], empty (i=p) -> 0
    let bal = 0;
    freq.set(0, 1);
    for (let i = p - 1; i >= 0; i--) {
        bal += nums[i] > k ? 1 : -1;
        freq.set(bal, (freq.get(bal) || 0) + 1);
    }

    let ans = 0, r = 0;
    ans += (freq.get(0) || 0) + (freq.get(1) || 0);
    for (let j = p + 1; j < n; j++) {
        r += nums[j] > k ? 1 : -1;
        ans += (freq.get(-r) || 0) + (freq.get(1 - r) || 0);
    }
    return ans;
};
