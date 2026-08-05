// the Y cells are the two diagonals in the top half plus the center column in the
// the rest; try every ordered pair (a != b) of target values and take the min
// changes = (Y not a) + (nonY not b). O(n^2)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOperationsToWriteY = function (grid) {
  const n = grid.length, mid = (n - 1) / 2;
  const inY = (i, j) => i <= mid ? (i === j || i === n - 1 - j) : j === mid;
  const yc = [0, 0, 0], oc = [0, 0, 0];
  let yt = 0, ot = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (inY(i, j)) { yc[grid[i][j]]++; yt++; } else { oc[grid[i][j]]++; ot++; }
  }
  let best = Infinity;
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) {
    const cost = (yt - yc[a]) + (ot - oc[b]);
    if (cost < best) best = cost;
  }
  return best;
};
