// prefixes checking for a boundary hitting half the total
/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var canPartitionGrid = function (grid) {
  const m = grid.length, n = grid[0].length;
  let total = 0;
  const rowSum = new Array(m).fill(0), colSum = new Array(n).fill(0);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = grid[i][j];
      total += v; rowSum[i] += v; colSum[j] += v;
    }
  }
  if (total % 2 !== 0) return false;
  const half = total / 2;
  let acc = 0;
  for (let i = 0; i < m - 1; i++) { acc += rowSum[i]; if (acc === half) return true; }
  acc = 0;
  for (let j = 0; j < n - 1; j++) { acc += colSum[j]; if (acc === half) return true; }
  return false;
};
