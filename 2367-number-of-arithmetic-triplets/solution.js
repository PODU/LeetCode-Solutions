/**
 * @param {number[]} nums
 * @param {number} diff
 * @return {number}
 */
// put the values in a set. For each value v that could be the middle element,
var arithmeticTriplets = function(nums, diff) {
    const set = new Set(nums);
    let cnt = 0;
    for (const v of nums) if (set.has(v - diff) && set.has(v + diff)) cnt++;
    return cnt;
};
