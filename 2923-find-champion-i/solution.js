/**
 * @param {number[][]} grid
 * @return {number}
 */
var findChampion = function (grid) {
  const n = grid.length;
  for (let i = 0; i < n; i++) {
    let ok = true;
    for (let j = 0; j < n; j++) if (j !== i && grid[i][j] !== 1) { ok = false; break; }
    if (ok) return i;
  }
  return -1;
};
