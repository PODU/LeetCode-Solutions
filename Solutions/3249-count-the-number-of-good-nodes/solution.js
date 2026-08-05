// root at 0, compute subtree sizes with an iterative post-order DFS (n up to 1e5, so
/**
 * @param {number[][]} edges
 * @return {number}
 */
var countGoodNodes = function (edges) {
  const n = edges.length + 1;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * (n - 1));
  const to = new Int32Array(2 * (n - 1));
  let ec = 0;
  const addEdge = (u, v) => { to[ec] = v; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [a, b] of edges) { addEdge(a, b); addEdge(b, a); }
  const size = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  // BFS/iterative to get a parent-first ordering
  let oi = 0;
  const stack = [0];
  parent[0] = 0;
  const seen = new Uint8Array(n);
  seen[0] = 1;
  while (stack.length) {
    const u = stack.pop();
    order[oi++] = u;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) { seen[v] = 1; parent[v] = u; stack.push(v); }
    }
  }
  // accumulate sizes bottom-up (reverse of parent-first order)
  for (let i = 0; i < n; i++) size[i] = 1;
  for (let i = n - 1; i >= 1; i--) { const u = order[i]; size[parent[u]] += size[u]; }
  let good = 0;
  for (let u = 0; u < n; u++) {
    let first = -1, ok = true;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (v === parent[u]) continue; // skip parent; root's parent is itself so no real child matches
      if (first === -1) first = size[v];
      else if (size[v] !== first) { ok = false; break; }
    }
    if (ok) good++;
  }
  return good;
};
