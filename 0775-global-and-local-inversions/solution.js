/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isIdealPermutation = function(nums) {
    let maxBefore = -1;
    for (let i = 2; i < nums.length; i++) {
        maxBefore = Math.max(maxBefore, nums[i - 2]);
        if (maxBefore > nums[i]) return false;
    }
    return true;
};
