/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequency = function(nums, k) {
    nums.sort((a, b) => a - b);
    let l = 0, sum = 0, best = 1;
    for (let r = 0; r < nums.length; r++) {
        sum += nums[r];
        // cost to raise window [l..r] all to nums[r]
        while (nums[r] * (r - l + 1) - sum > k) {
            sum -= nums[l];
            l++;
        }
        best = Math.max(best, r - l + 1);
    }
    return best;
};
