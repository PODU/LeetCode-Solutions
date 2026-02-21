// the score of a path is its minimum edge cost, and we maximize it. Binary search the threshold X: keeping
/**
 * @param {number[][]} edges
 * @param {boolean[]} online
 * @param {number} k
 * @return {number}
 */
var findMaxPathScore = function (edges, online, k) {
  const n = online.length;
  const outDeg = new Int32Array(n), indeg = new Int32Array(n);
  for (const [u, v] of edges) { outDeg[u]++; indeg[v]++; }
  const start = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) start[i + 1] = start[i] + outDeg[i];
  const m = edges.length;
  const to = new Int32Array(m), cost = new Float64Array(m);
  const tmp = start.slice(0, n);
  for (const [u, v, c] of edges) { const p = tmp[u]++; to[p] = v; cost[p] = c; }
  const topo = new Int32Array(n);
  const indegC = indeg.slice();
  const q = new Int32Array(n); let qh = 0, qt = 0;
  for (let i = 0; i < n; i++) if (indegC[i] === 0) q[qt++] = i;
  let ti = 0;
  while (qh < qt) {
    const u = q[qh++]; topo[ti++] = u;
    for (let p = start[u]; p < start[u + 1]; p++) { const v = to[p]; if (--indegC[v] === 0) q[qt++] = v; }
  }

  const dist = new Float64Array(n);
  const feasible = (X) => {
    dist.fill(Infinity);
    dist[0] = 0;
    for (let i = 0; i < n; i++) {
      const u = topo[i];
      const du = dist[u];
      if (du === Infinity) continue;
      if (!online[u]) continue; // cannot pass through an offline node
      for (let p = start[u]; p < start[u + 1]; p++) {
        if (cost[p] < X) continue;
        const v = to[p];
        if (!online[v]) continue;
        const nd = du + cost[p];
        if (nd < dist[v]) dist[v] = nd;
      }
    }
    return dist[n - 1] <= k;
  };

  const costs = Array.from(new Set(edges.map((e) => e[2]))).sort((a, b) => a - b);
  if (costs.length === 0) return -1;
  // largest X in costs with feasible(X) true
  let lo = 0, hi = costs.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(costs[mid])) { ans = costs[mid]; lo = mid + 1; } else hi = mid - 1;
  }
  return ans;
};
