/**
 * @param {number[]} arr
 * @param {number} difference
 * @return {number}
 */
var longestSubsequence = function(arr, difference) {
    const dp = new Map();
    let best = 1;
    for (const v of arr) {
        const len = (dp.get(v - difference) || 0) + 1;
        dp.set(v, len);
        if (len > best) best = len;
    }
    return best;
};
