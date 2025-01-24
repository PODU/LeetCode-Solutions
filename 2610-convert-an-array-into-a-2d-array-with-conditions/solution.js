/**
 * @param {number[]} nums
 * @return {number[][]}
 */
// A value occurring c times must be spread across c different rows (rows can't repeat a
var findMatrix = function(nums) {
    const seen = new Map(); // value -> how many times placed so far
    const rows = [];
    for (const v of nums) {
        const r = seen.get(v) || 0;
        if (r === rows.length) rows.push([]);
        rows[r].push(v);
        seen.set(v, r + 1);
    }
    return rows;
};
