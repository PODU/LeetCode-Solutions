/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findSmallestSetOfVertices = function(n, edges) {
    const indeg = new Uint8Array(n);
    for (const [, to] of edges) indeg[to] = 1;
    const res = [];
    for (let i = 0; i < n; i++) if (indeg[i] === 0) res.push(i);
    return res;
};
