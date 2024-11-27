/**
 * @param {number[]} nums
 * @return {number}
 */
var unequalTriplets = function(nums) {
    const freq = new Map();
    for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
    const counts = [...freq.values()];
    const n = nums.length;
    let left = 0, ans = 0;
    for (const c of counts) {
        const right = n - left - c;
        ans += left * c * right;
        left += c;
    }
    return ans;
};
