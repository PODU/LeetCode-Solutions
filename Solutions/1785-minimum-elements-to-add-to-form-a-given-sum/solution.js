/**
 * @param {number[]} nums
 * @param {number} limit
 * @param {number} goal
 * @return {number}
 */
var minElements = function(nums, limit, goal) {
    let sum = 0;
    for (const x of nums) sum += x;
    const gap = Math.abs(goal - sum);
    return Math.ceil(gap / limit);
};
