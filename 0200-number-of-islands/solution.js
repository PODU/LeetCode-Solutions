/**
 * @param {character[][]} grid
 * @return {number}
 */
// count connected components of '1's via iterative-stack flood fill
var numIslands = function(grid) {
  if (!grid || grid.length === 0) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== '1') continue;
      count++;
      const stack = [[r, c]];
      grid[r][c] = '0';
      while (stack.length) {
        const [cr, cc] = stack.pop();
        const dirs = [[cr - 1, cc], [cr + 1, cc], [cr, cc - 1], [cr, cc + 1]];
        for (const [nr, nc] of dirs) {
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === '1') {
            grid[nr][nc] = '0';
            stack.push([nr, nc]);
          }
        }
      }
    }
  }
  return count;
};
