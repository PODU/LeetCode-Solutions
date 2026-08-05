/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countKDifference = function(nums, k) {
    const cnt = new Map();
    let ans = 0;
    for (const x of nums) {
        ans += (cnt.get(x - k) || 0) + (cnt.get(x + k) || 0);
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    return ans;
};
