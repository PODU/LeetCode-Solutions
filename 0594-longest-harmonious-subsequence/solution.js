/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function(nums) {
    const count = new Map();
    for (const v of nums) {
        count.set(v, (count.get(v) || 0) + 1);
    }

    let max = 0;
    for (const [v, c] of count) {
        if (count.has(v + 1)) {
            max = Math.max(max, c + count.get(v + 1));
        }
    }

    return max;
};
