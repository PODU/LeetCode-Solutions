// connecting node i (tree1) to node v (tree2) makes a tree2 node reachable from i within k iff it is
// within k-1 of v. So answer[i] = (tree1 nodes within k of i) + max over v of (tree2 nodes within
// k-1 of v). Both trees are small (<= 1000), so BFS from every node. O(n^2 + m^2)
/**
 * @param {number[][]} edges1
 * @param {number[][]} edges2
 * @param {number} k
 * @return {number[]}
 */
var maxTargetNodes = function (edges1, edges2, k) {
  const n = edges1.length + 1, m = edges2.length + 1;
  const build = (edges, sz) => { const g = Array.from({ length: sz }, () => []); for (const [a, b] of edges) { g[a].push(b); g[b].push(a); } return g; };
  const g1 = build(edges1, n), g2 = build(edges2, m);
  const bfsCount = (g, src, limit) => {
    if (limit < 0) return 0;
    const dist = new Int32Array(g.length).fill(-1);
    dist[src] = 0; const q = [src]; let cnt = 1, h = 0;
    while (h < q.length) {
      const u = q[h++];
      if (dist[u] === limit) continue;
      for (const w of g[u]) if (dist[w] === -1) { dist[w] = dist[u] + 1; cnt++; q.push(w); }
    }
    return cnt;
  };
  let best2 = 0;
  for (let v = 0; v < m; v++) { const c = bfsCount(g2, v, k - 1); if (c > best2) best2 = c; }
  const ans = new Array(n);
  for (let i = 0; i < n; i++) ans[i] = bfsCount(g1, i, k) + best2;
  return ans;
};
