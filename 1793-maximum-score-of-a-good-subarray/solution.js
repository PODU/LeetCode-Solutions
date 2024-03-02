/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function(nums, k) {
    const n = nums.length;
    let l = k, r = k, min = nums[k], best = nums[k];
    while (l > 0 || r < n - 1) {
        const left = l > 0 ? nums[l - 1] : -1;
        const right = r < n - 1 ? nums[r + 1] : -1;
        if (left >= right) { l--; if (nums[l] < min) min = nums[l]; }
        else { r++; if (nums[r] < min) min = nums[r]; }
        const score = min * (r - l + 1);
        if (score > best) best = score;
    }
    return best;
};
