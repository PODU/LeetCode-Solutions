/**
 * @param {number[]} nums
 * @param {number} original
 * @return {number}
 */
// put nums in a set, then repeatedly double `original` while it's present
var findFinalValue = function(nums, original) {
    const set = new Set(nums);
    while (set.has(original)) original *= 2;
    return original;
};
