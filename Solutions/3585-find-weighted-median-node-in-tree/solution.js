// for a query (u, v) the answer is the first node x along u -> v whose cumulative weight from u is at least
// half the total path weight (compare 2*cum with total to avoid fractions). Split the path at lca: on the
// if 2*distU >= total the median lies on the u side: binary-lift up from u to the deepest ancestor still
// short of half, its parent is the answer. Otherwise it lies on the v side: binary-lift up from v to the
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var findMedian = function (n, edges, queries) {
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * (n - 1));
  const to = new Int32Array(2 * (n - 1));
  const wt = new Float64Array(2 * (n - 1));
  let ec = 0;
  const add = (u, v, w) => { to[ec] = v; wt[ec] = w; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [u, v, w] of edges) { add(u, v, w); add(v, u, w); }

  let LOG = 1;
  while ((1 << LOG) < n) LOG++;
  LOG++;
  const up = Array.from({ length: LOG }, () => new Int32Array(n));
  const depth = new Int32Array(n);
  const dw = new Float64Array(n);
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

  return queries.map(([u, v]) => {
    if (u === v) return u;
    const l = lca(u, v);
    const distU = dw[u] - dw[l];
    const total = distU + (dw[v] - dw[l]);
    if (2 * distU >= total) {
      let cur = u;
      for (let k = LOG - 1; k >= 0; k--) {
        const cand = up[k][cur];
        if (depth[cand] >= depth[l] && 2 * (dw[u] - dw[cand]) < total) cur = cand;
      }
      return up[0][cur];
    } else {
      // v side: highest ancestor of v (nearest lca) with 2*cum >= total
      let cur = v;
      for (let k = LOG - 1; k >= 0; k--) {
        const cand = up[k][cur];
        if (depth[cand] >= depth[l] && 2 * (distU + dw[cand] - dw[l]) >= total) cur = cand;
      }
      return cur;
    }
  });
};
