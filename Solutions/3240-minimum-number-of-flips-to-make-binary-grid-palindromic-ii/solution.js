// axes) that must be equal: each costs min(ones, 4-ones) and contributes a multiple
// of 4 to the total ones. Middle row/column cells pair up (2 cells, contributing 0
// unequal pairs each cost 1 and can freely contribute 0 or 2, so if any exist the
// pairs are "both 1" (total pairs-ones == 2 mod 4), add 2 flips to fix parity, and
// still force the center to 0. O(m*n)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minFlips = function (grid) {
  const m = grid.length, n = grid[0].length;
  let cost = 0;
  for (let i = 0; i < (m >> 1); i++) for (let j = 0; j < (n >> 1); j++) {
    const ones = grid[i][j] + grid[i][n - 1 - j] + grid[m - 1 - i][j] + grid[m - 1 - i][n - 1 - j];
    cost += Math.min(ones, 4 - ones);
  }
  let diff = 0, both1 = 0; // over middle row/col pairs
  if (m & 1) {
    const mid = m >> 1;
    for (let j = 0; j < (n >> 1); j++) {
      const a = grid[mid][j], b = grid[mid][n - 1 - j];
      if (a !== b) diff++; else if (a === 1) both1++;
    }
  }
  if (n & 1) {
    const mid = n >> 1;
    for (let i = 0; i < (m >> 1); i++) {
      const a = grid[i][mid], b = grid[m - 1 - i][mid];
      if (a !== b) diff++; else if (a === 1) both1++;
    }
  }
  cost += diff;
  const hasCenter = (m & 1) && (n & 1);
  if (hasCenter && grid[m >> 1][n >> 1] === 1) cost += 1; // center must be 0
  if (diff === 0 && (both1 % 2 === 1)) cost += 2; // fix the 2-mod-4 imbalance
  return cost;
};
