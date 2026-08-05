// multi-source BFS; ties at the same distance keep the max color (FIFO
// guarantees all distance-d cells finish before d+1 spreads). O(n*m)
/**
 * @param {number} n
 * @param {number} m
 * @param {number[][]} sources
 * @return {number[][]}
 */
var colorGrid = function (n, m, sources) {
  const size = n * m;
  const color = new Int32Array(size);
  const dist = new Int32Array(size).fill(-1);
  const q = new Int32Array(size);
  let t = 0;
  for (const [r, c, col] of sources) {
    const id = r * m + c;
    dist[id] = 0;
    color[id] = Math.max(color[id], col);
    if (color[id] === col) { /* keep */ }
  }
  const seen = new Uint8Array(size);
  for (const [r, c] of sources) {
    const id = r * m + c;
    if (!seen[id]) { seen[id] = 1; q[t++] = id; }
  }
  let h = 0;
  while (h < t) {
    const cur = q[h++];
    const r = (cur / m) | 0, c = cur % m;
    const d = dist[cur], col = color[cur];
    const tryCell = id => {
      if (dist[id] === -1) {
        dist[id] = d + 1;
        color[id] = col;
        q[t++] = id;
      } else if (dist[id] === d + 1 && col > color[id]) {
        color[id] = col;
      }
    };
    if (r > 0) tryCell(cur - m);
    if (r + 1 < n) tryCell(cur + m);
    if (c > 0) tryCell(cur - 1);
    if (c + 1 < m) tryCell(cur + 1);
  }
  const out = [];
  for (let r = 0; r < n; r++) {
    const row = new Array(m);
    for (let c = 0; c < m; c++) row[c] = color[r * m + c];
    out.push(row);
  }
  return out;
};
