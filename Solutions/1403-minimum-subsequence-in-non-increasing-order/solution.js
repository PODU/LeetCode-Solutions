/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minSubsequence = function(nums) {
    nums.sort((a, b) => b - a);
    const total = nums.reduce((a, b) => a + b, 0);
    const out = [];
    let taken = 0;
    for (const v of nums) {
        taken += v;
        out.push(v);
        if (taken > total - taken) break;
    }
    return out;
};
