// A triangle with one side parallel to an axis has two vertices sharing a coordinate. For a horizontal
// base at height y, the widest base uses the min and max x among points with that y; the tallest height
// is the farthest any point sits above or below y, i.e. max(globalMaxY - y, y - globalMinY). Twice the
// area is base*height (an integer). Do the same for vertical bases (points sharing x). Take the best
/**
 * @param {number[][]} coords
 * @return {number}
 */
var maxArea = function (coords) {
  let gMinX = Infinity, gMaxX = -Infinity, gMinY = Infinity, gMaxY = -Infinity;
  const byY = new Map(); // y -> [minX, maxX]
  const byX = new Map(); // x -> [minY, maxY]
  for (const [x, y] of coords) {
    if (x < gMinX) gMinX = x;
    if (x > gMaxX) gMaxX = x;
    if (y < gMinY) gMinY = y;
    if (y > gMaxY) gMaxY = y;
    let ry = byY.get(y);
    if (!ry) byY.set(y, [x, x]); else { if (x < ry[0]) ry[0] = x; if (x > ry[1]) ry[1] = x; }
    let rx = byX.get(x);
    if (!rx) byX.set(x, [y, y]); else { if (y < rx[0]) rx[0] = y; if (y > rx[1]) rx[1] = y; }
  }
  let best = -1;
  for (const [y, [minX, maxX]] of byY) {
    const base = maxX - minX;
    if (base <= 0) continue;
    const height = Math.max(gMaxY - y, y - gMinY);
    if (height <= 0) continue;
    const twice = base * height;
    if (twice > best) best = twice;
  }
  for (const [x, [minY, maxY]] of byX) {
    const base = maxY - minY;
    if (base <= 0) continue;
    const height = Math.max(gMaxX - x, x - gMinX);
    if (height <= 0) continue;
    const twice = base * height;
    if (twice > best) best = twice;
  }
  return best;
};
