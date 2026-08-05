/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var beautifulSubsets = function(nums, k) {
    const n = nums.length;
    const used = new Map();
    let count = 0;
    const dfs = (i, size) => {
        if (i === n) {
            if (size > 0) count++;
            return;
        }
        dfs(i + 1, size);
        const v = nums[i];
        if ((used.get(v - k) || 0) === 0 && (used.get(v + k) || 0) === 0) {
            used.set(v, (used.get(v) || 0) + 1);
            dfs(i + 1, size + 1);
            used.set(v, used.get(v) - 1);
        }
    };
    dfs(0, 0);
    return count;
};
