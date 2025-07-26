// under the rotation u=x+y, v=x-y, the Manhattan distance between two points is
// and, for each removed index, substitute the second-most-extreme when needed
// minimize the resulting diameter. O(n log n)
/**
 * @param {number[][]} points
 * @return {number}
 */
var minimumDistance = function (points) {
  const n = points.length;
  const us = points.map((p, i) => [p[0] + p[1], i]).sort((a, b) => a[0] - b[0]);
  const vs = points.map((p, i) => [p[0] - p[1], i]).sort((a, b) => a[0] - b[0]);
  let best = Infinity;
  for (let r = 0; r < n; r++) {
    const uMax = us[n - 1][1] === r ? us[n - 2][0] : us[n - 1][0];
    const uMin = us[0][1] === r ? us[1][0] : us[0][0];
    const vMax = vs[n - 1][1] === r ? vs[n - 2][0] : vs[n - 1][0];
    const vMin = vs[0][1] === r ? vs[1][0] : vs[0][0];
    const spread = Math.max(uMax - uMin, vMax - vMin);
    if (spread < best) best = spread;
  }
  return best;
};
