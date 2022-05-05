/**
 * @param {number[][]} triangle
 * @return {number}
 */
var minimumTotal = function(triangle) {
  const dp = triangle[triangle.length - 1].slice();
  for (let r = triangle.length - 2; r >= 0; r--) {
    const row = triangle[r];
    for (let c = 0; c < row.length; c++) {
      dp[c] = row[c] + Math.min(dp[c], dp[c + 1]);
    }
  }
  return dp[0];
};
