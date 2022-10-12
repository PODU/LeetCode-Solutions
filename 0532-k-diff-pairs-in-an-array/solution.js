/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// build a frequency map
var findPairs = function(nums, k) {
    const freq = new Map();
    for (const num of nums) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }

    let count = 0;
    if (k === 0) {
        for (const c of freq.values()) {
            if (c >= 2) count++;
        }
    } else {
        for (const v of freq.keys()) {
            if (freq.has(v + k)) count++;
        }
    }

    return count;
};
