/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
var longestSubarray = function(nums, limit) {
    const maxD = []; // indices, values decreasing
    const minD = []; // indices, values increasing
    let maxHead = 0, minHead = 0;
    let left = 0;
    let best = 0;

    for (let right = 0; right < nums.length; right++) {
        while (maxHead < maxD.length && nums[maxD[maxD.length - 1]] <= nums[right]) maxD.pop();
        maxD.push(right);
        while (minHead < minD.length && nums[minD[minD.length - 1]] >= nums[right]) minD.pop();
        minD.push(right);

        while (nums[maxD[maxHead]] - nums[minD[minHead]] > limit) {
            left++;
            if (maxD[maxHead] < left) maxHead++;
            if (minD[minHead] < left) minHead++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
};
