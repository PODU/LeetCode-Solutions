/**
 * @param {number[]} nums
 * @return {number}
 */
var mostFrequentEven = function(nums) {
    const cnt = new Map();
    for (const x of nums) if (x % 2 === 0) cnt.set(x, (cnt.get(x) || 0) + 1);
    let best = -1, bestC = 0;
    for (const [v, c] of cnt) {
        if (c > bestC || (c === bestC && v < best)) { bestC = c; best = v; }
    }
    return best;
};
