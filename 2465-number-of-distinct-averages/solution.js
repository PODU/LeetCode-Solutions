/**
 * @param {number[]} nums
 * @return {number}
 */
var distinctAverages = function(nums) {
    nums.sort((a, b) => a - b);
    const sums = new Set();
    let i = 0, j = nums.length - 1;
    while (i < j) { sums.add(nums[i] + nums[j]); i++; j--; }
    return sums.size;
};
