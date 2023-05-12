/**
 * @param {number[]} nums
 * @return {boolean[]}
 */
// running value modulo 5: v = (v * 2 + bit) % 5
var prefixesDivBy5 = function(nums) {
    const out = new Array(nums.length);
    let v = 0;
    for (let i = 0; i < nums.length; i++) {
        v = (v * 2 + nums[i]) % 5;
        out[i] = v === 0;
    }
    return out;
};
