/**
 * @param {number[]} nums
 * @return {number}
 */
// summing the effective values ((nums[i]|nums[j]) & nums[k]) over all ordered triplets
var xorBeauty = function(nums) {
    let x = 0;
    for (const v of nums) x ^= v;
    return x;
};
