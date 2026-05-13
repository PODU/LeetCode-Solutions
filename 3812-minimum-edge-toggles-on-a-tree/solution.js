// target[i]}; in a tree the edge subset with a given boundary is unique
// (empty cycle space), so include the edge above v iff v's subtree holds an
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} start
 * @param {string} target
 * @return {number[]}
 */
var minimumFlips = function (n, edges, start, target) {
  let dCount = 0;
  const d = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    if (start[i] !== target[i]) { d[i] = 1; dCount++; }
  }
  if (dCount % 2 === 1) return [-1];
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * n);
  const to = new Int32Array(2 * n);
  const eid = new Int32Array(2 * n);
  let ec = 0;
  for (let i = 0; i < edges.length; i++) {
    const [a, b] = edges[i];
    to[ec] = b; eid[ec] = i; nxt[ec] = head[a]; head[a] = ec++;
    to[ec] = a; eid[ec] = i; nxt[ec] = head[b]; head[b] = ec++;
  }
  const parent = new Int32Array(n).fill(-1);
  const pEdge = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let oi = 0;
  const stack = [0];
  const seen = new Uint8Array(n);
  seen[0] = 1;
  while (stack.length) {
    const u = stack.pop();
    order[oi++] = u;
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (!seen[v]) { seen[v] = 1; parent[v] = u; pEdge[v] = eid[e]; stack.push(v); }
    }
  }
  const par = new Int32Array(n);
  for (let i = 0; i < n; i++) par[i] = d[i];
  const res = [];
  for (let i = n - 1; i >= 1; i--) {
    const u = order[i];
    if (par[u] & 1) res.push(pEdge[u]);
    par[parent[u]] ^= par[u] & 1;
  }
  res.sort((a, b) => a - b);
  return res;
};
