// each original edge a -> b with weight w gives two usable moves: the normal a -> b at cost w, and, since
// directed graph and run Dijkstra from 0 to n-1. Every node is used at most once along a shortest path, so
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var minCost = function (n, edges) {
  // CSR adjacency with the two moves per edge
  const deg = new Int32Array(n);
  for (const [a, b] of edges) { deg[a]++; deg[b]++; }
  const start = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) start[i + 1] = start[i] + deg[i];
  const M = 2 * edges.length;
  const to = new Int32Array(M), wt = new Float64Array(M);
  const tmp = start.slice(0, n);
  for (const [a, b, w] of edges) {
    let p = tmp[a]++; to[p] = b; wt[p] = w; // normal a -> b
    p = tmp[b]++; to[p] = a; wt[p] = 2 * w; // reversed b -> a
  }

  const dist = new Float64Array(n).fill(Infinity);
  dist[0] = 0;
  const hT = [0], hN = [0];
  const push = (d, node) => {
    hT.push(d); hN.push(node);
    let i = hT.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (hT[p] <= hT[i]) break; [hT[p], hT[i]] = [hT[i], hT[p]]; [hN[p], hN[i]] = [hN[i], hN[p]]; i = p; }
  };
  const pop = () => {
    const d = hT[0], node = hN[0], last = hT.length - 1;
    hT[0] = hT[last]; hN[0] = hN[last]; hT.pop(); hN.pop();
    let i = 0; const L = hT.length;
    while (true) {
      let sm = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < L && hT[l] < hT[sm]) sm = l;
      if (r < L && hT[r] < hT[sm]) sm = r;
      if (sm === i) break;
      [hT[sm], hT[i]] = [hT[i], hT[sm]]; [hN[sm], hN[i]] = [hN[i], hN[sm]]; i = sm;
    }
    return [d, node];
  };

  while (hT.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    if (u === n - 1) return d;
    for (let p = start[u]; p < start[u + 1]; p++) {
      const v = to[p], nd = d + wt[p];
      if (nd < dist[v]) { dist[v] = nd; push(nd, v); }
    }
  }
  return dist[n - 1] === Infinity ? -1 : dist[n - 1];
};
