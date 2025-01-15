/**
 * @param {number[]} nums
 * @return {number}
 */
var beautifulSubarrays = function(nums) {
    const freq = new Map();
    freq.set(0, 1);
    let prefix = 0, ans = 0;
    for (const x of nums) {
        prefix ^= x;
        const c = freq.get(prefix) || 0;
        ans += c;
        freq.set(prefix, c + 1);
    }
    return ans;
};
