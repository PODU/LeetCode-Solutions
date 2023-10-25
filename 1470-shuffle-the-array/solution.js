/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
var shuffle = function(nums, n) {
    const res = new Array(2 * n);
    for (let i = 0; i < n; i++) {
        res[2 * i] = nums[i];
        res[2 * i + 1] = nums[n + i];
    }
    return res;
};
