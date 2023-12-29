/**
 * @param {number[]} nums
 * @return {number[]}
 */
// count frequencies, then sort by increasing frequency and, on ties,
var frequencySort = function(nums) {
    const freq = new Map();
    for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
    return [...nums].sort((a, b) => freq.get(a) - freq.get(b) || b - a);
};
