// only increments are allowed, so process each column top to bottom: each cell must be at least one
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOperations = function (grid) {
  const m = grid.length, n = grid[0].length;
  let ops = 0;
  for (let j = 0; j < n; j++) {
    let prev = grid[0][j];
    for (let i = 1; i < m; i++) {
      const need = prev + 1;
      if (grid[i][j] < need) { ops += need - grid[i][j]; prev = need; }
      else prev = grid[i][j];
    }
  }
  return ops;
};
