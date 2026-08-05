// rerooting: w[i] = good ? 1 : -1; down[i] = w[i] + sum max(0, down[child])
// A[p] = w[p] + max(0, up[p]) + sum max(0, down[c]) = down[p] + max(0, up[p]);
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} good
 * @return {number[]}
 */
var maxSubgraphScore = function (n, edges, good) {
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * n);
  const to = new Int32Array(2 * n);
  let ec = 0;
  for (const [a, b] of edges) {
    to[ec] = b; nxt[ec] = head[a]; head[a] = ec++;
    to[ec] = a; nxt[ec] = head[b]; head[b] = ec++;
  }
  const parent = new Int32Array(n).fill(-1);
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
      if (!seen[v]) { seen[v] = 1; parent[v] = u; stack.push(v); }
    }
  }
  const down = new Float64Array(n);
  for (let i = 0; i < n; i++) down[i] = good[i] === 1 ? 1 : -1;
  for (let i = n - 1; i >= 1; i--) {
    const u = order[i];
    if (down[u] > 0) down[parent[u]] += down[u];
  }
  const up = new Float64Array(n);
  const A = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const u = order[i];
    const upv = i === 0 ? 0 : up[u];
    A[u] = down[u] + (upv > 0 ? upv : 0);
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      if (parent[v] === u && seen[v]) up[v] = A[u] - (down[v] > 0 ? down[v] : 0);
    }
  }
  return Array.from(A);
};
