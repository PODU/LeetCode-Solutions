/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @return {number[]}
 */
var twoOutOfThree = function(nums1, nums2, nums3) {
    const seen = new Map();
    const mark = (arr, bit) => {
        for (const x of new Set(arr)) seen.set(x, (seen.get(x) || 0) | bit);
    };
    mark(nums1, 1); mark(nums2, 2); mark(nums3, 4);
    const res = [];
    for (const [val, mask] of seen) if (mask !== 1 && mask !== 2 && mask !== 4) res.push(val);
    return res;
};
