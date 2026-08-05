/**
 * @param {number[]} nums
 * @return {number}
 */
var subsetXORSum = function(nums) {
    let orAll = 0;
    for (const x of nums) orAll |= x;
    return orAll * (1 << (nums.length - 1));
};
