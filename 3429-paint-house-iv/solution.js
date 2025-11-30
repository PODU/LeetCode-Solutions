// pair houses from the outside in: (0, n-1), (1, n-2), ... Each pair picks colors (cL, cR) with
// across pairs with state (cL, cR): the next pair's left color must differ from this left color and
// its right color from this right color (the adjacency constraints on each side). O(n * 36)
/**
 * @param {number} n
 * @param {number[][]} cost
 * @return {number}
 */
var minCost = function (n, cost) {
  const INF = Infinity;
  // dp[cL][cR] = min cost so far, for the current pair
  let dp = Array.from({ length: 3 }, () => new Float64Array(3).fill(INF));
  const c0 = cost[0], c1 = cost[n - 1];
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) dp[a][b] = c0[a] + c1[b];
  for (let i = 1; i < n / 2; i++) {
    const cl = cost[i], cr = cost[n - 1 - i];
    const ndp = Array.from({ length: 3 }, () => new Float64Array(3).fill(INF));
    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 3; b++) {
        if (a === b) continue;
        const add = cl[a] + cr[b];
        let best = INF;
        for (let pa = 0; pa < 3; pa++) {
          if (pa === a) continue;
          for (let pb = 0; pb < 3; pb++) {
            if (pb === b || pb === pa) continue;
            if (dp[pa][pb] < best) best = dp[pa][pb];
          }
        }
        if (best < INF) ndp[a][b] = best + add;
      }
    }
    dp = ndp;
  }
  let ans = INF;
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (dp[a][b] < ans) ans = dp[a][b];
  return ans;
};
