// minus its four exact-corner cells (middle columns + two side strips)
/**
 * @param {number[][]} matrix
 * @return {number}
 */
var countLocalMaximums = function (matrix) {
  const n = matrix.length, m = matrix[0].length;
  const LOGN = 32 - Math.clz32(n), LOGM = 32 - Math.clz32(m);
  const sp = [];
  for (let a = 0; a < LOGN; a++) {
    sp.push([]);
    for (let b = 0; b < LOGM; b++) {
      const cur = new Int16Array(n * m);
      if (a === 0 && b === 0) {
        for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) cur[i * m + j] = matrix[i][j];
      } else if (a === 0) {
        const pr = sp[0][b - 1];
        const half = 1 << (b - 1);
        for (let i = 0; i < n; i++) for (let j = 0; j + (1 << b) <= m; j++) {
          cur[i * m + j] = Math.max(pr[i * m + j], pr[i * m + j + half]);
        }
      } else {
        const pr = sp[a - 1][b];
        const half = 1 << (a - 1);
        for (let i = 0; i + (1 << a) <= n; i++) for (let j = 0; j < m; j++) {
          cur[i * m + j] = Math.max(pr[i * m + j], pr[(i + half) * m + j]);
        }
      }
      sp[a].push(cur);
    }
  }
  const qmax = (r1, r2, c1, c2) => { // inclusive, assumes valid non-empty
    if (r1 > r2 || c1 > c2) return -1;
    const a = 31 - Math.clz32(r2 - r1 + 1);
    const b = 31 - Math.clz32(c2 - c1 + 1);
    const t = sp[a][b];
    const r2s = r2 - (1 << a) + 1, c2s = c2 - (1 << b) + 1;
    return Math.max(
      t[r1 * m + c1], t[r1 * m + c2s],
      t[r2s * m + c1], t[r2s * m + c2s]
    );
  };
  let ans = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      const x = matrix[r][c];
      if (x === 0) continue;
      const r1 = Math.max(0, r - x), r2 = Math.min(n - 1, r + x);
      const c1 = Math.max(0, c - x), c2 = Math.min(m - 1, c + x);
      let mx = qmax(r1, r2, Math.max(c1, c - x + 1), Math.min(c2, c + x - 1));
      // side columns without the exact corners
      const rr1 = Math.max(r1, r - x + 1), rr2 = Math.min(r2, r + x - 1);
      if (c - x >= 0) mx = Math.max(mx, qmax(rr1, rr2, c - x, c - x));
      if (c + x < m) mx = Math.max(mx, qmax(rr1, rr2, c + x, c + x));
      if (mx <= x) ans++;
    }
  }
  return ans;
};
