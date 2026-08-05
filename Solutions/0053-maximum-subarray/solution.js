/**
 * @param {number[]} nums
 * @return {number}
 */
// kadane's algorithm: track the best subarray sum ending at the current index
var maxSubArray = function(nums) {
    let best = nums[0];
    let current = nums[0];
    for (let i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]);
        best = Math.max(best, current);
    }
    return best;
};
