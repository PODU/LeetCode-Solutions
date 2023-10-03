/**
 * @param {number[]} nums
 * @return {number}
 */
var minStartValue = function(nums) {
    let prefix = 0;
    let minPrefix = 0;
    for (const v of nums) {
        prefix += v;
        minPrefix = Math.min(minPrefix, prefix);
    }
    return 1 - minPrefix;
};
