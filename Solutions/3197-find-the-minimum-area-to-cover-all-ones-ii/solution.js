// three horizontal bands, three vertical bands, or one cut making a single rect and
// the other side split by a perpendicular cut (four orientations). Enumerate every
// cut position, sum the bounding-box area of the 1s in each region, take the min
// O((m+n)^2 * m*n) on a small grid
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumSum = function (grid) {
  const m = grid.length, n = grid[0].length, INF = Infinity;
  const area = (r1, r2, c1, c2) => {
    let mr = INF, Mr = -1, mc = INF, Mc = -1;
    for (let i = r1; i <= r2; i++) for (let j = c1; j <= c2; j++) if (grid[i][j]) {
      if (i < mr) mr = i; if (i > Mr) Mr = i; if (j < mc) mc = j; if (j > Mc) Mc = j;
    }
    return Mr < 0 ? 0 : (Mr - mr + 1) * (Mc - mc + 1);
  };
  let best = INF;
  // three horizontal bands
  for (let i = 0; i < m - 1; i++) for (let j = i + 1; j < m - 1; j++)
    best = Math.min(best, area(0, i, 0, n - 1) + area(i + 1, j, 0, n - 1) + area(j + 1, m - 1, 0, n - 1));
  for (let i = 0; i < n - 1; i++) for (let j = i + 1; j < n - 1; j++)
    best = Math.min(best, area(0, m - 1, 0, i) + area(0, m - 1, i + 1, j) + area(0, m - 1, j + 1, n - 1));
  // one horizontal cut, the other side split vertically
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < n - 1; j++) {
    best = Math.min(best, area(0, i, 0, n - 1) + area(i + 1, m - 1, 0, j) + area(i + 1, m - 1, j + 1, n - 1));
    best = Math.min(best, area(i + 1, m - 1, 0, n - 1) + area(0, i, 0, j) + area(0, i, j + 1, n - 1));
  }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < m - 1; i++) {
    best = Math.min(best, area(0, m - 1, 0, j) + area(0, i, j + 1, n - 1) + area(i + 1, m - 1, j + 1, n - 1));
    best = Math.min(best, area(0, m - 1, j + 1, n - 1) + area(0, i, 0, j) + area(i + 1, m - 1, 0, j));
  }
  return best;
};
