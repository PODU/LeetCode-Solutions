/**
 * @param {number[]} nums
 * @param {number[]} l
 * @param {number[]} r
 * @return {boolean[]}
 */
var checkArithmeticSubarrays = function(nums, l, r) {
    const isArith = (lo, hi) => {
        const sub = nums.slice(lo, hi + 1).sort((a, b) => a - b);
        const d = sub[1] - sub[0];
        for (let i = 2; i < sub.length; i++) {
            if (sub[i] - sub[i - 1] !== d) return false;
        }
        return true;
    };
    return l.map((lo, i) => isArith(lo, r[i]));
};
