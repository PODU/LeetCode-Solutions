/**
 * @param {number[]} nums
 * @return {number}
 */
// A pair is *good* iff j-i == nums[j]-nums[i], i.e. nums[j]-j == nums[i]-i. Group
var countBadPairs = function(nums) {
    const n = nums.length;
    const cnt = new Map();
    let good = 0;
    for (let i = 0; i < n; i++) {
        const key = nums[i] - i;
        const c = cnt.get(key) || 0;
        good += c; // pairs with earlier same-key elements
        cnt.set(key, c + 1);
    }
    return n * (n - 1) / 2 - good;
};
