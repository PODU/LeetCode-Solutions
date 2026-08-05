/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// since subsequences ignore order, sort the values. Greedily open a new group
var partitionArray = function(nums, k) {
    nums.sort((a, b) => a - b);
    let groups = 0, anchor = -Infinity;
    for (const x of nums) {
        if (x - anchor > k) { groups++; anchor = x; }
    }
    return groups;
};
