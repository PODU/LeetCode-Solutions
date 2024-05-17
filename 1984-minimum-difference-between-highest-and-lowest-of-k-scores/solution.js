/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumDifference = function(nums, k) {
    nums.sort((a, b) => a - b);
    let best = Infinity;
    for (let i = 0; i + k - 1 < nums.length; i++) {
        const d = nums[i + k - 1] - nums[i];
        if (d < best) best = d;
    }
    return best;
};
