// weight (dist(s1,dest) + dist(s2,dest) + dist(s1,s2)) / 2, because the three pairwise paths overlap on
// the shared portion, so summing them double-counts every used edge exactly once. Weighted distances
/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minimumWeight = function (edges, queries) {
  const n = edges.length + 1;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * edges.length);
  const to = new Int32Array(2 * edges.length);
  const wt = new Float64Array(2 * edges.length);
  let ec = 0;
  const add = (u, v, w) => { to[ec] = v; wt[ec] = w; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [u, v, w] of edges) { add(u, v, w); add(v, u, w); }

  let LOG = 1;
  while ((1 << LOG) < n) LOG++;
  LOG++;
  const up = Array.from({ length: LOG }, () => new Int32Array(n));
  const depth = new Int32Array(n); // unweighted depth (for LCA)
  const dw = new Float64Array(n); // weighted distance from root 0
  const q = new Int32Array(n); let qh = 0, qt = 0;
  const seen = new Uint8Array(n);
  q[qt++] = 0; seen[0] = 1; up[0][0] = 0;
  while (qh < qt) {
    const u = q[qh++];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) { seen[v] = 1; up[0][v] = u; depth[v] = depth[u] + 1; dw[v] = dw[u] + wt[e]; q[qt++] = v; }
    }
  }
  for (let k = 1; k < LOG; k++) {
    const prev = up[k - 1], cur = up[k];
    for (let v = 0; v < n; v++) cur[v] = prev[prev[v]];
  }
  const lca = (a, b) => {
    if (depth[a] < depth[b]) { const t = a; a = b; b = t; }
    let diff = depth[a] - depth[b];
    for (let k = 0; diff > 0; k++, diff >>= 1) if (diff & 1) a = up[k][a];
    if (a === b) return a;
    for (let k = LOG - 1; k >= 0; k--) if (up[k][a] !== up[k][b]) { a = up[k][a]; b = up[k][b]; }
    return up[0][a];
  };
  const dist = (a, b) => dw[a] + dw[b] - 2 * dw[lca(a, b)];

  return queries.map(([s1, s2, dest]) => {
    const d1 = dist(s1, dest), d2 = dist(s2, dest), d12 = dist(s1, s2);
    return (d1 + d2 + d12) / 2;
  });
};
