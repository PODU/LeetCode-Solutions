/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAbsoluteSum = function(nums) {
    let prefix = 0, maxP = 0, minP = 0;
    for (const x of nums) {
        prefix += x;
        if (prefix > maxP) maxP = prefix;
        if (prefix < minP) minP = prefix;
    }
    return maxP - minP;
};
