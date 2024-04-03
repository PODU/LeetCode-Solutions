/**
 * @param {number[]} nums
 * @return {number}
 */
var minPairSum = function(nums) {
    nums.sort((a, b) => a - b);
    let best = 0;
    for (let i = 0, j = nums.length - 1; i < j; i++, j--) {
        const s = nums[i] + nums[j];
        if (s > best) best = s;
    }
    return best;
};
