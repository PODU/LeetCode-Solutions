/**
 * @param {number[]} nums
 * @param {number} value
 * @return {number}
 */
// adding/subtracting `value` preserves each element's residue modulo value, so the set of
var findSmallestInteger = function(nums, value) {
    const cnt = new Array(value).fill(0);
    for (const x of nums) {
        const r = ((x % value) + value) % value;
        cnt[r]++;
    }
    let mex = Infinity;
    for (let r = 0; r < value; r++) {
        mex = Math.min(mex, r + cnt[r] * value);
    }
    return mex;
};
