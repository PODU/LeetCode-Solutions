// flood-fill each 4-directionally connected group of positive cells (iteratively, to avoid deep
/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countIslands = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  const seen = new Uint8Array(m * n);
  const stack = new Int32Array(m * n);
  let count = 0;
  for (let si = 0; si < m; si++) {
    for (let sj = 0; sj < n; sj++) {
      if (grid[si][sj] <= 0 || seen[si * n + sj]) continue;
      let sp = 0;
      stack[sp++] = si * n + sj;
      seen[si * n + sj] = 1;
      let sum = 0;
      while (sp > 0) {
        const cell = stack[--sp];
        const i = (cell / n) | 0, j = cell % n;
        sum += grid[i][j];
        if (i > 0 && grid[i - 1][j] > 0 && !seen[(i - 1) * n + j]) { seen[(i - 1) * n + j] = 1; stack[sp++] = (i - 1) * n + j; }
        if (i < m - 1 && grid[i + 1][j] > 0 && !seen[(i + 1) * n + j]) { seen[(i + 1) * n + j] = 1; stack[sp++] = (i + 1) * n + j; }
        if (j > 0 && grid[i][j - 1] > 0 && !seen[i * n + j - 1]) { seen[i * n + j - 1] = 1; stack[sp++] = i * n + j - 1; }
        if (j < n - 1 && grid[i][j + 1] > 0 && !seen[i * n + j + 1]) { seen[i * n + j + 1] = 1; stack[sp++] = i * n + j + 1; }
      }
      if (sum % k === 0) count++;
    }
  }
  return count;
};
