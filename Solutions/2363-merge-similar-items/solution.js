/**
 * @param {number[][]} items1
 * @param {number[][]} items2
 * @return {number[][]}
 */
// sum weights per value across both lists in a map, then emit [value, weight]
var mergeSimilarItems = function(items1, items2) {
    const w = new Map();
    for (const [v, wt] of items1) w.set(v, (w.get(v) || 0) + wt);
    for (const [v, wt] of items2) w.set(v, (w.get(v) || 0) + wt);
    return [...w.entries()].sort((a, b) => a[0] - b[0]);
};
