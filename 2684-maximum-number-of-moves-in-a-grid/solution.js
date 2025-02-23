// column-by-column reachable frontier; advance while any cell can step right to a
// strictly larger value. Answer is the furthest column reached. O(m*n)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxMoves = function (grid) {
  const m = grid.length, n = grid[0].length;
  let cur = new Set();
  for (let r = 0; r < m; r++) cur.add(r);
  let best = 0;
  for (let c = 0; c < n - 1; c++) {
    const next = new Set();
    for (const r of cur) {
      for (const dr of [-1, 0, 1]) {
        const nr = r + dr;
        if (nr >= 0 && nr < m && grid[nr][c + 1] > grid[r][c]) next.add(nr);
      }
    }
    if (next.size === 0) break;
    best = c + 1;
    cur = next;
  }
  return best;
};
