/**
 * @param {number[]} nums
 * @return {number[]}
 */
// count occurrences. A value is lonely iff it appears exactly once and
var findLonely = function(nums) {
    const cnt = new Map();
    for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);
    const res = [];
    for (const x of nums) if (cnt.get(x) === 1 && !cnt.has(x - 1) && !cnt.has(x + 1)) res.push(x);
    return res;
};
