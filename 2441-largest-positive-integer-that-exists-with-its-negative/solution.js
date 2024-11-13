/**
 * @param {number[]} nums
 * @return {number}
 */
// put all values in a set. For each positive value, check whether its negation is
var findMaxK = function(nums) {
    const set = new Set(nums);
    let best = -1;
    for (const x of nums) if (x > best && set.has(-x)) best = x;
    return best;
};
