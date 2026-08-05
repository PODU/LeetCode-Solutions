// each column j is blackened from the top to height h_j (0..n). A white cell scores
// the transition to next column height c2 adds: left-black white cells of column
// a<=b (max height = b, independent of a), b<a<c2 (max = a, gives dp[a]-Pc[a]+Pc[c2]),
// and a>=c2 (right contribution 0), using per-b prefix/suffix maxima. O(n^3)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumScore = function (grid) {
  const n = grid.length;
  if (n === 1) return 0;
  const P = [];
  for (let j = 0; j < n; j++) {
    const p = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) p[i + 1] = p[i] + grid[i][j];
    P.push(p);
  }
  const NEG = -Infinity;
  let dp = [];
  for (let a = 0; a <= n; a++) {
    const row = new Float64Array(n + 1);
    for (let b = 0; b <= n; b++) {
      let s = 0;
      if (a > b) s += P[1][a] - P[1][b];
      else if (b > a) s += P[0][b] - P[0][a];
      row[b] = s;
    }
    dp.push(row);
  }
  for (let c = 1; c < n - 1; c++) {
    const Pc = P[c], Pn = P[c + 1];
    const ndp = [];
    for (let i = 0; i <= n; i++) ndp.push(new Float64Array(n + 1).fill(NEG));
    for (let b = 0; b <= n; b++) {
      let bestLE = NEG;
      for (let a = 0; a <= b; a++) { const v = dp[a][b]; if (v > bestLE) bestLE = v; }
      const prefG = new Float64Array(n + 2).fill(NEG); // prefG[x] = max_{b<a<=x} dp[a][b]-Pc[a]
      for (let a = b + 1; a <= n; a++) { const g = dp[a][b] - Pc[a]; prefG[a] = g > prefG[a - 1] ? g : prefG[a - 1]; }
      const suffDp = new Float64Array(n + 2).fill(NEG); // suffDp[x] = max_{a>=x, a>b} dp[a][b]
      for (let a = n; a > b; a--) { const v = dp[a][b]; suffDp[a] = v > suffDp[a + 1] ? v : suffDp[a + 1]; }
      const ndpb = ndp[b];
      for (let c2 = 0; c2 <= n; c2++) {
        const left = b > c2 ? Pn[b] - Pn[c2] : 0;
        let best = NEG;
        if (bestLE > NEG) { const rb = c2 > b ? Pc[c2] - Pc[b] : 0; const v = bestLE + rb; if (v > best) best = v; }
        if (c2 - 1 > b) { const g = prefG[c2 - 1 <= n ? c2 - 1 : n]; if (g > NEG) { const v = g + Pc[c2]; if (v > best) best = v; } }
        const lo = c2 > b + 1 ? c2 : b + 1;
        if (lo <= n) { const v = suffDp[lo]; if (v > best) best = v; }
        if (best > NEG) ndpb[c2] = best + left;
      }
    }
    dp = ndp;
  }
  let ans = NEG;
  for (let a = 0; a <= n; a++) for (let b = 0; b <= n; b++) if (dp[a][b] > ans) ans = dp[a][b];
  return ans;
};
