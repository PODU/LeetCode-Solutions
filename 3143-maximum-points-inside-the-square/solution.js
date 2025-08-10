// A point enters an origin-centered square once the half-side reaches its
// chebyshev distance max(|x|,|y|). A tag becomes a duplicate when its SECOND
// point enters, so the largest conflict-free half-side is just below the smallest
// per-tag second distance; count points strictly inside that. O(n)
/**
 * @param {number[][]} points
 * @param {string} s
 * @return {number}
 */
var maxPointsInsideSquare = function (points, s) {
  const min1 = {}, min2 = {};
  for (let i = 0; i < points.length; i++) {
    const d = Math.max(Math.abs(points[i][0]), Math.abs(points[i][1]));
    const t = s[i];
    if (min1[t] === undefined || d < min1[t]) { min2[t] = min1[t]; min1[t] = d; }
    else if (min2[t] === undefined || d < min2[t]) { min2[t] = d; }
  }
  let limit = Infinity;
  for (const t in min2) if (min2[t] !== undefined && min2[t] < limit) limit = min2[t];
  let cnt = 0;
  for (let i = 0; i < points.length; i++) {
    const d = Math.max(Math.abs(points[i][0]), Math.abs(points[i][1]));
    if (d < limit) cnt++;
  }
  return cnt;
};
