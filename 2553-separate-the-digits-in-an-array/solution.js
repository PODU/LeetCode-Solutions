/**
 * @param {number[]} nums
 * @return {number[]}
 */
var separateDigits = function(nums) {
    const res = [];
    for (const num of nums) {
        for (const ch of String(num)) res.push(ch.charCodeAt(0) - 48);
    }
    return res;
};
