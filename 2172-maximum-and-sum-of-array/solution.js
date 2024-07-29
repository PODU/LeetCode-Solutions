/**
 * @param {number[]} nums
 * @param {number} numSlots
 * @return {number}
 */
// each of the numSlots slots holds up to two numbers, so encode the state as
var maximumANDSum = function(nums, numSlots) {
    const n = nums.length;
    const pow3 = [1];
    for (let i = 0; i < numSlots; i++) pow3.push(pow3[i] * 3);
    const FULL = pow3[numSlots];
    const dp = new Int32Array(FULL).fill(-1);
    dp[0] = 0;
    let ans = 0;
    for (let mask = 0; mask < FULL; mask++) {
        if (dp[mask] < 0) continue;
        if (dp[mask] > ans) ans = dp[mask];
        let placed = 0, t = mask;
        for (let s = 0; s < numSlots; s++) { placed += t % 3; t = (t / 3) | 0; }
        if (placed >= n) continue;
        const num = nums[placed];
        for (let s = 0; s < numSlots; s++) {
            if (Math.floor(mask / pow3[s]) % 3 < 2) {
                const nmask = mask + pow3[s];
                const val = dp[mask] + (num & (s + 1));
                if (val > dp[nmask]) dp[nmask] = val;
            }
        }
    }
    return ans;
};
