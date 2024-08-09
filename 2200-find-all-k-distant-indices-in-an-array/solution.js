/**
 * @param {number[]} nums
 * @param {number} key
 * @param {number} k
 * @return {number[]}
 */
var findKDistantIndices = function(nums, key, k) {
    const n = nums.length;
    const res = [];
    let start = 0; // next index not yet emitted
    for (let j = 0; j < n; j++) {
        if (nums[j] === key) {
            const lo = Math.max(start, j - k);
            const hi = Math.min(n - 1, j + k);
            for (let i = lo; i <= hi; i++) res.push(i);
            start = hi + 1;
        }
    }
    return res;
};
