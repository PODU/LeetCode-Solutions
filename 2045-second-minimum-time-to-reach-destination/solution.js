/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} time
 * @param {number} change
 * @return {number}
 */
var secondMinimum = function(n, edges, time, change) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
    const d1 = new Array(n + 1).fill(Infinity);
    const d2 = new Array(n + 1).fill(Infinity);
    d1[1] = 0;
    const q = [[1, 0]];
    for (let h = 0; h < q.length; h++) {
        const [u, d] = q[h];
        const nd = d + 1;
        for (const v of adj[u]) {
            if (nd < d1[v]) { d2[v] = d1[v]; d1[v] = nd; q.push([v, nd]); }
            else if (nd > d1[v] && nd < d2[v]) { d2[v] = nd; q.push([v, nd]); }
        }
    }
    let t = 0;
    for (let i = 0; i < d2[n]; i++) {
        if (Math.floor(t / change) % 2 === 1) t = (Math.floor(t / change) + 1) * change; // wait for green
        t += time;
    }
    return t;
};
