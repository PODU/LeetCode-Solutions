// connecting the two trees at their centers minimizes the merged diameter, which
// is max(d1, d2, ceil(d1/2) + ceil(d2/2) + 1) where d1,d2 are the individual
// diameters (found via two BFS passes each). O(n1 + n2)
/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @return {number}
 */
var minimumDiameterAfterMerge = function (edges1, edges2) {
  const diam = (edges) => {
    const n = edges.length + 1;
    if (n === 1) return 0;
    const g = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { g[u].push(v); g[v].push(u); }
    const bfs = (s) => {
      const dist = new Array(n).fill(-1); dist[s] = 0; const q = [s]; let far = s;
      for (let i = 0; i < q.length; i++) {
        const u = q[i];
        for (const v of g[u]) if (dist[v] < 0) { dist[v] = dist[u] + 1; q.push(v); if (dist[v] > dist[far]) far = v; }
      }
      return [far, dist[far]];
    };
    const [a] = bfs(0);
    const [, d] = bfs(a);
    return d;
  };
  const d1 = diam(edges1), d2 = diam(edges2);
  return Math.max(d1, d2, Math.ceil(d1 / 2) + Math.ceil(d2 / 2) + 1);
};
