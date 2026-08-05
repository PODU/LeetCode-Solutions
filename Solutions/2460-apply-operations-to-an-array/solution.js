/**
 * @param {number[]} nums
 * @return {number[]}
 */
var applyOperations = function(nums) {
    const n = nums.length;
    for (let i = 0; i < n - 1; i++) {
        if (nums[i] === nums[i + 1]) { nums[i] *= 2; nums[i + 1] = 0; }
    }
    const res = new Array(n).fill(0);
    let j = 0;
    for (const x of nums) if (x !== 0) res[j++] = x;
    return res;
};
