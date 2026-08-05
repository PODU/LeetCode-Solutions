// exactly half have an odd count of 1's, giving 2^(L-1). Compute L by BFS from the root
/**
 * @param {number[][]} edges
 * @return {number}
 */
var assignEdgeWeights = function (edges) {
  const MOD = 1000000007n;
  const n = edges.length + 1;
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(2 * edges.length);
  const to = new Int32Array(2 * edges.length);
  let ec = 0;
  const add = (u, v) => { to[ec] = v; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [u, v] of edges) { add(u, v); add(v, u); }
  const depth = new Int32Array(n + 1).fill(-1);
  const q = new Int32Array(n); let qh = 0, qt = 0;
  depth[1] = 0; q[qt++] = 1;
  let maxD = 0;
  while (qh < qt) {
    const u = q[qh++];
    if (depth[u] > maxD) maxD = depth[u];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (depth[v] === -1) { depth[v] = depth[u] + 1; q[qt++] = v; }
    }
  }
  let base = 2n, e = BigInt(maxD - 1), r = 1n;
  while (e > 0n) { if (e & 1n) r = (r * base) % MOD; base = (base * base) % MOD; e >>= 1n; }
  return Number(r);
};
