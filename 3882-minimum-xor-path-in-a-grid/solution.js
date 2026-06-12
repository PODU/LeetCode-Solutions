// O(m * n * 1024)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minCost = function (grid) {
  const m = grid.length, n = grid[0].length;
  const W = 1024;
  let prev = null;
  for (let i = 0; i < m; i++) {
    const cur = [];
    for (let j = 0; j < n; j++) {
      const set = new Uint8Array(W);
      const v = grid[i][j];
      if (i === 0 && j === 0) set[v] = 1;
      else {
        if (i > 0) {
          const up = prev[j];
          for (let x = 0; x < W; x++) if (up[x]) set[x ^ v] = 1;
        }
        if (j > 0) {
          const lf = cur[j - 1];
          for (let x = 0; x < W; x++) if (lf[x]) set[x ^ v] = 1;
        }
      }
      cur.push(set);
    }
    prev = cur;
  }
  const end = prev[n - 1];
  for (let x = 0; x < W; x++) if (end[x]) return x;
  return 0;
};
