// B[c] (just moved laterally, must go up unless the route ends here)
// w = floor(sqrt(d^2 - 1)). Prefix sums per row -> O(n*m)
/**
 * @param {string[]} grid
 * @param {number} d
 * @return {number}
 */
var numberOfRoutes = function (grid, d) {
  const MOD = 1000000007;
  const n = grid.length, m = grid[0].length;
  const w = Math.floor(Math.sqrt(d * d - 1));
  let A = new Float64Array(m), B = new Float64Array(m);
  const pref = new Float64Array(m + 1);
  for (let r = n - 1; r >= 0; r--) {
    const row = grid[r];
    const nA = new Float64Array(m);
    if (r === n - 1) {
      for (let c = 0; c < m; c++) if (row[c] === '.') nA[c] = 1;
    } else {
      // up moves from row r+1: combine A+B below, window w
      for (let c = 0; c < m; c++) pref[c + 1] = (pref[c] + A[c] + B[c]) % MOD;
      for (let c = 0; c < m; c++) {
        if (row[c] !== '.') continue;
        const lo = Math.max(0, c - w), hi = Math.min(m - 1, c + w);
        nA[c] = (pref[hi + 1] - pref[lo] + MOD) % MOD;
      }
    }
    // lateral within row r
    for (let c = 0; c < m; c++) pref[c + 1] = (pref[c] + nA[c]) % MOD;
    const nB = new Float64Array(m);
    for (let c = 0; c < m; c++) {
      if (row[c] !== '.') continue;
      const lo = Math.max(0, c - d), hi = Math.min(m - 1, c + d);
      nB[c] = (pref[hi + 1] - pref[lo] - nA[c] + 2 * MOD) % MOD;
    }
    A = nA; B = nB;
  }
  let ans = 0;
  for (let c = 0; c < m; c++) ans = (ans + A[c] + B[c]) % MOD;
  return ans;
};
