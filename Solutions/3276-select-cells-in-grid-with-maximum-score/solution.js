// 1..100; for each value list the rows that contain it. DP over values with a bitmask of
// used rows: for value v, either skip it or assign it to some row that contains it and is
// not yet used, adding v. dp[mask] = best sum with that set of used rows. O(100 * 2^m * m)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxScore = function (grid) {
  const m = grid.length;
  const rowsOf = Array.from({ length: 101 }, () => []);
  for (let r = 0; r < m; r++) {
    const seen = new Set();
    for (const v of grid[r]) {
      if (!seen.has(v)) { seen.add(v); rowsOf[v].push(r); }
    }
  }
  const SZ = 1 << m;
  let dp = new Int32Array(SZ).fill(-1);
  dp[0] = 0;
  for (let v = 1; v <= 100; v++) {
    const rows = rowsOf[v];
    if (rows.length === 0) continue;
    const ndp = dp.slice(); // skip value v
    for (let mask = 0; mask < SZ; mask++) {
      if (dp[mask] < 0) continue;
      const base = dp[mask];
      for (let t = 0; t < rows.length; t++) {
        const r = rows[t];
        if (mask & (1 << r)) continue;
        const nm = mask | (1 << r);
        const cand = base + v;
        if (cand > ndp[nm]) ndp[nm] = cand;
      }
    }
    dp = ndp;
  }
  let ans = 0;
  for (let mask = 0; mask < SZ; mask++) if (dp[mask] > ans) ans = dp[mask];
  return ans;
};
