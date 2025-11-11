// points.length <= 10. Try every pair as the bottom-left / top-right corners (x1<x2, y1<y2), require
// the other two corners to exist, and reject the rectangle if any point lies inside or on its border
// other than the four corners. Track the max area. O(n^3)
/**
 * @param {number[][]} points
 * @return {number}
 */
var maxRectangleArea = function (points) {
  const n = points.length;
  const has = new Set(points.map(([x, y]) => x + ',' + y));
  let ans = -1;
  for (let a = 0; a < n; a++) {
    for (let b = 0; b < n; b++) {
      const [x1, y1] = points[a], [x2, y2] = points[b];
      if (x2 <= x1 || y2 <= y1) continue;
      if (!has.has(x1 + ',' + y2) || !has.has(x2 + ',' + y1)) continue;
      // reject if any point (other than the 4 corners) lies inside or on the border
      let ok = true;
      for (let c = 0; c < n && ok; c++) {
        const [px, py] = points[c];
        if (px < x1 || px > x2 || py < y1 || py > y2) continue; // outside bounding box
        const isCorner = (px === x1 || px === x2) && (py === y1 || py === y2);
        if (!isCorner) ok = false; // inside or on an edge
      }
      if (ok) { const area = (x2 - x1) * (y2 - y1); if (area > ans) ans = area; }
    }
  }
  return ans;
};
