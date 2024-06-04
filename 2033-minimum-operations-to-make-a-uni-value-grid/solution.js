/**
 * @param {number[][]} grid
 * @param {number} x
 * @return {number}
 */
var minOperations = function(grid, x) {
    const vals = [];
    for (const row of grid) for (const v of row) vals.push(v);
    const r = vals[0] % x;
    for (const v of vals) if (v % x !== r) return -1;
    vals.sort((a, b) => a - b);
    const med = vals[vals.length >> 1];
    let ops = 0;
    for (const v of vals) ops += Math.abs(v - med) / x;
    return ops;
};
