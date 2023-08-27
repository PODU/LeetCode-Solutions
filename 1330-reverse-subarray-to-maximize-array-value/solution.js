/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValueAfterReverse = function(nums) {
    const n = nums.length;
    let base = 0;
    for (let i = 0; i + 1 < n; i++) {
        base += Math.abs(nums[i] - nums[i + 1]);
    }

    let gain = 0;
    for (let i = 0; i + 1 < n; i++) {
        // reverse prefix [0..i]: pair (i, i+1) becomes (0, i+1)
        gain = Math.max(gain,
            Math.abs(nums[0] - nums[i + 1]) - Math.abs(nums[i] - nums[i + 1]));
        // reverse suffix [i+1..n-1]: pair (i, i+1) becomes (i, n-1)
        gain = Math.max(gain,
            Math.abs(nums[n - 1] - nums[i]) - Math.abs(nums[i] - nums[i + 1]));
    }

    let maxLow = -Infinity, minHigh = Infinity;
    for (let i = 0; i + 1 < n; i++) {
        maxLow = Math.max(maxLow, Math.min(nums[i], nums[i + 1]));
        minHigh = Math.min(minHigh, Math.max(nums[i], nums[i + 1]));
    }
    gain = Math.max(gain, 2 * (maxLow - minHigh));

    return base + gain;
};
