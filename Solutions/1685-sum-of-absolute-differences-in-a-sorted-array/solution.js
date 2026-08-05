/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getSumAbsoluteDifferences = function(nums) {
    const n = nums.length;
    let total = 0;
    for (const v of nums) total += v;
    const res = new Array(n);
    let prefix = 0;
    for (let i = 0; i < n; i++) {
        const left = i * nums[i] - prefix;
        const right = (total - prefix - nums[i]) - (n - 1 - i) * nums[i];
        res[i] = left + right;
        prefix += nums[i];
    }
    return res;
};
