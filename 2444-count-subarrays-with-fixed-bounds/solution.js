/**
 * @param {number[]} nums
 * @param {number} minK
 * @param {number} maxK
 * @return {number}
 */
// A fixed-bound subarray ending at i must contain minK and maxK and no out-of-range
var countSubarrays = function(nums, minK, maxK) {
    let lastBad = -1, lastMin = -1, lastMax = -1, ans = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] < minK || nums[i] > maxK) lastBad = i;
        if (nums[i] === minK) lastMin = i;
        if (nums[i] === maxK) lastMax = i;
        const good = Math.min(lastMin, lastMax) - lastBad;
        if (good > 0) ans += good;
    }
    return ans;
};
