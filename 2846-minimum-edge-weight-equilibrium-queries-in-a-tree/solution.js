// weights are 1..26. For a path, answer = pathLen - (max count of any single weight
// lifting; combine a,b,lca per query. O((n + m) * 26 + n log n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[][]} queries
 * @return {number[]}
 */
var minOperationsQueries = function (n, edges, queries) {
  const LOG = 15;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) { adj[u].push([v, w]); adj[v].push([u, w]); }
  const up = Array.from({ length: LOG }, () => new Array(n).fill(-1));
  const depth = new Array(n).fill(0);
  const cnt = Array.from({ length: n }, () => new Int32Array(27));
  const vis = new Array(n).fill(false);
  const stack = [0];
  vis[0] = true;
  while (stack.length) {
    const u = stack.pop();
    for (const [v, w] of adj[u]) if (!vis[v]) {
      vis[v] = true;
      depth[v] = depth[u] + 1;
      cnt[v].set(cnt[u]);
      cnt[v][w]++;
      up[0][v] = u;
      stack.push(v);
    }
  }
  for (let j = 1; j < LOG; j++)
    for (let v = 0; v < n; v++) {
      const mid = up[j - 1][v];
      up[j][v] = mid === -1 ? -1 : up[j - 1][mid];
    }
  const lca = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    let diff = depth[a] - depth[b];
    for (let j = 0; j < LOG; j++) if ((diff >> j) & 1) a = up[j][a];
    if (a === b) return a;
    for (let j = LOG - 1; j >= 0; j--) if (up[j][a] !== up[j][b]) { a = up[j][a]; b = up[j][b]; }
    return up[0][a];
  };
  const res = [];
  for (const [a, b] of queries) {
    const l = lca(a, b);
    const pathLen = depth[a] + depth[b] - 2 * depth[l];
    let maxW = 0;
    for (let w = 1; w <= 26; w++) {
      const c = cnt[a][w] + cnt[b][w] - 2 * cnt[l][w];
      if (c > maxW) maxW = c;
    }
    res.push(pathLen - maxW);
  }
  return res;
};
