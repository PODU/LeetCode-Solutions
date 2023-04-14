/**
 * @param {number[]} nums
 * @return {number}
 */
var repeatedNTimes = function(nums) {
    const seen = new Set();
    for (const v of nums) {
        if (seen.has(v)) return v;
        seen.add(v);
    }
    return -1; // unreachable per constraints
};
