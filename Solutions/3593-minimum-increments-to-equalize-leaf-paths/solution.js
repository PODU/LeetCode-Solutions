// process bottom-up. For a node u let f(u) be the common root-to-leaf... rather down-path score of its
// equalize u's children we raise each child whose f is below the maximum -- increasing that single child
// node lifts every path through it uniformly, so each such child costs exactly one increment. Summing
// (children that don't already equal the max) over all nodes gives the answer. Iterative post-order to
// handle n up to 1e5 (path sums fit in a double). O(n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} cost
 * @return {number}
 */
var minIncrease = function (n, edges, cost) {
  const cstart = new Int32Array(n + 1);
  for (const [u, v] of edges) { cstart[u + 1]++; cstart[v + 1]++; }
  for (let i = 0; i < n; i++) cstart[i + 1] += cstart[i];
  const adj = new Int32Array(2 * (n - 1));
  const tmp = cstart.slice(0, n);
  for (const [u, v] of edges) { adj[tmp[u]++] = v; adj[tmp[v]++] = u; }

  const f = new Float64Array(n);
  const par = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  // BFS to get parent + order (root 0)
  let qh = 0, qt = 0;
  const vis = new Uint8Array(n);
  order[qt++] = 0; vis[0] = 1;
  while (qh < qt) {
    const u = order[qh++];
    for (let e = cstart[u]; e < cstart[u + 1]; e++) {
      const v = adj[e];
      if (!vis[v]) { vis[v] = 1; par[v] = u; order[qt++] = v; }
    }
  }
  let ans = 0;
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    let mx = 0, childCount = 0, maxCount = 0;
    for (let e = cstart[u]; e < cstart[u + 1]; e++) {
      const v = adj[e];
      if (v === par[u]) continue;
      childCount++;
      if (f[v] > mx) mx = f[v];
    }
    if (childCount === 0) { f[u] = cost[u]; continue; }
    for (let e = cstart[u]; e < cstart[u + 1]; e++) {
      const v = adj[e];
      if (v === par[u]) continue;
      if (f[v] === mx) maxCount++;
    }
    ans += childCount - maxCount;
    f[u] = cost[u] + mx;
  }
  return ans;
};
