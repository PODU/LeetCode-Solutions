// height is unlimited, so only x matters. Sort x; sweep placing a new width-w
/**
 * @param {number[][]} points
 * @param {number} w
 * @return {number}
 */
var minRectanglesToCoverPoints = function (points, w) {
  const xs = points.map(p => p[0]).sort((a, b) => a - b);
  let count = 0, cover = -1;
  for (const x of xs) if (x > cover) { count++; cover = x + w; }
  return count;
};
