/**
 * @param {number[]} nums
 * @return {boolean}
 */
var divideArray = function(nums) {
    const cnt = new Map();
    for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);
    for (const c of cnt.values()) if (c % 2 !== 0) return false;
    return true;
};
