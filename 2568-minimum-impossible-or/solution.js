/**
 * @param {number[]} nums
 * @return {number}
 */
// any integer that is not a power of two can be assembled by OR-ing the powers of two
var minImpossibleOR = function(nums) {
    const set = new Set(nums);
    let p = 1;
    while (set.has(p)) p *= 2;
    return p;
};
