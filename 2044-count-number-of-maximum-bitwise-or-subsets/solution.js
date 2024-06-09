/**
 * @param {number[]} nums
 * @return {number}
 */
var countMaxOrSubsets = function(nums) {
    const n = nums.length;
    let target = 0;
    for (const x of nums) target |= x;
    let cnt = 0;
    for (let mask = 1; mask < (1 << n); mask++) {
        let o = 0;
        for (let i = 0; i < n; i++) if (mask & (1 << i)) o |= nums[i];
        if (o === target) cnt++;
    }
    return cnt;
};
