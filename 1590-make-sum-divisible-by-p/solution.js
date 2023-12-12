/**
 * @param {number[]} nums
 * @param {number} p
 * @return {number}
 */
// let target = total % p
var minSubarray = function(nums, p) {
    const n = nums.length;
    let target = 0;
    for (const x of nums) target = (target + x) % p;
    if (target === 0) return 0;
    const last = new Map();
    last.set(0, -1);
    let prefix = 0, ans = n;
    for (let j = 0; j < n; j++) {
        prefix = (prefix + nums[j]) % p;
        const need = (prefix - target + p) % p;
        if (last.has(need)) ans = Math.min(ans, j - last.get(need));
        last.set(prefix, j);
    }
    return ans === n ? -1 : ans;
};
