/**
 * @param {number} n
 * @param {number[][]} relations
 * @param {number[]} time
 * @return {number}
 */
// longest-path DP over the prerequisite DAG via Kahn's topological order
var minimumTime = function(n, relations, time) {
    const adj = Array.from({ length: n + 1 }, () => []);
    const indeg = new Array(n + 1).fill(0);
    for (const [p, nx] of relations) { adj[p].push(nx); indeg[nx]++; }
    const finish = new Array(n + 1).fill(0);
    const q = [];
    for (let i = 1; i <= n; i++) if (indeg[i] === 0) { finish[i] = time[i - 1]; q.push(i); }
    for (let h = 0; h < q.length; h++) {
        const u = q[h];
        for (const v of adj[u]) {
            if (finish[u] + time[v - 1] > finish[v]) finish[v] = finish[u] + time[v - 1];
            if (--indeg[v] === 0) q.push(v);
        }
    }
    let ans = 0;
    for (let i = 1; i <= n; i++) if (finish[i] > ans) ans = finish[i];
    return ans;
};
