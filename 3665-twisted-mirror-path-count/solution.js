// A robot only rests on non-mirror cells. From a cell it moves right or down; if the target is a mirror it
// reflects (entering while moving right -> turn down into the cell below; while moving down -> turn right
// c, dir) computes that final landing cell (memoized). dp[i][j] = number of ways to reach non-mirror cell
// (i,j); process cells by increasing i+j (landings always move strictly toward the bottom-right) and push
// each cell's two moves to their landing cells. O(m*n)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var uniquePaths = function (grid) {
  const MOD = 1000000007;
  const m = grid.length, n = grid[0].length;
  // resolve memo: encode landing as r*n+c, -1 = out of bounds. state key (r,c,dir) dir 0=right,1=down
  const memo = new Int32Array(m * n * 2).fill(-2); // -2 = uncomputed, -1 = invalid
  const resolve = (r, c, dir) => {
    // iterative with a path for memoization
    const stack = [];
    let rr = r, cc = c, dd = dir, result;
    while (true) {
      if (rr < 0 || rr >= m || cc < 0 || cc >= n) { result = -1; break; }
      const key = (rr * n + cc) * 2 + dd;
      if (memo[key] !== -2) { result = memo[key]; break; }
      if (grid[rr][cc] === 0) { result = rr * n + cc; break; }
      stack.push(key);
      if (dd === 0) { rr = rr + 1; dd = 1; } // moving right into mirror -> go down
      else { cc = cc + 1; dd = 0; } // moving down into mirror -> go right
    }
    for (const key of stack) memo[key] = result;
    return result;
  };

  const dp = new Float64Array(m * n);
  dp[0] = 1;
  // iterate cells by increasing i+j
  for (let sum = 0; sum <= m + n - 2; sum++) {
    for (let i = Math.max(0, sum - (n - 1)); i <= Math.min(m - 1, sum); i++) {
      const j = sum - i;
      if (grid[i][j] !== 0) continue;
      const cur = dp[i * n + j];
      if (cur === 0) continue;
      // move right: target (i, j+1) dir right
      const lr = resolve(i, j + 1, 0);
      if (lr >= 0) dp[lr] = (dp[lr] + cur) % MOD;
      // move down: target (i+1, j) dir down
      const ld = resolve(i + 1, j, 1);
      if (ld >= 0) dp[ld] = (dp[ld] + cur) % MOD;
    }
  }
  return dp[(m - 1) * n + (n - 1)] % MOD;
};
