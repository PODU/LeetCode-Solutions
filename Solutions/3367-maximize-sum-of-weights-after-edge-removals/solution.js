// not kept); dp1[v] = best when v reserves one slot for its parent edge (keeps up to k-1 child
// edges). For each child c across edge w, not keeping it yields dp0[c]; keeping it yields
/**
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var maximizeSumOfWeights = function (edges, k) {
  const n = edges.length + 1;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * (n - 1));
  const to = new Int32Array(2 * (n - 1));
  const wt = new Float64Array(2 * (n - 1));
  let ec = 0;
  const add = (u, v, w) => { to[ec] = v; wt[ec] = w; nxt[ec] = head[u]; head[u] = ec; ec++; };
  for (const [u, v, w] of edges) { add(u, v, w); add(v, u, w); }
  // BFS to get processing order and parents from root 0
  const par = new Int32Array(n).fill(-1);
  const parW = new Float64Array(n);
  const order = new Int32Array(n);
  const vis = new Uint8Array(n);
  const q = new Int32Array(n);
  let qh = 0, qt = 0, oc = 0;
  q[qt++] = 0; vis[0] = 1;
  while (qh < qt) {
    const u = q[qh++]; order[oc++] = u;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!vis[v]) { vis[v] = 1; par[v] = u; parW[v] = wt[e]; q[qt++] = v; }
    }
  }
  const dp0 = new Float64Array(n), dp1 = new Float64Array(n);
  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    let base = 0;
    const gains = [];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v === par[u]) continue;
      base += dp0[v];
      const g = wt[e] + dp1[v] - dp0[v];
      if (g > 0) gains.push(g);
    }
    gains.sort((a, b) => b - a);
    let s0 = 0; for (let i = 0; i < gains.length && i < k; i++) s0 += gains[i];
    let s1 = 0; for (let i = 0; i < gains.length && i < k - 1; i++) s1 += gains[i];
    dp0[u] = base + s0;
    dp1[u] = base + s1;
  }
  return dp0[order[0]];
};
