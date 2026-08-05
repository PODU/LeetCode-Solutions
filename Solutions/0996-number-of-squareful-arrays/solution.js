/**
 * @param {number[]} nums
 * @return {number}
 */
// backtracking over VALUE COUNTS (dedupes identical numbers
var numSquarefulPerms = function(nums) {
    const counts = new Map();
    for (const v of nums) counts.set(v, (counts.get(v) || 0) + 1);

    const isSquare = (x) => {
        const r = Math.round(Math.sqrt(x));
        return r * r === x;
    };

    let total = 0;
    const n = nums.length;

    const dfs = (prev, remaining) => {
        if (remaining === 0) {
            total++;
            return;
        }
        for (const [v, c] of counts) {
            if (c === 0) continue;
            if (prev !== null && !isSquare(prev + v)) continue;
            counts.set(v, c - 1);
            dfs(v, remaining - 1);
            counts.set(v, c);
        }
    };

    dfs(null, n);
    return total;
};
