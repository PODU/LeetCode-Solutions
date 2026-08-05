/**
 * @param {number[]} nums
 * @return {number}
 */
// keep a running prefix sum; the suffix sum is total - prefix. Count indices
var waysToSplitArray = function(nums) {
    const n = nums.length;
    let total = 0;
    for (const x of nums) total += x;
    let prefix = 0, ways = 0;
    for (let i = 0; i < n - 1; i++) {
        prefix += nums[i];
        if (prefix >= total - prefix) ways++;
    }
    return ways;
};
