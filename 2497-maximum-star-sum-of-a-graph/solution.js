/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var maxStarSum = function(vals, edges, k) {
    const n = vals.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(vals[b]); adj[b].push(vals[a]); }
    let best = -Infinity;
    for (let i = 0; i < n; i++) {
        let sum = vals[i];
        adj[i].sort((x, y) => y - x);
        for (let j = 0; j < k && j < adj[i].length; j++) {
            if (adj[i][j] <= 0) break;
            sum += adj[i][j];
        }
        if (sum > best) best = sum;
    }
    return best;
};
