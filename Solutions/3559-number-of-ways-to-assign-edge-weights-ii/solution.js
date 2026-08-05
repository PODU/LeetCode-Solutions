// the path between u and v has L = depth[u] + depth[v] - 2*depth[lca(u,v)] edges. The cost is odd iff an
// 2^(L-1) (and 0 when L == 0). Answer each query with a binary-lifting LCA. O((n + q) log n)
/**
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var assignEdgeWeights = function (edges, queries) {
  const MOD = 1000000007n;
  const n = edges.length + 1;
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(2 * edges.length);
  const to = new Int32Array(2 * edges.length);
  let ec = 0;
  const add = (u, v) => { to[ec] = v; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [u, v] of edges) { add(u, v); add(v, u); }

  let LOG = 1;
  while ((1 << LOG) < n) LOG++;
  LOG++;
  const up = Array.from({ length: LOG }, () => new Int32Array(n + 1));
  const depth = new Int32Array(n + 1);
  // BFS from 1
  const q = new Int32Array(n); let qh = 0, qt = 0;
  const seen = new Uint8Array(n + 1);
  q[qt++] = 1; seen[1] = 1; up[0][1] = 0;
  while (qh < qt) {
    const u = q[qh++];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) { seen[v] = 1; up[0][v] = u; depth[v] = depth[u] + 1; q[qt++] = v; }
    }
  }
  for (let k = 1; k < LOG; k++) {
    const prev = up[k - 1], cur = up[k];
    for (let v = 1; v <= n; v++) cur[v] = prev[prev[v]];
  }
  const lca = (a, b) => {
    if (depth[a] < depth[b]) { const t = a; a = b; b = t; }
    let diff = depth[a] - depth[b];
    for (let k = 0; diff > 0; k++, diff >>= 1) if (diff & 1) a = up[k][a];
    if (a === b) return a;
    for (let k = LOG - 1; k >= 0; k--) if (up[k][a] !== up[k][b]) { a = up[k][a]; b = up[k][b]; }
    return up[0][a];
  };
  // precompute powers of two up to max possible L (< n)
  const pow2 = new Array(n + 1);
  pow2[0] = 1n;
  for (let i = 1; i <= n; i++) pow2[i] = (pow2[i - 1] * 2n) % MOD;

  return queries.map(([u, v]) => {
    const L = depth[u] + depth[v] - 2 * depth[lca(u, v)];
    return L === 0 ? 0 : Number(pow2[L - 1]);
  });
};
