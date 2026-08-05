/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    const n = nums.length;
    const out = new Array(n);
    let lo = 0, hi = n - 1;
    for (let k = n - 1; k >= 0; k--) {
        const a = nums[lo] * nums[lo];
        const b = nums[hi] * nums[hi];
        if (a > b) {
            out[k] = a;
            lo++;
        } else {
            out[k] = b;
            hi--;
        }
    }
    return out;
};
