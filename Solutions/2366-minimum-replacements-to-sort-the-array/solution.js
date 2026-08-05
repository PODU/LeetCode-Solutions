/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumReplacement = function(nums) {
    const n = nums.length;
    let ops = 0, prev = nums[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= prev) { prev = nums[i]; continue; }
        const p = Math.ceil(nums[i] / prev);
        ops += p - 1;
        prev = Math.floor(nums[i] / p);
    }
    return ops;
};
