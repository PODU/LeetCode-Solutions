/**
 * @param {number[]} nums
 * @return {number}
 */
var minimizeArrayValue = function(nums) {
    let sum = 0, ans = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        const avg = Math.ceil(sum / (i + 1));
        if (avg > ans) ans = avg;
    }
    return ans;
};
