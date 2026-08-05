/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number}
 */
// greedy
var minPatches = function(nums, n) {
    let miss = 1;
    let patches = 0;
    let i = 0;
    const m = nums.length;

    while (miss <= n) {
        if (i < m && nums[i] <= miss) {
            miss += nums[i];
            i++;
        } else {
            miss += miss;
            patches++;
        }
    }
    return patches;
};
