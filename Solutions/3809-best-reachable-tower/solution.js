// lexicographically smallest coordinates on ties. O(n)
/**
 * @param {number[][]} towers
 * @param {number[]} center
 * @param {number} radius
 * @return {number[]}
 */
var bestTower = function (towers, center, radius) {
  let bq = -1, bx = -1, by = -1;
  for (const [x, y, q] of towers) {
    if (Math.abs(x - center[0]) + Math.abs(y - center[1]) > radius) continue;
    if (q > bq || (q === bq && (x < bx || (x === bx && y < by)))) {
      bq = q; bx = x; by = y;
    }
  }
  return [bx, by];
};
