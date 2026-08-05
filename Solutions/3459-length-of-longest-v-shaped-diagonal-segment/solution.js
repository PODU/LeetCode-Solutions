// A segment is a '1' then an alternating 2,0,2,0,... tail travelling along a diagonal, with at most
// going dir, where the cell must equal the expected value (e=0 -> 2, e=1 -> 0), and `turned` marks
/**
 * @param {number[][]} grid
 * @return {number}
 */
var lenOfVDiagonal = function (grid) {
  const n = grid.length, m = grid[0].length;
  const dirs = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  const cw = [1, 2, 3, 0];
  const expVal = [2, 0];
  const memo = new Int32Array(n * m * 16).fill(-1);
  const f = (i, j, dir, e, turned) => {
    if (i < 0 || i >= n || j < 0 || j >= m) return 0;
    if (grid[i][j] !== expVal[e]) return 0;
    const key = ((i * m + j) * 16) + (dir * 4) + (e * 2) + turned;
    if (memo[key] !== -1) return memo[key];
    const dr = dirs[dir][0], dc = dirs[dir][1], ne = e ^ 1;
    let best = 1 + f(i + dr, j + dc, dir, ne, turned);
    if (!turned) {
      const nd = cw[dir];
      const t = 1 + f(i + dirs[nd][0], j + dirs[nd][1], nd, ne, 1);
      if (t > best) best = t;
    }
    memo[key] = best;
    return best;
  };
  let ans = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    if (grid[i][j] === 1) {
      let bestHere = 1;
      for (let d = 0; d < 4; d++) {
        const t = 1 + f(i + dirs[d][0], j + dirs[d][1], d, 0, 0);
        if (t > bestHere) bestHere = t;
      }
      if (bestHere > ans) ans = bestHere;
    }
  }
  return ans;
};
