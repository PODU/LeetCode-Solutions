// DP over the grid: dp[i][j][x] = number of right/down paths from (0,0) to (i,j) whose XOR is x
// values and k are < 16, so x ranges over 16 buckets. dp[i][j][x] = dp[i-1][j][x ^ g] + dp[i][j-1][x ^ g]
// O(m * n * 16), mod 1e9+7
/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countPathsWithXorValue = function (grid, k) {
  const MOD = 1000000007;
  const m = grid.length, n = grid[0].length;
  // dp[j][x] rolling over rows
  let dp = Array.from({ length: n }, () => new Int32Array(16));
  for (let i = 0; i < m; i++) {
    const ndp = Array.from({ length: n }, () => new Int32Array(16));
    for (let j = 0; j < n; j++) {
      const g = grid[i][j];
      for (let x = 0; x < 16; x++) {
        let v = 0;
        if (i === 0 && j === 0) { v = (x === g) ? 1 : 0; }
        else {
          const px = x ^ g; // value before entering this cell
          if (i > 0) v += dp[j][px];
          if (j > 0) v += ndp[j - 1][px];
          v %= MOD;
        }
        ndp[j][x] = v;
      }
    }
    dp = ndp;
  }
  return dp[n - 1][k] % MOD;
};
