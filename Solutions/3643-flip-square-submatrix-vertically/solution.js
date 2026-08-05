// reverse the row order within the k x k block anchored at (x, y): swap the top and bottom rows of the
// block, restricted to columns [y, y+k). O(k^2)
/**
 * @param {number[][]} grid
 * @param {number} x
 * @param {number} y
 * @param {number} k
 * @return {number[][]}
 */
var reverseSubmatrix = function (grid, x, y, k) {
  for (let i = 0; i < (k >> 1); i++) {
    const top = x + i, bot = x + k - 1 - i;
    for (let c = y; c < y + k; c++) {
      const t = grid[top][c]; grid[top][c] = grid[bot][c]; grid[bot][c] = t;
    }
  }
  return grid;
};
