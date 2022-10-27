/**
 * @param {number} m
 * @param {number} n
 * @param {number} maxMove
 * @param {number} startRow
 * @param {number} startColumn
 * @return {number}
 */
// DP over move counts
var findPaths = function (m, n, maxMove, startRow, startColumn) {
  const MOD = 1000000007;
  let dp = Array.from({ length: m }, () => new Array(n).fill(0));
  dp[startRow][startColumn] = 1;

  let answer = 0;
  for (let step = 0; step < maxMove; step++) {
    const next = Array.from({ length: m }, () => new Array(n).fill(0));
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < n; c++) {
        const ways = dp[r][c];
        if (ways === 0) continue;
        // Up
        if (r - 1 < 0) answer = (answer + ways) % MOD;
        else next[r - 1][c] = (next[r - 1][c] + ways) % MOD;
        // down
        if (r + 1 >= m) answer = (answer + ways) % MOD;
        else next[r + 1][c] = (next[r + 1][c] + ways) % MOD;
        if (c - 1 < 0) answer = (answer + ways) % MOD;
        else next[r][c - 1] = (next[r][c - 1] + ways) % MOD;
        // right
        if (c + 1 >= n) answer = (answer + ways) % MOD;
        else next[r][c + 1] = (next[r][c + 1] + ways) % MOD;
      }
    }
    dp = next;
  }

  return answer;
};
