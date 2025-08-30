/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumArea = function (grid) {
  let r1 = Infinity, r2 = -1, c1 = Infinity, c2 = -1;
  for (let i = 0; i < grid.length; i++) for (let j = 0; j < grid[0].length; j++) if (grid[i][j]) {
    r1 = Math.min(r1, i); r2 = Math.max(r2, i); c1 = Math.min(c1, j); c2 = Math.max(c2, j);
  }
  return (r2 - r1 + 1) * (c2 - c1 + 1);
};
