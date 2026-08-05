/**
 * @param {number[]} nums
 * @return {number[]}
 */
var rearrangeArray = function(nums) {
    nums.sort((a, b) => a - b);
    for (let i = 1; i < nums.length; i += 2) {
        const t = nums[i - 1]; nums[i - 1] = nums[i]; nums[i] = t;
    }
    return nums;
};
