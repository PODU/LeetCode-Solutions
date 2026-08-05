// a^2 + b^2 == c^2. O(n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @return {number}
 */
var specialNodes = function (n, edges, x, y, z) {
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * n);
  const to = new Int32Array(2 * n);
  let ec = 0;
  for (const [a, b] of edges) {
    to[ec] = b; nxt[ec] = head[a]; head[a] = ec++;
    to[ec] = a; nxt[ec] = head[b]; head[b] = ec++;
  }
  const bfs = src => {
    const d = new Float64Array(n).fill(-1);
    d[src] = 0;
    const q = new Int32Array(n);
    q[0] = src;
    let h = 0, t = 1;
    while (h < t) {
      const u = q[h++];
      for (let e = head[u]; e !== -1; e = nxt[e]) {
        const v = to[e];
        if (d[v] === -1) { d[v] = d[u] + 1; q[t++] = v; }
      }
    }
    return d;
  };
  const dx = bfs(x), dy = bfs(y), dz = bfs(z);
  let ans = 0;
  for (let u = 0; u < n; u++) {
    let a = dx[u], b = dy[u], c = dz[u];
    if (a > b) { const t = a; a = b; b = t; }
    if (b > c) { const t = b; b = c; c = t; }
    if (a > b) { const t = a; a = b; b = t; }
    if (a * a + b * b === c * c) ans++;
  }
  return ans;
};
