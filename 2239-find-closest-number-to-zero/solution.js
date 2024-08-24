/**
 * @param {number[]} nums
 * @return {number}
 */
var findClosestNumber = function(nums) {
    let best = nums[0];
    for (const x of nums) {
        const d = Math.abs(x), bd = Math.abs(best);
        if (d < bd || (d === bd && x > best)) best = x;
    }
    return best;
};
