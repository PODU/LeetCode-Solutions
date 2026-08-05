/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var numTriplets = function(nums1, nums2) {
    const count = (a, b) => {
        let total = 0;
        for (const x of a) {
            const sq = x * x;
            const freq = new Map();
            for (const y of b) {
                if (sq % y === 0 && freq.has(sq / y)) total += freq.get(sq / y);
                freq.set(y, (freq.get(y) || 0) + 1);
            }
        }
        return total;
    };
    return count(nums1, nums2) + count(nums2, nums1);
};
