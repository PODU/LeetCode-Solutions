/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// sort ascending; flip the most negative values first. If flips
var largestSumAfterKNegations = function(nums, k) {
    nums.sort((a, b) => a - b);

    for (let i = 0; i < nums.length && k > 0 && nums[i] < 0; i++) {
        nums[i] = -nums[i];
        k--;
    }

    let sum = 0;
    let minAbs = Infinity;
    for (const v of nums) {
        sum += v;
        if (v < minAbs) minAbs = v;
    }
    if (k % 2 === 1) sum -= 2 * minAbs;
    return sum;
};
