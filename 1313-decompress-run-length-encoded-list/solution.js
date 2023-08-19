/**
 * @param {number[]} nums
 * @return {number[]}
 */
var decompressRLElist = function(nums) {
    const out = [];
    for (let i = 0; i < nums.length; i += 2) {
        for (let f = 0; f < nums[i]; f++) {
            out.push(nums[i + 1]);
        }
    }
    return out;
};
