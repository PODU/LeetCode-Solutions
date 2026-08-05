// DP over days. dp[c] = best points ending day (i-1) in city c (starting city is free, so
// dp starts at 0 everywhere). Each day: staying in c' adds stayScore[day][c']; moving into
/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} stayScore
 * @param {number[][]} travelScore
 * @return {number}
 */
var maxScore = function (n, k, stayScore, travelScore) {
  let dp = new Array(n).fill(0);
  for (let day = 0; day < k; day++) {
    const nd = new Array(n).fill(-Infinity);
    const ss = stayScore[day];
    for (let cp = 0; cp < n; cp++) {
      let best = dp[cp] + ss[cp];
      // move into cp from any c
      for (let c = 0; c < n; c++) {
        const v = dp[c] + travelScore[c][cp];
        if (v > best) best = v;
      }
      nd[cp] = best;
    }
    dp = nd;
  }
  let ans = 0;
  for (const v of dp) if (v > ans) ans = v;
  return ans;
};
