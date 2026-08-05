/**
 * @param {number[]} nums
 * @return {number}
 */
// scan left to right and return the first index i where i % 10 == nums[i];
var smallestEqual = function(nums) {
    for (let i = 0; i < nums.length; i++) if (i % 10 === nums[i]) return i;
    return -1;
};
