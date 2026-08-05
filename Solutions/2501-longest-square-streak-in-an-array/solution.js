/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSquareStreak = function(nums) {
    const set = new Set(nums);
    let best = -1;
    for (const x of set) {
        const root = Math.round(Math.sqrt(x));
        if (root * root === x && set.has(root)) continue; // not a chain root
        let cur = x, len = 1;
        while (cur <= 316 && set.has(cur * cur)) { cur = cur * cur; len++; }
        if (len >= 2) best = Math.max(best, len);
    }
    return best;
};
