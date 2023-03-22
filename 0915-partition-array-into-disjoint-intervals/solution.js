/**
 * @param {number[]} nums
 * @return {number}
 */
// one pass. Keep leftMax (max of the current left part) and overall
var partitionDisjoint = function(nums) {
    let leftMax = nums[0];
    let overallMax = nums[0];
    let cut = 0; // left part is nums[0..cut]

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] < leftMax) {
            cut = i;
            leftMax = overallMax;
        } else if (nums[i] > overallMax) {
            overallMax = nums[i];
        }
    }
    return cut + 1;
};
