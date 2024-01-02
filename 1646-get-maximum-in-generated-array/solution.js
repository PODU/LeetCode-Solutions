/**
 * @param {number} n
 * @return {number}
 */
// build nums by the recurrence (even -> copy, odd -> sum of the two
var getMaximumGenerated = function(n) {
    if (n === 0) return 0;
    const nums = new Int32Array(n + 1);
    nums[1] = 1;
    let max = 1;
    for (let i = 2; i <= n; i++) {
        nums[i] = i % 2 === 0 ? nums[i / 2] : nums[(i - 1) / 2] + nums[(i + 1) / 2];
        if (nums[i] > max) max = nums[i];
    }
    return max;
};
