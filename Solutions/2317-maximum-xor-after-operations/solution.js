/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumXOR = function(nums) {
    let or = 0;
    for (const x of nums) or |= x;
    return or;
};
