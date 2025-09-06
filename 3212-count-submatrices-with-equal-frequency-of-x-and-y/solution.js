// prefix rectangle qualifies when its X and Y counts are equal and positive. O(m*n)
/**
 * @param {character[][]} grid
 * @return {number}
 */
var numberOfSubmatrices = function (grid) {
  const m = grid.length, n = grid[0].length;
  const px = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const py = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  let c = 0;
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    const x = grid[i][j] === 'X' ? 1 : 0, y = grid[i][j] === 'Y' ? 1 : 0;
    px[i + 1][j + 1] = x + px[i][j + 1] + px[i + 1][j] - px[i][j];
    py[i + 1][j + 1] = y + py[i][j + 1] + py[i + 1][j] - py[i][j];
    if (px[i + 1][j + 1] === py[i + 1][j + 1] && px[i + 1][j + 1] > 0) c++;
  }
  return c;
};
