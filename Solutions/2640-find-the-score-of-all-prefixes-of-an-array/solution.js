/**
 * @param {number[]} nums
 * @return {number[]}
 */
// the score of a prefix is a running total: for each index add conver[i] = nums[i] + running
var findPrefixScore = function(nums) {
    const ans = new Array(nums.length);
    let max = 0, score = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > max) max = nums[i];
        score += nums[i] + max;
        ans[i] = score;
    }
    return ans;
};
