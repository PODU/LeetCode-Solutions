// rowMaxY[x]) and its column y has a building above and below (colMinX[y] < x < colMaxX[y]). Compute
// per-row min/max y and per-column min/max x in one pass, then count
/**
 * @param {number} n
 * @param {number[][]} buildings
 * @return {number}
 */
var countCoveredBuildings = function (n, buildings) {
  const rowMin = new Map(), rowMax = new Map(), colMin = new Map(), colMax = new Map();
  for (const [x, y] of buildings) {
    if (!rowMin.has(x) || y < rowMin.get(x)) rowMin.set(x, y);
    if (!rowMax.has(x) || y > rowMax.get(x)) rowMax.set(x, y);
    if (!colMin.has(y) || x < colMin.get(y)) colMin.set(y, x);
    if (!colMax.has(y) || x > colMax.get(y)) colMax.set(y, x);
  }
  let count = 0;
  for (const [x, y] of buildings) {
    if (rowMin.get(x) < y && y < rowMax.get(x) && colMin.get(y) < x && x < colMax.get(y)) count++;
  }
  return count;
};
