/**
 * @param {number[]} nums
 * @return {number}
 */
var minSwaps = function(nums) {
    const n = nums.length;
    let k = 0;
    for (const x of nums) k += x;
    if (k === 0) return 0;
    let cur = 0;
    for (let i = 0; i < k; i++) cur += nums[i];
    let best = cur;
    for (let i = 1; i < n; i++) {
        cur -= nums[i - 1];
        cur += nums[(i + k - 1) % n];
        if (cur > best) best = cur;
    }
    return k - best;
};
