// marking node i at t=0, a neighbour w becomes marked w's own delay after its cause:
// an odd node lights 1 step after an adjacent node, an even node 2 steps after. So the
// path from s to u, excluding s, where w(t) = 1 if t is odd else 2. times[s] is the
// maximum such distance over all u (the weighted eccentricity of s)
// compute it for every s with a rerooting DP:
// up[c]   = w(p) + max( up[p], best sibling branch of p )   (path leaving via parent)
// keeping the top two child branch values so a child can exclude its own branch
/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var timeTaken = function (edges) {
  const n = edges.length + 1;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * (n - 1));
  const to = new Int32Array(2 * (n - 1));
  let ec = 0;
  const addEdge = (u, v) => { to[ec] = v; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [a, b] of edges) { addEdge(a, b); addEdge(b, a); }
  const w = new Int32Array(n);
  for (let i = 0; i < n; i++) w[i] = (i & 1) ? 1 : 2;

  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let oi = 0;
  const stack = [0];
  const seen = new Uint8Array(n);
  seen[0] = 1; parent[0] = -1;
  while (stack.length) {
    const u = stack.pop();
    order[oi++] = u;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) { seen[v] = 1; parent[v] = u; stack.push(v); }
    }
  }

  const down = new Float64Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    let best = 0;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      const val = w[v] + down[v];
      if (val > best) best = val;
    }
    down[u] = best;
  }

  const up = new Float64Array(n);
  up[order[0]] = 0; // root
  for (let i = 0; i < n; i++) {
    const u = order[i];
    let b1 = -Infinity, b2 = -Infinity, b1child = -1;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      const val = w[v] + down[v];
      if (val > b1) { b2 = b1; b1 = val; b1child = v; }
      else if (val > b2) b2 = val;
    }
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v === parent[u]) continue;
      const sib = (v === b1child) ? b2 : b1; // best sibling branch (excluding v)
      const viaParent = Math.max(up[u], sib === -Infinity ? 0 : sib);
      up[v] = w[u] + viaParent;
    }
  }

  const ans = new Array(n);
  for (let u = 0; u < n; u++) ans[u] = Math.max(down[u], up[u]);
  return ans;
};
