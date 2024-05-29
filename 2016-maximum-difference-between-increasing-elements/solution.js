/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumDifference = function(nums) {
    let mn = nums[0], ans = -1;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > mn) ans = Math.max(ans, nums[i] - mn);
        else mn = nums[i];
    }
    return ans;
};
