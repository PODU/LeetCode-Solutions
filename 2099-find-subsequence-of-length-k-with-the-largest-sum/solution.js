/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
// the largest-sum length-k subsequence takes the k greatest values; to
var maxSubsequence = function(nums, k) {
    const idx = nums.map((_, i) => i)
        .sort((a, b) => nums[b] - nums[a] || a - b)
        .slice(0, k)
        .sort((a, b) => a - b);
    return idx.map((i) => nums[i]);
};
