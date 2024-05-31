/**
 * @param {number[]} original
 * @param {number} m
 * @param {number} n
 * @return {number[][]}
 */
// the reshape is possible only if the element count equals m*n; then row
var construct2DArray = function(original, m, n) {
    if (original.length !== m * n) return [];
    const res = [];
    for (let i = 0; i < m; i++) res.push(original.slice(i * n, i * n + n));
    return res;
};
