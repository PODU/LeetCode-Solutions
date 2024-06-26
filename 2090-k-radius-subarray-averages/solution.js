/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
// A centered window of radius k spans 2k+1 elements; indices without k
var getAverages = function(nums, k) {
    const n = nums.length;
    const avg = new Array(n).fill(-1);
    const win = 2 * k + 1;
    if (win > n) return avg;
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    for (let i = k; i < n - k; i++) {
        const sum = pre[i + k + 1] - pre[i - k];
        avg[i] = Math.floor(sum / win);
    }
    return avg;
};
