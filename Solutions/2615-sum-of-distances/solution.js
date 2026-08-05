/**
 * @param {number[]} nums
 * @return {number[]}
 */
// group indices by value. Within each group (indices already ascending), for the t-th
var distance = function(nums) {
    const groups = new Map(); // value -> list of indices
    for (let i = 0; i < nums.length; i++) {
        if (!groups.has(nums[i])) groups.set(nums[i], []);
        groups.get(nums[i]).push(i);
    }
    const ans = new Array(nums.length).fill(0);
    for (const idxs of groups.values()) {
        const c = idxs.length;
        let total = 0;
        for (const idx of idxs) total += idx;
        let left = 0;
        for (let t = 0; t < c; t++) {
            const i = idxs[t];
            const right = total - left - i;
            ans[i] = (i * t - left) + (right - i * (c - 1 - t));
            left += i;
        }
    }
    return ans;
};
