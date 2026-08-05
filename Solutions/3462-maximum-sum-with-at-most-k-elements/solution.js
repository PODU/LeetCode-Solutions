/**
 * @param {number[][]} grid
 * @param {number[]} limits
 * @param {number} k
 * @return {number}
 */
var maxSum = function (grid, limits, k) {
  const pool = [];
  for (let i = 0; i < grid.length; i++) {
    const row = grid[i].slice().sort((a, b) => b - a);
    const lim = limits[i];
    for (let j = 0; j < lim; j++) pool.push(row[j]);
  }
  pool.sort((a, b) => b - a);
  let sum = 0;
  for (let i = 0; i < k && i < pool.length; i++) sum += pool[i];
  return sum;
};
