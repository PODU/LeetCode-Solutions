/**
 * @param {number[]} values
 * @param {number[][]} edges
 * @param {number} maxTime
 * @return {number}
 */
var maximalPathQuality = function(values, edges, maxTime) {
    const n = values.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, t] of edges) { adj[u].push([v, t]); adj[v].push([u, t]); }
    const visited = new Array(n).fill(0);
    let ans = 0;
    const dfs = (node, time, quality) => {
        if (node === 0 && quality > ans) ans = quality;
        for (const [nx, t] of adj[node]) {
            if (time + t <= maxTime) {
                const add = visited[nx] === 0 ? values[nx] : 0;
                visited[nx]++;
                dfs(nx, time + t, quality + add);
                visited[nx]--;
            }
        }
    };
    visited[0] = 1;
    dfs(0, 0, values[0]);
    return ans;
};
