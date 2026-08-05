/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// the capability (maximum robbed value) is monotone: if some capability cap allows robbing
var minCapability = function(nums, k) {
    const canRob = (cap) => {
        let count = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] <= cap) { count++; i++; } // skip adjacent
        }
        return count >= k;
    };
    let lo = Math.min(...nums), hi = Math.max(...nums);
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canRob(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
