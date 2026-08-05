// walk the grid row by row alternating direction (row 0 left->right, row 1 right->left, ...) to get
// O(m*n)
/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var zigzagTraversal = function (grid) {
  const m = grid.length, n = grid[0].length;
  const res = [];
  let idx = 0;
  for (let i = 0; i < m; i++) {
    if (i % 2 === 0) { for (let j = 0; j < n; j++) { if (idx % 2 === 0) res.push(grid[i][j]); idx++; } }
    else { for (let j = n - 1; j >= 0; j--) { if (idx % 2 === 0) res.push(grid[i][j]); idx++; } }
  }
  return res;
};
