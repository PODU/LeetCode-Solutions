// DP with a third dimension = how many of the up-to-2 neutralizations are still available. At each
// cell the robot either takes the cell value (staying in the same neutralize-count layer) or spends
// one neutralization to zero out this cell's value (moving from the layer with one more available)
/**
 * @param {number[][]} coins
 * @return {number}
 */
var maximumAmount = function (coins) {
  const m = coins.length, n = coins[0].length;
  const NEG = -Infinity;
  // dp[j][u]
  let dp = Array.from({ length: n }, () => new Float64Array(3).fill(NEG));
  for (let i = 0; i < m; i++) {
    const ndp = Array.from({ length: n }, () => new Float64Array(3).fill(NEG));
    for (let j = 0; j < n; j++) {
      const v = coins[i][j];
      for (let u = 0; u < 3; u++) {
        const from = (L) => {
          if (i === 0 && j === 0) return L === 0 ? 0 : NEG; // start: nothing used yet
          let b = NEG;
          if (i > 0 && dp[j][L] > b) b = dp[j][L];
          if (j > 0 && ndp[j - 1][L] > b) b = ndp[j - 1][L];
          return b;
        };
        let best = NEG;
        const takeFrom = from(u);
        if (takeFrom > NEG) best = takeFrom + v;
        if (u >= 1) { const neuFrom = from(u - 1); if (neuFrom > NEG && neuFrom > best) best = neuFrom; } // neutralize this cell (adds 0)
        ndp[j][u] = best;
      }
    }
    dp = ndp;
  }
  return Math.max(dp[n - 1][0], dp[n - 1][1], dp[n - 1][2]);
};
