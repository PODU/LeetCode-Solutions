// precompute each value's (row, col). adjacentSum sums the 4 orthogonal neighbours,
/**
 * @param {number[][]} grid
 */
var NeighborSum = function (grid) {
  this.grid = grid;
  this.n = grid.length;
  this.pos = new Map();
  for (let i = 0; i < this.n; i++) for (let j = 0; j < this.n; j++) this.pos.set(grid[i][j], [i, j]);
};

/**
 * @param {number} value
 * @return {number}
 */
NeighborSum.prototype.adjacentSum = function (value) {
  const [i, j] = this.pos.get(value);
  const n = this.n, g = this.grid;
  let s = 0;
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [di, dj] of dirs) {
    const ni = i + di, nj = j + dj;
    if (ni >= 0 && ni < n && nj >= 0 && nj < n) s += g[ni][nj];
  }
  return s;
};

/**
 * @param {number} value
 * @return {number}
 */
NeighborSum.prototype.diagonalSum = function (value) {
  const [i, j] = this.pos.get(value);
  const n = this.n, g = this.grid;
  let s = 0;
  const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  for (const [di, dj] of dirs) {
    const ni = i + di, nj = j + dj;
    if (ni >= 0 && ni < n && nj >= 0 && nj < n) s += g[ni][nj];
  }
  return s;
};
